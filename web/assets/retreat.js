import {villaFields} from './villa-fields.js?v=454e5eee89'

const one = (selector, root = document) => root.querySelector(selector)
const all = (selector, root = document) => [...root.querySelectorAll(selector)]
const id = document.documentElement.lang === 'id'
const say = (english, indonesian) => id ? indonesian : english
const hero = one('.hero')
const header = one('header')
const nav = one('#nav')
const ways = one('#ways')
const choices = one('#choices')
const toggle = one('#toggle')
const small = matchMedia('(max-width:980px)')
const reduced = matchMedia('(prefers-reduced-motion: reduce)')

function showChoices(open) {
  choices.hidden = !open
  ways.setAttribute('aria-expanded', String(open))
}
function showMenu(open) {
  nav.classList.toggle('open', open)
  document.body.classList.toggle('nav-open', open)
  toggle.setAttribute('aria-expanded', String(open))
  showChoices(open && small.matches)
}
toggle.addEventListener('click', () => showMenu(!nav.classList.contains('open')))
ways.addEventListener('click', () => showChoices(choices.hidden))
small.addEventListener('change', () => showMenu(false))
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return
  if (nav.classList.contains('open')) { showMenu(false); toggle.focus() }
  else if (!choices.hidden) { showChoices(false); ways.focus() }
})
for (const type of ['click', 'focusin']) document.addEventListener(type, event => {
  if (!event.target.closest('#nav,#toggle') || (type === 'click' && event.target.closest('#nav a'))) showMenu(false)
  else if (!small.matches && !event.target.closest('.menuwrap')) showChoices(false)
})
for (const a of all('header nav a,footer nav a')) {
  if (!a.hash && a.pathname === location.pathname) {
    a.classList.add('is-current')
    a.setAttribute('aria-current','page')
  }
}
const oldLinks = {blueprint:'contact',scope:'contact',overview:'partners',experiences:'partners',setting:'operations',questions:'faq'}
const current = oldLinks[location.hash.slice(1)]
if (typeof current === 'string' && document.getElementById(current)) location.replace('#'+current)
const floating = one('.floating')
let last = scrollY, timer
function fold() {
  header.classList.toggle('is-scrolled', scrollY > 24)
  if (Math.abs(last - scrollY) < 10 || floating === document.activeElement) return
  floating.hidden = !small.matches || scrollY > last || scrollY < innerHeight || one('#contact').getBoundingClientRect().top < innerHeight
  last = scrollY
  if (!floating.hidden) {
    clearTimeout(timer)
    timer = setTimeout(() => {if (document.activeElement !== floating) floating.hidden=true},3600)
  }
}
window.addEventListener('scroll',fold,{passive:true})
window.addEventListener('pageshow',fold)
floating.addEventListener('click',()=> floating.hidden=true)
fold()

