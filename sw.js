// Guarda la app en el teléfono para abrirla sin internet. Al cambiar archivos, subir VERSION.
const VERSION='domino-10';
const FILES=['./','manifest.webmanifest','logo.webp','emblema.webp','icono-180.png','icono-192.png','bebas.woff2','figtree.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('domino-')&&x!==VERSION).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  const key=e.request.mode==='navigate'?'./':e.request;
  e.respondWith(caches.match(key,{ignoreSearch:true}).then(r=>r||fetch(e.request)));
});
