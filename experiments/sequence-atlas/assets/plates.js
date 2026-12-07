// Original orthographic plates share a horizon and a 480 × 300 registration.
const CN=480,CH=300;
function plateCanvas(w=CN,h=CH){const c=document.createElement('canvas');c.width=w;c.height=h;return c}
function createPlates(){
 const out={},contexts={};for(const key of ['bg','world','person','fore','type','fx','mask','depth','texture']){out[key]=plateCanvas();contexts[key]=out[key].getContext('2d')}
 function poly(g,color,...xy){g.fillStyle=color;g.beginPath();g.moveTo(xy[0],xy[1]);for(let i=2;i<xy.length;i+=2)g.lineTo(xy[i],xy[i+1]);g.closePath();g.fill()}
 function circ(g,x,y,r,color){g.fillStyle=color;g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill()}
 function fade(g,stops){const gradient=g.createLinearGradient(0,0,0,300);stops.forEach(([n,c])=>gradient.addColorStop(n,c));g.fillStyle=gradient;g.fillRect(0,0,480,300)}
 function line(g,x,y,a,b,color,w){g.strokeStyle=color;g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.lineTo(a,b);g.stroke()}
 const g=contexts.bg;
 fade(g,[[0,'#173854'],[.46,'#e3a38b'],[.67,'#ead0a5'],[.68,'#4a6975'],[1,'#1d3447']]);circ(g,354,92,33,'#fff1bb');
 for(let i=0;i<36;i++){let x=i*17-36,h=18+(i*77)%79;g.fillStyle=i%3?'#526175':'#647583';g.fillRect(x,202-h,13+i%5,h);for(let k=0;k<6;k++)for(let j=0;j<2;j++){g.fillStyle=(k+i)%3?'#cab7a0':'#83919a';g.fillRect(x+j*5+2,206-h+k*9,2,3)}}
 for(let i=0;i<3;i++){let x=48+i*135;line(g,x,185,x,102,'#414c5f',3);line(g,x,112,x+53,138,'#435363',3);line(g,x-17,128,x+41,125,'#536372',2);line(g,x+37,126,x+37,157,'#5b6776',1)}
 poly(g,'#354453',0,223,480,199,480,300,0,300);for(let i=0;i<12;i++)line(g,i*69-145,300,268+(i-5)*5,209,'#646874',1);
 for(let i=0;i<5;i++)line(g,0,232+i*i*4,480,211+i*i*4,'#586372',1);
 const w=contexts.world;fade(w,[[0,'#126e84'],[.51,'#a6dace'],[.65,'#f9dc9e'],[1,'#467f80']]);circ(w,112,66,25,'#fff2bf');
 for(let j=0;j<4;j++){const points=[-15,301,-15,162+j*25];for(let x=-15;x<=510;x+=15)points.push(x,125+j*30+Math.sin(x*.024+j*2)*31+Math.cos(x*.05+j)*11);points.push(505,300);poly(w,['#92bcbc','#6da9ab','#397e81','#205d64'][j],...points)}
 for(let i=0;i<48;i++){let x=7+i*27%480,y=236+i*17%60;line(w,x,y,x+8+i%21,y-1,'#83b2a0',1)}
 const h=contexts.person; // Long coat, bent arm, collar and side-lit face.
 poly(h,'#1a2435',171,292,183,190,197,157,217,146,218,116,244,111,253,148,273,154,291,181,312,237,289,249,274,224,284,297);
 poly(h,'#805757',207,158,222,142,222,116,242,110,250,147,238,174);
 poly(h,'#e8ab88',211,76,224,60,246,65,256,79,255,95,261,105,255,108,252,119,243,130,231,132,217,123,208,106);
 poly(h,'#263242',202,133,196,104,199,78,211,60,231,52,251,59,266,76,253,71,239,95,241,75,220,98,224,77,210,105,209,132,195,153);
 poly(h,'#506274',202,78,218,59,235,54,246,58,226,61);poly(h,'#f6d4b5',240,94,253,90,248,97,240,98);circ(h,247,94,1.7,'#263240');
 poly(h,'#ad695e',255,98,261,105,253,108);line(h,244,116,253,114,'#95594f',1.2);
 poly(h,'#cbb394',211,144,229,161,218,190,199,160);poly(h,'#daa462',249,144,260,154,233,188,228,161);
 poly(h,'#445566',198,161,218,193,203,278,174,292,185,193);poly(h,'#576675',261,158,279,164,299,215,286,226,271,189);
 poly(h,'#273041',180,258,198,263,191,295,171,292);line(h,228,167,215,289,'#9e8d78',2);
 for(let i=0;i<4;i++)circ(h,228-i*2,197+i*20,2.3,'#d8ad77');poly(h,'#e1ad87',289,225,301,220,312,237,307,244,298,242);
 const front=contexts.fore;poly(front,'#182a37',0,0,18,0,47,300,18,300);poly(front,'#283743',401,300,480,193,480,215,427,300);line(front,0,271,480,232,'#152630',10);line(front,0,265,480,226,'#798987',2);
 const m=contexts.mask;m.drawImage(out.person,0,0);m.globalCompositeOperation='source-in';m.fillStyle='white';m.fillRect(0,0,480,300);m.globalCompositeOperation='source-over';
 const z=contexts.depth;fade(z,[[0,'#151515'],[.64,'#555'],[.68,'#777'],[1,'#d9d9d9']]);
 const matt=plateCanvas(),mc=matt.getContext('2d');mc.drawImage(out.mask,0,0);mc.globalCompositeOperation='source-in';mc.fillStyle='#bebebe';mc.fillRect(0,0,480,300);z.drawImage(matt,0,0);
 const tx=contexts.texture;let seed=1623;function rand(){seed=(1664525*seed+1013904223)>>>0;return seed/4294967296}
 tx.fillStyle='#beaa8a';tx.fillRect(0,0,480,300);for(let i=0;i<12000;i++){let x=rand()*480,y=rand()*300;tx.fillStyle=rand()>.4?'#ffedcc47':'#47352b40';tx.fillRect(x,y,rand()*4+.6,.7+rand())}
 return out
}
