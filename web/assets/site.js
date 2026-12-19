const $=s=>document.querySelector(s);
const menu=$('.menu'), nav=$('nav');
menu.hidden=false;
const narrow=matchMedia('(max-width:1100px)');
narrow.addEventListener('change',()=>toggleMenu(false));
document.addEventListener('focusin',e=>{if(!e.target.closest('header'))toggleMenu(false)});
function toggleMenu(on){
 nav.classList.toggle('open',on);
 menu.setAttribute('aria-expanded',String(on));
 menu.setAttribute('aria-label',on?'Close menu':'Open menu');
}
menu.onclick=()=>toggleMenu(!nav.classList.contains('open'));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){toggleMenu(false);menu.focus()}});
document.addEventListener('click',e=>{if(!e.target.closest('header'))toggleMenu(false)});
if($('.hero')){
 $('.controls').hidden=false;
 let i=0;
 const portrait=$('.hero source'), villaPhone=portrait.srcset;
 const photos=[...document.querySelectorAll('.tiles img')];
 const lead=$('.hero img'), originals=[lead,...photos].map((img,k)=>{
    if(!k)return [img.src,img.srcset,img.alt];
    const large=img.src.replace('-sm.webp','.webp');
    return [large,img.src+' 800w, '+large+' 1536w',img.alt];
 });
 function slide(n){
   i=(i+n+originals.length)%originals.length;
   portrait.srcset=i ? originals[i][1] : villaPhone;
   [lead.src,lead.srcset,lead.alt]=originals[i];
   $('.controls span').textContent='0'+(i+1)+'   /   04';
 }
 $('.back').onclick=()=>slide(-1);
 $('.forward').onclick=()=>slide(1);
}
const form=$('form');
if(form){
 form.hidden=false;
 const type=$('#type'), panel=$('#draft'), brief=$('#brief');
 const choose=()=>{
   let p=type.value==='Villa partnership';
   $('#locationLabel').textContent=p?'Villa area and number of properties':'Villa area or venue status';
   $('#timingLabel').textContent=p?'Preferred pilot month (optional)':'Dates and group size (optional)';
   panel.hidden=true;
 };
 const select=()=>{
   const targets={'#villa-partners':1,'#corporate-retreats':2,'#private-wellness-retreats':3};
   type.selectedIndex=targets[location.hash]||0;
   choose();
 };
 select();window.addEventListener('hashchange',select);
 type.onchange=choose;
 form.oninput=()=>{panel.hidden=true;$('#send').removeAttribute('href');brief.textContent=''};
 form.onsubmit=e=>{
  e.preventDefault();
  let lines=['Hello Retreat Partners, I’m '+$('#name').value.trim()+'.','Enquiry — '+type.value,$('#locationLabel').textContent+' — '+$('#place').value.trim(),$('#timing').value.trim(),$('#notes').value.trim()];
  brief.textContent=lines.filter(Boolean).join('\n');
  $('#send').href='https://wa.me/6282237565997?text='+encodeURIComponent(brief.textContent);
  panel.hidden=false; $('#send').focus({preventScroll:true}); panel.scrollIntoView({block:'nearest'});
 };
}
