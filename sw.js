const CACHE='thesaurus-v2',DATA='thesaurus-data-v1';
const FILES=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(Promise.all([
 caches.open(CACHE).then(c=>c.addAll(FILES)),
 caches.open(DATA).then(async c=>{if(await c.match('data.bin'))return;const old=await caches.match('data.bin');old?await c.put('data.bin',old):await c.add('data.bin')})
]).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==CACHE&&n!==DATA).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
 e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).catch(()=>caches.match('index.html'))))});
