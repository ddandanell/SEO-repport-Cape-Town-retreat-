const $ = selector => document.querySelector(selector);
const nav = $('#menu'), menu = $('.menu');
function toggleMenu(on){
 nav.classList.toggle('open',on);
 menu.setAttribute('aria-expanded',String(on));
 menu.setAttribute('aria-label',on?'Close menu':'Open menu');
}
menu.hidden=false;
menu.onclick=()=>toggleMenu(!nav.classList.contains('open'));
matchMedia('(max-width:1100px)').addEventListener('change',()=>toggleMenu(false));
for(const type of ['focusin','click']){
 document.addEventListener(type,e=>{if(!e.target.closest('header'))toggleMenu(false)});
}
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&nav.classList.contains('open')){toggleMenu(false);menu.focus()}
});
const clock=$('#clock');
if(clock){
 const local=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Makassar',hour:'2-digit',minute:'2-digit'});
 function tick(){clock.textContent=local.format(new Date())+' WITA'}
 tick();setInterval(tick,15000);
}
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
const form=$('form');
if(form){
 const type=$('#type'), status=$('#form-status'), submit=form.querySelector('button[type="submit"]');
 const submitLabel=submit.innerHTML;
 function update(){
  $('#area-label').textContent=type.selectedIndex===1?'Villa portfolio or area in Bali':'Villa name or area in Bali';
  $('#notes').placeholder=['What would make this work for you?','How many villas? Tell us about the pilot property.','Workshop goals, timing and activity preferences','Yoga, movement, privacy or time to rest'][type.selectedIndex];
 }
 function pick(){
  const selected={'#villa-partners':1,'#corporate-retreats':2,'#private-wellness-retreats':3}[location.hash];
  if(selected){type.selectedIndex=selected;update()}
 }
 function setStatus(text,kind){
  status.textContent=text;
  status.dataset.state=kind||'';
  if(text)status.scrollIntoView({block:'center',behavior:'smooth'});
 }
 update();pick();window.addEventListener('hashchange',pick);
 type.onchange=update;
 form.onsubmit=async e=>{
  e.preventDefault();
  const val=id=>$('#'+id).value.trim();
  if(!val('name')||!val('email')||!val('notes')){
   const missing=!val('name')?$('#name'):!val('email')?$('#email'):$('#notes');
   missing.setAttribute('aria-invalid','true');
   missing.focus();
   setStatus('Please add your name, email and a short message.','error');
   form.dispatchEvent(new CustomEvent('rp-form-error',{detail:{error_type:'validation'}}));
   return;
  }
  form.querySelectorAll('[aria-invalid]').forEach(el=>el.removeAttribute('aria-invalid'));
  submit.disabled=true;
  submit.textContent='Sending…';
  setStatus('Sending your Retreat Partners inquiry…','pending');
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
     message:'Enquiry type: '+type.value+'\n\n'+val('notes'),
     website:val('website'),
     pageUrl:location.href
    })
   });
   const payload=await response.json().catch(()=>({}));
   if(!response.ok||payload.ok===false){
    throw Error(payload.error||'We could not send your inquiry.');
   }
   form.reset();
   update();
   setStatus('Thank you. Your Retreat Partners inquiry is with the Denpasar desk, and we’ll reply by email.','sent');
   form.dispatchEvent(new CustomEvent('rp-form-success'));
  }catch(error){
   setStatus(error.message||'We could not send your inquiry. Please try again, or write on WhatsApp.','error');
   form.dispatchEvent(new CustomEvent('rp-form-error',{detail:{error_type:'api'}}));
  }finally{
   submit.disabled=false;
   submit.innerHTML=submitLabel;
  }
 };
}
