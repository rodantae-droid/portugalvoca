const C='iberia-vocab-v2';
const A=['./','./index.html','./manifest.webmanifest','./audio-pt.json','./audio-es.json','./icon-192.png','./icon-512.png','./icon-maskable.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(A)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const page=r.mode==='navigate';
  e.respondWith((page?fetch(r).then(res=>{const c=res.clone();caches.open(C).then(x=>x.put('./index.html',c));return res}).catch(()=>caches.match('./index.html'))
    :caches.match(r).then(hit=>hit||fetch(r).then(res=>{if(res.ok||res.type==='opaque'){const c=res.clone();caches.open(C).then(x=>x.put(r,c))}return res}))));
});