// A local film plays only while visible. Its still image remains usable without JS.
  const film = hero?.querySelector(".hero-film");
  const controls = hero?.querySelector(".film-controls");
  if (film && controls && film.canPlayType("video/mp4")) {
    const button = controls.querySelector(".film-toggle");
    const caption = controls.querySelector(".film-caption");
    const timeline = controls.querySelector(".film-timeline");
    const portrait = matchMedia("(max-aspect-ratio: 1/1)");
    const connection = navigator.connection;
    const [vertical, horizontal] = film.querySelectorAll("source");
    const sourceForViewport = () =>
      portrait.matches
        ? (vertical?.src ?? film.dataset.portrait)
        : (horizontal?.src ?? film.dataset.landscape);
    const saveData = () =>
      connection?.saveData ||
      (/^(slow-)?2g$/.test(connection?.effectiveType));
    const indonesian = document.documentElement.lang === "id";
    const playLabel = indonesian
      ? "Lanjutkan video latar"
      : "Resume background video";
    let userPaused = false;
    let waitingForGesture = false;
    const showPoster = () => {
      hero.classList.remove("has-frame");
      film.classList.add("awaiting-playback");
    };
    showPoster();
    film.defaultMuted = true;
    film.muted = true;
    film.playsInline = true;
    const pauseLabel = indonesian
      ? "Jeda video latar"
      : "Pause background video";
    const scenes = film.dataset.scenes.split("|").map((cue) => {
      const [frame, label] = cue.split(":");
      const segment = document.createElement("span");
      timeline.append(segment);
      return { start: Number(frame) / 24, label, segment };
    });
    let current = -1;
    const canObserve = "IntersectionObserver" in window;
    let visible =
      !canObserve || (film.autoplay && hero.getBoundingClientRect().bottom > 0);
    // Avoid restarting a request the HTML parser has already made.
    let activeSource = film.autoplay
      ? film.currentSrc || sourceForViewport()
      : "";
    let requested = !reduced.matches && !saveData();
    let failed = false;
    let attempt = 0;

    const updateScene = () => {
      if (!Number.isFinite(film.duration)) return;
      const time = film.currentTime;
      let i = scenes.length - 1;
      while (i > 0 && time < scenes[i].start) i--;
      const { start, label, segment } = scenes[i];
      if (i !== current) {
        current = i;
        caption.textContent = label;
        scenes.forEach(({ segment }, n) => {
          segment.classList.toggle("complete", n < i);
          segment.classList.toggle("current", n === i);
        });
        if (!reduced.matches)
          caption.animate?.(
            [
              { opacity: 0, transform: "translateY(4px)" },
              { opacity: 1, transform: "translateY(0)" },
            ],
            { duration: 400, easing: "ease-out" },
          );
      }
      const end = scenes[i + 1]?.start ?? film.duration;
      segment.style.setProperty(
        "--played",
        ((time - start) / (end - start)).toFixed(3),
      );
    };
    const setPlaying = (playing) => {
      controls.hidden = failed || (!playing && !userPaused);
      controls.classList.toggle("is-playing", playing);
      button.setAttribute("aria-label", playing ? pauseLabel : playLabel);
    };
    const syncFilm = () => {
      const id = ++attempt;
      if (failed || !visible || document.hidden || !requested) {
        film.pause();
        return;
      }
      const src = sourceForViewport();
      if (activeSource !== src) {
        showPoster();
        activeSource = src;
        film.src = src;
      }
      film.muted = true;
      if (!film.paused) return;
      film.play().catch((error) => {
        if (attempt !== id) return;
        if (!film.paused) return;
        waitingForGesture = error.name === "NotAllowedError";
        showPoster();
        setPlaying(false);
      });
    };
    const onPlaying = () => {
      if (film.paused) return;
      if (!requested || !visible || document.hidden) {
        film.pause();
        return;
      }
      waitingForGesture = false;
      film.classList.remove("awaiting-playback");
      hero.classList.add("has-frame");
      updateScene();
      setPlaying(true);
    };
    film.addEventListener("playing", onPlaying);
    film.addEventListener("timeupdate", updateScene);
    film.addEventListener("pause", () => {
      if (!film.paused) return;
      if (!userPaused && film.currentTime < 0.1) showPoster();
      if (!userPaused && requested && visible && !document.hidden)
        waitingForGesture = true;
      setPlaying(false);
    });
    const onError = (event) => {
      // WebKit also reports an error for a source skipped by its media query.
      if (event && event.target !== film && event.target.src !== activeSource)
        return;
      failed = true;
      film.autoplay = false;
      controls.hidden = true;
      showPoster();
    };
    film.addEventListener("error", onError, true);
    button.addEventListener("click", () => {
      userPaused = !film.paused;
      requested = !userPaused;
      syncFilm();
    });
    if (canObserve) {
      new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        syncFilm();
      }).observe(hero);
    }
    const respectPreferences = () => {
      if (reduced.matches || saveData()) {
        requested = false;
        syncFilm();
      }
    };
    reduced.addEventListener("change", respectPreferences);
    connection?.addEventListener?.("change", respectPreferences);
    portrait.addEventListener("change", syncFilm);
    document.addEventListener("visibilitychange", syncFilm);
    window.addEventListener("pageshow", syncFilm);
    window.addEventListener("pagehide", () => film.pause());
    // Retry once on a trusted interaction if the browser denied autoplay.
    const unlock = () => {
      if (!waitingForGesture || !visible || !requested || document.hidden)
        return;
      waitingForGesture = false;
      syncFilm();
    };
    document.addEventListener("touchend", unlock, { passive: true });
    document.addEventListener("click", unlock);
    document.addEventListener("keydown", unlock);
    film.addEventListener("canplay", () => {
      if (film.paused && !waitingForGesture && requested) syncFilm();
    });
    if (
      film.error ||
      (activeSource &&
        film.currentSrc &&
        film.networkState === film.NETWORK_NO_SOURCE)
    )
      onError();
    if (!failed && !film.paused && film.readyState >= film.HAVE_CURRENT_DATA)
      onPlaying();
    syncFilm();
  }

