// Cambia il numero di versione quando modifichi i file.
const V='tredici-1';
const R=['A','2','3','4','5','6','7','8','9','10','J','Q','K'];
const FILES=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png',
  ...['H','D','C','S'].flatMap(s=>R.map(r=>`cards/${r}${s}.webp`))];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys()
  .then(k=>Promise.all(k.filter(x=>x.startsWith('tredici-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method==='GET')
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});
