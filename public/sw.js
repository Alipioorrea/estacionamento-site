const C='estac-v5-3d-arvore-51-52-esquerda';
const CORE=['/','/index.html','/icon.svg','/icon-192.png','/icon-512.png','/manifest.webmanifest',
  'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js'];
self.addEventListener('install',e=>{
  e.waitUntil(caches.open(C).then(c=>Promise.allSettled(CORE.map(u=>c.add(u)))));
  self.skipWaiting();
});
self.addEventListener('activate',e=>e.waitUntil(
  caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k))))
    .then(()=>clients.claim())
));
self.addEventListener('fetch',e=>{
  if(e.request.url.includes('/api/'))return;
  e.respondWith(
    fetch(e.request).then(r=>{
      const c=r.clone();
      caches.open(C).then(x=>x.put(e.request,c)).catch(()=>{});
      return r;
    }).catch(()=>caches.match(e.request))
  );
});
