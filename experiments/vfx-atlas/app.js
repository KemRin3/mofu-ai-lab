const $=s=>document.querySelector(s),make=(tag,txt)=>Object.assign(document.createElement(tag),{textContent:txt??''});
let playing=!matchMedia('(prefers-reduced-motion: reduce)').matches,clock=1.7,last=performance.now(),painted=0;
let selected=null,seconds=0,playingDetail=false,opts={},job=null;
const visible=new Map(),dialog=$('dialog'),preview=$('#preview');
const lead=['FX156','FX163','FX097','FX159','FX023','FX004','FX158','FX164'];
const ordered=[...lead.map(id=>byId.get(id)),...effects.filter(d=>!lead.includes(d.id))];
const labels=()=>{$('#play').textContent=playing?'一斉停止':'一斉再生';$('#toggle').textContent=playingDetail?'一時停止':'再生'};
function drawCard(b){const d=b.fx;renderVFX(b.firstChild,d,(clock%d.duration)/d.duration)}
const observer=new IntersectionObserver(events=>{for(const e of events){if(e.isIntersecting){visible.set(e.target,true);if(playing)drawCard(e.target)}else visible.delete(e.target)}},{rootMargin:'30px'});
function list(){observer.disconnect();visible.clear();$('#grid').replaceChildren();const words=$('#query').value.trim().toLowerCase().split(/\s+/).filter(Boolean);
 const cats=$('#cat').value;const found=ordered.filter(d=>(!cats||d.cat===cats)&&words.every(w=>[d.id,d.name,d.cat,d.note,d.tags.join(' ')].join(' ').toLowerCase().includes(w)));
 for(const d of found){const b=make('button'),can=make('canvas');can.width=256;can.height=144;can.style.background='center/cover url(thumbs/'+d.id+'.webp)';b.fx=d;b.append(can,make('small',d.id+'　'+d.cat),make('strong',d.name));b.onclick=()=>openFX(d);$('#grid').append(b);observer.observe(b)}
 $('#count').textContent=found.length+' / '+effects.length+' 技法'+(found.length?'':'　検索語や分類を変更してください。');
}
function paint(){if(!selected)return;if($('#original').checked){const g=preview.getContext('2d');g.setTransform(2,0,0,2,0,0);baseFX(g,selected,seconds/selected.duration)}else renderVFX(preview,selected,seconds/selected.duration,opts)}
function selectNumber(label,key,values){const l=make('label',label+' '),s=make('select');for(const [value,txt] of values){s.append(new Option(txt,value));if(value===opts[key])s.value=value}s.onchange=()=>{opts[key]=Number(s.value);paint()};l.append(s);$('#params').append(l)}
function openFX(d){
 job?.abort();job=null;$('#zip').textContent='PNG連番 ZIP';selected=d;seconds=.28*d.duration;playingDetail=playing;opts={...d.parameters,transparent:false};
 $('#meta').textContent=d.id+'　'+d.cat+'　／　'+d.duration+' 秒';$('#title').textContent=d.name;$('#original').checked=false;$('#alpha').checked=false;$('#alphaLabel').hidden=!d.transparent;
 $('#notes').textContent=d.note+'　'+d.effect+'　用途　'+d.use;
 $('#still').textContent=d.still+'.';$('#movie').textContent=d.movie;$('#params').replaceChildren();
 selectNumber('合成強度','strength',[[.35,'35%'],[.65,'65%'],[1,'100%']]);
 const scaleLabel=({'FX032':'二値化半径','FX069':'地平線移動量','FX101':'残光幅','FX109':'分割寸法','FX131':'輝度感度','FX149':'画面内移動量','FX154':'鏡面移動量'})[d.id]||'作用範囲';
 selectNumber(scaleLabel,'scale',[[.75,'小'],[1,'標準'],[1.3,'大']]);
 if(d.family==='particles'||d.family==='energy'&&[1,2,4].includes(d.mode)||d.family==='fluid'&&[0,1,2,4,5].includes(d.mode)||d.family==='impact'&&[1,5,6].includes(d.mode)){opts.density=1;selectNumber('発生密度','density',[[.5,'疎'],[1,'標準'],[1.5,'密']])}
 if(['energy','particles','fluid','magic','wave'].includes(d.family)){opts.offsetX=0;selectNumber('発生位置','offsetX',[[-40,'左'],[0,'中央'],[40,'右']])}
 
 $('#sequence').replaceChildren();if(d.parts){const ol=make('ol');d.parts.forEach((id,i)=>{const r=recipes[d.mode][i],li=make('li'),b=make('button',byId.get(id).name);b.onclick=()=>openFX(byId.get(id));li.append(b,document.createTextNode('　'+(r[0]*d.duration).toFixed(1)+'–'+(r[1]*d.duration).toFixed(1)+' 秒'));ol.append(li)});$('#sequence').append(make('h3','演出の順序と重なり'),ol)}
 $('#related').replaceChildren();const peers=d.parts?d.parts.map(id=>byId.get(id)):effects.filter(v=>v!==d&&v.family===d.family).sort((a,b)=>Math.abs(a.mode-d.mode)-Math.abs(b.mode-d.mode)).slice(0,3);
 for(const v of peers){let b=make('button',v.name);b.onclick=()=>openFX(v);$('#related').append(b)}
 $('#status').textContent='640 × 360 px · 連番は12 fps。実装ZIPには単独で開けるHTMLとJavaScriptを同梱。';
 if(!dialog.open)dialog.showModal();dialog.scrollTop=0;history.replaceState(null,'','#'+d.id);labels();paint();
}
function tick(now){const dt=Math.min(.2,(now-last)/1000);last=now;
 if(!document.hidden){if(selected&&playingDetail){seconds+=dt*Number($('#speed').value);if(seconds>=selected.duration){if($('#loop').checked)seconds%=selected.duration;else{seconds=selected.duration;playingDetail=false;labels();paint()}}}else if(!selected&&playing)clock+=dt;
 if(now-painted>(selected?38:125)){painted=now;if(selected&&playingDetail)paint();else if(!selected&&playing)for(const b of visible.keys())drawCard(b)}}
 requestAnimationFrame(tick)
}
$('#play').onclick=()=>{playing=!playing;labels()};$('#restart').onclick=()=>{clock=0;playing=true;labels()};
$('#toggle').onclick=()=>{if(seconds>=selected.duration)seconds=0;playingDetail=!playingDetail;labels()};$('#rewind').onclick=()=>{seconds=0;playingDetail=true;labels();paint()};
document.addEventListener('wheel',event=>{if(event.target.matches('#speed,#params select')&&document.activeElement===event.target){event.preventDefault();dialog.scrollBy(0,event.deltaY*(event.deltaMode===1?16:1))}},{passive:false});
$('#original').onchange=paint;$('#alpha').onchange=()=>{opts.transparent=$('#alpha').checked;$('#original').checked=false;paint()};
$('#close').onclick=()=>dialog.close();dialog.onclose=()=>{job?.abort();job=null;selected=null;history.replaceState(null,'',location.href.split('#')[0])};
for(const b of document.querySelectorAll('[data-copy]'))b.onclick=async()=>{const p=$('#'+b.dataset.copy);try{await navigator.clipboard.writeText(p.textContent);$('#status').textContent='プロンプトをコピーしました。'}catch{const r=document.createRange();r.selectNodeContents(p);getSelection().removeAllRanges();getSelection().addRange(r);$('#status').textContent='選択したプロンプトをコピーしてください。'}};
function settings(d){return {...d,parameters:{...opts},h3Validation:'untested',timeline:d.parts?.map((id,i)=>({id,normalizedInterval:recipes[d.mode][i]}))}}
$('#json').onclick=()=>saveBlob(new Blob([JSON.stringify(settings(selected),null,2)],{type:'application/json'}),selected.id+'.json');
$('#png').onclick=async()=>{const d=selected,c=surface(640,360);renderVFX(c,d,seconds/d.duration,opts);saveBlob(await new Promise(ok=>c.toBlob(ok)),d.id+'.png')};
$('#code').onclick=()=>{const d=selected,def=settings(d),encoder=new TextEncoder();const deps=[...(d.parts||[]).map(id=>byId.get(id)),def];
 const files=Object.entries(sourceFiles).map(([name,s])=>[name,encoder.encode(s)]);
 files.push(['effect.json',encoder.encode(JSON.stringify(def,null,2))],['catalog.js',encoder.encode('const effects='+JSON.stringify(deps)+';')]);
 const tags=['catalog.js','studio.js','overlays.js','fields.js','composite.js','render.js'].map(n=>'<script src="'+n+'"></script>').join('');
 const html='<!doctype html><html lang="ja"><meta charset="utf-8"><title>'+d.name+'</title><style>body{margin:0;background:#152039}canvas{width:min(100vw,960px);display:block;margin:auto}</style><canvas width="640" height="360"></canvas>'+tags+'<script>const d=effects.at(-1),c=document.querySelector("canvas");function play(now){MofuVFX.render(c,d,now/1000%d.duration/d.duration,d.parameters);requestAnimationFrame(play)}requestAnimationFrame(play);</script></html>';
 files.push(['index.html',encoder.encode(html)]);saveBlob(zipFiles(files),d.id+'-implementation.zip')};
