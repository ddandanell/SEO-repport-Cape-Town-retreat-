const $ = selector => document.querySelector(selector);
const nav = $('#menu'), menu = $('.menu'), mast = $('.mast'), scrim = $('.menu-scrim');
const reduceMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const compactNav = matchMedia('(max-width:1100px)');
let lockedY = 0;

function toggleMenu(on){
 if(!nav||!menu)return;
 const open=Boolean(on)&&compactNav.matches;
 const wasOpen=nav.classList.contains('open');
 if(open&&!wasOpen)lockedY=window.scrollY;
 nav.classList.toggle('open',open);
 menu.setAttribute('aria-expanded',String(open));
 menu.setAttribute('aria-label',open?(menu.dataset.close||'Close menu'):(menu.dataset.open||'Open menu'));
 document.documentElement.classList.toggle('menu-open',open);
 document.body.classList.toggle('menu-open',open);
 document.body.style.top=open?`-${lockedY}px`:'';
 if(scrim){
  scrim.hidden=!open;
  scrim.setAttribute('aria-hidden',String(!open));
 }
 if(!open&&wasOpen){
  window.scrollTo(0,lockedY);
  requestAnimationFrame(()=>window.scrollTo(0,lockedY));
 }
 syncStuck();
}

if(menu){
 menu.hidden=false;
 menu.onclick=()=>toggleMenu(!nav.classList.contains('open'));
}
if(scrim)scrim.onclick=()=>{toggleMenu(false);menu?.focus({preventScroll:true})};
compactNav.addEventListener('change',()=>toggleMenu(false));
nav?.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>toggleMenu(false)));
nav?.addEventListener('click',e=>{if(e.target===nav)toggleMenu(false)});
for(const type of ['focusin','click']){
 document.addEventListener(type,e=>{
  if(!nav?.classList.contains('open'))return;
  if(e.target.closest('header')&&!e.target.closest('.menu-scrim'))return;
  toggleMenu(false);
 });
}
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&nav?.classList.contains('open')){toggleMenu(false);menu.focus({preventScroll:true})}
});

function syncStuck(){
 const y=document.body.classList.contains('menu-open')?lockedY:window.scrollY;
 document.body.classList.toggle('has-scrolled',y>220);
 if(!mast)return;
 document.documentElement.style.setProperty('--mast-h',mast.offsetHeight+'px');
 const hero=$('.hero');
 if(!hero){mast.classList.add('is-stuck');return}
 mast.classList.toggle('is-stuck',y>Math.max(24,hero.offsetHeight-mast.offsetHeight-16));
}
syncStuck();
addEventListener('scroll',syncStuck,{passive:true});
addEventListener('resize',syncStuck,{passive:true});

/* Live WITA clock */
const clock=$('#clock');
if(clock){
 const local=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Makassar',hour:'2-digit',minute:'2-digit'});
 function tick(){clock.textContent=local.format(new Date())+' WITA'}
 tick();setInterval(tick,15000);
}

/* Scroll-reveal choreography (compositor-only, once-only, hero untouched for LCP) */
if(!reduceMotion() && 'IntersectionObserver' in window){
 const revealTargets=[
  ...document.querySelectorAll('.lede, .pathhead, .tiles article, .story .side, .story .prose, .compare-row, .scope-head, .scope-list li, .closing .wrap')
 ];
 if(revealTargets.length){
  document.documentElement.classList.add('js-motion');
  revealTargets.forEach((el,idx)=>{
   el.setAttribute('data-reveal','');
   if(el.matches('.tiles article, .compare-row, .scope-list li')){
    const siblings=Array.from(el.parentElement?.children||[]);
    const pos=Math.max(0,siblings.indexOf(el));
    el.style.setProperty('--stagger',Math.min(pos*50,180)+'ms');
   }
  });
  const io=new IntersectionObserver(entries=>{
   for(const entry of entries){
    if(entry.isIntersecting){
     entry.target.setAttribute('data-reveal','in');
     io.unobserve(entry.target);
    }
   }
  },{rootMargin:'0px 0px -4% 0px',threshold:0.04});
  revealTargets.forEach(el=>io.observe(el));
  /* Safety net: ensure already-visible or missed elements never stay hidden */
  setTimeout(()=>{
   revealTargets.forEach(el=>{
    const r=el.getBoundingClientRect();
    if(r.top<window.innerHeight*1.05)el.setAttribute('data-reveal','in');
   });
  },350);
 }
}

/* Corporate itinerary day tabs */
const tabs=$('.switch');
if(tabs){
 const days=Array.from(tabs.children);
 function show(n){
  days.forEach((tab,i)=>{
   tab.setAttribute('aria-selected',n===i?'true':'false');
   tab.tabIndex=n===i?0:-1;
   const day=document.getElementById(tab.getAttribute('aria-controls'));
   day.hidden=n!==i;
   day.setAttribute('role','tabpanel');
   day.setAttribute('aria-labelledby',tab.id);
   day.tabIndex=0;
  });
 }
 tabs.hidden=false;
 days.forEach((button,i)=>{
  button.onclick=()=>show(i);
  button.onkeydown=e=>{
   const to={ArrowLeft:(i+2)%3,ArrowRight:(i+1)%3,Home:0,End:2}[e.key];
   if(to!==undefined){e.preventDefault();show(to);days[to].focus()}
  };
 });
 show(0);
}

