// Onsets are quarter-note beats within one bar. Bass offsets are semitones.
const patterns = [
 ['ギターロック','バンド','guitar','bass','strum',[0,.5,1,1.5,2,2.5,3,3.5],[0,0,0,0,0,0,7,7],[0,2,2.5],[1,3],.5,'8分のダウンストロークに、ルートを反復するベースと2・4拍のスネアを合わせる。'],
 ['ハウス','クラブ','piano','sub','stab',[.5,1.5,2.5,3.5],[0,0,12,7],[0,1,2,3],[1,3],.5,'四つ打ちの隙間を裏拍のピアノとベースで押し返す。'],
 ['ルーツ・レゲエ','カリブ','organ','bass','skank',[.5,1.5,2.5,3.5],[0,7,12],[2],[2],.5,'3拍目にキックとスネアを集め、短い裏打ちの下を長いベースが横切る。'],
 ['スカ','カリブ','guitar','bass','skank',[.5,1.5,2.5,3.5],[0,4,7,12],[0,2],[1,3],.25,'全裏拍を短く切り、四分で歩くベースと細かいハットで前へ押す。'],
 ['スウィング・コンボ','ジャズ','piano','bass','comp',[.67,2,3.67],[0,4,7,10],[0,2],[1,3],.667,'四分のウォーキングに三連系のシンバルと間の空いたコンピングを重ねる。'],
 ['ボサノヴァ','ブラジル','nylon','bass','pluck',[0,1.5,2.5],[0,7,0,7],[0,2],[1.5,3],.5,'低音の二拍周期に対し、ナイロン弦の和音が小節ごとに表裏を入れ替える。'],
 ['シンコペーテッド・ファンク','バンド','guitar','bass','chop',[.25,.75,1.5,2.25,2.75,3.5],[0,12,0,7,12],[0,.75,2.5],[1,3,3.75],.25,'短く切った16分のカッティングと休符の多い低音が噛み合う。'],
 ['ハーフタイム・トラップ','ビート','pad','sub','hold',[0],[0,0,7],[0,1.75,3.25],[2],.25,'長いサブとパッドの上で3拍目だけを強調し、末尾のハットだけを連打する。'],
 ['フォーク・フィンガーピッキング','アコースティック','guitar','cello','arp',[0,.5,1,1.5,2,2.5,3,3.5],[0,7],[0],[3],1,'弦を一本ずつ往復し、交互低音と控えめな打点で旋律を支える。'],
 ['シンセウェイヴ','クラブ','pad','sub','hold',[0,2],[0,12,0,12,0,12,7,12],[0,2],[1,3],.5,'長いパッドの下でオクターブベースが8分を刻み、スネアが拍を区切る。'],
 ['ブームバップ','ビート','ep','bass','comp',[0,1.75,3],[0,7,0],[0,1.5,2.75],[1.035,3.035],.5,'短いエレピのコードと少し後ろに置いたスネアで、重心が後ろに残る。'],
 ['室内楽風オスティナート','劇伴','strings','cello','arp',[0,.75,1.5,2,2.75,3.5],[0,7],[0],[],2,'反復する分散和音に長いチェロを当て、低い打点で小節頭だけを支える。']
];
const bassTimes=[[0,.5,1,1.5,2,2.5,3,3.5],[.5,1.5,2.5,3.5],[.5,1.75,3],[0,1,2,3],[0,1,2,3],[0,1.5,2,3.5],[0,.75,1.5,2.75,3.5],[0,1.75,3.25],[0,2],[0,.5,1,1.5,2,2.5,3,3.5],[0,1.5,2.75],[0,2]];
const ensembles=patterns.map(([name,group,chord,bass,mode,hits,notes,kick,snare,hat,note],i)=>{
 const id='MS'+String(i+1).padStart(2,'0');
 const parts=['lead','chord','bass','drums'].map((role,j)=>({role,style:i,instrument:['piano',chord,bass,'drums'][j],gain:[.65,.65,.85,.74][j],pan:[0,-.18,0,.1][j],oct:0}));
 return {id,name,group,note,cue:instruments[chord].name+' × '+instruments[bass].name,parts};
});
function styleEvents(part){
 const i=part.style,[,,, ,mode,hits,notes,kick,snare,hat]=patterns[i],events=[];
 for(let bar=0;bar<4;bar++){
  const at=bar*4, pitches=score.chord.filter(e=>e.beat===at).map(e=>e.pitch),root=score.bass.find(e=>e.beat===at).pitch;
  const add=(beat,len,pitch,vel)=>events.push({beat:at+beat,len:Math.min(len,4-beat),pitch,vel});
  if(part.role==='chord'){
   const times=i===5&&bar%2?[.5,1.5,3]:hits;
   times.forEach((t,j)=>{
    if(mode==='arp')return add(t,.66,pitches[[0,1,2,1][j%4]],j%2?70:86);
    pitches.forEach((p,v)=>add(t+(mode==='strum'?v*.025:0),({hold:(times[j+1]??4)-t-.04,strum:.35,comp:.45,skank:.12,chop:.10,stab:.25,pluck:.55})[mode],p,j%2?75:87));
   });
  }else if(part.role==='bass'){
   const times=bassTimes[i];
   times.forEach((t,j)=>{let interval=notes[j];if(interval===7)interval=[7,7,8,5][bar];if(interval===4)interval=[3,4,3,5][bar];if(i===4&&j===3){const next=score.bass.find(e=>e.beat===((bar+1)%4)*4).pitch;interval=next-root-1}add(t,((times[j+1]??4)-t)*([1,6].includes(i)?.55:.9),root+interval,j%2?84:99)});
  }else if(part.role==='drums'){
   kick.forEach(t=>add(t,.36,36,98));snare.forEach(t=>add(t,.25,38,t===3.75?48:92));
   const times=i===4?[0,1,1+2/3,2,3,3+2/3]:Array.from({length:Math.round(4/hat)},(_,j)=>j*hat);
   if(i===7&&bar%2)times.push(3.625,3.875);
   times.forEach((t,j)=>add(t,.12,42,i===1&&t%1===.5?94:j%2?47:68));
  }
 }
 return events.sort((a,b)=>a.beat-b.beat||a.pitch-b.pitch);
}