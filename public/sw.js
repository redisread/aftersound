const CACHE_NAME = 'aftersound-v3';

self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', (event) => {
  event.waitUntil(Promise.all([
    caches.keys().then((keys) => Promise.all(
      keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)),
    )),
    self.clients.claim(),
  ]));
});

async function cacheSuccessfulResponse(cache, request, response) {
  if (response.ok && response.type === 'basic') await cache.put(request, response.clone());
  return response;
}

async function updateNavigation(cache, request) {
  try {
    const response = await fetch(request);
    await cacheSuccessfulResponse(cache, request, response);
  } catch {
    // The stale response has already been returned to the browser.
  }
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || request.url === `${self.location.origin}/sw.js`) return;
  if (new URL(request.url).origin !== self.location.origin) return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);

    if (request.mode === 'navigate') {
      const cached = await caches.match(request, { ignoreSearch: true });
      if (cached) {
        event.waitUntil(updateNavigation(cache, request));
        return cached;
      }
      try {
        return await cacheSuccessfulResponse(cache, request, await fetch(request));
      } catch {
        return new Response('当前处于离线状态，请稍后重试。', {
          status: 503,
          headers: { 'Content-Type': 'text/plain; charset=utf-8' },
        });
      }
    }

    const cached = await cache.match(request);
    if (cached) return cached;
    try {
      return await cacheSuccessfulResponse(cache, request, await fetch(request));
    } catch {
      return Response.error();
    }
  })());
});
