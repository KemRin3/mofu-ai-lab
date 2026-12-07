const rad=Math.PI/180, add=(a,b)=>a.map((v,i)=>v+b[i]), sub=(a,b)=>a.map((v,i)=>v-b[i]), mul=(a,s)=>a.map(v=>v*s), norm=a=>mul(a,1/(Math.hypot(...a)||1)), cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]], mid=(a,b)=>mul(add(a,b),.5);
function rot(p,pitch=0,yaw=0,roll=0){
 let [x,y,z]=p;const [a,b,c]=[pitch,yaw,roll].map(n=>n*rad);
 [y,z]=[y*Math.cos(a)-z*Math.sin(a),y*Math.sin(a)+z*Math.cos(a)];
 [x,y]=[x*Math.cos(c)-y*Math.sin(c),x*Math.sin(c)+y*Math.cos(c)];
 return [x*Math.cos(b)+z*Math.sin(b),y,-x*Math.sin(b)+z*Math.cos(b)];
}
const spec={pelvis:['腰の向き',-60,60],tilt:['骨盤の傾き',-22,22],twist:['胸郭のひねり',-65,65],lean:['体幹の前傾',-30,70],side:['体幹の側屈',-40,40],head:['顔の向き',-75,75]};
for(const [k,label,min,max] of [['hip','股関節の屈伸',-55,110],['spread','脚の開き',-22,70],['knee','膝の曲げ',0,140],['ankle','足首の背屈',-45,55],['arm','腕の前後',-75,170],['lift','腕の開き',-20,150],['elbow','肘の曲げ',0,145]]){
 for(const key of ['L','R'])spec[key+k]=[(key==='L'?'左':'右')+label,min,max];
}
const neutral=Object.fromEntries(Object.keys(spec).map(k=>[k,0]));
function skeleton(p){
 const points={},parts=[],feet=[],samples=[];
 const pelvis=v=>rot(v,0,p.pelvis,p.tilt),thorax=v=>pelvis(rot(v,p.lean,p.twist,p.side));
 const body=(a,b,w,d,color,weight,axis=[1,0,0])=>{parts.push({a,b,w,d,color,axis});if(weight)samples.push([mid(a,b),weight])};
 const base=[0,0,0],waist=pelvis([0,.14,0]),neck=add(waist,thorax([0,.40,0])),head=add(neck,thorax([0,.14,0]));
 const core='#c1d4ca',limb='#9fb8b1',dark='#506d71',accent='#e4a775';
 body(pelvis([0,-.09,0]),waist,.165,.12,dark,.14,pelvis([1,0,0]));
 body(waist,neck,.205,.125,core,.36,thorax([1,0,0]));body(neck,add(head,thorax([0,.12,0])),.098,.097,core,.08,thorax([1,0,0]));
 const nose=add(head,thorax(rot([0,0,.095],0,p.head)));body(nose,add(nose,thorax(rot([0,-.018,.032],0,p.head))),.024,.023,accent,0);
 for(const [k,s] of [['L',1],['R',-1]]){
 const leg=(v,bend=0)=>pelvis(rot(rot(v,bend),-p[k+'hip'],0,s*p[k+'spread']));
 const hip=pelvis([s*.107,0,0]),knee=add(hip,leg([0,-.43,0])),ankle=add(knee,leg([0,-.425,0],p[k+'knee']));
 const foot=v=>add(ankle,leg(rot(v,-p[k+'ankle']),p[k+'knee']));
 const heel=foot([0,-.054,-.045]),toe=foot([0,-.054,.155]); feet.push({k,heel,toe});
 body(hip,knee,.083,.093,limb,.101);body(knee,ankle,.058,.068,core,.046);body(heel,toe,.055,.042,dark,.014);
 const arm=(v,bend=0)=>thorax(rot(rot(v,-bend),-p[k+'arm'],0,s*p[k+'lift']));
 const sh=add(waist,thorax([s*.209,.34,0])),el=add(sh,arm([0,-.28,0])),wr=add(el,arm([0,-.255,0],p[k+'elbow'])),tip=add(wr,arm([0,-.13,0],p[k+'elbow']));
 body(sh,el,.059,.059,limb,.027);body(el,wr,.044,.044,core,.016);body(wr,tip,.044,.032,accent,.006);
 Object.assign(points,{[k+'肩']:sh,[k+'肘']:el,[k+'手首']:wr,[k+'股']:hip,[k+'膝']:knee,[k+'足首']:ankle});
 }
 const ground=Math.min(...feet.flatMap(f=>[f.heel[1],f.toe[1]]))-.042;
 const world=v=>[v[0],v[1]-ground,v[2]],total=samples.reduce((n,e)=>n+e[1],0),center=world(samples.reduce((v,[pt,w])=>add(v,mul(pt,w/total)),base));
 return {parts:parts.map(q=>({...q,a:world(q.a),b:world(q.b)})),feet:feet.map(f=>({...f,heel:world(f.heel),toe:world(f.toe)})),points:Object.fromEntries(Object.entries(points).map(([k,v])=>[k,world(v)])),center};
}