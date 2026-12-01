const CACHE_NAME = 'aether-offline-v71';

const PRECACHE_URLS = [
  './',
  './index.html',
  './styles.css',
  './aether.js',
  './extensions.html',
  './manifest.webmanifest',
  './version.json',
  './assets/duo/duo_hero.jpg',
  './assets/duo/duo_xray.jpg',
  './assets/mc/mc_01_spawn.jpg',
  './assets/mc/mc_02_shelter.jpg',
  './assets/mc/mc_03_cave.jpg',
  './assets/mc/mc_04_waterwheel.jpg',
  './assets/mc/mc_05_windmill.jpg',
  './assets/mc/mc_06_brass_factory.jpg',
  './assets/mc/mc_07_steam_train.jpg',
  './assets/mc/mc_04_nether.jpg',
  './assets/mc/mc_09_stronghold.jpg',
  './assets/mc/mc_05_dragon.jpg',
  './assets/mc/mc_06_victory.jpg',
  './assets/mc/mc_11_new_world.jpg',
  './assets/book/book_01_clocktower.jpg',
  './assets/book/book_02_storm_drums.jpg',
  './assets/book/book_03_choir_eclipse.jpg',
  './assets/book/book_battle_01_clash.jpg',
  './assets/book/book_battle_02_surge.jpg',
  './assets/book/book_battle_03_beam.jpg',
  './assets/book/book_battle_04_shatter.jpg',
  './assets/final/final_01_citadel.jpg',
  './assets/final/final_02_armada.jpg',
  './assets/final/final_03_crown_horizon.jpg',
  './assets/final/final_battle_01_broadside.jpg',
  './assets/final/final_battle_02_guardian.jpg',
  './assets/final/final_battle_03_nova.jpg',
  './assets/final/final_battle_04_triumph.jpg',
  './assets/audio/tech_uplift.mp3',
  './assets/audio/mc_chill.mp3',
  './assets/audio/book_chill.mp3',
  './assets/audio/final_awakening.mp3',
  './assets/video/duo_commercial.webm',
  './assets/video/mc_adventure.webm',
  './assets/video/book_battle.webm',
  './assets/video/final_battle.webm'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_URLS)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

async function handleRangeFromCache(request, cachedResponse) {
  const rangeHeader = request.headers.get('range');
  if (!rangeHeader) return cachedResponse;

  const buf = await cachedResponse.arrayBuffer();
  const total = buf.byteLength;
  const match = /^bytes=(\d*)-(\d*)$/.exec(rangeHeader.trim());
  if (!match) {
    return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${total}` } });
  }
  const start = match[1] ? parseInt(match[1], 10) : 0;
  const end = match[2] ? Math.min(total - 1, parseInt(match[2], 10)) : total - 1;
  if (Number.isNaN(start) || Number.isNaN(end) || start > end || start >= total) {
    return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${total}` } });
  }
  const sliced = buf.slice(start, end + 1);
  return new Response(sliced, {
    status: 206,
    statusText: 'Partial Content',
    headers: {
      'Content-Type': cachedResponse.headers.get('Content-Type') || 'application/octet-stream',
      'Content-Range': `bytes ${start}-${end}/${total}`,
      'Content-Length': String(sliced.byteLength),
      'Accept-Ranges': 'bytes'
    }
  });
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname === '/api/events') return;
  if (url.pathname.endsWith('.apk') || url.pathname.endsWith('.exe')) return;

  const isDynamic =
    req.mode === 'navigate' ||
    url.pathname === '/' ||
    /^\/(pc|minecraft|book|final)\d+\/?$/i.test(url.pathname) ||
    url.pathname.endsWith('.html') ||
    url.pathname.endsWith('version.json') ||
    url.pathname.endsWith('aether.js') ||
    url.pathname.endsWith('styles.css');

  if (isDynamic) {
    event.respondWith(
      fetch(req)
        .then((netRes) => {
          if (netRes && netRes.ok && netRes.status === 200) {
            const copy = netRes.clone();
            caches.open(CACHE_NAME).then((c) => c.put(req, copy)).catch(() => {});
          }
          return netRes;
        })
        .catch(() => caches.match(req).then((c) => c || caches.match('./index.html')))
    );
    return;
  }

  // Media (.mp3 / .webm / .jpg): Cache-first with full byte-range support offline
  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then(async (cached) => {
      if (cached) {
        return handleRangeFromCache(req, cached);
      }
      const netRes = await fetch(req);
      if (netRes && netRes.ok && netRes.status === 200) {
        const copy = netRes.clone();
        caches.open(CACHE_NAME).then((c) => c.put(req, copy)).catch(() => {});
      }
      return netRes;
    })
  );
});
