/**
 * Runs the built site and the API on this computer, the way Vercel does with ../vercel.json:
 * files first, then /api functions, then the SPA rewrite, else 404.
 *
 *   DASHBOARD_PIN=... SESSION_SECRET=... node scripts/local-server.mjs [port]
 *
 * The hunt log goes to dashboard/.local/hunt-log.json. Set LOG_STORE=github to use the real private repository.
 * --no-api leaves the functions out, to test a purely static host.
 */
import { createReadStream, existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import { createServer } from 'node:http'
import { createRequire } from 'node:module'
import { dirname, extname, join, resolve, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = fileURLToPath(new URL('.', import.meta.url))
const root = resolve(here, '../..')
const dist = resolve(here, '../dist')
const config = JSON.parse(readFileSync(join(root, 'vercel.json'), 'utf8'))
const args = process.argv.slice(2)
const port = Number(args.find((a) => /^\d+$/.test(a)) ?? 4173)
const match = (source, path) => new RegExp(`^${source}$`).test(path)

const functions = {}
if (!args.includes('--no-api')) {
  const require = createRequire(import.meta.url)
  const { setStore, parseLog, serialise, storeError, EMPTY } = require(join(root, 'api/_lib/store.js'))
  if (process.env.LOG_STORE !== 'github') {
    const file = resolve(process.env.LOG_FILE ?? join(here, '../.local/hunt-log.json'))
    const revision = () => (existsSync(file) ? String(statSync(file).mtimeMs) : null)
    setStore({
      read: async () => ({ log: existsSync(file) ? parseLog(readFileSync(file, 'utf8')) : EMPTY, revision: revision() }),
      write: async (log, expected) => {
        if (revision() !== expected) throw storeError('Saved by someone else first.', { conflict: true })
        mkdirSync(dirname(file), { recursive: true })
        writeFileSync(file, serialise(log))
      },
    })
    console.log(`hunt log: ${file}`)
  } else console.log(`hunt log: GitHub, ${process.env.GITHUB_REPO}`)
  functions['/api/auth'] = require(join(root, 'api/auth.js'))
  functions['/api/hunt-log'] = require(join(root, 'api/hunt-log.js'))
}

const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json',
  '.md': 'text/markdown; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png',
  '.webmanifest': 'application/manifest+json',
}

function find(path) {
  const file = resolve(dist, '.' + path)
  if (file !== dist && !file.startsWith(dist + sep)) return null
  if (!existsSync(file)) return null
  if (!statSync(file).isDirectory()) return file
  const index = join(file, 'index.html')
  return existsSync(index) ? index : null
}

createServer(async (req, res) => {
  let path
  try {
    path = decodeURIComponent(new URL(req.url, 'http://x').pathname)
  } catch {
    return res.writeHead(400).end()
  }
  const headers = {}
  for (const rule of config.headers) if (match(rule.source, path)) for (const h of rule.headers) headers[h.key] = h.value

  let file = find(path)
  if (!file && functions[path]) return functions[path](req, res)
  if (!file) {
    const rule = config.rewrites.find((r) => match(r.source, path))
    if (rule) file = find(rule.destination)
  }
  if (!file) return res.writeHead(404, { 'content-type': 'text/plain' }).end('Not found')
  res.writeHead(200, { 'content-type': TYPES[extname(file)] ?? 'application/octet-stream', ...headers })
  createReadStream(file).pipe(res)
}).listen(port, '127.0.0.1', () => console.log(`http://localhost:${port}`))
