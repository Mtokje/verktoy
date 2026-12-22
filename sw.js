// Verktøykassen – service worker (v2, desember 2026)
//
// Hva den gjør:
//  1. Ved første besøk lagres alle fagverktøyene + felles filer (PRECACHE), slik at
//     hele Verktøykassen virker uten nett etterpå – også verktøy som ikke er åpnet ennå.
//  2. Sider og skript hentes «nett først»: nyeste versjon når det er dekning,
//     sist lagrede kopi når nettbrettet er offline eller nettet er tregt (4 s).
//  3. Skrifttyper og bibliotek i app/fonts og app/vendor endrer seg aldri
//     (versjon i filnavnet) og hentes derfor «lager først» – raskere oppstart.
//
// NYTT VERKTØY: legg filnavnet inn i PRECACHE og øk tallet i CACHE (v2 → v3).
// Glemmer du det, virker verktøyet likevel – det lagres da første gang det åpnes.
const CACHE = 'verktoykassen-v2';

const PRECACHE = [
  './', 'index.html',
  'spool-kalkulator.html', 'kapsling-kalkulator.html', 'wps-leser.html',
  'truck-veiviser.html', 'overflate.html', 'my-maler.html',
  'app/installer.js', 'app/vk-fonts.css',
  'app/vendor/three-r128.min.js', 'app/vendor/xlsx-0.18.5.full.min.js',
  'app/fonts/ibm-plex-sans-latin-400-normal.woff2', 'app/fonts/ibm-plex-sans-latin-500-normal.woff2', 'app/fonts/ibm-plex-sans-latin-600-normal.woff2',
  'app/fonts/ibm-plex-mono-latin-400-normal.woff2', 'app/fonts/ibm-plex-mono-latin-500-normal.woff2', 'app/fonts/ibm-plex-mono-latin-600-normal.woff2',
  'app/fonts/ibm-plex-sans-condensed-latin-500-normal.woff2', 'app/fonts/ibm-plex-sans-condensed-latin-600-normal.woff2', 'app/fonts/ibm-plex-sans-condensed-latin-700-normal.woff2',
  'app/fonts/saira-condensed-latin-600-normal.woff2', 'app/fonts/saira-condensed-latin-800-normal.woff2',
  'app/verktoykassen.webmanifest', 'app/verktoykassen-192.png', 'app/verktoykassen-512.png',
  'app/spool-kalkulator.webmanifest', 'app/spool-kalkulator-192.png',
  'app/kapsling-kalkulator.webmanifest', 'app/kapsling-kalkulator-192.png',
  'app/wps-leser.webmanifest', 'app/wps-leser-192.png',
  'app/truck-veiviser.webmanifest', 'app/truck-veiviser-192.png',
  'app/overflate.webmanifest', 'app/overflate-192.png',
  'app/my-maler.webmanifest', 'app/my-maler-192.png',
];

// Mapper som ikke skal lagres for offline-bruk (store filer / egne systemer)
const SKIP = ['/carina/'];
const TIMEOUT_MS = 4000;

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE)
      // én og én fil: en manglende fil skal ikke velte hele installasjonen
      .then(c => Promise.all(PRECACHE.map(u => c.add(new Request(u, { cache: 'reload' })).catch(() => {}))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('verktoykassen-') && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

function lagre(req, res) {
  if (res && res.ok && res.type === 'basic') {
    const kopi = res.clone();
    caches.open(CACHE).then(c => c.put(req, kopi)).catch(() => {});
  }
  return res;
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || req.headers.has('range')) return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  if (SKIP.some(s => url.pathname.includes(s))) return;

  // Uforanderlige filer: lager først
  if (/\/app\/(fonts|vendor)\//.test(url.pathname)) {
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => lagre(req, res))));
    return;
  }

  // Alt annet: nett først, med tidsavbrudd og lagret kopi som reserve
  e.respondWith(new Promise((resolve, reject) => {
    let ferdig = false;
    const fraLager = () => caches.match(req, { ignoreSearch: true });
    const timer = setTimeout(() => {
      fraLager().then(hit => { if (hit && !ferdig) { ferdig = true; resolve(hit); } });
    }, TIMEOUT_MS);
    fetch(req).then(res => {
      clearTimeout(timer);
      lagre(req, res);
      if (!ferdig) { ferdig = true; resolve(res); }
    }).catch(err => {
      clearTimeout(timer);
      fraLager().then(hit => {
        if (ferdig) return;
        ferdig = true;
        hit ? resolve(hit) : reject(err);
      });
    });
  }));
});
