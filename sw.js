/* Offline copy for Campus Care Connect. Pages come from the network first, so updated numbers and protocols arrive
   whenever you're online; the saved copy is used only offline. Caches are named after this copy's web address, so two
   copies on one site never touch each other, and only this copy's own older caches are removed. The film and the
   cards are never cached: they always come straight from the network. */
var NS = 'ccc-' + new URL(self.registration.scope).pathname + '-';
var V = NS + 'b2e3b067f4';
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
var PDFS = ["Campus%20Care%20Connect%20Handbook.pdf", "Campus%20Care%20Connect%20Working%20Forms.pdf"];
function put(e, req, res) { e.waitUntil(caches.open(V).then(function (c) { return c.put(req, res); }).catch(function () {})); }
function hit(req) { return caches.open(V).then(function (c) { return c.match(req, { ignoreSearch: true }); }); }
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(V).then(function (c) { return Promise.all(FILES.map(function (f) { return c.add(f).catch(function () {}); })); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return (k.indexOf(NS) === 0 && k !== V) || /^ccc-[0-9a-f]{10}$/.test(k); }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('message', function (e) {
  var port = e.ports && e.ports[0];
  if (!e.data || e.data.type !== 'save-pdfs') return;
  e.waitUntil(caches.open(V).then(function (c) { return c.addAll(PDFS); }).then(function () { if (port) port.postMessage({ ok: true }); }, function () { if (port) port.postMessage({ ok: false }); }));
});
self.addEventListener('fetch', function (e) {
  var r = e.request;
  if (r.method !== 'GET' || r.headers.has('range')) return;
  var u = new URL(r.url);
  if (u.origin !== self.location.origin) return;
  if (/\/(film|cards)\//.test(u.pathname)) return;
  var shell = /\/(index\.html)?$/.test(u.pathname);
  if (shell || r.mode === 'navigate') {
    e.respondWith(fetch(r).then(function (res) {
      if (res.status === 200 && shell) put(e, './', res.clone());
      return res;
    }).catch(function () { return shell ? hit('./').then(function (h) { return h || hit(r); }) : hit(r).then(function (h) { return h || Response.error(); }); }));
    return;
  }
  e.respondWith(hit(r).then(function (h) {
    return h || fetch(r).then(function (res) {
      if (res.status === 200 && !/sw\.js$/.test(u.pathname)) put(e, r, res.clone());
      return res;
    });
  }));
});
