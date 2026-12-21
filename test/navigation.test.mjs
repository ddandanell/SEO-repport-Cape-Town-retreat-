import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import test from 'node:test'
import vm from 'node:vm'

const files = JSON.parse(await readFile(new URL('../public-files.json', import.meta.url)))
const pages = files.filter(file => file.endsWith('index.html'))

for (const page of pages) {
  test(`${page}: navigation reset is loaded and both logos link home`, async () => {
    const html = await readFile(new URL('../web/'+page, import.meta.url), 'utf8')
    assert.match(html, /<script defer src="\/assets\/navigation\.js\?v=1"><\/script>/)
    const logos = [...html.matchAll(/<a class="brand" href="([^"]+)">/g)]
    assert.equal(logos.length, 2)
    assert.ok(logos.every(([,href]) => href === (page === 'id/index.html' ? '/id/' : '/')))
  })
}

async function browser(hash = '') {
  const listeners = new Map()
  const calls = []
  const history = {scrollRestoration:'auto'}
  const location = {hash}
  const window = {
    addEventListener: (event, handler) => listeners.set(event, handler),
    scrollTo: options => calls.push(options),
  }
  const source = await readFile(new URL('../web/assets/navigation.js', import.meta.url), 'utf8')
  vm.runInNewContext(source, {window, history, location})
  return {listeners, calls, history, location}
}

test('new pages start at the top instantly instead of restoring the old offset', async () => {
  const b = await browser()
  assert.equal(b.history.scrollRestoration, 'manual')
  assert.equal(b.calls.length, 1)
  assert.equal(b.calls[0].top, 0)
  assert.equal(b.calls[0].left, 0)
  assert.equal(b.calls[0].behavior, 'instant')
  b.listeners.get('pageshow')({persisted:false})
  assert.equal(b.calls.length, 2)
})

test('back/forward cache restores also start at the top', async () => {
  const b = await browser()
  b.listeners.get('pageshow')({persisted:true})
  assert.equal(b.calls.at(-1).top, 0)
  assert.equal(b.calls.length, 2)
})

test('intentional section links still reach their destination', async () => {
  const b = await browser('#contact')
  b.listeners.get('pageshow')({persisted:false})
  assert.equal(b.calls.length, 0)
})

test('the current hash is checked when a page is restored', async () => {
  const b = await browser()
  b.location.hash = '#contact'
  b.listeners.get('pageshow')({persisted:true})
  assert.equal(b.calls.length, 1)
})
