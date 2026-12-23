/* trang: ưu tiên mạng để luôn có bản mới; giọng đọc và ảnh: ưu tiên bản đã lưu, để học được khi mất mạng */
const V="1acc73d4",SHELL="shell-"+V,AUD="audio-e0477cbb";
const FILES=["./","audio/index.json","app-tranh.webp","thanh-hero1.webp","rec-worklet.js","manifest.webmanifest","icon-192.png?v=3","apple-touch-icon.png?v=3"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(SHELL).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:"reload"})))).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==SHELL&&x!==AUD&&x!=="fonts").map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
 const r=e.request,u=new URL(r.url);if(r.method!=="GET")return;
 if(/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){e.respondWith(first("fonts",r));return}
 if(u.origin!==location.origin||/version\.json$/.test(u.pathname))return;
 if(r.mode==="navigate"){e.respondWith(fetch(u.href,{cache:"no-cache",credentials:"same-origin"}).then(x=>{if(x.ok){const y=x.clone();e.waitUntil(caches.open(SHELL).then(c=>c.put("./",y)))}return x}).catch(()=>caches.match("./",{cacheName:SHELL})));return}
 e.respondWith(/\.mp3$/.test(u.pathname)?first(AUD,r):first(SHELL,r));
});
async function first(n,r){const c=await caches.open(n),h=await c.match(r);if(h)return h;const x=await fetch(r);if(x.status===200||x.type==="opaque")c.put(r,x.clone()).catch(()=>{});return x}
