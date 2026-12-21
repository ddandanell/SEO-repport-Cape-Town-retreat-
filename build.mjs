import {validatePages} from './validate-pages.mjs'
import {readFile, writeFile, mkdir} from 'node:fs/promises'
import {dirname} from 'node:path'

const base = 'https://www.retreatpartners.id'
const preview = Boolean(process.env.VERCEL_ENV && process.env.VERCEL_ENV !== 'production')
const files = JSON.parse(await readFile('public-files.json', 'utf8'))
const sitemap = await readFile('web/sitemap.xml','utf8')
const routes = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>new URL(m[1]))
if (routes.length !== 14 || files.filter(x=>x.endsWith('index.html')).length!==14 ||
    new Set(routes.map(r=>r.pathname)).size!==14 || routes.some(r=>r.origin!==base || !files.includes(r.pathname.slice(1)+'index.html'))) {
  throw Error('The public files must cover all 14 canonical URLs')
}
const pages = new Map()
for(const {pathname} of routes) pages.set(pathname,await readFile('web'+pathname+'index.html','utf8'))
validatePages(pages,files)
const seen = new Set()
for (const f of files) {
  if(!/^[a-z0-9-]+(?:\/[a-z0-9-]+)*\.[a-z0-9]+$/i.test(f) || seen.has(f)) throw Error('Invalid public file '+f)
  seen.add(f)
  const dest = 'dist/'+f
  await mkdir(dirname(dest), {recursive:true})
  let data=await readFile('web/'+f)
  if(f.endsWith('index.html')){
    const path='/'+f.replace(/index\.html$/, '')
    let html=pages.get(path)
    if(preview){
      html=html.includes('name="robots"')
        ? html.replace(/<meta[^>]*name="robots"[^>]*\/?>/i,'<meta name="robots" content="noindex">')
        : html.replace('<head>','<head><meta name="robots" content="noindex">')
    }
    data=html
  }else if(f==='robots.txt' && preview) data='User-agent: *\nDisallow: /\n'
  await writeFile(dest,data)
}
console.log('Built '+routes.length+' pages for '+(preview?'preview':'production'))
