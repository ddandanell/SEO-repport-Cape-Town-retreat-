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
const cssHash = createHash('sha256').update(cssBytes).digest('hex').slice(0, 10)
const jsHash = createHash('sha256').update(jsBytes).digest('hex').slice(0, 10)

test('public manifest covers all 14 canonical routes and validates SEO/schema/assets', async () => {
  assert.equal(routes.length, 14)
  assert.equal(files.filter(f => f.endsWith('index.html')).length, 14)
  const pages = new Map()
  for (const pathname of routes) {
    const rel = pathname === '/' ? 'index.html' : pathname.slice(1) + 'index.html'
    assert.ok(files.includes(rel), `manifest missing ${rel}`)
    const html = await readFile(new URL('../web/' + rel, import.meta.url), 'utf8')
    pages.set(pathname, html)

    // Verify cache-busted asset hashes match actual file bytes
    assert.ok(html.includes(`/style.css?v=${cssHash}`), `${rel} missing fresh style.css hash`)
    assert.ok(html.includes(`/assets/retreat.js?v=${jsHash}`), `${rel} missing fresh retreat.js hash`)

    // Verify in-hero proof ribbon, header/footer home brand links, and upgraded editorial footer
    assert.match(html, /class="hero-proof"/)
    assert.match(html, /class="wrap footer-bottom"/)
    assert.match(html, /class="back-top" href="#top"/)
    const logos = [...html.matchAll(/<a class="brand" href="([^"]+)">/g)]
    assert.equal(logos.length, 2, `${rel} must have header and footer brand links`)
    const expectedHome = rel === 'id/index.html' ? '/id/' : '/'
    assert.ok(logos.every(([, href]) => href === expectedHome), `${rel} brand links must point to ${expectedHome}`)
  }
  validatePages(pages, files)
})

test('CSS includes cross-document view transitions, fixed glass header, full-screen hero, and reduced-motion safety', () => {
  const css = cssBytes.toString('utf8')
  assert.match(css, /@view-transition\{navigation:auto\}/)
  assert.match(css, /header\.is-scrolled/)
  assert.match(css, /\.hero-proof/)
  assert.match(css, /\.footer-bottom/)
  assert.match(css, /@media \(prefers-reduced-motion:reduce\)/)
})

test('Dedicated Retreat Team section and all 4 roles appear on Home, ID Home, Our Team, and Contact', async () => {
  for (const rel of ['index.html', 'our-team/index.html', 'contact/index.html']) {
    const html = await readFile(new URL('../web/' + rel, import.meta.url), 'utf8')
    assert.match(html, /Your Dedicated Retreat Team/)
    assert.match(html, /Head of Personal Fitness/)
    assert.match(html, /Nutrition Manager/)
    assert.match(html, /Head Chef &amp; Culinary Manager \(myCHEF\)/)
    assert.match(html, /Retreat &amp; Event Managers/)
  }
  const idHtml = await readFile(new URL('../web/id/index.html', import.meta.url), 'utf8')
  assert.match(idHtml, /Tim Retreat Khusus Anda/)
  assert.match(idHtml, /Head of Personal Fitness/)
  assert.match(idHtml, /Nutrition Manager/)
  assert.match(idHtml, /Head Chef &amp; Culinary Manager \(myCHEF\)/)
  assert.match(idHtml, /Retreat &amp; Event Managers/)
})

test('serverless API handlers load cleanly', async () => {
  const contact = await import('../api/contact.js')
  const inbound = await import('../api/inbound.js')
  const villaEnquiry = await import('../api/villa-enquiry.js')
  assert.equal(typeof contact.default, 'function')
  assert.equal(typeof inbound.default, 'function')
  assert.equal(typeof villaEnquiry.default, 'function')
})
