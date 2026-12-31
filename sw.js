// Minimal Service Worker for TBG GAMING PWA Add-to-Home-Screen support
self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(clients.claim());
});

self.addEventListener('fetch', (event) => {
  // Pass-through network requests so live Google Sheets catalog always stays fresh
  event.respondWith(fetch(event.request));
});
