import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import test from 'node:test'
import {validatePages} from '../validate-pages.mjs'

const files = JSON.parse(await readFile(new URL('../public-files.json', import.meta.url), 'utf8'))
const sitemap = await readFile(new URL('../web/sitemap.xml', import.meta.url), 'utf8')
const routes = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => new URL(m[1]).pathname)

test('public manifest covers all 14 canonical routes and validates SEO/schema/assets', async () => {
  assert.equal(routes.length, 14)
  assert.equal(files.filter(f => f.endsWith('index.html')).length, 14)
  const pages = new Map()
  for (const pathname of routes) {
    const rel = pathname === '/' ? 'index.html' : pathname.slice(1) + 'index.html'
    assert.ok(files.includes(rel), `manifest missing ${rel}`)
    pages.set(pathname, await readFile(new URL('../web/' + rel, import.meta.url), 'utf8'))
  }
  validatePages(pages, files)
})

test('serverless API handlers load cleanly', async () => {
  const contact = await import('../api/contact.js')
  const inbound = await import('../api/inbound.js')
  const villaEnquiry = await import('../api/villa-enquiry.js')
  assert.equal(typeof contact.default, 'function')
  assert.equal(typeof inbound.default, 'function')
  assert.equal(typeof villaEnquiry.default, 'function')
})
