// Guarda solo la "cáscara" de la app (esta página, el manifiesto y los íconos) para que abra rápido
// y muestre el aviso de "Sin conexión". Los datos de asistencia NUNCA se guardan aquí: viven en Google.
var VERSION = 'sgv-app-v1';
var CASCARA = ['./', 'index.html', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png',
  'icons/icon-maskable-512.png', 'icons/apple-touch-icon.png', 'icons/favicon-32.png'];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(VERSION).then(function (c) { return c.addAll(CASCARA); }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== VERSION; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;  // Google no pasa por aquí
  if (req.mode === 'navigate') {
    // Página: primero internet (para recibir cambios); sin conexión, la copia guardada
    e.respondWith(fetch(req).then(function (r) {
      var copia = r.clone(); caches.open(VERSION).then(function (c) { c.put('index.html', copia); }); return r;
    }).catch(function () { return caches.match('index.html'); }));
    return;
  }
  e.respondWith(caches.match(req).then(function (r) { return r || fetch(req); }));
});
