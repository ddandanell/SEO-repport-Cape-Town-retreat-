(function(){
 if(window.__rpAnalyticsInit)return;
 window.__rpAnalyticsInit=true;

 var PHONE_DIGITS='6289674072020';
 var EMAIL='hello@retreatpartners.id';
 var SCROLL_MARKS=[25,50,75,90];
 var TIME_MARKS=[15,30,60,120];
 var path=function(){return location.pathname||'/'};
 var pageMeta=function(){
  return {
   page_path:path(),
   page_title:document.title||'',
   page_location:location.href,
   page_referrer:document.referrer||''
  };
 };
 var push=function(payload){
  window.dataLayer=window.dataLayer||[];
  window.dataLayer.push(payload);
 };
 var textOf=function(el){
  return ((el&& (el.getAttribute('aria-label')||el.innerText||el.textContent))||'').replace(/\s+/g,' ').trim().slice(0,120);
 };
 var digits=function(value){return String(value||'').replace(/\D+/g,'')};
 var clickLocation=function(el){
  if(!el||!el.closest)return 'inline';
  if(el.closest('.reach'))return 'floating_widget';
  if(el.closest('header,.mast,.bar'))return 'header';
  if(el.closest('footer'))return 'footer';
  if(el.closest('#brief,.enquiry,.formbox,.direct'))return 'contact_section';
  return 'inline';
 };
 var isWhatsApp=function(href){
  return /(?:wa\.me|api\.whatsapp\.com|whatsapp\.com\/send)/i.test(href||'');
 };
 var isOutbound=function(href){
  try{
   var url=new URL(href,location.href);
   if(url.protocol!=='http:'&&url.protocol!=='https:')return false;
   return url.origin!==location.origin;
  }catch(e){return false}
 };
 var fieldName=function(field){
  return field.name||field.id||field.getAttribute('aria-label')||field.tagName.toLowerCase();
 };
 var fieldHasValue=function(field){
  if(field.type==='checkbox'||field.type==='radio')return !!field.checked;
  return String(field.value||'').trim().length>0;
 };
 var visibleFields=function(form){
  return Array.prototype.filter.call(form.querySelectorAll('input,select,textarea'),function(field){
   return field.type!=='hidden'&&field.name!=='website'&&field.id!=='website'&&!field.closest('.hp');
  });
 };

 function trackPageView(){
  push(Object.assign({event:'page_view'},pageMeta()));
 }

 var forms=[];
 function bindForm(form){
  if(!form||form.__rpBound)return;
  form.__rpBound=true;
  var state={started:false,submitted:false,firstField:'',lastField:'',completed:{}};
  forms.push({form:form,state:state});
  var formId=form.id||form.getAttribute('name')||'enquiry';
  var formName=form.getAttribute('name')||formId;
  var start=function(field){
   if(state.started)return;
   state.started=true;
   state.firstField=field?fieldName(field):'';
   push({event:'form_start',form_id:formId,form_name:formName,first_field:state.firstField,page_path:path()});
  };
  form.addEventListener('focusin',function(e){
   var field=e.target;
   if(!field||!/^(INPUT|SELECT|TEXTAREA)$/.test(field.tagName))return;
   if(field.name==='website'||field.id==='website')return;
   start(field);
  });
  form.addEventListener('input',function(e){
   var field=e.target;
   if(!field||!/^(INPUT|SELECT|TEXTAREA)$/.test(field.tagName))return;
   if(field.name==='website'||field.id==='website')return;
   start(field);
  });
  var interact=function(field){
   if(!field||!/^(INPUT|SELECT|TEXTAREA)$/.test(field.tagName))return;
   if(field.name==='website'||field.id==='website')return;
   start(field);
   var name=fieldName(field);
   state.lastField=name;
   if(fieldHasValue(field))state.completed[name]=true;
   else delete state.completed[name];
   push({
    event:'form_field_interact',
    form_id:formId,
    field_name:name,
    field_type:field.type||field.tagName.toLowerCase(),
    has_value:fieldHasValue(field),
    page_path:path()
   });
  };
  form.addEventListener('change',function(e){interact(e.target)});
  form.addEventListener('focusout',function(e){interact(e.target)});
  form.addEventListener('submit',function(){
   start(form.querySelector('input,select,textarea'));
   push({event:'form_submit_attempt',form_id:formId,form_name:formName,page_path:path()});
  });
  form.addEventListener('rp-form-success',function(){
   state.submitted=true;
   push({
    event:'generate_lead',
    form_id:formId,
    form_name:formName,
    lead_source:'website_contact_form',
    page_path:path()
   });
   push({
    event:'form_submit_success',
    form_id:formId,
    form_name:formName,
    lead_source:'website_contact_form',
    page_path:path()
   });
  });
  form.addEventListener('rp-form-error',function(e){
   var errorType=(e.detail&&e.detail.error_type)||'unknown';
   push({event:'form_submit_error',form_id:formId,error_type:errorType,page_path:path()});
  });
 }

 function abandonForms(){
  forms.forEach(function(entry){
   var state=entry.state;
   if(!state.started||state.submitted||state.abandoned)return;
   state.abandoned=true;
   var form=entry.form;
   push({
    event:'form_abandon',
    form_id:form.id||form.getAttribute('name')||'enquiry',
    fields_completed_count:Object.keys(state.completed).length,
    last_field:state.lastField||'',
    page_path:path()
   });
  });
 }

 function bindClicks(){
  document.addEventListener('click',function(e){
   var link=e.target.closest&&e.target.closest('a,button');
   if(!link)return;
   var href=link.getAttribute('href')||'';
   var loc=clickLocation(link);
   var label=textOf(link);
   if(link.matches('a')&&isWhatsApp(href)){
    push({event:'contact_whatsapp_click',click_location:loc,link_text:label,page_path:path()});
    push({event:'contact_click',contact_method:'whatsapp',click_location:loc,link_text:label,page_path:path()});
    return;
   }
   if(link.matches('a')&&/^tel:/i.test(href)){
    push({event:'contact_phone_click',click_location:loc,link_text:label,page_path:path()});
    push({event:'contact_click',contact_method:'phone',click_location:loc,link_text:label,page_path:path()});
    return;
   }
   if(link.matches('a')&&/^mailto:/i.test(href)){
    push({event:'contact_email_click',click_location:loc,link_text:label,page_path:path()});
    push({event:'contact_click',contact_method:'email',click_location:loc,link_text:label,page_path:path()});
    return;
   }
   if(link.closest('header nav, footer nav')){
    var nav=link.closest('nav');
    push({
     event:'nav_click',
     nav_area:nav&&nav.getAttribute('aria-label')==='Footer'?'footer':'header',
     link_text:label,
     link_href:href,
     page_path:path()
    });
   }
   if(link.matches('a.button,a.secondary,a.btn,a.textlink,button.button,a.tile')){
    var ctaLoc=link.closest('.closing')?'closing':link.closest('.hero,.actions')?'hero':loc;
    push({event:'cta_click',cta_text:label,cta_href:href||'',click_location:ctaLoc,page_path:path()});
   }
   if(link.matches('a')&&isOutbound(href)&&!isWhatsApp(href)){
    push({event:'outbound_click',link_url:href,link_text:label,page_path:path()});
   }
  },true);
 }

 function bindFaq(){
  document.addEventListener('toggle',function(e){
   var item=e.target;
   if(!item||item.tagName!=='DETAILS')return;
   var summary=item.querySelector('summary');
   push({
    event:'faq_toggle',
    question_text:textOf(summary),
    is_open:!!item.open,
    page_path:path()
   });
  },true);
 }

 function bindCopy(){
  document.addEventListener('copy',function(){
   var selected=String(window.getSelection&&window.getSelection()||'');
   var haystack=selected+' '+((document.activeElement&&document.activeElement.value)||'');
   var compact=digits(haystack);
   var methods=[];
   if(compact.indexOf(PHONE_DIGITS)!==-1||compact.indexOf('89674072020')!==-1||haystack.indexOf('+62 896-7407-2020')!==-1)methods.push('phone');
   if(haystack.toLowerCase().indexOf(EMAIL)!==-1)methods.push('email');
   methods.forEach(function(method){
    push({event:'contact_info_copied',contact_method:method,page_path:path()});
   });
  });
 }

 function bindWidget(){
  var widget=document.querySelector('.reach,[data-contact-widget]');
  if(!widget)return;
  var toggle=widget.querySelector('[aria-expanded],button,[data-widget-toggle]');
  if(!toggle)return;
  toggle.addEventListener('click',function(){
   var expanded=toggle.getAttribute('aria-expanded');
   var state=expanded==null?(widget.classList.contains('open')?'open':'closed'):(expanded==='true'?'open':'closed');
   push({event:'contact_widget_toggle',state:state,page_path:path()});
  });
 }

 function bindScroll(){
  var seen={};
  var onScroll=function(){
   var doc=document.documentElement;
   var height=Math.max(doc.scrollHeight,document.body.scrollHeight)-window.innerHeight;
   var percent=height<=0?100:Math.round((window.scrollY/height)*100);
   SCROLL_MARKS.forEach(function(mark){
    if(!seen[mark]&&percent>=mark){
     seen[mark]=true;
     push({event:'scroll_depth',percent_scrolled:mark,page_path:path()});
    }
   });
  };
  window.addEventListener('scroll',onScroll,{passive:true});
  onScroll();
 }

 function bindEngagedTime(){
  var elapsed=0,last=Date.now(),seen={};
  var tick=function(){
   if(document.visibilityState==='hidden'){last=Date.now();return}
   var now=Date.now();
   elapsed+=now-last;
   last=now;
   var seconds=Math.floor(elapsed/1000);
   TIME_MARKS.forEach(function(mark){
    if(!seen[mark]&&seconds>=mark){
     seen[mark]=true;
     push({event:'engaged_time',seconds:mark,page_path:path()});
    }
   });
  };
  setInterval(tick,1000);
  document.addEventListener('visibilitychange',function(){last=Date.now()});
 }

 function bindContactView(){
  var targets=document.querySelectorAll('#brief,.formbox,.direct,footer address,.reach');
  if(!targets.length||!('IntersectionObserver' in window))return;
  var fired=false;
  var observer=new IntersectionObserver(function(entries){
   if(fired)return;
   if(entries.some(function(entry){return entry.isIntersecting})){
    fired=true;
    push({event:'contact_section_view',page_path:path()});
    observer.disconnect();
   }
  },{threshold:0.2});
  Array.prototype.forEach.call(targets,function(node){observer.observe(node)});
 }

 function start(){
  trackPageView();
  Array.prototype.forEach.call(document.querySelectorAll('form'),bindForm);
  bindClicks();
  bindFaq();
  bindCopy();
  bindWidget();
  bindScroll();
  bindEngagedTime();
  bindContactView();
  window.addEventListener('pagehide',abandonForms);
  document.addEventListener('visibilitychange',function(){
   if(document.visibilityState==='hidden')abandonForms();
  });
  window.addEventListener('popstate',trackPageView);
 }

 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);
 else start();
})();
