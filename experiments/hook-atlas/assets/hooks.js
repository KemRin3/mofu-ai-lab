// Stage time is measured in beats. The downbeat is beat 2 of an eight-beat study.
const hooks=[],clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>{x=clamp(x);return x*x*(3-2*x)},pulse=x=>x<0?0:Math.exp(-4*x),tau=Math.PI*2;
function hook(group,name,focus,note,source,fn){hooks.push({id:'HK'+String(hooks.length+1).padStart(3,'0'),group,name,focus,note,source,fn})}
function path(g,pts,fill,stroke){g.beginPath();for(let i=0;i<pts.length;i+=2)i?g.lineTo(pts[i],pts[i+1]):g.moveTo(pts[i],pts[i+1]);g.closePath();if(fill){g.fillStyle=fill;g.fill()}if(stroke){g.strokeStyle=stroke;g.lineWidth=1.4;g.stroke()}}
function ellipse(g,x,y,w,h,c){g.fillStyle=c;g.beginPath();g.ellipse(x,y,w,h,0,0,tau);g.fill()}
function portrait(g,x,y,size,palette){const [dark,mid,skin,light]=palette;g.save();g.translate(x,y);g.scale(size,size);
 path(g,[-83,101,-67,65,-28,46,-22,27,6,22,23,51,62,65,86,101],dark,mid);
 path(g,[-19,22,12,17,19,47,-3,64,-22,49],mid,dark);path(g,[-33,-41,-9,-60,22,-52,34,-30,30,-11,37,0,28,4,25,19,9,34,-3,37,-21,24,-36,0],skin,dark);
 path(g,[-39,19,-49,46,-47,-20,-39,-50,-18,-69,11,-71,32,-56,40,-31,27,-40,10,-10,15,-37,-8,-12,-3,-40,-30,1,-33,30],dark,mid);
 path(g,[3,-13,23,-19,13,-10,4,-8],light,dark);ellipse(g,14,-14,2,3,dark);path(g,[-30,50,-4,66,-14,85,-36,58],mid);
 path(g,[35,55,17,91,58,64,45,99,79,99],mid);g.restore()}
const palettes=[['#141a31','#654b91','#f3b99a','#fff1c8'],['#162938','#197c83','#a9dbcd','#ffedac'],['#321a32','#b64062','#f5b172','#ffe9bc'],['#383740','#9a96a1','#ded7ca','#fcf5db']];
function frame(g,b,opt={}){const {pal=0,zoom=1,x=0,y=0,tilt=0,flip=false,still=false}=opt,P=palettes[pal],t=still?0:b;
 g.save();g.translate(240+x,135+y);g.rotate(tilt);g.scale((flip?-1:1)*zoom,zoom);g.translate(-240,-135);
 g.fillStyle=P[0];g.fillRect(-600,-400,1600,1100);ellipse(g,321,81,57,57,P[2]);for(let i=0;i<10;i++){let xx=i*69-75+(t*2)%13;let h=29+(i*73)%77;path(g,[xx,219,xx,220-h,xx+11,220-h,xx+11,214-h,xx+36,214-h,xx+36,222],P[1]);}
 path(g,[-200,234,680,191,680,550,-200,550],P[0],P[1]);for(let i=0;i<6;i++)path(g,[i*160-160,330,310+(i-3)*8,202,i*160-156,330],P[1]);
 portrait(g,237+Math.sin(t*.7)*3,141,1.12,P);g.restore()}
function clipped(g,x,y,w,h,fn){g.save();g.beginPath();g.rect(x,y,w,h);g.clip();fn();g.restore()}
function words(g,s,y=135,size=68,color='#fff0cc',x=240){g.textBaseline='middle';g.textAlign='center';g.font='900 '+size+'px "Yu Gothic",sans-serif';g.lineWidth=Math.max(2,size*.055);g.strokeStyle='#151526';g.strokeText(s,x,y,455);g.fillStyle=color;g.fillText(s,x,y,455)}
function veil(g,c,a){g.save();g.globalAlpha=clamp(a);g.fillStyle=c;g.fillRect(0,0,480,270);g.restore()}
function panels(g,b,d){frame(g,b,{pal:0,zoom:1.46,still:true});let l=160*ease(d),r=160*ease(d-2)+320*ease(d-4);for(const [x,w,p,flip] of [[0,l,2,false],[480-r,r,1,true]])if(w>1)clipped(g,x,0,w,270,()=>{frame(g,b,{pal:p,zoom:1.8,flip,x:x+w/2-240,still:true});g.fillStyle='#101323';g.fillRect(x,0,3,270)})}
function bars(g,b,d){for(let i=0;i<7;i++){let y=i*39;clipped(g,0,y,480,40,()=>frame(g,b,{pal:i%2?2:1,x:100*(1-ease(d-i*.12))*(i%2?1:-1)}))}}
function feed(g,b){for(let i=0;i<5;i++){const x=40+i*99;ellipse(g,x,55+Math.sin(b+i)*10,4,4,'#edc69d');words(g,['ECHO','SIGN','NEXT','BEAT','LINE'][i],209+(i%2)*15,13,'#fff0d0',x)}}
function ring(g,x,y,r,c,width){g.beginPath();g.arc(x,y,Math.max(.1,r),0,tau);g.strokeStyle=c;g.lineWidth=width;g.stroke()}
function hookDraw(c,r,b){const g=c.getContext('2d');b=(b%8+8)%8;g.save();try{g.setTransform(c.width/480,0,0,c.height/270,0,0);frame(g,b);r.fn(g,b,b-2)}finally{g.restore()}}
const basic=(n,f,note,fn)=>hook('基本',n,f,note,'初版',fn);
basic('瞬間パンチイン','目元','拍頭で画角を詰め、顔に視線を固定してから戻す。',(g,b,d)=>frame(g,b,{zoom:1+.8*pulse(d)}));
basic('遮断ブラック','復帰位置','拍頭で短く黒を挟み、同じ画面を再発見させる。',(g,b,d)=>veil(g,'#030408',d>=0&&d<.42?1:0));
basic('逆走スナップ','移動の端','横移動を予告し、拍頭で逆向きへ跳ね返す。',(g,b,d)=>frame(g,b,{zoom:1.3,x:d<0?d*22:53*pulse(d)}));
basic('アイリス急閉','光源','円窓を光源へ絞り、閉じた位置から開き直す。',(g,b,d)=>{g.fillStyle='#101221';g.beginPath();g.rect(0,0,480,270);g.arc(321,81,430*(1-.98*Math.exp(-Math.abs(d)*3)),0,tau,true);g.fill('evenodd')});
basic('水平断層','顔の中央線','上下の位置を一瞬食い違わせ、目線の高さに切れ目を作る。',(g,b,d)=>clipped(g,0,0,480,133,()=>frame(g,b,{x:95*pulse(d)})));
basic('ネガ反転','明暗の境界','拍頭だけ明暗を反転し、輪郭を全画面で強調する。',(g,b,d)=>{if(d>=0&&d<.42){g.globalCompositeOperation='difference';veil(g,'white',1)}});
basic('落下リバウンド','着地点','画面を着地させ、上下の反動が収まるまで同じ顔を保つ。',(g,b,d)=>frame(g,b,{zoom:1.18,y:d<0?-35*ease(d+1):Math.abs(Math.sin(d*7))*45*Math.exp(-d*2)}));
basic('静止からの傾斜','地平線','水平を保った静止から傾きを作り、不安定な画面へ切り替える。',(g,b,d)=>frame(g,b,{still:d<0,zoom:1.2,tilt:.26*ease(d*2)}));