const form = one('#contact-form')
const profile = form.dataset.profile
const ds = form.dataset
const fields = form.elements
const preferences = one('.preferences',form)
const status = one('.status',form)
const service = one('[name=services][value=booking]',form)
const setup = fields.bookingSupport
const submit = one('[type=submit]',form)
const draft = one('.draft',form)
const selectedRole = new URLSearchParams(location.search).get('organiser')
if (fields.organiserType.options) {
  const opt = [...fields.organiserType.options].find(o=>o.value === selectedRole)
  if (opt) opt.selected = opt.defaultSelected = true
}
function setupOptions() {
  if(!service) return
  const active = setup.value !== 'none'
  service.checked = active
  fields.platform.disabled = !active
  fields.platform.closest('label').hidden = !active
}
setup.addEventListener('change', setupOptions)
service?.addEventListener('change', () => {
  setup.value = service.checked ? 'review' : 'none'
  setupOptions()
})
for (const link of all('[data-setup]')) link.addEventListener('click',()=>{
  preferences.open = true
  if (setup.value === 'none') setup.value = 'review'
  setupOptions()
})
setupOptions()

function validate(){
  const errors = profile === 'villa' ? villaFields(Object.fromEntries(new FormData(form))).errors : {}
  for (const input of all('input:not([type=checkbox]),select,textarea',form)){
    const value = input.value.trim()
    let error = errors[input.name] || ''
    if (input.required && !value) error = ds.missing
    else if (input === fields.contact && value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) &&
             !/^\+?[1-9]\d{7,14}$/.test(value.replace(/[ ().-]/g,''))) error = ds.invalid
    input.setCustomValidity(error)
    if (input.validity.valid) input.removeAttribute('aria-invalid')
  }
}
function announce(message) {
  status.textContent = message
  status.focus()
}
form.addEventListener('input',()=> {validate(); if(!submit.disabled) status.replaceChildren()})
form.addEventListener('invalid',event=>{
  const input=event.target
  input.setAttribute('aria-invalid','true')
  if(input.closest('details')) input.closest('details').open=true
  if(input === one(':invalid',form)) status.textContent=input.validationMessage
},true)
function readBrief() {
  validate()
  if(!form.reportValidity() || fields.website.value) return null
  const data=new FormData(form)
  const payload={...Object.fromEntries(data),profile,lang:document.documentElement.lang,services:data.getAll('services')}
  payload.brief = all('[data-extra]',form).flatMap(field=>{
    delete payload[field.name]
    return field.value.trim() ? [field.dataset.extra+': '+field.value.trim()] : []
  }).join('\n')
  if(payload.groupSize) payload.groupSize=String(Number(payload.groupSize))
  return payload
}
const roles={villa:'Villa manager',agency:'Travel agency',host:'Retreat host',estate:'Private group',company:'Company',optimizing:'Course organiser'}
function draftURL(payload) {
  const lines=[say('Hello Retreat Partners, I’d like to discuss a Bali retreat.','Halo Retreat Partners, saya ingin membahas rencana retreat di Bali.'),ds.source]
  const role=fields.organiserType.selectedOptions?.[0]?.textContent || roles[payload.organiserType]
  lines.push(role)
  for(const input of all('input:not([type=hidden]):not([hidden]),select,textarea',form)) {
    if(input.disabled || !input.value.trim() || input === fields.organiserType || input.name==='website') continue
    if(input.type==='checkbox') {
      if(input.checked) lines.push(input.closest('label').textContent.trim())
      continue
    }
    if (input.value==='unsure' || input.value==='none') continue
    const label=input.closest('label')?.childNodes[0]?.textContent.trim()||input.name
    lines.push(label+': '+(input.selectedOptions?.[0]?.textContent || input.value.trim()))
  }
  return 'https://wa.me/6289674072020?text='+encodeURIComponent(lines.join('\n'))
}
draft.addEventListener('click',()=>{
  const payload=readBrief()
  if(!payload) return
  const url=draftURL(payload)
  announce(say('Draft only. Choose Send in WhatsApp to deliver it. ','Draf saja. Pilih Kirim di WhatsApp untuk mengirim pesan. '))
  const link=document.createElement('a')
  link.href=url
  link.rel='noopener noreferrer'
  link.target='_blank'
  link.textContent=say('Open draft','Buka draf')
  status.append(link)
  window.dataLayer?.push({event:'whatsapp_draft',source_profile:profile,page_path:location.pathname})
  window.open(url,'_blank','noopener,noreferrer')
})
form.addEventListener('submit',async event=>{
  event.preventDefault()
  if(submit.disabled) return
  const payload=readBrief()
  if(!payload) return
  const label=submit.textContent
  submit.disabled=draft.disabled=true
  submit.textContent=status.textContent=ds.pending
  const entries=[...new FormData(form)]
  try {
    const response=await fetch(form.action,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload),signal:AbortSignal.timeout(15000)})
    if(!response.ok || (await response.json()).ok!==true) throw Error('Unconfirmed')
    form.dispatchEvent(new CustomEvent('rp-form-success',{detail:{enquiry_type:payload.organiserType,profile}}))
    if(JSON.stringify(entries)===JSON.stringify([...new FormData(form)])){
      form.reset()
      preferences.open=false
      setupOptions()
    }
    announce(ds.sent)
  }catch{
    form.dispatchEvent(new CustomEvent('rp-form-error',{detail:{error_type:'delivery'}}))
    announce(ds.failed+' ')
    status.append(one('.direct a[href^="mailto:"]').cloneNode(true))
  }finally{
    submit.disabled=draft.disabled=false
    submit.textContent=label
  }
})

