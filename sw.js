const C='drink-stock-v13';
const A=['./index.html','./manifest.webmanifest?v=13','./icon-v10-192.png','./icon-v10-512.png'];
const shell=new URL('./index.html',self.registration.scope).href;
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(C);await c.addAll(A.map(u=>new Request(u,{cache:'reload'})));await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{await Promise.all((await caches.keys()).filter(x=>x.startsWith('drink-stock-')&&x!==C).map(x=>caches.delete(x)));await self.clients.claim()})()));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(e.request.method!=='GET'||u.origin!==self.location.origin)return;
 if(e.request.mode==='navigate'){
  e.respondWith((async()=>{const c=await caches.open(C);try{const r=await fetch(e.request,{cache:'no-store'});if(!r.ok)throw Error('HTTP '+r.status);if(!u.search&&!u.hash&&r.headers.get('content-type')?.includes('text/html')){try{await c.put(shell,r.clone())}catch{}}return r}catch{ return (await c.match(shell))||Response.error()}})());return;
 }
 e.respondWith((async()=>{const c=await caches.open(C);return (await c.match(e.request))||fetch(e.request)})());
});
