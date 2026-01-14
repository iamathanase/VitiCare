/* ============================================
   SERVICE WORKER - VITICARE
   Offline support and caching
   ============================================ */

const CACHE_NAME = 'viticare-v1';
const OFFLINE_URL = '404.html';

const ASSETS_TO_CACHE = [
    '/',
    '/index.html',
    '/about-vitiligo.html',
    '/types-causes.html',
    '/myths-facts.html',
    '/stories.html',
    '/resources.html',
    '/wellness.html',
    '/quiz.html',
    '/glossary.html',
    '/events.html',
    '/about.html',
    '/contact.html',
    '/privacy.html',
    '/treatments.html',
    '/downloads.html',
    '/submit-story.html',
    '/find-doctor.html',
    '/404.html',
    '/css/variables.css',
    '/css/base.css',
    '/css/components.css',
    '/css/layout.css',
    '/css/animations.css',
    '/css/responsive.css',
    '/js/utils.js',
    '/js/main.js',
    '/js/i18n.js',
    '/js/components/navbar.js',
    '/js/components/loader.js',
    '/js/components/theme.js',
    '/js/components/animations.js',
    '/js/components/toast.js',
    '/js/components/search.js',
    '/js/components/accessibility.js',
    '/manifest.json'
];

// Install event - cache assets
self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then((cache) => {
                console.log('Caching app assets');
                return cache.addAll(ASSETS_TO_CACHE);
            })
            .then(() => self.skipWaiting())
    );
});

// Activate event - clean old caches
self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys().then((cacheNames) => {
            return Promise.all(
                cacheNames
                    .filter((name) => name !== CACHE_NAME)
                    .map((name) => caches.delete(name))
            );
        }).then(() => self.clients.claim())
    );
});

// Fetch event - serve from cache, fallback to network
self.addEventListener('fetch', (event) => {
    // Skip non-GET requests
    if (event.request.method !== 'GET') return;

    // Skip external requests
    if (!event.request.url.startsWith(self.location.origin)) return;

    event.respondWith(
        caches.match(event.request)
            .then((cachedResponse) => {
                if (cachedResponse) {
                    // Return cached version
                    return cachedResponse;
                }

                // Fetch from network
                return fetch(event.request)
                    .then((response) => {
                        // Don't cache non-successful responses
                        if (!response || response.status !== 200 || response.type !== 'basic') {
                            return response;
                        }

                        // Clone and cache the response
                        const responseToCache = response.clone();
                        caches.open(CACHE_NAME)
                            .then((cache) => {
                                cache.put(event.request, responseToCache);
                            });

                        return response;
                    })
                    .catch(() => {
                        // Return offline page for navigation requests
                        if (event.request.mode === 'navigate') {
                            return caches.match(OFFLINE_URL);
                        }
                    });
            })
    );
});