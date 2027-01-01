const VERSION='v12';
const CACHE='shell-cove-'+VERSION;
const FILES=['./','index.html','manifest.json','fonts/baloo-2-latin-600-normal.woff2','fonts/baloo-2-latin-800-normal.woff2','icons/icon-180.png','icons/icon-192.png','icons/icon-512.png','chalo-india/icons/icon-512.png','i-spy-la/icons/icon-512.png'];
// character voices, one file per game
'menu num abc cove walk castle sky sand picnic'.split(' ').forEach(k=>FILES.push('audio/'+k+'.mp3'));
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>Promise.all(FILES.map(f=>fetch(f,{cache:'reload'}).then(r=>{if(r.ok)return c.put(f,r)}).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('shell-cove-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
const isPage=req=>req.mode==='navigate'||/\/(index\.html)?$/.test(new URL(req.url).pathname);
self.addEventListener('fetch',e=>{
 const req=e.request;if(req.method!=='GET')return;
 // Chalo India and I Spy L.A. have their own offline copies; only their menu pictures belong here
 if(/\/(chalo-india|i-spy-la)\//.test(new URL(req.url).pathname)&&!/icon-512\.png$/.test(req.url))return;
 if(isPage(req)){
  // network first: always get the newest game when online, saved copy when offline
  e.respondWith(fetch(req,{cache:'no-store'}).then(res=>{const copy=res.clone();caches.open(CACHE).then(c=>c.put('index.html',copy));return res}).catch(()=>caches.match('index.html').then(r=>r||caches.match('./'))));
  return;
 }
 e.respondWith(caches.match(req,{ignoreSearch:true}).then(r=>r||fetch(req).then(res=>{const copy=res.clone();caches.open(CACHE).then(c=>c.put(req,copy));return res})));
});
