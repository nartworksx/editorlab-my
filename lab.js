// All images and LUTs remain local to the browser.
const toolsList=catalog.map(row=>row[1]);
const bench=one('.workbench');
one('#labTabs').innerHTML=toolsList.map(label=>(`<button>${toolIcon(toolsList.indexOf(label))}`)+t(label)+'</button>').join('');
const labButtons=all('#labTabs button');
let frame=0,audio,photo='',cube=null;
function openLab(index,record=true){
  releaseTool();
  cancelAnimationFrame(frame);
  if(audio){audio.close();audio=null}
  labButtons.forEach((b,i)=>press(b,i===index));
  labButtons.forEach((b,i)=>b.hidden=!toolGroups[toolGroup(index)][1].includes(i));
  all('#labGroups button').forEach((b,i)=>press(b,i===toolGroup(index)));
  bench.className='workbench tool-'+index;
  bench.innerHTML='';
  [grade,audioLab,preview,ratio,storage,compress,convert,thumbnail,safeZone,palette,timecode,slow,trimAudio,metadata,grain][index]();
  decorate(index,record);
}
labButtons.forEach((button,i)=>button.onclick=()=>openLab(i));
function layout(text,art,controls){
  bench.innerHTML=`<div class="monitor">${art}</div><div class="params"><h3>${text}</h3>${controls}</div>`;
}
function range(label,min,max,value,step=1){
  return `<label>${t(label)} <output>${value}</output><input type="range" min="${min}" max="${max}" value="${value}" step="${step}"></label>`;
}
const upload='<label class="file">'+t('Pilih gambar|Choose image')+'<input type="file" accept="image/png,image/jpeg,image/webp"></label>';
function picture(){return photo||sample}
function onPhoto(){
  one('.file input').onchange=async e=>{
    const file=e.target.files[0];
    if(!file)return;
    if(!['image/png','image/jpeg','image/webp'].includes(file.type)||file.size>20e6)return notify('Pilih JPG, PNG atau WebP bawah 20 MB.|Choose JPG, PNG or WebP under 20 MB.');
    const url=URL.createObjectURL(file),img=new Image();
    img.src=url;
    try{
      await img.decode();
      if(img.naturalWidth*img.naturalHeight>40000000)throw Error();
      if(!e.target.isConnected){URL.revokeObjectURL(url);return}
      if(photo)URL.revokeObjectURL(photo);
      photo=url;
      openLab(labButtons.findIndex(b=>b.getAttribute('aria-pressed')==='true'));
    }catch{URL.revokeObjectURL(url);notify('Gambar rosak atau melebihi 40 MP.|Invalid image or over 40 MP.')}
  };
  if(photo){
    one('.file').insertAdjacentHTML('afterend','<button class="resetPhoto">'+t('Buang gambar|Remove image')+'</button>');
    one('.resetPhoto').onclick=()=>{URL.revokeObjectURL(photo);photo='';one('#labTabs [aria-pressed=true]').click()};
  }
}
function sliders(update){
  const inputs=all('.params input[type=range]');
  const refresh=()=>update(...inputs.map(input=>{
    input.previousElementSibling.value=input.value;
    return +input.value;
  }));
  inputs.forEach(input=>input.oninput=refresh);
  refresh();
}
function grade(){
  layout(t('Bina gaya warna anda|Create your look'),`<img alt="" src="${picture()}">`,
    range('Kecerahan|Brightness',40,160,100)+range('Kontras|Contrast',40,160,100)+range('Saturasi|Saturation',0,200,100)+
    '<div class="row">'+upload+'<button id="reset">'+t('Set semula|Reset')+'</button></div>');
  sliders((b,c,s)=>one('.monitor img').style.filter=`brightness(${b}%) contrast(${c}%) saturate(${s}%)`);
  one('#reset').onclick=()=>openLab(0);
  onPhoto();
}
function ratio(){
  layout(t('Semak potongan bingkai|Preview the crop'),`<img alt="" src="${picture()}">`,
    '<label>'+t('Format|Format')+'<select><option value="9/16">TikTok / Reels · 9:16</option><option value="16/9">YouTube · 16:9</option><option value="1/1">Instagram · 1:1</option><option value="4/5">Instagram · 4:5</option></select></label>'+
    range('Mendatar|Horizontal',0,100,50)+range('Menegak|Vertical',0,100,50)+upload);
  const img=one('.monitor img'),select=one('.params select');
  img.className='crop';
  select.onchange=()=>{img.style.aspectRatio=select.value;img.style.width='min(100%, calc(var(--screen) * '+select.value+'))'};
  select.onchange();
  sliders((x,y)=>img.style.objectPosition=x+'% '+y+'%');
  onPhoto();
}
function storage(){
  layout(t('Anggaran saiz video|Estimate file size'),'<div class="size"><strong></strong><br>'+t('Saiz anggaran|Estimated size')+'</div>',
  ['Minit|Minutes','Video (Mbps)','Audio (kbps)'].map((l,i)=>`<label>${t(l)}<input type="number" min="${i===2?0:.01}" step="any" value="${[10,20,192][i]}"></label>`).join('')+
  '<p>'+t('Berdasarkan kadar bit purata. Saiz akhir boleh berubah mengikut pengekodan.|Based on average bitrate. Encoding can affect the final size.')+'</p>');
  const calculate=()=>{
    const [m,v,a]=all('.params input').map(input=>input.valueAsNumber);
    const mb=m*60*(v+a/1000)/8;
    one('.size strong').textContent=m>0&&v>0&&a>=0&&Number.isFinite(mb)?(mb>=1000?(mb/1000).toFixed(2)+' GB':mb.toFixed(2)+' MB'):'—';
  };
  all('.params input').forEach(input=>input.oninput=calculate);
  calculate();
}
function audioLab(){
  layout(t('Dengar beza campuran|Compare the mix'),'<canvas width="900" height="300"></canvas>',
    '<p>'+t('Dengar melodi sintetik dengan dan tanpa hingar latar. Tukar campuran semasa audio dimainkan.|Hear a synthesised melody with and without background noise. Switch mixes during playback.')+'</p><div class="filters"><button aria-pressed="true">'+t('Sebelum|Before')+'</button><button aria-pressed="false">'+t('Selepas|After')+'</button></div><button id="play" class="btn">'+t('Main audio|Play audio')+'</button>');
  const canvas=one('.monitor canvas'),ctx=canvas.getContext('2d'),play=one('#play');
  let clean=false,noise,analyser;
  function draw(){
    const samples=new Uint8Array(1024);
    analyser?.getByteTimeDomainData(samples);
    ctx.clearRect(0,0,900,300);
    for(let x=0;x<900;x+=7){
      const height=analyser?Math.abs(samples[x]-128)*6:Math.abs(Math.cos(x/75)*Math.sin(x/12))*90+3;
      ctx.fillStyle=clean?'#73e6df':'#cda0ff';
      ctx.fillRect(x,148-height,3,height*2+4);
    }
    if(analyser)frame=requestAnimationFrame(draw);
  }
  draw();
  all('.params .filters button').forEach((btn,i)=>btn.onclick=()=>{
    clean=!!i;
    all('.params .filters button').forEach(b=>press(b,b===btn));
    if(noise)noise.gain.setTargetAtTime(clean?0:.065,audio.currentTime,.02);else draw();
  });
  play.onclick=()=>{
    if(audio){
      audio.close();audio=null;noise=analyser=null;cancelAnimationFrame(frame);draw();
      play.textContent=t('Main audio|Play audio');return;
    }
    audio=new AudioContext();audio.resume();
    analyser=audio.createAnalyser();analyser.connect(audio.destination);
    const rate=audio.sampleRate;
    for(let layer=0;layer<2;layer++){
      const buffer=audio.createBuffer(1,rate*4,rate),data=buffer.getChannelData(0);
      for(let i=0;i<data.length;i++){
        const time=i/rate,note=[220,330,440,494,392,330,294,247][Math.floor(time*2)],u=time%.5;
        data[i]=layer?2*Math.random()-1:.21*Math.sin(2*Math.PI*note*u)*Math.exp(-6*u)*Math.min(1,u*100);
      }
      const src=audio.createBufferSource();src.buffer=buffer;src.loop=true;
      if(layer){noise=audio.createGain();noise.gain.value=clean?0:.065;src.connect(noise).connect(analyser)}
      else src.connect(analyser);
      src.start();
    }
    play.textContent=t('Henti audio|Stop audio');draw();
  };
}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&audio)one('#play').click()});
function parseCube(text){
  let size=0,rows=[];
  for(const line of text.split(/\r?\n/)){
    const s=line.split('#')[0].trim();
    if(!s||s.startsWith('TITLE'))continue;
    if(s.startsWith('LUT_3D_SIZE')){size=Number(s.split(/\s+/)[1]);continue}
    if(s.startsWith('DOMAIN_')){
      const [key,...values]=s.split(/\s+/);
      if(values.length!==3||values.some(x=>+x!==(key==='DOMAIN_MIN'?0:1)))throw Error();
      continue;
    }
    const row=s.split(/\s+/).map(Number);
    if(row.length!==3||!row.every(Number.isFinite)||rows.length>=65**3)throw Error();
    rows.push(row);
  }
  if(!Number.isInteger(size)||size<2||size>65||rows.length!==size**3)throw Error();
  return {size,rows};
}
function preview(){
  layout(t('Pratonton LUT 3D|3D LUT preview'),'<canvas></canvas>',
  '<div class="row">'+upload+'</div><label class="file">'+t('Pilih LUT .cube|Choose .cube LUT')+'<input id="cube" type="file" accept=".cube"></label><span id="cubeName"></span>'+range('Kekuatan|Strength',0,100,100)+
  '<p>'+t('Cuba LUT contoh atau fail 3D .cube (2–65, domain 0–1). Gambar kekal pada peranti ini.|Try the sample LUT or a 3D .cube file (2–65, domain 0–1). Images stay on your device.')+'</p>');
  onPhoto();
  one('#cubeName').textContent=cube?.name||t('Contoh · Senja|Sample · Sunset');
  one('#cube').onchange=async e=>{
    const file=e.target.files[0];if(!file)return;
    try{
      if(file.size>14e6)throw Error();
      const lut=parseCube(await file.text());
      if(!e.target.isConnected)return;
      cube={...lut,name:file.name};openLab(2);
    }catch{notify('LUT tidak disokong.|Unsupported LUT.')}
  };
  const img=new Image(),canvas=one('.monitor canvas'),ctx=canvas.getContext('2d');
  img.onload=()=>{
    if(!canvas.isConnected)return;
    const factor=Math.min(1,950/img.width,650/img.height);
    canvas.width=Math.max(1,Math.round(img.width*factor));canvas.height=Math.max(1,Math.round(img.height*factor));
    ctx.drawImage(img,0,0,canvas.width,canvas.height);
    let original;
    try{original=ctx.getImageData(0,0,canvas.width,canvas.height)}
    catch{one('.params input[type=range]').disabled=true;one('#cubeName').textContent=t('Pilih gambar sendiri untuk pratonton tempatan.|Choose your own photo for local preview.');return}
    const result=ctx.createImageData(canvas.width,canvas.height);
    const {rows,size}=cube||{size:2,rows:[[.05,.03,.12],[1,.1,.04],[.19,.82,.09],[1,.88,.12],[.08,.11,.77],[.98,.22,.76],[.26,.91,.94],[1,.95,.84]]};
    const input=original.data,out=result.data;
    for(let i=0;i<input.length;i+=4){
      const r=input[i]*(size-1)/255,g=input[i+1]*(size-1)/255,b=input[i+2]*(size-1)/255;
      const x=Math.min(r|0,size-2),y=Math.min(g|0,size-2),z=Math.min(b|0,size-2);
      for(let c=0;c<3;c++){
        let value=0;
        for(let j=0;j<8;j++){
          const weight=(j&1?r-x:1-r+x)*(j&2?g-y:1-g+y)*(j&4?b-z:1-b+z);
          value+=weight*rows[x+(j&1)+size*(y+((j>>1)&1)+size*(z+(j>>2)))][c];
        }
        out[i+c]=value*255;
      }
      out[i+3]=input[i+3];
    }
    const blended=ctx.createImageData(canvas.width,canvas.height);
    sliders(percent=>{
      for(let i=0;i<input.length;i++)blended.data[i]=input[i]+(out[i]-input[i])*percent/100;
      ctx.putImageData(blended,0,0);
    });
  };
  img.src=photo||sample;
}
one('#labGroups').innerHTML=toolGroups.map(([name])=>'<button>'+t(name)+'</button>').join('');
all('#labGroups button').forEach((b,i)=>b.onclick=()=>openLab(toolGroups[i][1][0]));
const initialTool=catalog.findIndex(row=>row[0]===document.body.dataset.tool);
openLab(Math.max(initialTool,0),initialTool>=0);
