/* World units: metres. Y is up; the courtyard lane runs along Z. */
const V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z);
const mix=(a,b,t)=>a+(b-a)*t, clamp=x=>Math.max(0,Math.min(1,x)), tau=Math.PI*2;
const jointNames='Hips Spine1 Neck1 Head LeftArm LeftForeArm LeftHand RightArm RightForeArm RightHand LeftUpLeg LeftLeg LeftFoot LeftToeBase RightUpLeg RightLeg RightFoot RightToeBase'.split(' ');
const bonePairs=[[0,1],[1,2],[2,3],[4,5],[5,6],[7,8],[8,9],[10,11],[11,12],[12,13],[14,15],[15,16],[16,17]];
const captures=new Map(), pending=new Map();
function loadClip(id,encoded){
 const bytes=Uint8Array.from(atob(encoded),c=>c.charCodeAt(0));
 captures.set(id,new Int16Array(bytes.buffer));
}
function prepare(d){
 if(!d.frames||captures.has(d.id))return Promise.resolve();
 if(!pending.has(d.id))pending.set(d.id,new Promise((resolve,reject)=>{
  const s=document.createElement('script');s.src='clips/'+d.id+'.js';
  s.onload=()=>captures.has(d.id)?resolve():reject(Error('関節データがありません'));
  s.onerror=()=>{pending.delete(d.id);reject(Error('見本を読み込めませんでした'))};document.head.append(s);
 }));return pending.get(d.id);
}
function recorded(d,t){
 const raw=captures.get(d.id);if(!raw)return null;
 const frame=clamp(t)*(d.frames-1),a=Math.floor(frame)*54,b=Math.min(d.frames-1,Math.ceil(frame))*54;
 const value=i=>mix(raw[a+i],raw[b+i],frame%1)/1000;
 return jointNames.map((_,j)=>V(value(j*3),value(j*3+1),value(j*3+2)));
}
function pose(d,t){
 if(d.frames)return recorded(d,t);
 const m=d.mode||'stand',[travel,height,depth,reach]=d.params||[0,0,0,0];
 const phase=t*tau,beat=Math.sin(phase),pulse=Math.sin(Math.PI*t),arc=x=>4*clamp(x)*(1-clamp(x));
 let x=0,y=0,z=0,pitch=0,yaw=0,roll=0,bend=.05,arms=.12,stride=0,lift=0,lean=0;
 if(['jump','rebound','float','ribbon'].includes(m)){
  const u=clamp((t-.22)/.5);lift=arc(u);if(m==='float')lift=Math.pow(lift,.38);
  const prep=arc(t/.22),land=arc((t-.72)/.28);
  bend=.05+depth*(prep+land)+.16*lift;y=height*lift;x=travel*.45*u;arms=.1+reach*lift+.2*prep;
  if(m==='rebound')y+=height*.35*arc((t-.8)/.2);
 }else if(['drop','right'].includes(m)){
  const u=clamp(t/.65);y=height*(1-u*u);bend=.08+depth*arc((t-.65)/.35);arms=.22+reach*(1-u);roll=m==='right'?.95*(1-u):0;
 }else if(['skate','coast','drift','hair'].includes(m)){
  x=travel*(m==='hair'?Math.min(1,t*2.3):t)-travel/2;bend=depth+.08*Math.abs(beat);
  lean=m==='skate'?beat*.25:m==='drift'?-.4*pulse:0;stride=m==='skate'?.42*beat:0;
  yaw=m==='drift'?1.3*pulse:Math.PI/2;pitch=.22;arms=m==='coast'?.14:.45;
 }else if(['glide','spiral','dive','hover','tumble'].includes(m)){
  y=height+.13*beat;arms=.86;pitch=m==='hover'?.05:1.05;bend=.19;stride=.09*beat;
  if(m==='spiral'){x=travel*Math.cos(phase);z=travel*Math.sin(phase);y+=t;roll=.32;yaw=-phase}
  if(m==='dive'){x=travel*(2*t-1);y=height*(1-.85*pulse);pitch=.8+.7*Math.cos(t*Math.PI)}
  if(m==='glide'){x=travel*(2*t-1);yaw=Math.PI/2}
  if(m==='tumble'){pitch=phase;arms=.35+.25*pulse;y+=.45}
 }else if(m==='walk'){stride=.48*Math.sin(phase*3);bend=.07+.05*Math.abs(stride);arms=.17}
 else if(m==='cloth'){yaw=tau*t;arms=.55;bend=.1+.06*pulse}
 else if(m==='wind'){yaw=-.85*Math.sin(phase);lean=.27*beat;arms=.65*pulse}
 else if(m==='settle'){arms=.22+.72*Math.sin(phase*1.5)*Math.exp(-2*t);yaw=arms*.62}
 else if(m==='sing'){arms=.18+reach*pulse;pitch=-.13*pulse}
 else if(m==='mic'){lean=.16*pulse;pitch=.19*pulse}
 else if(m==='react'){pitch=-.68*arc((t-.15)/.58);bend=.1+.24*arc((t-.48)/.45);arms=.12+.65*pulse}
 const hip=.91-bend,torso=V(lean,hip+.44,.12*pitch);
 const joints=[V(0,hip,0),torso,V(lean,hip+.62,.04),V(lean,hip+.77,.05)];
 for(const side of [1,-1]){
  const sh=V(lean+side*.19,hip+.48,0);let el=V(sh.x+side*(.075+arms*.28),sh.y-.26+arms*.25,.06-side*stride*.48);
  let wr=V(el.x+side*arms*.28,el.y-.24+arms*.37,.12-side*stride*.8);
  if(m==='wave'){el.y=sh.y+.18*Math.sin(phase+side);wr.y=sh.y+.23*Math.sin(phase+side*2);el.x=side*.48;wr.x=side*.78}
  if(m==='sing'&&side<0||m==='mic'&&side>0){el=V(side*.28,hip+.21,.16);wr=V(side*.06,hip+.64,.16)}
  joints.push(sh,el,wr);
 }
 for(const side of [1,-1]){
  const top=V(side*.12,hip,0),foot=V(side*(.13+bend*.42),.075+Math.max(0,-side*stride)*.26,side*stride);
  const mid=top.clone().lerp(foot,.5);mid.z+=Math.sqrt(Math.max(.003,.445**2-top.distanceTo(foot)**2/4));joints.push(top,mid,foot,foot.clone().add(V(0,-.025,.15)));
 }
 const rot=new THREE.Euler(pitch,yaw,roll+lean,'YXZ');const pivot=V(0,hip,0);
 return joints.map(v=>v.sub(pivot).applyEuler(rot).add(pivot).add(V(x,y,z)));
}
function cameraState(d,t){
 const f=d.flags,has=k=>f.includes(k),raw=t;let u=t;
 if(has('whip'))u=clamp((u-.36)/.16);
 if(has('snap'))u=Math.min(1,clamp((u-.22)/.46));
 if(has('accel'))u=u**3;if(has('brake'))u=1-(1-u)**3;
 if(has('burst'))u=.08*u+.92*(.5+.5*Math.tanh((u-.5)*7)/Math.tanh(3.5));
 const v=clamp(u)*(d.path.length-1),i=Math.floor(v);let h=v-i;
 if(has('smooth'))h=h*h*(3-2*h);
 const a=d.path[i],b=d.path[Math.min(i+1,d.path.length-1)],defaults=[0,1.6,5,0,1,0,0,47];
 const p=defaults.map((n,j)=>mix(a[j]??n,b[j]??n,h));
 const s=V(),cam=V(...p.slice(0,3)),aim=V(...p.slice(3,6));
 const moving=['follow','forward','watch','panFollow','cross','lag','curveFollow'].some(has);
 if(moving){if(has('cross')||has('panFollow'))s.x=mix(-3,3,t);else s.z=mix(-3,3,t)}
 if(has('orbit'))cam.set(p[2]*Math.sin(p[0]*Math.PI/180),p[1],p[2]*Math.cos(p[0]*Math.PI/180));
 if(has('curveFollow')||has('lag')){
  const a=t*Math.PI;s.set(2.3*Math.sin(a),0,-2.3*Math.cos(a));const theta=has('lag')?Math.max(0,a-.48):a;
  cam.applyAxisAngle(V(0,1,0),Math.PI/2-theta);cam.add(s);aim.add(s);if(has('lag'))aim.z-=.5;
 }else if(has('follow')){cam.add(s);aim.add(s)}else if(has('watch')||has('panFollow'))aim.add(s);
 if(has('offset'))aim.x+=1.5;
 if(has('bob')||has('hand')){cam.y+=.063*Math.sin(raw*32);cam.x+=.05*Math.sin(raw*19);if(has('hand')){aim.x+=.13*Math.sin(raw*22);aim.y+=.09*Math.sin(raw*13)}}
 let fov=p[7];if(has('dzoom'))fov=2*Math.atan(Math.tan(.36)*V(...d.path[0].slice(0,3)).distanceTo(aim)/cam.distanceTo(aim))*180/Math.PI;
 if(has('freeze'))s.y=.5;
 return {cam,aim,s,roll:p[6],fov,moving,focus:has('focusNear')?mix(2.1,5,t):has('focusFar')?mix(5,13,t):0};
}
function cameraAt(pos,aim,fov,aspect,roll=0){const c=new THREE.PerspectiveCamera(fov,aspect,.04,150);c.position.copy(pos);c.lookAt(aim);c.rotateZ(roll*Math.PI/180);c.updateMatrixWorld();return c}
