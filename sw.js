const CACHE_NAME = 'constellation-v2';
const FILES_TO_CACHE = [
  './',
  './index.html',
  './manifest.json',
  './vendor/vue.global.prod.js',
  './icons/icon-192.png',
  './icons/icon-512.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(FILES_TO_CACHE))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  const sameOrigin = new URL(req.url).origin === self.location.origin;

  // Only cache same-origin GET requests (the app shell). Everything else —
  // including POST calls to api.anthropic.com — passes straight through.
  if (req.method !== 'GET' || !sameOrigin) {
    event.respondWith(fetch(req));
    return;
  }

  event.respondWith(
    caches.match(req).then((cached) => {
      return (
        cached ||
        fetch(req)
          .then((response) => {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
            return response;
          })
          .catch(() => cached)
      );
    })
  );
});
