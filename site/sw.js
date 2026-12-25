// Qatarlar service worker
const C='qatarlar-6385416c';
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
const put=(r,res)=>{if(res&&res.ok){const c=res.clone();caches.open(C).then(x=>x.put(r,c))}return res};
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin||u.pathname.startsWith('/api/'))return;
 if(u.search.includes('v=')||/\/(fonts|ads)\/|icon/.test(u.pathname)){e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>put(r,res))));return}
 if(r.mode==='navigate'){e.respondWith(new Promise(ok=>{let done=false;const fin=x=>{if(!done&&x){done=true;ok(x)}};
  const t=setTimeout(()=>caches.match(r).then(fin),3000);
  fetch(r).then(res=>{clearTimeout(t);fin(put(r,res))}).catch(()=>caches.match(r).then(m=>{clearTimeout(t);fin(m||Response.error())}))}));return}
 e.respondWith(fetch(r).then(res=>put(r,res)).catch(()=>caches.match(r)))});
