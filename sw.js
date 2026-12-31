const prefix='editorlab:'+self.registration.scope+'::';
self.addEventListener('message',event=>{
  if(event.data==='activate-update')event.waitUntil(self.skipWaiting());
});
const cacheName=prefix+'cab12313ba09d9f4';
const assets=["articles/foto/","articles/resume/","articles/portfolio/","services/video-editing/","services/resume/","services/portfolio/","links/","articles/","articles/j-cut/","articles/warna/","articles/audio/","creative-lab/resume-checklist/","creative-lab/portfolio-planner/","creative-lab/video-brief/","creative-lab/shot-list/","creative-lab/storyboard/","creative-lab/idea/","creative-lab/export-guide/","products/","services/","creative-lab/","daily/","about/","contact/","privacy/","terms/","creative-lab/colour-grading/","creative-lab/audio-demo/","creative-lab/lut-preview/","creative-lab/aspect-ratio/","creative-lab/storage-calculator/","creative-lab/video-compressor/","creative-lab/image-converter/","creative-lab/thumbnail-preview/","creative-lab/safe-zone/","creative-lab/colour-palette/","creative-lab/timecode/","creative-lab/slow-motion/","creative-lab/audio-trimmer/","creative-lab/metadata/","creative-lab/film-grain/","creator.js","creator.css","growth.js","growth-data.js","growth.css","launch.js","launch.css","favicon.png","apple-touch-icon.png","maskable.png","eclipse-small.webp","catalog.js","workspace.js","release.js","release.css","qr.js",'./','index.html','404.html','manifest.webmanifest','icon192.png','icon512.png','editorlab-icon.png',
'style.css','premium.css','v4.css','anton.woff2','manrope.woff2','app.js','daily.js','notes.js','content.js','lab.js','sample.js','tools.js','v4.js',
'eclipse.webp','city.webp','gold.webp','studio.webp','cards.webp','whatsapp.svg','instagram.svg','threads.svg','tiktok.svg','youtube.svg','facebook.svg'];
self.addEventListener('install',e=>e.waitUntil(caches.open(cacheName).then(cache=>cache.addAll(assets.map(path=>new Request(new URL(path,self.registration.scope),{cache:"reload"}))))));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  for(const key of await caches.keys())if(key.startsWith(prefix)&&key!==cacheName)await caches.delete(key);
  await clients.claim();
})()));
self.addEventListener('fetch',e=>{
  const r=e.request,url=new URL(r.url);
  if(r.method!=='GET'||!url.href.startsWith(self.registration.scope)||r.headers.has('Range'))return;
  e.respondWith((async()=>{
    const cache=await caches.open(cacheName);
    const hit=await cache.match(r,{ignoreSearch:true});
    if(hit)return hit;
    try{return await fetch(r)}catch{return r.mode==='navigate'?cache.match('404.html'):Response.error()}
  })());
});
