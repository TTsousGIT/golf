const V='golf-1e493d7c',F=['./','manifest.webmanifest','icon-180.png','idf.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('golf-')&&n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
/* la page vient d'abord du téléphone, pour s'ouvrir sans réseau ; les serveurs de cartes ne sont pas interceptés */
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(caches.match(e.request.mode==='navigate'?'./':e.request).then(r=>r||fetch(e.request)))});
