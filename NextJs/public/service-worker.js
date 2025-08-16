// Cache version derived from the query string or a default
let CACHE_NAME = '';
self.addEventListener('install', (event) => {
  const url = new URL(self.location.href);
  const cacheVersion = url.searchParams.get('version') || 'v1';
  console.log("cacheVersion: ",cacheVersion)
  const CACHE_NAME = `research${cacheVersion}`;
  // Static assets to be cached (cache-first strategy)
  const STATIC_ASSETS = [
  ];
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(STATIC_ASSETS);
    })
  );

  self.skipWaiting();
});

// Activate event to clean up old caches
self.addEventListener('activate', (event) => {
  const url = new URL(location);
  const cacheVersion = url.searchParams.get('version') || 'v1';

  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cache) => {
          if (!cache.includes(cacheVersion)) {
            return caches.delete(cache); // Delete old caches that don't match current version
          }
        })
      );
    })
  );
  self.clients.claim();
});

// Fetch event with cache-first for static assets and network-first for APIs
self.addEventListener('fetch', (event) => {
  const { request } = event;
  const requestUrl = new URL(request.url);
  if (
    (requestUrl.protocol !== 'http:' && requestUrl.protocol !== 'https:') ||
    requestUrl.pathname.startsWith('/socket.io') ||
    requestUrl.pathname.startsWith('/sso') ||
    requestUrl.pathname.startsWith('/static/charting_library') ||
    requestUrl.origin !== location.origin ||
    request.method !== 'GET'
  ) {
    return; // Ignore non-http/https requests
  }
  // Cache-first strategy for static assets (CSS, JS, images)
  if (
    requestUrl.pathname.startsWith('/_next/static/') || // Next.js static files (CSS, JS)
    requestUrl.pathname.startsWith('/_next/image') || // Next.js static files (CSS, JS)
    requestUrl.pathname.startsWith('/img/') || // Images folder
    requestUrl.pathname.startsWith('/styles/') // Images folder
  ) {
    event.respondWith(
      caches.match(request).then((cachedResponse) => {
        return (
          cachedResponse ||
          fetch(request).then((networkResponse) => {
            return caches.open(CACHE_NAME).then((cache) => {
              cache.put(request, networkResponse.clone());
              return networkResponse;
            });
          })
        );
      })
    );
    return;
  }
  // Network-first strategy for HTML pages (SSR) with normalized cache key
  if (request.headers.get('accept').includes('text/html')) {
    // Normalize URL by removing query parameters
    const normalizedRequest = new Request(
      requestUrl.origin + requestUrl.pathname
    );

    event.respondWith(
      fetch(request)
        .then((networkResponse) => {
          return caches.open(CACHE_NAME).then((cache) => {
            cache.put(normalizedRequest, networkResponse.clone());
            cache.put(request, networkResponse.clone());
            return networkResponse;
          });
        })
        .catch(() => {
          // Fallback to the cached HTML without query parameters
          try {
            return caches.match(request);
          } catch {
            return caches.match(normalizedRequest);
          }
        })
    );
    return;
  }
  // Network-first strategy for API requests, fallback to cache for offline mode
  event.respondWith(
    fetch(request)
      .then((networkResponse) => {
        return caches.open(CACHE_NAME).then((cache) => {
          cache.put(request, networkResponse.clone());
          return networkResponse;
        });
      })
      .catch(() => {
        return caches.match(request); // If network fails, return cached API response if available
      })
  );
});
self.addEventListener("message", (event) => {
  if (event.data?.type === "INSTALL_PROMPT_AVAILABLE") {
    self.clients.matchAll().then((clients) => {
      clients.forEach((client) =>
        client.postMessage({ type: "SHOW_INSTALL_BUTTON" })
      );
    });
  }
});
