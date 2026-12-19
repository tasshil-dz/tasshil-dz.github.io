// v3: always fetch a fresh copy of the app page
self.addEventListener('install', function (e) { self.skipWaiting(); });
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (k) { return Promise.all(k.map(function (n) { return caches.delete(n); })); }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  var req = e.request;
  var fresh = req.mode === 'navigate' ? new Request(req.url, { cache: 'no-store', credentials: 'same-origin' }) : req;
  e.respondWith(fetch(fresh).catch(function () {
    return new Response('<p dir="rtl" style="font:18px sans-serif;padding:24px">ما كاينش انترنت — عاود جرّب.</p>', { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
  }));
});
