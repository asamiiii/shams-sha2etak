// الصفحة: النت الأول، ولو مفيش نت من المحفوظ. الخطوط: من المحفوظ الأول.
const C = 'shams-v3', CORE = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(CORE)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('shams-') && x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET') return;
  const font = /^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if (!font && u.origin !== location.origin) return;
  const net = () => fetch(r).then(x => { if (x.ok || x.type === 'opaque') { const y = x.clone(); e.waitUntil(caches.open(C).then(c => c.put(r, y))); } return x; });
  e.respondWith(font ? caches.match(r).then(x => x || net()) : net().catch(() => caches.match(r, { ignoreSearch: true }).then(x => x || (r.mode === 'navigate' ? caches.match('./') : Response.error()))));
});
