// Keeps the app opening when there's no signal.
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  const key = url.origin + url.pathname;
  e.respondWith(fetch(e.request)
    .then(res => { const copy = res.clone(); caches.open('app').then(c => c.put(key, copy)); return res; })
    .catch(() => caches.match(key)));
});
