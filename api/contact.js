const EMAIL_RE=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const TO=['bali@mychef.id','hello@personalfitness.id','k4tz4t2e+retreat@mail.grokbot.com'];
const FROM='Retreat Partners <hello@retreatpartners.id>';

const ORGANISER={
 host:'Yoga, fitness or wellness host',
 mastermind:'Mastermind or coaching group',
 studio:'Studio or gym',
 agency:'Travel agency',
 company:'Company offsite',
 villa:'Villa partner',
 private:'Private group',
 general:'General enquiry'
};
const ORGANISER_ID={
 host:'Host yoga, fitness atau wellness',
 mastermind:'Grup mastermind atau coaching',
 studio:'Studio atau gym',
 agency:'Agen perjalanan',
 company:'Offsite perusahaan',
 villa:'Mitra vila',
 private:'Kelompok pribadi',
 general:'Pertanyaan umum'
};
const ADDONS={
 'villa-match':'Villa and location matching for 6 to 25 guests',
 'chef-meals':'Private chef meals picked meal by meal',
 'plant-based':'Vegetarian & plant-based menus',
 'snacks-lunches':'Post-session snacks & packed lunches',
 'welcome-farewell':'Welcome & farewell dinners',
 'cooking-market':'Cooking class & local market visit',
 transfers:'Cars, airport transfers & island transport',
 'equipment-tech':'Equipment, laptops, AV & on-site gear',
 'bed-map':'Bed map & first-day guest guide',
 'call-room':'Quiet call room & meeting setup check',
 activities:'Team & group activities',
 reporting:'Dedicated PM daily reporting & budget tracking',
 'coordinator-rain':'Agreed on-site coordinator hours & rain plan',
 'white-label':'White-label / forwardable version for agencies & villa managers'
};
const DEPOSIT={yes:'Yes',taking:'Taking bookings now',planning:'Still planning'};
const BOOKED={nothing:'Nothing yet',match:'Need help matching a villa',villa:'Villa booked',flights:'Flights or dates set',almost:'Almost everything'};
const MEALS={breakfasts:'Breakfasts',lunches:'Lunches',dinners:'Dinners','plant-based':'Vegetarian / plant-based',allergies:'Allergies'};
const ROOMS={separate:'Separate beds',twin:'Twin share',private:'Private rooms',mix:'A mix'};
const FOCUS={exec:'Company & Executive Offsite',mastermind:'Mastermind & Strategy',perf:'Fitness & Active Training',rest:'Yoga, Health & Recovery'};
const LENGTH={day:'One day',three:'3-day retreat',five:'5-day stay'};
const GROUP={small:'6 to 10 guests',mid:'11 to 18 guests',large:'19 to 25 guests'};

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
function asList(value){
 if(Array.isArray(value))return value;
 if(typeof value==='string'&&value.trim())return value.split(',');
 return [];
}
function pickKeys(value,map){
 const seen=new Set();
 for(const item of asList(value)){
  const key=clip(item,40);
  if(map[key])seen.add(key);
 }
 return Object.keys(map).filter(key=>seen.has(key));
}
function pickKey(value,map){
 const key=clip(value,40);
 return map[key]?key:'';
}
function parseCount(value,min,max){
 const raw=clip(value,8);
 if(!raw)return '';
 const n=Number(raw);
 if(!Number.isFinite(n))return '';
 const rounded=Math.round(n);
 if(rounded<min||rounded>max)return '';
 return String(rounded);
}
function organiserKeyFrom(body){
 const direct=pickKey(body.organiserType,ORGANISER);
 if(direct)return direct;
 const label=clip(body.organiserLabel||body.type,80).toLowerCase();
 for(const [key,en] of Object.entries(ORGANISER)){
  if(label===en.toLowerCase()||label===ORGANISER_ID[key].toLowerCase())return key;
 }
 const legacy={
  'retreat host or teacher':'host',
  'penyelenggara atau guru retreat':'host',
  'general enquiry':'general',
  'pertanyaan umum':'general',
  'villa partnership':'villa',
  'kemitraan vila':'villa',
  'corporate offsite':'company',
  'offsite korporat':'company',
  'private villa retreat':'private',
  'retreat vila pribadi':'private'
 };
 return legacy[label]||'';
}
function inquiryFields(body,req){
 const organiserKey=organiserKeyFrom(body);
  const paying=parseCount(body.payingGuests||body.groupSize,6,25);
  const staff=parseCount(body.staffCount,0,25);
 const payingNum=paying?Number(paying):0;
 const staffNum=staff?Number(staff):0;
 const headcount=paying||staff?String(payingNum+staffNum):'';
 const addonKeys=pickKeys(body.addons,ADDONS);
 const mealKeys=pickKeys(body.meals,MEALS);
 return {
  name:clip(body.name,75),
  email:clip(body.email,120).toLowerCase(),
  phone:clip(body.phone,40),
  area:clip(body.area,140),
  dates:clip(body.dates,80),
  groupSize:clip(body.groupSize||body.payingGuests,20),
  payingGuests:paying,
  staffCount:staff,
  headcount,
  organiserKey,
  organiserLabel:organiserKey?ORGANISER[organiserKey]:clip(body.type||body.organiserLabel,80),
  depositKey:pickKey(body.depositStage,DEPOSIT),
  bookedKey:pickKey(body.bookedStatus,BOOKED),
  mealKeys,
  dietaryNotes:clip(body.dietaryNotes,180),
  addonKeys,
  spendLimit:clip(body.spendLimit,80),
  spendCovers:clip(body.spendCovers,120),
  roomKey:pickKey(body.roomPreference,ROOMS),
  approver:clip(body.approver,80),
  focusKey:pickKey(body.focus,FOCUS),
  lengthKey:pickKey(body.length,LENGTH),
  groupBand:pickKey(body.groupBand,GROUP),
  message:multiline(body.message,2000),
  page:pageUrl(req,body),
  lang:clip(body.lang,8)==='id'?'id':'en'
 };
}
function shown(map,key){
 return key&&map[key]?map[key]:'';
}
function listShown(map,keys){
 return keys.map(key=>map[key]).filter(Boolean).join(', ');
}
function readiness(fields){
 return {
  buyer:fields.organiserLabel||'Not provided',
  headcount:fields.headcount||'Not provided',
  deposit:shown(DEPOSIT,fields.depositKey)||'Not provided',
  booked:shown(BOOKED,fields.bookedKey)||'Not provided',
  budget:fields.spendLimit||'Not provided',
  addons:String(fields.addonKeys.length)
 };
}
function textBody(fields){
 const ready=readiness(fields);
 return [
  'Retreat Partners (retreatpartners.id)',
  'New Bali retreat inquiry',
  '',
  'LEAD READINESS SUMMARY',
  'Buyer type: '+ready.buyer,
  'Total headcount (paying + staff): '+ready.headcount,
  'Deposit stage: '+ready.deposit,
  'What is booked: '+ready.booked,
  'Budget cap: '+ready.budget,
  'Add-ons count: '+ready.addons,
  '',
  'Name: '+fields.name,
  'Email: '+fields.email,
  'Phone/WhatsApp: '+(fields.phone||'Not provided'),
  'Who they are planning for: '+(fields.organiserLabel||'Not provided'),
  'Area/Villa: '+(fields.area||'Not provided'),
  'Dates: '+(fields.dates||'Not provided'),
  'Paying guests: '+(fields.payingGuests||fields.groupSize||'Not provided'),
  'Hosts/staff needing beds or meals: '+(fields.staffCount||'Not provided'),
  'Have guests paid a deposit: '+(shown(DEPOSIT,fields.depositKey)||'Not provided'),
  'What is already booked: '+(shown(BOOKED,fields.bookedKey)||'Not provided'),
  'Meals & dietary needs: '+(listShown(MEALS,fields.mealKeys)||'Not provided'),
  'Dietary notes: '+(fields.dietaryNotes||'Not provided'),
  'Selected add-ons: '+(listShown(ADDONS,fields.addonKeys)||'None selected'),
  'Spending limit: '+(fields.spendLimit||'Not provided'),
  'Limit should cover: '+(fields.spendCovers||'Not provided'),
  'Room preference: '+(shown(ROOMS,fields.roomKey)||'Not provided'),
  'Who signs off: '+(fields.approver||'Not provided'),
  'Blueprint group size: '+(shown(GROUP,fields.groupBand)||'Not provided'),
  'Blueprint focus: '+(shown(FOCUS,fields.focusKey)||'Not provided'),
  'Blueprint length: '+(shown(LENGTH,fields.lengthKey)||'Not provided'),
  'Language: '+(fields.lang==='id'?'Indonesian':'English'),
  'Page URL: '+fields.page,
  '',
  'Message:',
  fields.message||'Not provided'
 ].join('\n');
}
function htmlBody(fields){
 const ready=readiness(fields);
 const row=(label,value)=>'<tr><td style="padding:8px 12px;border-bottom:1px solid #e6e1d4;color:#5b6b63;width:220px;vertical-align:top">'+escapeHtml(label)+'</td><td style="padding:8px 12px;border-bottom:1px solid #e6e1d4;color:#143c30">'+escapeHtml(value||'Not provided')+'</td></tr>';
 return '<div style="font-family:Georgia,serif;background:#faf8f0;padding:24px;color:#143c30">'+
  '<p style="margin:0 0 8px;font-size:12px;letter-spacing:.16em;text-transform:uppercase">Retreat Partners · retreatpartners.id</p>'+
  '<h1 style="margin:0 0 16px;font-weight:400;font-size:28px">New Bali retreat inquiry</h1>'+
  '<p style="margin:0 0 20px">A visitor sent this inquiry from the Retreat Partners website. Reply directly to reach them.</p>'+
  '<h2 style="margin:0 0 8px;font-size:18px;font-weight:400">Lead Readiness Summary</h2>'+
  '<table style="width:100%;border-collapse:collapse;background:#fff;border:1px solid #e6e1d4;margin:0 0 20px">'+
  row('Buyer type',ready.buyer)+
  row('Total headcount (paying + staff)',ready.headcount)+
  row('Deposit stage',ready.deposit)+
  row('What is booked',ready.booked)+
  row('Budget cap',ready.budget)+
  row('Add-ons count',ready.addons)+
  '</table>'+
  '<table style="width:100%;border-collapse:collapse;background:#fff;border:1px solid #e6e1d4">'+
  row('Name',fields.name)+
  row('Email',fields.email)+
  row('Phone/WhatsApp',fields.phone)+
  row('Who they are planning for',fields.organiserLabel)+
  row('Area/Villa',fields.area)+
  row('Dates',fields.dates)+
  row('Paying guests',fields.payingGuests||fields.groupSize)+
  row('Hosts/staff needing beds or meals',fields.staffCount)+
  row('Have guests paid a deposit',shown(DEPOSIT,fields.depositKey))+
  row('What is already booked',shown(BOOKED,fields.bookedKey))+
  row('Meals & dietary needs',listShown(MEALS,fields.mealKeys))+
  row('Dietary notes',fields.dietaryNotes)+
  row('Selected add-ons',listShown(ADDONS,fields.addonKeys)||'None selected')+
  row('Spending limit',fields.spendLimit)+
  row('Limit should cover',fields.spendCovers)+
  row('Room preference',shown(ROOMS,fields.roomKey))+
  row('Who signs off',fields.approver)+
  row('Blueprint group size',shown(GROUP,fields.groupBand))+
  row('Blueprint focus',shown(FOCUS,fields.focusKey))+
  row('Blueprint length',shown(LENGTH,fields.lengthKey))+
  row('Language',fields.lang==='id'?'Indonesian':'English')+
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
