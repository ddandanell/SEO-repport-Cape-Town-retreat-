// Static Next.js build pipeline with AVIF/WebP asset optimization and strict SEO assertions.
import { readFile, writeFile, mkdir, copyFile, stat, rm, cp, readdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import sharp from 'sharp';

const { VERCEL_ENV, VERCEL_PROJECT_PRODUCTION_URL, SITE_URL, VERCEL_URL } = process.env;
const live = VERCEL_ENV === 'production';
const domain = SITE_URL || VERCEL_PROJECT_PRODUCTION_URL || VERCEL_URL;
if (live && !domain) throw Error('Set SITE_URL or enable Vercel system environment variables.');
const host = (domain || 'localhost').replace(/^https:\/\//, '').replace(/\/$/, '').toLowerCase();
if (!/^[a-z0-9-]+(?:\.[a-z0-9-]+)*$/.test(host)) throw Error('Invalid public host');
const base = 'https://' + host;

const pages = JSON.parse(await readFile('content.json', 'utf8'));
const pagesId = JSON.parse(await readFile('content.id.json', 'utf8'));
const images = JSON.parse(await readFile('photography.json', 'utf8'));
const routes = pages.map(p => (p.slug ? '/' + p.slug + '/' : '/'));
const routesId = pagesId.map(p => (p.slug ? '/id/' + p.slug + '/' : '/id/'));

if (pages.length !== 7 || pagesId.length !== 7 || new Set(routes).size !== 7 || new Set(routesId).size !== 7 || images.flat().length !== 22) {
  throw Error('Unexpected site structure');
}
for (const [i, page] of pages.entries()) {
  if (page.slug !== pagesId[i].slug || page.sections.length !== pagesId[i].sections.length || page.faq.length !== pagesId[i].faq.length) {
    throw Error('Mismatched locale page ' + page.slug);
  }
}

// 1. Sync web/assets -> public/assets and generate AVIF counterparts into public/assets/opt/
const publicAssets = 'public/assets';
const optAssets = 'public/assets/opt';
await mkdir(publicAssets, { recursive: true });
await mkdir(optAssets, { recursive: true });

const assetEntries = await readdir('web/assets');
for (const file of assetEntries) {
  if (file === 'style.css' || file === 'site.js') continue;
  const src = join('web/assets', file);
  const dst = join(publicAssets, file);
  await copyFile(src, dst);
}

for (const [i, shots] of images.entries()) {
  for (const [j, shot] of shots.entries()) {
    const files = [
      shot.file,
      shot.mobile,
      i === 6 && j === 0 ? 'contact-retreat-partners-bali-villa-courtyard-entrance-mobile-strip.webp' : null,
    ].filter(Boolean);
    if (j === 0 && !shot.mobile) throw Error('Missing mobile ' + shot.file);
    for (const file of files) {
      const source = join('web/assets', file);
      const srcStat = await stat(source);
      if (srcStat.size > (j === 0 ? 100000 : 95000)) throw Error('Oversize ' + file);
      const avifName = file.replace(/\.webp$/, '.avif');
      const avifPath = join(optAssets, avifName);
      let needGen = true;
      if (existsSync(avifPath)) {
        const avifStat = await stat(avifPath);
        if (avifStat.mtimeMs >= srcStat.mtimeMs && avifStat.size > 0) needGen = false;
      }
      if (needGen) {
        await sharp(source).avif({ quality: 62, effort: 4 }).toFile(avifPath);
      }
    }
  }
}

// 2. Run Next.js static export build
console.log('Running next build for', base, live ? '(production)' : '(noindex preview)');
await rm('out', { recursive: true, force: true });
const nextBin = existsSync('node_modules/.bin/next') ? 'node_modules/.bin/next' : 'npx';
const nextArgs = nextBin === 'npx' ? ['next', 'build'] : ['build'];
const res = spawnSync(nextBin, nextArgs, {
  stdio: 'inherit',
  env: {
    ...process.env,
    NEXT_PUBLIC_SITE_ORIGIN: base,
    NEXT_PUBLIC_IS_LIVE: live ? '1' : '0',
    NEXT_TELEMETRY_DISABLED: '1',
  },
});
if (res.status !== 0) {
  throw Error(`next build failed with status ${res.status}`);
}

// 3. Copy out/ -> dist/
const folder = 'dist';
await rm(folder, { recursive: true, force: true });
await cp('out', folder, { recursive: true });

// Ensure 404.html exists at root of dist/
if (!existsSync(join(folder, '404.html')) && existsSync(join(folder, '404/index.html'))) {
  await copyFile(join(folder, '404/index.html'), join(folder, '404.html'));
}

// 4. Write robots.txt, llms.txt, sitemap.xml
await writeFile(folder + '/robots.txt', 'User-agent: *\nAllow: /\nSitemap: ' + base + '/sitemap.xml\n');

const llms = await readFile('web/llms.txt', 'utf8');
if (!llms.startsWith('# Retreat Partners\n') || !llms.includes('\n> ') || /\u2014|TODO|PLACEHOLDER/.test(llms)) {
  throw Error('Invalid llms.txt');
}
for (const path of [...routes, ...routesId]) {
  if (!llms.includes('(https://www.retreatpartners.id' + path + ')')) throw Error('llms.txt missing ' + path);
}
await writeFile(folder + '/llms.txt', llms.replaceAll('https://www.retreatpartners.id', base));

const sitemapEntry = path => {
  const i = routes.indexOf(path) !== -1 ? routes.indexOf(path) : routesId.indexOf(path);
  const en = base + routes[i];
  const id = base + routesId[i];
  return '<url><loc>' + base + path + '</loc><xhtml:link rel="alternate" hreflang="en" href="' + en + '"/><xhtml:link rel="alternate" hreflang="id" href="' + id + '"/><xhtml:link rel="alternate" hreflang="x-default" href="' + en + '"/></url>';
};
await writeFile(
  folder + '/sitemap.xml',
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">' +
    [...routes, ...routesId].map(sitemapEntry).join('') +
    '</urlset>'
);

// 5. Strict SEO & structural assertions on all 14 exported HTML files
const built = [];
for (const lang of ['en', 'id']) {
  const paths = lang === 'id' ? routesId : routes;
  for (const [i, path] of paths.entries()) {
    const htmlPath = join(folder, path, 'index.html');
    if (!existsSync(htmlPath)) throw Error('Missing built HTML ' + htmlPath);
    const html = await readFile(htmlPath, 'utf8');
    if (html.includes('INSERT VERIFIED') || /REPLACE WITH|TODO|PLACEHOLDER/.test(html)) {
      throw Error('Placeholder text found in ' + path);
    }
    const h1Count = html.match(/<h1[ >]/g)?.length || 0;
    if (h1Count !== 1) throw Error(`Expected 1 <h1> on ${path}, found ${h1Count}`);
    if (!html.includes('<html lang="' + lang + '"')) throw Error('Missing html lang="' + lang + '" on ' + path);
    if (!html.includes('<link rel="canonical" href="' + base + path + '"/>') && !html.includes('<link rel="canonical" href="' + base + path + '">')) {
      throw Error('Missing canonical ' + base + path + ' on ' + path);
    }
    for (const [code, href] of [['en', base + routes[i]], ['id', base + routesId[i]], ['x-default', base + routes[i]]]) {
      const has =
        html.includes(`hrefLang="${code}" href="${href}"`) ||
        html.includes(`hreflang="${code}" href="${href}"`);
      if (!has) throw Error(`Missing hreflang ${code}=${href} on ${path}`);
    }
    if (lang === 'id') {
      const bodyWithoutLang = html.replace(/<nav[^>]*data-lang-switcher="true"[\s\S]*?<\/nav>/g, '');
      const bodyMain = bodyWithoutLang.match(/<main[\s\S]*?<\/main>/)?.[0] || bodyWithoutLang;
      if (/href="\/(?:villa-partners|corporate-retreats|private-wellness-retreats|programmes|our-team|contact)?\/?"/.test(bodyMain)) {
        throw Error('English internal link inside <main> on ' + path);
      }
      if (i === 0 && (!html.includes('Mitra kami') || !html.includes('https://www.personalfitness.id/') || !html.includes('https://mychef.id/'))) {
        throw Error('Missing Indonesian partners on ' + path);
      }
    }
    built.push(path);
  }
}

if (built.length !== 14) throw Error('Expected 14 pages, got ' + built.length);
if (!existsSync(join(folder, '404.html'))) throw Error('Missing dist/404.html');

console.log('Built & verified 14 Next.js static pages + 404.html for', base, live ? '(production)' : '(noindex preview)');
