export function productionFX(r,before,p){
 const [dark,mid,light]=r.colors,id=s=>`${p}-${s}`,u=s=>`url(#${id(s)})`;
 const line=(d,c=mid,w=1,extra='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" ${extra}/>`;
 const text=(y,s,size,c=light)=>`<text x="320" y="${y}" text-anchor="middle" fill="${c}" font-family="Georgia,serif" font-size="${size}" letter-spacing="6">${s}</text>`;
 let defs=`<radialGradient id="${id('halo')}"><stop stop-color="${light}"/><stop offset=".15" stop-color="${mid}" stop-opacity=".65"/><stop offset="1" stop-color="${mid}" stop-opacity="0"/></radialGradient><radialGradient id="${id('orb')}"><stop stop-color="${light}" stop-opacity=".05"/><stop offset=".72" stop-color="${mid}" stop-opacity=".12"/><stop offset=".9" stop-color="${light}" stop-opacity=".38"/><stop offset="1" stop-color="${light}" stop-opacity="0"/></radialGradient><linearGradient id="${id('fade')}"><stop stop-color="${mid}" stop-opacity="0"/><stop offset=".5" stop-color="${light}"/><stop offset="1" stop-color="${mid}" stop-opacity="0"/></linearGradient><linearGradient id="${id('panel')}" x2=".7" y2="1"><stop stop-color="${light}"/><stop offset=".45" stop-color="${mid}"/><stop offset="1" stop-color="${dark}"/></linearGradient><linearGradient id="${id('spectrum')}"><stop stop-color="#ffb7cb"/><stop offset=".5" stop-color="#d5edc0"/><stop offset="1" stop-color="#7ca8ed"/></linearGradient><filter id="${id('blur')}" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="8"/></filter><filter id="${id('glow')}" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="2.5"/><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter><clipPath id="${id('canvas')}"><rect width="640" height="400"/></clipPath>`;
 defs+=`<style>
 svg[id="${p}-svg"] .float{animation:${p}-float 7s ease-in-out infinite alternate}
 svg[id="${p}-svg"] .rays{transform-origin:100px -30px;animation:${p}-rays 6s ease-in-out infinite alternate}
 svg[id="${p}-svg"] .spin{transform-origin:320px 200px;animation:${p}-spin 24s linear infinite}
 svg[id="${p}-svg"] .trace{animation:${p}-trace 6s linear infinite}
 svg[id="${p}-svg"] .bar{transform-box:fill-box;transform-origin:bottom;animation:${p}-bar 1.8s ease-in-out infinite alternate}
 svg[id="${p}-svg"] .wipe{animation:${p}-wipe 7s ease-in-out infinite both}
 svg[id="${p}-svg"] .liquid{animation:${p}-liquid 7s ease-in-out infinite both}
 svg[id="${p}-svg"] .dots{transform-box:fill-box;transform-origin:center;animation:${p}-dots 6s ease-in-out infinite both}
 @keyframes ${p}-float{from{transform:translate(-8px,12px)}to{transform:translate(12px,-16px)}}
 @keyframes ${p}-rays{from{transform:translateX(-30px) rotate(-7deg)}to{transform:translateX(35px) rotate(7deg)}}
 @keyframes ${p}-spin{to{transform:rotate(360deg)}}@keyframes ${p}-trace{to{stroke-dashoffset:-800}}
 @keyframes ${p}-bar{0%{transform:scaleY(.22)}40%{transform:scaleY(.9)}70%{transform:scaleY(.45)}100%{transform:scaleY(1)}}
 @keyframes ${p}-wipe{0%,10%{transform:translateX(-1200px)}40%,56%{transform:translateX(0)}84%,100%{transform:translateX(1200px)}}
 @keyframes ${p}-liquid{0%,10%{transform:translateX(-850px)}44%,54%{transform:translateX(200px)}90%,100%{transform:translateX(1600px)}}
 @keyframes ${p}-dots{0%,10%,95%,100%{transform:scale(0)}40%,60%{transform:scale(1.1)}}
 @media(prefers-reduced-motion:reduce){svg[id="${p}-svg"]:not([data-motion-override="true"]) *{animation:none!important}}
 </style>`;
 let b=r.overlay?'':`<rect width="640" height="400" fill="${dark}"/>`;
 const base=text(200,'LUMEN',44)+text(231,'MOTION STUDY',10,mid)+line('M283 251H357',mid,.6);
 if(!r.overlay)b+=`<g id="${id('specimen-content')}">${base}</g>`;
 if(before)return {defs,body:b};
 let fx='';let state=8931;const rnd=()=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return state/4294967296};
 if(r.kind==='streak'){
   fx+=`<g class="float"><ellipse cx="218" cy="143" rx="250" ry="52" fill="${u('halo')}" opacity=".75"/><ellipse cx="218" cy="143" rx="52" ry="52" fill="${u('halo')}"/>`;
   for(const [y,w,o]of[[143,2,1],[140,.8,.7],[147,.5,.55],[136,.4,.35]])fx+=line(`M18 ${y}H622`,u('fade'),w,`opacity="${o}"`);
   for(let i=0;i<5;i++)fx+=`<ellipse cx="${315+i*55}" cy="143" rx="${10+i*3}" ry="${20-i*2}" fill="${u('orb')}" opacity=".4"/>`;
   fx+=`<path d="M218 124v38" stroke="${light}" stroke-width=".8"/></g>`;
 } else if(r.kind==='rays'){
   fx+=`<g class="rays" filter="${u('blur')}">`;
   for(let i=0;i<9;i++){let x=-55+i*30;fx+=`<path d="M${x} -30L${x+18} -30L${x+315} 430L${x+215} 430Z" fill="${u('panel')}" opacity="${.15+i%3*.07}"/>`}
   fx+='</g>';
 } else if(r.kind==='bokeh'||r.kind==='dust'){
   for(let i=0;i<(r.kind==='dust'?110:27);i++){
    const x=rnd()*640,y=rnd()*400,rr=r.kind==='dust'?.6+rnd()*1.7:8+rnd()*37;
    fx+=`<g class="float" style="animation-delay:${-rnd()*7}s;animation-duration:${5+rnd()*6}s"><circle cx="${x}" cy="${y}" r="${rr}" fill="${r.kind==='dust'?light:u('orb')}" opacity="${r.kind==='dust'?.3+rnd()*.55:.3+rnd()*.5}"/>${r.kind==='dust'&&i%13===0?`<circle cx="${x}" cy="${y}" r="8" fill="${u('halo')}" opacity=".6"/>`:''}</g>`;
   }
 } else if(r.kind==='flare'){
   fx+=`<g class="pulse"><circle cx="174" cy="121" r="98" fill="${u('halo')}"/><circle cx="174" cy="121" r="57" fill="none" stroke="${u('spectrum')}" stroke-width="1.6" opacity=".6"/>`;
   fx+=line('M32 121H319',u('fade'),1.6)+line('M174 65V177',light,.7);
   for(let i=0;i<6;i++){const x=240+i*52,y=155+i*24,rr=9+i*3;let pts=Array.from({length:6},(_,j)=>`${x+rr*Math.cos(j*Math.PI/3)},${y+rr*Math.sin(j*Math.PI/3)}`).join(' ');fx+=`<polygon points="${pts}" fill="${i%2?mid:light}" fill-opacity=".04" stroke="${i%2?light:mid}" stroke-width=".7" opacity=".45"/>`}
   fx+='</g>';
 } else if(r.kind==='trails'){
   for(let i=0;i<7;i++){let d=`M-70 ${310+i*8}C120 ${-50+i*14} 350 ${450-i*12} 710 ${50+i*11}`;fx+=line(d,mid,.7,'opacity=".17"')+line(d,i%2?light:mid,1.2,`class="trace" stroke-dasharray="160 640" style="animation-delay:${-i*.5}s" filter="${u('glow')}"`)}
 } else if(r.kind==='orbit'){
   for(let i=0;i<4;i++)fx+=`<g class="spin" style="animation-duration:${18+i*9}s;animation-direction:${i%2?'reverse':'normal'}"><circle cx="320" cy="200" r="${118+i*17}" fill="none" stroke="${i%2?light:mid}" stroke-width="${i===1?3:1}" stroke-dasharray="${i%2?'65 25 12 66':'2 8'}" opacity=".7"/></g>`;
   for(let i=0;i<60;i++){let a=i*Math.PI/30;fx+=line(`M${320+181*Math.cos(a)} ${200+181*Math.sin(a)}L${320+(i%5?185:191)*Math.cos(a)} ${200+(i%5?185:191)*Math.sin(a)}`,mid,.8)}
 } else if(r.kind==='equalizer'){
   for(let i=0;i<48;i++)for(let top=0;top<2;top++){const height=10+Math.pow(Math.sin(i*.39),2)*43;fx+=`<g transform="translate(0 ${top?400:0}) scale(1 ${top?-1:1})"><rect x="${34+i*12}" y="28" width="5" height="${height}" rx="1.5" fill="${u('panel')}" class="bar" style="animation-delay:${-i*.17}s;animation-duration:${1.2+(i%5)*.21}s"/></g>`}
   fx+=line('M23 91V309M617 91V309',mid,1.5)+line('M24 19H141M499 381H616',light,1);
 } else if(r.kind==='shutter'){
   for(let i=0;i<5;i++)fx+=`<g class="wipe" style="animation-delay:${-.5+i*.14}s"><path d="M${-200+i*210} -20h240L${180+i*210} 420h-240Z" fill="${u('panel')}" stroke="${light}" stroke-width="1"/><path d="M${-184+i*210} -20L${196+i*210} 420" stroke="${light}" stroke-width="2" opacity=".5"/></g>`;
 } else if(r.kind==='reveal'){
   const wave='M-850-30H560C410 48 690 101 560 178S690 288 560 350S590 409 580 430H-850Z';
   fx+=`<g class="liquid"><path d="${wave}" fill="${mid}" opacity=".3" transform="translate(18 0)"/><path d="${wave}" fill="${u('panel')}"/><path d="M560-30C410 48 690 101 560 178S690 288 560 350S590 409 580 430" fill="none" stroke="${light}" stroke-width="2"/></g>`;
 } else if(r.kind==='halftone'){
   for(let x=-20;x<680;x+=32)for(let y=-24;y<440;y+=32)fx+=`<circle cx="${x}" cy="${y}" r="24" fill="${u('panel')}" class="dots" style="animation-delay:${-.5+x/1500}s"/>`;
 } else if(r.kind==='speedlines'){
   for(let i=0;i<52;i++){const a=i*Math.PI/26,rr=125+rnd()*65,w=.003+rnd()*.009;const pts=[[rr,a],[410,a-w],[410,a+w]].map(([d,t])=>`${320+d*Math.cos(t)},${200+d*Math.sin(t)}`).join(' ');fx+=`<polygon points="${pts}" fill="${i%3?mid:light}" class="pulse" style="animation-delay:${-rnd()*4}s;animation-duration:${1+rnd()*2}s" opacity=".65"/>`}
 }
 b+=`<g clip-path="${u('canvas')}">${fx}</g>`;
 // Every moving study exposes a restrained secondary pulse as a common rhythm.
 if(!r.overlay)b+=`<path d="M28 375H65" stroke="${light}" stroke-width="1.2" class="pulse" opacity=".6"/>`;
 return {defs,body:b};
}
