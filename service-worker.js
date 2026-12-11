const CACHE_NAME = "sword-of-study-v1";
const APP_SHELL = [
  "./",
  "./index.html",
  "./privacy.html",
  "./subjects.html",
  "./study-session.html",
  "./dino-race.html",
  "./style.css",
  "./app.js",
  "./session.js",
  "./dino-race.js",
  "./pwa.js",
  "./manifest.webmanifest",
  "./assets/app-icon.svg",
  "./assets/app-icon-180.png",
  "./assets/app-icon-192.png",
  "./assets/app-icon-512.png",
  "./assets/buet_gate.jpg"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((key) => key.startsWith("sword-of-study-") && key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response.ok) {
            const update = caches.open(CACHE_NAME)
              .then((cache) => cache.put(request, response.clone()));
            event.waitUntil(update);
          }
          return response;
        })
        .catch(async () => (await caches.match(request)) || caches.match("./index.html"))
    );
    return;
  }

  event.respondWith(
    caches.match(request).then((cached) => {
      if (cached) return cached;
      return fetch(request).then((response) => {
        if (response.ok) {
          const update = caches.open(CACHE_NAME)
            .then((cache) => cache.put(request, response.clone()));
          event.waitUntil(update);
        }
        return response;
      });
    })
  );
});
