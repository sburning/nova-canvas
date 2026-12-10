// Nova Canvas service worker: keeps the app itself on the device so it opens instantly and offline.
// Only the app's own files are cached. Calls to the AI providers always go to the network.
const CACHE = 'nova-canvas-v1';
const SHELL = ['nova-canvas.html', 'index.html', 'manifest.webmanifest', 'icon.svg', 'icon-192.png', 'icon-512.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((names) => Promise.all(names.filter((n) => n !== CACHE).map((n) => caches.delete(n))))
    .then(() => self.clients.claim()));
});

// The app's files: answer from the cache at once, and fetch a fresh copy for next time.
self.addEventListener('fetch', (e) => {
  const req = e.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin) return;
  e.respondWith(caches.open(CACHE).then(async (cache) => {
    const key = url.pathname.endsWith('/') ? new Request(url.origin + url.pathname + 'index.html') : new Request(url.origin + url.pathname);
    const cached = await cache.match(key);
    const fresh = fetch(req).then((res) => {
      if (res.ok && res.type === 'basic') cache.put(key, res.clone());
      return res;
    }).catch(() => null);
    if (cached) { e.waitUntil(fresh); return cached; }
    return (await fresh) || new Response('Offline, and this file is not saved yet.', { status: 503, headers: { 'content-type': 'text/plain' } });
  }));
});
