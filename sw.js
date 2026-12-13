/* Bake Boss - offline service worker. Change V whenever you upload a new version. */
const V='bb-v7',FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k!==V)await caches.delete(k);
 await self.clients.claim();
 for(const c of await self.clients.matchAll({includeUncontrolled:true}))c.postMessage('offline-ready')})())});
self.addEventListener('fetch',e=>{const r=e.request;
 if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 e.respondWith((async()=>{
  const c=await caches.open(V),key=r.mode==='navigate'?'./index.html':r,hit=await c.match(key,{ignoreSearch:true});
  const net=fetch(r).then(res=>{if(res&&res.ok)c.put(key,res.clone());return res}).catch(()=>null);
  if(hit){e.waitUntil(net);return hit}
  const res=await net;return res||new Response('Offline',{status:503,headers:{'Content-Type':'text/plain'}})})())});
self.addEventListener('notificationclick',e=>{e.notification.close();
 e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{for(const c of l){if('focus' in c)return c.focus()}return self.clients.openWindow('./index.html')}))});
