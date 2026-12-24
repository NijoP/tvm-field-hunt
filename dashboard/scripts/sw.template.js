/* Generated from scripts/sw.template.js by vite.config.js. */
const VERSION = __VERSION__
const SHELL = __SHELL__
const CONTENT = __CONTENT__
const SHELL_CACHE = 'tvm-shell-' + VERSION
const DATA_CACHE = 'tvm-data-v1'
const SLOW_MS = 4000

const isHtml = (r) => (r.headers.get('content-type') || '').includes('text/html')

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const shell = await caches.open(SHELL_CACHE)
      await shell.addAll(SHELL.map((u) => new Request(u, { cache: 'reload' })))
      const data = await caches.open(DATA_CACHE)
      // One missing deck must not stop the app itself from being saved.
      await Promise.allSettled(CONTENT.map((u) => data.add(new Request(u, { cache: 'reload' }))))
      await self.skipWaiting()
    })(),
  )
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      for (const name of await caches.keys()) {
        if (name.startsWith('tvm-') && name !== SHELL_CACHE && name !== DATA_CACHE) await caches.delete(name)
      }
      await self.clients.claim()
    })(),
  )
})

/** Network first. If the network fails, or is slow and a saved copy exists, use the saved copy. */
function networkFirst(event, cacheName, key, canStore) {
  const network = (async () => {
    const response = await fetch(event.request)
    if (response.ok && !response.redirected && canStore(response)) {
      const copy = response.clone()
      const cache = await caches.open(cacheName)
      await cache.put(key, copy).catch(() => {})
    }
    return response
  })()
  event.waitUntil(network.catch(() => {}))
  return (async () => {
    const cached = await (await caches.open(cacheName)).match(key)
    if (!cached) return network
    const slow = new Promise((resolve) => setTimeout(() => resolve(cached), SLOW_MS))
    return Promise.race([
      network.then((r) => (r.status >= 500 ? cached : r)).catch(() => cached),
      slow,
    ])
  })()
}

self.addEventListener('fetch', (event) => {
  const { request } = event
  const url = new URL(request.url)
  if (request.method !== 'GET' || url.origin !== self.location.origin || url.pathname.startsWith('/api/')) return

  if (url.pathname.startsWith('/data/')) {
    event.respondWith(networkFirst(event, DATA_CACHE, url.pathname, (r) => !isHtml(r)))
  } else if (url.pathname.startsWith('/decks/') || url.pathname.startsWith('/brochure/')) {
    // "/decks/x/" and "/decks/x/index.html?prep=1" are the same file.
    const key = url.pathname.endsWith('/') ? url.pathname + 'index.html' : url.pathname
    event.respondWith(networkFirst(event, DATA_CACHE, key, () => true))
  } else if (request.mode === 'navigate') {
    event.respondWith(networkFirst(event, SHELL_CACHE, '/index.html', () => false))
  } else {
    event.respondWith(caches.match(url.pathname).then((hit) => hit || fetch(request)))
  }
})
