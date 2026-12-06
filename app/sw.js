/* מאפשר להתקין את "המשרד" כאפליקציה. לא שומר כלום. */
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.mode === 'navigate' && new URL(e.request.url).origin === location.origin)
    e.respondWith(fetch(e.request).catch(() => new Response('<meta charset=utf-8><p dir=rtl style="font:18px Arial;padding:24px">אין חיבור לאינטרנט</p>', { headers: { 'Content-Type': 'text/html; charset=utf-8' } })));
});
