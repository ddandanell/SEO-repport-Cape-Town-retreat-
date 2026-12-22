// Shared by the villa form and its serverless handler.
export function villaFields(data) {
  const errors={}
  const field=(key,limit)=>{
    const value=typeof data[key]==='string' ? data[key].trim().replace(/\s+/g,' ') : ''
    if(!value || value.length>limit) errors[key]='Please complete this field.'
    return value
  }
  const name=field('name',75)
  const company=field('company',100)
  let property=field('property',1000)
  const capacity=field('capacity',80)
  const rate=(data.rate ? field('rate',24) : '').replace(/^(IDR|Rp)\s*/i,'')
  const contact=field('contact',120)
  const email=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact)
  if(!email && !/^\+?[1-9]\d{7,14}$/.test(contact.replace(/[ ().-]/g,'')))
    errors.contact='Enter an email or a WhatsApp number with country code.'
  if(!/[1-9]/.test(capacity)) errors.capacity='Enter a number of villas or bedrooms.'
  if(data.rate && !/^[1-9]\d{0,2}([., ]\d{3})*$|^[1-9]\d+$/.test(rate))
    errors.rate='Enter a whole amount in IDR, for example 7,500,000.'
  if(!/^https?:\/\//i.test(property)) property='https://'+property
  try {
    const url=new URL(property)
    if(!/^[\w.-]+\.[a-z]{2,}$/i.test(url.hostname) || url.username || url.password || /\s/.test(property)) throw Error()
  } catch { errors.property='Enter a property link, for example yourvilla.com.' }
  const fields={Name:name,Company:company,Property:property,'Villas / bedrooms':capacity,
    'Nightly rate (IDR)':rate.replace(/[., ]/g,'') || 'Open',[email?'Email':'WhatsApp']:contact}
  return {fields,errors}
}
