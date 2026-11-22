// Copyright (c) 2019-2026 Five Squared Interactive
// SPDX-License-Identifier: MIT

/**
 * The import server: answers, from the Cache API, the files of a world the
 * page converted in memory, so the shell can load that world by an address
 * on its own origin and fetch its assets as from any host. The page writes
 * the files into the cache under `<scope>__import/<id>/...`; this worker only
 * answers requests under that prefix and lets every other request through
 * untouched. It takes control of open pages at once, so the page that just
 * registered it can use it without a reload.
 */
const CACHE = 'webverse-import';
const PREFIX = '/__import/';
const RUNTIME = '/blender-runtime/';

self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;
  // A navigation that asks for it gets the cross-origin isolation headers,
  // which only the page's own response can grant: Blender's threaded build
  // needs them. The page asks by reloading itself with `isolate=1`.
  if (event.request.mode === 'navigate' && url.searchParams.get('isolate') === '1') {
    event.respondWith(
      fetch(event.request).then((res) => {
        const headers = new Headers(res.headers);
        headers.set('Cross-Origin-Opener-Policy', 'same-origin');
        headers.set('Cross-Origin-Embedder-Policy', 'require-corp');
        return new Response(res.body, { status: res.status, statusText: res.statusText, headers });
      }),
    );
    return;
  }
  // A worker started from an isolated page must itself carry the embedder
  // policy, or the browser refuses its script. The runtime's scripts and
  // files get it here, the same way the page did.
  if (url.pathname.includes(RUNTIME)) {
    event.respondWith(
      fetch(event.request).then((res) => {
        const headers = new Headers(res.headers);
        headers.set('Cross-Origin-Embedder-Policy', 'require-corp');
        headers.set('Cross-Origin-Resource-Policy', 'same-origin');
        return new Response(res.body, { status: res.status, statusText: res.statusText, headers });
      }),
    );
    return;
  }
  if (!url.pathname.includes(PREFIX)) return;
  event.respondWith(
    caches.open(CACHE).then((cache) =>
      cache.match(event.request.url, { ignoreSearch: true }).then((hit) => hit ?? new Response('not an imported file', { status: 404 })),
    ),
  );
});
