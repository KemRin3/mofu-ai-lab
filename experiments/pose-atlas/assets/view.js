const views=[['正面',0],['側面',90],['斜め',35]];
function paint(canvas,rig,angle,guides=true){
 const ctx=canvas.getContext('2d'),w=canvas.width,h=canvas.height,s=Math.min(w/1.65,h/2.36),a=angle*rad;
 function proj([x,y,z]){const d=x*Math.sin(a)+z*Math.cos(a);return [w*.5+s*(x*Math.cos(a)-z*Math.sin(a)),h*.91-s*(y*.994-d*.11),d*.994+y*.11]}
 const path=pts=>{ctx.beginPath();pts.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));};
 ctx.fillStyle='#16232b';ctx.fillRect(0,0,w,h);
 ctx.strokeStyle='#31434a';ctx.lineWidth=1;
 for(let i=-4;i<=4;i++){let v=i*.25;for(const line of [[[v,0,-1],[v,0,1]],[[-1,0,v],[1,0,v]]]){path(line.map(proj));ctx.stroke()}}
 for(const f of rig.feet){for(const pt of [f.heel,f.toe]){if(pt[1]>.062)continue;const q=proj([pt[0],0,pt[2]]);ctx.fillStyle='#80c2ae';ctx.beginPath();ctx.ellipse(q[0],q[1],s*.065,s*.018,0,0,2*Math.PI);ctx.fill()}}
 const faces=[];
 for(const {a:p,b,w:width,d,color,axis} of rig.parts){
 const dir=norm(sub(b,p)),u=norm(cross(dir,Math.abs(dir.reduce((v,n,i)=>v+n*axis[i],0))>.93?[0,0,1]:axis)),v=norm(cross(u,dir)),rings=[];
 const rgb=color.slice(1).match(/../g).map(x=>parseInt(x,16));
 for(const [t,r] of [[0,.26],[.14,.85],[.38,1],[.76,.79],[1,.27]]){
 const ring=[];for(let j=0;j<12;j++){const ph=j*Math.PI/6;ring.push(add(add(p,mul(sub(b,p),t)),add(mul(v,width*r*Math.cos(ph)),mul(u,d*r*Math.sin(ph)))))}rings.push(ring)}
 for(let i=1;i<rings.length;i++)for(let j=0;j<12;j++){const k=(j+1)%12,quad=[rings[i-1][j],rings[i-1][k],rings[i][k],rings[i][j]],pr=quad.map(proj),normal=norm(sub(mid(quad[0],quad[2]),mid(mid(rings[i-1][j],rings[i-1][(j+6)%12]),mid(rings[i][j],rings[i][(j+6)%12])))),light=.71+.28*(-normal[0]*.5+normal[1]*.3+normal[2]*.75);
 faces.push([pr.reduce((n,p)=>n+p[2],0)/4,pr,'rgb('+rgb.map(x=>Math.round(x*light)).join(',')+')'])}
 }
 for(const [,quad,color] of faces.sort((a,b)=>a[0]-b[0])){path(quad);ctx.closePath();ctx.fillStyle=ctx.strokeStyle=color;ctx.lineWidth=.6;ctx.fill();ctx.stroke()}
 if(guides){const c=rig.center,from=proj(c),to=proj([c[0],0,c[2]]);ctx.strokeStyle='#ffbf72';ctx.lineWidth=1.5;ctx.setLineDash([4,3]);path([from,to]);ctx.stroke();ctx.setLineDash([]);ctx.fillStyle='#ffd396';ctx.beginPath();ctx.arc(from[0],from[1],Math.max(2,s*.025),0,Math.PI*2);ctx.fill();path([[to[0]-5,to[1]],[to[0]+5,to[1]]]);ctx.stroke()}
}