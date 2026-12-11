/* Offline copy for Campus Care Connect. The handbook PDF is cached the first time it is opened. */
var V = 'ccc-08688b3ea9';
var FILES = [
 "./",
 "index.html",
 "manifest.webmanifest",
 "img/cover.jpg",
 "img/icon192.png",
 "img/icon512.png",
 "img/logo.png",
 "img/part5.jpg",
 "fonts/loraitalic.woff2",
 "fonts/montserrat.woff2",
 "fonts/sourcesans.woff2",
 "fonts/sourcesansitalic.woff2"
];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(V).then(function (c) { return c.addAll(FILES); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== V; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  var r = e.request;
  if (r.method !== 'GET' || r.headers.has('range')) return;
  if (new URL(r.url).origin !== self.location.origin) return;
  e.respondWith(caches.match(r, { ignoreSearch: true }).then(function (hit) {
    return hit || fetch(r).then(function (res) {
      if (res.status === 200) { var cp = res.clone(); caches.open(V).then(function (c) { c.put(r, cp); }); }
      return res;
    }).catch(function () { return r.mode === 'navigate' ? caches.match('./') : undefined; });
  }));
});
