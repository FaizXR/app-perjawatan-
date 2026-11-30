var NAMA_CACHE = 'akps-ksab-pembalut-v1';
var FAIL_ASAS = ['./', './index.html', './config.js', './manifest.webmanifest', './ikon/icon-192.png', './ikon/icon-512.png', './ikon/apple-touch-icon.png'];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(NAMA_CACHE).then(function (c) { return c.addAll(FAIL_ASAS); }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (nama) {
    return Promise.all(nama.filter(function (n) { return n !== NAMA_CACHE; }).map(function (n) { return caches.delete(n); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener('fetch', function (e) {
  var r = e.request;
  if (r.method !== 'GET') return;
  var url = new URL(r.url);
  if (url.origin !== self.location.origin) return;
  e.respondWith(
    fetch(r).then(function (res) {
      if (res && res.ok) { var salin = res.clone(); caches.open(NAMA_CACHE).then(function (c) { c.put(r, salin); }); }
      return res;
    }).catch(function () {
      return caches.match(r).then(function (hit) { return hit || caches.match('./index.html'); });
    })
  );
});
