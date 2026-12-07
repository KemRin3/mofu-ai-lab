/* GM numbers are zero-based. These are original synthesized comparison voices. */
const instruments = {
  piano:   {name:'ピアノ',gm:0},
  ep:      {name:'エレクトリックピアノ',gm:4},
  harp:    {name:'ハープ',gm:46},
  nylon:   {name:'ナイロン弦ギター',gm:24},
  guitar:  {name:'スチール弦ギター',gm:25},
  strings: {name:'ストリングス',gm:48},
  cello:   {name:'チェロ',gm:42},
  flute:   {name:'フルート',gm:73},
  clarinet:{name:'クラリネット',gm:71},
  oboe:    {name:'オーボエ',gm:68},
  horn:    {name:'ホルン',gm:60},
  trumpet: {name:'トランペット',gm:56},
  bass:    {name:'フィンガーベース',gm:33},
  sub:     {name:'シンセベース',gm:38},
  marimba: {name:'マリンバ',gm:12},
  vibes:   {name:'ビブラフォン',gm:11},
  pad:     {name:'ウォームパッド',gm:89},
  organ:   {name:'ドローバーオルガン',gm:16}
};

const ensembleSynth = (() => {
  const rate=24000, tableSize=2048, mask=tableSize-1, tau=Math.PI*2;
  const sine=Float32Array.from({length:tableSize},(_,i)=>Math.sin(i*tau/tableSize));
  // Harmonic weights, attack, release, natural decay, transient brightness decay,
  // vibrato depth in cents and chorus detune in cents respectively.
  const profiles={
    piano:   [[1,.55,.28,.19,.11,.07,.04,.03],.004,.14,1.05,.18,0,2.1],
    ep:      [[1,.31,.09,.065,.03],.006,.21,.95,.20,0,0],
    harp:    [[1,.63,.36,.18,.065,.025],.006,.29,1.2,.24,0,0],
    nylon:   [[1,.55,.38,.08,.22,.13,.03,.04],.009,.105,1.35,.091,0,0],
    guitar:  [[1,.76,.45,.235,.05,.21,.17,.14,.10,.065,.03],.004,.17,1.05,.16,0,.8],
    strings: [[1,.78,.56,.43,.34,.30,.22,.17,.15,.13,.09,.06],.068,.19,0,.16,8,7],
    cello:   [[1,.82,1.03,.30,.48,.33,.18,.12,.10,.075,.055,.04],.044,.16,0,.12,13,0],
    flute:   [[1,.12,.075,.018],.036,.085,0,.10,10,0],
    clarinet:[[1,.045,.81,.05,.34,.034,.22,.025,.08],.029,.075,0,.10,3,0],
    oboe:    [[.48,.95,.89,.62,.37,.55,.32,.17,.10,.08,.04],.027,.092,0,.14,9,0],
    horn:    [[1,.65,.54,.32,.13,.044,.02],.071,.18,0,.20,5,0],
    trumpet: [[.75,.95,.82,.72,.55,.46,.33,.24,.14,.08,.055,.03],.025,.11,0,.15,9,0],
    bass:    [[1,.62,.23,.10,.065,.033,.014],.004,.079,1.12,.091,0,0],
    sub:     [[1,.17,.05],.016,.095,.18,.20,0,0],
    marimba: [[1,.025,.012,.19,.01,.008,.01,.023],.0025,.11,3.7,.07,0,0],
    vibes:   [[1,.01,.008,.13,.008,.008,.006,.018],.004,.30,.76,.11,0,0],
    pad:     [[1,.65,.24,.20,.12,.075,.055,.03],.14,.32,0,.30,4,10],
    organ:   [[1,.63,.73,.36,.01,.20,.03,.09],.005,.036,0,.06,0,0]
  };
  const cache=new Map();
  function tables(key,pitch,freq){
    const id=key+pitch;
    if(cache.has(id))return cache.get(id);
    const bright=new Float32Array(tableSize),soft=new Float32Array(tableSize);
    const weights=profiles[key][0],count=Math.min(weights.length,Math.floor(rate*.45/freq));
    let power=0;
    for(let h=1;h<=count;h++) {
      const amp=weights[h-1],phase=(h*137)&mask;
      power+=amp*amp;
      for(let n=0;n<tableSize;n++){
        const v=amp*sine[(n*h+phase)&mask];
        bright[n]+=v;
        soft[n]+=v/(1+(h-1)*.40);
      }
    }
    const normal=1/Math.sqrt(Math.max(.01,power));
    for(let n=0;n<tableSize;n++){bright[n]*=normal;soft[n]*=normal}
    const pair={bright,soft};if(cache.size>=240)cache.delete(cache.keys().next().value);
    cache.set(id,pair);return pair;
  }
  function create(ctx,bpm){
    if(!(Number.isFinite(bpm)&&bpm>0))throw new Error('BPMが不正です');
    return ctx.createBuffer(1,Math.round(rate*16*60/bpm),rate)
  }
  function sample(table,phase){
    const t=Math.floor(phase),f=phase-t,i=t&mask;
    return table[i]+f*(table[(i+1)&mask]-table[i])
  }
  function voice(ctx,key,events,bpm) {
    const profile=profiles[key];if(!profile)throw new Error('不明な音色 '+key);
    const out=create(ctx,bpm),data=out.getChannelData(0),sec=60/bpm;
    const [,attack,release,decay,brightness,vibrato,chorus]=profile;
    for(const e of events){
      if(e.beat<0||e.beat>=16||!(e.vel>0&&e.len>0))continue;
      const start=Math.round(rate*sec*e.beat),pitch=e.pitch,f=440*2**((pitch-69)/12);
      const gate=Math.max(1,Math.round(e.len*sec*rate)),tail=Math.ceil(release*rate);
      const nmax=Math.min(data.length-start,gate+tail),v=Math.min(1,e.vel/127);
      const {bright,soft}=tables(key,pitch,f);
      const inc=f*tableSize/rate,detune=2**(chorus/1200),vDepth=vibrato*Math.LN2/1200;
      const attackFrames=rate*attack,decayStep=Math.exp(-decay/rate);
      const brightnessStep=Math.exp(-1/(rate*brightness)),tineDecay=Math.exp(-8/rate);
      let p=0,pc=tableSize*.14,pLow=.3*tableSize,trem=0,br=1,env=1,tine=1,air=0;
      let seed=(pitch*113+Math.round(e.beat*960)*91+9187)>>>0;
      for(let i=0;i<nmax;i++){
        const a=Math.min(1,(i+1)/attackFrames),sustain=i<gate?1:(1-(i-gate)/tail)**2;
        const wob=sample(sine,trem);
        let dp=inc*(1+vDepth*wob*Math.min(1,i/(rate*.20)));
        if(key==='horn'||key==='trumpet')dp*=1-.018*tine*tine*tine;
        p+=dp;pc+=inc*detune;pLow+=inc*.5;trem+=(key==='vibes'?5.35:5.1)*tableSize/rate;
        const b=decay>0?.13+br*(.54+.31*v):.58+.34*v;
        let y=sample(soft,p)*(1-b)+sample(bright,p)*b;
        if(chorus)y=.73*y+.27*sample(soft,pc);
        if(key==='ep')y+=.42*v*tine*sample(sine,p*2.99+.23*tableSize*tine*sample(sine,p*2));
        if(key==='marimba'||key==='vibes'){
          if(f*4.03<rate*.45)y+=.41*tine*sample(sine,p*4.03);
          if(f*9.93<rate*.45)y+=.13*tine*tine*sample(sine,p*9.93);
          if(key==='vibes')y*=.81+.19*wob;
        }
        if(key==='organ')y=.81*y+.19*sample(sine,pLow);
        if(key==='flute'||key==='cello'||key==='guitar'||key==='nylon'){
          seed=(Math.imul(seed,1664525)+1013904223)>>>0;
          const white=seed/2147483648-1;air+=.54*(white-air);
          y+=(white-air)*(key==='flute'?.032+.14*tine:key==='cello'?.029+.085*tine:.18*tine*tine*tine);
        }
        data[start+i]+=.29*v**1.35*y*a*env*sustain;
        env*=decayStep;br*=brightnessStep;tine*=tineDecay;
      }
    }
    return out;
  }
  function drums(ctx,events,bpm){
    const out=create(ctx,bpm),d=out.getChannelData(0),sec=60/bpm;
    for(const e of events){
      if(e.beat<0||e.beat>=16||e.vel<=0||![36,38,42].includes(e.pitch))continue;
      const start=Math.round(e.beat*sec*rate),duration=Math.min(e.pitch===36?.35:e.pitch===38?.24:.12,e.len*sec);
      const nmax=Math.min(d.length-start,Math.round(duration*rate));
      let seed=(start+e.pitch*83)>>>0,low=0,phase=0;
      for(let i=0;i<nmax;i++){
        const t=i/rate,vel=(e.vel/127)**1.35;
        seed=(Math.imul(seed,1664525)+1013904223)>>>0;
        const noise=seed/2147483648-1;low+=.32*(noise-low);
        let v;
        if(e.pitch===36){phase+=(48+120*Math.exp(-t*43))*tableSize/rate;v=.53*sample(sine,phase)*Math.exp(-t*15)}
        else if(e.pitch===38){v=.33*((noise-low)*.84+.43*sample(sine,t*180*tableSize))*Math.exp(-t*20)}
        else{v=.20*((noise-low)+.22*sample(sine,t*3511*tableSize)*sample(sine,t*4912*tableSize))*Math.exp(-t*55)}
        d[start+i]+=v*vel*Math.min(1,i/30,(nmax-i)/48)
      }
    }
    return out;
  }
  return {voice,drums};
})();
function renderVoice(ctx,key,events,bpm){return ensembleSynth.voice(ctx,key,events,bpm)}
function renderDrums(ctx,events,bpm){return ensembleSynth.drums(ctx,events,bpm)}
