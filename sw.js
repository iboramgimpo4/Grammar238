/* 중학 영문법 238 — 서비스 워커
 * app.js에서 location.protocol이 http/https일 때만 등록한다.
 * (피클 미니앱 · 로컬 file:// 에서는 등록하지 않아 콘솔 오류가 나지 않는다.)
 *
 * - 앱 껍데기(index.html · style.css · data.js · app.js · manifest.json · 아이콘)를 캐시해
 *   오프라인에서도 열린다.
 * - 페이지 이동과 핵심 파일은 네트워크 우선(실패 시 캐시) → 배포 후 새 버전이 바로 보인다.
 * - 그 밖의 같은 출처 GET(아이콘 등)은 캐시 우선 + 백그라운드 갱신.
 * - 다른 출처(Cloudflare R2 영상 등)와 Range 요청은 가로채지 않는다.
 * - 파일을 바꿔 배포할 때는 아래 CACHE_VERSION을 올린다. */

var CACHE_PREFIX = 'grammar238-';
var CACHE_VERSION = CACHE_PREFIX + 'v8';

var CORE = [
  './',
  'index.html',
  'style.css',
  'data.js',
  'study_data.js',
  'avatar_data.js',
  'app.js',
  'manifest.json',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/icon-512-maskable.png',
  'icons/apple-touch-icon.png',
  'icons/favicon-32.png',
  'assets/hero-grammar.png',
  'assets/card-preview.png',
  'assets/card-special.png',
  'assets/player-stage.png',
  /* 꾸미기 캐릭터 10종 × 의상 10벌(100) + 가방 6 + 펫 6 = 112장 (avatar_data.js · 풀 옷장 2026-12-28) */
  'assets/avatar/b1_base.webp',
  'assets/avatar/b1_school_v.webp',
  'assets/avatar/b1_hero_v.webp',
  'assets/avatar/b1_galaxy_v.webp',
  'assets/avatar/b1_street.webp',
  'assets/avatar/b1_marine.webp',
  'assets/avatar/b1_neon_hood.webp',
  'assets/avatar/b1_royal_rose.webp',
  'assets/avatar/b1_angel_gold.webp',
  'assets/avatar/b1_wizard.webp',
  'assets/avatar/b2_base.webp',
  'assets/avatar/b2_school_v.webp',
  'assets/avatar/b2_hero_v.webp',
  'assets/avatar/b2_galaxy_v.webp',
  'assets/avatar/b2_street.webp',
  'assets/avatar/b2_marine.webp',
  'assets/avatar/b2_neon_hood.webp',
  'assets/avatar/b2_royal_rose.webp',
  'assets/avatar/b2_angel_gold.webp',
  'assets/avatar/b2_wizard.webp',
  'assets/avatar/b3_base.webp',
  'assets/avatar/b3_school_v.webp',
  'assets/avatar/b3_hero_v.webp',
  'assets/avatar/b3_galaxy_v.webp',
  'assets/avatar/b3_street.webp',
  'assets/avatar/b3_marine.webp',
  'assets/avatar/b3_neon_hood.webp',
  'assets/avatar/b3_royal_rose.webp',
  'assets/avatar/b3_angel_gold.webp',
  'assets/avatar/b3_wizard.webp',
  'assets/avatar/b4_base.webp',
  'assets/avatar/b4_school_v.webp',
  'assets/avatar/b4_hero_v.webp',
  'assets/avatar/b4_galaxy_v.webp',
  'assets/avatar/b4_street.webp',
  'assets/avatar/b4_marine.webp',
  'assets/avatar/b4_neon_hood.webp',
  'assets/avatar/b4_royal_rose.webp',
  'assets/avatar/b4_angel_gold.webp',
  'assets/avatar/b4_wizard.webp',
  'assets/avatar/b5_base.webp',
  'assets/avatar/b5_school_v.webp',
  'assets/avatar/b5_hero_v.webp',
  'assets/avatar/b5_galaxy_v.webp',
  'assets/avatar/b5_street.webp',
  'assets/avatar/b5_marine.webp',
  'assets/avatar/b5_neon_hood.webp',
  'assets/avatar/b5_royal_rose.webp',
  'assets/avatar/b5_angel_gold.webp',
  'assets/avatar/b5_wizard.webp',
  'assets/avatar/g1_base.webp',
  'assets/avatar/g1_school_v.webp',
  'assets/avatar/g1_hero_v.webp',
  'assets/avatar/g1_galaxy_v.webp',
  'assets/avatar/g1_street.webp',
  'assets/avatar/g1_marine.webp',
  'assets/avatar/g1_neon_hood.webp',
  'assets/avatar/g1_royal_rose.webp',
  'assets/avatar/g1_angel_gold.webp',
  'assets/avatar/g1_wizard.webp',
  'assets/avatar/g2_base.webp',
  'assets/avatar/g2_school_v.webp',
  'assets/avatar/g2_hero_v.webp',
  'assets/avatar/g2_galaxy_v.webp',
  'assets/avatar/g2_street.webp',
  'assets/avatar/g2_marine.webp',
  'assets/avatar/g2_neon_hood.webp',
  'assets/avatar/g2_royal_rose.webp',
  'assets/avatar/g2_angel_gold.webp',
  'assets/avatar/g2_wizard.webp',
  'assets/avatar/g3_base.webp',
  'assets/avatar/g3_school_v.webp',
  'assets/avatar/g3_hero_v.webp',
  'assets/avatar/g3_galaxy_v.webp',
  'assets/avatar/g3_street.webp',
  'assets/avatar/g3_marine.webp',
  'assets/avatar/g3_neon_hood.webp',
  'assets/avatar/g3_royal_rose.webp',
  'assets/avatar/g3_angel_gold.webp',
  'assets/avatar/g3_wizard.webp',
  'assets/avatar/g4_base.webp',
  'assets/avatar/g4_school_v.webp',
  'assets/avatar/g4_hero_v.webp',
  'assets/avatar/g4_galaxy_v.webp',
  'assets/avatar/g4_street.webp',
  'assets/avatar/g4_marine.webp',
  'assets/avatar/g4_neon_hood.webp',
  'assets/avatar/g4_royal_rose.webp',
  'assets/avatar/g4_angel_gold.webp',
  'assets/avatar/g4_wizard.webp',
  'assets/avatar/g5_base.webp',
  'assets/avatar/g5_school_v.webp',
  'assets/avatar/g5_hero_v.webp',
  'assets/avatar/g5_galaxy_v.webp',
  'assets/avatar/g5_street.webp',
  'assets/avatar/g5_marine.webp',
  'assets/avatar/g5_neon_hood.webp',
  'assets/avatar/g5_royal_rose.webp',
  'assets/avatar/g5_angel_gold.webp',
  'assets/avatar/g5_wizard.webp',
  'assets/avatar/bag_1.webp',
  'assets/avatar/bag_2.webp',
  'assets/avatar/bag_3.webp',
  'assets/avatar/bag_4.webp',
  'assets/avatar/bag_5.webp',
  'assets/avatar/bag_6.webp',
  'assets/avatar/pet_1.webp',
  'assets/avatar/pet_2.webp',
  'assets/avatar/pet_3.webp',
  'assets/avatar/pet_4.webp',
  'assets/avatar/pet_5.webp',
  'assets/avatar/pet_6.webp'
];

