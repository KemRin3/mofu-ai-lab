const $=s=>document.querySelector(s),el=(tag,txt)=>Object.assign(document.createElement(tag),{textContent:txt??''});
const all=window.catalog, visible=new Map(),grid=$('#grid'),detail=$('#detail');
let running=!matchMedia('(prefers-reduced-motion: reduce)').matches,clock=0,previous=performance.now(),current=null,detailTime=0,detailPlay=true,job=null;
const playbackLabel=()=>{$('#play').textContent=running?'一覧を一時停止':'一覧を再生';$('#toggle').textContent=detailPlay?'一時停止':'再生'};
const observer=new IntersectionObserver(events=>{for(const e of events){const b=e.target,d=b.data;
 if(e.isIntersecting){visible.set(b,d);prepare(d).then(()=>{if(b.isConnected)draw(b.firstChild,d,clock%d.duration/d.duration)}).catch(err=>b.title=err.message)}
 else visible.delete(b)}},{rootMargin:'80px'});
function list(){observer.disconnect();visible.clear();grid.replaceChildren();
 const query=$('#search').value.toLowerCase().trim().split(/\s+/).filter(Boolean),cat=$('#category').value;
 const shown=all.filter(d=>(!cat||cat===d.cat)&&query.every(q=>[d.id,d.name,d.cat,d.prompt,d.note].join(' ').toLowerCase().includes(q)));
 for(const d of shown){const b=el('button'),can=el('canvas');can.width=300;can.height=169;b.data=d;b.append(can,el('small',d.id+'　'+d.cat),el('strong',d.name));b.onclick=()=>openDetail(d);grid.append(b);observer.observe(b)}
 $('#count').textContent=shown.length+' / '+all.length+' 技法';
}
const useByCat={'基本姿勢':'会話や芝居の導入','歩行・走行':'移動芝居・ゲームの移動','跳躍・落下':'高低差のあるアクション','回転・アクロバット':'舞台・ダンスの見せ場','ダンス':'MV・振付','競技・舞台アクション':'スポーツ・舞台のアクセント','歌唱・演技・演奏':'歌詞や楽器に合わせた身体芝居','重量・抵抗':'荷重や抵抗がある作業芝居','緩急・連結':'ショット間の動作接続','擬態・特殊動作':'人外キャラクターの動き'};
function preview(){if(!current||current.frames&&!captures.has(current.id))return;const t=clamp(detailTime/current.duration);draw($('#mainView'),current,t,$('#view')?.value);if($('#outside'))draw($('#outside'),current,t,'斜め',true)}
async function openDetail(d){
 job?.abort();job=null;$('#frames').textContent='PNG連番を取得';current=d;detailTime=0;detailPlay=running;playbackLabel();
 $('#label').textContent=d.id+'　'+d.cat+'　／　'+d.duration.toFixed(1)+' 秒　／　'+(d.path?'カメラ軌道':d.frames?'実測 · CMU '+d.id:'作画モーション');
 $('#name').textContent=d.name;$('#notes').textContent=[d.note,d.effect,d.use?'用途　'+d.use:'用途　'+(useByCat[d.cat]||'MV・アニメーションの動作設計')].filter(Boolean).join('　');
 $('#prompt').textContent=d.prompt;
 $('#progress').textContent='640 × 360 / 12 fps / ZIP';$('#copy').textContent='プロンプトをコピー';
 $('#related').replaceChildren();const peers=all.filter(x=>x.cat===d.cat&&x!==d);for(const r of peers.sort((a,b)=>Math.abs(all.indexOf(a)-all.indexOf(d))-Math.abs(all.indexOf(b)-all.indexOf(d))).slice(0,3)){const b=el('button',r.name);b.onclick=()=>openDetail(r);$('#related').append(b)}
 if(!peers.length){const r=all.find(x=>x!==d&&x.mode);if(r){const b=el('button',r.name);b.onclick=()=>openDetail(r);$('#related').append(b)}}
 if(!detail.open)detail.showModal();detail.scrollTop=0;history.replaceState(null,'','#'+encodeURIComponent(d.id));
 $('#frames').disabled=$('#definition').disabled=true;
 try{await prepare(d);if(current!==d)return;$('#frames').disabled=$('#definition').disabled=false;preview()}catch(e){$('#progress').textContent=e.message}
}
$('#toggle').onclick=()=>{if(detailTime>=current.duration)detailTime=0;detailPlay=!detailPlay;playbackLabel()};
$('#again').onclick=()=>{detailTime=0;detailPlay=true;playbackLabel();preview()};
$('#close').onclick=()=>detail.close();detail.onclose=()=>{job?.abort();job=null;current=null;history.replaceState(null,'',location.href.split('#')[0])};
$('#play').onclick=()=>{running=!running;playbackLabel()};$('#reset').onclick=()=>{clock=0;running=true;playbackLabel()};
$('#view')?.addEventListener('change',preview);
$('#copy').onclick=async()=>{try{await navigator.clipboard.writeText(current.prompt);$('#copy').textContent='コピー済み'}catch{const r=document.createRange();r.selectNodeContents($('#prompt'));getSelection().removeAllRanges();getSelection().addRange(r);$('#copy').textContent='選択範囲をコピーしてください'}};
$('#definition').onclick=()=>exportDefinition(current);
$('#frames').onclick=async()=>{if(job){job.abort();return}const own=new AbortController();job=own;$('#frames').textContent='書き出しを中止';detailPlay=false;playbackLabel();
 try{await exportFrames(current,$('#view')?.value||'斜め',(i,n)=>$('#progress').textContent=i+' / '+n+' フレーム',own.signal);
 if(!own.signal.aborted)$('#progress').textContent='PNG連番のZIPを作成しました。'}catch(e){$('#progress').textContent=e.message}
 finally{if(job===own){job=null;$('#frames').textContent='PNG連番を取得';if(own.signal.aborted)$('#progress').textContent='書き出しを中止しました。'}}};
for(const cat of new Set(all.map(d=>d.cat)))$('#category').append(new Option(cat,cat));
$('#category').onchange=list;$('#search').oninput=list;playbackLabel();list();
let lastPaint=-100;
function tick(now){const dt=Math.min(.25,(now-previous)/1000);previous=now;
 if(!document.hidden){if(current&&detailPlay){detailTime+=dt*Number($('#speed').value);if(detailTime>=current.duration){if($('#loop').checked)detailTime%=current.duration;else{detailTime=current.duration;detailPlay=false;playbackLabel();preview()}}}
 else if(!current&&running)clock+=dt;
 if(now-lastPaint>(current?40:85)){lastPaint=now;if(current){if(detailPlay)preview()}else if(running)for(const [b,d] of visible){if(!d.frames||captures.has(d.id))draw(b.firstChild,d,clock%d.duration/d.duration)}}}
 requestAnimationFrame(tick)}
requestAnimationFrame(tick);const initial=all.find(d=>d.id===decodeURIComponent(location.hash.slice(1)));if(initial)openDetail(initial);
