/* önce internetten yeni sürüm; internet yoksa ya da 4 saniyede gelmezse telefondaki kopya */
const C='yapimci-2efebf4cc3',L=['./','manifest.webmanifest','simge-180.png','simge-192.png','simge-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(L.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('yapimci-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
 if(r.mode==='navigate'){e.respondWith((async()=>{const c=await caches.open(C),eski=await c.match('./'),yeni=fetch(r.url,{cache:'no-cache'}).then(x=>{if(x.ok)c.put('./',x.clone());return x});if(!eski)return yeni;yeni.catch(()=>{});return Promise.race([yeni.catch(()=>eski),new Promise(o=>setTimeout(()=>o(eski),4000))])})());return}
 if(u.origin===location.origin||/^fonts\.(googleapis|gstatic)\.com$/.test(u.host))e.respondWith(caches.match(r).then(x=>x||fetch(r).then(y=>{if(y.ok){const k=y.clone();caches.open(C).then(c=>c.put(r,k))}return y})))});
