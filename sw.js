const V="pos-pc-ef2efa2822";
const FILES=["apple-touch-icon.png", "assets/a4Invoice-DTpJVgnt.js", "assets/esm-C-zcsL2t.js", "assets/esm-CUCkPzA3.js", "assets/esm-m6DJ3bpB.js", "assets/index-CxY8akxq.js", "assets/index-DzeVBVOl.css", "assets/web-BGFiWgW6.js", "assets/web-BtlTZjzb.js", "assets/web-DK4IF7sM.js", "icon-192.png", "icon-512.png", "index.html", "manifest.webmanifest"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(["./"].concat(FILES))).then(()=>self.skipWaiting()));});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));});
self.addEventListener("fetch",e=>{
  const r=e.request; if(r.method!=="GET")return;
  const u=new URL(r.url); if(u.origin!==location.origin)return;
  if(r.mode==="navigate"){e.respondWith(caches.match("./index.html").then(c=>c||fetch(r)).catch(()=>caches.match("./index.html")));return;}
  e.respondWith(caches.match(r,{ignoreSearch:true}).then(c=>c||fetch(r).then(x=>{if(x&&x.status===200){const y=x.clone();caches.open(V).then(c=>c.put(r,y));}return x;})));
});
