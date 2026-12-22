const TO=['bali@mychef.id','hello@personalfitness.id','k4tz4t2e+retreat@mail.grokbot.com'];
const FROM='Retreat Partners <hello@retreatpartners.id>';
import {createHash} from 'node:crypto'
import {villaFields} from '../web/assets/villa-fields.js'
import {bookingContext} from '../booking-context.mjs'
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
  const {fields,errors}=villaFields(body)
  if (Object.keys(errors).length) return send(400)
  if (Object.hasOwn(body,'profile')) {
    try {
      const context=bookingContext(body,'/api/villa-enquiry/')
      fields['Retreat brief']='\n'+context.brief
      fields.Language='English'
    } catch { return send(400) }
  }
  const token=process.env.RESEND_API_KEY
  if (!token) return send(503)
  const payload={
    from:FROM,to:TO,subject:'[Retreat Partners] Villa package request — '+fields.Name,
    text:'Villa retreat add-on enquiry via retreatpartners.id\n\n'+Object.entries(fields).map(([k,v])=>k+': '+v).join('\n'),
    ...(fields.Email?{reply_to:fields.Email}:{})
  }
  const key=createHash('sha256').update(JSON.stringify(payload)).digest('hex')
  try {
    const response=await fetch('https://api.resend.com/emails',{
      method:'POST',signal:AbortSignal.timeout(10000),
      headers:{Authorization:'Bearer '+token,'Content-Type':'application/json','Idempotency-Key':'villa-enquiry/'+key},
      body:JSON.stringify(payload)
    })
    if (!response.ok || !(await response.json()).id) return send(502)
    return send(200,true)
  } catch {return send(502)}
}
