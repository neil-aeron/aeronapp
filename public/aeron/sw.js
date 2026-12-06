const CACHE_NAME = 'aeron-original-owner-pass-v15';
const ASSETS = ['./', './index.html', './manifest.json', './icon.svg', './pro-plans.mjs', './pro-preview.mjs', './pro-preview.css', './owner-pass.mjs'];
self.addEventListener('install', e => e.waitUntil(
  caches.open(CACHE_NAME).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting())
));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith('aeron-') && key !== CACHE_NAME).map(key => caches.delete(key))))
    .then(() => self.clients.claim())
));
self.addEventListener('fetch', e => {
  if (/^\/(~oauth|_serverFn|api)\//.test(new URL(e.request.url).pathname)) return;
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== self.location.origin) return;
  // Prefer current app files; retain offline fallback for previously cached files.
  e.respondWith(fetch(e.request).then(response => {
    if (response.ok) {
      const copy = response.clone();
      e.waitUntil(caches.open(CACHE_NAME).then(cache => cache.put(e.request, copy)));
    }
    return response;
  }).catch(async () => {
    const cached = await caches.match(e.request);
    return cached || Response.error();
  }));
});
