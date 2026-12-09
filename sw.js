const cacheName = 'photo-drawer-2026-v3';
const shell = ['./','./index.html','./sky.webp','./title.png','./paper.png','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',event => {
  event.waitUntil(caches.open(cacheName).then(cache => cache.addAll(shell)));
});
self.addEventListener('activate',event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys
    .filter(key => key.startsWith('photo-drawer-2026-') && key !== cacheName)
    .map(key => caches.delete(key)))));
});
self.addEventListener('fetch',event => {
  if (event.request.method !== 'GET' || new URL(event.request.url).origin !== self.location.origin) return;
  event.respondWith(caches.open(cacheName).then(async cache => {
    const cached = await cache.match(event.request);
    if (cached) return cached;
    if (event.request.mode === 'navigate') {
      try { return await fetch(event.request); }
      catch { return (await cache.match('./index.html')) || Response.error(); }
    }
    return fetch(event.request);
  }));
});
