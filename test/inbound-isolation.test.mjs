import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createHmac} from 'node:crypto';
import handler, {resolveInboxRecipient} from '../api/inbound.js';

const BALI='hello@retreatpartners.id';
const CT='hello@retreatpartners.co.za';
const FAKE_KEY='synthetic-test-key';
const SIGNING_KEY=Buffer.from('synthetic-isolation-signing-key').toString('base64');

function signedRequest(data, options={}){
 const rawBody=JSON.stringify({type:'email.received',data:{email_id:'test-123',...data}});
 const id='synthetic-event';
 const timestamp=String(Math.floor(Date.now()/1000));
 const signature=createHmac('sha256',Buffer.from(SIGNING_KEY,'base64'))
  .update(id+'.'+timestamp+'.'+rawBody).digest('base64');
 return {method:'POST',rawBody,headers:{'svix-id':id,'svix-timestamp':timestamp,'svix-signature':'v1,'+(options.badSignature?'bad':signature)}};
}
function response(){
 return {statusCode:0,setHeader(){},end(body){this.body=JSON.parse(body);}};
}
async function run(t,data,email,opts={}){
 const calls=[];
 const env={RESEND_WEBHOOK_SECRET:SIGNING_KEY,RESEND_INBOUND_API_KEY:FAKE_KEY,RETREAT_INBOUND_FORWARD_TO:'owner@example.net'};
 const saved=Object.fromEntries(Object.keys(env).map(k=>[k,process.env[k]]));
 Object.assign(process.env,env);
 const mock=t.mock.method(globalThis,'fetch',async (url,options={})=>{
  calls.push({url,options});
  if(url.endsWith('/attachments'))return Response.json({data:[]});
  if(options.method==='POST')return Response.json({id:'synthetic-forward'});
  return Response.json(email);
 });
 try{
  const res=response();
  await handler(signedRequest(data,opts),res);
  return {res,calls};
 }finally{
  mock.mock.restore();
  for(const [k,v] of Object.entries(saved)){if(v===undefined)delete process.env[k];else process.env[k]=v;}
 }
}

test('recipient isolation accepts only supported exact brand destinations',()=>{
 for(const to of [[BALI],['HELLO@RETREATPARTNERS.ID'],['Bali Inbox <hello@retreatpartners.id>']])assert.equal(resolveInboxRecipient({to}),BALI);
 assert.equal(resolveInboxRecipient({to:[CT]}),CT);
 for(const to of [[BALI,CT],[],undefined,['hello+tag@retreatpartners.id'],['hello@retreatpartners.id.attacker.example'],['hello@other.example']])assert.equal(resolveInboxRecipient({to}),'');
 assert.equal(resolveInboxRecipient({to:[BALI],received_for:[CT]}),'');
 assert.equal(resolveInboxRecipient({headers:{to:BALI}}),'');
});

test('both brands use their own sender, preserve reply-to, and forward only to configured owner',async t=>{
 for(const inbox of [BALI,CT]){
  const {res,calls}=await run(t,{to:[inbox]},{to:[inbox],from:'Customer <sender@example.net>',subject:'Synthetic test'});
  assert.equal(res.statusCode,200);
  assert.equal(res.body.forwardedId,'synthetic-forward');
  assert.equal(calls.length,3);
  const sent=JSON.parse(calls[2].options.body);
  assert.deepEqual(sent.to,['owner@example.net']);
  assert.ok(sent.from.endsWith('<'+inbox+'>'));
  assert.equal(sent.reply_to,'sender@example.net');
  assert.ok(sent.html.includes('Forwarded message · '+inbox.split('@')[1]));
 }
});

test('mixed and unrelated recipient events ignored before fetching body',async t=>{
 for(const to of [[BALI,CT],['other@example.net'],[],undefined]){
  const {res,calls}=await run(t,{to},{to:[CT]});
  assert.equal(res.statusCode,200);
  assert.deepEqual(res.body,{ok:true,skipped:'unsupported_recipient'});
  assert.equal(calls.length,0);
 }
});

test('unexpected fetched recipient is blocked before attachment retrieval or sending',async t=>{
 for(const to of [[CT],[BALI,CT],undefined]){
  const {res,calls}=await run(t,{to:[BALI]},{to,headers:{to:BALI}});
  assert.deepEqual(res.body,{ok:true,skipped:'unsupported_recipient'});
  assert.equal(calls.length,1);
  assert.equal(calls[0].options.method,undefined);
 }
});

test('Bali loop protection still applies',async t=>{
 const {res,calls}=await run(t,{to:[BALI]},{to:[BALI],from:'sender@example.net',headers:{'x-retreatpartners-forwarded':'1'}});
 assert.deepEqual(res.body,{ok:true,skipped:'loop'});
 assert.equal(calls.length,1);
});

test('invalid webhook signature remains blocked',async t=>{
 const {res,calls}=await run(t,{to:[BALI]},{to:[BALI]},{badSignature:true});
 assert.equal(res.statusCode,401);
 assert.equal(calls.length,0);
});

test('forwarding recipient has no legacy fallback',async()=>{
 const {parseForwardTo}=await import('../api/inbound.js');
 assert.deepEqual(parseForwardTo(''),[]);
 assert.deepEqual(parseForwardTo('owner@example.net,other@example.net'),[]);
 assert.deepEqual(parseForwardTo(BALI),[]);
 assert.deepEqual(parseForwardTo('owner@example.net'),['owner@example.net']);
});
