const station=one('#station'),route=document.body.dataset.route||'';
const onlineBuild=document.body.hasAttribute('data-build');
const toolURL=i=>onlineBuild?new URL('creative-lab/'+catalog[i][0]+'/',document.baseURI).href:location.href.split('#')[0]+'#tool-'+i;
function toolIcon(i){return '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+catalog[i][3]+'"/></svg>'}
function savedList(k){
  try{return JSON.parse(get(k,'[]')).filter(i=>catalog[i])}catch{return []}
}
let favourites=savedList('favourite-tools'),recent=savedList('recent-tools');
function shelf(){
  const block=(label,ids)=>ids.length?'<div><strong>'+t(label)+'</strong>'+ids.map(i=>'<button data-i="'+i+'">'+t(toolsList[i])+'</button>').join('')+'</div>':'';
  one('#shelf').innerHTML=block('Kegemaran|Favourites',favourites)+block('Terakhir digunakan|Recently used',recent);
  all('#shelf button').forEach(b=>b.onclick=()=>openLab(+b.dataset.i));
}
async function busy(run){
  station.classList.add('working');station.setAttribute('aria-busy','true');
  try{await new Promise(r=>setTimeout(r,45));await run()}catch{notify('Fail gagal diproses. Cuba fail lain.|Processing failed. Try another file.')}
  finally{station.classList.remove('working');station.removeAttribute('aria-busy')}
}
async function exportLook(i){
  const img=one('.monitor img'),source=one('.monitor canvas');
  if(i===2)return exportCanvas(source,'LUT.png');
  await img.decode();
  const canvas=document.createElement('canvas'),c=canvas.getContext('2d');
  const w=img.naturalWidth,h=img.naturalHeight;
  const ratio=i===3?one('.params select').value.split('/').map(Number):i===7?[16,9]:i===8?[9,16]:[w,h];
  const rw=Math.min(w,h*ratio[0]/ratio[1]),rh=rw*ratio[1]/ratio[0];
  const scale=Math.min(1,4096/Math.max(rw,rh));
  canvas.width=Math.max(1,Math.round(rw*scale));canvas.height=Math.max(1,Math.round(rh*scale));
  const [x,y]=i===3?all('.params input[type=range]').map(el=>el.value/100):[.5,.5];
  c.drawImage(img,(w-rw)*x,(h-rh)*y,rw,rh,0,0,canvas.width,canvas.height);
  if(i===0){
    const [b,k,s]=all('.params input[type=range]').map(el=>+el.value/100);
    const pixels=c.getImageData(0,0,canvas.width,canvas.height),p=pixels.data;
    for(let j=0;j<p.length;j+=4){
      const grey=.2126*p[j]+.7152*p[j+1]+.0722*p[j+2];
      for(let n=j;n<j+3;n++)p[n]=((grey+(p[n]-grey)*s)*b-127.5)*k+127.5;
    }
    c.putImageData(pixels,0,0);
  }
  exportCanvas(canvas,catalog[i][0]+'.png');
}
function decorate(i,record){
  if(record){
    recent=[i,...recent.filter(n=>n!==i)].slice(0,4);put('recent-tools',JSON.stringify(recent));
  }
  shelf();
  const image=[0,2,3,6,7,8,9].includes(i);
  const hint=(image?'JPG · PNG · WebP ≤ 20 MB · 40 MP'+(i===2?' · .cube ≤ 14 MB':''):
    ({5:'MP4 / WebM ≤ 500 MB',12:'WAV / MP3 ≤ 50 MB',13:'Audio · Video · JPG · PNG'})[i]||'');
  one('#toolHead').innerHTML='<div>'+toolIcon(i)+'<strong>'+t(toolsList[i])+'</strong></div><p>'+t(catalog[i][2])+'</p>'+
    '<div class="toolButtons"><button id="favTool"></button><button id="sendTool">'+t('Salin pautan|Copy link')+'</button><button id="expand"></button></div>';
  function star(){
    press(one('#favTool'),favourites.includes(i));
    one('#favTool').textContent=favourites.includes(i)?t('★ Disimpan|★ Saved'):t('☆ Simpan|☆ Save');
  }
  star();
  one('#favTool').onclick=()=>{
    favourites=favourites.includes(i)?favourites.filter(n=>n!==i):[i,...favourites];
    if(!put('favourite-tools',JSON.stringify(favourites)))notify('Sesi ini sahaja.|This session only.');
    star();shelf();
  };
  one('#sendTool').onclick=async()=>{try{await navigator.clipboard.writeText(toolURL(i));notify('Pautan disalin.|Link copied.')}catch{prompt(t('Salin pautan|Copy link'),toolURL(i))}};
  function expandLabel(){one('#expand').textContent=station.classList.contains('big')?t('Tutup ×|Close ×'):t('Skrin penuh ⛶|Fullscreen ⛶')}
  expandLabel();
  one('#expand').onclick=()=>{
    const on=station.classList.toggle('big');
    for(const el of all('header,footer,#dock,main>section:not(#lab),#lab>*:not(#station)'))el.inert=on;
    expandLabel();
  };
  one('#toolActions').innerHTML='<div><span>● 100% Local Processing</span><p>'+(hint?t('Seret fail ke sini|Drop files here')+' · '+hint:'')+'</p></div><div class="toolButtons"></div>';
  const buttons=one('#toolActions .toolButtons');
  function button(label,action){
    const b=document.createElement('button');b.textContent=t(label);b.onclick=action;buttons.append(b);return b;
  }
  if(!one('#reset'))button('Set semula|Reset',()=>{if(i===2)cube=null;openLab(i,false)});
  if(i===0||i===2){
    const compare=button('Sebelum|Before',()=>{
      const before=compare.getAttribute('aria-pressed')!=='true';press(compare,before);
      compare.textContent=t(before?'Selepas|After':'Sebelum|Before');
      if(i===0)one('.monitor img').classList.toggle('original',before);
      else{
        const input=one('.params input[type=range]');
        if(before)input.dataset.strength=input.value;
        input.value=before?0:input.dataset.strength;input.disabled=before;input.oninput();
      }
    });
  }
  if([0,2,3,7,8].includes(i))button('Muat turun PNG|Download PNG',()=>busy(()=>exportLook(i)));
  if([4,9,10,11,13].includes(i))button('Muat turun TXT|Download TXT',()=>{
    const data=i===9?all('#swatches button').map(b=>b.textContent).join('\n'):one('.monitor').innerText;
    downloadBlob(new Blob([t(catalog[i][1])+'\n'+data],{type:'text/plain'}),catalog[i][0]+'.txt');
  });
  all('.params input[type=file]').forEach(el=>{
    const change=el.onchange;
    el.onchange=e=>busy(()=>{if(el.isConnected)return change(e)});
  });
  if(route)one('.params h3')?.setAttribute('aria-level','2');
  if(route==='tool'&&record){
    one('#routeDescription').textContent=t(catalog[i][2]);
    history.replaceState(null,'',toolURL(i));
    one('#routeTitle').textContent=t(toolsList[i]);document.title=t(toolsList[i])+' — EditorLab MY';
    one('link[rel=canonical]').href=toolURL(i);
    one('meta[name=description]').content=t(catalog[i][2]);
  }
}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&station.classList.contains('big'))one('#expand').click()});
station.ondragover=e=>{e.preventDefault();station.classList.add('drag')};
station.ondragleave=()=>station.classList.remove('drag');
station.ondrop=e=>{
  e.preventDefault();station.classList.remove('drag');
  const file=e.dataTransfer.files[0];if(!file)return;
  const field=/\.cube$/i.test(file.name)?one('#cube'):one('.params input[type=file]');
  if(!field||field.disabled)return notify('Fail tidak sesuai untuk alat ini.|Unsupported file for this tool.');
  const dt=new DataTransfer();dt.items.add(file);field.files=dt.files;field.dispatchEvent(new Event('change',{bubbles:true}));
};
