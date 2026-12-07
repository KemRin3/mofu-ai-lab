const parts=['lead','chords','bass','drums','top','fill'];
const partJP=['旋律','和音','ベース','ドラム','高域','フィル'];
const groups=[[0,16,'Aメロ'],[16,32,'サビ前'],[32,48,'サビ'],[48,56,'ブレイク'],[56,64,'復帰']];
let ctx,master,graph=null,stock,held=0,activeLane=0,repeat=true;
let project={mode:'demo',bpm:120,offset:0,names:{},buffers:null};
let choices=[forms[0],forms[9]];
function partState(form,beat){let current=form.events[0];for(const event of form.events){if(event[0]>beat)break;current=event}return current}
function secs(beat){return beat*60/project.bpm}
function pos(){if(!graph)return held;const beats=graph.beat+Math.max(0,ctx.currentTime-graph.start)*project.bpm/60;return repeat?beats%64:Math.min(64,beats)}
function engine(){if(!ctx){ctx=new AudioContext();master=ctx.createGain();master.gain.value=Number(document.getElementById("volume").value);const limit=ctx.createDynamicsCompressor();limit.threshold.value=-2;limit.knee.value=0;limit.ratio.value=18;master.connect(limit).connect(ctx.destination)}return ctx}
function demoBuffers(){return stock??=makeDemo(engine())}
function cut(){if(!graph)return;held=pos();const old=graph;graph=null;for(const s of old.sources){try{s.stop()}catch{}s.disconnect()}old.out.disconnect()}
function schedule(lane){const gr=graph;if(!gr)return;const state=gr.lanes[lane],f=choices[lane],now=ctx.currentTime;
 for(let k=0;k<4;k++){const param=state.gains[k].gain;param.cancelScheduledValues(now);param.setValueAtTime(partState(f,pos())[k+1],now)}
 state.scheduled=-1;fillSchedule(lane)}
function fillSchedule(lane){const gr=graph,ls=gr.lanes[lane],f=choices[lane],now=ctx.currentTime,end=gr.start+secs(64-gr.beat),cycle=Math.max(0,Math.floor((now-end)/secs(64))+1);
 for(let pass=Math.max(cycle,ls.scheduled+1);pass<=cycle+(repeat?1:0);pass++){if(!repeat&&pass>0)break;const origin=gr.start-secs(gr.beat)+pass*secs(64);
 for(const e of f.events){const when=origin+secs(e[0]);if(when<=now+.001)continue;for(let k=0;k<4;k++){const p=ls.gains[k].gain,previous=partState(f,e[0]===0?63.999:e[0]-.000001)[k+1];p.setValueAtTime(previous,when);p.linearRampToValueAtTime(e[k+1],when+.005)}}ls.scheduled=pass}}
function startAt(b){
 cut();held=b>=64?0:Math.max(0,b);const c=engine(),buffers=project.buffers||demoBuffers(),start=c.currentTime+.025,out=c.createGain();out.connect(master);
 const lanes=choices.map((_,i)=>{const gate=c.createGain();gate.gain.value=i===activeLane?1:0;gate.connect(out);const gains=Array.from({length:4},()=>{const g=c.createGain();g.connect(gate);return g});return {gate,gains,scheduled:-1}});
 graph={beat:held,start,out,lanes,sources:[]};
 const offset=project.mode==='stems'?project.offset:0;
 for(let k=0;k<parts.length;k++){const buf=buffers[parts[k]];if(!buf)continue;const src=c.createBufferSource();src.buffer=buf;src.loop=repeat;src.loopStart=offset;src.loopEnd=offset+secs(64);
 if(k<2)src.connect(out);else for(const lane of lanes)src.connect(lane.gains[k-2]);if(repeat)src.start(start,offset+secs(held));else src.start(start,offset+secs(held),secs(64-held));graph.sources.push(src)}schedule(0);schedule(1)}
function hear(i){if(i===activeLane)return;activeLane=i;if(!graph)return;const n=ctx.currentTime;graph.lanes.forEach((l,j)=>{const p=l.gate.gain;if(p.cancelAndHoldAtTime)p.cancelAndHoldAtTime(n);else{const value=p.value;p.cancelScheduledValues(n);p.setValueAtTime(value,n)}p.linearRampToValueAtTime(j===i?1:0,n+.012)})}
function seekBeat(b){if(graph){if(b>=64){cut();held=64}else startAt(b)}else held=b}
function prepareMix(buffer,bpm,offset){
 const c=engine(),rate=Math.min(32000,buffer.sampleRate),len=Math.round(64*60/bpm*rate),ch=Math.min(2,buffer.numberOfChannels),out={};
 for(const k of ['lead','bass','drums','top','fill'])out[k]=c.createBuffer(ch,len,rate);
 const slow=1-Math.exp(-2*Math.PI*180/rate),fast=1-Math.exp(-2*Math.PI*2800/rate),envDecay=Math.exp(-1/(rate*.055)),atkDecay=Math.exp(-1/(rate*.003));
 for(let j=0;j<ch;j++){const src=buffer.getChannelData(j),arr=Object.fromEntries(Object.entries(out).map(([k,b])=>[k,b.getChannelData(j)]));let lo=0,lp=0,env=0,atk=0;
 for(let i=0;i<len;i++){const at=(offset+i/rate)*buffer.sampleRate,index=Math.min(src.length-1,Math.floor(at)),a=src[index],b=src[Math.min(src.length-1,index+1)],s=a+(b-a)*(at-index);lo+=slow*(s-lo);lp+=fast*(s-lp);const hi=s-lp,mid=lp-lo,m=Math.abs(mid);env=Math.max(m,env*envDecay);atk=atkDecay*atk+(1-atkDecay)*m;const hit=mid*Math.min(.88,Math.max(0,(m-atk)/(env+.0001))*2.4),sub=(i/rate*bpm/60*4)%1;arr.lead[i]=mid-hit;arr.bass[i]=lo;arr.drums[i]=hit;arr.top[i]=hi;arr.fill[i]=hi*Math.exp(-8*sub)*.75}}
 return out
}
