// Offline cache: always try the network first so a new version shows up on the next open,
// and fall back to the cached copy when offline.
const CACHE = 'bedtime-stories-v91';
const ASSETS = [
  './',
  'index.html',
  'styles.css',
  'art.js', 'art-people.js',
  'stories.js',
  'dict.js',
  'stories-a.js', 'stories-b.js', 'stories-c.js', 'stories-d.js',
  'stories-e.js', 'stories-f.js', 'stories-g.js', 'stories-h.js', 'stories-i.js', 'stories-j.js', 'stories-k.js', 'stories-l.js', 'stories-m.js', 'stories-n.js', 'stories-o.js', 'stories-p.js', 'stories-q.js', 'stories-r.js', 'stories-s.js', 'stories-t.js', 'stories-u.js', 'stories-v.js', 'stories-w.js', 'stories-x.js', 'stories-y.js', 'stories-z.js', 'stories-aa.js', 'stories-ab.js', 'stories-ac.js', 'stories-ad.js', 'stories-ae.js', 'stories-af.js', 'stories-ag.js', 'stories-ah.js', 'stories-ai.js', 'stories-aj.js', 'stories-ak.js', 'stories-al.js', 'stories-am.js',
  'dict-a.js', 'dict-b.js', 'dict-c.js', 'dict-d.js',
  'dict-e.js', 'dict-f.js', 'dict-g.js', 'dict-h.js', 'dict-i.js', 'dict-j.js', 'dict-k.js', 'dict-l.js', 'dict-m.js', 'dict-n.js', 'dict-o.js', 'dict-p.js', 'dict-q.js', 'dict-r.js', 'dict-s.js', 'dict-t.js', 'dict-u.js', 'dict-w.js', 'dict-y.js', 'dict-aa.js', 'dict-ac.js', 'dict-ae.js', 'dict-ag.js', 'dict-ai.js', 'dict-aj.js', 'dict-ak.js', 'dict-al.js', 'dict-am.js',
  'home.js',
  'scenes.js',
  'categories.js', 'stickers.js', 'keywords.js', 'minis.js',
  'zhuyin.js', 'say.js', 'stats.js',
  'night.js',
  'app.js',
  'manifest.webmanifest',
  'icons/icon.svg',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/icon-180.png',
];

self.addEventListener('install', (e) => {
  // 'reload' skips the browser's HTTP cache so a new install never stores stale files.
  const fresh = ASSETS.map((u) => new Request(u, { cache: 'reload' }));
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(fresh)).then(() => self.skipWaiting()));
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
  // A page navigation request can't be re-issued with options, so fetch its URL instead.
  const fresh = new Request(e.request.mode === 'navigate' ? e.request.url : e.request, { cache: 'no-cache' });
  e.respondWith(
    caches.open(CACHE).then((cache) =>
      fetch(fresh)
        .then((res) => { if (res.ok) cache.put(e.request, res.clone()); return res; })
        .catch(async () => (await cache.match(e.request, { ignoreSearch: true })) || Response.error())
    )
  );
});
