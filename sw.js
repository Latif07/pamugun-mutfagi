// Network first, so an update shows as soon as the tablet is online; the saved copy answers when it is not.
const CACHE = 'beyzas-kitchen';
const FILES = ['./', 'index.html', 'style.css', 'fonts.css', 'manifest.webmanifest',
  'art.js', 'feedback.js', 'lt.js', 'i18n.js', 'kids.js', 'fx.js', 'modes.js', 'life.js', 'closet.js', 'play.js', 'touch.js', 'offline.js', 'music.js', 'friends.js', 'delivery.js', 'feed.js', 'people.js', 'studio.js', 'garden.js', 'album.js', 'games.js', 'chores.js', 'badges.js', 'table.js', 'surprise.js', 'shop.js', 'pets.js', 'names.js', 'secrets.js', 'deeds.js', 'gizlilik.html',
  'fonts/baloo-2-latin-600-normal.woff2', 'fonts/baloo-2-latin-800-normal.woff2',
  'fonts/baloo-2-latin-ext-600-normal.woff2', 'fonts/baloo-2-latin-ext-800-normal.woff2',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/maskable-512.png', 'icons/apple-touch-icon.png'];
// How long a weak connection may stall before the saved copy is used.
const PATIENCE = 3000;

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, {cache: 'reload'})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

self.addEventListener('fetch', e => {
  const {request} = e;
  if (request.method !== 'GET' || new URL(request.url).origin !== location.origin) return;
  const saved = () => caches.match(request, {ignoreSearch: true});
  const fresh = fetch(request, {cache: 'no-cache'}).then(async response => {
    if (response.ok) await (await caches.open(CACHE)).put(request, response.clone());
    return response;
  });
  e.waitUntil(fresh.catch(() => {}));
  const slow = new Promise(done => setTimeout(done, PATIENCE)).then(saved).then(hit => hit || fresh);
  e.respondWith(Promise.race([fresh.then(r => r.ok ? r : saved().then(hit => hit || r)), slow]).catch(() => saved()));
});
