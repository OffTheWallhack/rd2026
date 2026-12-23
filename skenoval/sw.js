/* si/skenoval — funguje aj bez internetu. Stránka ide najprv zo siete, čítanie textu (ocr/) z pamäte. */
var C = 'skenoval-v1', FILES = ['./', './style.css', './app.js', './pdf.js', './scan-worker.js', './manifest.webmanifest', './ikony/icon-192.png', '../assets/skin.css', '../assets/fonts/big-shoulders.woff2', '../assets/fonts/barlow-400.woff2', '../assets/fonts/barlow-600.woff2', '../assets/fonts/barlow-700.woff2', '../img/brand/wall.webp', '../img/brand/duriica-D.svg', '../img/brand/3d/dokument_a.webp'];
self.addEventListener('install', function (e) { e.waitUntil(caches.open(C).then(function (c) { return c.addAll(FILES); }).then(function () { return self.skipWaiting(); })); });
// mažeme len vlastné staré verzie, cache ostatných appiek na durica.si sa nedotýkame
self.addEventListener('activate', function (e) { e.waitUntil(caches.keys().then(function (k) { return Promise.all(k.filter(function (n) { return n.indexOf('skenoval-') === 0 && n !== C; }).map(function (n) { return caches.delete(n); })); }).then(function () { return self.clients.claim(); })); });
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return; var u = new URL(e.request.url); if (u.origin !== location.origin) return;
  var save = function (r) { if (r.ok) { var c = r.clone(); caches.open(C).then(function (k) { k.put(e.request, c); }); } return r; };
  if (u.pathname.indexOf('/ocr/') > 0) { e.respondWith(caches.match(e.request).then(function (r) { return r || fetch(e.request).then(save); })); return; }
  e.respondWith(fetch(e.request).then(save).catch(function () { return caches.match(e.request, { ignoreSearch: true }); }));
});
