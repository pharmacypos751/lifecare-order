const C='lifecare';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','manifest.webmanifest','icon-192.png','products.json','photos.js'])))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
/* pehle internet se naya, internet na ho to saved copy */
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||!r.url.startsWith(self.location.origin))return;
e.respondWith(fetch(r.url,{cache:'no-cache'}).then(n=>{if(n.ok){const k=n.clone();e.waitUntil(caches.open(C).then(c=>c.put(r,k)))}return n}).catch(()=>caches.match(r,{ignoreSearch:true})))});
