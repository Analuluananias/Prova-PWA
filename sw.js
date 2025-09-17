// Nome do cache
const CACHE_NAME = "jogo-da-velha-v1";

// Arquivos que vão ficar salvos offline
const CACHE_ASSETS = [
  "index.html",
  "style.css",
  "app.js",
  "register.js",
  "manifest.json",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "favicon.png"
];

// Instalação do Service Worker
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(CACHE_ASSETS);
    })
  );
});

// Ativação
self.addEventListener("activate", () => {
  console.log("Service Worker ativo!");
});

// Resposta offline
self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => response || fetch(event.request))
  );
});
