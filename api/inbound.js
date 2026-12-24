import {createHmac,timingSafeEqual} from 'node:crypto';

const INBOXES=new Map([
 ['hello@retreatpartners.id','Retreat Partners Bali'],
 ['hello@retreatpartners.co.za','Retreat Partners Cape Town']
]);
const FORWARD_HEADER='x-retreatpartners-forwarded';
const MAX_ATTACHMENT_BYTES=5*1024*1024;
const SVIX_TOLERANCE_SEC=5*60;

export const config={api:{bodyParser:false}};

function json(res,status,body){
 res.statusCode=status;
 res.setHeader('Content-Type','application/json; charset=utf-8');
 res.setHeader('Cache-Control','no-store');
 res.end(JSON.stringify(body));
}
function escapeHtml(value){
 return String(value??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
}
function headerValue(headers,name){
 const target=String(name||'').toLowerCase();
 if(!headers||!target)return '';
 if(Array.isArray(headers)){
  for(const entry of headers){
   const key=String(entry?.name??entry?.key??'').toLowerCase();
   if(key===target)return String(entry?.value??'');
  }
  return '';
 }
 if(typeof headers==='object'){
  for(const [key,value] of Object.entries(headers)){
   if(key.toLowerCase()===target)return Array.isArray(value)?value.join(', '):String(value??'');
  }
 }
 return '';
}
function requestHeader(req,name){
 const headers=req?.headers||{};
 if(typeof headers.get==='function')return headers.get(name)||'';
 const value=headers[name]??headers[name.toLowerCase()];
 return Array.isArray(value)?value[0]||'':String(value||'');
}
function asList(value){
 if(value==null||value==='')return [];
 if(Array.isArray(value))return value.flatMap(asList);
 return String(value).split(',').map(part=>part.trim()).filter(Boolean);
}
function extractEmail(value){
 const raw=Array.isArray(value)?value[0]:value;
 const text=String(raw??'').trim();
 if(!text)return '';
 const angled=text.match(/<([^>]+)>/);
 return (angled?angled[1]:text).trim();
}
function firstEmail(value){
 for(const item of asList(value)){
  const email=extractEmail(item);
  if(email)return email;
 }
 return extractEmail(value);
}
// Resend's email.received webhook is account-wide. Route only the two
// explicitly supported Retreat Partners inboxes, and fail closed on
// absent/mixed recipients. Never infer routing from message headers.
export function resolveInboxRecipient(message={}){
 const to=asList(message.to).map(value=>extractEmail(value).toLowerCase());
 const forwardedFor=asList(message.received_for).map(value=>extractEmail(value).toLowerCase());
 const inbox=to[0];
 return INBOXES.has(inbox)&&to.every(value=>value===inbox)&&forwardedFor.every(value=>value===inbox)?inbox:'';
}
export function parseForwardTo(value=process.env.RETREAT_INBOUND_FORWARD_TO){
 const to=String(value||'').trim();
 // The owner authorized one private forwarding address. No legacy fallback.
 return /^[^\s@,]+@[^\s@,]+\.[^\s@,]+$/.test(to)&&!INBOXES.has(to.toLowerCase())?[to]:[];
}
function decodeSecret(secret){
 const raw=String(secret||'').trim();
 if(!raw)return null;
 const encoded=raw.startsWith('whsec_')?raw.slice(6):raw;
 try{
  const key=Buffer.from(encoded,'base64');
  return key.length?key:null;
 }catch{
  return null;
 }
}
function safeEqual(a,b){
 const left=Buffer.from(String(a));
 const right=Buffer.from(String(b));
 if(left.length!==right.length)return false;
 return timingSafeEqual(left,right);
}
export function verifySvixSignature(rawBody,headers,secret,nowMs=Date.now()){
 const svixId=typeof headers?.get==='function'?headers.get('svix-id'):(headers?.['svix-id']||headers?.['Svix-Id']);
 const svixTimestamp=typeof headers?.get==='function'?headers.get('svix-timestamp'):(headers?.['svix-timestamp']||headers?.['Svix-Timestamp']);
 const svixSignature=typeof headers?.get==='function'?headers.get('svix-signature'):(headers?.['svix-signature']||headers?.['Svix-Signature']);
 if(!svixId||!svixTimestamp||!svixSignature||!secret)return false;
 const timestamp=Number(svixTimestamp);
 if(!Number.isFinite(timestamp))return false;
 if(Math.abs(Math.floor(nowMs/1000)-timestamp)>SVIX_TOLERANCE_SEC)return false;
 const key=decodeSecret(secret);
 if(!key)return false;
 const payload=typeof rawBody==='string'?rawBody:Buffer.isBuffer(rawBody)?rawBody.toString('utf8'):'';
 const expected=createHmac('sha256',key).update(svixId+'.'+svixTimestamp+'.'+payload).digest('base64');
 const candidates=String(svixSignature).split(/\s+/).filter(Boolean);
 for(const candidate of candidates){
  const comma=candidate.indexOf(',');
  if(comma<1)continue;
  const version=candidate.slice(0,comma);
  const signature=candidate.slice(comma+1);
  if(version!=='v1'||!signature)continue;
  if(safeEqual(signature,expected))return true;
 }
 return false;
}
function isAutoForwardLoop(headers){
 const auto=headerValue(headers,'auto-submitted').toLowerCase();
 if(auto&&auto!=='no')return true;
 if(headerValue(headers,'x-autoreply')||headerValue(headers,'x-autorespond')||headerValue(headers,'x-auto-response-suppress'))return true;
 if(headerValue(headers,'x-loop'))return true;
 const precedence=headerValue(headers,'precedence').toLowerCase();
 return precedence==='auto_reply'||precedence==='junk';
}
export function shouldSkipLoop(email={}){
 const headers=email.headers||{};
 if(headerValue(headers,FORWARD_HEADER)==='1')return 'loop';
 const sender=extractEmail(email.from||headerValue(headers,'from')).toLowerCase();
 const subject=String(email.subject||headerValue(headers,'subject')||'');
 if(INBOXES.has(sender)&&(subject.startsWith('[Fwd:')||isAutoForwardLoop(headers)))return 'loop';
 return '';
}
function formatAddressList(value){
 return asList(value).join(', ');
}
function originalDate(email){
 return String(email.created_at||headerValue(email.headers,'date')||'').trim();
}
export function buildForwardPayload(email={},attachments=[],inbox=resolveInboxRecipient(email)){
 if(!INBOXES.has(inbox))throw new Error('Unsupported Retreat Partners inbox');
 const brand=INBOXES.get(inbox);
 const domain=inbox.split('@')[1];
 const originalFrom=String(email.from||headerValue(email.headers,'from')||'').trim();
 const originalTo=formatAddressList(email.to)||headerValue(email.headers,'to');
 const replySource=asList(email.reply_to).length?email.reply_to:originalFrom;
 const replyTo=firstEmail(replySource)||extractEmail(originalFrom);
 const subject=String(email.subject||'').trim()||'(no subject)';
 const date=originalDate(email);
 const textBody=String(email.text??'');
 const htmlBody=email.html
  ?String(email.html)
  :'<pre style="white-space:pre-wrap;font-family:Georgia,serif;margin:0">'+escapeHtml(textBody)+'</pre>';
 const payload={
  from:brand+' Inbox <'+inbox+'>',
  to:parseForwardTo(),
  reply_to:replyTo||undefined,
  subject,
  headers:{
   'X-RetreatPartners-Forwarded':'1',
   'X-Original-From':originalFrom,
   'X-Original-To':originalTo
  },
  html:'<div style="font-family:Georgia,serif;color:#143c30">'+
   '<div style="background:#faf8f0;border:1px solid #e6e1d4;padding:16px 18px;margin:0 0 20px">'+
   '<p style="margin:0 0 8px;font-size:12px;letter-spacing:.16em;text-transform:uppercase">Forwarded message · '+escapeHtml(domain)+'</p>'+
   '<p style="margin:0"><strong>From:</strong> '+escapeHtml(originalFrom||'Unknown')+'</p>'+
   '<p style="margin:4px 0 0"><strong>To:</strong> '+escapeHtml(originalTo||'Unknown')+'</p>'+
   '<p style="margin:4px 0 0"><strong>Date:</strong> '+escapeHtml(date||'Unknown')+'</p>'+
   '</div>'+htmlBody+'</div>',
  text:['From: '+(originalFrom||'Unknown'),'To: '+(originalTo||'Unknown'),date?'Date: '+date:null,'',textBody].filter(line=>line!==null).join('\n')
 };
 if(attachments.length)payload.attachments=attachments;
 return payload;
}
function readRawBody(req){
 if(req&&typeof req.text==='function'&&typeof req.arrayBuffer==='function')return req.text();
 if(req?.rawBody){
  if(typeof req.rawBody==='string')return Promise.resolve(req.rawBody);
  if(Buffer.isBuffer(req.rawBody))return Promise.resolve(req.rawBody.toString('utf8'));
 }
 if(!req||typeof req.on!=='function'){
  if(typeof req?.body==='string')return Promise.resolve(req.body);
  if(Buffer.isBuffer(req?.body))return Promise.resolve(req.body.toString('utf8'));
  if(req?.body&&typeof req.body==='object')return Promise.reject(new Error('raw body unavailable'));
  return Promise.resolve('');
 }
 return new Promise((resolve,reject)=>{
  const chunks=[];
  let settled=false;
  const finish=()=>{
   if(settled)return;
   settled=true;
   if(chunks.length){
    resolve(Buffer.concat(chunks).toString('utf8'));
    return;
   }
   // Access req.body only after the stream is exhausted. Vercel parses JSON lazily.
   try{
    if(typeof req.body==='string'){
     resolve(req.body);
     return;
    }
    if(Buffer.isBuffer(req.body)){
     resolve(req.body.toString('utf8'));
     return;
    }
    if(req.body&&typeof req.body==='object'){
     reject(new Error('raw body unavailable'));
     return;
    }
   }catch{
    reject(new Error('raw body unavailable'));
    return;
   }
   resolve('');
  };
  req.on('data',chunk=>chunks.push(Buffer.isBuffer(chunk)?chunk:Buffer.from(chunk)));
  req.on('end',finish);
  req.on('error',reject);
  if(req.readableEnded)finish();
 });
}
function apiKey(){
 return process.env.RESEND_INBOUND_API_KEY||process.env.RESEND_API_KEY||'';
}
async function resendGet(path,key){
 const response=await fetch('https://api.resend.com'+path,{
  headers:{Authorization:'Bearer '+key}
 });
 const payload=await response.json().catch(()=>({}));
 return {ok:response.ok,status:response.status,payload};
}
async function loadAttachments(emailId,key,email){
 const listed=await resendGet('/emails/receiving/'+encodeURIComponent(emailId)+'/attachments',key).catch(error=>{
  console.error('Inbound attachment list failed',error);
  return {ok:false,payload:{}};
 });
 const source=listed.ok
  ?(Array.isArray(listed.payload?.data)?listed.payload.data:Array.isArray(listed.payload)?listed.payload:[])
  :(Array.isArray(email?.attachments)?email.attachments:[]);
 const attachments=[];
 let total=0;
 for(const item of source){
  const downloadUrl=item?.download_url;
  if(!downloadUrl)continue;
  const declared=Number(item.size);
  if(Number.isFinite(declared)&&declared>0&&total+declared>MAX_ATTACHMENT_BYTES)continue;
  try{
   const response=await fetch(downloadUrl);
   if(!response.ok){
    console.error('Inbound attachment download failed',item.filename||item.id,response.status);
    continue;
   }
   const buffer=Buffer.from(await response.arrayBuffer());
   if(total+buffer.length>MAX_ATTACHMENT_BYTES)continue;
   total+=buffer.length;
   attachments.push({
    filename:String(item.filename||'attachment'),
    content:buffer.toString('base64')
   });
  }catch(error){
   console.error('Inbound attachment download failed',item.filename||item.id,error);
  }
 }
 return attachments;
}

export default async function handler(req,res){
 if(req.method!=='POST'){
  json(res,405,{ok:false,error:'Method not allowed'});
  return;
 }
 let rawBody='';
 try{rawBody=await readRawBody(req)}
 catch{
  json(res,401,{ok:false,error:'Unauthorized'});
  return;
 }
 const verified=verifySvixSignature(rawBody,{
  'svix-id':requestHeader(req,'svix-id'),
  'svix-timestamp':requestHeader(req,'svix-timestamp'),
  'svix-signature':requestHeader(req,'svix-signature')
 },process.env.RESEND_WEBHOOK_SECRET);
 if(!verified){
  json(res,401,{ok:false,error:'Unauthorized'});
  return;
 }
 let event;
 try{event=JSON.parse(rawBody||'{}')}
 catch{
  json(res,400,{ok:false,error:'Invalid JSON'});
  return;
 }
 if(event?.type!=='email.received'){
  json(res,200,{ok:true,ignored:true});
  return;
 }
 const emailId=event.data?.email_id;
 if(!emailId){
  json(res,400,{ok:false,error:'Missing email_id'});
  return;
 }
 const inbox=resolveInboxRecipient(event.data);
 if(!inbox){
  json(res,200,{ok:true,skipped:'unsupported_recipient'});
  return;
 }
 const key=apiKey();
 if(!key){
  console.error('RESEND_INBOUND_API_KEY is not configured');
  json(res,500,{ok:false,error:'Inbound forwarding is unavailable'});
  return;
 }
 let received;
 try{
  received=await resendGet('/emails/receiving/'+encodeURIComponent(emailId),key);
 }catch(error){
  console.error('Inbound email fetch failed',error);
  json(res,502,{ok:false,error:'Could not load the received email'});
  return;
 }
 if(!received.ok){
  console.error('Inbound email fetch failed',received.status,received.payload?.message||received.payload?.name||'unknown');
  json(res,502,{ok:false,error:'Could not load the received email'});
  return;
 }
 const email=received.payload||{};
 // Revalidate provider-returned recipient before reading attachments or
 // sending. The dedicated Resend inbox still retains skipped messages.
 if(resolveInboxRecipient(email)!==inbox){
  json(res,200,{ok:true,skipped:'unsupported_recipient'});
  return;
 }
 if(shouldSkipLoop(email)){
  json(res,200,{ok:true,skipped:'loop'});
  return;
 }
 const recipients=parseForwardTo();
 if(!recipients.length){
  json(res,500,{ok:false,error:'Inbound forwarding is unavailable'});
  return;
 }
 const attachments=await loadAttachments(emailId,key,email);
 const payload=buildForwardPayload(email,attachments,inbox);
 try{
  const response=await fetch('https://api.resend.com/emails',{
   method:'POST',
   headers:{
    Authorization:'Bearer '+key,
    'Content-Type':'application/json',
    'Idempotency-Key':('inbound-forward/'+emailId).slice(0,256)
   },
   body:JSON.stringify(payload)
  });
  const sent=await response.json().catch(()=>({}));
  if(!response.ok){
   console.error('Inbound forward failed',response.status,sent?.message||sent?.name||'unknown');
   json(res,502,{ok:false,error:sent?.message||'Could not forward the email'});
   return;
  }
  json(res,200,{ok:true,forwardedId:sent.id||null});
 }catch(error){
  console.error('Inbound forward failed',error);
  json(res,502,{ok:false,error:'Could not forward the email'});
 }
}
