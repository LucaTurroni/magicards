// La versione si cambia in version.js, non qui.
importScripts('version.js');
const V='magicard-'+self.VERSION;
const R=['A','2','3','4','5','6','7','8','9','10','J','Q','K'];
const FILES=['./','index.html','version.js','manifest.webmanifest','logo-192.png','logo-512.png','logo-maskable-512.png',
  ...['H','D','C','S'].flatMap(s=>R.map(r=>`cards/${r}${s}.webp`))];
// 'no-cache' chiede sempre al server se il file è cambiato: niente copie vecchie.
self.addEventListener('install',e=>e.waitUntil(caches.open(V)
  .then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'no-cache'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys()
  .then(k=>Promise.all(k.filter(x=>/^(magicard|tredici)-/.test(x)&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method==='GET')
  e.respondWith(caches.open(V).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
