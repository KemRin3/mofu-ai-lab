const altPixels=(()=>{const c=surface(),g=c.getContext('2d');g.drawImage(other,0,0,W,H);return g.getImageData(0,0,W,H).data})();
const fieldSheets=new Map();
function field(g,d,t,k,res=240,prior=null){
 const f=d.family,m=d.mode,a=t*T,e=S(t*Math.PI),src=makePlate(t);if(prior)bg.drawImage(prior,0,0,W,H);const orig=bg.getImageData(0,0,W,H).data;
 let sheet=fieldSheets.get(res);if(!sheet){const canvas=surface(res,Math.round(res*9/16)),ctx=canvas.getContext('2d');sheet={canvas,ctx,img:ctx.createImageData(canvas.width,canvas.height)};fieldSheets.set(res,sheet)}
 const {img,ctx,canvas}=sheet,out=img.data,w=img.width,h=img.height;
 let blurPixels;if(f==='lens'&&m===4){focusContext.clearRect(0,0,W,H);focusContext.filter='blur('+4*k+'px)';focusContext.drawImage(src,0,0);blurPixels=focusContext.getImageData(0,0,W,H).data}
 const idx=(u,v)=>4*((Math.max(0,Math.min(H-1,v|0)))*W+Math.max(0,Math.min(W-1,u|0)));
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){
  const X=(i+.5)*W/w,Y=(j+.5)*H/h,dx=(X-160)/k,dy=(Y-90)/k,r=Math.hypot(dx,dy),theta=Math.atan2(dy,dx);
  let u=X,v=Y,plate=orig,shade=1,tint=0,redShift=0,blueShift=0,quant=0,mono=false;
  if(f==='lens'){
   if(m===1){redShift=dx/42*e;blueShift=-redShift}
   if(m===2){const q=1-.27*e*Math.min(1.3,r*r/15000);u=160+(X-160)*q;v=90+(Y-90)*q}
   if(m===3){const edge=r*C((theta+T)% (T/7)-Math.PI/7);if(edge>112-90*e)shade=.045}
   if(m===4&&dx+dy*.46>65*C(a))plate=blurPixels;
   if(m===6){let cellX=Math.floor(X/47),cellY=Math.floor((Y-t*48)/45),cx=(cellX+.2+.6*noise(cellX+cellY*13))*47,cy=(cellY+.5)*45+t*48,xx=X-cx,yy=Y-cy,rr=Math.hypot(xx,yy*.85);
    if(rr<9*k){u=cx-xx*.72;v=cy-yy*.72;shade=.9+(.28*(1-rr/(9*k)));if(rr>8*k)tint=28}}
  }else if(f==='impact'||f==='warp'){
   let q=1,b=theta;
   if(f==='impact'&&m===0){let dist=r-105*t,shift=9*Math.exp(-dist*dist/60)*e;q=r>.01?1-shift/r:1}
   if(f==='impact'&&m===2)q=1+.65*e*Math.exp(-r*r/2300);
   if(f==='impact'&&m===3)mono=e>.72 && r<155*k;
   if(f==='impact'&&m===4)u+=11*S(dy*.24+a*9)*Math.exp(-r*r/1800)*e;
   if(f==='warp'&&m===0){let rr=Math.hypot((X-actorX(t))/k,(Y-112)/k),s=1-.72*e*Math.exp(-rr*rr/650);u=actorX(t)+(X-actorX(t))*s;v=112+(Y-112)*s}
   if(f==='warp'&&m===1)u+=6*S(Y*.16-a*4+S(X*.12))*Math.exp(-dx*dx/1550)*e;
   if(f==='warp'&&m===2)b+=1.9*e*Math.exp(-r*r/1250);
   if(f==='warp'&&m===3){let dist=dx-65*S(a);if(abs(dist)<22){u+=12*C(dist/22*Math.PI/2);shade=.94;tint=abs(dist)>20?22:0}}
   if(f==='warp'&&m===4)q=1+1.55*e*Math.exp(-r*r/700);
   if(f==='warp'&&m===5)u+=12*S(dy*.09-a)*e;
   if(q!==1||b!==theta){u=160+k*r*q*C(b);v=90+k*r*q*S(b)}
  }else if(f==='fracture'){
   let seam=10*S(dy*.095)+5*S(dy*.28)+3*S(dy*.67),gap=e*17,side=Math.sign(dx-seam);
   if(m===0||m===5){if(m===5)gap*=sat((Y/H-t)*4+1);if(abs(dx-seam)<gap){plate=altPixels;tint=abs(dx-seam)>gap-1.6?90:0}else u-=side*gap*k}
   if(m===1){let z=Math.sign(dy+dx*.39);u+=z*14*e;v-=z*7*e;if(abs(dy+dx*.39)<5*e)plate=altPixels}
   if(m===2){let sector=Math.floor((theta+Math.PI)*11/T),ang=(sector+.5)*T/11-Math.PI;u-=e*15*C(ang);v-=e*15*S(ang);if(abs(S((theta+Math.PI)*5.5))*r<e*12)plate=altPixels}
   if(m===3){let l=Math.floor((dx+160)/34);v+=((l%5)-2)*8*e;shade=.85+.05*(l%4)}
   if(m===4){let cx=dx/16,cy=dy/14,iy=Math.round(cy),ix=Math.round(cx-(iy%2)*.5),xx=cx-ix-(iy%2)*.5,yy=cy-iy;
    let edge=Math.max(abs(xx)*1.9,abs(yy)*1.38+abs(xx)*.8);if(edge>1-.36*e){plate=altPixels;tint=18}else{u-=xx*e*4;v-=yy*e*4}}
   if(m===6){let norm=Math.hypot(dx,dy*2.7)*(1+.1*S(theta*7));if(norm<58*e){plate=altPixels;shade=.25+.18*(Math.floor(norm/6)%3);v+=18*e;tint=norm>55*e?35:0}}
  }else if(f==='space'){
   if(m===0||m===6){let rad=(m===0?58:44)*(.28+.72*e);if(r<rad){plate=altPixels;if(m===6){let q=Math.asin(Math.min(.999,r/rad))/(Math.max(.007,r/rad));u=160+dx*q*1.7;v=88+dy*q*1.7;shade=.65+.35*Math.sqrt(1-(r/rad)**2)}else u+=15*S(a);if(r>rad-2)tint=65}}
   if(m===1){let edge=35+55*C(a);if(dx>=-34&&dx<edge){const q=(dx+34)/Math.max(.1,edge+34);u=126+q*90;shade=.45+.5*abs(C(a));if(C(a)<0)plate=altPixels}else if(dx>=edge&&dx<70)plate=altPixels}
   if(m===2){const n=Math.max(abs(dx)/160,abs(dy)/90,.002),l=Math.floor(-Math.log(n)/.56+t),z=Math.exp((l-t)*.56);u=160+dx*z;v=90+dy*z;shade=.95-.07*(l%4);if(frac(-Math.log(n)/.56+t)<.07)tint=45}
   if(m===3){const edge=lerp(-150,150,t)+12*S(dy*.022);if(dx<edge)plate=altPixels;else if(dx<edge+24){u=160+k*(edge+24-(dx-edge)*1.4);shade=.42+.6*S((dx-edge)/24*Math.PI)}}
   if(m===4){let inside=false;for(let n=0;n<4;n++){let cx=-94+n*58,cy=16*S(a+n*2);if(abs(dx-cx)<(16+n*1.3)*e&&abs(dy-cy)<(22+n)*e){inside=true;u=160+dx*1.3+n*14;v=90+dy*1.1;break}}if(inside)plate=altPixels}
   if(m===5){const horizon=101+22*k*S(a);if(Y>horizon){v=2*horizon-Y;shade=.83;tint=5}}
  }else if(f==='digital'){
   if(m===0){redShift=8*S(a)*k;blueShift=6*C(a)*k}
   if(m===1){let l=Math.floor(Y/7);if(noise(l+Math.floor(t*15)*9)>.74)u+=18*S(a+l)*k}
   if(m===2){let dist=frac(Y/H-t);shade=.77+.23*C(Y*2.4);tint=58*Math.exp(-dist*25/k)}
   if(m===3){const n=noise(Math.floor(dx/19)+31*Math.floor(dy/13)+Math.floor(t*12)*41);if(n>.72){u+=65*(n-.83);v-=19*k;shade=.88}}
   if(m===4){if(abs(dx-150*S(a))<54)quant=48}
   if(m===5){const bayer=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];if(bayer[((j>>1)%4)*4+((i>>1)%4)]/16+(dx/320)*.7<t)plate=altPixels}
   if(m===6){let q=1+.13*(dx*dx/25600+dy*dy/8100);u=160+dx*q*k;v=90+dy*q*k;shade=(.82+.18*C(Y*2.3-a*2))*sat(1.5-(r/160)**2)}
  }else if(f==='geo'){
   if(m===0){let ang=abs(frac((theta+a*.16)/(Math.PI/4))-.5)*Math.PI/2;u=155+r*C(ang+a*.12);v=55+r*S(ang+a*.12)}
   if(m===1){let z=Math.log(Math.max(1,r))/.64+t+theta/T;let b=theta+Math.floor(z)*.65-a*.2,rr=30+40*frac(z);u=160+rr*C(b);v=85+rr*S(b)}
   if(m===2){let xx=frac(dx/39+.5)-.5,yy=frac(dy/39+.5)-.5;if(xx*xx+yy*yy<.23){u=160+xx*145+18*S(a);v=88+yy*100}else shade=.25}
   if(m===3){const size=(5+18*e)*k,xx=frac(X/size),yy=frac(Y/size),side=xx+yy>1?.7:.3;u=(Math.floor(X/size)+side)*size;v=(Math.floor(Y/size)+side)*size;shade=.93+side*.1}
   if(m===4){const n=Math.max(abs(dx)/160,abs(dy)/90,.002),l=Math.floor(-Math.log(n)/.55+t),z=Math.exp((l-t)*.55);u=160+dx*z*(l%2?-1:1);v=90+dy*z;shade=.94-.07*(l%3)}
   if(m===5){let x=(dx+130)/(260/(1+.18*e)),y=(dy+65)/145;if(x>=0&&y>=0&&x+y<=1){for(let n=0;n<5;n++){x=frac(x*2);y=frac(y*2);if(x+y>1){plate=altPixels;break}}}}
   if(m===6){let x=dx*C(a*.13)-dy*S(a*.13);shade=.5+.5*(.5+.5*C(dx*1.2))*(.5+.5*C(x*1.19));tint=18*(1+C(dx*1.2))* (1+C(x*1.19))}
  }else if(f==='mask'){
   let inside=false;
   if(m===0)inside=r<29*(.25+e)||dy>9&&dy<55*e&&abs(dx)<(4+dy*.17)*e;
   if(m===2)inside=frac(dy/20+t*.35)<(.08+.78*e);
   if(m===3){const fog=S(dx*.061+a)+S(dy*.079-a)+S(dx*.029+dy*.031+a*.7);inside=fog<lerp(-2.6,2.6,t)}
   if(m===4){let n=idx(u,v);inside=(orig[n]*.3+orig[n+1]*.59+orig[n+2]*.11)>255*(1-t)/k}
   if(m===5){let cx=frac(dx/20+.5)-.5,cy=frac(dy/20+.5)-.5;inside=Math.max(abs(cx),abs(cy))<sat(t*2.1-r/110)*.51}
   if(m===6){let dis=Math.min(abs(S(dx*.052+S(dy*.071))),abs(S(dy*.065+dx*.032+S(dx*.12))));inside=dis<e*.24}
   if(inside)plate=altPixels;
  }else if(f==='screen'){
   if(m===0){let side=dy+dx*.43>8*S(a)?1:-1;u+=side*19*e;if(side<0)plate=altPixels}
   if(m===1){let sx=X<W/2?1:-1,sy=Y<H/2?1:-1;u=160+sx*(frac(X/(W/2))-.5)*W;v=90+sy*(frac(Y/(H/2))-.5)*H;u+=10*S(a)*sy*k}
   if(m===2){if(r<62*e){const z=abs(62*e/Math.max(3,r));u=160+dx*z*z;v=90+dy*z*z}}
   if(m===3){let n=Math.floor(dx/33),z=frac(dx/33);u+=S(z*Math.PI)*11*e*(n%2?1:-1);shade=1-(n%2?.4:.12)*e}
   if(m===6){const seam=160+44*k*S(a);u=seam-abs(X-seam)}
  }
  const n=idx(u,v),at=(j*w+i)*4;for(let c=0;c<3;c++){const off=c===0?redShift:c===2?blueShift:0;let value=plate[off?idx(u+off,v)+c:n+c];if(mono)value=orig[n]+orig[n+1]+orig[n+2]>330?246:14;if(quant)value=Math.floor(value/quant)*quant;out[at+c]=value*shade+tint*(c===2?.8:1)}out[at+3]=255;
 }
 ctx.putImageData(img,0,0);g.drawImage(canvas,0,0,W,H)
}