/* Contact form */
const form=$('form');
if(form){
 const type=$('#type'), status=$('#form-status'), submit=form.querySelector('button[type="submit"]');
 const submitLabel=submit.innerHTML;
 const id=document.documentElement.lang==='id';
 const copy=id?{
  area:['Nama vila atau area di Bali','Portofolio vila atau area di Bali'],
  notes:['Apa yang akan membuat ini berhasil bagi Anda?','Berapa vila? Ceritakan properti uji coba.','Tujuan lokakarya, waktu, dan preferensi aktivitas','Yoga, gerak, privasi, atau waktu untuk beristirahat'],
  missing:'Mohon isi nama, email, dan pesan singkat.',
  sending:'Mengirim…',
  pending:'Mengirim pertanyaan Retreat Partners Anda…',
  fail:'Kami tidak dapat mengirim pertanyaan Anda.',
  sent:'Terima kasih. Pertanyaan Retreat Partners Anda sudah sampai di meja Denpasar, dan kami akan membalas melalui email.',
  retry:'Kami tidak dapat mengirim pertanyaan Anda. Silakan coba lagi, atau tulis di WhatsApp.'
 }:{
  area:['Villa name or area in Bali','Villa portfolio or area in Bali'],
  notes:['What would make this work for you?','How many villas? Tell us about the pilot property.','Workshop goals, timing and activity preferences','Yoga, movement, privacy or time to rest'],
  missing:'Please add your name, email and a short message.',
  sending:'Sending…',
  pending:'Sending your Retreat Partners inquiry…',
  fail:'We could not send your inquiry.',
  sent:'Thank you. Your Retreat Partners inquiry is with the Denpasar desk, and we’ll reply by email.',
  retry:'We could not send your inquiry. Please try again, or write on WhatsApp.'
 };
 function update(){
  $('#area-label').textContent=copy.area[type.selectedIndex===1?1:0];
  $('#notes').placeholder=copy.notes[type.selectedIndex];
 }
 function pick(){
  const selected={'#villa-partners':1,'#corporate-retreats':2,'#private-wellness-retreats':3}[location.hash];
  if(selected){type.selectedIndex=selected;update()}
 }
 function setStatus(text,kind){
  status.textContent=text;
  status.dataset.state=kind||'';
  if(text)status.scrollIntoView({block:'center',behavior:reduceMotion()?'auto':'smooth'});
 }
 update();pick();window.addEventListener('hashchange',pick);
 type.onchange=update;
 form.addEventListener('focusin',()=>document.body.classList.add('form-focus'));
 form.addEventListener('focusout',()=>{
  requestAnimationFrame(()=>{
   if(!form.contains(document.activeElement))document.body.classList.remove('form-focus');
  });
 });
 form.onsubmit=async e=>{
  e.preventDefault();
  const val=id=>$('#'+id).value.trim();
  if(!val('name')||!val('email')||!val('notes')){
   const missing=!val('name')?$('#name'):!val('email')?$('#email'):$('#notes');
   missing.setAttribute('aria-invalid','true');
   missing.focus();
   setStatus(copy.missing,'error');
   form.dispatchEvent(new CustomEvent('rp-form-error',{detail:{error_type:'validation'}}));
   return;
  }
  form.querySelectorAll('[aria-invalid]').forEach(el=>el.removeAttribute('aria-invalid'));
  submit.disabled=true;
  submit.textContent=copy.sending;
  setStatus(copy.pending,'pending');
  try{
   const response=await fetch('/api/contact',{
    method:'POST',
    headers:{'Content-Type':'application/json'},
    body:JSON.stringify({
     name:val('name'),
     email:val('email'),
     phone:val('phone'),
     area:val('place'),
     dates:val('dates'),
     groupSize:val('guests'),
     type:type.value,
     message:val('notes'),
     website:val('website')
    })
   });
   const result=await response.json().catch(()=>({}));
   if(!response.ok){
    setStatus(result.error||copy.fail,'error');
    form.dispatchEvent(new CustomEvent('rp-form-error',{detail:{error_type:'server'}}));
   }else{
    form.reset();update();
    setStatus(copy.sent,'sent');
    form.dispatchEvent(new CustomEvent('rp-form-sent',{detail:{enquiry_type:type.value}}));
   }
  }catch{
   setStatus(copy.retry,'error');
   form.dispatchEvent(new CustomEvent('rp-form-error',{detail:{error_type:'network'}}));
  }finally{
   submit.disabled=false;
   submit.innerHTML=submitLabel;
  }
 };
}
