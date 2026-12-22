/* قسمنا - service worker */
var CACHE = "qesmna-v1";

self.addEventListener("install", function (e) {
  self.skipWaiting();
  e.waitUntil(
    caches.open(CACHE).then(function (c) {
      return c.addAll(["./qesmna.html"]).catch(function () {});
    })
  );
});

self.addEventListener("activate", function (e) {
  e.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", function (e) {
  if (e.request.method !== "GET") return;
  e.respondWith(
    fetch(e.request).then(function (r) {
      var copy = r.clone();
      caches.open(CACHE).then(function (c) { c.put(e.request, copy).catch(function () {}); }).catch(function () {});
      return r;
    }).catch(function () {
      return caches.match(e.request).then(function (r) {
        return r || caches.match("./") || caches.match("./index.html");
      });
    })
  );
});
