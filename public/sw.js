/* Study & Coffee service worker: telefona kurulum ve internetsiz açılış.
   Sayfa (HTML) önce internetten istenir, olmazsa kayıtlı kopya açılır; böylece site hep güncel kalır.
   /assets/ altındaki dosyaların adı her sürümde değişir, o yüzden bir kez kaydedilip tekrar kullanılır.
   Supabase (veriler, giriş) hiç kaydedilmez. */
const CACHE = "wdik-v10";
const BASE = new URL(self.registration.scope).pathname; /* /whatdoiknow/ (GitHub) ya da / (Cloudflare) */

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll([BASE, BASE + "manifest.webmanifest", BASE + "favicon.svg"])).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== location.origin || !url.pathname.startsWith(BASE)) return;
  if (req.mode === "navigate") {
    e.respondWith(fetch(req).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put(BASE, copy)); return r; })
      .catch(() => caches.match(BASE)));
    return;
  }
  if (url.pathname.startsWith(BASE + "assets/") || url.pathname.startsWith(BASE + "icons/")) {
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => { if (r.ok && !/html/.test(r.headers.get("content-type") || "")) { /* yayın sırasında dosya yerine sayfa gelebilir: onu saklama */ const copy = r.clone(); caches.open(CACHE).then(c => c.put(req, copy)); } return r; })));
  }
});
