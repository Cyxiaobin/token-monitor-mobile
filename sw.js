/* Courteous 移动看板 Service Worker
   作用：缓存页面外壳(index.html + 图标 + manifest)，断网也能打开看板。
   数据本身由页面用 localStorage 兜底(见 index.html 的 LS_DATA 逻辑)。 */
const CACHE = 'courteous-shell-v1';
const SHELL = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE).then((c) => c.addAll(SHELL)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
  );
  self.clients.claim();
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  // 只处理同源请求（Hub 的跨域请求不缓存，避免干扰鉴权/实时数据）
  try {
    if (new URL(req.url).origin !== self.location.origin) return;
  } catch (err) { return; }
  e.respondWith(
    fetch(req)
      .then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
        return res;
      })
      .catch(() => caches.match(req).then((m) => m || caches.match('./index.html')))
  );
});