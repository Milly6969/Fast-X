// FAST X offline cache. Increase cache version when deploying changes.
const CACHE = 'fast-x-v4';
const ASSETS = ['./', './index.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './icons/icon-maskable-512.png', './icons/apple-touch-icon.png'];
self.addEventListener('install', event => {event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS)).then(()=>self.skipWaiting()));});
self.addEventListener('activate', event => {event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith('fast-x-') && key !== CACHE).map(key => caches.delete(key)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch', event => {if(event.request.method !== 'GET')return;event.respondWith(fetch(event.request).then(response => {if(response.ok && new URL(event.request.url).origin === self.location.origin){const clone=response.clone();caches.open(CACHE).then(cache=>cache.put(event.request,clone));}return response;}).catch(()=>caches.match(event.request).then(cached=>cached || (event.request.mode === 'navigate'?caches.match('./index.html'):Response.error()))));});
