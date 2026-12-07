const el=(tag,text='')=>Object.assign(document.createElement(tag),{textContent:text}),by=id=>document.getElementById(id);
const panels=[],modelId='mofu-pose-1';
function button(host,name,fn){const b=el('button',name);b.onclick=fn;host.append(b);return b}
function save(blob,name){const url=URL.createObjectURL(blob),a=el('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),30000)}
function update(p){p.rig=skeleton(p.angles);p.canvases.forEach((c,j)=>paint(c,p.rig,views[j][1],by('guide').checked));p.label.textContent=p.pose.note+(p.edited?'（調整済み）':'')}
function loadPose(p,pose,angles=pose.angles){p.pose=pose;p.angles={...angles};p.select.value=pose.id;p.edited=Object.keys(spec).some(k=>angles[k]!==pose.angles[k]);for(const [k,[input,out]] of Object.entries(p.inputs)){input.value=p.angles[k];out.textContent=input.value+'°'}update(p)}
function poseData(p){return {model:modelId,preset:p.pose.id,name:p.pose.name,angleUnit:'degrees',coordinates:'metres; +X anatomical left, +Y up, +Z forward; floor Y=0',angles:{...p.angles},joints:p.rig.points,estimatedCenter:p.rig.center,feet:p.rig.feet}}
for(const [i,letter] of ['A','B'].entries()){
 const box=el('article'),nav=el('nav'),select=el('select'),label=el('p'),row=el('div'),details=el('details'),summary=el('summary','関節を調整'),controls=el('div');row.className='views';controls.className='controls';select.setAttribute('aria-label',letter+'のポーズ');for(const pose of poses)select.add(new Option(pose.id+' '+pose.name,pose.id));
 nav.append(el('strong',letter),select);box.append(nav,label,row,details);details.append(summary,controls);by('panels').append(box);
 const p={letter,select,label,inputs:{},canvases:[]};panels.push(p);
 for(const [name] of views){const figure=el('figure'),c=el('canvas');c.width=320;c.height=400;figure.append(c,el('figcaption',name));row.append(figure);p.canvases.push(c)}
 for(const [k,[name,min,max]] of Object.entries(spec)){const lab=el('label',name),input=el('input'),out=el('output');Object.assign(input,{type:'range',min,max,step:1});lab.append(out,input);controls.append(lab);p.inputs[k]=[input,out];input.oninput=()=>{p.angles[k]=Number(input.value);out.textContent=input.value+'°';p.edited=true;update(p)}}
 select.onchange=()=>loadPose(p,poses.find(q=>q.id===select.value));
 const actions=el('nav');box.append(actions);button(actions,'元のポーズに戻す',()=>loadPose(p,p.pose));button(actions,'JSON保存',()=>save(new Blob([JSON.stringify(poseData(p),null,2)],{type:'application/json'}),p.pose.id+'-'+letter+'.json'));
 const file=el('input');file.type='file';file.accept='.json';file.hidden=true;actions.append(file);button(actions,'JSONを開く',()=>file.click());file.onchange=async()=>{try{if(!file.files[0])return;const data=JSON.parse(await file.files[0].text()),pose=poses.find(q=>q.id===data.preset);if(data.model!==modelId||!pose||!Object.entries(spec).every(([k,[,lo,hi]])=>Number.isFinite(data.angles?.[k])&&data.angles[k]>=lo&&data.angles[k]<=hi))throw Error();loadPose(p,pose,data.angles);by('status').textContent=letter+' に読み込みました。'}catch{by('status').textContent='このモデルのポーズJSONを選んでください。'}finally{file.value=''}};
 loadPose(p,poses[i?2:0]);
}
function sheet(){const selected=by('scope').value==='both'?panels:panels.filter(p=>p.letter===by('scope').value),angles=by('angle').value==='all'?[0,1,2]:[+by('angle').value];const c=el('canvas');c.width=420*angles.length;c.height=550*selected.length;const g=c.getContext('2d');g.fillStyle='#16232b';g.fillRect(0,0,c.width,c.height);
 selected.forEach((p,i)=>angles.forEach((j,col)=>{const tile=el('canvas');tile.width=420;tile.height=510;paint(tile,p.rig,views[j][1],by('guide').checked);g.drawImage(tile,col*420,i*550+40);g.fillStyle='#d8e7dc';g.font='18px sans-serif';g.fillText(p.letter+' · '+p.pose.name+'　'+views[j][0],col*420+14,i*550+28)}));return c}
by('png').onclick=()=>sheet().toBlob(blob=>save(blob,'pose-'+by('scope').value+'-'+by('angle').value+'.png'));
by('guide').onchange=()=>panels.forEach(update);
const cards=[];for(const pose of poses){const b=button(by('cards'),'',()=>loadPose(panels[by('target').value==='A'?0:1],pose)),canvas=el('canvas');canvas.width=150;canvas.height=175;b.append(canvas,el('small',pose.id+' · '+pose.group),el('strong',pose.name));paint(canvas,skeleton(pose.angles),35,false);cards.push([b,pose.group])}
for(const group of new Set(poses.map(p=>p.group)))by('group').add(new Option(group,group));by('group').onchange=()=>cards.forEach(([b,g])=>b.hidden=!!by('group').value&&by('group').value!==g);
document.addEventListener('wheel',e=>{if(e.target.matches('input[type=range],select')){e.preventDefault();window.scrollBy(0,e.deltaY)}},{passive:false});