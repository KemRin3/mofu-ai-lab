/* Concert pitch, quarter-note beats from zero. One phrase serves every ensemble. */
const score = (() => {
  const bars = [
    {name:'Dm', bass:38, chord:[57,62,65], pulse:[62,69,65,69],
      tune:[[0,.72,65,89],[.75,.22,67,69],[1,.85,69,92],[2.25,.46,65,77],[2.75,1.10,62,83]]},
    {name:'Bb', bass:46, chord:[58,62,65], pulse:[62,65,70,65],
      tune:[[0,.48,65,83],[.5,1.12,70,96],[1.75,.22,69,69],[2,.68,65,85],[3,.76,62,78]]},
    {name:'F/A', bass:45, chord:[57,60,65], pulse:[65,69,72,69],
      tune:[[0,.73,69,90],[.75,.23,72,77],[1,.85,74,97],[2.25,.46,72,81],[2.75,1.12,69,87]]},
    {name:'C/G', bass:43, chord:[55,60,64], pulse:[64,67,72,67],
      tune:[[0,1.10,67,88],[1.25,.45,64,80],[1.75,.22,67,74],[2,.7,72,93],[3,.69,64,77]]}
  ];
  const s = {bpm:146, title:'水路を渡る風',chords:bars.map(b=>b.name),
    lead:[], chord:[], bass:[], pulse:[], drums:[]};
  function add(role,beat,len,pitch,vel,voice) {
    const e={beat,len,pitch,vel};
    if(voice) e.voice=voice;
    s[role].push(e);
  }
  bars.forEach((b,i)=>{
    const at=i*4;
    b.tune.forEach(([beat,len,pitch,vel])=>add('lead',at+beat,len,pitch,vel));
    b.chord.forEach((pitch,j)=>add('chord',at,3.82,pitch,71-j*2,['low','mid','high'][j]));
    [[0,1.30,0,91],[1.5,.40,0,69],[2,.87,0,86],[3.5,.40,0,74]].forEach(
      ([beat,len,shift,vel])=>add('bass',at+beat,len,b.bass+shift,vel)
    );
    [.5,1.5,2.5,3.5].forEach((beat,j)=>add('pulse',at+beat,.30,b.pulse[j],[77,69,75,70][j]));
    for(let j=0;j<8;j++) add('drums',at+j*.5,.12,42,[72,46,58,47,68,48,59,53][j]);
    for(const j of [0,2]) add('drums',at+j,.36,36,j===0?92:83);
    for(const j of [1,3]) add('drums',at+j,.21,38,j===3?87:83);
  });
  s.drums.sort((a,b)=>a.beat-b.beat||a.pitch-b.pitch);
  return s;
})();

function partEvents(part) {
  const octave=part.role==='drums'?0:(part.oct??0);
  return (part.role==="lead" ? score.lead : styleEvents(part))
    .filter(e=>part.role!=='chord'||!part.voice||part.voice==='all'||e.voice===part.voice)
    .map(e=>({...e,pitch:Math.max(0,Math.min(127,e.pitch+12*octave))}));
}

function partMidi(part,bpm=146) {
  const ppq=480,end=16*ppq,drums=part.role==='drums',ch=drums?9:0;
  const events=[],track=[];
  const seven=n=>Math.max(0,Math.min(127,Math.round(n)));
  const tempo=Math.round(60000000/bpm);
  track.push(0,255,81,3,(tempo>>>16)&255,(tempo>>>8)&255,tempo&255);
  track.push(0,255,88,4,4,2,24,8);
  if(!drums) track.push(0,192|ch,seven(instruments[part.instrument].gm));
  track.push(0,176|ch,7,seven((part.gain??1)*127));
  track.push(0,176|ch,10,seven(64+(part.pan??0)*((part.pan??0)>0?63:64)));
  for(const e of partEvents(part)) {
    const tick=Math.round(e.beat*ppq),off=Math.min(end,Math.max(tick+1,Math.round((e.beat+e.len)*ppq)));
    events.push({tick,status:144|ch,pitch:e.pitch,vel:e.vel});
    events.push({tick:off,status:128|ch,pitch:e.pitch,vel:0});
  }
  events.sort((a,b)=>a.tick-b.tick||a.status-b.status||a.pitch-b.pitch);
  function delta(n) {
    const bytes=[n&127];
    while((n>>>=7)>0) bytes.unshift(128|(n&127));
    track.push(...bytes);
  }
  let prev=0;
  for(const e of events) {
    delta(e.tick-prev);
    track.push(e.status,e.pitch,e.vel);
    prev=e.tick;
  }
  delta(end-prev);
  track.push(255,47,0);
  const n=track.length;
  return new Uint8Array([77,84,104,100,0,0,0,6,0,0,0,1,1,224,
    77,84,114,107,(n>>>24)&255,(n>>>16)&255,(n>>>8)&255,n&255,...track]);
}
