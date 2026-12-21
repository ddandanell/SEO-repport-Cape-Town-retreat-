import {createServer} from 'node:http'
import {readFile, stat} from 'node:fs/promises'
import {extname, join, resolve} from 'node:path'

const root = resolve('dist')
const port = Number(process.env.PORT) || 3000
const types = {
  '.avif': 'image/avif',
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.txt': 'text/plain; charset=utf-8',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.xml': 'application/xml; charset=utf-8',
}

createServer(async (req, res) => {
  try {
    const url = new URL(req.url || '/', `http://localhost:${port}`)
    const rel = decodeURIComponent(url.pathname).replace(/^\/+/, '')
    let target = resolve(root, rel)
    if (!target.startsWith(root)) {
      res.writeHead(403).end('Forbidden')
      return
    }
    const info = await stat(target).catch(() => null)
    if (info?.isDirectory()) target = join(target, 'index.html')
    const data = await readFile(target)
    res.writeHead(200, {'Content-Type': types[extname(target)] || 'application/octet-stream'})
    res.end(data)
  } catch {
    res.writeHead(404, {'Content-Type': 'text/plain; charset=utf-8'})
    res.end('Not Found')
  }
}).listen(port, () => {
  console.log(`Serving dist/ at http://localhost:${port}`)
})