async function makeSequence(d,opt,onProgress,signal){const c=surface(640,360),files=[],n=Math.ceil(d.duration*12);
 for(let i=0;i<n;i++){if(signal.aborted)return;renderVFX(c,d,i/(n-1),opt);const blob=await new Promise(ok=>c.toBlob(ok));files.push([String(i+1).padStart(5,'0')+'.png',new Uint8Array(await blob.arrayBuffer())]);onProgress(i+1,n)}
 if(!signal.aborted) return zipFiles(files)
}
$('#zip').onclick=async()=>{if(job){job.abort();return}const own=new AbortController(),d=selected;job=own;playingDetail=false;labels();$('#zip').textContent='書き出しを中止';
 try{const blob=await makeSequence(d,{...opts},(i,n)=>{if(job===own)$('#status').textContent=i+' / '+n+' フレーム'},own.signal);if(blob){saveBlob(blob,d.id+'-12fps.zip');$('#status').textContent='PNG連番を保存しました。'}}
 catch(e){$('#status').textContent='書き出し失敗　'+e.message}
 finally{if(job===own){job=null;$('#zip').textContent='PNG連番 ZIP';if(own.signal.aborted)$('#status').textContent='書き出しを中止しました。'}}};
for(const cat of new Set(effects.map(d=>d.cat)))$('#cat').append(new Option(cat,cat));$('#cat').onchange=list;$('#query').oninput=list;
labels();list();requestAnimationFrame(tick);const initial=byId.get(location.hash.slice(1));if(initial)openFX(initial);