// The worksheets use only the visitor’s browser. Values are excluded from analytics.
for (const model of all('[data-model]')) {
  const inputs=all('input',model), output=one('output',model)
  const money=n=>'IDR '+n.toLocaleString('en-GB')
  const render=()=>{
    const [a,b,c,d,plus,premium,extra]=inputs.map(input=>input.valueAsNumber)
    if(inputs.some(i=>!i.value||!i.validity.valid)) {
      const invalid = inputs.find(i=>!i.value||!i.validity.valid)
      output.textContent='Enter a whole number from '+invalid.min+' to '+invalid.max+' for '+invalid.closest('label').textContent.trim().toLowerCase()+'.'
      return
    }
    if(model.dataset.model==='course'){
      if(plus>a){output.textContent='Premium places cannot exceed total paying guests.';return}
      const net=(d-c)*(a-plus)+(premium-c)*plus-b-extra
      const remaining=b+extra-(premium-c)*plus
      const minimum=remaining<=0 ? plus : d>c ? plus+Math.ceil(remaining/(d-c)) : null
      const condition=plus?' with '+plus+' premium and the rest at the standard rate':''
      output.textContent=(net<0?'Shortfall of ':'Contribution of ')+money(Math.abs(net))+' at '+a+' paid places. '+
        (minimum===null?'Standard tickets cannot cover the remaining costs at this price.':d<c?'Each additional standard ticket reduces contribution.':'Break-even at '+minimum+' paid places'+condition+', if capacity and costs hold.')
    }else{
      output.textContent='Package total for '+a+(a===1?' guest':' guests')+' · '+money(a*b)+'. Accommodation is separate.'
    }
  }
  for(const input of inputs) input.addEventListener('input',render)
  render()
}
if(['retreatpartners.id','www.retreatpartners.id'].includes(location.hostname)){
  const tag=document.createElement('script')
  tag.src='/assets/gtm.js'
  document.head.append(tag)
}
