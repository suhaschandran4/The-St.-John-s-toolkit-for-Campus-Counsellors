/* Offline copy for Campus Care Connect. Pages come from the network first, so updated numbers and protocols arrive
   whenever you're online; the saved copy is used only offline. Only this toolkit's own caches (ccc-...) are ever removed. */
var V = 'ccc-cd410a8859';
var FILES = [
 "./",
 "index.html",
 "manifest.webmanifest",
 "img/cover.jpg",
 "img/icon192.png",
 "img/icon512.png",
 "img/part5.jpg",
 "fonts/loraitalic.woff2",
 "fonts/montserrat.woff2",
 "fonts/sourcesans.woff2",
 "fonts/sourcesansitalic.woff2"
];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(V).then(function (c) { return Promise.all(FILES.map(function (f) { return c.add(f).catch(function () {}); })); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k.indexOf('ccc-') === 0 && k !== V; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  var r = e.request;
  if (r.method !== 'GET' || r.headers.has('range')) return;
  var u = new URL(r.url);
  if (u.origin !== self.location.origin) return;
  if (r.mode === 'navigate' || /\/(index\.html)?$/.test(u.pathname)) {
    e.respondWith(fetch(r).then(function (res) {
      if (res.status === 200) { var cp = res.clone(); caches.open(V).then(function (c) { c.put('./', cp); }); }
      return res;
    }).catch(function () { return caches.match('./').then(function (hit) { return hit || caches.match(r, { ignoreSearch: true }); }); }));
    return;
  }
  e.respondWith(caches.match(r, { ignoreSearch: true }).then(function (hit) {
    return hit || fetch(r).then(function (res) {
      if (res.status === 200 && !/sw\.js$/.test(u.pathname)) { var cp = res.clone(); caches.open(V).then(function (c) { c.put(r, cp); }); }
      return res;
    });
  }));
});
