// Growth Edition. Keep commands local and usable with a keyboard.
(()=>{
const make=(tag,cls,text)=>{
  const node=document.createElement(tag);
  if(cls)node.className=cls;
  if(text)node.textContent=text;
  return node;
};
const icon=path=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+path+'"/></svg>';
const magnifier=icon('M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0ZM16 16l6 6');
const root=new URL('./',document.baseURI);
const pages=(slug,hash)=>onlineBuild?new URL(slug,root).href:new URL('index.html'+hash,root).href;
const trigger=make('button','openSearch');
trigger.innerHTML=magnifier;
trigger.title=t('Cari · Ctrl + K|Search · Ctrl + K');
trigger.setAttribute('aria-label',trigger.title);
trigger.setAttribute('aria-keyshortcuts','Control+k Meta+k');
trigger.setAttribute('aria-haspopup','dialog');
one('#lang').before(trigger);
const palette=make('dialog','palette');
palette.setAttribute('aria-label',t('Carian laman|Site search'));
palette.innerHTML=`<div class="searchTop">${magnifier}<input type="search" autocomplete="off" role="combobox" aria-expanded="true" aria-autocomplete="list" aria-controls="matches" aria-label="${t('Carian|Search')}" placeholder="${t('Cari produk, servis, alat atau tip…|Search products, services, tools or tips…')}"><button aria-label="${t('Tutup · Esc|Close · Esc')}">Esc</button></div>
<div id="matches" role="listbox" aria-label="${t('Hasil carian|Search results')}"></div>
<div class="searchFoot"><span role="status"></span><span>↑ ↓  ${t('Pilih|Choose')}　↵  ${t('Buka|Open')}</span></div>`;
document.body.append(palette);
const input=palette.querySelector('input'),results=one('#matches');
const links=[];
const normal=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
function add(label,group,extra,href,sub=''){
  links.push({name:t(label),group:t(group),href,sub,index:normal([label,group,extra].join(' '))});
}
for(const item of products){
  if(item.type==='soon')continue;
  const isService=item.type==='service';
  add(item.title,isService?'Servis|Service':'Produk|Product',item.text,isService&&item.kind?pages('contact/?service='+encodeURIComponent(item.kind)+'#projek','#projek'):item.home||item.url);
}
if(onlineBuild)growthPages.forEach(([slug,name,desc,kind])=>add(name,kind==='plan'?'Creative Lab':kind==='bio'?'Link in Bio':t('Panduan & servis|Guides & services'),desc,pages(slug+'/')));
catalog.forEach(([slug,name,desc],i)=>add(name,'Creative Lab',slug+' '+desc,toolURL(i)));
for(const [slug,name] of Object.entries(localized))add(name,'Halaman|Page',slug,pages(slug+'/',Object.keys(sections).find(id=>sections[id]===slug)?'#'+Object.keys(sections).find(id=>sections[id]===slug):'#utama'));
for(const item of window.dailyEntries){
  const href=pages('daily/?tip='+(item.id+1),'?tip='+(item.id+1)+'#tips');
  add(item.title,'Tip · '+item.tag,item.body,href,item.body);
}
let cursor=0,choices=[];
function point(next){
  if(!choices.length){input.removeAttribute('aria-activedescendant');return}
  cursor=(next+choices.length)%choices.length;
  [...results.children].forEach((el,i)=>el.setAttribute('aria-selected',i===cursor));
  const option=results.children[cursor];
  input.setAttribute('aria-activedescendant',option.id);option.scrollIntoView({block:'nearest'});
}
function find(){
  const words=normal(input.value.trim()).split(/\s+/);
  choices=links.filter(item=>words.every(w=>item.index.includes(w)));
  if(!input.value.trim())choices=choices.slice(0,8);
  results.replaceChildren();
  choices.forEach((item,i)=>{
    const option=make('a','option');option.href=item.href;option.id='hit-'+i;option.tabIndex=-1;
    option.setAttribute('role','option');
    option.append(make('strong','',item.name),make('span','',item.group));
    if(item.sub)option.append(make('p','',item.sub));
    option.onclick=()=>palette.close();
    results.append(option);
  });
  if(!choices.length)results.append(make('p','empty',t('Tiada padanan. Cuba kata kunci lain.|No matches. Try a different keyword.')));
  palette.querySelector('[role=status]').textContent=input.value?choices.length+t(' hasil| results'):t('Akses pantas|Quick access');
  point(0);
}
trigger.onclick=()=>{
  setMenu(false);palette.showModal();input.value='';find();input.focus();
};
palette.querySelector('button').onclick=()=>palette.close();
palette.onclick=e=>{if(e.target===palette)palette.close()};
input.oninput=find;
input.onkeydown=e=>{
  if(e.isComposing)return;
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();point(cursor+(e.key==='ArrowDown'?1:-1))}
  if(e.key==='Enter'&&choices.length){e.preventDefault();results.children[cursor].click()}
};
document.addEventListener('keydown',e=>{
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){
    e.preventDefault();
    if(palette.open)palette.close();
    else if(!one('dialog[open]')&&!station.classList.contains('big'))trigger.click();
  }
});
const top=make('button','toTop');top.innerHTML=icon('M12 20V4M5 11l7-7 7 7');
top.setAttribute('aria-label',t('Kembali ke atas|Back to top'));
top.onclick=()=>{window.scrollTo({top:0,behavior:reduced.matches?'instant':'smooth'});one('.brand').focus({preventScroll:true})};
document.body.append(top);
function progress(){
  const range=document.documentElement.scrollHeight-innerHeight;
  one('#readingLine').style.transform='scaleX('+(range>0?Math.min(1,scrollY/range):0)+')';
  top.hidden=scrollY<innerHeight*.7||station.classList.contains('big');
}
window.addEventListener('scroll',progress,{passive:true});
new ResizeObserver(progress).observe(document.body);progress();
const utilities=make('div','utilities');
one('footer').append(utilities);
function action(label,run){
  const el=make('button','',t(label));el.onclick=run;utilities.append(el);
}
action('Kongsi laman|Share site',async()=>{
  const url=onlineBuild?root.href:location.href.split('#')[0];
  try{
    if(navigator.share)await navigator.share({title:'EditorLab MY',url});
    else{await navigator.clipboard.writeText(url);notify('Pautan disalin.|Link copied.')}
  }catch(error){if(error.name!=='AbortError')prompt(t('Salin pautan|Copy link'),url)}
});
function report(){
  const tool=catalog[labButtons.findIndex(b=>b.getAttribute('aria-pressed')==='true')];
  const title=(route==='tool'||location.hash==='#lab'||station.classList.contains('big'))?t(tool[1]):document.title;
  const body=t('Halaman atau alat|Page or tool')+' — '+title+'\n\n'+t('Apa yang berlaku?|What happened?')+'\n\n'+t('Langkah untuk mengulang masalah|Steps to reproduce')+'\n';
  location.href='mailto:editorlabmy@gmail.com?subject='+encodeURIComponent('EditorLab MY · V4.4.0 · '+title)+'&body='+encodeURIComponent(body);
}
action('Laporkan masalah|Report issue',report);
const issue=make('button','issue',t('Laporkan masalah alat|Report a tool issue'));
issue.onclick=()=>{const title=t(toolsList[labButtons.findIndex(b=>b.getAttribute('aria-pressed')==='true')]);location.href='mailto:editorlabmy@gmail.com?subject='+encodeURIComponent('EditorLab MY · '+title)+'&body='+encodeURIComponent(t('Alat|Tool')+' — '+title+'\nV4.4.0\n\n'+t('Apa yang berlaku?|What happened?'))};
one('#fullLab').after(issue);
action('Padam data tempatan|Clear local data',()=>{
  if(!confirm(t('Padam pilihan bahasa, kegemaran, sejarah alat, rekod bacaan, cabaran, projek Creative Lab dan draf projek dalam tab ini? Halaman akan dimuat semula. Fail muat turun dan cache luar talian dikekalkan.|Remove language, favourites, tool history, reading streaks, challenges, Creative Lab projects and project drafts in this tab? The page will reload. Downloads and offline cache are kept.')))return;
  try{
    for(const k of Object.keys(localStorage))if(k.startsWith(storageKey))localStorage.removeItem(k);
    sessionStorage.removeItem(storageKey+'brief');
    location.replace(onlineBuild?root.href:location.pathname);
  }catch{notify('Storan tidak tersedia.|Storage unavailable.')}
});
if(site.updates?.length){
  action('Apa yang baharu|What’s new',()=>{
    const modal=make('dialog','policy');
    modal.append(make('h2','',t('Apa yang baharu|What’s new')));
    for(const row of site.updates)modal.append(make('p','',t(row)));
    const close=make('button','btn',t('Tutup|Close'));close.onclick=()=>modal.close();modal.append(close);modal.onclose=()=>modal.remove();
    document.body.append(modal);modal.showModal();
  });
}
document.addEventListener('click',e=>{
  const btn=e.target.closest('#save,#favTool,#challenge button,#copy,#sendTool,#swatches button,a[download],#toolActions button');
  if(!btn)return;
  if(!document.documentElement.classList.contains('calm')&&!reduced.matches)btn.animate([{transform:'scale(.94)'},{transform:'scale(1.035)'},{transform:'none'}],{duration:260});
  if(btn.matches('a[download]'))notify('Muat turun dimulakan.|Download started.');
  if(btn.matches('#save,#favTool')&&btn.getAttribute('aria-pressed')==='true'&&one('#toast').hidden)notify('Disimpan dalam kegemaran.|Added to favourites.');
});
if(onlineBuild&&'serviceWorker' in navigator){
  const sw=navigator.serviceWorker;
  let pending=false;
  sw.addEventListener('controllerchange',()=>{if(pending)location.reload()});
  sw.register(new URL('sw.js',root),{updateViaCache:'none'}).then(reg=>{
    function offer(){
      if(!reg.waiting||!sw.controller||one('#upgrade'))return;
      const update=make('button','btn',t('Versi baharu · Muat semula|Update available · Reload'));
      update.id='upgrade';document.body.append(update);
      update.onclick=()=>{
        if(!reg.waiting)return location.reload();
        pending=true;reg.waiting.postMessage('activate-update');
      };
    }
    function watch(){reg.installing?.addEventListener('statechange',offer)}
    offer();watch();reg.addEventListener('updatefound',watch);
    document.addEventListener('visibilitychange',()=>{if(!document.hidden&&navigator.onLine)reg.update().catch(()=>{})});
  }).catch(()=>notify('Mod luar talian tidak tersedia.|Offline mode unavailable.'));
}
})();

