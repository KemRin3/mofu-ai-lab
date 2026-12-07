const byId=new Map(effects.map(d=>[d.id,d]));
const recipes=[
 [[0,.38],[.17,.62],[.46,.91],[.55,1]],
 [[0,.56],[.33,1]],
 [[0,.55],[.23,.79],[.62,1]],
 [[0,.48],[.38,1]],
 [[0,.47],[.27,.84],[.70,1]],
 [[0,.55],[.40,.91],[.52,1]],
 [[0,.64],[.24,.82],[.64,1]],
 [[0,.95],[.30,1]],
 [[0,.40],[.24,.76],[.70,1]],
 [[0,.36],[.36,.70],[.70,1]]
];
function linked(g,d,t,k,res){
 const m=d.mode,parts=d.parts.map(id=>byId.get(id)),segments=recipes[m];
 if(m===8){
  const held=t<.26?t:t<.74?.26:t-.48,orbit=Math.PI*ease((t-.24)/.52)*k;
  background(g,held);const objects=[];
  for(let z=-2;z<=2;z++)for(const x of [-1.6,1.6]){
   const side=x*C(orbit)-z*S(orbit),depth=4.8+x*S(orbit)+z*C(orbit),s=1/depth;
   objects.push({z:depth,draw:()=>{const px=160+side*162*s,py=103+69*s,hh=174*s;rect(g,px-5*s,py-hh,12*s,hh,'#354560');rect(g,px-4*s,py-hh,2.5*s,hh,'#cfb1a6');rect(g,px-8*s,py-hh,20*s,4*s,amber)}})}
  objects.push({z:4.8,draw:()=>{const xx=155+20*S(held*T);if(t>.7){for(let i=3;i>0;i--){g.globalAlpha=.08*i;actor(g,held-i*.03,xx-i*3,135,.95,'#c9e1df',false)}g.globalAlpha=1}actor(g,held,xx,135,1.06)}});objects.sort((a,b)=>b.z-a.z).forEach(o=>o.draw());
  if(t>.24&&t<.40){const v=(t-.24)/.16;oval(g,167,123,3+45*v,3+20*v,aqua,1.8*(1-v))}return
 }
 if(m===9){background(g,t);
  if(t<.36){g.save();g.translate(160,90);g.scale(k,k);g.translate(-160,-90);illustrative(g,parts[0],t/.36);g.restore();return}
  if(t<.70){const v=(t-.36)/.34;g.save();g.translate(160,90);g.scale(1+v*v*3*k,1+v*v*3*k);g.translate(-160,-90);illustrative(g,parts[1],v);g.restore();return}
  illustrative(g,parts[2],(t-.70)/.30);return
 }
 if(m===3){background(g,t);for(let i=0;i<bodyPoints.length;i++){const [xx,yy]=bodyPoints[i],n=noise(i),v=noise(i+82);
  const release=ease(t/.43-n*.17),settle=ease((t-.54)/.46-v*.1),disp=release*(1-settle);
  const x=xx-39+82*ease((t-.20)/.61)+(n-.5)*87*disp*k,y=yy-18*S(t*Math.PI)+(v-.5)*71*disp*k;
  if(t<.48){rect(g,x,y,3.6,3.6,'#abd0d8');path(g,[[x,y],[x+1,y-1],[x+4.6,y-1],[x+3.6,y]],amber)}else oval(g,x,y,1.65,1.65,i%6?aqua:ice)
 }return}
 if(m===1&&t>.38){const u=ease((t-.38)/.62);field(g,parts[0],.55+.25*u,k,res);g.save();g.beginPath();g.arc(160,90,2+198*u,0,T);g.clip();g.drawImage(other,0,0,W,H);g.restore();oval(g,160,90,2+198*u,2+198*u,aqua,1.6);return}
 stage(g,t);
 for(let i=0;i<parts.length;i++){
  const part=parts[i],[start,end]=segments[i],u=sat((t-start)/(end-start));if(t<start||t>end)continue;
  const onset=ease(u/.12),fade=i===parts.length-1?1:ease((1-u)/.24);
  g.save();g.globalAlpha=onset*fade;
  if(part.transparent){overlay(g,part.family,part.mode,u)}
  else if(isField(part.family,part.mode)){field(g,part,u,k,res,g.canvas)}
  else {const tmp=surface(),ctx=tmp.getContext('2d');raw(ctx,part,u,k,false,res);g.drawImage(tmp,0,0)}
  g.restore();
 }
}
const effectLayer=surface(640,360),effectContext=effectLayer.getContext('2d');
function renderVFX(canvas,d,t,options={}){
 const g=canvas.getContext('2d'),strength=options.strength??1,k=options.scale??1,alpha=!!options.transparent&&d.transparent;
 const res=canvas.width<400?176:320;t=sat(t);g.setTransform(canvas.width/W,0,0,canvas.height/H,0,0);g.clearRect(0,0,W,H);
 if(!alpha)baseFX(g,d,t);
 const q=effectContext;q.setTransform(2,0,0,2,0,0);q.clearRect(0,0,W,H);q.save();
 if(d.parts)linked(q,d,t,k,res);else raw(q,d,t,k,alpha,res,options);q.restore();
 g.globalAlpha=strength;g.drawImage(effectLayer,0,0,W,H);g.globalAlpha=1;
}
window.MofuVFX={effects,render:renderVFX};
