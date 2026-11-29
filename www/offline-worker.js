/* global PATHFINDER_OFFLINE */
importScripts('./offline-inventory.js');
const {revision,files}=PATHFINDER_OFFLINE;
const scope=new URL(self.registration.scope);
const prefix='pathfinder-www:'+scope.href+':';
const cacheName=prefix+revision;
const urls=files.map(path=>new URL(path,scope).href);
const known=new Set(urls);
const entry=new URL('index.html',scope).href;

self.addEventListener('install',event=>{
  event.waitUntil((async()=>{
    const cache=await caches.open(cacheName);
    try{
      for(let i=0;i<urls.length;i+=8){
        await cache.addAll(urls.slice(i,i+8).map(url=>new Request(url,{cache:'reload'})));
      }
    }catch(error){
      await caches.delete(cacheName);
      throw error;
    }
  })());
});

self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    await Promise.all((await caches.keys()).filter(key=>key.startsWith(prefix)&&key!==cacheName)
      .map(key=>caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch',event=>{
  const request=event.request;
  if(request.method!=='GET')return;
  const url=new URL(request.url);
  const isEntry=request.mode==='navigate'&&url.origin===scope.origin&&
    [scope.pathname,new URL(entry).pathname].includes(url.pathname);
  if(!isEntry&&!known.has(url.href))return;
  event.respondWith((async()=>{
    const current=await caches.open(cacheName);
    return (await current.match(isEntry?entry:request))||fetch(request);
  })());
});
