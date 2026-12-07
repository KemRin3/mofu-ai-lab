/* Canvas coordinates are in a 320 × 180 design space. All animation is seekable. */
const W=320,H=180,T=Math.PI*2,S=Math.sin,C=Math.cos,abs=Math.abs;
const sat=x=>Math.max(0,Math.min(1,x)),frac=x=>x-Math.floor(x),lerp=(a,b,t)=>a+(b-a)*t;
const noise=i=>frac(S(i*127.13+18.7)*43758.5453),ease=x=>{x=sat(x);return x*x*(3-2*x)};
const aqua='#79ffdf',rose='#ff718e',amber='#ffd189',ice='#ddeaff';
function surface(w=W,h=H){const c=document.createElement('canvas');c.width=w;c.height=h;return c}
function path(g,points,color,width=0,close=false){g.beginPath();points.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));if(close)g.closePath();if(width){g.strokeStyle=color;g.lineWidth=width;g.stroke()}else{g.fillStyle=color;g.fill()}}
function oval(g,x,y,rx,ry,color,width=0,angle=0,a=0,b=T){g.beginPath();g.ellipse(x,y,Math.max(.02,rx),Math.max(.02,ry),angle,a,b);if(width){g.strokeStyle=color;g.lineWidth=width;g.stroke()}else{g.fillStyle=color;g.fill()}}
function glow(g,x,y,r,color,alpha=1){const grad=g.createRadialGradient(x,y,0,x,y,Math.max(.05,r));grad.addColorStop(0,color);grad.addColorStop(1,color+'00');g.save();g.globalAlpha*=alpha;g.fillStyle=grad;g.fillRect(x-r,y-r,2*r,2*r);g.restore()}
function polygon(n,x,y,r,angle=0,sy=1){return Array.from({length:n},(_,i)=>[x+r*C(i*T/n+angle),y+r*sy*S(i*T/n+angle)])}
function rect(g,x,y,w,h,color){g.fillStyle=color;g.fillRect(x,y,w,h)}
function landscape(alt){
 const c=surface(640,360),g=c.getContext('2d');g.scale(2,2);const sky=g.createLinearGradient(0,0,0,156);
 [alt?'#150f39':'#101c36',alt?'#994567':'#48577f',alt?'#ffae6c':'#dda49c'].forEach((v,i)=>sky.addColorStop(i/2,v));rect(g,0,0,W,H,sky);
 for(let i=0;i<95;i++)oval(g,noise(i)*W,noise(i+300)*82,.25+noise(i+30)*.5,.5,'#e2d4e0');
 const mx=alt?75:224,my=alt?42:50;glow(g,mx,my,40,alt?'#ff855e':'#efba98',.38);oval(g,mx,my,alt?25:18,alt?25:18,alt?'#ffca93':'#ffe7bb');
 if(alt)oval(g,mx,my,38,6,'#fcb386',1,-.24);
 for(let j=0;j<3;j++){let pts=[[0,H]];for(let i=0;i<=32;i++){const x=i*10;pts.push([x,90+j*8+(noise(i+32*j)*11)+13*S(i*.63+j)])}pts.push([W,H]);path(g,pts,['#7e7386','#59536e','#383c59'][j])}
 for(let i=0;i<48;i++){const x=i*7-3,h=9+noise(i+84)*(alt?42:33),y=121-h,w=4+noise(i+21)*6;
 rect(g,x,y,w,h,alt?'#543451':'#30384f');rect(g,x,y,1,h,alt?'#bc7876':'#8d8190');
 if(i%4===0)path(g,[[x-1,y],[x+w*.5,y-7],[x+w+1,y]],'#4f4a62');
 for(let k=0;k<8;k++)if(noise(i*10+k)>.47)rect(g,x+2+(k%2)*2,y+4+Math.floor(k/2)*4,1.1,1.3,'#ffcba2')}
 const floor=g.createLinearGradient(0,117,0,H);floor.addColorStop(0,'#757084');floor.addColorStop(1,alt?'#36283e':'#192b42');rect(g,0,119,W,61,floor);
 for(let i=-6;i<=6;i++)path(g,[[164+i*9,119],[160+i*55,180]],'#8a809077',.8);
 for(let i=0;i<6;i++){const y=120+i*i*2.2;path(g,[[0,y],[320,y]],'#cab0aa66',.65)}
 for(const x of [22,48,269,296]){rect(g,x,71,4,61,'#263549');rect(g,x,71,1,61,'#d8ac9e');rect(g,x-3,70,11,3,'#b6938b')}
 path(g,[[0,128],[54,126],[58,130],[0,133]],'#26354b');path(g,[[263,126],[320,128],[320,133],[259,130]],'#26354b');
 return c
}
const city=landscape(false),other=landscape(true);
function actor(g,t,x=160,y=136,scale=1,fill='#162034',trim=true){
 g.save();g.translate(x,y);g.scale(scale,scale);const a=S(t*T),k=C(t*T),coat=3*S(t*T+.8);
 oval(g,0,-41,4.5,5.5,fill);path(g,[[-4,-36],[3,-37],[6,-27],[13+coat,-17],[5,-18],[3,-13],[-7,-16],[-5,-28]],fill);
 path(g,[[-3,-16],[-3+a*4,-8],[-6+a*7,0]],fill,3.7);path(g,[[3,-16],[4-a*4,-8],[6-a*7,0]],fill,3.5);
 path(g,[[-3,-33],[-8,-26+k*3],[-10-a*3,-19+k*4]],fill,2.7);path(g,[[3,-34],[8,-28-k*2],[9+a*4,-33-k*4]],fill,2.6);
 if(trim)path(g,[[-4,-35],[-5,-24],[-7,-16]],'#e9b393',1);g.restore()
}
function actorX(t){return 160+35*S(t*T)}
function background(g,t){g.drawImage(city,0,0,W,H);g.save();g.globalAlpha=.6;for(let i=0;i<6;i++){let x=frac(t*.22+i*.17)*380-30;path(g,[[x,33+i*7],[x+11,32+i*7],[x+23,33+i*7]],'#d9c4c0',.8)}g.restore()}
function stage(g,t,body=true){background(g,t);if(body){oval(g,actorX(t),136,11,2,'#242d4080');actor(g,t,actorX(t))}}
const buffer=surface(),bg=buffer.getContext('2d',{willReadFrequently:true});
function makePlate(t,body=true){bg.clearRect(0,0,W,H);stage(bg,t,body);return buffer}
function crystal(g,x=160,y=87){path(g,polygon(6,x,y,31,-Math.PI/2,.98),'#334a70');const points=polygon(6,x,y,31,-Math.PI/2);
 points.forEach((v,i)=>path(g,[v,points[(i+1)%6],[x+6,y-5]],['#547f9e','#a3d7d1','#588b9f','#334065','#645377','#9ca5b9'][i]));}
