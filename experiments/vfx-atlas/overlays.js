const metalSurface=surface(110,74),metalCtx=metalSurface.getContext('2d'),metalImage=metalCtx.createImageData(110,74);
function overlay(g,f,m,t,density=1){
 const a=t*T,e=Math.sin(Math.PI*t),x=160,y=88;
 g.save();g.lineCap='round';g.lineJoin='round';
 if(f==='light'){
  if(m===0){glow(g,224,50,18+30*e,'#ffe4ac',e);for(let i=0;i<48;i++){const h=9+noise(i+84)*33;for(let k=0;k<8;k++)if(noise(i*10+k)>.47)glow(g,i*7-1+k%2*2,125-h+Math.floor(k/2)*4,2+3*e,'#ffc481',e*.56)}}
  if(m===1){const c=surface(),q=c.getContext('2d');actor(q,t,actorX(t)-1.8,135,1,aqua,false);q.globalCompositeOperation='destination-out';actor(q,t,actorX(t),136,1,'#fff',false);g.shadowBlur=6;g.shadowColor=aqua;g.drawImage(c,0,0)}
  if(m===2){for(let i=0;i<7;i++){let u=48+i*11+5*S(a+i);const grad=g.createLinearGradient(0,15,0,158);grad.addColorStop(0,'#ffe6ba85');grad.addColorStop(1,'#ffe2b100');path(g,[[96+i*2,15],[98+i*2,15],[u+38,160],[u+15,160]],grad)}}
  if(m===3){const sx=158+58*S(a);glow(g,sx,78,22,aqua,e);for(let i=0;i<5;i++)oval(g,sx,78,8+e*115/(1+i*.6),.35+i*.24,i%2?aqua:'#d9eaff',.4)}
  if(m===4){const vs=polygon(6,x,y,31,-Math.PI/2);for(let i=0;i<6;i++){const u=sat(t*8-i);if(!u)continue;const b=vs[(i+1)%6],v=vs[i];path(g,[v,[lerp(v[0],b[0],u),lerp(v[1],b[1],u)]],aqua,2);path(g,[v,[lerp(v[0],166,u),lerp(v[1],82,u)]],'#abccfd',1)}}
  if(m===5){for(let i=0;i<60;i++){let b=i*T/60;const r=26+3*S(b*4+a),l=5+noise(i)*14*e;path(g,[[x+C(b)*r,y+S(b)*r],[x+C(b)*(r+l),y+S(b)*(r+l)]],amber,1)}oval(g,x,y,26,26,'#ffe9b9',2,0,a,a+5.5)}
  if(m===6){g.save();g.beginPath();polygon(6,x,y,31,-Math.PI/2).forEach(([u,v],i)=>i?g.lineTo(u,v):g.moveTo(u,v));g.clip();const u=95+130*t;path(g,[[u-16,48],[u+7,48],[u-21,127],[u-46,127]],'#fff2cfcc');g.restore()}
 }else if(f==='particles'||f==='impact'&&[1,5].includes(m)||f==='speed'&&m===6){
  if(f==='impact'&&m===1)for(let j=0;j<3;j++)oval(g,x,132,8+95*frac(t+j/3),2+18*frac(t+j/3),'#edc9a5',1.3);
  for(let i=0;i<85*density;i++){const n=noise(i+8),b=noise(i+17)*T,u=frac(t+n),r=1+noise(i+57)*2;let px,py;
   if(f==='speed'){if(i>12)break;px=42+i*19;py=128+(i%2)*4;g.globalAlpha=sat(1-frac(t-i/13)*2);oval(g,px,py,5,1.6,aqua,0,(i%2-.5)*.6);continue}
   if(f==='impact'&&m===5){px=x+C(b)*t*(40+90*n);py=y+S(b)*t*90+48*t*t;g.globalAlpha=e;path(g,polygon(3,px,py,r*2,a*(1+n)),i%2?amber:'#a4d3d5');continue}
   if(f==='impact'){px=x+C(b)*u*70;py=132-(38+35*n)*4*u*(1-u);g.globalAlpha=1-u;oval(g,px,py,r,r*.7,amber);continue}
   switch(m){
   case 0:px=x+C(b)*u*(30+95*n);py=104-(28+110*abs(S(b)))*u+94*u*u;g.globalAlpha=1-u;path(g,[[px-5*C(b),py+3-6*u],[px,py]],i%3?amber:rose,r*.6);break;
   case 1:px=frac(n+t*.1)*W;py=noise(i+63)*H+6*S(a+b);g.globalAlpha=.25+.55*abs(S(b+a));oval(g,px,py,r*.55,r*.55,'#f8e6c6');break;
   case 2:px=x+(1-u)*95*C(b+u*6);py=y+(1-u)*57*S(b+u*6);g.globalAlpha=S(Math.PI*u);oval(g,px,py,r*.65,r*.65,aqua);break;
   case 3:{const pt=bodyEdge[i*17%bodyEdge.length];px=actorX(t)+(pt[0]-160)*.5+u*u*94;py=136+(pt[1]-152)*.5-u*(12+23*n)+4*S(u*8+b);g.globalAlpha=1-u;rect(g,px,py,r,r,amber);break}
   case 4:px=x+C(b)*u*(18+45*n);py=137-(70+28*n)*4*u*(1-u);g.globalAlpha=1-u*.55;oval(g,px,py,r*.55,r,ice);break;
   case 5:{let v=t-i/215;px=160+96*S(v*T);py=85+24*S(v*T*2)+n*5;g.globalAlpha=1-i/85;oval(g,px,py,r,r,aqua);break}
   case 6:px=lerp(n*W,105+i%11*11,ease(t));py=lerp(noise(i+999)*H,50+Math.floor(i/11)*10,ease(t));oval(g,px,py,1.6,1.6,aqua);break;
   }
  }
 }else if(f==='energy'){
  g.shadowColor=aqua;g.shadowBlur=4;
  if(m===0){const pts=[];for(let i=0;i<23;i++){const px=55+i*9,py=54+i*2+16*(noise(i+Math.floor(t*16)*33)-.5);pts.push([px,py]);if(i%5===2)path(g,[[px,py],[px+10,py-9],[px+13,py-5],[px+27,py-19]],aqua,1)}path(g,pts,ice,2)}
  if(m===1||m===2||m===6){for(let j=0;j<(m===1?4:m===2?8:12)*density;j++){const pts=[];for(let i=0;i<=50;i++){const u=i/50,b=S(Math.PI*u);let dy=m===1?b*((j-1.5)*17+5*S(u*13+a*2+j)):m===2?b*16*S(u*19+a*2+j*.76):(j-5.5)*b*8;pts.push([65+190*u,91+dy])}path(g,pts,j%2?aqua:'#bca8ff',m===6?.65:1.1);if(m===6){let v=pts[Math.floor(frac(t+j/12)*50)];oval(g,...v,2,2,ice)}}}
  if(m===3){for(let j=0;j<5;j++){const pts=[[26,40+j*23],[76+j*4,40+j*23],[105+j*4,72+j*10],[186,72+j*10],[207,52+j*15],[286,52+j*15]];path(g,pts,'#4c9099',1);const v=frac(t+j*.17)*5,i=Math.floor(v);let u=v-i;glow(g,lerp(pts[i][0],pts[i+1][0],u),lerp(pts[i][1],pts[i+1][1],u),6,aqua)}}
  if(m===4){for(let i=0;i<14*density;i++)path(g,[[23,20+i*11/density],[x+25*e,y]],i%2?aqua:ice,.8);glow(g,x+25*e,y,17+9*e,ice)}
  if(m===5){for(let i=0;i<18;i++){g.globalAlpha=(1-i/18)*.8;oval(g,x,y,70-i*.55,35-i*.35,i%2?aqua:ice,2.4,-.45,a-i*.05,a+1.3-i*.05)}}
 }else if(f==='fluid'||f==='impact'&&m===6){
  if(f==='impact'||m===0||m===2){for(let i=0;i<45*density;i++){const n=noise(i),u=frac(t+n),b=noise(i+32)*T;
    let px,py,r,col;if(f==='impact'){px=x+C(b)*e*n*51;py=y+S(b)*e*n*34;r=6+e*(8+n*11);col=i%3?'#ff9653':'#ffd8a2'}
    else if(m===0){px=145+u*u*40+(n-.5)*29*u;py=146-116*u;r=4+u*19;col='#ced1df'}
    else{px=x+C(b)*(8+u*54)+7*S(b+u*5);py=y+S(b)*(7+u*47);r=3+(1-u)*9;col=i%2?'#402550':'#926084';path(g,[[x,y],[(x+px)/2+S(b+u)*13,(y+py)/2],[px,py]],col,.6)}
    glow(g,px,py,r,col,f==='impact'?.8*e:(1-u)*.72)}}
  if(m===1&&f==='fluid'){for(let i=0;i<19*density;i++){let n=noise(i),px=137+n*46,l=26+42*(1-abs(n-.5)*1.8)+13*S(a+i);g.beginPath();g.moveTo(px-9,135);g.quadraticCurveTo(px+10,116,px+8*S(a+i),135-l);g.quadraticCurveTo(px-7,115,px+9,135);g.fillStyle=i%3?'#ff833aa9':'#ffe7a1cf';g.fill()}}
  if(m===3&&f==='fluid'){
   const c=metalSurface,ctx=metalCtx,img=metalImage,arr=img.data;
   const centers=[[-22+16*S(a),5*C(a)],[15+13*C(a),-8*S(a)],[12*S(a*2),14*C(a+1)]];
   for(let j=0;j<c.height;j++)for(let i=0;i<c.width;i++){let h=0,nx=0,ny=0;const xx=i-c.width/2,yy=j-c.height/2;
    for(const [cx,cy] of centers){const dx=xx-cx,dy=yy-cy,r2=dx*dx+dy*dy+28;h+=220/r2;nx+=dx/(r2*r2);ny+=dy/(r2*r2)}
    const p=(j*c.width+i)*4;arr[p+3]=255*sat((h-1)*6);if(h<1)continue;
    const norm=Math.hypot(nx,ny)+.000001,slope=Math.min(1,1/h),env=(ny/norm*.86+nx/norm*.28)*slope;
    const light=75+92*sat(-env)+135*Math.exp(-(((env+.22)*9)**2))+68*Math.exp(-(((env-.45)*15)**2));arr[p]=light*.91;arr[p+1]=light*1.01;arr[p+2]=light*1.08+5;
   }ctx.putImageData(img,0,0);g.drawImage(c,x-72,y-47,144,94)
  }
  if(m===4&&f==='fluid'){for(let i=0;i<65*density;i++){let u=frac(t+noise(i)),px=137+noise(i+8)*45;path(g,[[px,29+u*96],[px+S(a+i),37+u*96]],'#b9f0ffad',1.4);let b=noise(i+6)*Math.PI;oval(g,160+C(b)*u*48,135-S(b)*u*(1-u)*68,1.3,1.3,ice)}}
  if(m===5&&f==='fluid'){for(let i=0;i<22*density;i++){let u=frac(t*.75+noise(i)),px=70+noise(i+1)*170+8*S(u*7+i),py=160-u*138,r=2+u*6;oval(g,px,py,r,r,aqua,.8);oval(g,px,py,r*.74,r*.74,ice,1.1,0,3.6,4.9)}}
  if(m===6&&f==='fluid'){for(let j=0;j<2;j++)for(let i=0;i<14;i++){let pts=[];for(let n=0;n<=40;n++){let v=n/40;pts.push(j?[v*W,i*14+5*S(v*16+i+a)]:[i*24+7*S(v*14+i+a),v*H])}path(g,pts,'#a9fff377',1.4)}}
 }else if(f==='wave'){
  if(m===0||m===5){for(let i=0;i<8;i++){let u=frac(t+i/8);g.globalAlpha=1-u;if(m===0)oval(g,x,y,3+u*89,2+u*46,aqua,1.6);else{let pts=[];for(let j=0;j<80;j++){let b=j*.065+a,r=(i+j/80)*9;pts.push([x+C(b)*r,y+S(b)*r*.73])}path(g,pts,aqua,1.4)}}}
  if(m===1){for(let v=0;v<H;v+=3)for(let u=0;u<W;u+=3){let z=S(Math.hypot(u-112,v-91)*.18-a*2)+S(Math.hypot(u-209,v-91)*.18-a*2);if(z>1){g.globalAlpha=(z-1)*.8;rect(g,u,v,3,3,aqua)}}}
  if(m===2||m===3||m===6){for(let j=0;j<(m===6?14:3);j++){let pts=[];for(let i=0;i<=100;i++){let v=i/100,dy=m===2?S(v*Math.PI*6)*C(a+j*.16)*27:m===3?S(v*v*54-a*2+j*.1)*19:S(v*14-a*2+j*.29)*12*Math.exp(-(((v-.53)*3)**2));pts.push([24+v*272, m===6?46+j*6+dy:90+dy+j*1.1])}path(g,pts,j%2?ice:aqua,1)}}
  if(m===4){path(g,[[248,36],[248,144]],amber,2);for(let j=0;j<6;j++){let u=frac(t+j/6),px=u<.5?55+386*u:248-386*(u-.5);oval(g,px,90,7,34,u<.5?aqua:rose,1,0,-1.3,1.3)}}
 }else if(f==='magic'){
  const ring=(r,w=1)=>oval(g,x,y,r,r,aqua,w);
  if(m===0){[22,36,41,46].forEach(r=>ring(r));for(let i=0;i<24;i++){let b=a+i*T/24;path(g,[[x+38*C(b),y+38*S(b)],[x+44*C(b),y+44*S(b)]],amber,1)}for(let i=0;i<2;i++)path(g,polygon(3,x,y,34,-a+i*Math.PI),ice,1.3,true)}
  if(m===1){oval(g,x,136,45,10,aqua,1.8);for(let i=0;i<19*density;i++){let b=i*T/19,px=x+39*C(b),py=136+8*S(b);const grad=g.createLinearGradient(0,py,0,py-86*e-.1);grad.addColorStop(0,'#95fff5bb');grad.addColorStop(1,'#9cfff700');path(g,[[px,py],[px,py-86*e]],grad,2)}}
  if(m===2){const r=35+31*e;for(let i=-3;i<=3;i++)oval(g,x,136,Math.max(2,abs(i)*r/3),r,aqua,1,0,Math.PI,T);for(let i=1;i<5;i++)oval(g,x,136-r*S(i*.27),r*C(i*.27),5*C(i*.27),'#b3bafa',1)}
  if(m===3){for(let dir of [-1,1])for(let i=0;i<20*ease(t);i++)oval(g,70+i*9,90+dir*(i-10)*4,7,2.8,i%2?amber:ice,1.8,dir*.4)}
  if(m===4){for(let j=0;j<3;j++){oval(g,x,y,42+j*6,15,'#9bcfc9',.6,j-1);for(let i=0;i<6;i++){let b=a+i*T/6;g.save();g.translate(x,y);g.rotate(j-1);glyph(g,'ᚱᛟᛉᚷᛞᚠ'[i],(42+j*6)*C(b),15*S(b)+3,10,amber);g.restore()}}}
  if(m===5){for(let i=0;i<12;i++){let u=frac(t+i/12);oval(g,x,y,4+58*(1-u),4+58*(1-u),i%2?aqua:amber,1.5,0,a+i,a+i+2.6)}glow(g,x,y,8+16*e,ice)}
  if(m===6){let pts=Array.from({length:11},(_,i)=>[x+42*C(-1.57+i*T*3/10),y+42*S(-1.57+i*T*3/10)]);const v=t*10,k=Math.floor(v);let shown=pts.slice(0,k+1);if(k<10)shown.push([lerp(pts[k][0],pts[k+1][0],v-k),lerp(pts[k][1],pts[k+1][1],v-k)]);path(g,shown,aqua,2);glow(g,...shown.at(-1),6,ice)}
 }else if(f==='shape'){
  if(m===0||m===3||m===4){let pts=[];for(let i=0;i<160;i++){let b=i*T/160,cs=C(b),sn=S(b),r=31;
   if(m===0){let k=1-.78*e;pts.push([x+Math.sign(cs)*abs(cs)**k*35,y+Math.sign(sn)*abs(sn)**k*35]);continue}
   if(m===3)r+=17*Math.max(0,C(b-a))**8;
   pts.push([x+cs*r,y+sn*r+(m===4&&sn>0?25*e*Math.max(0,S(b*13))**5*sn:0)])}path(g,pts,'#6788bcc9');path(g,pts,aqua,1.5,true)}
  if(m===1){const k=.75+.57*(.5+.5*C(a));oval(g,x,134-25*k,29/k,25*k,'#84b8da');oval(g,x-6,128-33*k,9/k,4*k,ice)}
  if(m===2||m===5){for(let i=0;i<38;i++){let b=i*.11+a,dx=m===2?23:45,yy=40+i*2.6;const px=x+dx*C(b);path(g,[[px,yy],[x-dx*C(b),yy+1],[x-dx*C(b+.11),yy+4],[x+dx*C(b+.11),yy+3]],S(b)>0?'#96e8da':'#706aab');path(g,[[px,yy],[x+dx*C(b+.11),yy+3]],ice,.8)}}
  if(m===6){const sep=12+26*e;for(let v=-26;v<=26;v+=1.5){let q=Math.sqrt(Math.max(0,1-(v/26)**2));for(let side of [-1,1])oval(g,x+side*sep,y+v,25*q+.1,1.3,'#87dccd');if(abs(v)<(1-e)*15)rect(g,x-sep,y+v,2*sep,1.5,'#87dccd')}}
 }g.restore()
}
