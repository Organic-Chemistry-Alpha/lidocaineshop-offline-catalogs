'use strict';
const base=self.registration.scope;
const shelf='oca-public-reader-shell:'+base+':2026-12-15-r1';
const assets=['index.html','app.css','reader.js','app.webmanifest','icon-192.png','icon-512.png','icon-180.png'];
self.addEventListener('install', e=>e.waitUntil(caches.open(shelf).then(c=>c.addAll(assets.map(s=>new URL(s,base).href))).then(()=>self.skipWaiting())));
self.addEventListener('activate', e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==self.location.origin||!u.href.startsWith(base))return;
  let p=u.pathname.slice(new URL(base).pathname.length);
  if(p==='')p='index.html';
  if(assets.indexOf(p)>=0)e.respondWith(caches.open(shelf).then(c=>c.match(base+p)).then(r=>r||fetch(e.request)));
});
