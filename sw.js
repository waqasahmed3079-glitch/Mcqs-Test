const CACHE = "mcqs-v2";
self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE).then((c) => c.addAll([
      "./",
      "index1.html",
      "manifest.json",
      "file_00000000f1688211a9a67697caa655a3.png"
    ]))
  );
  self.skipWaiting();
});
self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(
      keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))
    ))
  );
  self.clients.claim();
});
self.addEventListener("fetch", (e) => {
  e.respondWith(
    caches.match(e.request).then((r) => r || fetch(e.request).then((res) => {
      return caches.open(CACHE).then((c) => {
        c.put(e.request, res.clone());
        return res;
      });
    }).catch(() => caches.match("index1.html")))
  );
});
