/* The 4-bar score is repeated verbatim. Arrangement changes belong to the mixer. */
const demoScore = {
  title: '明け方の連絡橋',
  bpm: 120, meter: [4, 4], bars: 16, patternBars: 4, repeat: 4,
  noteUnit: 'MIDI note numbers; positions and lengths in quarter-note beats',
  melodyFields: ['beatInBar', 'lengthBeats', 'pitch', 'touch'],
  chords: [
    {name:'Dm(add9)', bass:38, notes:[53,57,62,64]},
    {name:'B♭maj7', bass:34, notes:[53,57,58,62]},
    {name:'F(add9)/A', bass:33, notes:[53,55,60,65]},
    {name:'C(add9)', bass:36, notes:[52,55,60,62]}
  ],
  melody: [
    [[0,.70,69,.91],[.75,.20,72,.63],[1,1.22,74,1],[2.5,.38,76,.71],[3,.83,77,.93]],
    [[0,1.36,74,.94],[1.5,.39,72,.66],[2,.66,69,.84],[2.75,.23,67,.62],[3,1,65,.86]],
    [[0,.7,69,.86],[.75,.21,72,.67],[1,1.14,77,.98],[2.5,.40,76,.74],[3,.88,72,.89]],
    [[0,1.32,67,.87],[1.5,.4,69,.68],[2,.64,72,.86],[2.75,.20,71,.63],[3,.85,67,.85]]
  ]
};

function makeDemo(ctx) {
  const rate=24000, length=32*rate, sec=.5, tau=2*Math.PI;
  const names=['lead','chords','bass','drums','top','fill'];
  const buffers=Object.fromEntries(names.map(name=>[name,ctx.createBuffer(1,length,rate)]));
  const parts=Object.fromEntries(names.map(name=>[name,buffers[name].getChannelData(0)]));
  const hz=note=>440*Math.pow(2,(note-69)/12);
  const table=Float32Array.from({length:8192},(_,n)=>Math.sin(tau*n/8192));
  const sin=cycles=>table[Math.floor(cycles*8192)&8191];
  let seed=27061;
  function noise(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2147483648-1}
  function event(target,beat,duration,voice){
    const offset=Math.round(beat*sec*rate), frames=Math.min(length-offset,Math.ceil(duration*rate));
    for(let n=0;n<frames;n++) parts[target][offset+n]+=voice(n/rate);
  }
  function tone(target,beat,lengthBeats,midi,touch,gain){
    const f=hz(midi),gate=lengthBeats*sec,tail=target==='bass'?.045:target==='lead'?.14:.19;
    const attack=target==='chords'?.034:target==='lead'?.011:.007;
    event(target,beat,gate+tail,t=>{
      const phase=t*f, release=t>gate?Math.pow(Math.max(0,1-(t-gate)/tail),2):1;
      const env=Math.min(1,t/attack)*release;
      if(target==='bass')return gain*touch*env*(.71+.29*Math.exp(-5*t))*(sin(phase)+.27*sin(2*phase)+.10*sin(3*phase)*Math.exp(-12*t));
      if(target==='chords')return gain*touch*env*(.6+.4*Math.exp(-3*t))*(sin(phase)+.27*sin(phase*1.0018)+.2*sin(2*phase)+.08*sin(3*phase));
      const vibrato=.025*Math.min(1,t/.35)*sin(5.2*t);
      return gain*touch*env*(.67+.33*Math.exp(-6*t))*(sin(phase+vibrato+.13*sin(phase*2)*Math.exp(-7*t))+.19*sin(phase*2)+.08*sin(phase*3));
    });
  }
  function kick(beat,level){event('drums',beat,.33,t=>level*Math.min(1,t/.003)*Math.exp(-16*t)*sin(48*t+3.7*(1-Math.exp(-32*t))))}
  function snare(target,beat,level){
    let low=0;event(target,beat,.19,t=>{
      const white=noise();low+=.33*(white-low);
      return level*Math.min(1,t/.002)*(.55*(white-low)*Math.exp(-22*t)+.46*sin(167*t+.42*(1-Math.exp(-28*t)))*Math.exp(-31*t));
    });
  }
  function hat(beat,open,level){
    let previous=0;event('top',beat,open?.18:.075,t=>{
      const white=noise(),high=white-previous;previous=white;
      return level*Math.min(1,t/.0015)*Math.exp(-t*(open?26:80))*(.58*high+.19*sin(3421*t)*sin(4231*t));
    });
  }
  for(let bar=0;bar<16;bar++){
    const i=bar%4,base=bar*4,ch=demoScore.chords[i];
    for(const [pos,len,note,touch] of demoScore.melody[i])tone('lead',base+pos,len,note,touch,.18);
    ch.notes.forEach((n,j)=>tone('chords',base+.011*j,3.74,n,.96-j*.04,.035));
    [[0,.86,ch.bass,1],[1.5,.39,ch.bass+12,.69],[2,.92,ch.bass,.94],[3.5,.38,ch.bass+7,.70]].forEach(
      ([pos,len,note,touch])=>tone('bass',base+pos,len,note,touch,.19)
    );
    kick(base,.32);kick(base+2,.29);if(i%2===1)kick(base+2.75,.16);
    snare('drums',base+1,.24);snare('drums',base+3,.25);
    for(let n=0;n<8;n++)hat(base+n*.5,n===7,[.09,.047,.065,.045,.08,.047,.066,.066][n]);
    for(let n=0;n<16;n++)snare('fill',base+n*.25,.075+.085*(n%4)/3+.047*n/15);
  }
  // Short reflection on the melody helps it read in both sparse and dense mixes.
  const lead=parts.lead,delay=Math.round(.1875*rate);
  for(let i=length-1;i>=delay;i--)lead[i]+=.13*lead[i-delay];
  // A common linear trim preserves the balance between parts in every comparison.
  let peak=0;
  for(let i=0;i<length;i++){
    let worstCase=0;
    for(const name of names)worstCase+=Math.abs(parts[name][i]);
    peak=Math.max(peak,worstCase);
  }
  const trim=Math.min(1,.94/Math.max(.001,peak));
  for(const name of names){
    const data=parts[name];
    for(let i=0;i<length;i++)data[i]*=trim*Math.min(1,i/72,(length-1-i)/96);
  }
  return buffers;
}
