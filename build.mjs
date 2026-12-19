// Vercel static build. Only the public website in web/ is used.
import { mkdir, readFile, writeFile, readdir, copyFile } from "node:fs/promises";
import { join, dirname } from "node:path";
import { createHash } from "node:crypto";
const { SITE_URL, VERCEL_ENV, VERCEL_PROJECT_PRODUCTION_URL, VERCEL_URL } = process.env;
const production = VERCEL_ENV === "production";
const url = SITE_URL || VERCEL_PROJECT_PRODUCTION_URL || VERCEL_URL;
if (production && !url) throw new Error("Set SITE_URL or enable Vercel system environment variables.");
const origin = (url || "localhost").replace(/^https:\/\//,"").replace(/\/$/,"").toLowerCase();
if (!/^[a-z0-9-]+(?:\.[a-z0-9-]+)*$/.test(origin)) throw new Error("Invalid hostname");
const stage = "dist";
const versions = new Map();
const assets = await readdir("web/assets");
for(const f of assets) {
  if(!/^[a-z0-9-]+\.(?:webp|svg|woff2|js|css|txt)$/i.test(f)) throw new Error("Unexpected asset: "+f);
  const bytes = await readFile(join("web/assets", f));
  versions.set(f,createHash("sha256").update(bytes).digest("hex").slice(0,12));
}
async function build(dir=""){
  for(const entry of await readdir(join("web",dir),{withFileTypes:true})){
    const path = join(dir,entry.name);
    if(entry.isDirectory()){await build(path);continue}
    if(!entry.isFile())throw new Error("Only regular files are supported");
    const target=join(stage,path);
    await mkdir(dirname(target),{recursive:true});
    if(dir==="assets"){
      await copyFile(join("web",path),target);
      continue;
    }
    if(!["index.html","404.html","robots.txt","sitemap.xml"].includes(entry.name))throw new Error("Unexpected public file: "+path);
    let text=(await readFile(join("web",path),"utf8")).replaceAll("https://retreatpartners.invalid","https://"+origin);
    if(path.endsWith(".html")){
      if(!production && path!=="404.html") text=text.replace("</head>",'<meta name="robots" content="noindex,nofollow"></head>');
      text=text.replace(/(assets\/)(style\.css|site\.js)/g,(_,p,f)=>p+f+"?v="+versions.get(f));
    }
    await writeFile(target,text);
  }
}
await build();
console.log("Built Retreat Partners for",origin,production?"(production)":"(noindex)");
