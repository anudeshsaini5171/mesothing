const CACHE_NAME = "mesothing-pwa-v2";

self.addEventListener("install", (event) => {
  event.waitUntil(caches.delete("mesothing-pwa-v1"));
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((key) => key.startsWith("mesothing-pwa-") && key !== CACHE_NAME).map((key) => caches.delete(key)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET" || new URL(request.url).origin !== self.location.origin) return;
  // Never cache HTML navigations: protected pages must always be checked by the server.
  if (request.mode === "navigate") {
    event.respondWith(fetch(request));
  }
});
