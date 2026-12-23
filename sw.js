// Offline mode: try the internet first, fall back to the last saved copy
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);
if(e.request.method!="GET"||(u.origin!=location.origin&&u.host!="api.ftcscout.org"))return;
e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open("ftci").then(k=>k.put(e.request,c)))}return r}).catch(async()=>(await caches.match(e.request))||Response.error()))});
