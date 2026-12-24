// Offline support. vite.config.ts fills in the three values below and writes the result to dist/sw.js.
// A new version downloads in the background and takes over once every open Ahoj window is closed,
// so a running app never loses the files it was started with.
const CACHE = __CACHE__
const FILES = __FILES__
const PAGE = __PAGE__

const page = () => new Response(PAGE, { headers: { 'Content-Type': 'text/html; charset=utf-8' } })

self.addEventListener('install', (event) => {
  // 'reload' skips the browser's own cache, which may hold an older file under the same name.
  const requests = FILES.map((file) => new Request(file, { cache: 'reload' }))
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(requests)))
})

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const old = (await caches.keys()).filter((key) => key.startsWith('ahoj-') && key !== CACHE)
    await Promise.all(old.map((key) => caches.delete(key)))
    await self.clients.claim()
  })())
})

/** The newest page when the network answers in time, otherwise the saved one. */
async function open(request) {
  // 'no-cache' always asks the server: an old page kept by the browser would want files that are gone.
  const network = fetch(request.url, { cache: 'no-cache' }).then((response) => (response.ok ? response : page()))
  const slow = new Promise((resolve) => setTimeout(() => resolve(page()), 3000))
  return Promise.race([network, slow]).catch(page)
}

async function file(request) {
  const cache = await caches.open(CACHE)
  // Vite's own server sends 'Vary: Origin', which would keep the page's script and styles from matching.
  return (await cache.match(request, { ignoreVary: true })) ?? fetch(request)
}

self.addEventListener('fetch', (event) => {
  const { request } = event
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return
  event.respondWith(request.mode === 'navigate' ? open(request) : file(request))
})
