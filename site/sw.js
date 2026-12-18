const CACHE='trustlens-v15';
const SHELL=['/','/pt/','/ja/','/ja/manifest.webmanifest','/app.css','/app.js','/analyzer.js','/ai-assist.js','/records.json','/manifest.webmanifest','/icons/icon-192.png','/icons/icon-512.png','/icons/maskable-192.png','/icons/maskable-512.png','/icons/apple-touch-icon.png','/offline','/offline.html','/pt/manifest.webmanifest'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.includes('/video/'))return;
  // records: network-first, cache fallback (fresh evidence when online)
  if(u.pathname.endsWith('records.json')){
    e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request)));
    return;
  }
  // app shell: cache-first, network update
  e.respondWith(caches.match(e.request).then(hit=>{
    const net=fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c))}return r}).catch(()=>hit||caches.match('/offline'));
    return hit||net;
  }));
});
