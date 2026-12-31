const sections={utama:'',produk:'products',servis:'services',lab:'creative-lab',tips:'daily',tentang:'about',projek:'contact'};
const localized={products:'Produk|Products',services:'Servis kreatif|Creative services','creative-lab':'Creative Lab',daily:'EditorLab Daily',about:'Tentang kami|About us',contact:'Hubungi kami|Contact us',privacy:'Privasi|Privacy',terms:'Syarat penggunaan|Terms of use'};
const key=route==='tool'?'creative-lab':route.startsWith('articles')?'daily':route.split('/')[0];
const growthPage=growthPages.find(p=>p[0]===route);
if(growthPage)localized[route]=growthPage[1];
if(onlineBuild){
  all('nav a,#dock a,.brand,.bar a.btn,#produk article a[href="#projek"]').forEach(a=>{
    const id=a.hash.slice(1);
    a.dataset.target=id;a.href=sections[id]?sections[id]+'/':'./';
    if(sections[id]===key)a.setAttribute('aria-current','page');
    if(route){a.classList.toggle('active',sections[id]===key);a.classList.toggle('on',sections[id]===key)}
  });
  all('#produk article').forEach((card,i)=>{
    const p=products[i];
    if(p.type==='service'&&p.kind&&p.url==='#projek')card.querySelector('a').href='contact/?service='+encodeURIComponent(p.kind)+'#projek';
  });
  one('#fullLab').href='creative-lab/';
  if(route){
    const current=t(route==='tool'?catalog[initialTool][1]:localized[route]);
    if(en){
      const desc=growthPage?growthPage[2]:route==='tool'?catalog[initialTool][2]:({products:'Explore software and digital products for creators.',services:'Choose video editing, resume writing or portfolio design to request a quote.','creative-lab':'22 tools for image, video, audio, social and editing workflows.',daily:'365 practical editing tips and daily exercises.',about:'Meet EditorLab MY and get in touch.',contact:'Contact EditorLab MY or prepare a project brief.',privacy:'How files and preferences are handled.',terms:'Using the tools and requesting a quote.'})[route];
      one('#routeDescription').textContent=t(desc);
    }
    document.title=current+' — EditorLab MY';
    one('#routeTitle').textContent=current;
    one('#skip').textContent=t('Langkau ke kandungan|Skip to content');
    one('#skip').href=location.pathname+'#routeTitle';
    one('#backHome').textContent=t('← Utama|← Home');
    if(route==='services'){
      all('#produk article').forEach((el,i)=>el.hidden=products[i].type!=='service');
      one('#projek').hidden=false;
    }
    if(route==='products'){
      all('#produk article').forEach((el,i)=>el.hidden=products[i].type==='service');
      buttons[0].onclick=()=>{
        buttons.forEach(b=>press(b,b===buttons[0]));
        all('#produk article').forEach((el,i)=>el.hidden=products[i].type==='service');
      };
      const service=buttons[groups.indexOf('service')];if(service)service.hidden=true;
    }
    if(route==='privacy'||route==='terms')one('#notice').textContent=t(notices[route==='privacy'?0:1][1]);
    if(route==='creative-lab')one('#fullLab').hidden=true;
    if(route==='tool')one('#fullLab').textContent=t('← Semua alat|← All tools');
    one('footer a[href="#utama"]').href=location.pathname+'#utama';
    all('use').forEach(use=>{
      const symbol=one(use.getAttribute('href'));
      if(symbol){use.parentNode.setAttribute('viewBox','0 0 24 24');use.outerHTML=symbol.innerHTML}
    });
  }
  all('#directory a').forEach((el,i)=>{el.innerHTML=toolIcon(i)+'<span>'+t(toolsList[i])+'</span>'});
}else{
  const pick=()=>{const match=location.hash.match(/^#tool-(\d+)$/);if(match&&catalog[+match[1]]){openLab(+match[1]);one('#lab').scrollIntoView()}};
  pick();window.addEventListener('hashchange',pick);
}
for(const img of all('.social img')){
  const url=site.social[img.alt];
  if(url)img.parentElement.href=url;else img.parentElement.remove();
}
if(site.announcement.active&&site.announcement.message){
  const bar=document.createElement(site.announcement.url?'a':'div');
  bar.id='noticeBar';bar.textContent=t(site.announcement.message);
  if(site.announcement.url)bar.href=site.announcement.url;
  one('header').prepend(bar);document.body.classList.add('announced');
}
document.documentElement.style.setProperty('--accent',site.theme.accent);
if(site.theme.visual){
  scenes[0].src=site.theme.visual;
  sky.poster=site.theme.visual;sky.classList.add('overlay');sky.src='sky.mp4';
  one('.scenes').style.backgroundImage='url("'+site.theme.visual+'")';
  scenes[0].style.opacity=1;
  all('.pager button:not(#motion)').forEach(b=>b.addEventListener('click',()=>{
    scenes[0].style.opacity=scene?0:1;
    if(!scene){sky.classList.add('overlay');sky.src='sky.mp4';motion()}
  }));
}
one('footer span').innerHTML='EDITORLAB MY © '+new Date().getFullYear()+' · V4.4.0<br>Designed in Malaysia. Built for creators everywhere.';
one('#tentang p').insertAdjacentHTML('beforebegin','<strong class="tag">Create. Edit. Elevate.</strong>');
if(!route&&onlineBuild){
  const block=document.createElement('div');block.className='siteLinks';
  for(const slug of ['products','services','creative-lab','daily','about','contact']){
    const link=document.createElement('a');link.href=slug+'/';link.textContent=t(localized[slug]);block.append(link);
  }
  one('footer').append(block);
}
if(!products.length)one('#produk').hidden=true;
if(route){
  all('#produk h3,#tips h3').forEach(el=>el.setAttribute('aria-level','2'));
  one('main').setAttribute('aria-labelledby','routeTitle');
}
