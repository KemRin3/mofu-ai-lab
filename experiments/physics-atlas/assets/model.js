// SI units. A non-rotating, horizontally constrained slider with a compliant vertical contact.
function simulate(material, launch) {
  const {mass, restitution, friction, softness}=material;
  const dt=1/480, duration=4, g=9.81, size=.55;
  let x=0,y=launch.height,vx=launch.speed,vy=0,phase='air',compression=0;
  let timeInContact=0,contactHalf=0,impact=0,first=null,peak=0,distance=0,firstX=0,rebounds=0;
  const frames=[];
  for(let i=0;i<=duration/dt;i++){
    const t=i*dt;
    frames.push({t,x,y,compression,vx,vy,phase});
    if(first!==null){distance=x-firstX;peak=Math.max(peak,y)}
    if(i===duration/dt)break;
    const drag=Math.exp(-launch.drag*dt/mass);
    vx*=drag;
    const oldVx=vx;
    if(phase==='air'){
      vy=vy*drag-(launch.drag ? g*mass/launch.drag*(1-drag) : g*dt);
      y+=vy*dt;
      if(y<=0){
        y=0;impact=-vy;
        if(first===null){first=t+dt;firstX=x+vx*dt}
        contactHalf=Math.max(dt*2,Math.min(.43*size/Math.max(.01,impact),softness*.025*Math.sqrt(mass))*Math.PI/2);
        timeInContact=0;phase='contact';
      }
    }else if(phase==='contact'){
      const before=timeInContact; timeInContact=Math.min(2*contactHalf,before+dt);
      const u=timeInContact/contactHalf,depth=impact*contactHalf*2/Math.PI;
      // Smooth compression, then cubic recovery; outgoing speed is restitution * impact.
      if(u<=1){
        compression=depth*Math.sin(u*Math.PI/2);
        vy=-impact*Math.cos(u*Math.PI/2);
      }else{
        const v=u-1, slope=restitution*impact*contactHalf;
        compression=depth*(1-3*v*v+2*v*v*v)+slope*v*v*(1-v);
        vy=(depth*(6*v-6*v*v)-slope*(2*v-3*v*v))/contactHalf;
      }
      // Spread the total normal impulse over contact; kinetic friction opposes sliding.
      vx=Math.max(0,vx-friction*(impact*(1+restitution)*(timeInContact-before)/(2*contactHalf)+g*dt));
      if(u>=2){
        compression=0;vy=restitution*impact;
        if(vy<.25){phase='floor';vy=0}else{phase='air';rebounds++}
      }
    }else{vx=Math.max(0,vx-friction*g*dt);vy=0}
    x+=(oldVx+vx)*dt/2;
  }
  return {frames,first,peak,distance,rebounds,dt,size};
}
function frameAt(run,t){return run.frames[Math.min(run.frames.length-1,Math.max(0,Math.round(t/run.dt)))]}
function drawScene(canvas,run,t,worldWidth,color){
 const ctx=canvas.getContext('2d'),w=canvas.width,h=canvas.height,pad=w*.06,floor=h*.79;
 const scale=Math.min((w-2*pad)/worldWidth,(floor-h*.12)/4.05);
 const px=x=>pad+x*scale, py=y=>floor-y*scale, f=frameAt(run,t);
 ctx.fillStyle='#111d2b';ctx.fillRect(0,0,w,h);
 ctx.strokeStyle='#2b3c4c';ctx.fillStyle='#b2c2ca';ctx.font='12px sans-serif';
 for(let x=0;x<worldWidth;x++){const a=px(x);ctx.beginPath();ctx.moveTo(a,h*.08);ctx.lineTo(a,floor);ctx.stroke();if(x%2===0)ctx.fillText(x+' m',a-4,floor+21)}
 for(let y=1;y<=4;y++){ctx.beginPath();ctx.moveTo(pad,py(y));ctx.lineTo(w-pad,py(y));ctx.stroke()}
 ctx.strokeStyle='#c4c5ae';ctx.beginPath();ctx.moveTo(0,floor);ctx.lineTo(w,floor);ctx.stroke();
 ctx.strokeStyle=color;ctx.globalAlpha=.48;ctx.beginPath();
 for(let i=0;i<=Math.round(t/run.dt)&&i<run.frames.length;i+=5){const q=run.frames[i];ctx.lineTo(px(q.x),py(q.y+(run.size-q.compression)*.5))}
 ctx.stroke();ctx.globalAlpha=1;
 const height=(run.size-f.compression)*scale,width=run.size*scale*Math.sqrt(run.size/(run.size-f.compression));
 ctx.fillStyle=color;ctx.fillRect(px(f.x)-width/2,py(f.y)-height,width,height);
 ctx.fillStyle='#253444';ctx.fillRect(px(f.x)-width*.30,py(f.y)-height*.72,width*.60,Math.max(1,height*.12));
}