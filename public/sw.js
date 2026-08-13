/*
 * Too Much Tools service worker.
 *
 * Strategy (privacy-safe, simple):
 *  - Navigations: network-first, fall back to cached page, then to the cached
 *    app shell ("/"). Lets local tools load offline once visited.
 *  - Static assets (same-origin GET): stale-while-revalidate.
 *  - Only same-origin GET requests are ever cached. Nothing is sent anywhere;
 *    the SW just serves what the browser already downloaded.
 */
const VERSION = "tmt-v1";
const STATIC_CACHE = `${VERSION}-static`;
const PAGE_CACHE = `${VERSION}-pages`;
const APP_SHELL = "/";

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(PAGE_CACHE).then((cache) => cache.add(APP_SHELL)).catch(() => {}),
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((k) => !k.startsWith(VERSION))
            .map((k) => caches.delete(k)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

// Explicit precache: the "Install for offline" button sends the full list of
// page + asset URLs to cache so every tool works offline, not just visited ones.
self.addEventListener("message", (event) => {
  const data = event.data || {};
  if (data.type === "CACHE_URLS" && Array.isArray(data.urls)) {
    const port = event.ports && event.ports[0];
    event.waitUntil(
      caches.open(PAGE_CACHE).then(async (cache) => {
        const results = await Promise.allSettled(
          data.urls.map((u) => cache.add(u)),
        );
        const ok = results.filter((r) => r.status === "fulfilled").length;
        if (port) port.postMessage({ ok, total: data.urls.length });
      }),
    );
  }
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Navigations → network-first with offline fallback.
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((res) => {
          const copy = res.clone();
          caches.open(PAGE_CACHE).then((c) => c.put(request, copy));
          return res;
        })
        .catch(() =>
          caches
            .match(request)
            .then((cached) => cached || caches.match(APP_SHELL)),
        ),
    );
    return;
  }

  // Static assets → stale-while-revalidate.
  event.respondWith(
    caches.match(request).then((cached) => {
      const network = fetch(request)
        .then((res) => {
          if (res && res.status === 200 && res.type === "basic") {
            const copy = res.clone();
            caches.open(STATIC_CACHE).then((c) => c.put(request, copy));
          }
          return res;
        })
        .catch(() => cached);
      return cached || network;
    }),
  );
});
