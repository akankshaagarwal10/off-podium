/* the game moved to ../play/. This keeps only the small page that forwards there, so an old home screen icon still works without internet */
self.addEventListener('install',e=>e.waitUntil(caches.open('mybuddy-forward').then(c=>c.add(new Request('./',{cache:'reload'}))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.mode==='navigate')e.respondWith(fetch(e.request).catch(()=>caches.open('mybuddy-forward').then(c=>c.match('./'))))});
