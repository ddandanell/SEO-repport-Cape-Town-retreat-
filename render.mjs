import {readFileSync} from 'node:fs';
const data=file=>JSON.parse(readFileSync(file,'utf8'));
export const pages=data('content.json'), pagesId=data('content.id.json'), images=data('photography.json');
export const routes=pages.map(p=>p.slug?'/'+p.slug+'/':'/');
export const routesId=pagesId.map(p=>p.slug?'/id/'+p.slug+'/':'/id/');
const locales={
 en:{
  lang:'en', og:'en_US', ogAlt:'id_ID', prefix:'', pages, routes,
  names:['Home','Villa partners','Corporate retreats','Private retreats','Programmes','Our team','Contact'],
  tags:['Retreat planning in Bali','White-label villa partnerships','Company offsites','Private wellness retreats','In-villa programmes','People & operations','Denpasar planning desk'],
  titles:[['Bali retreats,','beautifully run.'],['Your villas.','Your name.'],['Corporate retreats','in Bali.'],['A Bali retreat','just for you.'],['A wellness day','at your villa.'],['The team behind','your retreat.'],['Tell us about','your plans.']],
  jumps:[
   ['Villa spaces','Ways to retreat','How we work','Bali locations'],
   ['White label','Guest services','Operations','Pilot process'],
   ['The venue','Three-day agenda','Formats','Planning'],
   ['The setting','Your group','Privacy','Day or stay'],
   ['Day schedule','Activities','Villa layouts'],
   ['Your team','Our standards','Villa staff'],
   ['What to share','Next steps','Service areas']
  ],
  ui:{
   skip:'Skip to content', menu:'Main', open:'Open menu', close:'Close menu', touch:'Get in touch',
   villaManagers:'For villa managers', explore:'Explore', exploreGuide:'this guide', exploreRetreats:'retreats',
   home:'Home', crumb:'Breadcrumb', onThisPage:'On this page', faq:'FAQ',
   find:'Find your retreat', gather:'A different way to gather', faqLabel:'Frequently asked questions',
   faqTitle:'Good to <em>know.</em>', days:'Itinerary days', day:'Day',
   place:'Denpasar, Bali', pricing:'Pricing', compare:'How retreats run', bpJump:'Blueprint', coords:'8.68° S, 115.23° E',
   footerLine:'The team behind your retreat.', office:'Bali office', footerNav:'Footer',
   privacy:'Privacy &amp; imagery',
   privacyText:'When you send the enquiry form, your name, email, phone number, villa details and message reach our Denpasar office at Jl. Tukad Barito Timur III No.16, Panjer, Denpasar Selatan, so we can reply. We use those details only to discuss your retreat. WhatsApp messages you choose to send are covered by WhatsApp’s <a href="https://www.whatsapp.com/legal/privacy-policy" rel="noreferrer">privacy policy</a>. To ask for a copy of your details, or to have them deleted, call or WhatsApp +62 896-7407-2020, or write to hello@retreatpartners.id. Photographs on this site are AI-generated editorial visualisations of villa settings and activities in Bali. They show the kind of space a programme can occupy, and they are not pictures of a confirmed guest property. Guests arrange their own accommodation.',
   top:'Back to top', waChat:'Chat on WhatsApp', waUs:'WhatsApp us', call:'Call',
   reach:'Call or WhatsApp Retreat Partners', waAria:'Write to Retreat Partners on WhatsApp',
   callAria:'Call Retreat Partners at ',
   waText:'[Retreat Partners] Hi Retreat Partners (retreatpartners.id), I\'m interested in planning a villa retreat in Bali. Date: not sure yet. Guests: not sure yet. Area: not sure yet. I\'d like help choosing the right setup and getting pricing.',
   formType:'What are you planning?', formOptions:['General enquiry','Villa partnership','Corporate offsite','Private villa retreat'],
   formName:'Your name', formEmail:'Email', formPhone:'Phone / WhatsApp', optional:'optional',
   phonePh:'+62 or your country code', area:'Villa name or area in Bali', areaPh:'e.g. Ubud or still deciding',
   dates:'Preferred dates', datesPh:'Dates or month', guests:'Expected guests', guestsPh:'If known',
   notes:'What matters most to you?', notesPh:'Tell us about the space and your plans', website:'Website',
   formNote:'We’ll email the Retreat Partners desk with these details. Please keep health information and sensitive guest details out of this first message. You can also write on WhatsApp or call ',
   send:'Send inquiry', lang:'Language'
  }
 },
 id:{
  lang:'id', og:'id_ID', ogAlt:'en_US', prefix:'/id', pages:pagesId, routes:routesId,
  names:['Beranda','Partner vila','Corporate retreat','Retreat pribadi','Program','Tim kami','Kontak'],
  tags:['Perencanaan retreat di Bali','Kemitraan vila white-label','Offsite perusahaan','Wellness retreat pribadi','Program di dalam vila','Orang & operasional','Meja perencanaan Denpasar'],
  titles:[['Retreat Bali,','dijalankan dengan rapi.'],['Vila Anda.','Nama Anda.'],['Corporate retreat','di Bali.'],['Retreat Bali','hanya untuk Anda.'],['Hari wellness','di vila Anda.'],['Tim di balik','retreat Anda.'],['Ceritakan','rencana Anda.']],
  jumps:[
   ['Ruang vila','Cara retreat','Cara kami bekerja','Lokasi Bali'],
   ['White label','Layanan tamu','Operasional','Proses uji coba'],
   ['Tempat','Agenda tiga hari','Format','Perencanaan'],
   ['Suasana','Kelompok Anda','Privasi','Hari atau inap'],
   ['Jadwal hari','Aktivitas','Tata letak vila'],
   ['Tim Anda','Standar kami','Staf vila'],
   ['Yang perlu dibagikan','Langkah berikutnya','Area layanan']
  ],
  ui:{
   skip:'Lewati ke konten', menu:'Utama', open:'Buka menu', close:'Tutup menu', touch:'Hubungi kami',
   villaManagers:'Untuk pengelola vila', explore:'Jelajahi', exploreGuide:'panduan ini', exploreRetreats:'retreat',
   home:'Beranda', crumb:'Jejak navigasi', onThisPage:'Di halaman ini', faq:'Tanya jawab',
   find:'Temukan retreat Anda', gather:'Cara lain untuk berkumpul', faqLabel:'Pertanyaan yang sering diajukan',
   faqTitle:'Perlu <em>diketahui.</em>', days:'Hari itinerary', day:'Hari',
   place:'Denpasar, Bali', pricing:'Harga', compare:'Cara retreat berjalan', bpJump:'Rancangan', coords:'8.68° S, 115.23° E',
   footerLine:'Tim di balik retreat Anda.', office:'Kantor Bali', footerNav:'Footer',
   privacy:'Privasi &amp; gambar',
   privacyText:'Jika Anda mengirim formulir, nama, email, nomor telepon, detail vila, dan pesan Anda sampai di kantor kami di Jl. Tukad Barito Timur III No.16, Panjer, Denpasar Selatan, agar kami dapat membalas. Kami memakai detail itu hanya untuk membahas retreat Anda. Pesan WhatsApp yang Anda pilih untuk dikirim mengikuti <a href="https://www.whatsapp.com/legal/privacy-policy" rel="noreferrer">kebijakan privasi</a> WhatsApp. Untuk meminta salinan data Anda, atau meminta penghapusan, telepon atau WhatsApp +62 896-7407-2020, atau tulis ke hello@retreatpartners.id. Foto di situs ini adalah visualisasi editorial buatan AI tentang suasana vila dan aktivitas di Bali. Gambar itu menunjukkan jenis ruang yang dapat dipakai sebuah program, dan bukan foto properti tamu yang sudah dikonfirmasi. Tamu mengatur akomodasi sendiri.',
   top:'Kembali ke atas', waChat:'Chat di WhatsApp', waUs:'WhatsApp kami', call:'Telepon',
   reach:'Telepon atau WhatsApp Retreat Partners', waAria:'Tulis kepada Retreat Partners di WhatsApp',
   callAria:'Telepon Retreat Partners di ',
   waText:'[Retreat Partners] Halo Retreat Partners (retreatpartners.id), saya tertarik merencanakan retreat vila di Bali. Tanggal: belum pasti. Jumlah tamu: belum pasti. Area: belum pasti. Saya ingin bantuan memilih pengaturan yang tepat dan mendapatkan harga.',
   formType:'Apa yang sedang Anda rencanakan?', formOptions:['Pertanyaan umum','Kemitraan vila','Offsite korporat','Retreat vila pribadi'],
   formName:'Nama Anda', formEmail:'Email', formPhone:'Telepon / WhatsApp', optional:'opsional',
   phonePh:'+62 atau kode negara Anda', area:'Nama vila atau area di Bali', areaPh:'mis. Ubud atau masih memilih',
   dates:'Tanggal yang diinginkan', datesPh:'Tanggal atau bulan', guests:'Perkiraan tamu', guestsPh:'Jika sudah diketahui',
   notes:'Apa yang paling penting bagi Anda?', notesPh:'Ceritakan ruang dan rencana Anda', website:'Situs web',
   formNote:'Kami akan mengirim detail ini ke meja Retreat Partners melalui email. Mohon jangan sertakan informasi kesehatan dan detail tamu yang sensitif dalam pesan pertama ini. Anda juga dapat menulis di WhatsApp atau menelepon ',
   send:'Kirim pertanyaan', lang:'Bahasa'
  }
 }
};
const anchors=[['setting','experiences','operations','locations'],['white-label','services','management','pilot'],['venue','agenda','formats','planning'],['setting','groups','privacy','options'],['schedule','activities','weather'],['roles','standards','staff'],['guide','next','areas']];
const mark=readFileSync('web/assets/mark.svg','utf8').replace('#173d32','currentColor').replace('<svg ','<svg aria-hidden="true" ');
const arrow='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M2 12h19m-7-7 7 7-7 7"/></svg>';
const phone='+62 896-7407-2020', tel='tel:+6289674072020', desk='Jl. Tukad Barito Timur III No.16, Panjer, Denpasar Selatan, Kota Denpasar, Bali 80226, Indonesia';
const email='hello@retreatpartners.id', mail='mailto:hello@retreatpartners.id?subject=%5BRetreat%20Partners%5D%20Bali%20Retreat%20Inquiry';
const waIcon='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12.04 2C6.58 2 2.15 6.4 2.15 11.83c0 1.74.46 3.44 1.33 4.94L2 22l5.38-1.4a10 10 0 0 0 4.66 1.18h.01c5.46 0 9.89-4.4 9.89-9.83C21.94 6.4 17.5 2 12.04 2zm5.76 13.99c-.24.68-1.4 1.25-1.94 1.33-.5.07-1.13.1-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.26-4.79-4.18-4.93-4.37-.14-.19-1.15-1.53-1.15-2.92 0-1.39.73-2.07.99-2.35.26-.28.57-.35.76-.35h.55c.17 0 .41-.07.64.49.24.58.82 2 .89 2.15.07.15.12.32.02.52-.1.19-.15.32-.3.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.28.76 1.25 1.63 2.03 1.12 1 2.07 1.31 2.36 1.46.29.15.46.12.63-.07.17-.19.73-.85.93-1.14.2-.29.39-.24.66-.14.26.1 1.67.79 1.96.93.29.15.48.22.55.34.07.12.07.7-.17 1.38z"/></svg>';
const phoneIcon='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M7.2 3.8h2.1l1.2 3.4-1.7 1.1a12.2 12.2 0 0 0 6.9 6.9l1.1-1.7 3.4 1.2v2.1c0 .9-.7 1.6-1.6 1.7A16 16 0 0 1 3.5 5.4c.1-.9.8-1.6 1.7-1.6z"/></svg>';
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const plain=s=>s.replace(/\*\*/g,'').replace(/\[([^\]]+)\]\([^)]+\)/g,'$1');
const links=s=>esc(s).replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replace(/\[([^\]]+)\]\((https:\/\/[^)\s]+)\)/g,'<a href="$2" target="_blank" rel="noopener">$1</a>').replace(/\[([^\]]+)\]\((\/[a-z0-9./?#-]*|tel:\+?[0-9]+|mailto:[^)\s]+)\)/g,'<a href="$2">$1</a>');
const label=t=>'<span class="label">'+t+'</span>';
const order=i=>i===0?[1,0,2,3]:pages[i].sections.map((_,j)=>j);
function ctx(lang='en'){
 const L=locales[lang]||locales.en;
 const home=L.prefix?L.prefix+'/':'/';
 const contact=L.prefix+'/contact/';
 const urlFor=i=>i===6?'#brief':contact+(i>0&&i<4?'#'+L.pages[i].slug:'');
 const logo='<a class="brand" href="'+home+'">'+mark+'Retreat Partners</a>';
 const wa='https://wa.me/6289674072020?text='+encodeURIComponent(L.ui.waText);
 const waAttrs='href="'+wa+'" target="_blank" rel="noopener noreferrer"';
 const direct='<a '+waAttrs+'>'+L.ui.waChat+' <span class="out">'+arrow+'</span></a>';
 const reach=`<aside class="reach" aria-label="${L.ui.reach}"><a class="reach-wa" ${waAttrs} aria-label="${L.ui.waAria}">${waIcon}<span>${L.ui.waUs}</span></a><a class="reach-call" href="${tel}" aria-label="${L.ui.callAria}${phone}">${phoneIcon}<span class="reach-full">${phone}</span><span class="reach-short">${L.ui.call}</span></a></aside>`;
 return {L,home,contact,urlFor,logo,waAttrs,direct,reach};
}
function shot(i,j,cls='',lang='en'){
 const {file,alt,altId,width,height,mobile}=images[i][j];
 const text=lang==='id'&&altId?altId:alt;
 const attr=j?'loading="lazy" decoding="async"':'loading="eager" fetchpriority="high"';
 const strip=i===6&&mobile?'<source media="(max-width:590px) and (orientation:portrait)" srcset="/assets/contact-retreat-partners-bali-villa-courtyard-entrance-mobile-strip.webp">':'';
 return `<picture class="${cls}">${strip}${mobile?'<source media="(max-width:650px) and (orientation:portrait)" srcset="/assets/'+mobile+'">':''}<img src="/assets/${file}" alt="${esc(text)}" width="${width}" height="${height}" ${attr}></picture>`;
}
function hreflang(i,base){
 const en=base+routes[i], id=base+routesId[i];
 return `<link rel="alternate" hreflang="en" href="${en}"><link rel="alternate" hreflang="id" href="${id}"><link rel="alternate" hreflang="x-default" href="${en}">`;
}
function switcher(i,L){
 const en=routes[i], id=routesId[i];
 const item=(href,code,on)=>'<a href="'+href+'" hreflang="'+code+'" lang="'+code+'"'+(on?' aria-current="true"':'')+'>'+code.toUpperCase()+'</a>';
 return `<nav class="lang" aria-label="${L.ui.lang}">${item(en,'en',L.lang==='en')}<span aria-hidden="true">|</span>${item(id,'id',L.lang==='id')}</nav>`;
}
function metadata(i,base,v,live,lang){
 const {L}=ctx(lang);
 const p=L.pages[i], url=base+L.routes[i], image=base+'/assets/'+images[i][0].file;
 const heroAlt=lang==='id'&&images[i][0].altId?images[i][0].altId:images[i][0].alt;
 const languages=['English','Indonesian'];
 const orgDescription=lang==='id'
  ?'Retreat Partners adalah perencana retreat Bali yang berbasis di Denpasar. Kami merencanakan dan menjalankan retreat vila pribadi untuk pengelola vila, perusahaan, dan kelompok pribadi. Satu kontak meja Denpasar memegang brief, didukung tim operasional Bali yang besar dan mapan serta jaringan mitra, termasuk pelatih PersonalFitness.id, chef pribadi, yoga, dan aktivitas tim di vila klien.'
  :'Retreat Partners is a Denpasar-based Bali retreat planner that plans and runs private-villa retreats for villa managers, companies and private groups. One Denpasar desk contact holds the brief, backed by a large, established Bali operations team and partner network covering PersonalFitness.id trainers, private chefs, yoga and team activities at the client\'s villa.';
 const disambiguating=lang==='id'
  ?'Retreat Partners (retreatpartners.id), yang berbasis di Denpasar, merencanakan retreat vila pribadi. Perusahaan ini tidak berafiliasi dengan Bali Retreat Partners (baliretreatpartners.com).'
  :'Retreat Partners (retreatpartners.id), based in Denpasar, plans private-villa retreats. It is not affiliated with Bali Retreat Partners (baliretreatpartners.com).';
 const org={'@type':['Organization','LocalBusiness'],'@id':base+'/#company',name:'Retreat Partners',url:base+'/',description:orgDescription,disambiguatingDescription:disambiguating,telephone:phone,email,image:base+'/assets/'+images[0][0].file,logo:base+'/assets/mark.svg',areaServed:['Canggu','Pererenan','Seminyak','Ubud','Uluwatu','Sanur','Nusa Dua'],address:{'@type':'PostalAddress',streetAddress:'Jl. Tukad Barito Timur III No.16, Panjer, Denpasar Selatan',addressLocality:'Denpasar',addressRegion:'Bali',postalCode:'80226',addressCountry:'ID'},contactPoint:{'@type':'ContactPoint',telephone:phone,email,contactType:'customer service',areaServed:'ID',availableLanguage:languages}};
 const identity={'@id':org['@id']};
 const page={'@type':i===6?'ContactPage':i===5?'AboutPage':'WebPage','@id':url+'#page',name:p.title,description:p.description,url,inLanguage:L.lang,isPartOf:{'@id':base+'/#website'},primaryImageOfPage:{'@type':'ImageObject',url:image},publisher:identity};
 const graph=[org,page];
 if(!i){
  const planningId=base+(lang==='id'?'/id/':'/')+'#retreat-planning';
  page.about={'@id':planningId};
  graph.push({'@type':'Service','@id':planningId,name:lang==='id'?'Perencanaan dan operasional retreat vila pribadi di Bali':'Bali private-villa retreat planning and operations',serviceType:lang==='id'?'Perencanaan retreat dan operasional retreat di lokasi':'Retreat planning and on-site retreat operations',provider:identity,areaServed:{'@type':'Place',name:'Bali, Indonesia'},url,description:p.description,audience:lang==='id'?[{'@type':'BusinessAudience',name:'Pengelola vila dan pemilik estate'},{'@type':'BusinessAudience',name:'Perusahaan dan tim kepemimpinan'},{'@type':'Audience',name:'Keluarga, sahabat, dan kelompok pribadi'}]:[{'@type':'BusinessAudience',name:'Villa managers and estate owners'},{'@type':'BusinessAudience',name:'Companies and leadership teams'},{'@type':'Audience',name:'Families, friends and private groups'}],hasOfferCatalog:{'@type':'OfferCatalog',name:lang==='id'?'Program Retreat Partners':'Retreat Partners programmes',itemListElement:[
   {'@type':'Offer',itemOffered:{'@type':'Service',provider:identity,areaServed:'Bali, Indonesia',serviceType:lang==='id'?'Paket wellness vila white-label':'White-label villa wellness packages',description:L.pages[1].description,name:lang==='id'?'Paket wellness vila white-label':'White-label villa wellness packages',url:base+L.routes[1]}},
   {'@type':'Offer',itemOffered:{'@type':'Service',provider:identity,areaServed:'Bali, Indonesia',serviceType:lang==='id'?'Corporate retreat di vila pribadi':'Corporate retreats at a private villa',description:L.pages[2].description,name:lang==='id'?'Corporate retreat di vila pribadi':'Corporate retreats at a private villa',url:base+L.routes[2]}},
   {'@type':'Offer',itemOffered:{'@type':'Service',provider:identity,areaServed:'Bali, Indonesia',serviceType:lang==='id'?'Wellness retreat pribadi di vila Bali':'Private wellness retreats in Bali villas',description:L.pages[3].description,name:lang==='id'?'Wellness retreat pribadi di vila Bali':'Private wellness retreats in Bali villas',url:base+L.routes[3]}},
   {'@type':'Offer',itemOffered:{'@type':'Service',provider:identity,areaServed:'Bali, Indonesia',serviceType:lang==='id'?'Hari wellness di dalam vila':'In-villa wellness days',description:L.pages[4].description,name:lang==='id'?'Hari wellness di dalam vila':'In-villa wellness days',url:base+L.routes[4]}}
  ]},inLanguage:L.lang});
  graph.push({'@type':'WebSite','@id':base+'/#website',name:org.name,url:base+'/',inLanguage:languages,publisher:identity});
  graph.push({'@type':'FAQPage','@id':url+'#questions',inLanguage:L.lang,mainEntity:p.faq.map(({q,a})=>({'@type':'Question',name:plain(q),acceptedAnswer:{'@type':'Answer',text:plain(a)}}))});
 }
 if(i){
  page.breadcrumb={'@id':url+'#trail'};
  graph.push({'@type':'BreadcrumbList',...page.breadcrumb,inLanguage:L.lang,itemListElement:[0,i].map((n,j)=>({'@type':'ListItem',position:j+1,name:L.names[n],item:base+L.routes[n]}))});
 }
 if(i>0&&i<5){
  page.mainEntity={'@id':url+'#service'};
  const serviceTypes=lang==='id'?['Paket wellness vila white-label','Corporate retreat di vila pribadi','Wellness retreat pribadi di vila Bali','Hari wellness di dalam vila']:['White-label villa wellness packages','Corporate retreats at a private villa','Private wellness retreats in Bali villas','In-villa wellness days'];
  graph.push({'@type':'Service',...page.mainEntity,name:p.title.split(' |')[0],serviceType:serviceTypes[i-1],provider:identity,areaServed:'Bali, Indonesia',url,description:p.description,inLanguage:L.lang});
  graph.push({'@type':'FAQPage','@id':url+'#questions',inLanguage:L.lang,mainEntity:p.faq.map(({q,a})=>({'@type':'Question',name:plain(q),acceptedAnswer:{'@type':'Answer',text:plain(a)}}))});
 }
 const structured=JSON.stringify({'@context':'https://schema.org','@graph':graph}).replaceAll('<','\\u003c');
 return `<!-- Google Tag Manager -->
<script src="/assets/gtm.js?v=${v['gtm.js']}"></script>
<!-- End Google Tag Manager -->
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="theme-color" content="#12392f">
<title>${esc(p.title)}</title><meta name="description" content="${esc(p.description)}"><link rel="canonical" href="${url}">${hreflang(i,base)}${live?'':'<meta name="robots" content="noindex,nofollow">'}
<meta property="og:site_name" content="Retreat Partners"><meta property="og:type" content="website"><meta property="og:locale" content="${L.og}"><meta property="og:locale:alternate" content="${L.ogAlt}"><meta property="og:title" content="${esc(p.title)}"><meta property="og:description" content="${esc(p.description)}"><meta property="og:image" content="${image}"><meta property="og:image:alt" content="${esc(heroAlt)}"><meta property="og:url" content="${url}"><meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${structured}</script><link rel="icon" href="/assets/mark.svg">
${['newsreader','italic','dm-sans'].map(f=>'<link rel="preload" href="/assets/'+f+'.woff2" as="font" type="font/woff2" crossorigin>').join('')}
${i===6?'<link rel="preload" as="image" href="/assets/contact-retreat-partners-bali-villa-courtyard-entrance-mobile-strip.webp" media="(max-width:590px) and (orientation:portrait)" fetchpriority="high">':''}<link rel="stylesheet" href="/assets/style.css?v=${v['style.css']}"><script src="/assets/site.js?v=${v['site.js']}" defer></script><script src="/assets/analytics.js?v=${v['analytics.js']}" defer></script>
<noscript><style>.mast{position:relative;background:var(--ink)}.bar{flex-wrap:wrap}.bar nav{display:flex;position:static;flex-wrap:wrap;gap:0 18px;background:transparent;color:inherit;padding:0;width:100%}.bar nav a{font-size:15px}.bar>.button{display:none}</style></noscript>`;
}
const nav=(i,L)=>L.names.map((n,k)=>'<a href="'+L.routes[k]+'" '+(k===i?'aria-current="page"':'')+'>'+n+'</a>').join('');
function header(i,lang){
 const {L,urlFor,logo}=ctx(lang);
 return `<a class="skip" href="#main">${L.ui.skip}</a><header class="mast"><div class="bar">${logo}<button hidden class="menu" type="button" aria-expanded="false" aria-controls="menu" aria-label="${L.ui.open}" data-open="${L.ui.open}" data-close="${L.ui.close}"><span></span><span></span></button><nav aria-label="${L.ui.menu}" id="menu">${nav(i,L)}<div class="lang-menu">${switcher(i,L)}</div></nav>${switcher(i,L)}<a class="button small" href="${urlFor(i)}">${L.ui.touch} ${arrow}</a></div><button class="menu-scrim" type="button" tabindex="-1" aria-hidden="true" hidden></button></header>`;
}
function banner(i,lang){
 const {L,urlFor}=ctx(lang);
 const p=L.pages[i], [a,b]=L.titles[i];
 if(a+' '+b!==p.h1)throw Error('Unexpected H1 on '+p.slug);
 const title=`<h1>${a} <em>${b}</em></h1>`;
 if(i===6)return `<div class="wrap trail">${crumbs(i,lang)}</div><div class="wrap enquiry" id="brief"><div class="welcome">${label(L.tags[i])}${title}<p>${links(p.intro[0])}</p>${shot(6,0,'',lang)}</div>${form(lang)}</div>`;
 return `<div class="hero">${shot(i,0,'cover',lang)}<div class="hero-frame" aria-hidden="true"></div><div class="wrap first">
 ${label(L.tags[i])}${title}<p>${links(p.intro[0])}</p><div class="actions">${button(i,lang,'magnetic')}${!i?'<a class="secondary" href="'+(L.prefix||'')+'/villa-partners/">'+L.ui.villaManagers+'</a>':''}</div>
 </div><div class="wrap edge"><a href="#overview" aria-label="${L.ui.explore} ${i?L.ui.exploreGuide:L.ui.exploreRetreats}">${arrow} <span>${L.ui.explore} ${i?L.ui.exploreGuide:L.ui.exploreRetreats}</span></a><span class="coords"><span class="coord-geo">${L.ui.coords}</span><span class="coord-sep" aria-hidden="true">·</span><span>${L.ui.place}</span><span aria-hidden="true">·</span><time id="clock">WITA</time></span></div></div>`;
}
function crumbs(i,lang){
 const {L,home}=ctx(lang);
 if(!i)return '<p class="crumb">Retreat Partners</p>';
 return `<nav class="crumb" aria-label="${L.ui.crumb}"><ol><li><a href="${home}">${L.ui.home}</a></li><li aria-current="page">${esc(L.names[i])}</li></ol></nav>`;
}
function contents(i,lang){
 const {L}=ctx(lang);
 return `<div class="guide" id="overview"><div class="wrap">${i===6?'':crumbs(i,lang)}<nav class="page-nav" aria-label="${L.ui.onThisPage}">${order(i).map(j=>'<a href="#'+anchors[i][j]+'">'+L.jumps[i][j]+'</a>').join('')}${(!i||i===4)?'<a href="#blueprint">'+L.ui.bpJump+'</a>':''}${!i?'<a href="#scope">'+L.ui.pricing+'</a>':''}<a href="#questions">${L.ui.faq}</a></nav></div></div>`;
}
function form(lang){
 const {L,direct}=ctx(lang);
 return `<div class="formbox"><form id="enquiry" name="contact_enquiry" method="post" action="/api/contact" novalidate>
 <label>${L.ui.formType}<select id="type" name="type">${L.ui.formOptions.map(o=>'<option>'+o+'</option>').join('')}</select></label>
 <label>${L.ui.formName}<input id="name" name="name" autocomplete="name" maxlength="75" required></label>
 <label>${L.ui.formEmail}<input id="email" name="email" type="email" autocomplete="email" maxlength="120" required></label>
 <label>${L.ui.formPhone} <span class="optional">${L.ui.optional}</span><input id="phone" name="phone" type="tel" autocomplete="tel" maxlength="40" placeholder="${L.ui.phonePh}"></label>
 <label><span id="area-label">${L.ui.area}</span><input id="place" name="area" maxlength="140" placeholder="${L.ui.areaPh}"></label>
 <div class="fields"><label>${L.ui.dates}<input id="dates" name="dates" maxlength="80" placeholder="${L.ui.datesPh}"></label>
 <label>${L.ui.guests}<input id="guests" name="groupSize" type="number" inputmode="numeric" min="1" placeholder="${L.ui.guestsPh}"></label></div>
 <label>${L.ui.notes}<textarea id="notes" name="message" rows="4" maxlength="2000" required placeholder="${L.ui.notesPh}"></textarea></label>
 <div class="hp" aria-hidden="true"><label>${L.ui.website}<input id="website" name="website" tabindex="-1" autocomplete="off"></label></div>
 <small>${L.ui.formNote}<a href="${tel}">${phone}</a>.</small>
 <button class="button dark" type="submit">${L.ui.send} ${arrow}</button>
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
function offsite(b,L){
 const [lead,...days]=groups(b);
 return lead.map(k=>block(k)).join('')+'<div class="switch" role="tablist" aria-label="'+L.ui.days+'" hidden>'+days.map((_,i)=>`<button id="pick${i}" role="tab" aria-controls="day${i}">${L.ui.day} ${i+1}</button>`).join('')+'</div>'+
 days.map(([title,list],i)=>`<div class="day" id="day${i}">${block(title)}${day(list.items)}</div>`).join('');
}
function paths(s,lang){
 const {L}=ctx(lang);
 const [lead,...choices]=groups(s.blocks);
 return `<section id="experiences" class="wrap paths"><div class="pathhead"><div>${label(L.ui.find)}<h2>${s.title}</h2></div>${lead.map(b=>block(b)).join('')}</div>
 <div class="tiles">${choices.map(([title,...bs],k)=>`<article class="path-card"><div class="path-meta"><span class="tile-num" aria-hidden="true">0${k+1}</span><span class="label">${esc(L.tags[k+1])}</span></div><a href="${L.routes[k+1]}" class="tile">${shot(0,k+1,'',lang)}<span class="tilelink">0${k+1} &nbsp; / &nbsp; ${L.names[k+1]}${arrow}</span></a><div class="path-copy">${block(title)}${bs.map(b=>block(b)).join('')}</div></article>`).join('')}</div></section>`;
}
function story(i,j,lang){
 const {L}=ctx(lang);
 const s=L.pages[i].sections[j];
 if(!i&&j===1)return paths(s,lang);
 const index=[[4,0,0,0],[1,0,2,0],[1,0,2,0],[1,0,2,0],[1,2,0],[1,0,2],[0,1,0]][i][j];
 let n=0;
 let body=s.blocks.map(b=>{
  if(i===4&&j===0&&b.type==='ul')return day(b.items,{0:'coordination',6:'recovery'});
  if(i===4&&j===1&&b.type==='h3')return block(b,['yoga','fitness','team-building','nutrition'][n++]);
  return block(b);
 }).join('');
 if(i===2&&j===1)body=offsite(s.blocks,L);
 if(i===4&&j===1)body=body.replace('<h3 id="nutrition">','<span id="chef"></span><h3 id="nutrition">');
 const heading=label(L.jumps[i][j])+'<h2>'+esc(s.title)+'</h2>';
 return `<section id="${anchors[i][j]}" class="story ${j===1||(!i&&j===2)?'fern':j%2?'linen':''}"><div class="wrap split ${index===2?'reverse':''}">
 <div class="side">${heading}${index?shot(i,index,'',lang):''}</div><div class="prose">${body}</div></div></section>`;
}
function button(i,lang,cls=''){
 const {L,urlFor}=ctx(lang);
 return '<a class="button '+cls+'" href="'+urlFor(i)+'">'+esc(L.pages[i].cta)+arrow+'</a>';
}
function compare(p,lang){
 const {L}=ctx(lang);
 const c=p.compare;
 const heads=c.headers;
 return `<section id="compare" class="compare"><div class="wrap">${label(L.ui.compare)}<h2>${esc(c.title)}</h2>
 <div class="compare-table" role="table" aria-label="${esc(c.title)}"><div class="compare-head" role="row">${heads.map((h,n)=>'<div role="columnheader"'+(n?'':' class="compare-label"')+'>'+esc(h)+'</div>').join('')}</div>
 ${c.rows.map(row=>'<div class="compare-row" role="row">'+row.map((cell,n)=>n?'<div role="cell"><span>'+esc(heads[n])+'</span>'+esc(cell)+'</div>':'<div role="rowheader">'+esc(cell)+'</div>').join('')+'</div>').join('')}</div>
 <p class="compare-note">${links(c.note)}</p></div></section>`;
}
function sampleDay(p){
 const s=p.sampleDay;
 return `<section id="sample-day" class="sample fern"><div class="wrap">${label(s.label)}<ol class="sample-strip">${s.items.map(item=>'<li><span>'+esc(item.time)+'</span><strong>'+esc(item.title)+'</strong></li>').join('')}</ol>
 <p><a href="${s.href}">${esc(s.link)}</a></p></div></section>`;
}
function scope(p){
 const s=p.scope;
 return `<section id="scope" class="scope linen"><div class="wrap"><div class="scope-head">${label(s.title)}<h2>${esc(s.title)}</h2><p>${esc(s.intro)}</p></div>
 <ul class="scope-list">${s.items.map(item=>'<li>'+links(item)+'</li>').join('')}</ul>
 <p class="scope-outro">${esc(s.outro)}</p></div></section>`;
}
function blueprint(lang){
 const {L,contact}=ctx(lang);
 const isId=lang==='id';
 const cfg=isId?{
  eyebrow:'Studio Rancangan Retreat Vila',
  title:'Rancang urutan hari <em>vila Anda.</em>',
  intro:'Pilih ukuran grup, fokus, dan durasi. Lihat kru operasional di lokasi, pemetaan ruang vila, dan jadwal harian yang langsung siap dikirim ke meja Denpasar kami.',
  groupLabel:'Jumlah tamu',
  focusLabel:'Fokus program',
  cadenceLabel:'Durasi',
  groups:[{k:'small',t:'6 hingga 10 tamu'},{k:'mid',t:'11 hingga 18 tamu'},{k:'large',t:'19 hingga 25 tamu'}],
  focuses:[{k:'exec',t:'Offsite Eksekutif'},{k:'perf',t:'Performa & Latihan'},{k:'rest',t:'Restoratif & Kuliner'}],
  cadences:[{k:'day',t:'Satu Hari'},{k:'three',t:'Retreat 3 Hari'},{k:'five',t:'Imersi 5 Hari'}],
  specLabels:['Kru di lokasi','Tata ruang vila','Ritme operasional'],
  defaultSpecs:['Koordinator utama didukung kru operasional Bali, pelatih & tim dapur pribadi','Halaman utama, dek teduh & ruang kerja tertutup','Survei vila, run sheet harian & reset sore'],
  timelineTitle:'Contoh urutan harian',
  defaultFlow:[
   ['07:00','Latihan mobilitas & napas','Sesi privat di dek teduh sebelum matahari tinggi.'],
   ['08:30','Sarapan chef pribadi','Hidangan segar tersaji tepat waktu di meja utama.'],
   ['10:00','Sesi strategi kepemimpinan','Ruang tenang berpendingin dengan jeda kopi dan air kelapa.'],
   ['13:00','Makan siang meja panjang','Menu ringan dan waktu lapang di sekitar kolam.'],
   ['17:30','Pemulihan & makan malam senja','Peregangan sore diikuti santapan chef pribadi di taman.']
  ],
  waBtn:'Kirim brief ini di WhatsApp',
  contactLink:'Atau lengkapi formulir kontak',
  waDefault:'[Retreat Partners] Halo Retreat Partners (retreatpartners.id), saya ingin merancang retreat vila: 11 hingga 18 tamu, fokus Offsite Eksekutif, durasi Retreat 3 Hari. Mohon bantu langkah perencanaan berikutnya.'
 }:{
  eyebrow:'Live Villa Retreat Blueprint',
  title:'Design your villa <em>running order.</em>',
  intro:'Select your group size, focus, and cadence. Preview your on-site operations crew, villa footprint, and daily flow, then send the exact brief straight to our Denpasar desk.',
  groupLabel:'Group size',
  focusLabel:'Retreat focus',
  cadenceLabel:'Cadence',
  groups:[{k:'small',t:'6 to 10 guests'},{k:'mid',t:'11 to 18 guests'},{k:'large',t:'19 to 25 guests'}],
  focuses:[{k:'exec',t:'Executive Offsite'},{k:'perf',t:'Performance & Training'},{k:'rest',t:'Restorative & Culinary'}],
  cadences:[{k:'day',t:'Single Day'},{k:'three',t:'3-Day Retreat'},{k:'five',t:'5-Day Immersion'}],
  specLabels:['On-site crew','Villa footprint','Planning cadence'],
  defaultSpecs:['Dedicated lead coordinator backed by our Bali operations crew, trainers & private kitchen team','Main lawn, shaded deck & breakout lounge','Site walkthrough, daily call sheet & evening reset'],
  timelineTitle:'Sample day running order',
  defaultFlow:[
   ['07:00','Breathwork & guided movement','Private session on the shaded deck before peak sun.'],
   ['08:30','Private chef breakfast','Fresh table service timed to the exact end of morning movement.'],
   ['10:00','Leadership strategy block','Quiet enclosed salon set up with refreshments and zero transfers.'],
   ['13:00','Long-table villa lunch','Unhurried mid-day service with open pool and garden time.'],
   ['17:30','Recovery & dusk dinner','Guided mobility reset followed by a private chef dinner on the terrace.']
  ],
  waBtn:'Send this brief on WhatsApp',
  contactLink:'Or send via the contact form',
  waDefault:'[Retreat Partners] Hi Retreat Partners (retreatpartners.id), I would like to plan a Bali villa retreat: 11 to 18 guests, focus Executive Offsite, cadence 3-Day Retreat. Please share the next planning step.'
 };
 const pills=(name,items,active)=>items.map(it=>`<button type="button" class="bp-pill" role="radio" aria-checked="${it.k===active?'true':'false'}" data-bp-group="${name}" data-bp-val="${it.k}">${esc(it.t)}</button>`).join('');
 const waHref='https://wa.me/6289674072020?text='+encodeURIComponent(cfg.waDefault);
 return `<section id="blueprint" class="blueprint obsidian" data-bp-lang="${lang}">
 <div class="wrap">
  <div class="bp-head">
   <div>${label(cfg.eyebrow)}<h2>${cfg.title}</h2></div>
   <p class="bp-intro">${esc(cfg.intro)}</p>
  </div>
  <div class="bp-console">
   <div class="bp-controls">
    <div class="bp-field"><span class="bp-field-label">${esc(cfg.groupLabel)}</span><div class="bp-pills" role="radiogroup" aria-label="${esc(cfg.groupLabel)}">${pills('group',cfg.groups,'mid')}</div></div>
    <div class="bp-field"><span class="bp-field-label">${esc(cfg.focusLabel)}</span><div class="bp-pills" role="radiogroup" aria-label="${esc(cfg.focusLabel)}">${pills('focus',cfg.focuses,'exec')}</div></div>
    <div class="bp-field"><span class="bp-field-label">${esc(cfg.cadenceLabel)}</span><div class="bp-pills" role="radiogroup" aria-label="${esc(cfg.cadenceLabel)}">${pills('cadence',cfg.cadences,'three')}</div></div>
   </div>
   <div class="bp-output" id="bp-output" aria-live="polite">
    <div class="bp-specs">
     <div class="bp-spec"><span class="label">${esc(cfg.specLabels[0])}</span><strong id="bp-spec-team">${esc(cfg.defaultSpecs[0])}</strong></div>
     <div class="bp-spec"><span class="label">${esc(cfg.specLabels[1])}</span><strong id="bp-spec-space">${esc(cfg.defaultSpecs[1])}</strong></div>
     <div class="bp-spec"><span class="label">${esc(cfg.specLabels[2])}</span><strong id="bp-spec-cadence">${esc(cfg.defaultSpecs[2])}</strong></div>
    </div>
    <div class="bp-flow-wrap">
     <span class="label">${esc(cfg.timelineTitle)}</span>
     <ol class="bp-timeline" id="bp-timeline">${cfg.defaultFlow.map(([tm,tt,ds])=>`<li><span class="bp-time">${esc(tm)}</span><div><strong>${esc(tt)}</strong><p>${esc(ds)}</p></div></li>`).join('')}</ol>
    </div>
    <div class="bp-actions">
     <a id="bp-wa" class="button magnetic" href="${waHref}" target="_blank" rel="noopener noreferrer">${waIcon}<span>${esc(cfg.waBtn)}</span>${arrow}</a>
     <a class="bp-secondary" href="${contact}">${esc(cfg.contactLink)} ${arrow}</a>
    </div>
   </div>
  </div>
 </div>
</section>`;
}
function main(i,lang){
 const {L}=ctx(lang);
 const p=L.pages[i];
 const intro=`<div class="wrap lede"><div>${mark}${label(i?'Retreat Partners':L.ui.gather)}</div><div>${p.intro.slice(1).map(t=>'<p>'+links(t)+'</p>').join('')}</div></div>`;
 const faqTitle=p.faqTitle?esc(p.faqTitle):L.ui.faqTitle;
 const faq=`<section id="questions" class="faq"><div class="wrap split"><div class="side">${label(L.ui.faqLabel)}<h2>${faqTitle}</h2></div><div>${p.faq.map(f=>'<details><summary>'+links(f.q)+'</summary><p>'+links(f.a)+'</p></details>').join('')}</div></div></section>`;
 const content=order(i).map(j=>story(i,j,lang));
 const closing=`<section class="closing obsidian"><div class="wrap">${mark}<span class="label">${L.ui.coords} &nbsp; · &nbsp; ${L.ui.place}</span><h2>${esc(p.closing.title)}</h2><p>${links(p.closing.text)}</p>${button(i,lang,'magnetic')}</div></section>`;
 if(!i){
  const paths=content.shift();
  const villa=content.shift();
  const operations=content.shift();
  const locations=content.shift();
  return banner(i,lang)+contents(i,lang)+paths+blueprint(lang)+intro+villa+compare(p,lang)+operations+sampleDay(p)+scope(p)+locations+faq+closing;
 }
 if(i===4){
  return banner(i,lang)+contents(i,lang)+intro+blueprint(lang)+content.join('')+faq+closing;
 }
 return banner(i,lang)+contents(i,lang)+intro+content.join('')+faq+closing;
}
function footer(i,lang){
 const {L,logo,direct}=ctx(lang);
 return `<footer><div class="wrap">
 <div class="foot"><div>${logo}<p>${L.ui.footerLine}</p></div>
 <nav aria-label="${L.ui.footerNav}">${nav(i,L)}</nav><div>${label(L.ui.office)}<address>${desk}</address><a href="${tel}">${phone}</a>${direct}<a href="${mail}">${email}</a></div></div>
 <div class="fine"><span>© Retreat Partners</span><details><summary>${L.ui.privacy}</summary><p>${L.ui.privacyText}</p></details><a href="#top">${L.ui.top} <span class="up">${arrow}</span></a></div></div></footer>`;
}
export function render(i,origin,versions,live,lang='en'){
 const {L,urlFor,reach}=ctx(lang);
 const contactHref=L.prefix+'/contact/';
 return `<!doctype html>
<html lang="${L.lang}"><head>${metadata(i,origin,versions,live,lang)}</head>
<body id="top" class="page-${i}"><div id="scroll-progress" class="scroll-progress" aria-hidden="true"></div><!-- Google Tag Manager (noscript) -->
<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-N6JQRMCF" height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
<!-- End Google Tag Manager (noscript) -->
${header(i,lang)}<main id="main">${main(i,lang).replaceAll('href="'+contactHref+'"','href="'+urlFor(i)+'"')}</main>${footer(i,lang)}${reach}</body></html>`;
}
