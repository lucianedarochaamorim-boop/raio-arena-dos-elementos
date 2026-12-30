'use strict';
// RAIO has its own worker and cache, with scope /raio/ only.
// Never delete caches or handle navigations belonging to Do Terrão à Champions.
const CACHE_PREFIX = 'raio-arena-pwa-';
const CACHE = CACHE_PREFIX + 'v0.4.1';
const BASE = new URL(self.registration.scope);
const url = p => new URL(p, BASE).href;
const HOME = url('index.html');
const ASSETS = ['index.html','manifest.json','kronix-icon-192.png','kronix-icon-512.png','kronix-icon-maskable-512.png'].map(url);

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    // All files must be available before activating, so offline install is atomic.
    await cache.addAll(ASSETS.map(path => new Request(path, {cache:'reload'})));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith(CACHE_PREFIX) && key !== CACHE).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  const req = event.request;
  const requestURL = new URL(req.url);
  if (req.method !== 'GET' || requestURL.origin !== BASE.origin || !requestURL.pathname.startsWith(BASE.pathname)) return;
  // Prefer the latest release online and the previously installed release offline.
  if (req.mode === 'navigate' && (requestURL.pathname === BASE.pathname || requestURL.pathname === new URL(HOME).pathname)) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      try {
        const response = await fetch(req, {cache:'no-store'});
        // Cache successful HTML pages only. Avoid caching errors or redirects.
        if (response.ok && !response.redirected && (response.headers.get('content-type') || '').includes('text/html')) {
          await cache.put(HOME, response.clone());
          return response;
        }
        return (await cache.match(HOME)) || response;
      } catch {
        return (await cache.match(HOME)) || new Response('Kronix precisa de uma primeira conexão para instalar.', {status:503,headers:{'content-type':'text/plain;charset=utf-8'}});
      }
    })());
    return;
  }
  const canonical = requestURL.origin + requestURL.pathname;
  // The browser may check the manifest while an existing PWA is installed.
  // Fetch it online, never prefer an obsolete cached app identity.
  if (canonical === url('manifest.json')) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      try {
        const response=await fetch(req,{cache:'no-store'});
        if (response.ok && !response.redirected) {
          await cache.put(canonical,response.clone());
          return response;
        }
        return (await cache.match(canonical)) || response;
      } catch {
        return (await cache.match(canonical)) || new Response('{}',{status:503,headers:{'content-type':'application/manifest+json'}});
      }
    })());
    return;
  }
  if (ASSETS.includes(canonical)) {
    event.respondWith((async () => {
      const cache=await caches.open(CACHE);
      const cached=await cache.match(canonical);
      if (cached) return cached;
      const response=await fetch(req);
      if(response.ok) await cache.put(canonical,response.clone());
      return response;
    })());
  }
});
