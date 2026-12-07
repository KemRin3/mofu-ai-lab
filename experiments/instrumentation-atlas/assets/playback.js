const baseDrum={role:'drums',instrument:'drums',oct:0,gain:.55,pan:0},roleNames={lead:'旋律',chord:'和音',bass:'ベース',pulse:'刻み',drums:'ドラム'},voiceNames={low:'下声',mid:'内声',high:'上声'};
const choices=[structuredClone(ensembles[0]),structuredClone(ensembles[1])],stems=new Map(),soundCache=new Map();
let bpm=score.bpm,offset=0,scope='all',heard=0,context,master,graph=null,held=0,assetSerial=0;
function contextForAudio(){if(!context){context=new AudioContext();master=context.createGain();master.gain.value=Number(document.getElementById('volume').value);const limiter=context.createDynamicsCompressor();limiter.threshold.value=-2;limiter.knee.value=0;limiter.ratio.value=18;master.connect(limiter).connect(context.destination)}return context}
const span=()=>960/bpm;
const stemKey=p=>[p.role,p.instrument,p.voice||'all'].join('/');
function userBuffer(asset,oct){const ctx=contextForAudio(),rate=24000,n=Math.round(span()*rate),b=ctx.createBuffer(Math.min(2,asset.buf.numberOfChannels),n,rate),ratio=2**oct;
 for(let ch=0;ch<b.numberOfChannels;ch++){const src=asset.buf.getChannelData(ch),sr=asset.buf.sampleRate,out=b.getChannelData(ch),start=Math.round(offset*sr),sourceN=Math.min(src.length-start,Math.round(span()*sr));
 const read=pos=>{const x=(pos*sr/rate%sourceN+sourceN)%sourceN,i=Math.floor(x);return src[start+i]*(1-x+i)+src[start+(i+1)%sourceN]*(x-i)};
 if(oct===0){for(let i=0;i<n;i++)out[i]=read(i)}else{const hop=480;for(let i=0;i<n;i++){const center=Math.floor(i/hop)*hop,t=(i-center)/hop,w=.5+.5*Math.cos(Math.PI*t);out[i]=read(center+(i-center)*ratio)*w+read(center+hop+(i-center-hop)*ratio)*(1-w)}}}
 return b}
function sound(p){const asset=stems.get(stemKey(p)),key=[bpm,offset,stemKey(p),p.oct,asset?.serial||0].join(':');if(soundCache.has(key))return soundCache.get(key);const c=contextForAudio(),b=asset?userBuffer(asset,p.oct):p.role==='drums'?renderDrums(c,score.drums,bpm):renderVoice(c,p.instrument,partEvents(p),bpm);
 if(soundCache.size>55)soundCache.delete(soundCache.keys().next().value);soundCache.set(key,b);return b}
function mix(i){const c=contextForAudio(),rate=24000,n=Math.round(span()*rate),buf=c.createBuffer(2,n,rate),l=buf.getChannelData(0),r=buf.getChannelData(1);
 for(const p of choices[i].parts){if(p.muted||(scope!=='all'&&scope!==p.role))continue;const b=sound(p),left=b.getChannelData(0),right=b.getChannelData(b.numberOfChannels-1),a=(p.pan+1)*Math.PI/4,k=p.gain*.62;const ll=k*Math.cos(a),rr=k*Math.sin(a);
 for(let j=0;j<n;j++){l[j]+=left[j]*ll;r[j]+=right[j]*rr}}
 let sq=0;for(let j=0;j<n;j+=4)sq+=l[j]*l[j]+r[j]*r[j];return {buf,rms:Math.sqrt(sq/(Math.ceil(n/4)*2))}}
function position(){return graph?(graph.beat+Math.max(0,context.currentTime-graph.when)*bpm/60)%16:held}
function source(b,to,when,beat){const s=context.createBufferSource();s.buffer=b;s.loop=true;s.connect(to);s.start(when,(beat%16)/16*b.duration);return s}
function stop(){if(!graph)return;held=position();const old=graph;graph=null;for(const s of [...old.sources,old.drum]){try{s.stop()}catch{}s.disconnect()}old.bus.disconnect()}
function updateLevels(){if(!graph)return;const rms=graph.rms,level=document.getElementById('level').checked,target=Math.min(...rms.filter(x=>x>1e-7));graph.trim.forEach((g,i)=>{g.gain.setTargetAtTime(level&&rms[i]>0?Math.min(1,target/rms[i]):1,context.currentTime,.008)})}
function start(beat){stop();held=beat%16;const c=contextForAudio(),m=choices.map((_,i)=>mix(i)),bd=sound(baseDrum),when=c.currentTime+.025,bus=c.createGain();bus.connect(master);
 const gates=m.map((_,i)=>{const g=c.createGain();g.gain.value=i===heard?1:0;g.connect(bus);return g}),trim=gates.map(g=>{const t=c.createGain();t.connect(g);return t});
 const dg=c.createGain();dg.gain.value=(scope==='all'||scope==='drums')?baseDrum.gain:0;dg.connect(bus);graph={beat:held,when,bus,gates,trim,rms:m.map(x=>x.rms),sources:m.map((x,i)=>source(x.buf,trim[i],when,held)),drum:source(bd,dg,when,held),dg};updateLevels()}
function refresh(i){if(!graph)return;const m=mix(i),c=context,at=c.currentTime+.012,b=(graph.beat+Math.max(0,at-graph.when)*bpm/60)%16,old=graph.sources[i];old.stop(at);old.onended=()=>old.disconnect();graph.sources[i]=source(m.buf,graph.trim[i],at,b);graph.rms[i]=m.rms;updateLevels()}
function switchLane(i){heard=i;if(graph){const t=context.currentTime;graph.gates.forEach((g,j)=>{const p=g.gain;if(p.cancelAndHoldAtTime)p.cancelAndHoldAtTime(t);else p.cancelScheduledValues(t);p.linearRampToValueAtTime(j===i?1:0,t+.010)})}}
