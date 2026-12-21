import {villaFields} from './villa-fields.js'
const nav = document.querySelector('#nav')
const toggle = document.querySelector('#toggle')
const form = document.querySelector('#contact-form')
const statusLine = form.querySelector('.status')
const submit = form.querySelector('button')
const label = submit.firstChild.textContent
const strings = form.dataset

function menu(open) {
  toggle.setAttribute('aria-expanded', String(open))
  nav.classList.toggle('open', open)
}
toggle.addEventListener('click', () => menu(!nav.classList.contains('open')))
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && nav.classList.contains('open')) {
    menu(false)
    toggle.focus()
  }
})
document.addEventListener('focusin', e => {
  if (!nav.contains(e.target) && e.target !== toggle) menu(false)
})
document.addEventListener('click', e => {
  if (!toggle.contains(e.target)) menu(false)
})
window.matchMedia('(min-width:981px)').addEventListener('change', () => menu(false))

function validate() {
  const {errors}=villaFields(Object.fromEntries(new FormData(form)))
  for (const input of form.querySelectorAll('input[required]')) input.setCustomValidity(errors[input.name] || '')
}
form.addEventListener('input', () => {
  validate()
  if (!submit.disabled) statusLine.textContent = ''
})
form.addEventListener('submit', async e => {
  e.preventDefault()
  validate()
  if (submit.disabled || !form.reportValidity()) return
  const data = Object.fromEntries(new FormData(form))
  submit.disabled = true
  submit.firstChild.textContent = strings.pending
  statusLine.textContent = ''
  try {
    const res = await fetch(form.action, {
      method:'POST', headers:{'Content-Type':'application/json'},
      body:JSON.stringify(data), signal:AbortSignal.timeout(15000)
    })
    if (!res.ok || !(await res.json()).ok) throw new Error('Delivery failed')
    form.dispatchEvent(new CustomEvent('rp-form-success', {detail:{enquiry_type:'villa'}}))
    form.reset()
    statusLine.textContent = strings.sent
  } catch {
    form.dispatchEvent(new CustomEvent('rp-form-error', {detail:{error_type:'delivery'}}))
    statusLine.textContent = strings.failed + ' '
    const links = document.querySelectorAll('.direct a')
    const wa = links[0].cloneNode(true)
    const mail = links[2].cloneNode(true)
    const {fields}=villaFields(data)
    const details = 'I’d like a villa retreat add-on preview.\n'+Object.entries(fields).map(([k,v])=>k+': '+v).join('\n')
    // Add personal details only when the visitor chooses a delivery channel.
    wa.addEventListener('click', () => {wa.search = '?text=' + encodeURIComponent(details)})
    mail.addEventListener('click', () => {mail.search = '?subject=Retreat%20Partners&body=' + encodeURIComponent(details)})
    statusLine.append(wa,mail)
  } finally {
    submit.disabled = false
    submit.firstChild.textContent = label
    statusLine.focus()
  }
})
if (['www.retreatpartners.id','retreatpartners.id'].includes(location.hostname)) {
  window.addEventListener('load', () => {
    const script = document.createElement('script')
    script.src = '/assets/gtm.js'
    document.head.append(script)
  })
}
