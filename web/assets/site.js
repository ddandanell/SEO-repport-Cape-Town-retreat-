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

const progressBar=$('#scroll-progress');
function syncStuck(){
 const y=document.body.classList.contains('menu-open')?lockedY:window.scrollY;
 document.body.classList.toggle('has-scrolled',y>220);
 if(progressBar){
  const max=Math.max(1,document.documentElement.scrollHeight-window.innerHeight);
  progressBar.style.transform='scaleX('+Math.min(1,Math.max(0,y/max)).toFixed(4)+')';
 }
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
  ...document.querySelectorAll('.lede, .pathhead, .tiles article, .bp-head, .bp-console, .story .side, .story .prose, .compare-row, .scope-head, .scope-list li, .closing .wrap')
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

/* Live Villa Retreat Blueprint Configurator (EN + ID) */
const bpSection=$('#blueprint');
if(bpSection){
 const isId=bpSection.dataset.bpLang==='id';
 const state={group:'mid',focus:'exec',cadence:'three'};
 const data=isId?{
  groups:{
   small:{label:'6 hingga 10 tamu',team:'Koordinator utama didukung kru operasional Bali, pelatih & dukungan dapur',space:'Satu bale teduh & teras makan utama'},
   mid:{label:'11 hingga 18 tamu',team:'Koordinator utama didukung kru operasional Bali, pelatih & tim dapur pribadi',space:'Halaman utama, dek teduh & ruang kerja tertutup'},
   large:{label:'19 hingga 25 tamu',team:'Koordinator utama didukung kru lengkap di lokasi, pelatih, fasilitator & tim dapur',space:'Halaman estate penuh, dua dek & dapur layanan'}
  },
  cadences:{
   day:{label:'Satu Hari',ops:'Survei vila pra-acara + run sheet hari penuh'},
   three:{label:'Retreat 3 Hari',ops:'Survei vila, run sheet harian & reset sore'},
   five:{label:'Imersi 5 Hari',ops:'Jadwal mingguan penuh, brief staf vila & kalibrasi harian'}
  },
  focuses:{
   exec:{
    label:'Offsite Eksekutif',
    flow:[
     ['07:00','Latihan mobilitas & napas','Sesi privat di dek teduh sebelum matahari tinggi.'],
     ['08:30','Sarapan chef pribadi','Hidangan segar tersaji tepat waktu di meja utama.'],
     ['10:00','Sesi strategi kepemimpinan','Ruang tenang berpendingin dengan jeda kopi dan air kelapa.'],
     ['13:00','Makan siang meja panjang','Menu ringan dan waktu lapang di sekitar kolam.'],
     ['17:30','Pemulihan & makan malam senja','Peregangan sore diikuti santapan chef pribadi di taman.']
    ]
   },
   perf:{
    label:'Performa & Latihan',
    flow:[
     ['06:45','Latihan kekuatan & kondisi','Sesi terstruktur di halaman vila bersama pelatih privat.'],
     ['08:30','Sarapan pemulihan chef pribadi','Menu tinggi protein dan buah lokal disajikan langsung.'],
     ['10:30','Workshop gerak & postur','Klinik teknik kelompok kecil di paviliun teduh.'],
     ['13:30','Makan siang & istirahat kolam','Jeda pemulihan penuh tanpa perpindahan kendaraan.'],
     ['17:00','Pemulihan napas & makan malam','Sesi pendinginan terpandu sebelum makan malam meja panjang.']
    ]
   },
   rest:{
    label:'Restoratif & Kuliner',
    flow:[
     ['07:30','Yoga lambat di dek teduh','Gerakan tenang dan pernapasan mengikuti angin pagi.'],
     ['09:00','Sarapan santai chef pribadi','Sajian hangat dan kopi Bali tanpa jadwal terburu-buru.'],
     ['11:30','Sesi pemulihan & waktu bebas','Waktu tenang di kolam, baca, atau pijat terkoordinasi.'],
     ['14:00','Makan siang taman','Hidangan musiman ringan di bawah naungan bale.'],
     ['18:00','Makan malam meja panjang senja','Menu chef pribadi beberapa hidangan di teras vila.']
    ]
   }
  },
  waPrefix:'[Retreat Partners] Halo Retreat Partners (retreatpartners.id), saya ingin merancang retreat vila: ',
  waSuffix:'. Mohon bantu langkah perencanaan berikutnya.'
 }:{
  groups:{
   small:{label:'6 to 10 guests',team:'Lead coordinator backed by our Bali operations crew, trainers & kitchen support',space:'Single shaded bale & main dining terrace'},
   mid:{label:'11 to 18 guests',team:'Dedicated lead coordinator backed by our Bali operations crew, trainers & private kitchen team',space:'Main lawn, shaded deck & breakout lounge'},
   large:{label:'19 to 25 guests',team:'Lead coordinator backed by our full on-site crew, trainers, facilitators & kitchen team',space:'Full estate lawn, dual decks & service kitchen'}
  },
  cadences:{
   day:{label:'Single Day',ops:'Pre-arrival villa walkthrough + live day sheet'},
   three:{label:'3-Day Retreat',ops:'Site walkthrough, daily call sheet & evening reset'},
   five:{label:'5-Day Immersion',ops:'Full-week run sheet, villa staff brief & daily recalibration'}
  },
  focuses:{
   exec:{
    label:'Executive Offsite',
    flow:[
     ['07:00','Breathwork & guided movement','Private session on the shaded deck before peak sun.'],
     ['08:30','Private chef breakfast','Fresh table service timed to the exact end of morning movement.'],
     ['10:00','Leadership strategy block','Quiet enclosed salon set up with refreshments and zero transfers.'],
     ['13:00','Long-table villa lunch','Unhurried mid-day service with open pool and garden time.'],
     ['17:30','Recovery & dusk dinner','Guided mobility reset followed by a private chef dinner on the terrace.']
    ]
   },
   perf:{
    label:'Performance & Training',
    flow:[
     ['06:45','Strength & conditioning','Structured lawn session led by private Bali coaches.'],
     ['08:30','Recovery breakfast by private chef','High-protein seasonal plates served straight after training.'],
     ['10:30','Mobility & technique clinic','Small-group movement lab on the shaded pavilion.'],
     ['13:30','Villa lunch & pool recovery','Dedicated mid-day rest with zero road transfers.'],
     ['17:00','Down-regulation & evening table','Guided breathwork reset followed by a relaxed group dinner.']
    ]
   },
   rest:{
    label:'Restorative & Culinary',
    flow:[
     ['07:30','Unhurried morning yoga','Slow guided flow and breathwork on the shaded deck.'],
     ['09:00','Private chef breakfast','Warm plates, local fruit, and coffee at your group pace.'],
     ['11:30','Open garden & recovery hours','Unscheduled pool time, reading, or coordinated spa care.'],
     ['14:00','Shaded bale lunch','Light seasonal dishes served beside the pool terrace.'],
     ['18:00','Dusk long-table dinner','Multi-course private chef dinner lit across the garden.']
    ]
   }
  },
  waPrefix:'[Retreat Partners] Hi Retreat Partners (retreatpartners.id), I would like to plan a Bali villa retreat: ',
  waSuffix:'. Please share the next planning step.'
 };

 const out=$('#bp-output');
 const specTeam=$('#bp-spec-team');
 const specSpace=$('#bp-spec-space');
 const specCadence=$('#bp-spec-cadence');
 const timeline=$('#bp-timeline');
 const waLink=$('#bp-wa');

 function renderBlueprint(){
  const g=data.groups[state.group];
  const f=data.focuses[state.focus];
  const c=data.cadences[state.cadence];
  const apply=()=>{
   if(specTeam)specTeam.textContent=g.team;
   if(specSpace)specSpace.textContent=g.space;
   if(specCadence)specCadence.textContent=c.ops;
   if(timeline){
    timeline.innerHTML=f.flow.map(([tm,tt,ds])=>`<li><span class="bp-time">${tm}</span><div><strong>${tt}</strong><p>${ds}</p></div></li>`).join('');
   }
   if(waLink){
    const msg=isId
     ?`${data.waPrefix}${g.label}, fokus ${f.label}, durasi ${c.label}${data.waSuffix}`
     :`${data.waPrefix}${g.label}, focus ${f.label}, cadence ${c.label}${data.waSuffix}`;
    waLink.href='https://wa.me/6289674072020?text='+encodeURIComponent(msg);
   }
  };
  if(reduceMotion()||!out){apply();return}
  out.classList.add('is-updating');
  setTimeout(()=>{
   apply();
   requestAnimationFrame(()=>out.classList.remove('is-updating'));
  },110);
 }

 const pills=Array.from(bpSection.querySelectorAll('.bp-pill'));
 pills.forEach(btn=>{
  btn.addEventListener('click',()=>{
   const grp=btn.dataset.bpGroup;
   const val=btn.dataset.bpVal;
   if(!grp||!val||state[grp]===val)return;
   state[grp]=val;
   bpSection.querySelectorAll(`.bp-pill[data-bp-group="${grp}"]`).forEach(b=>{
    b.setAttribute('aria-checked',b===btn?'true':'false');
   });
   renderBlueprint();
  });
  btn.addEventListener('keydown',e=>{
   if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return;
   e.preventDefault();
   const grp=btn.dataset.bpGroup;
   const sibs=Array.from(bpSection.querySelectorAll(`.bp-pill[data-bp-group="${grp}"]`));
   const idx=sibs.indexOf(btn);
   const next=sibs[(idx+(e.key==='ArrowLeft'||e.key==='ArrowUp'?-1:1)+sibs.length)%sibs.length];
   next.focus();
   next.click();
  });
 });
}

/* Subtle magnetic pull on primary CTA buttons (desktop fine pointers only) */
if(!reduceMotion() && matchMedia('(pointer:fine) and (hover:hover)').matches){
 document.querySelectorAll('.magnetic').forEach(btn=>{
  btn.addEventListener('mousemove',e=>{
   const r=btn.getBoundingClientRect();
   const x=((e.clientX-r.left)/r.width-.5)*7;
   const y=((e.clientY-r.top)/r.height-.5)*5;
   btn.style.transform=`translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0)`;
  });
  btn.addEventListener('mouseleave',()=>{btn.style.transform=''});
 });
}
