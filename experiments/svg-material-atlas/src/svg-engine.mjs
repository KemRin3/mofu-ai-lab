import {cyberFrame} from './cyber-frames.mjs';
import {productionFX} from './production-fx.mjs';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]));
export function renderSVG(r,{before=false,prefix=r.id}={}) {
  const p='m-'+prefix.replace(/[^\w-]/g,'-'), id=x=>`${p}-${x}`, url=x=>`url(#${id(x)})`;
  if(r.cyber){const {defs,body}=cyberFrame(r,before,p);return wrap(r,p,defs,body,r.motion);}
  if(r.production){const {defs,body}=productionFX(r,before,p);return wrap(r,p,defs,body,r.motion);}
  const [dark,mid,light]=r.colors;
  let defs='',under='',layers='',over='';
  const stops=colors=>colors.map((c,i)=>`<stop offset="${i/(colors.length-1)*100}%" stop-color="${c}"/>`).join('');
  const linear=(name,cs,extra='')=>{defs+=`<linearGradient id="${id(name)}" x1="0" y1="0" x2="0.84" y2="1" ${extra}>${stops(cs)}</linearGradient>`;return url(name)};
  const radial=(name,cs,extra='')=>{defs+=`<radialGradient id="${id(name)}" cx=".32" cy=".24" r=".85" ${extra}>${stops(cs)}</radialGradient>`;return url(name)};
  const filter=(name,body,region='x="-45%" y="-60%" width="190%" height="220%"')=>{defs+=`<filter id="${id(name)}" ${region} color-interpolation-filters="sRGB">${body}</filter>`;return url(name)};
  const pattern=(name,body,w=12,h=12,extra='')=>{defs+=`<pattern id="${id(name)}" width="${w}" height="${h}" patternUnits="userSpaceOnUse" ${extra}>${body}</pattern>`;return url(name)};
  const rect=(fill,extra='')=>`<rect width="640" height="400" fill="${fill}" ${extra}/>`;
  const line=(d,color,width=1,extra='')=>`<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" ${extra}/>`;
  const use=(extra='')=>`<use href="#${id('form')}" ${extra}/>`;
  const clipped=(s,extra='')=>`<g clip-path="${url('clip')}" ${extra}>${s}</g>`;
  let seed=Array.from(r.id).reduce((s,c)=>s+c.charCodeAt(0),0);
  const rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
  const noise=(name,frequency='.72',opacity='.18')=>filter(name,`<feTurbulence type="fractalNoise" baseFrequency="${frequency}" numOctaves="3" seed="8"/><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncA type="linear" slope="${opacity}"/></feComponentTransfer><feComposite in2="SourceGraphic" operator="in"/>`);
  const bloom=filter('bloom','<feGaussianBlur stdDeviation="7"/><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge>');
  const soft=filter('soft','<feGaussianBlur stdDeviation="20"/>');
  const shadow=filter('shadow','<feDropShadow dx="0" dy="9" stdDeviation="7" flood-color="#00040d" flood-opacity=".6"/>');
  const inner=filter('inner','<feGaussianBlur in="SourceAlpha" stdDeviation="9" result="b"/><feOffset in="b" dx="5" dy="8" result="o"/><feComposite in="SourceAlpha" in2="o" operator="out" result="i"/><feFlood flood-color="#000719" flood-opacity=".85"/><feComposite in2="i" operator="in"/><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode/></feMerge>');
  const gold=linear('gold',[dark,mid,light,'#fff9df',mid,dark,light,mid]);
  const spectrum=linear('spectrum',['#86dadc','#b8b1ea','#f1aeca','#f6d6a5','#a6e0b8','#77cce7','#b798df']);
  let paint=linear('base',[light,mid,dark]),stroke=light,fx=shadow;
  const k=r.kind;
  const type=r.type;
  const form=type?`<text x="320" y="226" text-anchor="middle" font-family="Georgia,serif" font-size="100" font-weight="700" letter-spacing="4">LUMEN</text>`:
    `<circle cx="183" cy="177" r="110"/><path fill-rule="evenodd" d="M526 135a65 65 0 1 1-130 0a65 65 0 1 1 130 0M503 135a42 42 0 1 0-84 0a42 42 0 1 0 84 0"/><rect x="369" y="236" width="184" height="63" rx="18"/><text x="183" y="345" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="55" letter-spacing="4">Aa</text>`;
  // clipPath accepts graphics shapes directly; referencing a <g> through <use>
  // is not portable and can silently discard every clipped texture layer.
  defs+=`<g id="${id('form')}">${form}</g><clipPath id="${id('clip')}">${form}</clipPath>`;
  const bg=radial('background',['#202d42','#0a1120']);
  let background=rect(bg)+line('M34 352H606','#8596b8',.6,'opacity=".18"');
  if(before) {
    if(r.frame) return frameSVG(r,true,p);
    if(r.scene) return sceneSVG(r,true,p);
    return wrap(r,p,defs,background+use('fill="#7387a1"'),false);
  }
  if(r.frame) return frameSVG(r,false,p);
  if(r.scene) return sceneSVG(r,false,p);
  if(['radial','curved','specular','velvet','pearl','enamel'].includes(k)) paint=radial('surface',k==='velvet'?[mid,dark,dark,mid]:[light,mid,dark]);
  if(k==='linear') paint=linear('surface',[dark,mid,light]);
  if(k==='multicolor') paint=linear('surface',['#ffc981',...r.colors,'#6d81d6']);
  if(['metal','brushed','bronze','foil','titanium','chrome','mirror','hologram','polarized','liquid','bevel'].includes(k)) {
    const colors=['chrome','mirror','liquid'].includes(k)?[dark,mid,'#f8ffff','#ffffff','#40536b','#07101f',mid,'#ffffff',dark]:
      ['hologram','polarized'].includes(k)?['#5f859d','#d8d4fa','#a1f3d3','#f9e8b4','#eaa7da','#8796db','#e2fbfa']:
      k==='titanium'?['#273553','#62b6c5','#d3b6ed','#70568e','#e8c27c','#72a9c5','#293651']:
      [dark,mid,light,'#fff9e7',mid,dark,mid,light,mid];
    paint=linear('metal',colors);
    stroke=light;
  }
  if(k==='grain') paint=linear('surface',[dark,mid,light]);
  if(['glass','frosted','crystal','diamond','gem','dispersion'].includes(k)) {
    background+=`<g opacity=".7">${rect(pattern('back-grid',line('M0 0H32V32','#91b0bb',.6),32,32))}<circle cx="162" cy="132" r="92" fill="#df9275" opacity=".6"/><circle cx="426" cy="231" r="90" fill="#549d9d" opacity=".7"/></g>`;
    paint=linear('glass',[light,mid,dark]);
    fx=shadow;
    if(k==='glass'||k==='frosted') {
      if(k==='frosted') under+=clipped(`<g filter="${soft}"><circle cx="162" cy="132" r="92" fill="#df9275"/><circle cx="426" cy="231" r="90" fill="#549d9d"/>${rect(pattern('frost-grid',line('M0 0H32V32','#b9dce5',2),32,32))}</g>`);
      paint=linear('glass-skin',r.tint?['#9cfff0','#39a6ac','#123a4d']:['#e4faff','#8db4c9','#314f6d']);
      layers=use(`fill="${paint}" fill-opacity="${r.tint?'.63':k==='frosted'?'.55':'.16'}" stroke="#c8f7ff" stroke-width="1.6"`);
      over+=clipped(line('M84 129Q185 72 273 125M395 105Q455 62 512 103M382 251H538','#ffffff',3,'opacity=".65"'));
      if(k==='frosted') over+=clipped(rect('#e9f7ff',`filter="${noise('frost-grain','.9','.12')}"`));
    } else {
      paint=radial('gem-face',[light,mid,dark]);
      let facets='';
      const n=k==='diamond'?20:12;
      for(let i=0;i<n;i++) {
        let a=i*Math.PI*2/n,b=(i+1)*Math.PI*2/n;
        const color=(k==='gem'?['#ebbeff','#7f43b3','#281444','#ac79d4']:['#faffff','#95b8d7','#375b83','#c6f4f4','#f1cee8'])[i% (k==='gem'?4:5)];
        facets+=`<path d="M183 177L${183+126*Math.cos(a)} ${177+126*Math.sin(a)}L${183+126*Math.cos(b)} ${177+126*Math.sin(b)}Z" fill="${color}" opacity="${.45+rnd()*.45}" stroke="${light}" stroke-width=".6"/>`;
      }
      for(let i=0;i<26;i++) {let x=rnd()*640,y=rnd()*350; facets+=`<path d="M${x} ${y}l${20+rnd()*100} ${-40+rnd()*80}l${-30+rnd()*60} ${40+rnd()*60}Z" fill="${i%2?light:dark}" opacity=".25" stroke="${light}" stroke-width=".4"/>`;}
      over+=clipped(facets);
      if(k==='dispersion') over+=clipped(rect(spectrum,'opacity=".38"')+line('M64 256L270 95M407 187L515 82','#ff967a',4)+line('M69 260L275 99M411 191L519 86','#8fffe8',4));
      if(k==='diamond'||k==='gem') over+=spark(232,111,15,light,'sparkle');
    }
  }
  if(['mesh','layered','pearl','polarized'].includes(k)) {
    const glow=radial('field',[light,mid,dark]);
    over+=clipped(`<g filter="${soft}" opacity=".75"><ellipse cx="141" cy="111" rx="105" ry="75" fill="${glow}"/><ellipse cx="255" cy="226" rx="100" ry="75" fill="${r.colors[2]}"/><ellipse cx="465" cy="113" rx="90" ry="65" fill="${r.colors[1]}"/></g>`);
  }
  if(['brushed','hologram','silk'].includes(k)) {
    const lines=pattern('hairline',line('M0 1H16','#f4ffff',.42,'opacity=".32"')+line('M0 3H16','#081527',.4,'opacity=".3"'),16,4,'patternTransform="rotate(-14)"');
    over+=clipped(rect(lines));
  }
  if(k==='foil') {
    let foil='';
    for(let i=0;i<130;i++) {
      const x=rnd()*640,y=rnd()*400,w=12+rnd()*65,h=8+rnd()*32;
      foil+=`<path d="M${x} ${y}l${w} ${rnd()*9}l${-rnd()*12} ${h}l${-w} ${-rnd()*12}Z" fill="${i%3?light:dark}" opacity="${.1+rnd()*.25}" stroke="${mid}" stroke-width=".4"/>`;
    }
    over+=clipped(foil+rect(light,`filter="${noise('foil-grain','.14','.2')}"`));
  }
  if(k==='bronze') over+=clipped(rect('#5e9a83',`filter="${noise('patina','.035','.38')}"`));
  if(['washi','fabric','silk','velvet','leather','wood','stone','grain','scratches'].includes(k)) {
    paint=radial('tactile',[light,mid,dark]);
    over+=clipped(rect(light,`filter="${noise('texture',k==='wood'?'.04 .35':k==='leather'?'.19':'.8',k==='velvet'?'.27':'.17')}"`));
    if(k==='washi') {
      let fibers=''; for(let i=0;i<290;i++){let x=rnd()*640,y=rnd()*400;fibers+=line(`M${x} ${y}l${3+rnd()*19} ${-5+rnd()*10}`,i%2?'#fffcec':'#796d51',.6,`opacity="${.12+rnd()*.19}"`)}
      over+=clipped(fibers);
    }
    if(k==='fabric') over+=clipped(rect(pattern('weave',line('M0 2H8M0 6H8',light,1.2,'opacity=".35"')+line('M2 0V8M6 0V8',dark,1.6,'opacity=".5"'),8,8)));
    if(k==='silk'||k==='wood') {
      let waves='';for(let i=-15;i<32;i++){let x=i*26;waves+=line(`M${x} -30C${x+125} 75 ${x-95} 199 ${x+100} 430`,k==='wood'?(i%2?dark:light):light,k==='wood'?(i%3?2:6):15,`opacity="${k==='wood'?'.4':'.15'}"`)}
      over+=clipped(waves);
    }
    if(k==='velvet') over+=use(`fill="none" stroke="${light}" stroke-width="3" opacity=".4"`);
    if(k==='leather') over+=use(`fill="none" stroke="${light}" stroke-width="2.5" stroke-dasharray="4 6" opacity=".8" transform="translate(0 -2)"`);
    if(k==='stone') {
      let veins='';for(let i=0;i<14;i++){const y=rnd()*400;veins+=line(`M-20 ${y}Q110 ${y-85} 204 ${y+12}T410 ${y-8}T680 ${y+55}`,i%3?light:dark,i%3?1:4,'opacity=".45"')}
      over+=clipped(veins);
    }
    if(k==='scratches') {let s='';for(let i=0;i<210;i++){const x=rnd()*640,y=rnd()*400;s+=line(`M${x} ${y}l${rnd()*35+3} ${-rnd()*12}`,i%2?light:dark,.55,`opacity="${rnd()*.5+.15}"`)}over+=clipped(s)}
  }
  if(['aurora','plasma','caustics'].includes(k)) {
    paint=radial('night-surface',[mid,dark,dark]);
    let curves='';for(let i=0;i<(k==='caustics'?18:12);i++){
      let y=25+i*24;
      curves+=line(`M-30 ${y}C100 ${y-130} 189 ${y+120} 320 ${y-5}S525 ${y-105} 680 ${y+20}`,i%2?light:mid,k==='aurora'?12:k==='caustics'?2:3,`opacity="${k==='aurora'?'.35':'.8'}"`);
    }
    if(k==='plasma'||k==='caustics') {const dis=filter('distort','<feTurbulence type="fractalNoise" baseFrequency=".015" numOctaves="2" seed="5" result="noise"/><feDisplacementMap in="SourceGraphic" in2="noise" scale="22" xChannelSelector="R" yChannelSelector="G"/>');curves=`<g filter="${dis}">${curves}</g>`;}
    over+=clipped(`<g class="${r.motion||''}" filter="${bloom}">${curves}</g>`);
  }
  if(k==='liquid') {
    const warp=filter('liquid-warp','<feTurbulence type="fractalNoise" baseFrequency=".016 .025" numOctaves="2" seed="9" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="14" xChannelSelector="R" yChannelSelector="G"/>');
    let reflections='';
    for(let i=0;i<8;i++)reflections+=line(`M-20 ${i*58}C110 ${i*58-90} 211 ${i*58+70} 340 ${i*58-20}S500 ${i*58+60} 680 ${i*58-35}`,i%2?light:dark,i%2?16:25,'opacity=".7"');
    // Distort only the reflected light; preserve the common specimen silhouette.
    over+=clipped(`<g filter="${warp}">${reflections}</g>`);
  }
  if(['bevel','emboss','deboss','inner','layers','extrude','relief','outlines'].includes(k)) {
    if(k==='extrude'||k==='layers') for(let i=18;i>0;i--) under+=use(`fill="${i%4===0?mid:dark}" stroke="${i%4===0?light:dark}" stroke-width="2" transform="translate(${i*.65} ${i*.65})"`);
    if(k==='emboss'||k==='deboss') {
      background+=`<rect x="38" y="40" width="564" height="320" rx="26" fill="${mid}"/>`;
      under+=use(`fill="none" stroke="${k==='emboss'?light:dark}" stroke-width="8" transform="translate(-2 -3)"`)+use(`fill="none" stroke="${k==='emboss'?dark:light}" stroke-width="8" transform="translate(2 3)"`);
      paint=mid;fx=k==='deboss'?inner:shadow;
    }
    if(k==='inner') fx=inner;
    if(k==='bevel') {under+=use(`fill="${dark}" stroke="${dark}" stroke-width="13"`);over+=use(`fill="none" stroke="${gold}" stroke-width="7"`)}
    if(k==='relief') fx=filter('relief','<feGaussianBlur in="SourceAlpha" stdDeviation="3" result="height"/><feDiffuseLighting in="height" surfaceScale="7" diffuseConstant="1.3" lighting-color="#ede2bd" result="lit"><feDistantLight azimuth="235" elevation="48"/></feDiffuseLighting><feComposite in="lit" in2="SourceAlpha" operator="in" result="cut"/><feBlend in="SourceGraphic" in2="cut" mode="multiply"/>');
    if(k==='outlines') under+=use(`fill="none" stroke="${dark}" stroke-width="24" transform="translate(3 5)"`)+use(`fill="none" stroke="${light}" stroke-width="17"`)+use(`fill="none" stroke="${mid}" stroke-width="9"`);
  }
  if(['neon','glow','bloom','rim'].includes(k)) {
    const glowFx=k==='bloom'?filter('wide-bloom','<feGaussianBlur stdDeviation="17"/><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge>'):bloom;
    under+=`<g filter="${glowFx}" class="${r.motion==='pulse'?'pulse':''}">${use(`fill="${k==='bloom'?light:'none'}" stroke="${mid}" stroke-width="${k==='neon'?8:10}" opacity=".8"`)}</g>`;
    if(k==='neon'){paint=dark;stroke=light;over+=use(`fill="none" stroke="${light}" stroke-width="2"`)}
    if(k==='rim') {paint=dark;over+=use(`fill="none" stroke="${linear('rim-edge',['#edffff',mid,dark])}" stroke-width="4"`)}
    if(k==='bloom')paint=radial('emission',[light,light,mid]);
  }
  if(k==='aberration') under+=use('fill="#ff4e76" transform="translate(-5 1)"')+use('fill="#55e8ee" transform="translate(5 -1)"');
  if(k==='specular'||k==='curved'||k==='enamel') over+=clipped(`<ellipse cx="151" cy="108" rx="${k==='enamel'?77:30}" ry="${k==='enamel'?26:15}" fill="#fff" opacity="${k==='specular'?'.9':'.45'}" transform="rotate(-24 151 108)"/><path d="M392 99Q442 60 497 93" fill="none" stroke="#fff" stroke-width="5" opacity=".55"/>`);
  if(k==='mirror') over+=clipped(`<path d="M32 60L335 4L309 92L60 170Z" fill="#fff" opacity=".65"/><path d="M371 129L560 88L567 109L381 162Z" fill="#fff" opacity=".8"/>`);
  if(k==='diffraction') over+=spark(218,120,61,light,'sparkle')+`<circle cx="218" cy="120" r="48" fill="none" stroke="${spectrum}" stroke-width="2" opacity=".55"/>`;
  if(r.motion==='sweep'||r.motion==='sparkle') {
    defs+=`<linearGradient id="${id('shine')}"><stop stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff9e6" stop-opacity=".65"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>`;
    over+=clipped(`<g class="sweep"><path d="M-180 -70H-100L90 470H10Z" fill="${url('shine')}"/></g>`);
  }
  if(r.motion==='hue') over+=clipped(rect(spectrum,'class="hue" opacity=".32"'));
  const main=layers||use(`fill="${paint}" stroke="${stroke}" stroke-width="${k==='neon'?1.5:.8}" filter="${fx}"`);
  return wrap(r,p,defs,background+under+main+over,r.motion);
}

