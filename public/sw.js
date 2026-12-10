// Service Worker for caching assets
const CACHE_NAME = 'portfolio-v3';
const urlsToCache = [
  '/manifest.json',
  '/favicon.svg',
  '/sparkles-gradient.svg',
  '/logo-p-escuro.png'
];

// Install event - cache initial resources
self.addEventListener('install', (event) => {
  event.waitUntil(
    Promise.all([
      caches.open(CACHE_NAME).then((cache) => cache.addAll(urlsToCache)),
      self.skipWaiting(),
    ])
  );
});

// Fetch event - serve from cache when possible
self.addEventListener('fetch', (event) => {
  const request = event.request;
  const requestUrl = new URL(request.url);

  if (request.method !== 'GET' || requestUrl.origin !== self.location.origin) {
    return;
  }

  if (request.mode === 'navigate') {
    event.respondWith((async () => {
      let response;

      try {
        response = await fetch(request, { cache: 'no-cache' });
      } catch (error) {
        const cache = await caches.open(CACHE_NAME);
        const cachedPage = await cache.match('/');
        if (cachedPage) {
          return cachedPage;
        }
        throw error;
      }

      if (response.ok) {
        try {
          const cache = await caches.open(CACHE_NAME);
          await cache.put('/', response.clone());
        } catch (error) {
          console.error('Failed to cache the latest page:', error);
        }
      }

      return response;
    })());
    return;
  }

  if (requestUrl.pathname.startsWith('/assets/')) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);
      const cached = await cache.match(request);
      if (cached) return cached;
      const response = await fetch(request);
      if (response.ok) {
        await cache.put(request, response.clone()).catch(() => {});
      }
      return response;
    })());
    return;
  }

  // Refresh unversioned files so an updated photo or CV remains available.
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    try {
      const response = await fetch(request);
      if (response.ok && /\.(webp|png|jpg|svg|pdf|json)$/.test(requestUrl.pathname)) {
        await cache.put(request, response.clone()).catch(() => {});
      }
      return response;
    } catch (error) {
      const cached = await cache.match(request);
      if (cached) return cached;
      throw error;
    }
  })());
});

// Activate event - clean up old caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    Promise.all([
      caches.keys().then((cacheNames) =>
        Promise.all(
          cacheNames.map((cacheName) => {
            if (cacheName.startsWith('portfolio-') && cacheName !== CACHE_NAME) {
              return caches.delete(cacheName);
            }
          })
        )
      ),
      self.clients.claim(),
    ])
  );
});
