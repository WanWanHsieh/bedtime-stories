// Offline cache: always try the network first so a new version shows up on the next open,
// and fall back to the cached copy when offline.
const CACHE = 'bedtime-stories-v8';
const ASSETS = [
  './',
  'index.html',
  'styles.css',
  'art.js',
  'stories.js',
  'dict.js',
  'stories-a.js', 'stories-b.js', 'stories-c.js', 'stories-d.js',
  'dict-a.js', 'dict-b.js', 'dict-c.js', 'dict-d.js',
  'zhuyin.js', 'say.js',
  'app.js',
  'manifest.webmanifest',
  'icons/icon.svg',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/icon-180.png',
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.open(CACHE).then((cache) =>
      fetch(e.request, { cache: 'no-cache' })
        .then((res) => { if (res.ok) cache.put(e.request, res.clone()); return res; })
        .catch(async () => (await cache.match(e.request)) || Response.error())
    )
  );
});
