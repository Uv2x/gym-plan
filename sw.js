const SHELL = 'gym-plan-shell-v3', MODELS = 'gym-plan-3d-v1';
const ASSETS = ['./', './index.html', './app.css', './data.js', './app.js', './manifest.json', './icon-192.png', './icon-512.png', './3d/player.js', './3d/files.json', ...Array.from({ length: 27 }, (_, i) => `./3d/posters/${i + 1}.webp`)];
self.addEventListener('install', e => { e.waitUntil(caches.open(SHELL).then(c => c.addAll(ASSETS.map(u => new Request(u, { cache: 'reload' }))))); self.skipWaiting(); });
// Only this app's own old caches: other pages on the same site keep theirs.
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('gym-plan-') && x !== SHELL && x !== MODELS).map(x => caches.delete(x))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin || e.request.headers.has('range') || /version\.json$|\.zip$/.test(u.pathname)) return;
  if (/\/3d\/(clips|rigs|equipment|skins)\//.test(u.pathname)) { e.respondWith(caches.open(MODELS).then(async c => { const hit = await c.match(e.request); if (hit) return hit; const r = await fetch(e.request); if (r.ok) e.waitUntil(c.put(e.request, r.clone())); return r; })); return; }
  // The app itself: newest version when there is a connection, the saved one when there is not.
  e.respondWith(caches.open(SHELL).then(async c => {
    const old = await c.match(e.request, { ignoreSearch: true });
    const net = fetch(e.request, { cache: 'no-cache' }).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; });
    if (!old) return net; return Promise.race([net.catch(() => old), new Promise(ok => setTimeout(ok, 2500, old))]);
  }));
});