var NETWORK_FIRST_FILES = ['index.html', 'style.css', 'data.js', 'study_data.js', 'avatar_data.js', 'app.js', 'manifest.json'];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE_VERSION).then(function (cache) {
      return cache.addAll(CORE);
    }).then(function () {
      return self.skipWaiting();
    })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (key) {
        if (key.indexOf(CACHE_PREFIX) === 0 && key !== CACHE_VERSION) return caches.delete(key);
        return null;
      }));
    }).then(function () {
      return self.clients.claim();
    })
  );
});

function isNetworkFirst(url) {
  var scopePath = new URL('./', self.location.href).pathname;
  var rel = url.pathname.indexOf(scopePath) === 0 ? url.pathname.slice(scopePath.length) : url.pathname;
  if (rel === '') return true;
  return NETWORK_FIRST_FILES.indexOf(rel) !== -1;
}

self.addEventListener('fetch', function (event) {
  var req = event.request;
  if (req.method !== 'GET') return;
  if (req.headers.has('range')) return; /* 영상 조각 요청은 그대로 통과 */

  var url;
  try { url = new URL(req.url); } catch (e) { return; }
  if (url.origin !== self.location.origin) return; /* R2 등 외부 출처는 건드리지 않음 */

  /* 페이지 이동: 네트워크 우선 → 실패하면 캐시한 index.html */
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req).then(function (res) {
        if (res && res.ok) {
          var copy = res.clone();
          caches.open(CACHE_VERSION).then(function (cache) { cache.put('index.html', copy); });
        }
        return res;
      }).catch(function () {
        return caches.match('index.html').then(function (hit) {
          return hit || caches.match('./');
        });
      })
    );
    return;
  }

  /* 핵심 파일: 네트워크 우선 → 실패하면 캐시 */
  if (isNetworkFirst(url)) {
    event.respondWith(
      fetch(req).then(function (res) {
        if (res && res.ok) {
          var copy = res.clone();
          caches.open(CACHE_VERSION).then(function (cache) { cache.put(req, copy); });
        }
        return res;
      }).catch(function () {
        return caches.match(req, { ignoreSearch: true }).then(function (hit) {
          return hit || Response.error();
        });
      })
    );
    return;
  }

  /* 그 밖의 같은 출처 GET: 캐시 우선 + 백그라운드 갱신 */
  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then(function (hit) {
      var update = fetch(req).then(function (res) {
        if (res && res.ok) {
          var copy = res.clone();
          caches.open(CACHE_VERSION).then(function (cache) { cache.put(req, copy); });
        }
        return res;
      }).catch(function () {
        return hit || Response.error();
      });
      return hit || update;
    })
  );
});
