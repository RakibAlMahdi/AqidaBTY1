const prefix='aqida-bty1-shell-',build=prefix+'chapters-2'
const files=['index.html','app.webmanifest','aqida-180.png','aqida-192.png','aqida-512.png']
self.addEventListener('install',e=>e.waitUntil(caches.open(build).then(c=>c.addAll(files.map(x=>new Request(x,{cache:'reload'})))).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==build).map(k=>caches.delete(k)))).then(()=>self.clients.claim())))
self.addEventListener('fetch',e=>{
 const r=e.request,base=self.registration.scope
 if(r.method!=='GET'||!r.url.startsWith(base))return
 const path=r.url.slice(base.length).split('?')[0]||'index.html'
 if(!files.includes(path))return
 e.respondWith(caches.open(build).then(async c=>(await c.match(path))||fetch(r)))
})