(()=>{
  const quote=one('.bar .btn');
  quote.firstChild.replaceWith(Object.assign(document.createElement('span'),{className:'fullQuote',textContent:t('Dapatkan Sebut Harga|Get a Quote')}),Object.assign(document.createElement('span'),{className:'shortQuote',textContent:t('Sebut Harga|Get a Quote')}));
  const dock=one('#dock');
  let last=scrollY;
  addEventListener('scroll',()=>{
    const y=Math.max(0,scrollY);
    if(Math.abs(y-last)<12&&y>80)return;
    dock.classList.toggle('away',y>80&&y>last&&y+innerHeight<document.documentElement.scrollHeight-12);
    last=y;
  },{passive:true});
  if(metricsAvailable){
    const toggle=document.createElement('button');
    const optedIn=()=>get('analytics','off')==='on';
    if(optedIn())enableMetrics();
    toggle.textContent=t(optedIn()?'Matikan analitik|Disable analytics':'Aktifkan analitik|Enable analytics');
    toggle.onclick=()=>{
      if(!optedIn()&&!confirm(t('Benarkan Google Analytics merekod lawatan halaman dan klik produk serta WhatsApp pada pelayar ini? Anda boleh mematikannya di bahagian bawah laman.|Allow Google Analytics to record page visits, product and WhatsApp clicks in this browser? You can disable it in the footer.')))return;
      if(put('analytics',optedIn()?'off':'on'))location.reload();
      else notify('Storan tidak tersedia.|Storage unavailable.');
    };
    one('.utilities').append(toggle);
  }
})();
