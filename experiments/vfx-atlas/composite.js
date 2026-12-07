function illustrative(g,d,t){
 const f=d.family,m=d.mode,a=t*T,e=S(Math.PI*t),x=actorX(t),plate=makePlate(t);
 if(f==='lens'){
  if(m===0){const sx=65+72*S(a);for(let i=0;i<7;i++){let q=i*.29;g.globalAlpha=.35;path(g,polygon(6,lerp(sx,160,q),lerp(49,90,q),3+i*2.1,a*.1),i%2?aqua:rose)}g.globalAlpha=1;glow(g,sx,49,19,amber)}
  if(m===5)for(let i=0;i<22;i++){let px=noise(i+25)*320,py=68+noise(i)*59;g.globalAlpha=.22+.12*noise(i+68);path(g,polygon(8,px,py,(2+8*e)*(1+noise(i)*.8),.2),i%2?amber:rose)}
 }else if(f==='warp'){
  for(let i=0;i<36;i++){const n=noise(i+3),u=frac(t+n),fall=Math.min(.5,u),side=Math.max(0,u-.5);const px=60+noise(i+233)*145+side*side*270,py=18+n*56+230*fall*fall+side*24;path(g,polygon(4,px,py,2+n*2,a+n),i%2?amber:ice)}
 }else if(f==='time'){
  background(g,m===5?t*7:t);
  if(m===0){for(let j=5;j>0;j--){const z=t-j*.055;g.globalAlpha=(6-j)*.105;actor(g,z,actorX(z),136,1,'#ace9e6',false)}g.globalAlpha=1;actor(g,t,x)}
  if(m===1){actor(g,t,x);g.save();g.beginPath();g.arc(160,106,36,0,T);g.clip();background(g,t);actor(g,-t,actorX(-t));g.restore();oval(g,160,106,36,36,aqua,1)}
  if(m===2){const z=t<.35?t:t<.65?.35:t-.3;actor(g,z,actorX(z));if(t>.35&&t<.68){let u=(t-.35)/.33;g.globalAlpha=1-u;oval(g,actorX(.35),114,3+u*67,3+u*48,ice,2)}}
  if(m===3){for(let i=0;i<32;i++){g.save();g.beginPath();g.rect(i*10,0,10.4,H);g.clip();let z=t-i*.014;actor(g,z,actorX(z),138,1.55);g.restore()}}
  if(m===4){for(let i=0;i<3;i++){let z=t-i*.15;actor(g,z,94+i*65+9*S(z*T),136-7*abs(S(z*T)),1.22,['#354059','#4a5466','#263748'][i])}}
  if(m===5){for(let i=0;i<15;i++){g.globalAlpha=.15+.85*abs(S(a*6+i));glow(g,32+i*17,97-7*C(i*2),3,amber)}g.globalAlpha=1;actor(g,t,x)}
  if(m===6){const z=Math.floor(t*7)/7;actor(g,z,actorX(z),136,1.3)}
 }else if(f==='speed'){
  if(m===0){for(let i=0;i<76;i++){let b=noise(i)*T,r=57+35*noise(i+28),len=(16+65*noise(i+7))*(.25+e);let xx=C(b),yy=S(b)*.68;path(g,[[160+r*xx,90+r*yy],[160+(r+len)*xx-1.5*yy,90+(r+len)*yy+1.5*xx],[160+(r+len)*xx+yy,90+(r+len)*yy-xx]],i%2?'#ffddaab0':'#dbf3ffc9')}}
  if(m===1){for(let i=0;i<25;i++){let py=94+noise(i)*42,l=9+40*noise(i+40);let px=x-4-9*noise(i+12);path(g,[[px-l*(.4+e),py],[px,py]],i%3?'#a2ede0aa':amber,.5+noise(i))}}
  if(m===2){background(g,t);for(let i=13;i>=0;i--){let z=t-i*.008;g.globalAlpha=(14-i)/33;actor(g,z,actorX(z))}g.globalAlpha=1;actor(g,t,x)}
  if(m===3){for(let i=1;i<=9;i++){g.globalAlpha=.12;let z=1+i*.014*e;stamp(g,plate,160,90,W*z,H*z)}}
  if(m===4){background(g,t);g.save();g.translate(x,136);g.scale(1+2.4*(abs(C(a))**7),1-.23*(abs(C(a))**7));actor(g,t,0,0);g.restore()}
  if(m===5){for(let i=0;i<8;i++){let px=frac(t*1.5+i*.14)*400-40,py=88+i*6;const grad=g.createLinearGradient(px-58,0,px,0);grad.addColorStop(0,'#79ffdf00');grad.addColorStop(1,aqua);rect(g,px-58,py,58,1.6,grad)}}
 }else if(f==='rebuild'||f==='type'&&m===5){
  if(m===2&&f==='rebuild'){for(let i=0;i<32;i++){let yy=-23*e*(.5+.5*S(i*.34-a));g.drawImage(plate,i*10,0,10,H,i*10,yy,10,H)}}
  else if(m===3&&f==='rebuild'){for(let j=0;j<5;j++)for(let i=0;i<9;i++)for(let side=0;side<2;side++){let px=i*36,py=j*36,n=noise(i+j*13+side*9),dx=(px+18-160)*.35*e,dy=(py+18-90)*.35*e;g.save();g.translate(px+18+dx,py+18+dy);g.rotate((n-.5)*e);g.beginPath();const tri=side?[[-18,-18],[18,18],[-18,18]]:[[-18,-18],[18,-18],[18,18]];tri.forEach(([u,v],k)=>k?g.lineTo(u,v):g.moveTo(u,v));g.clip();g.drawImage(plate,-px-18,-py-18);g.restore()}}
  else{const letter=f==='type'||m===6,pts=letter?typePoints:bodyPoints;for(let i=0;i<pts.length;i++){let [px,py]=pts[i],n=noise(i),n2=noise(i+42),u;
    if(f==='type'){u=ease((t-(132-py)/155)*2);px+=u*(n-.5)*60;py=lerp(py,144+n2*12,u)}
    else if(m===6){u=ease(t*1.35-n*.34);px=lerp(px,24+n*272,u);py=lerp(py,107-32*S(n*Math.PI)+11*S(n*16)+n2*33,u)}
    else if(m===0){u=ease(t*1.4-n*.4);px+=(n-.5)*100*u;py+=(n2-.5)*82*u}
    else if(m===1||m===5){const delay=m===5?.4*(1-Math.min(1,Math.hypot(px-160,py-103)/41)):n*.27;u=ease((t-delay)*1.8);px=lerp(n*W,px,u);py=lerp(n2*H,py,u)}
    else if(m===4){u=ease((t-(150-py)/122)*5);px+=(1-u)*(n-.5)*60;py+=(1-u)*(n2-.5)*26}
    rect(g,px,py,2.7,2.7,i%5?'#bfe0e1':amber);if(m===0&&f==='rebuild')path(g,[[px,py],[px+1,py-1],[px+3.8,py-1],[px+2.7,py]],'#f9d7a7')}
    if(m===4&&f==='rebuild')path(g,[[122,150-t*122],[198,150-t*122]],aqua,1.4)}
 }else if(f==='shadow'){
  background(g,t);if(m===5){masked(g,q=>actor(q,t,x,136,1.7,'#fff',false),other);g.save();g.globalCompositeOperation='difference';actor(g,t,x,136,1.7,'#fff',false);g.restore();return}
  if(m===6){actor(g,t,x,136,1.5,'#adbdce');for(let i=0;i<290;i++){let px=x+(noise(i)-.5)*51,py=141-noise(i+72)*82*e;oval(g,px,py,1+4*noise(i+321),2,'#16152bc9')}return}
  for(let j=0;j<(m===0?4:1);j++){g.save();let off=m===1?65*S(a):0;g.translate(x+off,136);
   if(m===4){g.scale(2+e,2+e);g.transform(1,0,-.25,1,0,0)}else{let sl=m===0?(j-1.5)*.75:m===1?.9:m===3?.7:.5;g.transform(1,0,sl,m===2?lerp(-.28,1,e):-.32,0,0)}
   actor(g,m===3?t-.24:t,0,0,1,'#17172f',false);g.restore()}actor(g,t,x)
 }else if(f==='mask'){masked(g,q=>actor(q,t,x,145,2.1,'#fff',false),other)}
 else if(f==='layer'){
  if(m===0){g.drawImage(city,-7*S(a)-8,0,W+16,H);actor(g,t,160+14*S(a));for(let i=-1;i<4;i++)rect(g,i*128+52*S(a),0,10,H,'#233049')}
  if(m===1){let px=-34+(W+72)*t;rect(g,px,0,29,H,'#263043');rect(g,px+23,0,5,H,'#947d80')}
  if(m===2){stamp(g,city,160,90,380,220,.15*S(a));actor(g,t,160)}
  if(m===3){oval(g,160,113,44,10,aqua,3,-.2,Math.PI,T);actor(g,t,160);oval(g,160,113,44,10,amber,3,-.2,0,Math.PI);let b=a;oval(g,160+42*C(b),113+10*S(b)-7*C(b),3,3,ice)}
  if(m===4){g.save();g.beginPath();g.rect(0,0,W,83);g.clip();g.drawImage(city,-12+12*S(a),0,W+24,H);g.restore()}
  if(m===5){const pts=[[82,135],[174,125],[227,139],[143,153]];path(g,pts,'#202238');g.save();g.translate(0,-21*e);path(g,pts.map(([x,y])=>[x,y+5]),'#5b4856');path(g,pts,'#b0a2a4');actor(g,t,155,137,.8);g.restore()}
  if(m===6){masked(g,q=>actor(q,t,x,154,2.7,'#fff',false),other);g.globalCompositeOperation='screen';glow(g,x,100,25,rose,.4)}
 }else if(f==='type'){
  if(m===0){const moving=surface(),mg=moving.getContext('2d');mg.drawImage(other,-25+20*S(a),-4,W+50,H+8);masked(g,q=>glyph(q,'異界',160,128,90),moving);g.strokeStyle='#ead7bc';g.lineWidth=.7;g.font='900 90px "Yu Gothic",Meiryo,sans-serif';g.textAlign='center';g.strokeText('異界',160,128);g.save();g.globalAlpha=.14+.12*S(a);glyph(g,'異界',160,128,90,amber);g.restore()}
  if(m===1){for(let j=18;j>=0;j--)glyph(g,'響',160+j*e,128+j*e*.55,103,j?'#514561':ice)}
  if(m===2){glyph(g,'空 間',158-17*S(a),103,62,'#818398');actor(g,t,80+160*t,135,1.45);glyph(g,'門',50-58*t,159,104,'#344054');glyph(g,'界',298-28*t,165,106,'#26374b')}
  if(m===3){const px=actorX(t);for(let i=0;i<40;i++){let xx=i*8,dy=-24*Math.exp(-(((xx-px)/23)**2));g.drawImage(lettering,xx,0,8,H,xx,dy,8,H)}actor(g,t,px,140)}
  if(m===4){const pts=typePoints;for(let i=0;i<pts.length;i++){let [px,py]=pts[i],n=Math.floor(px/5),u=ease(t);let xx=lerp(px,(n-22)*10+55,u),yy=lerp(py,140-(140-py)*(.4+noise(n)*.9),u);rect(g,xx,yy,3+3*u,3+u,i%7===0&&u>.45?amber:'#a1b7c9')}}
  if(m===6){for(let j=0;j<9;j++){let xx=(j%2?1:-1)*e*10;g.save();g.beginPath();g.rect(0,36+j*12,W,12);g.clip();glyph(g,'断',160+xx+4,134,105,rose);glyph(g,'断',160+xx,131,105,ice);g.restore()}}
 }else if(f==='screen'){
  if(m===4){const py=35+93*t*t;g.save();g.shadowColor='#13172b';g.shadowBlur=8;stamp(g,other,160+35*S(a),py,108,62,.22*S(a));g.restore()}
  if(m===5){let cards=Array.from({length:5},(_,i)=>{let b=a+i*T/5;return [S(b),160+99*C(b),90+19*S(b)]}).sort((a,b)=>a[0]-b[0]);cards.forEach(([z,px,py],i)=>{const w=55+z*20;rect(g,px-w/2-1,py-w*.28-1,w+2,w*.56+2,amber);stamp(g,i%2?other:city,px,py,w,w*.56)})}
 }
}
function isField(f,m){return ['fracture','space','digital','geo'].includes(f)||f==='warp'&&m!==6||f==='lens'&&[1,2,3,4,6].includes(m)||f==='impact'&&[0,2,3,4].includes(m)||f==='mask'&&m!==1||f==='screen'&&![4,5].includes(m)}
function raw(g,d,t,scale,alphaOnly,res,options={}){
 const f=d.family,m=d.mode;
 if(!alphaOnly)baseFX(g,d,t);
 if(isField(f,m)){field(g,d,t,scale,res);return}
 g.save();g.translate(160+(options.offsetX||0),90);g.scale(scale,scale);g.translate(-160,-90);

 if(['light','particles','energy','fluid','wave','magic','shape'].includes(f)||f==='speed'&&m===6||f==='impact')overlay(g,f,m,t,options.density??1);
 else illustrative(g,d,t);g.restore()
}
