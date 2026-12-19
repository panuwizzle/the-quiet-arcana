// Bump this version whenever the app, meanings, icons, or cards change.
const CACHE_PREFIX = 'quiet-arcana-';
const CACHE_NAME = CACHE_PREFIX + 'v1';
const ASSETS = [
  "./",
  "./index.html",
  "./card-meanings.json",
  "./manifest.webmanifest",
  "./pwa.js",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/apple-touch-icon.png",
  "./Cards/00-TheFool.jpg",
  "./Cards/01-TheMagician.jpg",
  "./Cards/02-TheHighPriestess.jpg",
  "./Cards/03-TheEmpress.jpg",
  "./Cards/04-TheEmperor.jpg",
  "./Cards/05-TheHierophant.jpg",
  "./Cards/06-TheLovers.jpg",
  "./Cards/07-TheChariot.jpg",
  "./Cards/08-Strength.jpg",
  "./Cards/09-TheHermit.jpg",
  "./Cards/10-WheelOfFortune.jpg",
  "./Cards/11-Justice.jpg",
  "./Cards/12-TheHangedMan.jpg",
  "./Cards/13-Death.jpg",
  "./Cards/14-Temperance.jpg",
  "./Cards/15-TheDevil.jpg",
  "./Cards/16-TheTower.jpg",
  "./Cards/17-TheStar.jpg",
  "./Cards/18-TheMoon.jpg",
  "./Cards/19-TheSun.jpg",
  "./Cards/20-Judgement.jpg",
  "./Cards/21-TheWorld.jpg",
  "./Cards/CardBacks.jpg",
  "./Cards/Cups01.jpg",
  "./Cards/Cups02.jpg",
  "./Cards/Cups03.jpg",
  "./Cards/Cups04.jpg",
  "./Cards/Cups05.jpg",
  "./Cards/Cups06.jpg",
  "./Cards/Cups07.jpg",
  "./Cards/Cups08.jpg",
  "./Cards/Cups09.jpg",
  "./Cards/Cups10.jpg",
  "./Cards/Cups11.jpg",
  "./Cards/Cups12.jpg",
  "./Cards/Cups13.jpg",
  "./Cards/Cups14.jpg",
  "./Cards/Pentacles01.jpg",
  "./Cards/Pentacles02.jpg",
  "./Cards/Pentacles03.jpg",
  "./Cards/Pentacles04.jpg",
  "./Cards/Pentacles05.jpg",
  "./Cards/Pentacles06.jpg",
  "./Cards/Pentacles07.jpg",
  "./Cards/Pentacles08.jpg",
  "./Cards/Pentacles09.jpg",
  "./Cards/Pentacles10.jpg",
  "./Cards/Pentacles11.jpg",
  "./Cards/Pentacles12.jpg",
  "./Cards/Pentacles13.jpg",
  "./Cards/Pentacles14.jpg",
  "./Cards/Swords01.jpg",
  "./Cards/Swords02.jpg",
  "./Cards/Swords03.jpg",
  "./Cards/Swords04.jpg",
  "./Cards/Swords05.jpg",
  "./Cards/Swords06.jpg",
  "./Cards/Swords07.jpg",
  "./Cards/Swords08.jpg",
  "./Cards/Swords09.jpg",
  "./Cards/Swords10.jpg",
  "./Cards/Swords11.jpg",
  "./Cards/Swords12.jpg",
  "./Cards/Swords13.jpg",
  "./Cards/Swords14.jpg",
  "./Cards/Wands01.jpg",
  "./Cards/Wands02.jpg",
  "./Cards/Wands03.jpg",
  "./Cards/Wands04.jpg",
  "./Cards/Wands05.jpg",
  "./Cards/Wands06.jpg",
  "./Cards/Wands07.jpg",
  "./Cards/Wands08.jpg",
  "./Cards/Wands09.jpg",
  "./Cards/Wands10.jpg",
  "./Cards/Wands11.jpg",
  "./Cards/Wands12.jpg",
  "./Cards/Wands13.jpg",
  "./Cards/Wands14.jpg"
];
const urls = ASSETS.map(path => new URL(path, self.registration.scope).href);

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    // A failed download prevents activation and the offline-ready signal.
    await cache.addAll(urls.map(url => new Request(url, {cache: 'reload'})));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const name of await caches.keys()) {
      if (name.startsWith(CACHE_PREFIX) && name !== CACHE_NAME) await caches.delete(name);
    }
    await self.clients.claim();
  })());
});

self.addEventListener('message', event => {
  if (event.data?.type !== 'CHECK_OFFLINE' || !event.ports[0]) return;
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    const entries = await Promise.all(urls.map(url => cache.match(url)));
    event.ports[0].postMessage({ready: entries.every(Boolean)});
  })());
});

self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);
  if (event.request.method !== 'GET' || !url.href.startsWith(self.registration.scope)) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(event.request, {ignoreSearch: true});
    if (cached) return cached;
    return fetch(event.request);
  })());
});
