const nav = document.querySelector('#nav')
const toggle = document.querySelector('#toggle')
const form = document.querySelector('#contact-form')
const reply = form.elements.contact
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
  const role = e.target.closest('[data-role]')?.dataset.role
  if (role) {
    form.elements.organiserType.value = role
    if (!submit.disabled) statusLine.textContent = ''
  }
})
window.matchMedia('(min-width:981px)').addEventListener('change', () => menu(false))
const legacy = {blueprint:'contact',scope:'contact',overview:'partners',experiences:'partners',setting:'operations',questions:'contact'}
const destination = legacy[location.hash.slice(1)]
if (typeof destination === 'string') location.replace('#'+destination)
const role = new URLSearchParams(location.search).get('organiser')
if (form.elements.organiserType.type !== 'hidden' && ['host','agency','villa'].includes(role)) form.elements.organiserType.value = role

const email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const phone = /^\+?[1-9]\d{7,14}$/
function validate() {
  const value = reply.value.trim()
  const valid = email.test(value) || phone.test(value.replace(/[ ().-]/g, ''))
  reply.setCustomValidity(!value || valid ? '' : strings.invalid)
  const company = form.elements.company
  if (company.required) company.setCustomValidity(company.value && !company.value.trim() ? strings.missing : '')
  const name = form.elements.name
  name.setCustomValidity(name.value && !name.value.trim() ? strings.missing : '')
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
  data.lang = document.documentElement.lang
  if (data.groupSize) data.groupSize = String(Number(data.groupSize))
  submit.disabled = true
  submit.firstChild.textContent = strings.pending
  statusLine.textContent = ''
  try {
    const res = await fetch(form.action, {
      method:'POST', headers:{'Content-Type':'application/json'},
      body:JSON.stringify(data), signal:AbortSignal.timeout(15000)
    })
    if (!res.ok || !(await res.json()).ok) throw new Error('Delivery failed')
    form.dispatchEvent(new CustomEvent('rp-form-success', {detail:{enquiry_type:data.organiserType}}))
    form.reset()
    statusLine.textContent = strings.sent
  } catch {
    form.dispatchEvent(new CustomEvent('rp-form-error', {detail:{error_type:'delivery'}}))
    statusLine.textContent = strings.failed + ' '
    const links = document.querySelectorAll('.direct a')
    const wa = links[0].cloneNode(true)
    const mail = links[2].cloneNode(true)
    const greeting = new URL(wa.href).searchParams.get('text')
    const details = [greeting, data.name, form.elements.organiserType.selectedOptions?.[0]?.text || 'Travel agency',
      data.company, data.contact, data.groupSize && (data.groupSize + (data.lang === 'id' ? ' peserta' : ' guests')), data.dates, data.brief]
      .filter(Boolean).join('\n')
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
