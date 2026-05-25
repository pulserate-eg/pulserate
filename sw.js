const CACHE_NAME = 'pulserate-v9';
const ASSETS = [
    './',
    './index.html',
    './style.css',
    './script.js',
    './tour.js',
    './manifest.json',
    './gold_coin.png'
];

// Install Event
self.addEventListener('install', event => {
    self.skipWaiting(); // Forces the waiting service worker to become the active service worker.
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => {
                console.log('Caching assets');
                return cache.addAll(ASSETS);
            })
    );
});

// Activate Event
self.addEventListener('activate', event => {
    event.waitUntil(clients.claim()); // Allows an active service worker to set itself as the controller for all clients within its scope.
    event.waitUntil(
        caches.keys().then(keys => {
            return Promise.all(keys
                .filter(key => key !== CACHE_NAME)
                .map(key => caches.delete(key))
            );
        })
    );
});

// Fetch Event
self.addEventListener('fetch', event => {
    event.respondWith(
        caches.match(event.request)
            .then(cacheRes => {
                return cacheRes || fetch(event.request);
            })
    );
});