function glyph(g,text='界',x=160,y=118,size=94,fill=ice){g.fillStyle=fill;g.textAlign='center';g.font='900 '+size+'px "Yu Gothic",Meiryo,sans-serif';g.fillText(text,x,y)}
const silhouette=surface(),sg=silhouette.getContext('2d');actor(sg,.14,160,152,2,'#ffffff',false);
const lettering=surface(),lg=lettering.getContext('2d');glyph(lg,'界',160,132,122,'#ffffff');
function samples(c,step){const d=c.getContext('2d',{willReadFrequently:true}).getImageData(0,0,W,H).data,pts=[];for(let y=1;y<H;y+=step)for(let x=1;x<W;x+=step)if(d[(y*W+x)*4+3]>96)pts.push([x,y]);return pts}
const bodyPoints=samples(silhouette,3),typePoints=samples(lettering,3);
function masked(g,mask,src){const c=surface(),a=c.getContext('2d');mask(a);a.globalCompositeOperation='source-in';a.drawImage(src,0,0,W,H);g.drawImage(c,0,0)}
function stamp(g,img,x,y,w,h,angle=0){g.save();g.translate(x,y);g.rotate(angle);g.drawImage(img,-w/2,-h/2,w,h);g.restore()}

function alternateSet(kind){
 const c=surface(640,360),g=c.getContext('2d');g.scale(2,2);
 const sky=g.createLinearGradient(0,0,0,H),sea=kind==='water';
 [sea?'#112b43':'#101b2a',sea?'#638a98':'#385661',sea?'#d2ac9e':'#9c8a81'].forEach((v,i)=>sky.addColorStop(i*.5,v));rect(g,0,0,W,H,sky);
 if(sea){
  glow(g,228,45,33,'#ffceae',.55);oval(g,228,45,13,13,'#ffe7be');
  for(let j=0;j<3;j++){let pts=[[0,113]];for(let i=0;i<=40;i++){let xx=i*8,yy=85+j*7+10*S(i*.34+j*2)+3*S(i*1.3);pts.push([xx,yy])}pts.push([W,111]);path(g,pts,['#576a83','#4b6177','#344e66'][j])}
  const w=g.createLinearGradient(0,103,0,180);w.addColorStop(0,'#759999');w.addColorStop(1,'#182e43');rect(g,0,105,W,75,w);
  for(let i=0;i<135;i++){let xx=noise(i+8)*320,yy=106+noise(i+321)**1.7*74;path(g,[[xx,yy],[xx+2+noise(i+92)*12,yy-.25]],abs(xx-228)<27?'#e0bb99a8':'#b4cfca5a',.6)}
  for(const [xx,yy,rr] of [[-8,149,42],[288,151,31],[18,170,28]])path(g,[[xx-rr,yy],[xx-rr*.5,yy-rr*.44],[xx+rr*.22,yy-rr*.62],[xx+rr,yy-4],[xx+rr*.8,yy+1]],'#283e50')
 }else{
  const floor=g.createLinearGradient(0,104,0,180);floor.addColorStop(0,'#576b75');floor.addColorStop(1,'#192932');rect(g,0,106,W,74,floor);
  for(let i=-5;i<=5;i++)path(g,[[160+i*5,107],[160+i*54,180]],'#8ca2a455',.8);
  for(let i=0;i<7;i++){let yy=108+i*i*1.9;path(g,[[0,yy],[320,yy]],'#acbab244',.7)}
  for(let i=4;i>=0;i--){let left=14+i*17,right=W-left,top=8+i*10,bottom=151-i*7;
   for(const xx of [left,right]){let dir=xx<160?1:-1;path(g,[[xx-3,top+10],[xx+dir*14,top],[xx+dir*30,top],[xx+dir*28,top+4],[xx+dir*17,top+4],[xx+3,top+15],[xx+3,bottom],[xx-3,bottom]],i%2?'#344851':'#293f49');path(g,[[xx+dir*2,bottom-2],[xx+dir*2,top+15],[xx+dir*17,top+2],[xx+dir*28,top+2]],'#bdd4c5',.7)}
   if(i%2===0){path(g,[[left+17,top+1],[right-17,top+1]],'#849d9a',1);rect(g,150,top,20,1.6,'#edcbae')}}
  for(let i=0;i<28;i++){let xx=58+i*7.4;rect(g,xx,96,2,8+3*S(i*2),'#627b7a')}
 }
 return c;
}
const lagoon=alternateSet('water'),hall=alternateSet('hall');
function baseFX(g,d,t){
 if(['fluid','wave'].includes(d.family)){g.drawImage(lagoon,0,0,W,H);return}
 if(['energy','magic','shape'].includes(d.family)||(d.family==='light'&&[4,6].includes(d.mode))){g.drawImage(hall,0,0,W,H);if(d.family==='light')crystal(g);return}
 stage(g,t,!['rebuild','type'].includes(d.family));
}

const bodyEdge=(()=>{const data=sg.getImageData(0,0,W,H).data;return bodyPoints.filter(([x,y])=>[[3,0],[-3,0],[0,3],[0,-3]].some(([dx,dy])=>data[((y+dy)*W+x+dx)*4+3]<64))})();
const focusSheet=surface(),focusContext=focusSheet.getContext('2d',{willReadFrequently:true});
