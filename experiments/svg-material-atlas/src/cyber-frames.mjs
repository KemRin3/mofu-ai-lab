// Cyber frame artwork. Overlay exports omit both backdrop and specimen content.
export function cyberFrame(r,before,p) {
 const [dark,mid,light]=r.colors,id=s=>`${p}-${s}`,u=s=>`url(#${id(s)})`;
 const line=(d,c=mid,w=1,extra='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" ${extra}/>`;
 const text=(x,y,s,size=9,c=light,extra='')=>`<text x="${x}" y="${y}" fill="${c}" font-family="Consolas,monospace" font-size="${size}" letter-spacing="1.4" ${extra}>${s}</text>`;
 const dot=(x,y,rr=2,c=light,extra='')=>`<circle cx="${x}" cy="${y}" r="${rr}" fill="${c}" ${extra}/>`;
 const ring=(x,y,rr,c=mid,w=1,extra='')=>`<circle cx="${x}" cy="${y}" r="${rr}" fill="none" stroke="${c}" stroke-width="${w}" ${extra}/>`;
 const poly=(pts,fill=dark,stroke=mid,w=1)=>`<polygon points="${pts}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
 const outline='M52 29H225L239 39H448L460 29H588L611 52V119L601 133V267L611 281V348L588 371H449L435 361H203L189 371H52L29 348V283L39 269V131L29 117V52Z';
 let defs=`<radialGradient id="${id('back')}"><stop stop-color="${mid}" stop-opacity=".16"/><stop offset="1" stop-color="${dark}"/></radialGradient><linearGradient id="${id('metal')}" x2=".7" y2="1"><stop stop-color="#142133"/><stop offset=".22" stop-color="#50647a"/><stop offset=".42" stop-color="#c6d9e5"/><stop offset=".5" stop-color="#667b92"/><stop offset=".65" stop-color="#26384a"/><stop offset="1" stop-color="#8da8b8"/></linearGradient><linearGradient id="${id('shine')}"><stop stop-color="${light}" stop-opacity="0"/><stop offset=".5" stop-color="${light}" stop-opacity=".4"/><stop offset="1" stop-color="${light}" stop-opacity="0"/></linearGradient><filter id="${id('glow')}" x="-70%" y="-70%" width="240%" height="240%" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="2.4"/><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter><pattern id="${id('grid')}" width="24" height="24" patternUnits="userSpaceOnUse">${line('M24 0H0V24',mid,.45,'opacity=".16"')}</pattern><pattern id="${id('stripes')}" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><rect width="8" height="16" fill="${mid}"/><rect x="8" width="8" height="16" fill="${dark}"/></pattern><clipPath id="${id('window')}"><rect x="52" y="52" width="536" height="296" rx="2"/></clipPath>`;
 defs+=`<style>svg[id="${p}-svg"] .rotor{transform-origin:320px 200px;animation:${p}-rotate 32s linear infinite}@keyframes ${p}-rotate{to{transform:rotate(360deg)}}@media(prefers-reduced-motion:reduce){svg[id="${p}-svg"]:not([data-motion-override="true"]) .rotor{animation:none!important}}</style>`;
 let b=r.overlay?'':`<rect width="640" height="400" fill="${dark}"/><rect width="640" height="400" fill="${u('back')}"/><rect x="40" y="40" width="560" height="320" fill="${u('grid')}"/>`;
 if(before) return {defs,body:b+line(outline,'#6b8195',2)+(!r.overlay?text(320,209,'DISPLAY AREA',23,'#8498a9','text-anchor="middle"'):'')};
 const glow=s=>`<g filter="${u('glow')}">${s}</g>`;
 function ticks(x,y,n,vertical=false){let s='';for(let i=0;i<n;i++){const v=i%5===0?10:4;s+=line(vertical?`M${x} ${y+i*7}h${v}`:`M${x+i*7} ${y}v${v}`,mid,.8,'opacity=".8"')}return s;}
 function corners(w=3,c=light){return line('M49 107V62L62 49H115M525 49H578L591 62V107M49 293V338L62 351H115M525 351H578L591 338V293',c,w);}
 function cross(x,y,c=light){return line(`M${x-5} ${y}h10M${x} ${y-5}v10`,c,.8);}
 if(r.kind==='tactical') {
   b+=line(outline,mid,1,'opacity=".6"')+corners(2.5)+ticks(143,31,15)+ticks(393,360,15)+ticks(31,151,15,true)+ticks(600,151,15,true);
   b+=`<g class="rotor">${ring(320,200,126,mid,.6)}${ring(320,200,119,light,3,'stroke-dasharray="94 40 18 45" opacity=".75"')}`;
   for(let i=0;i<72;i++){let a=i*Math.PI/36,rr=i%6?131:135;b+=line(`M${320+126*Math.cos(a)} ${200+126*Math.sin(a)}L${320+rr*Math.cos(a)} ${200+rr*Math.sin(a)}`,mid,.8)}
   b+='</g>'+ring(320,200,104,mid,.7,'stroke-dasharray="2 8" opacity=".6"');
   b+=line('M182 200H207M433 200H458M320 61V86M320 314V339',light,1.5)+glow(dot(320,82,2.5)+dot(438,200,2.5));
   b+=text(66,79,'TARGET / 01',10)+text(66,94,'TRACKING',7,mid)+text(472,318,'AZ +032.5',8)+text(472,331,'EL -014.2',8,mid)+text(65,331,'[ LOCK ACQUIRED ]',8,light,'class="pulse"');
 } else if(r.kind==='circuit') {
   b+=line(outline,mid,1.2)+corners(1.5)+line('M70 60H570V340H70Z',mid,.5,'opacity=".4"');
   for(let j=0;j<4;j++){
    const flip=j%2?-1:1,fy=j>1?-1:1;
    let wires='';for(let i=0;i<5;i++){const y=60+i*12,x=65+i*12;wires+=line(`M${x} 30V${y}L${x+28} ${y+28}H${176+i*8}`,i%2?light:mid,i%2?1:.65)+ring(176+i*8,y+28,2.5,light,.8)}
    b+=`<g transform="translate(${flip<0?640:0} ${fy<0?400:0}) scale(${flip} ${fy})">${wires}</g>`;
   }
   for(let i=0;i<12;i++)b+=line(`M${240+i*13} 37v8M${240+i*13} 355v8`,mid,2);
   b+=poly('273,29 367,29 377,39 367,49 273,49 263,39',dark,mid)+text(320,42,'CORE / 08',8,light,'text-anchor="middle"');
   b+=glow(dot(84,75,3,light,'class="pulse"')+dot(556,325,3,light,'class="pulse"'))+text(82,320,'BUS 0001',8)+text(464,82,'SYNC 98.4',8);
 } else if(r.kind==='hazard') {
   b+=`<path d="${outline}" fill="none" stroke="${mid}" stroke-width="2"/>`;
   b+=`<rect x="71" y="42" width="160" height="10" fill="${u('stripes')}"/><rect x="409" y="348" width="160" height="10" fill="${u('stripes')}"/>`+corners(4,mid);
   b+=line('M58 108V74L74 58H117M523 342H566L582 326V292',light,1.2);
   b+=poly('286,34 354,34 366,54 274,54',mid,light,.6)+poly('320,36 309,52 331,52',dark,light,.8)+text(320,49,'!',10,light,'text-anchor="middle"');
   b+=line('M62 120V280M578 120V280',mid,1,'stroke-dasharray="6 5"')+glow(dot(565,76,4,'#ff6555','class="pulse"'));
   b+=text(79,86,'RESTRICTED',10)+text(79,101,'CONTAINMENT FIELD',7,mid)+text(79,327,'SECURITY LEVEL / 04',8)+text(478,327,'CAUTION',10);
   for(let i=0;i<6;i++)b+=poly(`${47+i*9},183 ${52+i*9},190 ${47+i*9},197`,mid,'none');
 } else if(r.kind==='holo') {
   b+=`<path d="${outline}" fill="${mid}" fill-opacity="${r.overlay?0:.035}" stroke="${mid}" stroke-width="1.3"/>`;
   b+=line('M52 34H585L607 57V346L585 368H52', '#49dbef',.9,'opacity=".6" transform="translate(-3 1)"')+line(outline,'#ef80be',.8,'opacity=".5" transform="translate(3 -1)"');
   b+=corners(2,light)+line('M68 74H572M68 325H572',mid,.7,'opacity=".6"');
   for(let i=0;i<3;i++)b+=dot(81+i*13,62,2,i===0?light:mid);
   b+=text(140,64,'HOLO / SESSION 07',8)+text(568,339,'CONNECTED',8,light,'text-anchor="end"');
   b+=`<g clip-path="${u('window')}"><g class="sweep"><path d="M-180 -70H-100L90 470H10Z" fill="${u('shine')}"/></g></g>`;
   for(let y=78;y<324;y+=5)b+=line(`M56 ${y}H584`,light,.4,'opacity=".045"');
 } else if(r.kind==='mecha') {
   b+=`<path d="${outline}" fill="none" stroke="#050c16" stroke-width="19"/><path d="${outline}" fill="none" stroke="${u('metal')}" stroke-width="13"/>`;
   b+=line('M61 60H218L230 70H435L447 60H577V118M61 340H190L203 330H435L447 340H577V282',light,1,'opacity=".7"');
   for(const [x,y]of [[55,55],[585,55],[55,345],[585,345]]) b+=ring(x,y,5,'#07111c',2)+ring(x,y,3,light,.7)+line(`M${x-2} ${y+2}l4-4`,light,.9);
   for(const y of [100,286])for(let i=0;i<4;i++)b+=poly(`31,${y+i*5} 44,${y+i*5} 44,${y+2+i*5} 31,${y+2+i*5}`,'#080e19','#70859d',.3);
   b+=glow(line('M254 38H386M49 151V186M591 214V249','#75d9f0',3,'class="pulse"'));
   b+=text(76,91,'AUX / ARMOR SYSTEM',8)+text(76,322,'MK-IV',12)+text(475,321,'PWR  100%',8);
 } else if(r.kind==='neural') {
   b+=line(outline,mid,.9,'opacity=".6"')+corners(1.5,light);
   for(let side=0;side<2;side++){
    let nodes='';const pts=[[60,97],[91,131],[61,169],[98,203],[66,241],[99,276],[62,313],[127,106],[129,300]];
    for(let i=0;i<pts.length;i++){const [x,y]=pts[i];if(i<6){const [xx,yy]=pts[i+1];nodes+=line(`M${x} ${y}L${xx} ${yy}`,mid,.8)}nodes+=ring(x,y,i%3?3:5,mid,.9)+dot(x,y,1.2,light,i%3?'':'class="pulse"')}
    nodes+=line('M91 131L127 106L61 169M98 203L129 300L99 276M60 97L129 300',mid,.65,'opacity=".5"');
    b+=`<g transform="${side?'translate(640 0) scale(-1 1)':''}">${nodes}</g>`;
   }
   for(let i=0;i<7;i++){const x=245+i*25;b+=poly(`${x},31 ${x+10},37 ${x+10},49 ${x},55 ${x-10},49 ${x-10},37`,'none',mid,.6)}
   b+=text(320,348,'N E U R A L  /  O N L I N E',8,light,'text-anchor="middle"');
 } else if(r.kind==='broadcast') {
   b+=line('M42 119V56L57 41H228L240 53H401L414 41H583L598 56V119M42 281V344L57 359H583L598 344V281',mid,2)+corners(2.5,light);
   b+=poly('228,32 412,32 429,49 412,66 228,66 211,49',dark,mid,1.5)+text(320,53,'L I V E  /  0 1',11,light,'text-anchor="middle"');
   b+=poly('87,331 276,331 290,346 276,374 87,374 72,359',dark,mid,1)+text(112,350,'CHANNEL NAME',10)+text(112,363,'BROADCAST / 1080P',6,mid);
   b+=poly('413,341 550,341 565,356 550,371 413,371 398,356',dark,mid,1)+text(481,360,'00:24:08',12,light,'text-anchor="middle"');
   b+=glow(dot(240,49,3,'#ff9acd','class="pulse"'))+line('M62 72H191M449 72H578',mid,2);
   for(let i=0;i<6;i++)b+=line(`M${552+i*4} 313v${-6-i*3}`,light,2);
 } else {
   b+=line('M48 119V48H174M466 48H592V119M48 281V352H174M466 352H592V281',mid,1.5);
   b+=line('M60 105V60H154M486 60H580V105M60 295V340H154M486 340H580V295',light,.65);
   b+=ticks(202,49,34)+ticks(202,344,34)+text(75,87,'> SYS.READY_',9)+text(486,87,'[  OK  ]',9);
   for(let i=0;i<8;i++)b+=text(73,140+i*15,`0${i}  ${['A7','F2','00','9C'][i%4]}`,6,mid,'opacity=".65"');
   b+=text(439,317,'MEM / 064.128',7)+text(439,329,'LINK  STABLE',7)+`<path d="M185 78h7v10h-7Z" fill="${light}" class="pulse"/>`;
   for(const [x,y]of[[165,108],[475,108],[165,292],[475,292]])b+=cross(x,y,mid);
 }
 if(r.kind!=='holo')b+=line(outline,light,2,'class="flow" stroke-dasharray="28 560" opacity=".85"');
 if(!r.overlay){
   const labels={tactical:['TARGET ACQUIRED','VISUAL TRACK / SECTOR 07'],circuit:['CORE INTERFACE','SIGNAL ROUTING / ACTIVE'],hazard:['ACCESS RESTRICTED','AUTHORIZED PERSONNEL ONLY'],holo:['HOLOGRAPHIC','SPATIAL DISPLAY / ONLINE'],mecha:['ARMOR CONTROL','AUXILIARY SYSTEM / READY'],neural:['NEURAL LINK','NODE SYNCHRONIZATION'],broadcast:['YOUR CONTENT','VIDEO / STREAM / TITLE'],terminal:['SYSTEM ONLINE','COMMAND INTERFACE / READY']};
   const [headline,sub]=labels[r.kind];
   const size=r.kind==='hazard'?23:r.kind==='holo'?26:24;
   b+=`<g id="${id('specimen-content')}">`+text(320,198,headline,size,light,'text-anchor="middle"')+line('M268 218H372',mid,.7)+text(320,240,sub,7,mid,'text-anchor="middle"')+'</g>';
 }
 return {defs,body:b};
}
