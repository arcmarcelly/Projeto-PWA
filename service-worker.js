const CACHE_NAME = 'grao-digital';

const STATIC_ASSETS = [
  '/',
  '/index.html',
  '/style.css',
  '/script_.js',
  '/manifest.json',
  '/assets/icon/icon-192.png',
  '/assets/icon/icon-512.png'
];


self.addEventListener('install', (event) => {
event.waitUntil(
caches.open(CACHE_NAME).then((cache) => cache.addAll(STATIC_ASSETS))
  );
self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    )
  );
self.clients.claim();
});


self.addEventListener('fetch', (event) => {
const { request } = event;
const url = new URL(request.url);

//API
if (url.origin.includes('viacep.com.br')) {
    event.respondWith(
      fetch(request)
        .then((response) => {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, clone));
          return response;
        })
.catch(() => caches.match(request))
);
return;
}

//geolocalização
if (url.origin.includes('nominatim.openstreetmap.org')) {
    event.respondWith(
      fetch(request)
        .then((response) => {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, clone));
          return response;
        })
        .catch(() => caches.match(request))
    );
return;
}

event.respondWith(
    caches.match(request).then((cached) => {
      return cached || fetch(request);
    })
  );
});

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("/service-worker.js")
    .then(() => console.log("SW registrado"))
    .catch(err => console.log("Erro SW:", err));
}