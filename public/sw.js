// Service Worker for caching assets
const CACHE_NAME = 'portfolio-v2';
const urlsToCache = [
  '/manifest.json',
  '/favicon.svg',
  '/cv.pdf',
  '/sparkles-gradient.svg',
  '/TS-284.jpg',
  '/og-image.png'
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

  event.respondWith(
    caches.open(CACHE_NAME).then((cache) =>
      cache.match(request).then((response) => response || fetch(request))
    )
  );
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
