const CACHE_NAME = "ujinalar-pwa-v12";
const ASET_INTI = [
  "./",
  "./index.html",
  "./manifest.json",
  "./banner.jpeg"
];

// 1. Install Service Worker & simpan aset utama
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASET_INTI).catch(() => {});
    })
  );
  self.skipWaiting();
});

// 2. Bersihkan cache versi lama saat ada pembaruan
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) return caches.delete(key);
        })
      )
    )
  );
  self.clients.claim();
});

// 3. Strategi Network-First + Cache Otomatis untuk semua file soal/*.js
self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;

  event.respondWith(
    fetch(event.request)
      .then((response) => {
        // Simpan salinan file soal yang baru dibuka ke cache HP siswa
        const clone = response.clone();
        caches.open(CACHE_NAME).then((cache) => {
          cache.put(event.request, clone);
        });
        return response;
      })
      .catch(() => {
        // Jika offline / sinyal hilang, ambil dari cache HP
        return caches.match(event.request);
      })
  );
});
