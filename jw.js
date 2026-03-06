const CACHE_NAME = 'card-game-v1';
// Добавь сюда имена всех своих картинок
const ASSETS = [
  './',
  './index.html',
  './Packcards.png',
  './dusty_spirit.png',
  './broken_drone.png',
  './forest_observer.png',
  './cracked_golem.png',
  './lost_shadow.png',
  './stone_guardian.png',
  './poisonous_slug.png',
  './bone_scout.png',
  './dark_thief.png',
  './fire_bug.png',
  './swamp_beast.png',
  './ice_skeleton.png'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)));
});

self.addEventListener('fetch', (e) => {
  e.respondWith(caches.match(e.request).then((res) => res || fetch(e.request)));
});