/* Ninon vs Malo : la page se met toujours à jour (réseau d'abord) et marche hors ligne en solo */
const C='nvm-v1';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png']).catch(()=>{})))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url);
 if(r.method!=='GET'||u.origin!==location.origin)return;
 const page=r.mode==='navigate'||u.pathname.endsWith('.html')||u.pathname.endsWith('/');
 if(page){e.respondWith(fetch(r.url,{cache:'no-store'}).then(x=>{if(x.ok){const y=x.clone();caches.open(C).then(c=>c.put('./index.html',y))}return x}).catch(()=>caches.match('./index.html')));return}
 e.respondWith(caches.match(r).then(m=>m||fetch(r).then(x=>{if(x.ok){const y=x.clone();caches.open(C).then(c=>c.put(r,y))}return x})));
});
