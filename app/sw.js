// ============================================================================
// KORP3D v4.0 — SERVICE WORKER (PWA INSTALLABILE & MODALITÀ OFFLINE)
// - Core UI: Network-First con fallback cache (aggiornamenti rapidi da GitHub Pages)
// - Modelli 3D (.glb): Cache-First persistente (veloce & offline!)
// - API Wikipedia: Network-First (non blocca mai se offline)
// ============================================================================

const CORE_CACHE = 'korp3d-core-v8.2';
const MODELS_CACHE = 'korp3d-models-v2';

const CORE_ASSETS = [
  './',
  './index.html',
  './style.css',
  './bundle.js',
  './icon.png',
  './icon-192.png',
  './favicon.png',
  './kofi-qr.svg',
  './manifest.webmanifest',
  './data/structures.js',
  './data/origins_insertions.js',
  './data/landmarks_exact.js'
];

const MODEL_FILES = [
  './models/skeletal.glb',
  './models/joints.glb',
  './models/muscular.glb',
  './models/visceral.glb',
  './models/cardiovascular.glb',
  './models/nervous.glb',
  './models/lymphatic.glb',
  './models/insertions.glb'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CORE_CACHE)
      .then((cache) => cache.addAll(CORE_ASSETS))
      .then(() => self.skipWaiting())
      .catch(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((k) => k !== CORE_CACHE && k !== MODELS_CACHE)
          .map((k) => caches.delete(k))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);

  // Wikipedia / Font esterni: Network-First con fallback cache silenzioso
  if (url.origin !== self.location.origin) {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.ok && url.hostname.includes('fonts.g')) {
            const copy = res.clone();
            caches.open(CORE_CACHE).then((c) => c.put(req, copy));
          }
          return res;
        })
        .catch(() => caches.match(req))
    );
    return;
  }

  // Modelli 3D (.glb): Cache-First persistente per avvio istantaneo anche offline!
  if (url.pathname.endsWith('.glb')) {
    event.respondWith(
      caches.open(MODELS_CACHE).then(async (cache) => {
        const cached = await cache.match(req);
        if (cached) return cached;
        const fresh = await fetch(req);
        if (fresh && fresh.ok) {
          cache.put(req, fresh.clone());
        }
        return fresh;
      })
    );
    return;
  }

  // App shell (HTML, CSS, JS, Data): Network-First così gli aggiornamenti su GitHub Pages appaiono subito!
  // Fallback istantaneo alla cache se offline.
  event.respondWith(
    caches.open(CORE_CACHE).then(async (cache) => {
      try {
        const fresh = await fetch(req, { cache: 'no-cache' });
        if (fresh && fresh.ok) {
          cache.put(req, fresh.clone());
          return fresh;
        }
      } catch (_) {}
      const cached = await cache.match(req);
      return cached || caches.match('./index.html');
    })
  );
});

// Messaggio dalla pagina per pre-scaricare tutti i modelli 3D per uso 100% offline
self.addEventListener('message', (event) => {
  if (!event.data || event.data.type !== 'PRECACHE_ALL_MODELS') return;
  event.waitUntil((async () => {
    const cache = await caches.open(MODELS_CACHE);
    let done = 0;
    for (const file of MODEL_FILES) {
      try {
        const existing = await cache.match(file);
        if (!existing) {
          const res = await fetch(file);
          if (res && res.ok) await cache.put(file, res);
        }
        done++;
        const clients = await self.clients.matchAll();
        clients.forEach((cl) => cl.postMessage({ type: 'OFFLINE_PROGRESS', done, total: MODEL_FILES.length }));
      } catch (_) {}
    }
  })());
});
