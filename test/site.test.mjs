import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {readFile} from 'node:fs/promises'
import test from 'node:test'
import {validatePages} from '../validate-pages.mjs'

const files = JSON.parse(await readFile(new URL('../public-files.json', import.meta.url), 'utf8'))
const sitemap = await readFile(new URL('../web/sitemap.xml', import.meta.url), 'utf8')
const routes = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => new URL(m[1]).pathname)

const cssBytes = await readFile(new URL('../web/style.css', import.meta.url))
const jsBytes = await readFile(new URL('../web/assets/retreat.js', import.meta.url))
const vendorBytes = await readFile(new URL('../web/assets/motion-vendor.js', import.meta.url))
const cssHash = createHash('sha256').update(cssBytes).digest('hex').slice(0, 10)
const jsHash = createHash('sha256').update(jsBytes).digest('hex').slice(0, 10)
const vendorHash = createHash('sha256').update(vendorBytes).digest('hex').slice(0, 10)

test('public manifest covers all 14 canonical routes and validates SEO/schema/assets', async () => {
  assert.equal(routes.length, 14)
  assert.equal(files.filter(f => f.endsWith('index.html')).length, 14)
  for (const requiredAsset of [
    'assets/motion-vendor.js',
    'assets/rp-mono.woff2',
    'assets/atelier-seal.svg',
    'assets/bali-regions-map.svg',
    'assets/wita-sun-arc.svg',
  ]) {
    assert.ok(files.includes(requiredAsset), `public-files.json missing ${requiredAsset}`)
  }

  const pages = new Map()
  for (const pathname of routes) {
    const rel = pathname === '/' ? 'index.html' : pathname.slice(1) + 'index.html'
    assert.ok(files.includes(rel), `manifest missing ${rel}`)
    const html = await readFile(new URL('../web/' + rel, import.meta.url), 'utf8')
    pages.set(pathname, html)

    // Verify cache-busted asset hashes match actual file bytes
    assert.ok(html.includes(`/style.css?v=${cssHash}`), `${rel} missing fresh style.css hash`)
    assert.ok(html.includes(`/assets/retreat.js?v=${jsHash}`), `${rel} missing fresh retreat.js hash`)
    assert.ok(html.includes(`/assets/motion-vendor.js?v=${vendorHash}`), `${rel} missing fresh motion-vendor.js hash`)

    // Detail pages retain the deployed film stage throughout the homepage release.
    if (pathname !== '/' && pathname !== '/id/') {
      assert.match(html, /class="hero-stage"/)
      assert.match(html, /class="hero-webgl" data-hero-canvas=""/)
      assert.match(html, /data-unicorn-studio=""/)
      assert.match(html, /class="hero-proof"/)
    }
    assert.match(html, /class="wrap footer-bottom"/)
    assert.match(html, /class="button footer-email-btn" href="mailto:hello@retreatpartners\.id"/)
    assert.match(html, /class="back-top" href="#top"/)
    assert.match(html, /https:\/\/wa\.me\/6289674072020/)
    assert.ok(!html.includes('<span>⌄</span>'), `${rel} still contains raw caret glyph`)

    // Deployed plus icons use square ends; other UI icons use rounded strokes.
    const uiIcons = [...html.matchAll(/<svg[^>]*class="icon [^"]+"[^>]*>/g)].map(m => m[0])
    assert.ok(uiIcons.length >= 10, `${rel} expected >=10 UI icons`)
    for (const tag of uiIcons) {
      assert.ok(tag.includes('stroke-width="1.75"'), `${rel} non-unified stroke width in ${tag}`)
      if (!tag.includes('class="icon plus"')) {
        assert.ok(tag.includes('stroke-linecap="round"'), `${rel} missing round linecap in ${tag}`)
      }
    }

    const logos = [...html.matchAll(/<a class="brand" href="([^"]+)">/g)]
    assert.equal(logos.length, 2, `${rel} must have header and footer brand links`)
    const expectedHome = rel === 'id/index.html' ? '/id/' : '/'
    assert.ok(logos.every(([, href]) => href === expectedHome), `${rel} brand links must point to ${expectedHome}`)
  }

  for (const homeRel of ['index.html', 'id/index.html']) {
    const html = await readFile(new URL('../web/' + homeRel, import.meta.url), 'utf8')
    assert.match(html, /class="process-rail"/)
    assert.match(html, /class="sun-arc-card"/)
    assert.match(html, /id="operations"/)
  }

  validatePages(pages, files)
})

test('English and Indonesian homepages expose three responsive photos and accessible slide controls', async () => {
  for (const rel of ['index.html', 'id/index.html']) {
    const html = await readFile(new URL('../web/' + rel, import.meta.url), 'utf8')
    const section = html.match(/<section class="hero rp-showcase"[^>]*>([\s\S]*?)<\/section>/)?.[1]
    assert.ok(section, rel + ' must expose the homepage showcase')
    assert.equal([...section.matchAll(/<div data-slide=/g)].length, 3)
    assert.equal([...section.matchAll(/<button\b[^>]*\sdata-jump=/g)].length, 3)
    assert.match(section, /<button\b[^>]*\sdata-pause\s[^>]*aria-label="[^"]+"/)
    assert.doesNotMatch(section, /<video\b/)
    const actionGroups = [...section.matchAll(/<div class="showcase-actions">([\s\S]*?)<\/div>/g)]
    assert.equal(actionGroups.length, 3)
    for (const [, actions] of actionGroups) {
      assert.equal([...actions.matchAll(/<a\b[^>]*href="[^"]+"/g)].length, 2)
    }
    assert.match(section, /<ul class="showcase-trust" aria-label="[^"]+"/)
    assert.equal([...section.matchAll(/<template data-slide-photo>/g)].length, 2)
    const photos = [...section.matchAll(/<picture>([\s\S]*?)<\/picture>/g)].map(match => match[1])
    assert.equal(photos.length, 3)
    for (const photo of photos) {
      assert.match(photo, /<source[^>]*media="\(orientation: portrait\)"[^>]*srcset="\/assets\/[^"]+"/)
      assert.match(photo, /<img[^>]*alt="[^"]+"/)
      assert.match(photo, /<img[^>]*width="\d+"[^>]*height="\d+"/)
    }
    assert.equal(new Set(photos.map(photo => photo.match(/<img src="([^"]+)"/)?.[1])).size, 3)
    assert.equal(photos.filter(photo => photo.includes('fetchpriority="high"')).length, 1)
  }
})

test('DESIGN.md and CSS include design tokens, Lenis smooth scroll, film grain, WebGL hero, and reduced-motion safety', async () => {
  const designMd = await readFile(new URL('../DESIGN.md', import.meta.url), 'utf8')
  assert.match(designMd, /Warm Tropical Editorial Luxury/)
  assert.match(designMd, /--surface-paper/)
  assert.match(designMd, /Lenis/)

  const css = cssBytes.toString('utf8')
  assert.match(css, /@font-face\{\s*font-family:RPMono/)
  assert.match(css, /--surface-paper:#fcfaf5/)
  assert.match(css, /html\.lenis-smooth/)
  assert.match(css, /\.hero-webgl/)
  assert.match(css, /@view-transition\{navigation:auto\}/)
  assert.match(css, /header\.is-scrolled/)
  assert.match(css, /\.hero-proof/)
  assert.match(css, /\.footer-email-btn/)
  assert.match(css, /@media \(prefers-reduced-motion:reduce\)/)
})

test('the team page describes the four operational roles', async () => {
  const html = await readFile(new URL('../web/our-team/index.html', import.meta.url), 'utf8')
  const team = html.match(/<ul class="team-roles">([\s\S]*?)<\/ul>/)?.[1]
  assert.ok(team, 'the team page must include its list of roles')
  const entries = [...team.matchAll(/<li>([\s\S]*?)<\/li>/g)].map(match => match[1])
  for (const role of ['Coach', 'Menu coordinator', 'Chef', 'Project manager']) {
    const entry = entries.find(item => item.includes('<strong>' + role + '</strong>'))
    assert.ok(entry, 'missing role: ' + role)
    assert.match(entry, /<p>[^<]*\w[^<]*<\/p>/, role + ' should explain its responsibilities')
  }
})

test('crawler discovery signals (sitemap <lastmod>/hreflang/image, WebSub RSS feed, IndexNow key, robots.txt, WebSite schema) are valid', async () => {
  assert.match(sitemap, /xmlns:xhtml="http:\/\/www\.w3\.org\/1999\/xhtml"/)
  assert.match(sitemap, /xmlns:image="http:\/\/www\.google\.com\/schemas\/sitemap-image\/1\.1"/)
  assert.equal([...sitemap.matchAll(/<lastmod>2026-12-22<\/lastmod>/g)].length, 14)
  assert.equal([...sitemap.matchAll(/<image:loc>/g)].length, 14)

  const feed = await readFile(new URL('../web/feed.xml', import.meta.url), 'utf8')
  assert.match(feed, /href="https:\/\/pubsubhubbub\.appspot\.com\/" rel="hub"/)
  assert.equal([...feed.matchAll(/<item>/g)].length, 14)

  const robots = await readFile(new URL('../web/robots.txt', import.meta.url), 'utf8')
  assert.match(robots, /Allow: \//)
  assert.match(robots, /Disallow: \/api\//)
  assert.match(robots, /Sitemap: https:\/\/www\.retreatpartners\.id\/sitemap\.xml/)

  const indexNowKey = (await readFile(new URL('../web/a9d4e71b83c642f09e51d2a7c8b34f60.txt', import.meta.url), 'utf8')).trim()
  assert.equal(indexNowKey, 'a9d4e71b83c642f09e51d2a7c8b34f60')

  const homeHtml = await readFile(new URL('../web/index.html', import.meta.url), 'utf8')
  assert.match(homeHtml, /max-image-preview:large/)
  assert.match(homeHtml, /rel="sitemap" type="application\/xml"/)
  assert.match(homeHtml, /href="\/feed\.xml" rel="alternate"/)
  assert.match(homeHtml, /"@type":"WebSite"/)
  assert.match(homeHtml, /"dateModified":"2026-12-22"/)
})

test('client-side JS assets pass Node syntax check', async () => {
  const {execFileSync} = await import('node:child_process')
  execFileSync(process.execPath, ['--check', 'web/assets/retreat.js'])
  execFileSync(process.execPath, ['--check', 'web/assets/motion-vendor.js'])
  execFileSync(process.execPath, ['--check', 'web/assets/analytics.js'])
  execFileSync(process.execPath, ['--check', 'web/assets/showcase.js'])
})

test('serverless API handlers load cleanly', async () => {
  const contact = await import('../api/contact.js')
  const inbound = await import('../api/inbound.js')
  const villaEnquiry = await import('../api/villa-enquiry.js')
  assert.equal(typeof contact.default, 'function')
  assert.equal(typeof inbound.default, 'function')
  assert.equal(typeof villaEnquiry.default, 'function')
})
