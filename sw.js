/* Offline support: network first, cached copy when offline. Bump VERSION on every publish (it matches APP_META.version).
   Cache names MUST start with this app's PREFIX: all isaymotion apps share one origin and one cache storage,
   so activate deletes only this app's own old caches, nothing else. */
const PREFIX = 'k2-study-';
const VERSION = PREFIX + '1.1.0';
const CORE = ['./data/howto.js', './js/tour.js', './js/offline.js', './offline-files.json', 
  './',
  './index.html',
  './css/app.css', './css/present.css',
  './js/app.js', './js/listen.js', './js/skins.js',
  './js/drugs.js',
  './js/pdf.js',
  './js/qr.js',
  './js/tools.js',
  './js/boards.js',
  './js/present.js', './js/present-pptx.js', './js/pptxgen.js',
  './data/app-meta.js',
  './data/changelog.js',
  './data/hospital.js',
  './data/strings.js',
  './data/chapters.js',
  './data/boards.js',
  './data/ch01-01/guide.js',
  './data/ch01-01/highyield.js',
  './data/ch01-01/cards-diagnosis.js',
  './data/ch01-01/cards-cases.js',
  './data/ch01-01/cards-pharm.js',
  './data/ch01-01/cards-foundations.js',
  './data/ch01-01/learning.js',
  './data/drugs/antidepressants.js',
  './data/drugs/antipsychotics.js',
  './data/drugs/anxiolytics.js',
  './data/drugs/cognitive.js',
  './data/drugs/hypnotics.js',
  './data/drugs/mood-stabilizers.js',
  './data/drugs/sexual.js',
  './data/drugs/sideeffect.js',
  './data/drugs/stimulants.js',
  './data/drugs/substance.js',
  './data/drugs/supplement.js',
  './data/glossary/g1.js',
  './data/glossary/g2.js',
  './data/glossary/g3.js',
  './data/glossary/g4.js',
  './data/glossary/g5-chapter-terms.js',
  './data/helpers.js',
  './data/lookalikes.js',
  './data/sources.js',
  './data/tools/calcs.js',
  './data/tools/scales.js',
  './manifest.webmanifest',
  './icons/apple-touch-icon.png',
  './icons/favicon-32.png',
  './icons/favicon-64.png',
  './icons/favicon.ico',
  './icons/home-brain.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-192.png',
  './icons/icon-maskable-512.png'
];
self.addEventListener('install', (event) => {
  // add() one by one so a missing file cannot make the whole install fail
  event.waitUntil(caches.open(VERSION).then((c) => Promise.all(CORE.map((u) => c.add(u).catch(() => {})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      // Only delete this app's own old caches: other study apps on isaymotion.github.io share this cache storage.
      .then((keys) => Promise.all(keys.filter((k) => k.indexOf(PREFIX) === 0 && k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});
self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  if (/\/isabella-voice[^\/]*\/audio\/.*\.mp3$/.test(req.url)) return;   // voice clips stream straight from the network and are never cached here
  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res && (res.ok || res.type === 'opaque')) {
          const copy = res.clone();
          caches.open(VERSION).then((c) => c.put(req, copy));
        }
        return res;
      })
      .catch(() => caches.match(req).then((hit) => hit || caches.match('./index.html')))
  );
});
