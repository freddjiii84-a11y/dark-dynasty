// keeps a copy of the game on the phone, so its icon opens even when the server is off
const C='dd37',F=['./','app.js','three.min.js','mirror.js','icon-192.png','icon-180.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C).map(n=>caches.delete(n)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||/^\/(ws|info|find|here|qr|online)/.test(u.pathname))return;const key=e.request.mode==='navigate'?'./':e.request;
e.respondWith(caches.open(C).then(async c=>{const net=fetch(e.request).then(r=>{if(r.ok)c.put(key,r.clone());return r}),old=await c.match(key);if(!old)return net;net.catch(()=>{});return Promise.race([net.catch(()=>old).then(r=>r.ok?r:old),new Promise(r=>setTimeout(()=>r(old),2500))])}))});
