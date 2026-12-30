// Network first, so your GitHub edits show up; cache is the offline fallback.
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
e.respondWith(fetch(e.request).then(r=>{const copy=r.clone();caches.open('fc360').then(c=>c.put(e.request,copy));return r}).catch(()=>caches.match(e.request)))});
