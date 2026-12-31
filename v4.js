// The brief stays in this tab until the visitor chooses WhatsApp.
function booking(){
  const form=one('#brief');
  const steps=['Pilih servis|Select service','Butiran projek|Project details','Semak & hantar|Review & send'];
  const labels=['Servis|Service','Jenis video|Video type','Durasi|Duration','Platform','Bajet (RM)|Budget (RM)','Tarikh siap|Deadline','Pautan rujukan|Reference link','Nota|Notes'];
  let draft={step:0,values:{}};
  try{draft=JSON.parse(sessionStorage.getItem(storageKey+'brief'))||draft}catch{}
  const services=products.filter(p=>p.type==='service');
  if(!services.length){one('#projek').hidden=true;return}
  if(draft.version!==43){draft.step=0;draft.version=43}
  let values=draft.values;
  const variants={
    video:['Jenis video|Video type','Durasi|Duration','Platform'],
    resume:['Jawatan sasaran|Target role','Pengalaman kerja|Work experience','Bahasa resume|Resume language'],
    portfolio:['Bidang atau profesion|Field or profession','Anggaran jumlah projek|Approximate project count','Tujuan portfolio|Portfolio purpose']
  };
  const hints={
    video:'Contoh: Reel Instagram, 30 saat, format menegak.|Example: a 30-second vertical Instagram Reel.',
    resume:'Contoh: Pereka grafik, tiga tahun pengalaman, dalam Bahasa Melayu. Jangan sertakan nombor pengenalan.|Example: graphic designer, three years of experience, in Malay. Leave out ID numbers.',
    portfolio:'Contoh: Fotografi, enam projek, untuk permohonan kerja.|Example: photography, six projects, for a job application.'
  };
  function choose(service){
    if(values[0]!==service.title){
      if(values[0]){draft.saved??={};draft.saved[values[0]]=values}
      values=draft.values=draft.saved?.[service.title]||{0:service.title};
      draft.step=0;
    }
    labels.splice(1,3,...(variants[service.kind]||variants.video));
  }
  const requested=new URLSearchParams(location.search).get('service');
  const target=services.find(p=>p.kind===requested);
  choose(target||services.find(p=>p.title===values[0])||services[0]);
  if(target){
    draft.step=0;save();
    history.replaceState(null,'',location.pathname+location.hash);
  }
  if(!onlineBuild)all('#produk article').forEach((card,i)=>{
    const service=products[i];
    if(service.type==='service'&&service.url==='#projek')card.querySelector('a').onclick=()=>{
      choose(service);draft.step=0;save();paint();
    };
  });
  function save(){
    try{sessionStorage.setItem(storageKey+'brief',JSON.stringify(draft))}catch{notify('Draf tidak dapat disimpan.|Draft storage unavailable.')}
  }
  function summary(){
    return labels.flatMap((label,i)=>values[i]?.trim()?[t(label)+': '+(i?values[i].trim():t(values[0]))]:[]).join('\n');
  }
  function paint(focus=false){
    const n=draft.step;
    const part=[[0],[1,2,3,4,5,6,7],[]][n];
    const field=i=>{
      const type=i===5?'date':i===6?'url':'text';
      let input=i===0?'<select>'+services.map(item=>'<option value="'+item.title+'">'+t(item.title)+'</option>').join('')+'</select>':i===7?'<textarea maxlength="500" rows="3"></textarea>':'<input type="'+type+'" maxlength="160" '+(i===1?'required pattern=".*\\S.*"':'')+'>';
      return '<label>'+t(labels[i])+(i===1?' *':'')+input+'</label>';
    };
    form.innerHTML=`<div class="stepLine">0${n+1} / 03 <progress max="3" aria-label="Progress" value="${n+1}"></progress></div><h3 tabindex="-1">${t(steps[n])}</h3>
    ${n===1?'<strong class="tag">'+t(values[0])+'</strong>':''}${part.map(field).join('')}${n===2?'<pre></pre>':''}
    <div class="row">${n?'<button type="button" id="back">← '+t('Kembali|Back')+'</button>':''}<button class="btn">${n===2?t('Buka WhatsApp|Open WhatsApp'):t('Seterusnya|Continue')} →</button></div>
    <p>${t('Draf disimpan dalam tab ini.|Draft saved in this tab.')} <button type="button" id="erase">${t('Padam draf|Clear draft')}</button></p>`;
    const kind=services.find(p=>p.title===values[0])?.kind;
    if(n===1&&hints[kind])form.querySelector('label').insertAdjacentHTML('beforebegin','<p class="hint">'+t(hints[kind])+'</p>');
    if(n===2)form.querySelector('pre').insertAdjacentHTML('beforebegin','<p class="hint">'+t('WhatsApp akan dibuka dengan draf ini. Semak butiran sebelum menekan Hantar.|WhatsApp will open with this draft. Check the details before pressing Send.')+'</p>');
    if(n===2){
      form.querySelector('pre').textContent=summary();
      const opts=document.createElement('div');opts.className='briefLinks';
      const copy=document.createElement('button');copy.type='button';copy.textContent=t('Salin ringkasan|Copy brief');
      copy.onclick=async()=>{try{await navigator.clipboard.writeText(summary());notify('Ringkasan disalin.|Brief copied.')}catch{prompt(t('Salin|Copy'),summary())}};
      const mail=document.createElement('a');mail.textContent=t('E-mel pertanyaan ↗|Email enquiry ↗');
      mail.href='mailto:editorlabmy@gmail.com?subject='+encodeURIComponent(t(values[0]))+'&body='+encodeURIComponent(summary());
      opts.append(copy,mail);form.querySelector('pre').after(opts);
    }
    if(n===1){
      const budget=form.querySelectorAll('input')[3],date=form.querySelector('input[type=date]');
      budget.inputMode='text';budget.placeholder=t('Contoh 500 atau belum pasti|Example 500 or undecided');
      const shortcuts=document.createElement('div');shortcuts.className='briefLinks';
      for(const days of [7,14,30]){
        const option=document.createElement('button');option.type='button';option.textContent='+'+days+t(' hari| days');
        option.onclick=()=>{date.value=new Date(Date.now()+28800000+days*86400000).toISOString().slice(0,10);date.dispatchEvent(new Event('input'))};
        shortcuts.append(option);
      }
      date.parentElement.after(shortcuts);
    }
    form.querySelectorAll('input,textarea,select').forEach((el,j)=>{
      const i=part[j];
      el.value=values[part[j]]||'';
      el.oninput=()=>{
        if(i===0)choose(services.find(p=>p.title===el.value));
        else values[i]=el.value;
        save();
      };
      if(el.type==='date'){
        el.min=new Date(Date.now()+28800000).toISOString().slice(0,10);
      }
    });
    if(n)one('#back').onclick=()=>{draft.step--;save();paint(true)};
    one('#erase').onclick=()=>{
      if(!confirm(t('Padam semua butiran projek?|Clear all project details?')))return;
      draft={step:0,values:{},version:43};values=draft.values;choose(services[0]);save();paint(true);
    };
    if(focus)form.querySelector('h3').focus();
  }
  form.onsubmit=e=>{
    e.preventDefault();
    if(draft.step<2){draft.step++;save();paint(true);return}
    const msg=t('Hai EditorLab MY, saya ingin minta sebut harga.|Hi EditorLab MY, please quote for this project.')+'\n'+summary();
    logInteraction('whatsapp_click',services.find(p=>p.title===values[0])?.kind||'brief');
    window.open('https://wa.me/60168582124?text='+encodeURIComponent(msg),'_blank','noopener,noreferrer');
  };
  paint();
}
booking();
one('#lang').setAttribute('aria-label',en?'BM · Bahasa Melayu':'EN · English');

