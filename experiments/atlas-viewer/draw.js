const ink={sky:'#283a50',floor:'#1c3041',grid:'#395164',pale:'#e8e9d9',skin:'#ffba77',left:'#7fdfd3',right:'#d5afef',camera:'#61d7ff',target:'#ffc86c'};
function painter(canvas,camera,focus){
 const g=canvas.getContext('2d'),w=canvas.width,h=canvas.height,queue=[];
 const sky=g.createLinearGradient(0,0,0,h);sky.addColorStop(0,'#182439');sky.addColorStop(.6,'#486177');sky.addColorStop(1,'#213442');g.fillStyle=sky;g.fillRect(0,0,w,h);
 const screen=v=>{const q=v.clone().applyMatrix4(camera.matrixWorldInverse),z=-q.z;
  if(z<.055)return null;q.applyMatrix4(camera.projectionMatrix);return [(q.x+1)*w/2,(1-q.y)*h/2,z]};
 const unit=h/(2*Math.tan(camera.fov*Math.PI/360));
 function push(depth,draw){queue.push([depth,draw])}
 function line(a,b,color,r=.025){let p=screen(a),q=screen(b);if(!p&&!q)return;
  if(!p||!q){const za=-a.clone().applyMatrix4(camera.matrixWorldInverse).z,zb=-b.clone().applyMatrix4(camera.matrixWorldInverse).z;
   const cut=screen(a.clone().lerp(b,(.065-za)/(zb-za)));if(!cut)return;if(!p)p=cut;else q=cut;}const z=(p[2]+q[2])/2;
  push(z,()=>{g.beginPath();g.strokeStyle=color;g.lineWidth=Math.max(.7,unit*r/z);g.lineCap='round';g.moveTo(p[0],p[1]);g.lineTo(q[0],q[1]);g.stroke()})}
 function ball(v,r,color){const p=screen(v);if(!p)return;push(p[2]-.015,()=>{g.fillStyle=color;g.beginPath();g.arc(p[0],p[1],Math.min(w,unit*r/p[2]),0,tau);g.fill()})}
 function face(vs,color){const ps=vs.map(screen);if(ps.some(p=>!p))return;push(ps.reduce((s,p)=>s+p[2],0)/ps.length,()=>{g.fillStyle=color;g.beginPath();ps.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fill()})}
 function box(x,y,z,dx,dy,dz,cols){const vs=[];for(const b of [0,1])for(const a of [-1,1])for(const c of [-1,1])vs.push(V(x+a*dx/2,y+b*dy,z+c*dz/2));
  [[0,1,3,2],[4,6,7,5],[0,4,5,1],[2,3,7,6],[0,2,6,4],[1,5,7,3]].forEach((ids,i)=>face(ids.map(j=>vs[j]),cols[i%cols.length]))}
 function finish(){queue.sort((a,b)=>b[0]-a[0]);for(const [z,fn] of queue){if(focus)g.filter='blur('+Math.min(5,Math.abs(1/z-1/focus)*w*.065)+'px)';fn()}g.filter='none'}
 return {ball,line,face,box,finish};
}
function ground(p,full){
 for(let i=-12;i<=12;i++){p.line(V(i,0,-12),V(i,0,12),i%4?'#3c5366':'#618091',.014);p.line(V(-12,0,i),V(12,0,i),i%4?'#3c5366':'#618091',.014)}
 if(!full)return;
 const blue=['#344d64','#688698','#415e77','#547089'],warm=['#76584c','#ccac85','#846653','#b48c65'];
 for(const x of [-3,3]){for(const z of [-6,-2,3]){p.box(x,0,z,.38,3.2,.42,z===3?warm:blue);p.box(x,.7,z,.43,.11,.49,['#dba86b'])}}
 p.box(0,3.2,3,6.4,.28,.45,warm);p.box(0,3.2,-6,6.4,.28,.45,blue);
 for(let i=-3;i<=3;i++)p.box(i*2.4,0,-10,1.9,2.8+Math.abs(i%3)*1.1,1.4,blue);
 p.ball(V(-.9,1.2,2.8),.22,'#ffb264');p.box(-.9,0,2.8,.1,1.18,.1,warm);
 for(let z=-6;z<7;z+=2)p.line(V(-.4,.02,z),V(.4,.02,z),'#c4b183',.04);
}
function figure(p,j){if(!j)return;
 p.face([j[4],j[7],j[14],j[10]],'#87b1bb');
 bonePairs.forEach(([a,b],i)=>{const color=i<3?ink.pale:(a>=4&&a<=6||a>=10&&a<=13)?ink.left:ink.right;p.line(j[a],j[b],color,i<3?.13:i===3||i===5?.092:.085);p.ball(j[b],.045,color)});
 p.ball(j[3],.115,ink.skin);p.ball(j[0],.065,'#ffb869');
}
function accessory(p,d,j,t){
 if(!['hair','cloth','ribbon'].includes(d.mode))return;
 const a=d.mode==='hair'?j[3]:d.mode==='cloth'?j[0]:j[4];let last=a;
 for(let i=1;i<=5;i++){let lag=t-i*.026,angle=d.mode==='hair'?Math.sin(Math.max(0,lag-.43)*23)*Math.exp(-Math.max(0,lag-.43)*5):Math.sin(lag*tau*(d.mode==='cloth'?1:2));
 const next=a.clone().add(V(angle*i*.065,-i*.07,i*.035));p.line(last,next,'#ed9c86',d.mode==='cloth'?.085:.035);last=next}
}
function draw(canvas,d,t,view='斜め',external=false){
 const aspect=canvas.width/canvas.height;
 if(d.path){
  const s=cameraState(d,t);const c=external?cameraAt(V(10,9,13),V(0,1,0),58,aspect):cameraAt(s.cam,s.aim,s.fov,aspect,s.roll);
  const p=painter(canvas,c,external?0:s.focus);ground(p,true);
  if(!d.flags.includes('empty')){const j=pose({mode:s.moving?'walk':'stand'},s.moving?t:.25);if(d.flags.includes('freeze'))j[11].y+=.25;if(d.flags.some(k=>['cross','panFollow'].includes(k)))j.forEach(v=>v.applyAxisAngle(V(0,1,0),Math.PI/2));figure(p,j.map(v=>v.add(s.s)))}
  if(external){let last;
   for(let i=0;i<=44;i++){const n=cameraState(d,i/44);if(last){p.line(last.cam,n.cam,ink.camera,.046);p.line(last.s.clone().add(V(0,.06,0)),n.s.clone().add(V(0,.06,0)),ink.target,.06)}last=n}
   const optical=cameraAt(s.cam,s.aim,s.fov,aspect,s.roll);
   const corners=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([x,y])=>V(x,y,-.65).unproject(optical).sub(s.cam).normalize().multiplyScalar(.85).add(s.cam));
   corners.forEach((corner,i)=>{p.line(s.cam,corner,ink.camera,.03);p.line(corner,corners[(i+1)%4],i===2?'#e9f9ff':ink.camera,.045)});
   p.ball(s.cam,.14,ink.camera);p.line(s.cam,s.aim,'#eb93ce',.043);p.ball(s.aim,.14,'#eb93ce');
   p.ball(s.s.clone().add(V(0,.08,0)),.1,ink.target);
  }p.finish();return;
 }
 const j=pose(d,t);const e=d.extent||[3,2.7,2];const centre=V(0,Math.max(.9,e[1]/2),0);
 const direction=view==='正面'?V(0,.16,1):view==='側面'?V(1,.16,0):V(.63,.26,1);
 const width=view==='正面'?e[0]:view==='側面'?e[2]:e[0]*.84+e[2]*.55;
 const dist=Math.max(2.95,e[1]*1.55,width*1.55/aspect,Math.max(e[0],e[2])*.75+2);
 const c=cameraAt(direction.normalize().multiplyScalar(dist).add(centre),centre,46,aspect);
 const p=painter(canvas,c);ground(p,false);figure(p,j);if(j)accessory(p,d,j,t);p.finish();
}
