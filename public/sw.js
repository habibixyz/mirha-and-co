// Minimal pass-through service worker to enable Android "Add to Home Screen" (PWA) installability
self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", () => {
  // Network-first pass-through; avoids serving stale auth or API responses
});
