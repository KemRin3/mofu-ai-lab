const by=id=>document.getElementById(id);
const standard={mass:1,restitution:.55,friction:.35,softness:.5};
const common={height:2,speed:1.4,drag:0};
const presets=[
 ['反発','着地時刻をそろえて、最初の跳ね返りの頂点を比べる。',{restitution:.15},{restitution:.85}],
 ['摩擦','斜めに放ち、床をつかむ場合と滑り続ける場合を比べる。',{friction:.05},{friction:.8},{speed:2.5}],
 ['変形','0.1倍速で着地を見る。反発は同じでも、柔らかい側は深くつぶれ、離床が遅れる。',{softness:.12},{softness:2.4}],
 ['質量と自由落下','空気抵抗をゼロにし、硬い接触で落下を比較する。質量を変えても初回の着地時刻は一致する。',{mass:.3,softness:0},{mass:6,softness:0}],
 ['質量と空気抵抗','同じ速度に同じ抵抗力が働くと、軽い側の減速が大きくなる。',{mass:.3},{mass:4},{drag:.8}],
 ['質量と変形','同じ柔らかさの物体では、着地速度が同じでも重い側が深くつぶれる。',{mass:.3,softness:1},{mass:4,softness:1}],
 ['鉛直落下','水平初速をゼロにし、摩擦の違いが滑りに現れる条件を確かめる。',{friction:.05},{friction:.9},{speed:0}],
 ['吸収と滑走','低反発で床に残る物体と、高反発で接地を繰り返す物体の移動を比べる。',{restitution:.06,friction:.8,softness:2},{restitution:.85,friction:.1,softness:.15},{speed:2}]
];
const launch={...common},materials=[{...standard},{...standard}],colors=['#9be2cf','#ffba83'],panels=[],refreshFields=[];
let runs=[],worldWidth=8,time=0,playing=false,previous=0;
function field(parent,title,obj,key,min,max,step){
 const label=document.createElement('label'),out=document.createElement('output'),input=document.createElement('input');
 label.className='field';input.type='range';Object.assign(input,{min,max,step});input.setAttribute('aria-label',title);label.append(title,out,input);parent.append(label);
 const sync=()=>{input.value=obj[key];out.textContent=String(obj[key])};refreshFields.push(sync);
 input.oninput=()=>{obj[key]=Number(input.value);sync();mark(-1);by('guide').textContent='調整した条件で比較しています。';rebuild()};sync();
}
for(const [title,key,min,max,step] of [['共通の落下高さ (m)','height',.25,3.5,.05],['共通の水平初速 (m/s)','speed',0,3,.05],['空気抵抗 (kg/s)','drag',0,1.5,.05]])field(by('launch'),title,launch,key,min,max,step);
for(let i=0;i<2;i++){
 const box=document.createElement('article'),header=document.createElement('header'),canvas=document.createElement('canvas'),controls=document.createElement('div'),footer=document.createElement('footer');
 header.textContent=i?'B':'A';header.style.color=colors[i];canvas.width=640;canvas.height=350;canvas.setAttribute('aria-label',header.textContent+' の落下見本');controls.className='controls';
 for(const [name,key,min,max,step] of [['質量 (kg)','mass',.1,8,.1],['反発係数','restitution',0,.95,.01],['摩擦係数','friction',0,1,.01],['柔らかさ（相対値）','softness',0,3,.01]])field(controls,name,materials[i],key,min,max,step);
 box.append(header,canvas,controls,footer);by('lanes').append(box);panels.push({canvas,footer});
}
function mark(n){[...by('presets').children].forEach((b,j)=>b.setAttribute('aria-pressed',String(n===j)))}
function apply(n){const [,guide,a,b,overrides]=presets[n];Object.assign(launch,common,overrides);[a,b].forEach((m,i)=>Object.assign(materials[i],standard,m));refreshFields.forEach(f=>f());by('guide').textContent=guide;mark(n);time=0;previous=0;by('rate').value=['変形','質量と変形'].includes(presets[n][0])?'0.1':'1';rebuild()}
presets.forEach(([title],n)=>{const b=document.createElement('button');b.textContent=title;b.onclick=()=>apply(n);by('presets').append(b)});
function rebuild(){runs=materials.map(m=>simulate(m,launch));worldWidth=Math.max(5,...runs.map(r=>r.frames.at(-1).x+1));draw()}
function draw(){runs.forEach((r,i)=>{drawScene(panels[i].canvas,r,time,worldWidth,colors[i]);const f=frameAt(r,time);panels[i].footer.textContent='初回着地 '+(r.first===null?'4秒以内に未着地':r.first.toFixed(3)+' s')+'　最高反発 '+r.peak.toFixed(2)+' m　着地後の移動 '+r.distance.toFixed(2)+' m　現在のつぶれ '+(f.compression*100).toFixed(1)+' cm'});by('seek').value=time;by('clock').textContent=time.toFixed(3)+' s';by('play').textContent=playing?'一時停止':'再生'}
function tick(ms){if(playing){if(previous)time+=(ms-previous)/1000*Number(by('rate').value);if(time>=4){if(by('loop').checked)time%=4;else{time=4;playing=false}}draw()}previous=ms;requestAnimationFrame(tick)}
by('play').onclick=()=>{if(time>=4)time=0;playing=!playing;previous=0;draw()};by('restart').onclick=()=>{time=0;previous=0;draw()};by('seek').oninput=e=>{playing=false;time=Number(e.target.value);draw()};
document.addEventListener('wheel',e=>{if(e.target.matches('input[type=range],select')){e.preventDefault();window.scrollBy(0,e.deltaY)}},{passive:false});
async function exportClip(png){
 const snapshot=structuredClone({launch,materials,worldWidth,colors,layout:by('layout').value,fps:Number(by('fps').value)}),selected=snapshot.layout==='both'?[0,1]:[snapshot.layout==='A'?0:1],files=[],encode=s=>new TextEncoder().encode(s);
 const frozen=runs.slice(),tile=document.createElement('canvas'),sheet=document.createElement('canvas');tile.width=640;tile.height=350;sheet.width=tile.width*selected.length;sheet.height=380;
 by('png').disabled=by('code').disabled=true;
 try{
 files.push(['settings.json',encode(JSON.stringify(snapshot,null,2))]);
 if(png){const g=sheet.getContext('2d');for(let frame=0;frame<4*snapshot.fps;frame++){const t=frame/snapshot.fps;selected.forEach((i,j)=>{drawScene(tile,frozen[i],t,snapshot.worldWidth,colors[i]);const x=j*640;g.drawImage(tile,x,30);g.fillStyle='#111d2b';g.fillRect(x,0,640,30);g.fillStyle=colors[i];g.font='16px sans-serif';g.fillText((i?'B':'A')+'   '+t.toFixed(3)+' s',x+14,21)});const blob=await new Promise(ok=>sheet.toBlob(ok,'image/png'));files.push(['frames/'+String(frame).padStart(4,'0')+'.png',new Uint8Array(await blob.arrayBuffer())]);by('status').textContent=(frame+1)+' / '+4*snapshot.fps}}
 else{const model=[simulate,frameAt,drawScene].map(f=>f.toString()).join('\n');files.push(['model.js',encode(model)]);const source='const config='+JSON.stringify(snapshot)+';const ids='+JSON.stringify(selected)+';const runs=ids.map(i=>simulate(config.materials[i],config.launch));const canvases=ids.map(i=>{const c=document.createElement("canvas");c.width=640;c.height=350;document.body.append(c);return c});let start;function play(ms){start??=ms;ids.forEach((i,j)=>drawScene(canvases[j],runs[j],((ms-start)/1000)%4,config.worldWidth,config.colors[i]));requestAnimationFrame(play)}requestAnimationFrame(play);';files.push(['index.html',encode('<!doctype html><meta charset="utf-8"><title>物理挙動見本</title><style>body{margin:0;background:#111d2b}canvas{max-width:100%;height:auto}</style><body><script src="model.js"></script><script>'+source+'</script>')])}
 saveBlob(zipFiles(files),'physics-'+snapshot.layout+(png?'-png':'-implementation')+'.zip');by('status').textContent='書き出しました。';
 }catch(e){by('status').textContent='書き出しエラー '+e.message}finally{by('png').disabled=by('code').disabled=false}
}
by('png').onclick=()=>exportClip(true);by('code').onclick=()=>exportClip(false);apply(0);requestAnimationFrame(tick);