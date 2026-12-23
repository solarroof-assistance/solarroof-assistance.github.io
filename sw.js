// Solar Roof Beta V.01 service worker: offline copy of this site's own files. Same-origin GET only; nothing is sent anywhere.
// Never touches the 'solar-roof-lock' cache (home lock record) — only caches named solar-roof-app-*.
const V='solar-roof-app-13f3c3112a'; // build_brand_site.sh stamps this from the page content, so every release drops the old saved page
const PRE=['./','index.html','report_sample.html','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(PRE.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('solar-roof-app-')&&k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);
 if(r.method!=='GET'||u.origin!==location.origin||u.pathname.includes('__solar_house_lock__'))return;
 if(r.mode==='navigate'){ // network first so updates show; cached copy when offline
  // ...but on slow mobile wait at most 3 s, then show the saved copy (the fresh one is still saved for next time)
  const net=fetch(r).then(res=>{const c=res.clone();caches.open(V).then(x=>x.put(r,c));return res});
  const saved=()=>caches.match(r).then(m=>m||caches.match('./'));
  const slow=new Promise(ok=>setTimeout(ok,3000)).then(saved).then(m=>m||net);
  e.respondWith(Promise.race([net.catch(()=>saved().then(m=>m||Promise.reject(new Error('offline')))),slow]));return}
 e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok){const c=res.clone();caches.open(V).then(x=>x.put(r,c))}return res})))});
