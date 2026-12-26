const cacheName='travel-pocket-26-v1'
self.addEventListener('install',e=>e.waitUntil(caches.open(cacheName).then(c=>c.add(new Request('./',{cache:'reload'}))).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))
self.addEventListener('fetch',e=>{
 const r=e.request
 if(!r.url.startsWith(self.registration.scope)||r.method!=='GET')return
 const path=r.url.slice(self.registration.scope.length).split(/[?#]/)[0]
 if(!/^(index\.html|\d\d\.bin)?$/.test(path))return
 e.respondWith((async()=>{
 const c=await caches.open(cacheName),key=path.endsWith('.bin')?r:'./'
 const hit=await c.match(key)
 if(!path.endsWith('.bin')){
   try {
     const fresh=await fetch(r,{cache:'no-cache'})
     if(fresh.ok){await c.put(key,fresh.clone()).catch(()=>{});return fresh}
     return hit||fresh
   }catch(err){if(hit)return hit;throw err}
 }
 if(hit)return hit
 const res=await fetch(r)
 if(res.ok)await c.put(key,res.clone()).catch(()=>{})
 return res
 })())
})