function spark(x,y,r,color='#fff3c1',cls='') {
  return `<g class="${cls}"><path d="M${x-r} ${y}Q${x} ${y-2} ${x} ${y-r}Q${x+2} ${y} ${x+r} ${y}Q${x} ${y+2} ${x} ${y+r}Q${x-2} ${y} ${x-r} ${y}Z" fill="${color}"/><circle cx="${x}" cy="${y}" r="2.2" fill="#fff"/></g>`;
}
function wrap(r,p,defs,body,motion) {
  return `<svg xmlns="http://www.w3.org/2000/svg" id="${p}-svg" width="640" height="400" viewBox="0 0 640 400" role="img" aria-labelledby="${p}-title ${p}-desc"><title id="${p}-title">${esc(r.ja)} / ${esc(r.en)}</title><desc id="${p}-desc">${esc(r.desc)} SVGによる二次元の疑似表現。</desc><defs>${defs}</defs><style>
    svg[id="${p}-svg"] .sweep{animation:${p}-sweep 4.5s linear infinite}svg[id="${p}-svg"] .pulse{animation:${p}-pulse 3s ease-in-out infinite}svg[id="${p}-svg"] .sparkle{animation:${p}-pulse 3s ease-in-out infinite;transform-origin:center}svg[id="${p}-svg"] .drift{animation:${p}-drift 7s ease-in-out infinite alternate}svg[id="${p}-svg"] .hue{animation:${p}-hue 8s linear infinite}svg[id="${p}-svg"] .flow{animation:${p}-flow 9s linear infinite}svg[id="${p}-svg"] .scanline{animation:${p}-scan 3s linear infinite}
    @keyframes ${p}-sweep{from{transform:translateX(40px)}to{transform:translateX(760px)}}@keyframes ${p}-pulse{0%,100%{opacity:.25}50%{opacity:1}}@keyframes ${p}-drift{from{transform:translate(-14px,-10px)}to{transform:translate(18px,12px)}}@keyframes ${p}-hue{0%,100%{filter:hue-rotate(0deg)}50%{filter:hue-rotate(65deg)}}@keyframes ${p}-flow{to{stroke-dashoffset:-1176}}@keyframes ${p}-scan{to{stroke-dashoffset:-64}}
    @media(prefers-reduced-motion:reduce){svg[id="${p}-svg"]:not([data-motion-override="true"]) .sweep,svg[id="${p}-svg"]:not([data-motion-override="true"]) .pulse,svg[id="${p}-svg"]:not([data-motion-override="true"]) .sparkle,svg[id="${p}-svg"]:not([data-motion-override="true"]) .drift,svg[id="${p}-svg"]:not([data-motion-override="true"]) .hue,svg[id="${p}-svg"]:not([data-motion-override="true"]) .flow,svg[id="${p}-svg"]:not([data-motion-override="true"]) .scanline{animation:none!important}}
    </style>${body}</svg>`;
}

