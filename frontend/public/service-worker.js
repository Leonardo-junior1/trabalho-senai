const CACHE = "estoque-v1";
const ARQUIVOS = ["/", "/manifest.webmanifest", "/icon.svg"];

self.addEventListener("install", (evento) => {
  evento.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(ARQUIVOS)));
});

self.addEventListener("fetch", (evento) => {
  if (evento.request.method === "GET") {
    evento.respondWith(
      caches.match(evento.request).then((arquivo) => arquivo || fetch(evento.request))
    );
  }
});
