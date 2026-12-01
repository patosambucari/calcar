const C = 'calcar-v3', A = ['./', 'index.html', 'manifest.webmanifest', 'icon.svg'];
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(A))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== C && x !== 'calcar-compartido').map(x => caches.delete(x))))); self.clients.claim(); });

self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  // Compartir → Calcar: guarda la imagen o el enlace y abre la app
  if (e.request.method === 'POST' && u.pathname.endsWith('/compartir')) {
    e.respondWith((async () => {
      const f = await e.request.formData();
      const c = await caches.open('calcar-compartido');
      const img = f.get('imagen');
      if (img && img.size) await c.put('imagen', new Response(img, { headers: { 'Content-Type': img.type } }));
      else await c.put('texto', new Response([f.get('url'), f.get('text'), f.get('title')].filter(Boolean).join(' ')));
      return Response.redirect(new URL('./?compartido=1', self.registration.scope).href, 303);
    })());
    return;
  }
  if (e.request.method !== 'GET' || u.origin !== location.origin) return; // búsquedas e imágenes externas: siempre red
  e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(C).then(x => x.put(e.request, c)); return r; }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
