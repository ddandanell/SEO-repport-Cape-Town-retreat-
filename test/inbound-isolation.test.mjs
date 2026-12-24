import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createHmac} from 'node:crypto';
import handler, {isBaliInboxRecipient} from '../api/inbound.js';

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
 const env={RESEND_WEBHOOK_SECRET:SIGNING_KEY,RESEND_INBOUND_API_KEY:FAKE_KEY,INBOUND_FORWARD_TO:'bali@mychef.id'};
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

test('recipient isolation accepts only an exact Bali destination',()=>{
 for(const to of [[BALI],['HELLO@RETREATPARTNERS.ID'],['Bali Inbox <hello@retreatpartners.id>']])assert.equal(isBaliInboxRecipient({to}),true);
 for(const to of [[CT],[BALI,CT],[],undefined,['hello+tag@retreatpartners.id'],['hello@retreatpartners.id.attacker.example']])assert.equal(isBaliInboxRecipient({to}),false);
 assert.equal(isBaliInboxRecipient({to:[BALI],received_for:[CT]}),false);
 assert.equal(isBaliInboxRecipient({headers:{to:BALI}}),false);
});

test('Bali event may be forwarded only after fresh recipient check',async t=>{
 const {res,calls}=await run(t,{to:[BALI]},{to:[BALI],from:'sender@example.net',subject:'Synthetic test'});
 assert.equal(res.statusCode,200);
 assert.equal(res.body.forwardedId,'synthetic-forward');
 assert.equal(calls.length,3);
 const sent=JSON.parse(calls[2].options.body);
 assert.deepEqual(sent.to,['bali@mychef.id']);
 assert.match(sent.from,/@retreatpartners\.id>/);
});

test('Cape Town and mixed-recipient events are ignored prior to fetching email content',async t=>{
 for(const to of [[CT],[BALI,CT],[],undefined]){
  const {res,calls}=await run(t,{to},{to:[CT]});
  assert.equal(res.statusCode,200);
  assert.deepEqual(res.body,{ok:true,skipped:'non_bali_recipient'});
  assert.equal(calls.length,0);
 }
});

test('unexpected fetched recipient is blocked before attachment retrieval or sending',async t=>{
 for(const to of [[CT],[BALI,CT],undefined]){
  const {res,calls}=await run(t,{to:[BALI]},{to,headers:{to:BALI}});
  assert.deepEqual(res.body,{ok:true,skipped:'non_bali_recipient'});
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