one('#skip').textContent=t('Langkau ke produk|Skip to products');
const nav=one('nav');
nav.children[1].textContent=t('Produk|Products');
if(one('#servis'))nav.children[1].insertAdjacentHTML('afterend','<a href="#servis">'+t('Servis|Services')+'</a>');
nav.lastElementChild.textContent=t('Tentang|About');
const dock=document.createElement('div');
dock.id='dock';
dock.setAttribute('role','navigation');
dock.setAttribute('aria-label',t('Pintasan|Shortcuts'));
dock.innerHTML=[['utama','Maya|Home','M3 10 12 3 21 10V21H15V14H9V21H3Z'],['produk','Produk|Products','M3 7 12 2 21 7V17L12 22 3 17ZM3 7 12 12 21 7M12 12V22'],['lab','Lab','M9 3H15M10 3V10L3 21H21L14 10V3M7 15H17'],['tips','Daily','M4 4H20V20H4ZM8 9H16M8 14H14'],['projek','Projek|Project','M3 4H21V17H10L4 21V17H3Z']].map(([id,label,path])=>`<a href="#${id}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg>${id==='utama'?t('Utama|Home'):t(label)}</a>`).join('');
document.body.append(dock);
function mode(){
  if(route)return;
  const leaving=document.body.classList.contains('labOnly');
  const full=location.hash==='#tools';
  document.body.classList.toggle('labOnly',full);
  one('#fullLab').textContent=full?t('← Kembali ke laman utama|← Back to home'):t('Buka Creative Lab ↗|Open Creative Lab ↗');
  one('#fullLab').href=full?'#lab':'#tools';
  if(full)scrollTo({top:0,behavior:'instant'});
  const href=location.hash.slice(1);
  if(leaving&&!full)document.getElementById(href||'utama')?.scrollIntoView({behavior:'instant'});
  if(['servis','produk'].includes(href)&&one('#servis')?.hidden){buttons[0].click();document.getElementById(href).scrollIntoView()}
  all('#dock a').forEach(a=>a.classList.toggle('on',a.hash===(full?'#lab':location.hash||'#utama')));
  highlight();
}
mode();
window.addEventListener('scroll',()=>{
  if(route||innerWidth>880||document.body.classList.contains('labOnly'))return;
  const links=all('#dock a');
  const active=links.filter(a=>one('#'+(a.dataset.target||a.hash.slice(1))).getBoundingClientRect().top<innerHeight*.45).pop();
  links.forEach(a=>a.classList.toggle('on',a===active));
},{passive:true});
window.addEventListener('hashchange',mode);
one('#menu').addEventListener('click',()=>{if(nav.classList.contains('open'))nav.firstChild.focus()});
const sound=document.createElement('button');
sound.id='sound';sound.textContent=t('Bunyi|Sound');
one('.pager').before(sound);
let tone;
press(sound,false);
sound.onclick=()=>{
  if(tone){tone.close();tone=null}else tone=new AudioContext();
  press(sound,!!tone);
};
document.addEventListener('click',e=>{
  if(!tone||!e.target.closest('a,button')||e.target.closest('#play'))return;
  const osc=tone.createOscillator(),gain=tone.createGain(),now=tone.currentTime;
  osc.frequency.setValueAtTime(640,now);osc.frequency.exponentialRampToValueAtTime(420,now+.08);
  gain.gain.setValueAtTime(.026,now);gain.gain.exponentialRampToValueAtTime(.0001,now+.1);
  osc.connect(gain).connect(tone.destination);osc.start();osc.stop(now+.11);
});
if(!modestDevice&&matchMedia('(pointer:fine)').matches&&!reduced.matches){
  const halo=document.createElement('div');halo.id='halo';halo.hidden=true;document.body.append(halo);
  document.addEventListener('pointermove',e=>{
    halo.hidden=false;
    halo.style.transform='translate('+e.clientX+'px,'+e.clientY+'px)';
    halo.classList.toggle('near',!!e.target.closest('a,button'));
  });
  all('.actions .btn,.bar .btn').forEach(el=>{
    el.onpointermove=e=>{
      const r=el.getBoundingClientRect();
      el.style.translate=(e.clientX-r.left-r.width/2)*.07+'px '+(e.clientY-r.top-r.height/2)*.12+'px';
    };
    el.onpointerleave=()=>el.style.translate='';
  });
}
const notices=[
  ['Privasi|Privacy','Fail gambar, video, LUT dan audio diproses pada peranti ini. Bahasa, alat kegemaran dan terkini, rentetan bacaan, cabaran dan kegemaran disimpan dalam pelayar. Draf projek kekal dalam sesi tab. Alat perancangan menyimpan teks dan lakaran secara automatik dalam pelayar ini. Eksport salinan sebelum memadam data. Pilih Padam data tempatan untuk membuang pilihan dan draf dalam tab ini. Cache aplikasi membolehkan penggunaan luar talian. Membuka WhatsApp membawa butiran projek ke WhatsApp untuk anda semak. Pautan luaran tertakluk kepada amalan penyedia masing-masing.|Photos, video, LUTs and audio are processed on your device. Language, favourite and recent tools, streaks, challenges and favourites use browser storage. The project draft lasts for the tab session. Planning tools automatically save text and sketches in this browser. Export a copy before clearing data. Clear local data removes preferences and this tab’s draft. The app cache supports offline use. Opening WhatsApp passes the project details to WhatsApp for review. External services handle data under their own policies.'],
  ['Syarat penggunaan|Terms of use','Gunakan bahan yang anda berhak proses. Semak hasil sebelum digunakan dan simpan fail asal. Anggaran saiz dan zon selamat ialah panduan. Permintaan sebut harga tidak mengesahkan tempahan. Hubungi editorlabmy@gmail.com untuk pertanyaan.|Use material you have permission to process. Check outputs and keep originals. Size estimates and safe zones are guides. A quote request does not confirm a booking. Contact editorlabmy@gmail.com with questions.']
];
if(metricsAvailable){
  const extra=[' Google Analytics hanya diaktifkan dengan pilihan anda untuk mengukur lawatan dan klik. Tukar pilihan di bawah laman.',' Google Analytics measures visits and clicks only if you opt in. Change your preference in the footer.'];
  notices[0][1]=notices[0][1].split('|').map((s,i)=>s+extra[i]).join('|');
}
const policy=document.createElement('dialog');
policy.className='policy';
document.body.append(policy);
notices.forEach(([title,body])=>{
  const b=document.createElement(onlineBuild?'a':'button');b.textContent=t(title);one('footer').append(b);
  if(onlineBuild){b.href=title===notices[0][0]?'privacy/':'terms/';return}
  b.onclick=()=>{policy.innerHTML='<h2>'+t(title)+'</h2><p>'+t(body)+'</p><button class="btn">'+t('Tutup|Close')+'</button>';policy.querySelector('button').onclick=()=>policy.close();policy.showModal()};
});

window.addEventListener('beforeinstallprompt',e=>{
  e.preventDefault();
  const b=document.createElement('button');b.textContent=t('Pasang aplikasi|Install app');one('footer').prepend(b);
  b.onclick=async()=>{await e.prompt();b.remove()};
});
