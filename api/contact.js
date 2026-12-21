const EMAIL_RE=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const TO=['bali@mychef.id','hello@personalfitness.id','k4tz4t2e+retreat@mail.grokbot.com'];
const FROM='Retreat Partners <hello@retreatpartners.id>';
import {createHash} from 'node:crypto'
import {bookingContext} from '../booking-context.mjs'
const legacyRoles = {agency:'Travel agency', villa:'Villa manager', host:'Retreat host'}
const roles = {...legacyRoles, company:'Company or team', estate:'Private group or individual', optimizing:'Course organiser'}
const clean = (value, limit) => typeof value === 'string' ? value.trim().replace(/\s+/g,' ').slice(0,limit) : ''
const number = /^\+?[1-9]\d{7,14}$/

export default async function handler(req,res) {
  const send = (code,ok=false) => {
    res.statusCode=code
    res.setHeader('Content-Type','application/json')
    res.setHeader('Cache-Control','no-store')
    res.end(JSON.stringify({ok}))
  }
  if (req.method!=='POST') return send(405)
  if (req.headers['sec-fetch-site']==='cross-site') return send(403)
  if (Number(req.headers['content-length'])>16384) return send(413)
  let body=req.body
  try {
    if (typeof body==='string') body=JSON.parse(body)
  } catch { return send(400) }
  if (!body || typeof body!=='object') return send(400)
  if (body.website) return send(200,true)
  let context
  if (Object.hasOwn(body,'profile')) {
    try { context=bookingContext(body,'/api/contact/') }
    catch { return send(400) }
  }
  const name=clean(body.name,75)
  const role=clean(body.organiserType,20)
  const reply=clean(body.contact,120)
  const email=EMAIL_RE.test(reply)
  const size=String(body.groupSize??'').trim()
  if (!name || !Object.hasOwn(context ? roles : legacyRoles,role) ||
      (!email && !number.test(reply.replace(/[ ().-]/g,''))) ||
      (size && !/^[1-9]\d{0,3}$/.test(size))) return send(400)
  const agencyEnquiry=role==='agency' && Object.hasOwn(body,'brief')
  const company=clean(body.company,100)
  if (context) {
    if (['company','travel'].includes(context.profile) && !company) return send(400)
  } else if (agencyEnquiry && (!company || typeof body.brief!=='string' || body.brief.length>800)) return send(400)
  const token=process.env.RESEND_API_KEY
  if (!token) return send(503)
  const fields={
    Name:name, Role:roles[role], [email?'Email':'WhatsApp']:reply,
    Company:company, 'Estimated guests':size,
    Timeline:clean(body.dates,80), Language:body.lang==='id'?'Indonesian':'English'
  }
  if (context) fields['Retreat brief']='\n'+context.brief
  else if (agencyEnquiry) fields['Retreat brief']=clean(body.brief,800)
  const subject=agencyEnquiry?'Agency package enquiry':'Partner call requested'
  const text=subject+' via retreatpartners.id\n\n'+Object.entries(fields)
    .map(([k,v])=>k+': '+(v||'Open')).join('\n')
  const payload={from:FROM,to:TO,subject:'[Retreat Partners] '+(agencyEnquiry?'Agency package enquiry':'Partner call request')+' — '+name,
    text,...(email?{reply_to:reply}:{})}
  const key=createHash('sha256').update(JSON.stringify(payload)).digest('hex')
  try {
    const response=await fetch('https://api.resend.com/emails',{
      method:'POST',signal:AbortSignal.timeout(10000),
      headers:{Authorization:'Bearer '+token,'Content-Type':'application/json','Idempotency-Key':'partner-call/'+key},
      body:JSON.stringify(payload)
    })
    if (!response.ok || !(await response.json()).id) return send(502)
    return send(200,true)
  } catch {return send(502)}
}
