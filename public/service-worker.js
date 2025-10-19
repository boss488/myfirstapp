self.addEventListener('install', event => {
  event.waitUntil(
    caches.open('food-tracker-v1').then(cache => cache.addAll(['/','/index.html','/manifest.json']))
  )
})

self.addEventListener('fetch', event => {
  event.respondWith(caches.match(event.request).then(resp => resp || fetch(event.request)))
})