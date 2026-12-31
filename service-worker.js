const V='kwc-1.2.0',F=['./','index.html','css/style.css','js/app.js','js/extra.js','js/fitur.js','manifest.json','assets/splash.webp','assets/hero.webp','assets/icon-192.png','assets/icon-512.png'];
oninstall=e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F)).then(()=>skipWaiting()));
onactivate=e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim()));
onfetch=e=>e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)));
