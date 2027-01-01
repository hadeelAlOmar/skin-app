const CACHE_NAME = 'dawrat-bashratk-v10';
const ASSETS = [
  './',
  './index.html',
  './indx.html',
  './indx1.html',
  './indx2.html',
  './indx3.html',
  './index.css',
  './indx.css',
  './indx1.css',
  './indx2.css',
  './indx3.css',
  './index.js',
  './indx.js',
  './indx1.js',
  './indx2.js',
  './indx3.js',
  './icon.svg',
  './manifest.json'
];

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(clients.claim());
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request))
  );
});

// استقبال أوامر الإشعارات في الخلفية
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(clients.openWindow('./indx1.html'));
});
