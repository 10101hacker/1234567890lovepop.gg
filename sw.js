// Cache the public application shell only, not searches, API responses or media.
const ROOT = new URL(self.registration.scope);
const PREFIX = 'batcher-shell:' + ROOT.pathname + ':';
const CACHE = PREFIX + '0.7.1';
const SHELL = ['index.html','manifest.webmanifest','icon.svg'].map(p=>new URL(p,ROOT).href);
self.addEventListener('install', event => event.waitUntil((async()=>{
  const cache = await caches.open(CACHE);
  await cache.addAll(SHELL.map(url=>new Request(url,{cache:'reload'})));
  await self.skipWaiting();
})()));
self.addEventListener('activate', event => event.waitUntil((async()=>{
  await Promise.all((await caches.keys()).filter(key=>key.startsWith(PREFIX)&&key!==CACHE).map(key=>caches.delete(key)));
  await self.clients.claim();
})()));
self.addEventListener('fetch', event => {
  const req=event.request, url=new URL(req.url);
  if(req.method!=='GET'||url.origin!==ROOT.origin) return;
  const rootNavigation=req.mode==='navigate'&&(url.pathname===ROOT.pathname||url.pathname===new URL('index.html',ROOT).pathname);
  if(rootNavigation){
    event.respondWith(fetch(req).catch(async()=> (await caches.open(CACHE)).match(SHELL[0])));
    return;
  }
  if(!SHELL.includes(url.href)) return;
  event.respondWith((async()=>{const cache=await caches.open(CACHE);return (await cache.match(req))||fetch(req);})());
});
