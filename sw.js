const cacheName='bana-menu-app-v1';
self.addEventListener('install',e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(['./','./icon-192.png','./icon-512.png','./manifest.webmanifest'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET'||!r.url.startsWith(self.registration.scope))return;
 const key=r.mode==='navigate'?self.registration.scope:r;
 e.respondWith(fetch(r).then(res=>{if(res.ok){const copy=res.clone();caches.open(cacheName).then(c=>c.put(key,copy)).catch(()=>{})}return res}).catch(async()=>await (await caches.open(cacheName)).match(key)||Response.error()))
});