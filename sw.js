const C='repertorio-1',F=['./','index.html','jspdf.umd.min.js','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('repertorio-')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
// abre do aparelho na hora e atualiza por trás quando há internet
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(caches.open(C).then(async c=>{const h=await c.match(e.request,{ignoreSearch:true})||(e.request.mode==='navigate'?await c.match('index.html'):null);
    const n=fetch(e.request).then(r=>{if(r.ok)c.put(e.request,r.clone());return r});if(h){e.waitUntil(n.catch(()=>{}));return h}return n}))});
