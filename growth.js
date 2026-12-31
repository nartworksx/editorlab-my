(()=>{
const root=new URL('./',document.baseURI);
const live='https://nartworksx.github.io/editorlab-my/';
const wa='https://wa.me/60168582124';
function make(tag,parent,label,cls=''){
 const el=document.createElement(tag);if(cls)el.className=cls;
 if(label)el.textContent=t(label);if(parent)parent.append(el);return el;
}
function link(parent,label,url,cls=''){const a=make('a',parent,label,cls);a.href=url;return a}
function button(parent,label,fn,cls=''){const b=make('button',parent,label,cls);b.type='button';b.onclick=fn;return b}
function share(parent,title,url){
 button(parent,'Kongsi ↗|Share ↗',async()=>{
 try{if(navigator.share)await navigator.share({title:t(title),url});else{await navigator.clipboard.writeText(url);notify('Pautan disalin.|Link copied.')}}
 catch(e){if(e.name!=='AbortError')prompt(t('Salin pautan|Copy link'),url)}
 },'gShare');
}
const utilities=one('.utilities');
creatorSettings(utilities,make,button);
function qr(liveURL){
 const destination=typeof liveURL==='string'?liveURL:live;
 const dialog=make('dialog',document.body,'','policy gQR');
 make('h2',dialog,'EDITORLAB MY');const code=qrcode(0,'M');code.addData(destination);code.make();
 const n=code.getModuleCount(),c=make('canvas',dialog);c.width=c.height=(n+8)*18;
 const ctx=c.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,c.width,c.height);ctx.fillStyle='#100721';
 for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(code.isDark(i,j))ctx.fillRect((j+4)*18,(i+4)*18,18,18);
 make('p',dialog,destination);
 link(dialog,'Muat turun PNG|Download PNG',c.toDataURL(),'btn').download=destination===live?'EditorLab-MY-QR.png':'EditorLab-Bio-QR.png';
 button(dialog,'Tutup|Close',()=>dialog.close());dialog.onclose=()=>dialog.remove();dialog.showModal();
}
button(utilities,'Kod QR|QR code',qr);
link(one('.projectIntro'),'WhatsApp Terus ↗|Direct WhatsApp ↗',wa,'direct');
if(!onlineBuild)return;
creatorUI({make,link,button,live,share,qr});
link(utilities,'Link in Bio','links/');link(utilities,'Panduan|Guides','articles/');
const plans=growthPages.filter(p=>p[3]==='plan');
const guides=growthPages.filter(p=>p[3]==='read');
function grid(parent,rows){
 const list=make('div',parent,'','growthGrid');
 for(const row of rows){
  const a=link(list,'',row[0]+'/');make('strong',a,row[1]+' ↗');make('span',a,row[2]);
 }
}
all('#produk article').forEach((el,i)=>{
 const product=products[i],page=growthPages.find(p=>p[3]===product.kind);
 if(page){
  const anchor=el.querySelector('a'),row=make('div',el,'','gLinks');
  link(row,'Lihat servis|View service',page[0]+'/');row.append(anchor);
  share(row,product.title,live+page[0]+'/');
 }else if(product.type==='software')share(el.querySelector('.featureCopy .row')||el,product.title,product.home||product.url);
});
const hub=one('#growth');
if(hub)hub.replaceChildren();
if(route==='services')hub.hidden=true;
if(route==='creative-lab'||!route)toolDirectory({make,link,button,grid,plans,hub});
if(!route||route==='daily'){
 const host=make('div',one('#tips'),'','growth');
 make('h2',host,'Panduan Kreatif|Creative Guides');grid(host,guides.slice(0,3));link(host,'Semua panduan ↗|All guides ↗','articles/','direct');
}
if(growthPage){
 const [slug,name,desc,kind,...parts]=growthPage;
 const intro=one('.routeIntro');
 if(slug.startsWith('services/')){
  intro.classList.add('serviceIntro',kind);
  const actions=make('div',intro,'','gLinks');
  link(actions,'Dapatkan Sebut Harga|Get a Quote','contact/?service='+kind+'#projek','btn');
  link(actions,'WhatsApp Terus ↗|Direct WhatsApp ↗',wa+'?text='+encodeURIComponent(t('Hai EditorLab MY, saya ingin tahu tentang |Hi EditorLab MY, I would like to ask about ')+t(name)));
  share(actions,name,live+slug+'/');
  const preview=make('div',intro,'','serviceArt');
  preview.append(one('.art-'+kind).cloneNode(true));preview.setAttribute('aria-hidden','true');
  make('h2',hub,'Apa yang perlu disediakan?|What should I prepare?');make('p',hub,parts[0]);
  for(const [q,a,id] of site.faq.filter(f=>f[2]===kind||f[0].startsWith('Bagaimana nak dapatkan'))){
   const d=make('details',hub);make('summary',d,q);make('p',d,a);
  }
  for(const pack of site.packages?.[kind]||[]){
   if(pack.name&&pack.price&&!pack.hidden){make('h3',hub,pack.name);make('p',hub,pack.price)}
  }
  grid(hub,[plans[{video:2,resume:0,portfolio:1}[kind]]]);
  link(hub,'← Semua servis|← All services','services/','direct');
 }else if(kind==='plan'){planner(hub,slug.split('/')[1]);link(hub,'← Creative Lab','creative-lab/','direct')}
 else if(kind==='read'){
  hub.classList.add('reading');
  for(let i=0;i<parts.length;i+=2){make('h2',hub,parts[i]);make('p',hub,parts[i+1])}
  readingTools(hub,growthPage,make,button);share(hub,name,live+slug+'/');make('h2',hub,'Panduan berkaitan|Related guides');grid(hub,guides.filter(p=>p!==growthPage).sort((a,b)=>relatedRank(slug,b[0])-relatedRank(slug,a[0])).slice(0,2));link(hub,'← EditorLab Daily','daily/','direct');
 }else if(kind==='list'){grid(hub,guides);savedGuides(hub,guides,button)}
 else if(kind==='bio'){
  const img=make('img');img.alt='';img.src='icon192.png';intro.prepend(img);
  for(const [label,url] of [['EditorLab MY Studio',site.products[0].url],['Servis kreatif|Creative services','services/'],['Creative Lab','creative-lab/'],['EditorLab Daily','daily/'],['WhatsApp',wa],...Object.entries(site.social)])if(url)link(hub,label,url);
  enhanceBio(hub,{make,link,button,share,live,qr});
 }
}
if(site.comparisons?.length){
 const block=make('section',one('#extra'),'','block');
 make('h2',block,'Sebelum & selepas|Before & after');
 for(const item of site.comparisons){
  const pair=make('div',block,'','growthGrid');
  for(const [src,label] of [[item.before,'Sebelum|Before'],[item.after,'Selepas|After']]){
   const fig=make('figure',pair);const media=make(/\.(mp4|webm)$/i.test(src)?'video':'img',fig);media.src=src;media.controls=true;media.alt=t(label);make('figcaption',fig,label);
  }
 }
}
function planner(host,slug){
 const box=make('div',host,'','planner');
 function field(parent,label,type='text',options=[]){
  const wrap=make('label',parent,label);
  const input=make(type==='area'?'textarea':type==='select'?'select':'input',wrap);
  if(type==='select')options.forEach(o=>make('option',input,o));
  else if(type!=='area')input.type=type;
  if(type==='number'){input.min=1;input.value=3}
  if(type==='checkbox')wrap.className='check';
  input.maxLength=900;return input;
 }
 const result=make('pre',host,'','gOutput');result.setAttribute('aria-live','polite');
 const actions=make('div',host,'','gLinks');
 let render,frames=[],offset=0,addFrame,ready=false,persist;
 if(slug==='resume-checklist'){
  const items=['Jawatan sasaran jelas|Clear target role','Maklumat hubungan terkini|Contact details are current','Kemahiran relevan dengan iklan|Skills match the job','Pencapaian disokong contoh|Achievements have examples','Tarikh kerja konsisten|Consistent dates','Pautan boleh dibuka|Working links','Ejaan disemak|Spelling checked','PDF mudah dibaca di telefon|PDF reads well on mobile'];
  const checks=items.map(s=>field(box,s,'checkbox'));
  const progress=make('progress',box);progress.max=items.length;progress.setAttribute('aria-label',t('Kemajuan|Progress'));
  render=()=>{progress.value=checks.filter(c=>c.checked).length;return progress.value+' / '+items.length+' '+t('selesai|complete')+'\n'+items.map((s,i)=>(checks[i].checked?'✓ ':'○ ')+t(s)).join('\n')};
 }else if(slug==='export-guide'){
  const choice=field(box,'Format','select',['Reels / TikTok / Shorts','YouTube 16:9','Feed 4:5','Feed 1:1']);
  render=()=>choice.value+' · '+['1080 × 1920 (9:16)','1920 × 1080 (16:9)','1080 × 1350 (4:5)','1080 × 1080 (1:1)'][choice.selectedIndex]+'\nMP4 · H.264 · AAC 48 kHz\n'+t('Cadangan permulaan untuk video SDR. Ikut kadar bingkai asal. Semak sari kata, audio dan potongan pada peranti sasaran sebelum siaran.|Starting point for SDR video. Match the source frame rate. Check captions, sound and cropping on your target device.');
 }else if(slug==='idea'||slug==='shot-list'){
  const idea=slug==='idea',topic=field(box,idea?'Topik|Topic':'Babak|Scene'),target=field(box,idea?'Penonton|Audience':'Subjek|Subject');
  button(box,idea?'Idea lain|More ideas':'Variasi rakaman|Change shots',()=>{offset++;refresh()},'btn');
  render=()=>{
   const a=topic.value.replaceAll('|','/').trim()||t(idea?'editing video|video editing':'di studio|in the studio'),b=target.value.replaceAll('|','/').trim()||t(idea?'pemula|beginners':'editor|editor');
   const rows=idea?['3 kesilapan '+a+' yang boleh dielakkan oleh '+b+'|3 '+a+' mistakes '+b+' can avoid','Cara mulakan '+a+' dalam 60 saat|Start '+a+' in 60 seconds','Sebelum dan selepas: tunjuk satu teknik '+a+'|Before and after: show one '+a+' technique','Soalan '+b+': apa yang paling sukar tentang '+a+'?|What do '+b+' struggle with most in '+a+'?','Cabaran '+a+' dengan satu alat sahaja|Try '+a+' with a single tool','Senarai semak '+a+' untuk '+b+'|A '+a+' checklist for '+b]:['Wide • '+a,'Medium • '+b+' '+t('memulakan aksi|starts the action'),'Close-up • '+t('butiran tangan|hand detail'),'POV • '+t('pandangan subjek|subject’s view'),'Reaction • '+b,'Wide • '+t('hasil akhir|final result')];
   const clean=v=>v.replaceAll('|','/');
   return (idea?b:a+' / '+b)+'\n'+(idea?[0,1,2].map(i=>t(rows[(i+offset*3)%6])):offset%2?[rows[2],rows[0],rows[3],rows[4],rows[5]]:rows).map((s,i)=>(i+1)+'. '+clean(s)).join('\n');
  };
 }else if(slug==='video-brief'){
  const labels=['Nama projek|Project name','Matlamat|Goal','Penonton|Audience','Platform','Durasi|Length','Gaya visual|Visual style','Tarikh sasaran|Target date','Nota|Notes'];
  const fields=labels.map((s,i)=>field(box,s,i===6?'date':i===7?'area':'text'));
  render=()=>labels.map((s,i)=>t(s)+': '+(fields[i].value.trim()||'—')).join('\n');
 }else{
  const board=slug==='storyboard',rows=make('div',box);
  const labels=board?['Babak|Scene','Saat|Seconds','Aksi & audio|Action & sound']:['Projek|Project','Peranan|Role','Cabaran & hasil|Challenge & outcome'];
  function add(){
   if(frames.length>=60){notify("Had 60 bahagian.|Limit of 60 entries.");return}
   const row=make('fieldset',rows);const legend=make('legend',row);
   const fields=labels.map((s,i)=>field(row,s,i===2?'area':board&&i===1?'number':'text'));
   const frame={row,legend,fields};frames.push(frame);
   if(board){
    const c=frame.canvas=make('canvas',row);c.width=640;c.height=360;c.setAttribute('aria-label',t('Lakar babak|Sketch scene'));
    const ctx=c.getContext('2d');ctx.lineWidth=4;ctx.lineCap='round';
    function clear(){ctx.fillStyle='white';ctx.fillRect(0,0,640,360)}clear();
    function pos(e){const r=c.getBoundingClientRect();return [(e.clientX-r.left)*640/r.width,(e.clientY-r.top)*360/r.height]}
    c.onpointerdown=e=>{c.setPointerCapture(e.pointerId);ctx.beginPath();ctx.moveTo(...pos(e))};
    c.onpointermove=e=>{if(c.hasPointerCapture(e.pointerId)){ctx.lineTo(...pos(e));ctx.stroke()}};
    c.onlostpointercapture=()=>refresh();button(row,'Kosongkan lakaran|Clear drawing',()=>{if(confirm(t('Kosongkan lakaran ini?|Clear this drawing?'))){clear();refresh()}});
    button(row,'PNG',()=>{const a=link(null,'',c.toDataURL());a.download='frame-'+(frames.indexOf(frame)+1)+'.png';a.click()});
   }
   button(row,'↑ Naik|↑ Move up',()=>{const i=frames.indexOf(frame);if(i>0){rows.insertBefore(row,frames[i-1].row);frames.splice(i,1);frames.splice(i-1,0,frame);refresh()}});
   button(row,'Buang|Remove',()=>{if(!confirm(t('Buang bahagian ini?|Remove this entry?')))return;frames.splice(frames.indexOf(frame),1);row.remove();refresh()});
   refresh();
  }
  render=()=>{let seconds=0;return frames.map(({legend,fields},i)=>{
   legend.textContent=(board?'Frame ':'Project ')+(i+1);const start=seconds;
   if(board)seconds+=Math.max(1,Number(fields[1].value)||1);
   return (board?start+'–'+seconds+'s':(i+1)+'.')+' '+fields.map(f=>f.value.trim()||'—').join(' · ');
  }).join('\n')};
  addFrame=add;button(box,board?'+ Babak|+ Scene':'+ Projek|+ Project',add,'btn');add();
 }
 function refresh(){result.textContent=render();if(ready)persist()}
 box.oninput=refresh;box.onchange=refresh;refresh();
 button(actions,'Salin|Copy',async()=>{try{await navigator.clipboard.writeText(result.textContent);notify('Disalin|Copied')}catch{prompt(t('Salin|Copy'),result.textContent)}});
 button(actions,'Muat turun TXT|Download TXT',()=>{const url=URL.createObjectURL(new Blob([result.textContent],{type:'text/plain;charset=utf-8'}));const a=link(null,'',url);a.download=slug+'.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)},'btn');
 persist=projectFiles({box,host,actions,slug,make,button,frames,addFrame,result,getOffset:()=>offset,setOffset:n=>offset=n,render:()=>{result.textContent=render()}});
 ready=true;
}
})();
