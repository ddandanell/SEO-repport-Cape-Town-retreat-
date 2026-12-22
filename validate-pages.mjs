const base = 'https://www.retreatpartners.id'
const fail = (url, field) => { throw new Error(url+' — check '+field) }
const decode = s => s.replaceAll('&amp;', '&').replaceAll('&quot;', '"')
  .replaceAll('&#39;', "'").replaceAll('&lt;', '<').replaceAll('&gt;', '>')
const tags = (head,name) => [...head.matchAll(new RegExp('<'+name+'\\b[^>]*>', 'ig'))]
  .map(([tag])=>Object.fromEntries([...tag.matchAll(/([\w:-]+)="([^"]*)"/g)].map(m=>[m[1],decode(m[2])])))
const key = s => s.toLowerCase().trim().replace(/\s+/g,' ')

export function validatePages(pages,files) {
  const unique = {title:new Set(),description:new Set(),heading:new Set()}
  for (const [path,html] of pages) {
    const url = base+path
    const one = (values, field) => {
      if(values.length!==1 || !values[0]?.trim()) fail(path,field)
      return values[0]
    }
    const head=html.split('</head>')[0]
    const meta=tags(head,'meta'), links=tags(head,'link')
    const tag=name=>one(meta.filter(x=>(x.property||x.name)===name).map(x=>x.content),name)
    const canonical=one(links.filter(x=>x.rel==='canonical').map(x=>x.href),'canonical')
    const title=one([...head.matchAll(/<title>([^<]+)<\/title>/g)].map(m=>decode(m[1])),'title')
    const description=tag('description')
    const heading=one([...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)].map(m=>decode(m[1].replace(/<[^>]*>/g,' '))),'h1')
    for (const [name,text] of Object.entries({title,description,heading})) {
      if(unique[name].has(key(text))) fail(path,'duplicate '+name)
      unique[name].add(key(text))
    }
    if(canonical!==url || tag('og:url')!==url) fail(path,'canonical URL')
    for(const type of ['og','twitter']){
      if(tag(type+':title')!==title || tag(type+':description')!==description) fail(path,type+' metadata')
    }
    const image = tag('og:image')
    if(!image.startsWith(base+'/assets/') || tag('twitter:image')!==image || !files.includes(image.slice(base.length+1))) fail(path,'social image')
    const schema=JSON.parse(one([...head.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(m=>m[1]),'schema'))
    const page=schema['@graph'].find(x=>['WebPage','AboutPage','ContactPage'].includes(x['@type']))
    if(page?.url!==url || page?.name!==title || page?.description!==description) fail(path,'schema fields')
    if(!html.includes('id="contact-form"') || html.includes('data-review="offline"') || html.includes('noindex')) fail(path,'public indexing and form')
    // The homepage exposes the sources to the browser's native media loader.
    const films=tags(html,'video').filter(v=>v.class==='hero-film')
    if(films.length!==1) fail(path,'hero film')
    const home=path==='/' || path==='/id/'
    const sources=tags(html,'source').filter(s=>s.type==='video/mp4')
    for(const orientation of ['portrait','landscape']) {
      const src=home
        ? sources.find(s=>s.media?.includes('(orientation: '+orientation+')'))?.src
        : films[0]['data-'+orientation]
      if(!src?.startsWith('/assets/films/') || !files.includes(src.slice(1))) fail(path,orientation+' film')
    }
    for (const [,ref] of html.matchAll(/(?:href|src|srcset)="(\/[^"]*|#[^"]*)"/g)){
      const target=new URL(ref,url)
      if(!target.pathname.endsWith('/')){
        if(!files.includes(target.pathname.slice(1))) fail(path,'missing asset '+ref)
      }else{
        const linked=pages.get(target.pathname)
        if(!linked || (target.hash && !linked.includes('id="'+target.hash.slice(1)+'"'))) fail(path,'link '+ref)
      }
    }
  }
}
