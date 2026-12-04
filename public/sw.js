/*
 * The fork's service worker (registered by `src/offlineCache.ts` on GitHub Pages).
 * A classroom's devices all reach GitHub Pages from one school address, and a
 * room loading at once trips its rate limit (HTTP 429), so:
 * - every file but the page itself is kept in Cache Storage after its first
 *   load (a device downloads each sprite once, ever);
 * - a request refused with 429 or 5xx, or lost on the way, is tried again
 *   after a growing, jittered wait instead of failing the image.
 * The page (navigations) goes to the network first, so updates still land.
 */
const CACHE = 'ps-files-v1'
const WAITS = [1500, 4000, 8000, 15000, 25000]

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

/** A GET with retries: what comes back is a good response, or the last answer after the retries. */
const patientFetch = async (request) => {
  let last = null
  for (let i = 0; i <= WAITS.length; i++) {
    try {
      const response = await fetch(request)
      if (response.status !== 429 && response.status < 500) return response
      last = response
    } catch (error) {
      last = error
    }
    if (i < WAITS.length) await sleep(WAITS[i] * (0.6 + Math.random() * 0.8))
  }
  if (last instanceof Response) return last
  throw last
}

self.addEventListener('install', () => self.skipWaiting())

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const names = await caches.keys()
      await Promise.all(names.filter((name) => name.startsWith('ps-files-') && name !== CACHE).map((name) => caches.delete(name)))
      await self.clients.claim()
    })(),
  )
})

self.addEventListener('fetch', (event) => {
  const request = event.request
  if (request.method !== 'GET') return
  const url = new URL(request.url)
  if (url.origin !== self.location.origin || !url.href.startsWith(self.registration.scope)) return
  if (request.headers.has('range')) return

  if (request.mode === 'navigate') {
    event.respondWith(
      (async () => {
        try {
          const response = await patientFetch(request)
          if (response.ok) (await caches.open(CACHE)).put(request, response.clone())
          return response
        } catch (error) {
          const kept = await caches.match(request)
          if (kept) return kept
          throw error
        }
      })(),
    )
    return
  }

  // Checks that must see the network (a build stamp fetched with no-store) skip the cache.
  if (request.cache === 'no-store' || request.cache === 'reload') {
    event.respondWith(patientFetch(request))
    return
  }

  event.respondWith(
    (async () => {
      const cache = await caches.open(CACHE)
      const kept = await cache.match(request, { ignoreVary: true })
      if (kept) return kept
      const response = await patientFetch(request)
      if (response.ok && response.status === 200) cache.put(request, response.clone()).catch(() => {})
      return response
    })(),
  )
})