function frameSVG(r,before,p) {
  const id=x=>`${p}-${x}`,u=x=>`url(#${id(x)})`;
  let defs=`<linearGradient id="${id('metal')}" x2=".75" y2="1"><stop stop-color="#755231"/><stop offset=".28" stop-color="#e0b775"/><stop offset=".43" stop-color="#fff2bb"/><stop offset=".6" stop-color="#a27b45"/><stop offset="1" stop-color="#efd6a0"/></linearGradient><radialGradient id="${id('bg')}"><stop stop-color="#24354b"/><stop offset="1" stop-color="#0a101c"/></radialGradient><filter id="${id('glow')}" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3"/><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter>`;
  let b=`<rect width="640" height="400" fill="${u('bg')}"/><rect x="45" y="38" width="550" height="324" rx="5" fill="#0c1727" stroke="${before?'#7387a1':u('metal')}" stroke-width="${before?4:7}"/>`;
  if(!before) {
    b+=`<rect x="57" y="50" width="526" height="300" fill="none" stroke="${u('metal')}" stroke-width="1"/><rect x="64" y="57" width="512" height="286" fill="none" stroke="${u('metal')}" stroke-width=".5" opacity=".6"/>`;
    let motif='';const c=u('metal');
    if(r.kind==='deco-frame') {
      for(let i=0;i<9;i++)motif+=`<path d="M${i*7} 80V${i*7}H80" fill="none" stroke="${c}" stroke-width="1.5"/>`;
      motif+=`<path d="M5 5L51 51M17 5L51 39M5 17L39 51" stroke="${c}"/>`;
    } else if(r.kind==='nouveau-frame') {
      motif=`<path d="M0 112C75 107 10 29 72 22C115 17 88 75 55 55C31 39 62-3 112 0M0 82C32 70 20 38 62 23" fill="none" stroke="${c}" stroke-width="2"/>`;
      for(let i=0;i<5;i++){let x=12+i*16,y=78-i*14;motif+=`<path d="M${x} ${y}q-24-24 3-30q14 20-3 30Z" fill="${c}" opacity=".7"/>`}
    } else if(r.kind==='carved-frame') {
      motif=`<path d="M0 113C31 102 37 51 75 40C120 26 89 1 68 22C44 49 100 83 111 48M0 90C54 84 12 17 64 5M5 5Q48 55 88 5" fill="none" stroke="#5b3c28" stroke-width="8"/><path d="M0 110C31 99 37 48 75 37C120 23 89-2 68 19C44 46 100 80 111 45M0 87C54 81 12 14 64 2M5 2Q48 52 88 2" fill="none" stroke="${c}" stroke-width="4"/>`;
    } else if(r.kind==='gothic-frame') {
      motif=`<path d="M0 100Q0 24 55 0Q110 24 110 100M12 100Q12 37 55 12Q98 37 98 100" fill="none" stroke="${c}" stroke-width="2"/><circle cx="55" cy="47" r="19" fill="none" stroke="${c}"/><path d="M36 47H74M55 28V66" stroke="${c}"/><circle cx="55" cy="47" r="8" fill="none" stroke="${c}"/>`;
    } else if(r.kind==='japanese-frame') {
      for(let i=0;i<4;i++)for(let j=0;j<4;j++)motif+=`<circle cx="${i*18}" cy="${j*18}" r="18" fill="none" stroke="${(i+j)%2?'#bc6257':c}" stroke-width="1"/>`;
      motif+=`<path d="M0 88H88V0M0 95H95V0" fill="none" stroke="${c}"/>`;
    } else if(r.kind==='scifi-frame') {
      motif=`<path d="M0 82V18L18 0H105M8 81V25L25 8H88" fill="none" stroke="#88e7ed" stroke-width="2"/><path d="M24 21H76" stroke="#9cf9ee" stroke-width="4" class="pulse" filter="${u('glow')}"/>`;
      for(let i=0;i<9;i++)motif+=`<path d="M${18+i*8} 31v${i%3?5:10}" stroke="#649fae"/>`;
    } else if(r.kind==='layered-frame') {
      for(let i=0;i<5;i++)motif+=`<path d="M${i*8} 98V${i*8}H98" fill="none" stroke="${i%2?'#304454':c}" stroke-width="5"/>`;
    } else {
      motif=`<path d="M0 95V0H95M7 77V7H77" fill="none" stroke="${c}" stroke-width="3"/><path d="M10 34L34 10L58 34L34 58Z" fill="${c}"/><path d="M22 34L34 22L46 34L34 46Z" fill="#38899a" stroke="#e1f9e8"/><circle cx="12" cy="12" r="4" fill="#fff0bc"/>`;
    }
    for(const [x,y,sx,sy] of [[45,38,1,1],[595,38,-1,1],[45,362,1,-1],[595,362,-1,-1]])b+=`<g transform="translate(${x} ${y}) scale(${sx} ${sy})">${motif}</g>`;
    b+=`<path d="M239 50H401M239 350H401" stroke="${c}"/><path d="M303 50l17-10 17 10-17 10ZM303 350l17-10 17 10-17 10Z" fill="${c}"/>`;
  }
  if(!before&&r.kind==='scifi-frame')b+=`<path d="M145 56H495M145 344H495" fill="none" stroke="#99f8ef" stroke-width="2.5" stroke-dasharray="12 20" class="scanline"/>`;
  b+=`<text x="320" y="193" text-anchor="middle" fill="${before?'#7387a1':'#e9d4ad'}" font-family="Georgia,serif" font-size="35" letter-spacing="8">NOCTURNE</text><path d="M266 215H374" stroke="${before?'#7387a1':'#b89a68'}"/><text x="320" y="241" text-anchor="middle" fill="#a9b8c9" font-family="sans-serif" font-size="10" letter-spacing="4">FRAME STUDY</text>`;
  return wrap(r,p,defs,b,r.motion);
}

