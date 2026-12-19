const EMAIL_RE=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const TO=['bali@mychef.id','hello@personalfitness.id','k4tz4t2e+retreat@mail.grokbot.com'];
const FROM='Retreat Partners <hello@retreatpartners.id>';

function json(res,status,body){
 res.statusCode=status;
 res.setHeader('Content-Type','application/json; charset=utf-8');
 res.setHeader('Cache-Control','no-store');
 res.end(JSON.stringify(body));
}
function clip(value,max){
 return String(value??'').replace(/\s+/g,' ').trim().slice(0,max);
}
function multiline(value,max){
 return String(value??'').replace(/\r\n/g,'\n').trim().slice(0,max);
}
function escapeHtml(value){
 return String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
}
function readBody(req){
 if(req.body&&typeof req.body==='object')return Promise.resolve(req.body);
 if(typeof req.body==='string'){
  try{return Promise.resolve(JSON.parse(req.body||'{}'))}catch{return Promise.reject(new Error('invalid json'))}
 }
 return new Promise((resolve,reject)=>{
  const chunks=[];
  req.on('data',chunk=>chunks.push(chunk));
  req.on('end',()=>{
   try{resolve(JSON.parse(Buffer.concat(chunks).toString('utf8')||'{}'))}
   catch{reject(new Error('invalid json'))}
  });
  req.on('error',reject);
 });
}
function pageUrl(req,body){
 const fromBody=clip(body.pageUrl||body.page,300);
 if(fromBody)return fromBody;
 const referer=clip(req.headers.referer||req.headers.referrer,300);
 return referer||'https://www.retreatpartners.id/contact/';
}
function inquiryFields(body,req){
 return {
  name:clip(body.name,75),
  email:clip(body.email,120).toLowerCase(),
  phone:clip(body.phone,40),
  area:clip(body.area,140),
  dates:clip(body.dates,80),
  groupSize:clip(body.groupSize,20),
  message:multiline(body.message,2000),
  page:pageUrl(req,body)
 };
}
function textBody(fields){
 return [
  'Retreat Partners (retreatpartners.id)',
  'New Bali retreat inquiry',
  '',
  'Name: '+fields.name,
  'Email: '+fields.email,
  'Phone/WhatsApp: '+(fields.phone||'Not provided'),
  'Area/Villa: '+(fields.area||'Not provided'),
  'Dates: '+(fields.dates||'Not provided'),
  'Group Size: '+(fields.groupSize||'Not provided'),
  'Page URL: '+fields.page,
  '',
  'Message:',
  fields.message||'Not provided'
 ].join('\n');
}
function htmlBody(fields){
 const row=(label,value)=>'<tr><td style="padding:8px 12px;border-bottom:1px solid #e6e1d4;color:#5b6b63;width:160px;vertical-align:top">'+escapeHtml(label)+'</td><td style="padding:8px 12px;border-bottom:1px solid #e6e1d4;color:#143c30">'+escapeHtml(value||'Not provided')+'</td></tr>';
 return '<div style="font-family:Georgia,serif;background:#faf8f0;padding:24px;color:#143c30">'+
  '<p style="margin:0 0 8px;font-size:12px;letter-spacing:.16em;text-transform:uppercase">Retreat Partners · retreatpartners.id</p>'+
  '<h1 style="margin:0 0 16px;font-weight:400;font-size:28px">New Bali retreat inquiry</h1>'+
  '<p style="margin:0 0 20px">A visitor sent this inquiry from the Retreat Partners website. Reply directly to reach them.</p>'+
  '<table style="width:100%;border-collapse:collapse;background:#fff;border:1px solid #e6e1d4">'+
  row('Name',fields.name)+
  row('Email',fields.email)+
  row('Phone/WhatsApp',fields.phone)+
  row('Area/Villa',fields.area)+
  row('Dates',fields.dates)+
  row('Group Size',fields.groupSize)+
  row('Page URL',fields.page)+
  '</table>'+
  '<h2 style="margin:24px 0 8px;font-size:18px;font-weight:400">Message</h2>'+
  '<p style="white-space:pre-wrap;background:#fff;border:1px solid #e6e1d4;padding:16px;margin:0">'+escapeHtml(fields.message||'Not provided')+'</p>'+
  '</div>';
}

export default async function handler(req,res){
 if(req.method==='OPTIONS'){
  res.statusCode=204;
  res.end();
  return;
 }
 if(req.method!=='POST'){
  json(res,405,{ok:false,error:'Method not allowed'});
  return;
 }
 let body;
 try{body=await readBody(req)}
 catch{
  json(res,400,{ok:false,error:'Please send a valid inquiry.'});
  return;
 }
 if(clip(body.website,200)){
  json(res,200,{ok:true});
  return;
 }
 const fields=inquiryFields(body,req);
 if(!fields.name||!EMAIL_RE.test(fields.email)||!fields.message){
  json(res,400,{ok:false,error:'Please include your name, a valid email, and a short message.'});
  return;
 }
 const apiKey=process.env.RESEND_API_KEY;
 if(!apiKey){
  console.error('RESEND_API_KEY is not configured');
  json(res,500,{ok:false,error:'The inquiry desk is unavailable just now. Please try WhatsApp or email.'});
  return;
 }
 const subject='[Retreat Partners] New Bali Retreat Inquiry — '+fields.name.replace(/[\r\n]+/g,' ');
 const idempotencyKey=('contact-inquiry/'+fields.email+'/'+fields.name+'/'+fields.message).slice(0,256);
 try{
  const response=await fetch('https://api.resend.com/emails',{
   method:'POST',
   headers:{
    Authorization:'Bearer '+apiKey,
    'Content-Type':'application/json',
    'Idempotency-Key':idempotencyKey
   },
   body:JSON.stringify({
    from:FROM,
    to:TO,
    reply_to:fields.email,
    subject,
    html:htmlBody(fields),
    text:textBody(fields)
   })
  });
  const payload=await response.json().catch(()=>({}));
  if(!response.ok){
   console.error('Resend send failed',response.status,payload?.message||payload?.name||'unknown');
   json(res,502,{ok:false,error:'We could not send your inquiry. Please try again, or write on WhatsApp.'});
   return;
  }
  json(res,200,{ok:true,id:payload.id||null});
 }catch(error){
  console.error('Contact inquiry failed',error);
  json(res,500,{ok:false,error:'We could not send your inquiry. Please try again, or write on WhatsApp.'});
 }
}
