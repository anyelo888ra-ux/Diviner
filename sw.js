const CACHE="diviner-shell-v3";
const FILES=[
 "./","./index.html","./loading.html","./play.html","./characters.html","./submit.html","./settings.html","./dashboard.html","./about.html","./404.html",
 "./manifest.json",
 "./css/core.css","./css/menu.css","./css/dashboard.css","./css/game.css","./css/about.css","./css/responsive.css",
 "./assets/branding/logo.svg","./assets/branding/favicon.svg","./assets/mascot/idle.svg","./assets/mascot/thinking.svg","./assets/mascot/fallback.svg",
 "./js/app.js","./js/loading.js","./js/pages/dashboard.js","./js/pages/play.js","./js/pages/characters.js","./js/utils/character-image.js",
 "./js/data/local-database.js","./js/engine/engine.js","./js/engine/probability.js","./js/engine/question-selector.js","./js/engine/candidate-ranking.js",
 "./data/characters.json","./data/questions.json","./data/categories.json"
];
self.addEventListener("install",event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES))));
self.addEventListener("activate",event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key!==CACHE).map(key=>caches.delete(key))))));
self.addEventListener("fetch",event=>{
 if(event.request.method!=="GET")return;
 event.respondWith(caches.match(event.request).then(cached=>cached||fetch(event.request).then(response=>{
  if(response.ok&&new URL(event.request.url).origin===self.location.origin){const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(event.request,copy));}
  return response;
 })));
});