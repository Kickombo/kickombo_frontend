/* Kickombo's service worker (frontend plan 0003, A2 and A5).
 * Keeps the app's own files so it starts fast, and shows /offline when a page can't load.
 * Never stores API data (kicks, feeds, profiles): those stay live and off the device. */

const VERSION = new URL(self.location.href).searchParams.get('v') || 'dev'
const CACHE = `kickombo-${VERSION}`
const OFFLINE = '/offline'
const PRECACHE = [OFFLINE, '/icons/icon-192.png', '/icons/icon-512.png']

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(PRECACHE)))
})

self.addEventListener('activate', (event) => {
  // Old releases' files go once this one takes over
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((key) => key.startsWith('kickombo-') && key !== CACHE).map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  )
})

// The page asks the waiting release to take over (the "New version ready" notice)
self.addEventListener('message', (event) => {
  if (event.data === 'activate') self.skipWaiting()
})

self.addEventListener('fetch', (event) => {
  const request = event.request
  const url = new URL(request.url)
  // Only this site's own GET requests; the API lives elsewhere and is never touched
  if (request.method !== 'GET' || url.origin !== self.location.origin || url.pathname.startsWith('/api/')) return

  // Pages: always from the network; with no connection, the offline page
  if (request.mode === 'navigate') {
    event.respondWith(fetch(request).catch(() => caches.match(OFFLINE)))
    return
  }

  // Built files carry a content hash in their name, so a stored copy is always right
  if (url.pathname.startsWith('/_next/static/') || url.pathname.startsWith('/icons/')) {
    event.respondWith(
      caches.match(request).then((hit) => hit || fetch(request).then((response) => {
        // Copy before handing it back: a response body can only be read once
        if (response.ok) {
          const copy = response.clone()
          caches.open(CACHE).then((cache) => cache.put(request, copy))
        }
        return response
      }))
    )
  }
})
