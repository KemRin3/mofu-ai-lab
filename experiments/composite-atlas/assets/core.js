const recipes=[],slotNames={bg:'背景',world:'別世界・第2背景',person:'人物',fore:'前景',fx:'エフェクト',type:'文字画像',texture:'テクスチャ',mask:'マスク',depth:'深度'};
function register(r){r.id='CP'+String(recipes.length+1).padStart(3,'0');recipes.push(r);return r}
function inputsOf(r){return [...new Set(r.layers.flatMap(l=>[l.src,...(l.inputs||[])]))]}
function compSettings(r){return {amount:.68,depthInvert:false,speed:1,ratio:'16:10',layers:r.layers.map(l=>({on:true,mode:l.mode||'source-over',opacity:l.opacity??1,x:0,y:0,scale:1,angle:0,blur:0})),maskX:0,maskY:0,maskSoft:0}}
function measure(ratio){return ratio==='1:1'?[480,480]:ratio==='9:16'?[360,640]:ratio==='16:9'?[640,360]:[480,300]}
function fitPlate(image,key){const c=plateCanvas(),g=c.getContext('2d'),full=['bg','world','depth','texture'].includes(key),scale=(full?Math.max:Math.min)(480/image.width,300/image.height);g.drawImage(image,(480-image.width*scale)/2,(300-image.height*scale)/2,image.width*scale,image.height*scale);return c}
async function readImage(url){const i=new Image();i.src=url;await i.decode();return i}
async function getDefaults(){const pl=createPlates();await Promise.all(Object.entries(importedPlates).map(async([key,url])=>pl[key]=fitPlate(await readImage(url),key)));return pl}
function maskPlate(pl,o){if(!o.maskX&&!o.maskY&&!o.maskSoft)return pl.mask;const c=plateCanvas(),g=c.getContext('2d');g.filter='blur('+o.maskSoft+'px)';g.drawImage(pl.mask,o.maskX,o.maskY);return c}
function stageLayer(r,i,o,pl,t){
 const def=r.layers[i],v=o.layers[i],c=plateCanvas(),g=c.getContext('2d');
 const p={a:o.amount,t,depthInvert:o.depthInvert,tmp:plateCanvas,img:k=>k==='mask'?maskPlate(pl,o):pl[k]};
 g.save();g.translate(240+v.x,150+v.y);g.rotate(v.angle*Math.PI/180);g.scale(v.scale,v.scale);g.translate(-240,-150);if(v.blur)g.filter='blur('+v.blur+'px)';
 if(def.draw)def.draw(g,p);else g.drawImage(p.img(def.src),0,0);g.restore();return c
}
function composite(canvas,r,o,pl,t=0,opts={}){
 const g=canvas.getContext('2d'),[w,h]=measure(o.ratio),scale=Math.max(w/480,h/300);
 g.save();try{g.setTransform(canvas.width/w,0,0,canvas.height/h,0,0);g.clearRect(0,0,w,h);g.translate((w-480*scale)/2,(h-300*scale)/2);g.scale(scale,scale);
 r.layers.forEach((l,i)=>{const v=o.layers[i];if(!v.on||(opts.only!=null&&opts.only!==i)||(opts.alpha&&i===0))return;g.globalCompositeOperation=opts.only==null?v.mode:'source-over';g.globalAlpha=v.opacity;g.drawImage(stageLayer(r,i,o,pl,t),0,0)})}finally{g.restore()}return canvas
}
const unprocessed={name:'単純重ね',layers:[{src:'bg',name:'背景'},{src:'person',name:'人物'}]};
