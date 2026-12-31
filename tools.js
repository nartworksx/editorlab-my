const toolGroups=[
 ['Imej & warna|Image & colour',[0,2,6,9,14]],['Video',[5,3,4]],['Audio',[1,12]],['Sosial|Social',[7,8]],['Utiliti|Utilities',[10,11,13]]
];
const toolGroup=i=>toolGroups.findIndex(g=>g[1].includes(i));
let releaseTool=()=>{};
function downloadBlob(blob,filename){
  if(!blob)return notify('Eksport gagal.|Export failed.');
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=filename;a.click();
  notify('Muat turun dimulakan.|Download started.');
  setTimeout(()=>URL.revokeObjectURL(a.href),30000);
}
function exportCanvas(canvas,filename,mime='image/png',quality=.92){
  canvas.toBlob(blob=>downloadBlob(blob,filename),mime,quality);
}
function canvasPhoto(ready,max=4096){
  onPhoto();
  const img=new Image(),canvas=one('.monitor canvas');
  img.onload=()=>{
    if(!canvas.isConnected)return;
    const scale=Math.min(1,max/Math.max(img.width,img.height));
    canvas.width=Math.max(1,Math.round(img.width*scale));canvas.height=Math.max(1,Math.round(img.height*scale));
    const ctx=canvas.getContext('2d');
    ctx.drawImage(img,0,0,canvas.width,canvas.height);ready(canvas,ctx,img);
  };
  img.src=photo||sample;
}
function convert(){
  layout(t('Tukar format imej|Convert image'),'<canvas></canvas>',upload+
    '<label>Format<select><option>PNG</option><option>WebP</option><option>JPEG</option></select></label><p id="dims"></p><button class="btn" id="convert" disabled>'+t('Muat turun|Download')+'</button>');
  canvasPhoto((canvas,ctx,img)=>{
    one('#dims').textContent=canvas.width+' × '+canvas.height+' px · '+t('Maksimum 4096 px. JPEG berlatar putih.|4096 px maximum. JPEG uses white backing.');
    const btn=one('#convert');btn.disabled=false;
    btn.onclick=()=>{
      const format=one('.params select').value.toLowerCase();
      ctx.clearRect(0,0,canvas.width,canvas.height);
      if(format==='jpeg'){ctx.fillStyle='white';ctx.fillRect(0,0,canvas.width,canvas.height)}
      ctx.drawImage(img,0,0,canvas.width,canvas.height);
      canvas.toBlob(blob=>{
        if(blob?.type!=='image/'+format)return notify('Format tidak disokong.|Unsupported format.');
        downloadBlob(blob,'EditorLab.'+format)
      },'image/'+format,.93);
    };
  });
}
function palette(){
  layout(t('Warna dominan|Dominant colours'),'<canvas></canvas>',upload+'<div id="swatches"></div><p>'+t('Tekan warna untuk salin kod HEX.|Select a colour to copy its HEX code.')+'</p>');
  canvasPhoto((canvas,ctx)=>{
    const data=ctx.getImageData(0,0,canvas.width,canvas.height).data,counts=new Map();
    for(let i=0;i<data.length;i+=4){
      if(data[i+3]<128)continue;
      const key=(data[i]>>5)*64+(data[i+1]>>5)*8+(data[i+2]>>5);
      const row=counts.get(key)||[0,0,0,0];row[3]++;
      for(let j=0;j<3;j++)row[j]+=data[i+j];
      counts.set(key,row);
    }
    if(!counts.size)one('#swatches').textContent=t('Imej lutsinar|Transparent image');
    for(const row of [...counts.values()].sort((a,b)=>b[3]-a[3]).slice(0,6)){
      const hex='#'+row.slice(0,3).map(c=>Math.round(c/row[3]).toString(16).padStart(2,'0')).join('').toUpperCase();
      const b=document.createElement('button');b.textContent=hex;b.style.borderLeft='24px solid '+hex;
      b.onclick=async()=>{try{await navigator.clipboard.writeText(hex);notify(hex+' ✓')}catch{prompt('HEX',hex)}};
      one('#swatches').append(b);
    }
  },512);
}
function thumbnail(){
  layout('YouTube · 16:9',`<div id="thumb"><img alt="" src="${picture()}"><strong></strong><span>EDITORLAB MY</span></div>`,upload+
    '<label>'+t('Tajuk video|Video title')+'<input maxlength="100" value="BUILT FOR CREATORS."></label>'+range('Lebar kad|Card width',180,450,325));
  onPhoto();const input=one('.params input[maxlength]');
  input.oninput=()=>one('#thumb strong').textContent=input.value;input.oninput();
  sliders(w=>one('#thumb').style.width=w+'px');
}
function safeZone(){
  layout(t('Panduan zon selamat|Safe zone guide'),`<div id="safe"><img src="${picture()}" alt=""><div>SAFE</div></div>`,
    upload+'<label>Platform<select><option>TikTok</option><option>Instagram Reels</option><option>YouTube Shorts</option></select></label><p>'+t('Kekalkan teks di dalam garis putus-putus. Anggaran ini boleh berubah mengikut peranti dan paparan aplikasi.|Keep text within the dashed outline. These estimates vary by device and app layout.')+'</p>');
  onPhoto();
  const select=one('.params select');
  select.onchange=()=>one('#safe div').style.inset=['12% 19% 25% 8%','15% 14% 24% 8%','10% 18% 22% 7%'][select.selectedIndex];select.onchange();
}
function grain(){
  layout('Film grain · PNG','<canvas width="1920" height="1080"></canvas>',range('Kelegapan|Opacity',5,100,32)+range('Saiz|Size',1,5,2)+
    '<p>'+t('Lapisan lutsinar 1920 × 1080. Cuba mod Overlay.|Transparent 1920 × 1080 layer. Try Overlay mode.')+'</p><button class="btn">PNG ↓</button>');
  const canvas=one('.monitor canvas'),ctx=canvas.getContext('2d');
  sliders((opacity,size)=>{
    const source=document.createElement('canvas');source.width=1920/size;source.height=1080/size;
    const g=source.getContext('2d'),image=g.createImageData(source.width,source.height);
    for(let i=0;i<image.data.length;i+=4){
      image.data[i]=image.data[i+1]=image.data[i+2]=Math.random()*255;image.data[i+3]=opacity*2.55;
    }
    g.putImageData(image,0,0);ctx.clearRect(0,0,1920,1080);ctx.imageSmoothingEnabled=false;ctx.drawImage(source,0,0,1920,1080);
  });
  one('.params button').onclick=()=>exportCanvas(canvas,'film-grain.png');
}
const rateSelect='<select>'+[24,25,30,48,50,60,100,120].map(n=>'<option>'+n+'</option>').join('')+'</select>';
function timecode(){
  layout('HH:MM:SS:FF','<div class="readout"></div>','<label>FPS'+rateSelect+'</label><label>Timecode A<input value="00:01:00:00" maxlength="11"></label><label>+ / −<select><option>+</option><option>−</option></select></label><label>Timecode B<input value="00:00:10:12" maxlength="11"></label>');
  const [fps,op]=all('.params select');
  function update(){
    const rate=+fps.value;
    const [a,b]=all('.params input').map(el=>{
      if(!/^\d{2}:\d{2}:\d{2}:\d{2,3}$/.test(el.value))return NaN;
      const [h,m,s,f]=el.value.split(':').map(Number);
      return m<60&&s<60&&f<rate?((h*60+m)*60+s)*rate+f:NaN;
    });
    const value=op.value==='+'?a+b:a-b,n=Math.abs(value);
    one('.readout').textContent=Number.isFinite(n)?(value<0?'−':'')+[Math.floor(n/rate/3600),Math.floor(n/rate/60)%60,Math.floor(n/rate)%60,n%rate].map((x,i)=>String(x).padStart(i===3&&rate>100?3:2,'0')).join(':'):t('Semak kod masa|Check timecode');
  }
  all('.params input,.params select').forEach(el=>el.oninput=update);update();
}
function slow(){
  layout('Slow motion','<div class="readout"></div>',`<label>${t('Rakaman|Capture')} FPS<input type="number" min="1" value="120"></label><label>Timeline FPS<input type="number" min="1" value="24"></label><p>${t('Kelajuan untuk memainkan setiap bingkai sekali.|Playback speed to use each frame once.')}</p>`);
  function calc(){
    const [a,b]=all('.params input').map(el=>+el.value);
    one('.readout').textContent=a>0&&b>0?(b/a*100).toFixed(2)+'%':'—';
  }
  all('.params input').forEach(el=>el.oninput=calc);calc();
}
function picker(accept){return '<label class="file">'+t('Pilih fail|Choose file')+'<input type="file" accept="'+accept+'"></label>'}
function metadata(){
  layout(t('Maklumat fail|File details'),'<div class="fileInfo"></div>',picker('image/*,audio/*,video/*')+'<p>'+t('Nama, format, saiz, tarikh ubah dan dimensi atau durasi jika tersedia.|Name, format, size, modification date and dimensions or duration when available.')+'</p>');
  const area=one('.fileInfo');area.textContent=t('Tiada fail|No file');
  let src;
  releaseTool=()=>URL.revokeObjectURL(src);
  one('.params input').onchange=e=>{
    const f=e.target.files[0];if(!f)return;
    URL.revokeObjectURL(src);src=URL.createObjectURL(f);
    area.textContent=[f.name,f.type,(f.size/1e6).toFixed(3)+' MB',new Date(f.lastModified).toLocaleDateString()].join('\n');
    const image=f.type.startsWith('image/'),media=image?new Image():document.createElement('video');
    media.onerror=()=>{if(media.src===src)area.textContent+=t("\nFormat tidak boleh dipratonton.|\nPreview unavailable.")};
    media.preload='metadata';
    media.onload=media.onloadedmetadata=()=>{
      if(media.src!==src)return;
      const w=media.videoWidth||media.naturalWidth,h=media.videoHeight||media.naturalHeight;
      if(w)area.textContent+='\n'+w+' × '+h+' px';
      if(Number.isFinite(media.duration))area.textContent+='\n'+media.duration.toFixed(2)+' s';
    };
    media.src=src;
  };
}
function wav(buf,from,to){
  const rate=buf.sampleRate,channels=Math.min(2,buf.numberOfChannels);
  const start=Math.floor(rate*from),frames=Math.min(buf.length,Math.round(rate*to))-start;
  const size=frames*channels*2,view=new DataView(new ArrayBuffer(size+44));
  const word=(i,s)=>[...s].forEach((c,j)=>view.setUint8(i+j,c.charCodeAt(0)));
  const u16=(i,x)=>view.setUint16(i,x,true),u32=(i,x)=>view.setUint32(i,x,true);
  word(0,'RIFF');u32(4,size+36);word(8,'WAVEfmt ');u32(16,16);u16(20,1);u16(22,channels);u32(24,rate);u32(28,rate*channels*2);u16(32,channels*2);u16(34,16);word(36,'data');u32(40,size);
  for(let c=0;c<channels;c++){
    const data=buf.getChannelData(c);
    for(let i=0;i<frames;i++)view.setInt16(44+(i*channels+c)*2,32767*Math.min(1,Math.max(-1,data[start+i])),true);
  }
  return new Blob([view],{type:'audio/wav'});
}
function trimAudio(){
  layout(t('Potong audio|Trim audio'),'<audio controls></audio>',picker('audio/*')+
    '<label>'+t('Mula|Start')+' (s)<input type="number" min="0" step=".01" value="0"></label><label>'+t('Tamat|End')+' (s)<input type="number" min="0" step=".01"></label><button class="btn" disabled>WAV ↓</button><p>PCM 16-bit · 50 MB max</p>');
  const [input,a,b]=all('.params input'),button=one('.params button'),player=one('.monitor audio');
  let buf,source,job=0;
  releaseTool=()=>{job++;player.pause();URL.revokeObjectURL(source)};
  input.onchange=async()=>{
    const file=input.files[0];if(!file)return;
    releaseTool();button.disabled=true;
    if(file.size>50e6)return notify('Fail terlalu besar.|File too large.');
    const id=job,ctx=new AudioContext();
    try{
      const result=await ctx.decodeAudioData(await file.arrayBuffer());
      if(id!==job)return;
      buf=result;source=URL.createObjectURL(file);player.src=source;
      a.value=0;b.value=buf.duration.toFixed(3);button.disabled=false;
    }catch{notify('Audio tidak disokong.|Unsupported audio.')}finally{ctx.close()}
  };
  a.onchange=()=>{if(buf)player.currentTime=Math.min(buf.duration,Math.max(0,+a.value))};
  player.ontimeupdate=()=>{if(player.currentTime>=+b.value&&!player.paused)player.pause()};
  button.onclick=()=>{
    if(a.value===''||+a.value<0||+b.value-+a.value<.001||+b.value>buf.duration+.001)return notify('Semak julat masa.|Check time range.');
    downloadBlob(wav(buf,+a.value,+b.value),'EditorLab.wav');
  };
}
function compress(){
  layout(t('Mampat video|Compress video'),'<video playsinline controls></video>',picker('video/*')+
    '<label>Mbps<select><option>1</option><option>2</option><option>4</option></select></label><p id="report"></p><button class="btn" disabled>'+t('Mula|Start')+'</button><a hidden download="EditorLab.webm">WebM ↓</a>');
  const video=one('.monitor video'),input=one('.params input'),go=one('.params button'),report=one('#report'),link=one('.params a');
  if(!video.captureStream||!window.MediaRecorder||!MediaRecorder.isTypeSupported('video/webm')){
    report.textContent=t('Gunakan Edge atau Chrome desktop untuk WebM.|Use desktop Edge or Chrome for WebM.');input.disabled=true;return;
  }
  report.textContent=t('Eksport WebM masa nyata. Kekalkan tab aktif. Fail kecil mungkin menjadi lebih besar.|Real-time WebM export. Keep this tab active. Small files may grow.');
  let src,result,rec,stream,disposed=false,cancel=false;
  const stop=()=>{if(rec?.state==='recording')rec.stop();video.pause();stream?.getTracks().forEach(track=>track.stop())};
  releaseTool=()=>{disposed=true;stop();URL.revokeObjectURL(src);URL.revokeObjectURL(result)};
  input.onchange=()=>{
    if(!input.files.length)return;
    go.disabled=true;link.hidden=true;URL.revokeObjectURL(src);
    progress.hidden=true;
    if(input.files[0].size>500e6){notify('Had video 500 MB.|500 MB video limit.');return}
    src=URL.createObjectURL(input.files[0]);video.src=src;
  };
  video.onloadeddata=()=>{go.disabled=!video.videoWidth};
  video.onerror=()=>{go.disabled=true;report.textContent=t('Video tidak disokong.|Unsupported video.')};
  const progress=document.createElement('progress');
  progress.max=100;progress.hidden=true;progress.setAttribute('aria-label',t('Kemajuan eksport|Export progress'));report.after(progress);
  video.ontimeupdate=()=>{if(rec?.state==='recording'&&video.duration){
    progress.value=Math.min(99,Math.floor(video.currentTime/video.duration*100));
    report.textContent=t('Eksport |Export ')+progress.value+'%';
  }};
  video.onended=stop;
  go.onclick=async()=>{
    if(rec?.state==='recording'){cancel=true;stop();return}
    const parts=[];cancel=false;go.disabled=true;input.disabled=true;link.hidden=true;
    video.controls=false;video.currentTime=0;
    try{
      stream=video.captureStream();
      rec=new MediaRecorder(stream,{mimeType:'video/webm',videoBitsPerSecond:+one('.params select').value*1e6});
      rec.ondataavailable=e=>{if(e.data.size)parts.push(e.data)};
      rec.onstop=()=>{
        if(disposed)return;
        go.disabled=false;input.disabled=false;go.textContent=t('Mula|Start');video.controls=true;
        progress.value=100;progress.hidden=cancel;
        if(cancel||!parts.length){report.textContent=t('Tiada eksport.|No export.');return}
        const file=new Blob(parts,{type:'video/webm'});
        URL.revokeObjectURL(result);result=URL.createObjectURL(file);
        link.href=result;link.hidden=false;
        report.textContent=(input.files[0].size/1e6).toFixed(2)+' MB → '+(file.size/1e6).toFixed(2)+' MB'+(file.size>=input.files[0].size?t(' · Fail asal lebih kecil atau sama saiz.|Original is smaller or the same size.'):'');
      };
      rec.onerror=()=>{cancel=true;stop()};
      progress.hidden=false;progress.value=0;rec.start(500);
      await video.play();
      go.disabled=false;go.textContent=t('Batal|Cancel');
      report.textContent=t('Mengeksport…|Exporting…');
    }catch{
      cancel=true;stop();video.controls=true;input.disabled=false;go.disabled=false;
      report.textContent=t('Eksport gagal. Cuba format lain.|Export failed. Try a different format.');
    }
  };
}
