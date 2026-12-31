const storageKey='el-'+new URL('.',document.baseURI).pathname+':';
const one = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];
function get(key, fallback) {try{return localStorage.getItem(storageKey+key) || fallback}catch{return fallback}}
function put(key,value){try{localStorage.setItem(storageKey+key,value);return true}catch{return false}}
const en = get('lang','ms')==='en';
function t(value){return en ? value.split('|')[1] || value.split('|')[0] : value.split('|')[0]}
const arrow = '<svg class="out"><use href="#arrow"/></svg>';
const press = (el,on)=>el.setAttribute('aria-pressed',on);
let toastTimeout;
function notify(msg){
  clearTimeout(toastTimeout);
  one('#toast').textContent=t(msg);
  one('#toast').hidden=false;
  toastTimeout=setTimeout(()=>one('#toast').hidden=true,3000);
}
one('#lang').onclick=()=>{
  if(!put('lang',en?'ms':'en'))return notify('Benarkan storan pelayar.|Enable browser storage.');
  location.reload();
};
if(en){
  document.documentElement.lang='en';
  document.title='EDITORLAB MY — Video editing services and software';
  const translations={
    '#lang':'BM','nav a:first-child':'Home','nav a:nth-child(2), #produk h2':'Products & Services','nav a:last-child, #tentang>div:first-child h2':'About Us',
    '.bar .btn':'Get a Quote '+arrow,'.hero p':'Video editing, resumes and portfolios.<br class="wide"> Software and daily tips for creators.',
    '.actions a':'Explore Products <svg><use href="#arrow"/></svg>','#demo':'<svg><use href="#split"/></svg>Colour Demo',
    '#demoTitle':'Colour Demo','.compare b':'Before','.compare b:last-of-type':'After','.looks button':'Cinema','.looks button:nth-child(2)':'Warm','.looks button:last-child':'Mono',
    'dialog p':'Drag the line to compare simulated flat colour with the grade.',
    '#tentang p':'EditorLab MY helps Malaysian creators edit their own videos or find an editor. We also design resumes and portfolios, build software and share practical editing, colour and sound techniques you can use in your next project.',
    '#hubungi h2':'Contact Us','#hubungi .btn':'<img src="whatsapp.svg" alt="">WhatsApp us',
    '#faq h2':'Frequently Asked Questions','#projek h2':'Tell us about your project.','#projek p':'Fill in your brief to prepare a WhatsApp message. Review it before sending.',
    '#today':'Today','#copy':'Copy','#share':'Share','#archive':'Archive','#saved':'Favourites','footer a':'Back to top ↑'
  };
  for(const [selector,label] of Object.entries(translations))all(selector).forEach(el=>el.innerHTML=label);
  const labels=['Bahasa Melayu','Menu','Pause animation','Previous scene','Next scene','Close','Before grading','Colour styles','Filter products and services','Previous tip','Next tip','Find tips'];
  all('[aria-label]').forEach((el,i)=>{if(labels[i])el.setAttribute('aria-label',labels[i])});
}
const types={software:'Software',service:'Servis|Services',digital:'Produk digital|Digital products',free:'Percuma|Freebies',academy:'Academy',soon:'Akan Datang|Coming soon'};
const products=site.products.filter(p=>p.url && p.title && !p.hidden);
const groups=['',...new Set(products.map(p=>p.type))];
one('.filters').innerHTML=groups.map((key,i)=>`<button aria-pressed="${!i}">${t(types[key]||'Semua|All')}</button>`).join('');
one('.cards').innerHTML=products.map(p=>`<article><div class="art ${p.type}">${p.type==='software'?'<img src="editorlab-icon.png" alt="">':''}<small>${t(types[p.type])}</small></div>
<h3>${t(p.title)}</h3><p>${t(p.text)}</p><a href="${p.url}">${t(p.cta)} ${arrow}</a></article>`).join('');
const buttons = all('#produk button');
buttons.forEach((button,index)=>button.onclick=()=>{
  buttons.forEach(b=>press(b,b===button));
  all('article').forEach((card,i)=>card.hidden=index!==0 && products[i].type!==groups[index]);
});
all('article').forEach((card,i)=>{
  const p=products[i];
  if(p.type==='service'&&!one('#servis'))card.id='servis';
  if(p.type==='service'&&p.kind){
    const art=card.querySelector('.art');
    art.classList.add('art-'+p.kind);
    if(p.kind==='resume')art.insertAdjacentHTML('beforeend','<div class="cvMock" aria-hidden="true"><b>RESUME</b><i></i><i></i><i></i></div>');
    if(p.kind==='portfolio')art.insertAdjacentHTML('beforeend','<div class="folioMock" aria-hidden="true"><b>PORTFOLIO</b><i></i><i></i></div>');
  }
  if(p.price||p.promo){
    const note=document.createElement('strong');note.className='price';note.textContent=[p.price,p.promo].filter(Boolean).map(t).join(' · ');
    card.querySelector('p').append(document.createElement('br'),note);
  }
  if(p.featured){
    card.classList.add('feature');
    const art=card.querySelector('.art');
    art.innerHTML='<div class="orbit"><img src="editorlab-icon.png" alt=""></div>';
    if(p.screenshot)art.innerHTML='<img class="screen" src="'+p.screenshot+'" alt="EditorLab MY Studio">';
    card.insertAdjacentHTML('beforeend',`<div class="featureCopy"><div class="label">${t('Perisian pilihan|Featured software')}</div></div>`);
    const copy=card.lastChild;
    copy.append(card.querySelector('h3'),card.querySelector('p'));
    if(p.features?.length)copy.insertAdjacentHTML('beforeend','<ul>'+p.features.map(f=>'<li>'+t(f)+'</li>').join('')+'</ul>');
    if(p.version)copy.insertAdjacentHTML('beforeend','<p>'+p.version+' '+t(p.changelog||'')+'</p>');
    if(p.demo)copy.insertAdjacentHTML('beforeend','<video controls preload="none" src="'+p.demo+'"></video>');
    const price=card.querySelector('a');
    copy.insertAdjacentHTML('beforeend','<div class="row"><a href="'+p.home+'" class="btn">'+t('Terokai Studio|Explore Studio')+arrow+'</a></div>');
    copy.lastChild.append(price);
  }
  if(products[i].image)card.querySelector('.art').style.background='center/cover url("'+products[i].image+'")';
  card.onpointermove=e=>{
    if(e.pointerType!=='mouse'||modestDevice||reduced.matches||card.classList.contains('feature'))return;
    const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
    card.style.transform=`perspective(1000px) rotateY(${(x-.5)*9}deg) rotateX(${(.5-y)*9}deg)`;
    card.style.setProperty('--light',x*100+'% '+y*100+'%');
  };
  card.onpointerleave=()=>card.style.transform='';
});
const reduced=matchMedia('(prefers-reduced-motion:reduce)');
const sky=one('video');
const modestDevice=get('lowMotion')==='yes'||navigator.connection?.saveData || navigator.deviceMemory<=4 || navigator.hardwareConcurrency<=4;
document.documentElement.classList.toggle('lightMotion',!!modestDevice);
let paused=reduced.matches || modestDevice || matchMedia('(max-width:700px)').matches;
function motion(){
  if(document.body.dataset.route)return;
  sky.muted=true;
  if(paused||document.hidden||one('.hero').getBoundingClientRect().bottom<=0)sky.pause();
  else sky.play().catch(error=>{if(error.name!=='AbortError'){paused=true;motion()}});
  one('#motion').textContent=paused?'▷':'Ⅱ';
  one('#motion').setAttribute('aria-label',t(paused?'Main animasi|Play animation':'Jeda animasi|Pause animation'));
}
one('#motion').onclick=()=>{paused=!paused;motion()};
reduced.onchange=()=>{paused=reduced.matches||modestDevice||matchMedia("(max-width:700px)").matches;motion()};
document.addEventListener('visibilitychange',motion);
new IntersectionObserver(motion).observe(one('.hero'));
const reveal=new IntersectionObserver(entries=>entries.forEach(entry=>{
  if(entry.isIntersecting){
    if(!document.documentElement.classList.contains("calm")&&!modestDevice&&!reduced.matches&&scrollY>10)entry.target.animate([{transform:'translateY(14px)',opacity:.5},{transform:'none',opacity:1}],{duration:500,easing:'ease-out'});
    reveal.unobserve(entry.target);
  }
}));
all('.block').forEach(el=>reveal.observe(el));
const menu = one('#menu');
function setMenu(open) {
  menu.setAttribute('aria-expanded',open);
  one('nav').classList.toggle('open',open);
}
menu.onclick = () => setMenu(!one('nav').classList.contains('open'));
document.addEventListener('click',event => { if (!menu.contains(event.target)) setMenu(false); });
document.addEventListener('keydown',event => {
  if (event.key === 'Escape' && one('nav').classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});
function highlight() {
  if(document.body.dataset.route)return;
  one('header').classList.toggle('solid',scrollY > 32);
  const links = all('nav a');
  let current = links.filter(a => one('#'+(a.dataset.target||a.hash.slice(1))).getBoundingClientRect().top <= 125).pop();
  if(location.hash==='#tools')current=links.find(a=>a.dataset.target==='lab'||a.hash==='#lab');
  else if (scrollY + innerHeight >= document.documentElement.scrollHeight - 2) {
    current = links.at(-1);
  }
  links.forEach(a => a.classList.toggle('active',a === current));
}
window.addEventListener('scroll',highlight,{passive:true});
window.addEventListener('hashchange',highlight);
highlight();

const scenes = all('.scenes img');
let scene = 0;
function selectScene(step) {
  scene = (scene + step + scenes.length) % scenes.length;
  scenes.forEach((img,i) => img.classList.toggle('visible',i === scene));
  sky.classList.toggle('overlay',scene!==0);
  if(scene)sky.removeAttribute('poster');else sky.poster='eclipse-small.webp';
  sky.src=scene?'sky.mp4':'eclipse-loop.mp4';
  motion();
  one('#shot').textContent = String(scene+1).padStart(2,'0');
  one('.hero').style.setProperty('--progress', ((scene+1)/scenes.length)*100+'%');
}
one('.pager button:nth-of-type(2)').onclick = () => selectScene(-1);
one('.pager button:last-child').onclick = () => selectScene(1);
const dialog = one('dialog');
const slider = one('.compare input');
slider.oninput = () => {
  one('.compare').style.setProperty('--split',slider.value+'%');
  slider.setAttribute('aria-valuetext',slider.value+t('% sebelum grading|% before grading'));
};
const looks = ['none','sepia(.52) saturate(1.65) contrast(1.08)','grayscale(1) contrast(1.16)'];
all('.looks button').forEach((button,i) => button.onclick = () => {
  all('.looks button').forEach(b => b.setAttribute('aria-pressed', b === button));
  one('.compare img:nth-child(2)').style.filter = looks[i];
});
one('#demo').onclick = () => {
  all('.compare img').forEach(img => img.src = (scene===0&&!site.theme.visual?"eclipse.webp":scenes[scene].src));
  slider.value = matchMedia('(max-width:700px)').matches ? 50 : 68;
  slider.oninput();
  dialog.showModal();
  slider.focus({preventScroll:true});
};
one('#close').onclick = () => dialog.close();
dialog.onclick = event => {
  if (event.target === dialog && !dialog.matches(':hover')) dialog.close();
};
one('#faq div').innerHTML=site.faq.filter(([, ,kind])=>kind?products.some(p=>p.kind===kind):document.body.dataset.route!=='services').map(([q,a])=>`<details><summary>${t(q)}</summary><p>${t(a)}</p></details>`).join('');
one('footer span').after(one('.social').cloneNode(true));
function extra(label,html){
  if(html)one('#extra').insertAdjacentHTML('beforeend',`<section class="block"><h2>${t(label)}</h2>${html}</section>`);
}
if(site.showreel)one('#produk').insertAdjacentHTML('beforebegin',`<section class="wrap block"><h2>Showreel</h2><video controls playsinline preload="metadata" src="${site.showreel}"></video></section>`);
if(site.portfolio.length){
  const genres=[...new Set(site.portfolio.map(item=>item.category))];
  extra('Portfolio','<div class="filters" id="genres">'+['Semua|All',...genres].map((g,i)=>`<button aria-pressed="${!i}">${t(g)}</button>`).join('')+'</div><div class="cards">'+site.portfolio.map(p=>`<figure><video controls playsinline preload="metadata" src="${p.src}"></video><figcaption>${t(p.title)}</figcaption></figure>`).join('')+'</div>');
  all('#genres button').forEach((button,i)=>button.onclick=()=>{
    all('#genres button').forEach(b=>press(b,b===button));
    all('#extra figure').forEach((el,j)=>{el.hidden=!!i && site.portfolio[j].category!==genres[i-1];if(el.hidden)el.querySelector('video').pause()});
  });
}
extra('Testimoni|Testimonials',site.testimonials.map(row=>`<blockquote>${t(row.quote)} — ${row.name}</blockquote>`).join(''));
extra('Pelanggan|Clients',site.clients.map(c=>`<img width="120" src="${c.logo}" alt="${c.name}">`).join(''));
extra('Pengasas|Founder',site.founder && '<p>'+t(site.founder)+'</p>');
extra('Proses kerja|Our process',site.process.map((item,i)=>`<p>${i+1}. ${t(item)}</p>`).join(''));
let logInteraction=()=>{};
const metricsAvailable=location.protocol==='https:' && /^G-[A-Z0-9]+$/.test(site.analyticsID);
function enableMetrics(){
  if(!metricsAvailable||window.dataLayer)return;
  const tag=document.createElement('script');
  tag.src='https://www.googletagmanager.com/gtag/js?id='+site.analyticsID;
  window.dataLayer=window.dataLayer||[];
  function track(){window.dataLayer.push(arguments)}
  track('js',new Date());
  track('config',site.analyticsID,{allow_google_signals:false,allow_ad_personalization_signals:false,page_location:location.origin+location.pathname});
  logInteraction=(name,category)=>track('event',name,{category});
  document.addEventListener('click',e=>{
    const link=e.target.closest('a');
    if(!link)return;
    if(link.hostname==='wa.me')logInteraction('whatsapp_click','contact');
    const card=link.closest('#produk article');
    if(card)logInteraction('product_click',products[all('#produk article').indexOf(card)]?.kind||'software');
  });
  document.head.append(tag);
}
startDaily();
