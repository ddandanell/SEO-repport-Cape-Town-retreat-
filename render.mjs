import {readFileSync} from 'node:fs';
const data=file=>JSON.parse(readFileSync(file,'utf8'));
export const pages=data('content.json'), images=data('photography.json');
export const routes=pages.map(p=>p.slug?'/'+p.slug+'/':'/');
const names=['Home','Villa partners','Corporate retreats','Private retreats','Programmes','Our team','Contact'];
const tags=['Retreat planning in Bali','White-label villa partnerships','Company offsites','Private wellness retreats','In-villa programmes','People & operations','Denpasar planning desk'];
const titles=[['Bali retreats,','beautifully run.'],['Your villas.','Your name.'],['Corporate retreats','in Bali.'],['A Bali retreat','just for you.'],['A wellness day','at your villa.'],['The team behind','your retreat.'],['Tell us about','your plans.']];
const order=i=>i===0?[1,0,2,3]:pages[i].sections.map((_,j)=>j);
const jumps=[
 ['Villa spaces','Ways to retreat','How we work','Bali locations'],
 ['White label','Guest services','Operations','Pilot process'],
 ['The venue','Three-day agenda','Formats','Planning'],
 ['The setting','Your group','Privacy','Day or stay'],
 ['Day schedule','Activities','Villa layouts'],
 ['Your team','Our standards','Villa staff'],
 ['What to share','Next steps','Service areas']
];
const anchors=[['setting','experiences','operations','locations'],['white-label','services','management','pilot'],['venue','agenda','formats','planning'],['setting','groups','privacy','options'],['schedule','activities','weather'],['roles','standards','staff'],['guide','next','areas']];
const mark=readFileSync('web/assets/mark.svg','utf8').replace('#173d32','currentColor').replace('<svg ','<svg aria-hidden="true" ');
const arrow='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M2 12h19m-7-7 7 7-7 7"/></svg>';
const logo='<a class="brand" href="/">'+mark+'Retreat Partners</a>';
const phone='+62 896-7407-2020', tel='tel:+6289674072020', desk='Jl. Tukad Barito Timur III No.16, Panjer, Denpasar Selatan, Kota Denpasar, Bali 80226, Indonesia';
const email='hello@retreatpartners.id', mail='mailto:hello@retreatpartners.id?subject=%5BRetreat%20Partners%5D%20Bali%20Retreat%20Inquiry';
const waText='[Retreat Partners] Hi Retreat Partners (retreatpartners.id), I\'m interested in planning a villa retreat in Bali. Date: not sure yet. Guests: not sure yet. Area: not sure yet. I\'d like help choosing the right setup and getting pricing.';
const wa='https://wa.me/6289674072020?text='+encodeURIComponent(waText);
const waIcon='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12.04 2C6.58 2 2.15 6.4 2.15 11.83c0 1.74.46 3.44 1.33 4.94L2 22l5.38-1.4a10 10 0 0 0 4.66 1.18h.01c5.46 0 9.89-4.4 9.89-9.83C21.94 6.4 17.5 2 12.04 2zm5.76 13.99c-.24.68-1.4 1.25-1.94 1.33-.5.07-1.13.1-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.26-4.79-4.18-4.93-4.37-.14-.19-1.15-1.53-1.15-2.92 0-1.39.73-2.07.99-2.35.26-.28.57-.35.76-.35h.55c.17 0 .41-.07.64.49.24.58.82 2 .89 2.15.07.15.12.32.02.52-.1.19-.15.32-.3.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.28.76 1.25 1.63 2.03 1.12 1 2.07 1.31 2.36 1.46.29.15.46.12.63-.07.17-.19.73-.85.93-1.14.2-.29.39-.24.66-.14.26.1 1.67.79 1.96.93.29.15.48.22.55.34.07.12.07.7-.17 1.38z"/></svg>';
const phoneIcon='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M7.2 3.8h2.1l1.2 3.4-1.7 1.1a12.2 12.2 0 0 0 6.9 6.9l1.1-1.7 3.4 1.2v2.1c0 .9-.7 1.6-1.6 1.7A16 16 0 0 1 3.5 5.4c.1-.9.8-1.6 1.7-1.6z"/></svg>';
const waAttrs='href="'+wa+'" target="_blank" rel="noopener noreferrer"';
const direct='<a '+waAttrs+'>Chat on WhatsApp <span class="out">'+arrow+'</span></a>';
const reach=`<aside class="reach" aria-label="Call or WhatsApp Retreat Partners"><a class="reach-wa" ${waAttrs} aria-label="Write to Retreat Partners on WhatsApp">${waIcon}<span>WhatsApp us</span></a><a class="reach-call" href="${tel}" aria-label="Call Retreat Partners at ${phone}">${phoneIcon}<span class="reach-full">${phone}</span><span class="reach-short">Call</span></a></aside>`;
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const plain=s=>s.replace(/\*\*/g,'').replace(/\[([^\]]+)\]\([^)]+\)/g,'$1');
const links=s=>esc(s).replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replace(/\[([^\]]+)\]\((https:\/\/[^)\s]+)\)/g,'<a href="$2" target="_blank" rel="noopener">$1</a>').replace(/\[([^\]]+)\]\((\/[a-z0-9./?#-]*|tel:\+?[0-9]+|mailto:[^)\s]+)\)/g,'<a href="$2">$1</a>');
const label=t=>'<span class="label">'+t+'</span>';
const urlFor=i=>i===6?'#brief':'/contact/'+(i>0&&i<4?'#'+pages[i].slug:'');
const button=(i,cls='')=>'<a class="button '+cls+'" href="'+urlFor(i)+'">'+esc(pages[i].cta)+arrow+'</a>';
function shot(i,j,cls=''){
 const {file,alt,width,height,mobile}=images[i][j];
 const attr=j?'loading="lazy" decoding="async"':'loading="eager" fetchpriority="high"';
 return `<!-- REPLACE WITH VERIFIED PROPERTY PHOTO --><picture class="${cls}">${mobile?'<source media="(max-width:650px) and (orientation:portrait)" srcset="/assets/'+mobile+'">':''}<img src="/assets/${file}" alt="${esc(alt)}" width="${width}" height="${height}" ${attr}></picture>`;
}
function metadata(i,base,v,live){
 const p=pages[i], url=base+routes[i], image=base+'/assets/'+images[i][0].file;
 const org={'@type':['Organization','LocalBusiness'],'@id':base+'/#company',name:'Retreat Partners',url:base+'/',telephone:phone,email,image,logo:base+'/assets/mark.svg',areaServed:['Canggu','Pererenan','Seminyak','Ubud','Uluwatu','Sanur','Nusa Dua'],address:{'@type':'PostalAddress',streetAddress:'Jl. Tukad Barito Timur III No.16, Panjer, Denpasar Selatan',addressLocality:'Denpasar',addressRegion:'Bali',postalCode:'80226',addressCountry:'ID'},contactPoint:{'@type':'ContactPoint',telephone:phone,email,contactType:'customer service',areaServed:'ID',availableLanguage:'English'}};
 const identity={'@id':org['@id']};
 const page={'@type':i===6?'ContactPage':i===5?'AboutPage':'WebPage','@id':url+'#page',name:p.title,description:p.description,url,inLanguage:'en',publisher:identity};
 const graph=[org,page];
 if(!i)graph.push({'@type':'WebSite','@id':base+'/#website',name:org.name,url,publisher:identity});
 if(i){
  page.breadcrumb={'@id':url+'#trail'};
  graph.push({'@type':'BreadcrumbList',...page.breadcrumb,itemListElement:[0,i].map((n,j)=>({'@type':'ListItem',position:j+1,name:names[n],item:base+routes[n]}))});
 }
 if(i>0&&i<5){
  page.mainEntity={'@id':url+'#service'};
  graph.push({'@type':'Service',...page.mainEntity,name:p.title.split(' |')[0],provider:identity,areaServed:'Bali, Indonesia',url,description:p.description});
  graph.push({'@type':'FAQPage','@id':url+'#questions',mainEntity:p.faq.map(({q,a})=>({'@type':'Question',name:plain(q),acceptedAnswer:{'@type':'Answer',text:plain(a)}}))});
 }
 const structured=JSON.stringify({'@context':'https://schema.org','@graph':graph}).replaceAll('<','\\u003c');
 return `<!-- Google Tag Manager -->
<script src="/assets/gtm.js?v=${v['gtm.js']}"></script>
<!-- End Google Tag Manager -->
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#12392f">
<title>${esc(p.title)}</title><meta name="description" content="${esc(p.description)}"><link rel="canonical" href="${url}">${live?'':'<meta name="robots" content="noindex,nofollow">'}
<meta property="og:site_name" content="Retreat Partners"><meta property="og:type" content="website"><meta property="og:title" content="${esc(p.title)}"><meta property="og:description" content="${esc(p.description)}"><meta property="og:image" content="${image}"><meta property="og:image:alt" content="${esc(images[i][0].alt)}"><meta property="og:url" content="${url}"><meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${structured}</script><link rel="icon" href="/assets/mark.svg">
${['newsreader','italic','dm-sans'].map(f=>'<link rel="preload" href="/assets/'+f+'.woff2" as="font" type="font/woff2" crossorigin>').join('')}
<link rel="stylesheet" href="/assets/style.css?v=${v['style.css']}"><script src="/assets/site.js?v=${v['site.js']}" defer></script><script src="/assets/analytics.js?v=${v['analytics.js']}" defer></script>
<noscript><style>.mast{position:relative;background:var(--ink)}.bar{flex-wrap:wrap}.bar nav{display:flex;position:static;flex-wrap:wrap;gap:0 18px;background:transparent;color:inherit;padding:0;width:100%}.bar nav a{font-size:15px}.bar>.button{display:none}</style></noscript>`;
}
const nav=i=>names.map((n,k)=>'<a href="'+routes[k]+'" '+(k===i?'aria-current="page"':'')+'>'+n+'</a>').join('');
function header(i){
 return `<a class="skip" href="#main">Skip to content</a><header class="mast"><div class="bar">${logo}<button hidden class="menu" aria-expanded="false" aria-controls="menu" aria-label="Open menu"><span></span><span></span></button><nav aria-label="Main" id="menu">${nav(i)}</nav><a class="button small" href="${urlFor(i)}">Get in touch ${arrow}</a></div></header>`;
}
function banner(i){
 const p=pages[i], [a,b]=titles[i];
 if(a+' '+b!==p.h1)throw Error('Unexpected H1 on '+p.slug);
 const title=`<h1>${a} <em>${b}</em></h1>`;
 if(i===6)return `<div class="wrap trail">${crumbs(i)}</div><div class="wrap enquiry" id="brief"><div class="welcome">${label(tags[i])}${title}<p>${links(p.intro[0])}</p>${shot(6,0)}</div>${form()}</div>`;
 return `<div class="hero">${shot(i,0,'cover')}<div class="wrap first">
 ${label(tags[i])}${title}<p>${links(p.intro[0])}</p><div class="actions">${button(i)}${!i?'<a class="secondary" href="/villa-partners/">For villa managers</a>':''}</div>
 </div><div class="wrap edge"><a href="#overview">${arrow} <span>Explore ${i?'this guide':'retreats'}</span></a><span>Bali, Indonesia &nbsp; · &nbsp; <time id="clock">WITA</time></span></div></div>`;
}
function crumbs(i){
 if(!i)return '<p class="crumb">Retreat Partners</p>';
 return `<nav class="crumb" aria-label="Breadcrumb"><ol><li><a href="/">Home</a></li><li aria-current="page">${esc(names[i])}</li></ol></nav>`;
}
function contents(i){
 return `<div class="guide" id="overview"><div class="wrap">${i===6?'':crumbs(i)}<nav class="page-nav" aria-label="On this page">${order(i).map(j=>'<a href="#'+anchors[i][j]+'">'+jumps[i][j]+'</a>').join('')}<a href="#questions">FAQ</a></nav></div></div>`;
}
function form(){
 return `<div class="formbox"><form id="enquiry" name="contact_enquiry" method="post" action="/api/contact" novalidate>
 <label>What are you planning?<select id="type" name="type"><option>General enquiry</option><option>Villa partnership</option><option>Corporate offsite</option><option>Private villa retreat</option></select></label>
 <label>Your name<input id="name" name="name" autocomplete="name" maxlength="75" required></label>
 <label>Email<input id="email" name="email" type="email" autocomplete="email" maxlength="120" required></label>
 <label>Phone / WhatsApp <span class="optional">optional</span><input id="phone" name="phone" type="tel" autocomplete="tel" maxlength="40" placeholder="+62 or your country code"></label>
 <label><span id="area-label">Villa name or area in Bali</span><input id="place" name="area" maxlength="140" placeholder="e.g. Ubud or still deciding"></label>
 <div class="fields"><label>Preferred dates<input id="dates" name="dates" maxlength="80" placeholder="Dates or month"></label>
 <label>Expected guests<input id="guests" name="groupSize" type="number" inputmode="numeric" min="1" placeholder="If known"></label></div>
 <label>What matters most to you?<textarea id="notes" name="message" rows="4" maxlength="2000" required placeholder="Tell us about the space and your plans"></textarea></label>
 <div class="hp" aria-hidden="true"><label>Website<input id="website" name="website" tabindex="-1" autocomplete="off"></label></div>
 <small>We’ll email the Retreat Partners desk with these details. Please keep health information and sensitive guest details out of this first message. You can also write on WhatsApp or call <a href="${tel}">${phone}</a>.</small>
 <button class="button dark" type="submit">Send inquiry ${arrow}</button>
 <p id="form-status" class="form-status" role="status" aria-live="polite" tabindex="-1"></p></form>
 <div class="direct">${direct} <a href="${tel}">${phone}</a> <a href="${mail}">${email}</a></div></div>`;
}
function block(b,id=''){
 if (b.type==='p')return '<p>'+links(b.text)+'</p>';
 if (b.type==='h3')return '<h3'+(id?' id="'+id+'"':'')+'>'+links(b.text)+'</h3>';
 if (b.type==='ol'||b.type==='ul')return '<'+b.type+'>'+b.items.map(s=>'<li>'+links(s)+'</li>').join('')+'</'+b.type+'>';
 throw Error(b.type);
}
function groups(blocks){
 const sections=[[]];
 for(const b of blocks){if(b.type==='h3')sections.push([]);sections.at(-1).push(b)}
 return sections;
}
function day(items,ids={}){
 return '<ol class="timeline">'+items.map((s,k)=>{
 const match=s.match(/^\*\*(.+?) · (.+?)\.\*\* (.+)$/);
 if(!match)throw Error('Check the time and title for '+s);
 return '<li'+(ids[k]?' id="'+ids[k]+'"':'')+'><span>'+esc(match[1])+'</span><div><strong>'+esc(match[2])+'</strong><p>'+links(match[3])+'</p></div></li>';
 }).join('')+'</ol>';
}
function offsite(b){
 const [lead,...days]=groups(b);
 return lead.map(k=>block(k)).join('')+'<div class="switch" role="tablist" aria-label="Itinerary days" hidden>'+days.map((_,i)=>`<button id="pick${i}" role="tab" aria-controls="day${i}">Day ${i+1}</button>`).join('')+'</div>'+
 days.map(([title,list],i)=>`<div class="day" id="day${i}">${block(title)}${day(list.items)}</div>`).join('');
}
function paths(s){
 const [lead,...choices]=groups(s.blocks);
 return `<section id="experiences" class="wrap paths"><div class="pathhead"><div>${label('Find your retreat')}<h2>${s.title}</h2></div>${lead.map(b=>block(b)).join('')}</div>
 <div class="tiles">${choices.map(([title,...bs],k)=>`<article><a href="${routes[k+1]}" class="tile">${shot(0,k+1)}<span class="tilelink">0${k+1} &nbsp; / &nbsp; ${names[k+1]}${arrow}</span></a>${block(title)}${bs.map(b=>block(b)).join('')}</article>`).join('')}</div></section>`;
}
function story(i,j){
 const s=pages[i].sections[j];
 if(!i&&j===1)return paths(s);
 const index=[[4,0,0,0],[1,0,2,0],[1,0,2,0],[1,0,2,0],[1,2,0],[1,0,2],[0,1,0]][i][j];
 let n=0;
 let body=s.blocks.map(b=>{
  if(i===4&&j===0&&b.type==='ul')return day(b.items,{0:'coordination',6:'recovery'});
  if(i===4&&j===1&&b.type==='h3')return block(b,['yoga','fitness','team-building','nutrition'][n++]);
  return block(b);
 }).join('');
 if(i===2&&j===1)body=offsite(s.blocks);
 if(i===4&&j===1)body=body.replace('<h3 id="nutrition">','<span id="chef"></span><h3 id="nutrition">');
 const heading=label(jumps[i][j])+'<h2>'+esc(s.title)+'</h2>';
 return `<section id="${anchors[i][j]}" class="story ${j===1||(!i&&j===2)?'fern':j%2?'linen':''}"><div class="wrap split ${index===2?'reverse':''}">
 <div class="side">${heading}${index?shot(i,index):''}</div><div class="prose">${body}</div></div></section>`;
}
function main(i){
 const p=pages[i];
 const intro=`<div class="wrap lede"><div>${mark}${label(i?'Retreat Partners':'A different way to gather')}</div><div>${p.intro.slice(1).map(t=>'<p>'+links(t)+'</p>').join('')}</div></div>`;
 const faq=`<section id="questions" class="faq"><div class="wrap split"><div class="side">${label('Frequently asked questions')}<h2>Good to <em>know.</em></h2></div><div>${p.faq.map(f=>'<details><summary>'+links(f.q)+'</summary><p>'+links(f.a)+'</p></details>').join('')}</div></div></section>`;
 const content=order(i).map(j=>story(i,j));
 return banner(i)+contents(i)+(i===0?content.shift()+intro:intro)+content.join('')+faq+
 `<section class="closing fern"><div class="wrap">${mark}<h2>${esc(p.closing.title)}</h2><p>${links(p.closing.text)}</p>${button(i)}</div></section>`;
}
function footer(i){
 return `<footer><div class="wrap">
 <div class="foot"><div>${logo}<p>The team behind your retreat.</p></div>
 <nav aria-label="Footer">${nav(i)}</nav><div>${label('Bali office')}<address>${desk}</address><a href="${tel}">${phone}</a>${direct}<a href="${mail}">${email}</a></div></div>
 <div class="fine"><span>© Retreat Partners</span><details><summary>Privacy &amp; imagery</summary><p>The enquiry form sends your name, email, phone, villa details and message to the Retreat Partners desk so we can reply. WhatsApp messages you choose to send reach us under WhatsApp’s <a href="https://www.whatsapp.com/legal/privacy-policy" rel="noreferrer">privacy policy</a>. We use these details to discuss your retreat. Call or email the office for access or deletion requests. Images are AI-generated illustrations of villa settings and activities. Guests arrange their own accommodation.</p></details><a href="#top">Back to top <span class="up">${arrow}</span></a></div></div></footer>`;
}
export function render(i,origin,versions,live){
 return `<!doctype html>
<html lang="en"><head>${metadata(i,origin,versions,live)}</head>
<body id="top" class="page-${i}"><!-- Google Tag Manager (noscript) -->
<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-N6JQRMCF" height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
<!-- End Google Tag Manager (noscript) -->
${header(i)}<main id="main">${main(i).replaceAll('href="/contact/"','href="'+urlFor(i)+'"')}</main>${footer(i)}${reach}</body></html>`;
}
