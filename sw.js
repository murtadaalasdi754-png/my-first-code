var CACHE_NAME = 'clinic-v1';
var urlsToCache = ['./', './index.html', './ortho.html', './manifest.json'];

self.addEventListener('install', function(e) {
  e.waitUntil(caches.open(CACHE_NAME).then(function(cache) {
    return cache.addAll(urlsToCache);
  }));
});

self.addEventListener('fetch', function(e) {
  e.respondWith(caches.match(e.request).then(function(res) {
    return res || fetch(e.request);
  }));
});
