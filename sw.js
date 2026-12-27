// 离线缓存。改动代码后把 VERSION 加一，手机上刷新即可拿到新版本。
const VERSION = 'study-v17';
const CACHE = `lingua-knowledge-${VERSION}`;
const ASSETS = ['./move.js','./js/portal.js','./js/limits.js','./js/access.js','./js/member.js','./js/source-map.js','./js/topics.js','./js/references.js','./js/reading-list.js','./js/feedback.js','./js/study.js','./js/past.js','./js/center.js','./js/progress.js','./js/past-guides.js','./js/past-data.js','./js/learn-core.js','./css/study.css',
  './',
  './index.html',
  './manifest.webmanifest',
  './css/app.css',
  './js/app.js',
  './js/config.js',
  './js/analytics.js',
  './js/fav.js',
  './js/schema.js',
  './js/seed.js',
  './js/seed/01-branches.js',
  './js/seed/02-domains-schools.js',
  './js/seed/03-core.js',
  './js/seed/04-phonetics-phonology.js',
  './js/seed/05-morphology-lexicon.js',
  './js/seed/06-syntax.js',
  './js/seed/07-semantics.js',
  './js/seed/08-pragmatics-text.js',
  './js/seed/09-society.js',
  './js/seed/10-mind.js',
  './js/seed/11-applied.js',
  './js/seed/12-history-typology.js',
  './js/seed/13-works-methods.js',
  './js/seed/14-supplements.js',
  './js/seed/15-fill-gaps.js',
'./js/seed/16-shenme-phonology-morphology.js',
'./js/seed/17-shenme-semantics-pragmatics.js',
'./js/seed/18-shenme-syntax-text-style-contrastive.js',
'./js/seed/19-shenme-phonetics-society-cognitive-neuro.js',
'./js/seed/20-shenme-applied-corpus-typology-discourse.js',
'./js/seed/21-shenme-psycholinguistics.js',
'./js/seed/22-shenme-index.js',
  './js/seed/kit.js',
  './js/seed/rich.js',
  './js/seed/rich/01-branches.js',
  './js/seed/rich/02-domains-schools.js',
  './js/seed/rich/03-core.js',
  './js/seed/rich/04-phonetics-phonology.js',
  './js/seed/rich/05-morphology-lexicon.js',
  './js/seed/rich/06-syntax.js',
  './js/seed/rich/07-semantics.js',
  './js/seed/rich/08-pragmatics-text.js',
  './js/seed/rich/09-society.js',
  './js/seed/rich/10-mind.js',
  './js/seed/rich/11-applied.js',
  './js/seed/rich/12-history-typology.js',
  './js/seed/rich/13-works-methods.js',
  './js/seed/rich/14-supplements.js',
  './js/seed/rich/15-fill-gaps.js',
'./js/seed/rich/16-shenme-phonology-morphology.js',
'./js/seed/rich/17-shenme-semantics-pragmatics.js',
'./js/seed/rich/18-shenme-syntax-text-style-contrastive.js',
'./js/seed/rich/19-shenme-phonetics-society-cognitive-neuro.js',
'./js/seed/rich/20-shenme-applied-corpus-typology-discourse.js',
'./js/seed/rich/21-shenme-psycholinguistics.js',
  './js/db.js',
  './js/store.js',
  './js/ui.js',
  './js/common.js',
  './js/editor.js',
  './js/graph.js',
  './js/views/home.js',
  './js/views/detail.js',
  './js/views/explore.js',
  './js/views/data.js',
  './js/views/favorites.js',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-180.png',
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => (k.startsWith('lingua-knowledge-') || k==='kb-v6') && k !== CACHE).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (new URL(req.url).searchParams.has('reach')) return;
  if (['/api/','/admin'].some(p=>new URL(req.url).pathname.startsWith(p))) return;
  if (req.method !== 'GET' || !req.url.startsWith(self.registration.scope)) return;
  e.respondWith(
    caches.open(CACHE).then(c=>c.match(req)).then((hit) => {
      if (hit) return hit;
      return fetch(req)
        .then((res) => {
          if (res && res.ok && new URL(req.url).origin === location.origin) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(req, copy));
          }
          return res;
        })
        .catch(() => (req.mode === 'navigate' ? caches.match('./index.html') : undefined));
    })
  );
});
