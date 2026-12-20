// Static rendering only. No network access or client-side rendering required.
import { readFile, writeFile, mkdir, copyFile, stat } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { render, routes, routesId, pages, pagesId, images } from './render.mjs';
const {VERCEL_ENV,VERCEL_PROJECT_PRODUCTION_URL,SITE_URL,VERCEL_URL}=process.env;
const live=VERCEL_ENV==='production';
const domain=SITE_URL||VERCEL_PROJECT_PRODUCTION_URL||VERCEL_URL;
if(live&&!domain) throw Error('Set SITE_URL or enable Vercel system environment variables.');
const host=(domain||'localhost').replace(/^https:\/\//,'').replace(/\/$/,'').toLowerCase();
if(!/^[a-z0-9-]+(?:\.[a-z0-9-]+)*$/.test(host))throw Error('Invalid public host');
const base='https://'+host;
const folder='dist';
const versions={};
await mkdir(folder+'/assets',{recursive:true});
for(const name of ['style.css','site.js','gtm.js','analytics.js','mark.svg','dm-sans.woff2','newsreader.woff2','italic.woff2','dm-sans-OFL.txt','newsreader-OFL.txt']){
 const data=await readFile('web/assets/'+name);
 await writeFile(folder+'/assets/'+name,data);
 versions[name]=createHash('sha256').update(data).digest('hex').slice(0,10);
}
if(pages.length!==7||pagesId.length!==7||new Set(routes).size!==7||new Set(routesId).size!==7||images.flat().length!==22)throw Error('Unexpected site structure');
for(const [i,page] of pages.entries()){
 if(page.slug!==pagesId[i].slug||page.sections.length!==pagesId[i].sections.length||page.faq.length!==pagesId[i].faq.length)throw Error('Mismatched locale page '+page.slug);
}
for(const [i,shots] of images.entries()){
 for (const [j,shot] of shots.entries()){
  for (const file of [shot.file,shot.mobile,i===6&&j===0?'contact-retreat-partners-bali-villa-courtyard-entrance-mobile-strip.webp':null].filter(Boolean)){
   const source='web/assets/'+file;
   if(j===0&&!shot.mobile)throw Error('Missing mobile '+shot.file);
   if((await stat(source)).size>(j===0?100000:95000))throw Error('Oversize '+file);
   await copyFile(source,folder+'/assets/'+file);
  }
 }
}
const built=[];
for(const lang of ['en','id']){
 const paths=lang==='id'?routesId:routes;
 for(const [i,path] of paths.entries()){
  const html=render(i,base,versions,live,lang);
  if(html.includes('undefined')||html.includes('INSERT VERIFIED')||/REPLACE WITH|TODO|PLACEHOLDER/.test(html)||html.match(/<h1[ >]/g)?.length!==1)throw Error(path);
  if(!html.includes('<html lang="'+lang+'">'))throw Error('Missing html lang '+path);
  if(!html.includes('<link rel="canonical" href="'+base+path+'">'))throw Error('Canonical '+path);
  for(const [code,href] of [['en',base+routes[i]],['id',base+routesId[i]],['x-default',base+routes[i]]]){
   if(!html.includes('<link rel="alternate" hreflang="'+code+'" href="'+href+'">'))throw Error('Hreflang '+code+' '+path);
  }
  if(lang==='id'){
   const body=html.replace(/<nav class="lang"[\s\S]*?<\/nav>/g,'');
   if(/href="\/(?:villa-partners|corporate-retreats|private-wellness-retreats|programmes|our-team|contact)?\/?"/.test(body))throw Error('English internal link on '+path);
   if(i===0&&(!html.includes('Mitra kami')||!html.includes('https://www.personalfitness.id/')||!html.includes('https://mychef.id/')))throw Error('Missing Indonesian partners '+path);
  }
  await mkdir(folder+path,{recursive:true});
  await writeFile(folder+path+'index.html',html);
  built.push(path);
 }
}
if(built.length!==14)throw Error('Expected 14 pages');
await writeFile(folder+'/robots.txt','User-agent: *\nAllow: /\nSitemap: '+base+'/sitemap.xml\n');
const llms=await readFile('web/llms.txt','utf8');
if(!llms.startsWith('# Retreat Partners\n')||!llms.includes('\n> ')||/\u2014|TODO|PLACEHOLDER/.test(llms))throw Error('Invalid llms.txt');
for(const path of [...routes,...routesId]) if(!llms.includes('(https://www.retreatpartners.id'+path+')'))throw Error('llms.txt missing '+path);
await writeFile(folder+'/llms.txt',llms.replaceAll('https://www.retreatpartners.id',base));
const sitemapEntry=path=>{
 const i=routes.indexOf(path)!==-1?routes.indexOf(path):routesId.indexOf(path);
 const en=base+routes[i], id=base+routesId[i];
 return '<url><loc>'+base+path+'</loc><xhtml:link rel="alternate" hreflang="en" href="'+en+'"/><xhtml:link rel="alternate" hreflang="id" href="'+id+'"/><xhtml:link rel="alternate" hreflang="x-default" href="'+en+'"/></url>';
};
await writeFile(folder+'/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">'+[...routes,...routesId].map(sitemapEntry).join('')+'</urlset>');
const errorPage=await readFile('web/404.html','utf8');
await writeFile(folder+'/404.html',errorPage.replace('style.css','style.css?v='+versions['style.css']).replace('gtm.js','gtm.js?v='+versions['gtm.js']).replace('analytics.js','analytics.js?v='+versions['analytics.js']));
console.log('Built 14 static pages for',base,live?'(production)':'(noindex)');
