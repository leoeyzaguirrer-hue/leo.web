// Service worker de la app Entreno: guarda la app en el celular para que abra sin internet.
// Cambia VERSION cada vez que se publique una versión nueva de los archivos.
const VERSION = 'entreno-v4-1';
const ARCHIVOS = [
  '/entreno/app',
  '/entreno/app.css',
  '/entreno/app.js',
  '/entreno/guias.js',
  '/entreno/plan.json',
  '/entreno/manifest.webmanifest',
  '/entreno/icons/icon-192.png',
  '/entreno/icons/icon-512.png',
  '/fonts/poppins-400.woff2',
  '/fonts/poppins-500.woff2',
  '/fonts/poppins-600.woff2',
  '/fonts/poppins-700.woff2',
];

self.addEventListener('install', (e) => {
  // cache: 'reload' para no guardar una copia vieja que el navegador tuviera a mano.
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(ARCHIVOS.map((u) => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((claves) => Promise.all(claves.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

// Primero lo guardado (abre al instante y sin internet); en paralelo se busca la versión nueva.
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  if (!url.pathname.startsWith('/entreno/') && !url.pathname.startsWith('/fonts/')) return;
  const clave = url.pathname.replace(/\.html$/, '');
  e.respondWith(
    caches.open(VERSION).then(async (cache) => {
      const guardado = await cache.match(clave);
      const red = fetch(e.request)
        .then((r) => { if (r.ok && r.type === 'basic') cache.put(clave, r.clone()); return r; })
        .catch(() => guardado);
      return guardado || red;
    }),
  );
});
