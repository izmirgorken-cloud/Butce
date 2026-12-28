const C='butce-v3',F=['./','index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('butce-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
// Once kayitli kopya acilir; yenisi arka planda indirilir ve sonraki acilista gorunur
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
const net=fetch(e.request.url,{cache:'no-cache'}).then(async r=>{if(r.ok){const c=await caches.open(C);await c.put(e.request,r.clone())}return r});
e.waitUntil(net.catch(()=>{}));
e.respondWith(caches.match(e.request,{ignoreSearch:true,cacheName:C}).then(hit=>hit||net))});
