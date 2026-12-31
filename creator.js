// UI enhancements for the static Pages build
function creatorSettings(utilities,make,button){
 const system=matchMedia('(prefers-color-scheme:light)');
 const pref=make('dialog',document.body,'','policy preferences');
 pref.setAttribute('aria-label',t('Paparan|Display'));
 const settings=button(null,'',()=>{pref.showModal();setMenu(false)},'settings44');
 settings.innerHTML='<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path fill="currentColor" d="M12 3a9 9 0 0 1 0 18Z"/></svg>';
 settings.title=t('Tema & animasi|Theme & motion');settings.setAttribute('aria-label',settings.title);
 one('#lang').before(settings);
 make('h2',pref,'Paparan|Display');
 const row=make('div',pref,'','briefLinks');
 function apply(mode){
  const light=mode==='day'||mode==='system'&&system.matches;
  document.documentElement.classList.toggle('day',light);
  one('meta[name="theme-color"]').content=light?'#f7f5fb':'#0b0712';
  [...row.children].forEach(b=>press(b,b.dataset.mode===mode));
 }
 for(const [mode,label] of [['night','Gelap|Dark'],['day','Cerah|Light'],['system','Sistem|System']]){
  const b=button(row,label,()=>{put('theme',mode);apply(mode)});b.dataset.mode=mode;
 }
 const current=()=>apply(get('theme','night'));current();system.addEventListener('change',current);
 const motionLabel=make('label',pref,'Kurangkan animasi|Reduce motion');
 const check=make('input',motionLabel);check.type='checkbox';check.checked=get('lowMotion')==='yes';
 const update=()=>{document.documentElement.classList.toggle('calm',check.checked);if(check.checked){paused=true;motion()}};
 check.onchange=()=>{put('lowMotion',check.checked?'yes':'no');update()};update();
 button(pref,'Tutup|Close',()=>pref.close(),'btn');
}
function creatorUI({make,link,button,live,share,qr}){
 const hero=one('.actions'),demo=one('#demo');
 link(hero,'Terokai Servis ↗|Explore Services ↗','services/','btn ghost');
 one('#lab .heading').append(demo);
 if(route==='creative-lab')one('#routeDescription').after(demo);
 if(route){
  if(key==='services')one('#dock a[data-target=produk]')?.classList.add('on');
  const section=route==='tool'?'creative-lab':route.split('/')[0];
  const back=one('#backHome'),path=make('div',null,'','crumbs');
  back.before(path);path.append(back);
  if(route==='tool'||route.includes('/'))link(path,section==='articles'?'Panduan|Guides':localized[section],section+'/');
  make('span',path,one('#routeTitle').textContent).setAttribute('aria-current','page');
 }
 const svc=growthPage&&route.startsWith('services/')?growthPage[3]:null;
 if(svc)for(const a of all('.bar a.btn,#dock a[data-target="projek"],nav a[data-target="projek"]'))a.href='contact/?service='+svc+'#projek';
 if(route==='contact')one('.bar a.btn').href=location.pathname+'#projek';
 const extras=[
  ['store','Kedai Digital|Digital Store'],['academy','Akademi|Academy'],['resources','Sumber Percuma|Free Resources']
 ];
 if(!route||route==='products')for(const [key,title] of extras){
  const rows=(site.collections?.[key]||[]).filter(r=>!r.hidden&&r.title&&/^https:\/\//.test(r.url));
  if(!rows.length)continue;
  make('h2',one('#produk'),title);const cards=make('div',one('#produk'),'','growthGrid');
  for(const entry of rows)link(cards,entry.title,entry.url);
 }
}
function toolDirectory({make,link,button,grid,plans,hub}){
 const lab=one('#lab');
 const host=route?hub:make('div',lab,'','featuredTools');
 const last=get('lastPlan','');
 const saved=plans.find(p=>p[0]==='creative-lab/'+last);
 if(saved&&get('plan-'+last,''))link(host,'Sambung projek · '+saved[1].split('|')[0]+'|Resume project · '+t(saved[1]),saved[0]+'/','resume44');
 if(!route){
  lab.classList.add('compactLab');
  grid(host,[['creative-lab/colour-grading',catalog[0][1],catalog[0][2]],plans[4],plans[0]]);
  host.append(one('#fullLab'));return;
 }
 const directory=one('#directory');directory.remove();
 const controls=make('div',host,'','toolFilters');
 const input=make('input',controls);input.type='search';input.placeholder=t('Cari dalam 22 alat…|Search 22 tools…');input.setAttribute('aria-label',input.placeholder);
 const group=make('select',controls);group.setAttribute('aria-label',t('Kategori|Category'));
 const names=['Semua kategori|All categories','Warna & imej|Colour & image','Video','Audio','Perancangan|Planning','Kerjaya|Career'];
 names.forEach(n=>make('option',group,n));
 const items=[...catalog.map(([id,n,d])=>['creative-lab/'+id,n,d]),...plans];
 const groups=[1,3,1,2,2,2,1,1,2,1,2,2,3,1,1,5,5,4,4,4,4,2];
 grid(host,items);const cards=host.querySelector('.growthGrid');
 const status=make('div',controls,'','resultCount');status.setAttribute('role','status');
 function filter(){
  const q=input.value.toLowerCase().trim();let n=0;
  [...cards.children].forEach((a,i)=>{
   a.hidden=!!((group.selectedIndex&&group.selectedIndex!==groups[i])||!items[i].join(' ').toLowerCase().includes(q));
   if(!a.hidden)n++;
  });
  status.textContent=n?n+' / 22':t('Tiada hasil. Cuba kata lain.|No results. Try another term.');
 }
 input.oninput=group.onchange=filter;filter();
}
function relatedRank(a,b){
 const category=x=>/resume|portfolio/.test(x)?1:/foto|warna/.test(x)?2:3;
 return Number(category(a)===category(b));
}
function readingTools(hub,page,make,button){
 const slug=page[0],key='read-'+slug;
 const meta=make('div',null,'','readingMeta');hub.prepend(meta);
 const minutes=Math.max(1,Math.ceil(page.slice(4).map(t).join(' ').trim().split(/\s+/).length/200));
 make('span',meta,minutes+t(' min bacaan| min read'));
 const save=button(meta,'',()=>{put(key,get(key)==='1'?'0':'1');sync()});
 function sync(){const yes=get(key)==='1';save.textContent=t(yes?'★ Disimpan|★ Saved':'☆ Simpan artikel|☆ Save article');press(save,yes)}sync();
}
function savedGuides(host,rows,button){
 const filter=button(null,'',()=>{on=!on;sync()},'direct');let on=false;host.prepend(filter);
 function sync(){
  const n=rows.filter(p=>get('read-'+p[0])==='1').length;
  filter.textContent=on?t('← Semua artikel|← All articles'):t('★ Artikel disimpan|★ Saved articles')+' ('+n+')';
  filter.disabled=!n;
  [...host.querySelectorAll('.growthGrid a')].forEach((a,i)=>a.hidden=on&&get('read-'+rows[i][0])!=='1');
 }sync();
}
function enhanceBio(host,{make,link,button,share,live,qr}){
 const bio=live+'links/',links=[...host.children];
 for(const [i,a] of links.entries()){
  const social=Object.keys(site.social).find(k=>site.social[k]===a.href);
  const file=i===0?'editorlab-icon.png':i===4?'whatsapp.svg':social?social.toLowerCase()+'.svg':null;
  if(file){const img=make('img');img.src=file;img.alt='';a.prepend(img)}
  if(i===0)a.classList.add('bioFeature');if(i===4)a.classList.add('bioChat');
 }
 const row=make('div',host,'','bioActions');share(row,'EDITORLAB MY',bio);
 button(row,'Salin pautan|Copy link',async()=>{try{await navigator.clipboard.writeText(bio);notify('Disalin|Copied')}catch{prompt(t('Salin|Copy'),bio)}});
 button(row,'QR Bio',()=>qr(bio));
}

function creatorDownload(name,data,type){
 const url=URL.createObjectURL(new Blob([data],{type}));
 const a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),30000);
}
function projectFiles({box,host,actions,slug,make,button,frames,addFrame,result,getOffset,setOffset,render}){
 const key='plan-'+slug,fields=()=>[...box.querySelectorAll('input,select,textarea')];
 const status=make('small',null,'','planStatus');box.before(status);
 const bar=make('div',null,'','projectActions');box.before(bar);
 const label=t('Simpan automatik pada pelayar ini sahaja. Eksport JSON untuk pindah peranti.|Auto-saved in this browser only. Export JSON to move devices.');
 const snapshot=()=>({format:'EditorLab-1',slug,offset:getOffset(),entries:frames.length,values:fields().map(f=>f.type==='checkbox'?f.checked:f.value),images:frames.flatMap(f=>f.canvas?[f.canvas.toDataURL()]:[])});
 let loading=false;
 function save(){
  if(loading)return;
  if(put(key,JSON.stringify(snapshot()))){put('lastPlan',slug);status.textContent=label}
  else status.textContent=t('Storan tidak tersedia atau penuh. Eksport fail JSON sekarang.|Storage unavailable or full. Export JSON now.');
 }
 async function restore(data){
  if(loading)return;
  if(!data||data.format!=='EditorLab-1'||data.slug!==slug||!Number.isInteger(data.entries)||data.entries<0||data.entries>60||(!addFrame&&data.entries)||!Number.isSafeInteger(data.offset)||data.offset<0||
    !Array.isArray(data.values)||data.values.length!==(addFrame?data.entries*3:fields().length)||!Array.isArray(data.images)||data.images.length!==(slug==='storyboard'?data.entries:0))throw Error('format');
  const types=fields();
  data.values.forEach((v,i)=>{
   const f=types[addFrame?i%3:i];
   if(f?.type==='checkbox'?typeof v!=='boolean':typeof v!=='string'||v.length>900)throw Error('value');
  });
  loading=true;box.inert=bar.inert=true;
  try{
   const images=await Promise.all(data.images.map(async src=>{
    if(typeof src!=='string'||!/^data:image\/png;base64,iVBORw0KGgo/.test(src))throw Error('png');
    const bytes=atob(src.slice(22,54));if(bytes.slice(16,24)!=='\x00\x00\x02\x80\x00\x00\x01\x68')throw Error('size');
    const img=new Image();img.src=src;await img.decode();return img;
   }));
   if(addFrame){
    for(const f of frames)f.row.remove();frames.length=0;
    for(let i=0;i<data.entries;i++)addFrame();
    images.forEach((img,i)=>frames[i].canvas.getContext('2d').drawImage(img,0,0));
   }
   fields().forEach((f,i)=>{if(f.type==='checkbox')f.checked=data.values[i];else f.value=data.values[i]});
   setOffset(data.offset);render();
  }finally{loading=false;box.inert=bar.inert=false}
 }
 const error=()=>status.textContent=t('Fail tidak sah atau untuk alat lain. Pilih fail JSON yang sepadan.|Invalid file or wrong tool. Choose a matching JSON file.');
 const saved=get(key,'');status.textContent=label;
 if(saved){try{restore(JSON.parse(saved)).catch(error)}catch{error()}}
 button(bar,'Eksport JSON|Export JSON',()=>creatorDownload(slug+'.json',JSON.stringify(snapshot()),'application/json'));
 const file=make('input',bar);file.hidden=true;file.type='file';file.accept='.json,application/json';
 button(bar,'Import JSON',()=>file.click());
 file.onchange=async()=>{
  const f=file.files[0];if(!f)return;file.value='';
  try{if(f.size>20*1024*1024)throw Error('size');
   const data=JSON.parse(await f.text());
   if(confirm(t('Gantikan projek semasa dengan fail ini?|Replace this project with the imported file?'))){await restore(data);save()}
  }catch{error()}
 };
 button(bar,'Set semula|Reset',()=>{
  if(!confirm(t('Padam projek alat ini dan mulakan semula?|Clear this tool’s project and start again?')))return;
  try{localStorage.removeItem(storageKey+key);if(get('lastPlan')===slug)localStorage.removeItem(storageKey+'lastPlan')}catch{}
  location.reload();
 });
 button(actions,'PDF',async e=>{
  const b=e.currentTarget;b.disabled=true;
  try{await creatorPDF(slug,one('#routeTitle').textContent,result.textContent,frames)}
  catch{notify('Eksport PDF gagal. Cuba fail yang lebih kecil.|PDF export failed. Try a smaller project.')}
  finally{b.disabled=false}
 },'btn');
 return save;
}
// A4 JPEG pages keep the canvas sketches and fonts consistent offline.
async function creatorPDF(slug,title,output,frames){
 await document.fonts.ready;
 const pages=[],canvas=document.createElement('canvas');canvas.width=1240;canvas.height=1754;
 const ctx=canvas.getContext('2d'),logo=one('.brand img');
 let y;
 function start(){
  ctx.fillStyle='white';ctx.fillRect(0,0,1240,1754);ctx.drawImage(logo,84,82,66,66);
  ctx.fillStyle='#5926b6';ctx.font='800 30px Manrope';ctx.fillText('EDITORLAB MY',170,127);
  ctx.font='700 22px Manrope';ctx.fillText('BUILT FOR CREATORS.',84,1675);
  ctx.fillText(String(pages.length+1).padStart(2,'0'),1100,1675);
  ctx.fillStyle='#180d2c';ctx.font='800 49px Manrope';ctx.fillText(title,84,240,1070);
  ctx.fillRect(84,278,1072,2);ctx.font='500 28px Manrope';y=348;
 }
 function end(){const raw=atob(canvas.toDataURL('image/jpeg',.92).split(',')[1]);pages.push(Uint8Array.from(raw,c=>c.charCodeAt(0)))}
 function room(h){if(y+h>1600){end();start()}}
 function line(s){room(42);ctx.fillText(s,84,y);y+=42}
 function paragraph(s){
  for(const part of s.split('\n')){
   let text='';
   for(const word of part.split(/(\s+)/)){
    if(text&&ctx.measureText(text+word).width>1060){line(text);text=''}
    if(ctx.measureText(word).width>1060){for(const c of word){if(ctx.measureText(text+c).width>1060){line(text);text=''}text+=c}}
    else text+=word;
   }
   line(text);y+=10;
  }
 }
 start();
 if(frames.length)frames.forEach((frame,i)=>{
  room(frame.canvas?475:140);paragraph((i+1)+'. '+frame.fields.map(f=>f.value||'—').join('   /   '));
  if(frame.canvas){room(405);ctx.strokeStyle='#d7d4e0';ctx.strokeRect(84,y,640,360);ctx.drawImage(frame.canvas,84,y,640,360);y+=410}
 });
 else paragraph(output);end();
 const parts=[],offsets=[0],encode=new TextEncoder();let length=0;
 const push=v=>{const bytes=typeof v==='string'?encode.encode(v):v;parts.push(bytes);length+=bytes.length};
 const obj=(id,s)=>{offsets[id]=length;push(id+' 0 obj\n'+s+'\nendobj\n')};
 push('%PDF-1.4\n');obj(1,'<< /Type /Catalog /Pages 2 0 R >>');
 obj(2,'<< /Type /Pages /Count '+pages.length+' /Kids ['+pages.map((_,i)=>(3+i*3)+' 0 R').join(' ')+'] >>');
 pages.forEach((jpg,i)=>{
  const id=3+i*3,draw='q 595 0 0 842 0 0 cm /PageImage Do Q\n';
  obj(id,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /XObject << /PageImage '+(id+2)+' 0 R >> >> /Contents '+(id+1)+' 0 R >>');
  obj(id+1,'<< /Length '+draw.length+' >>\nstream\n'+draw+'endstream');
  offsets[id+2]=length;push((id+2)+' 0 obj\n<< /Type /XObject /Subtype /Image /Width 1240 /Height 1754 /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+jpg.length+' >>\nstream\n');push(jpg);push('\nendstream\nendobj\n');
 });
 const x=length;push('xref\n0 '+offsets.length+'\n0000000000 65535 f \n');
 for(const n of offsets.slice(1))push(String(n).padStart(10,'0')+' 00000 n \n');
 push('trailer\n<< /Size '+offsets.length+' /Root 1 0 R >>\nstartxref\n'+x+'\n%%EOF\n');
 creatorDownload('EditorLab-'+slug+'.pdf',new Blob(parts),'application/pdf');
}

