// Starfall offline support: the app itself updates whenever you're online;
// sprites and cries are kept once seen, so they work without signal next time.
const APP = 'starfall-app-v17', MEDIA = 'starfall-media-v1';
const SHELL = ['./', 'index.html', 'dex.json', 'sprite-index.json', 'manifest.webmanifest', 'icon.svg', 'icon-192.png', 'apple-touch-icon.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(APP).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => ![APP, MEDIA].includes(k)).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET') return;
  const media = url.hostname === 'raw.githubusercontent.com' || url.pathname.includes('/cries/') || url.hostname.endsWith('gstatic.com') || url.hostname === 'fonts.googleapis.com';
  if (media) {
    e.respondWith(caches.open(MEDIA).then(async c => {
      const hit = await c.match(req); if (hit) return hit;
      const res = await fetch(req);
      if (res.ok || res.type === 'opaque') await c.put(req, res.clone());
      return res;
    }));
  } else if (url.origin === location.origin) {
    e.respondWith(fetch(req).then(res => { if (res.ok) { const copy = res.clone(); caches.open(APP).then(c => c.put(req, copy)); } return res; })
      .catch(() => caches.match(req, {ignoreSearch: true}).then(r => r || caches.match('index.html'))));
  }
});
