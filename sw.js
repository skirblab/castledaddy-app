// CastleDaddy offline worker (WEB-2). Made by src/ui/webAppPlugin.ts; do not edit.
const CACHE = "castledaddy-0.9.2-0d5f9dd4f7d0"
const FILES = ["./","./apple-touch-icon.png","./assets/index-BaXPIRel.js","./assets/index-C8kPWKFz.css","./assets/patrick-hand-latin-400-normal-B7HHA2Vw.woff2","./assets/patrick-hand-latin-400-normal-Df9_VoRQ.woff","./icon-192.png","./icon-512.png","./icon-maskable-512.png","./index.html","./manifest.webmanifest","./register-sw.js"]

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))))
})

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('castledaddy-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  )
})

self.addEventListener('message', (e) => {
  if (e.data === 'skip-waiting') self.skipWaiting()
})

self.addEventListener('fetch', (e) => {
  const req = e.request
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return
  e.respondWith(
    caches.open(CACHE).then(async (c) => {
      const hit = await c.match(req, { ignoreSearch: true })
      if (hit) return hit
      if (req.mode === 'navigate') {
        const page = await c.match('./')
        if (page) return page
      }
      const res = await fetch(req)
      if (res.ok && res.type === 'basic') c.put(req, res.clone()) // refill a copy the phone threw away
      return res
    }),
  )
})
