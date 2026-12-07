// Scene changes keep both renderers on the same master clock and share the user's type and palette.
function composeType(stages,transition,g,p){
 const cuts=[0,.30,.65,1],idx=p.t<cuts[1]?0:p.t<cuts[2]?1:2;
 const band=.055,start=cuts[idx],end=cuts[idx+1],mix=idx<2?Math.max(0,(p.t-end+band)/band):0;
 function layer(i,local){g.save();try{const r=stages[i];r.draw(g,{...p,text:r.fixed?r.text:p.text,t:Math.max(0,Math.min(.9999,local)),sec:Math.max(0,local*4),beat:p.beat})}finally{g.restore()}}
 const u=(p.t-start)/(end-start);g.save();
 if(mix&&transition==='zoom'){g.translate(320,180);g.scale(1+mix,1+mix);g.translate(-320,-180)}
 g.globalAlpha=transition==='dissolve'||transition==='zoom'?1-mix:1;layer(idx,u);g.restore();
 if(!mix)return;
 g.save();if(transition==='iris'||transition==='wipe'||transition==='bars'){
 g.beginPath();if(transition==='iris')g.arc(320,180,380*mix,0,Math.PI*2);else if(transition==='bars'){for(let j=0;j<12;j++)g.rect(j*54,0,55*mix,360)}else g.rect(0,0,640*mix,360);g.clip();
 }else g.globalAlpha=mix;
 layer(idx+1,mix*.06);g.restore()
}