function sceneSVG(r,before,p) {
  const id=x=>`${p}-${x}`,u=x=>`url(#${id(x)})`;
  const [dark,mid,light]=r.colors;
  let defs=`<radialGradient id="${id('bg')}" cx=".5" cy=".3" r=".8"><stop stop-color="${mid}" stop-opacity=".45"/><stop offset="1" stop-color="${dark}"/></radialGradient><linearGradient id="${id('gold')}" x2=".8" y2="1"><stop stop-color="#775332"/><stop offset=".27" stop-color="#d6ad6a"/><stop offset=".43" stop-color="#fff2c6"/><stop offset=".55" stop-color="#9d733d"/><stop offset=".75" stop-color="#e7c17f"/><stop offset="1" stop-color="#fff1bd"/></linearGradient><radialGradient id="${id('gem')}"><stop stop-color="${light}"/><stop offset=".4" stop-color="${mid}"/><stop offset="1" stop-color="${dark}"/></radialGradient><linearGradient id="${id('rainbow')}"><stop stop-color="#6ee6cf"/><stop offset=".5" stop-color="#b1a2ef"/><stop offset="1" stop-color="#e4c4b2"/></linearGradient><filter id="${id('glow')}" x="-60%" y="-100%" width="220%" height="300%"><feGaussianBlur stdDeviation="5"/><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter>`;
  let b=`<rect width="640" height="400" fill="${dark}"/><rect width="640" height="400" fill="${u('bg')}"/>`;
  if(before) return wrap(r,p,defs,b+`<circle cx="320" cy="170" r="80" fill="#7387a1"/><text x="320" y="314" text-anchor="middle" fill="#7387a1" font-family="Georgia,serif" font-size="34" letter-spacing="7">LUMEN</text>`,false);
  if(r.kind==='celestial') {
    for(let i=0;i<100;i++){let x=(i*137.5)%640,y=(i*71.7)%400;b+=`<circle cx="${x}" cy="${y}" r="${i%4?.65:1.3}" fill="#e9d9aa" opacity="${i%3?.35:.7}"/>`}
    for(const radius of [100,112,128])b+=`<circle cx="320" cy="166" r="${radius}" fill="none" stroke="${u('gold')}" stroke-width="${radius===112?2:.6}"/>`;
    for(let i=0;i<80;i++){let a=i*Math.PI/40;b+=`<path d="M${320+114*Math.cos(a)} ${166+114*Math.sin(a)}L${320+122*Math.cos(a)} ${166+122*Math.sin(a)}" stroke="${u('gold')}" stroke-width=".8"/>`}
    for(const a of [-33,33,90])b+=`<ellipse cx="320" cy="166" rx="148" ry="45" transform="rotate(${a} 320 166)" fill="none" stroke="${u('gold')}" stroke-width=".75"/>`;
    b+=`<circle cx="320" cy="166" r="62" fill="${u('gold')}"/>`+spark(320,166,41,'#fff3cb');
  } else if(r.kind==='jewel-scene') {
    b+=`<circle cx="320" cy="168" r="102" fill="#091925" stroke="${u('gold')}" stroke-width="9"/><circle cx="320" cy="168" r="114" fill="none" stroke="${u('gold')}" stroke-width="1"/>`;
    for(let i=0;i<16;i++){let a=i*Math.PI/8;b+=`<circle cx="${320+110*Math.cos(a)}" cy="${168+110*Math.sin(a)}" r="3" fill="${u('gold')}"/>`}
    b+=`<path d="M320 77L389 121L405 202L320 257L235 202L251 121Z" fill="${u('gem')}" stroke="#b5f3e3" stroke-width="1.5"/>`;
    const pts=[[320,77],[389,121],[405,202],[320,257],[235,202],[251,121]];
    for(let i=0;i<6;i++){const [x,y]=pts[i],[xx,yy]=pts[(i+1)%6];b+=`<path d="M320 164L${x} ${y}L${xx} ${yy}Z" fill="${i%2?light:dark}" opacity="${i%2?.55:.65}" stroke="${mid}" stroke-width="1"/>`}
    b+=spark(380,121,18,'#ecffed','sparkle');
  } else if(r.kind==='neon-scene') {
    for(let i=0;i<14;i++)b+=`<path d="M${i*52-80} 400L320 62M0 ${200+i*19}H640" stroke="#6073a9" opacity=".15"/>`;
    b+=`<rect x="72" y="72" width="496" height="250" rx="32" fill="#a4dbf0" fill-opacity=".05" stroke="#8ab5d4" stroke-width="1.3"/><path d="M96 113V96H187M453 298H544V281" fill="none" stroke="${mid}" stroke-width="3" filter="${u('glow')}"/><text x="320" y="227" text-anchor="middle" font-family="sans-serif" font-weight="700" font-size="77" letter-spacing="12" fill="none" stroke="${mid}" stroke-width="3.5" filter="${u('glow')}" class="pulse">LUMEN</text><text x="320" y="227" text-anchor="middle" font-family="sans-serif" font-weight="700" font-size="77" letter-spacing="12" fill="none" stroke="#e3ffff" stroke-width=".8">LUMEN</text>`;
  } else if(r.kind==='silk-scene') {
    for(let i=0;i<15;i++)b+=`<path d="M${i*60-160} -40C${i*60+60} 40 ${i*60-140} 299 ${i*60+70} 440" fill="none" stroke="${i%2?light:dark}" stroke-width="${i%2?30:40}" opacity="${i%2?.065:.3}"/>`;
    for(const inset of [39,47])b+=`<rect x="${inset}" y="${inset}" width="${640-inset*2}" height="${400-inset*2}" fill="none" stroke="${u('gold')}" stroke-width=".8"/>`;
    b+=`<path d="M320 98C270 80 238 123 269 147C300 168 326 118 304 104C285 89 273 114 290 126M320 98C370 80 402 123 371 147C340 168 314 118 336 104C355 89 367 114 350 126" fill="none" stroke="${u('gold')}" stroke-width="1.5"/>`;
  } else if(r.kind==='relic-scene') {
    for(let i=0;i<24;i++)b+=`<path d="M-20 ${i*24}Q125 ${i*24-90} 310 ${i*24+20}T670 ${i*24-30}" fill="none" stroke="${i%3?light:dark}" stroke-width="${i%3?.8:4}" opacity=".15"/>`;
    b+=`<rect x="58" y="46" width="524" height="308" rx="16" fill="#172b2c" stroke="${mid}" stroke-width="12"/><circle cx="320" cy="173" r="94" fill="${u('gold')}" stroke="#365e57" stroke-width="6"/><circle cx="320" cy="173" r="79" fill="none" stroke="#71583a" stroke-width="2"/>`;
    for(let i=0;i<8;i++)b+=`<path d="M320 100Q365 150 320 238Q275 150 320 100Z" transform="rotate(${i*45} 320 173)" fill="none" stroke="#604d35" stroke-width="2"/>`;
  } else {
    b+=`<g filter="${u('glow')}" class="drift">`;
    for(let i=0;i<9;i++)b+=`<path d="M-20 ${70+i*22}C130 ${-20+i*17} 230 ${250+i*9} 350 ${65+i*20}S520 ${25+i*19} 680 ${89+i*19}" fill="none" stroke="${u('rainbow')}" stroke-width="${6+i*2}" opacity=".18"/>`;
    b+=`</g><circle cx="320" cy="174" r="97" fill="#071e31" fill-opacity=".7" stroke="${u('rainbow')}" stroke-width="12"/><circle cx="320" cy="174" r="112" fill="none" stroke="${u('rainbow')}" stroke-width=".75"/>`+spark(320,174,50,'#b8f5e2','sparkle');
  }
  if(r.kind!=='neon-scene') b+=`<text x="320" y="${r.kind==='silk-scene'?229:321}" text-anchor="middle" fill="${u('gold')}" font-family="Georgia,serif" font-size="${r.kind==='silk-scene'?58:32}" letter-spacing="${r.kind==='silk-scene'?12:9}">LUMEN</text>`;
  if(r.motion==='sweep'||r.motion==='sparkle') {
    defs+=`<linearGradient id="${id('shine')}"><stop stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff8db" stop-opacity=".75"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><clipPath id="${id('motion-clip')}">${r.kind==='silk-scene'?'<text x="320" y="229" text-anchor="middle" font-family="Georgia,serif" font-size="58" letter-spacing="12">LUMEN</text>':r.kind==='jewel-scene'?'<path d="M320 77L389 121L405 202L320 257L235 202L251 121Z"/>':'<circle cx="320" cy="166" r="62"/>'}</clipPath>`;
    b+=`<g clip-path="${u('motion-clip')}"><g class="sweep"><path d="M-180 -70H-100L90 470H10Z" fill="${u('shine')}"/></g></g>`;
  }
  b+=`<text x="320" y="${r.kind==='silk-scene'?265:352}" text-anchor="middle" fill="#c2cfdb" font-family="sans-serif" font-size="9" letter-spacing="5">${r.en.toUpperCase().replaceAll('&','&amp;')}</text>`;
  return wrap(r,p,defs,b,r.motion);
}

