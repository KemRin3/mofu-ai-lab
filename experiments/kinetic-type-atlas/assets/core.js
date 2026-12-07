const techniques=[];
function register(spec){spec.id='KT'+String(techniques.length+1).padStart(3,'0');techniques.push(spec);return spec}
const graphemeSegmenter=new Intl.Segmenter('ja',{granularity:'grapheme'});
function glyphs(text){return Array.from(graphemeSegmenter.segment(text),v=>v.segment)}
function settings(r){return {text:r.text||'残響',font:'"Yu Gothic", Meiryo, sans-serif',color:'#ffdd99',amount:.68,bpm:120,speed:1,duration:4,transparent:false}}
function period(r,o){return r.music?16*60/o.bpm:o.duration}
function paint(canvas,r,seconds,o){const g=canvas.getContext('2d'),d=period(r,o),sec=(seconds%d+d)%d;
 g.save();try{g.setTransform(canvas.width/640,0,0,canvas.height/360,0,0);g.clearRect(0,0,640,360);if(!o.transparent){const bg=g.createLinearGradient(0,0,640,360);bg.addColorStop(0,'#151a2c');bg.addColorStop(1,'#26213a');g.fillStyle=bg;g.fillRect(0,0,640,360)}g.fillStyle=o.color;g.textBaseline='middle';g.textAlign='center';r.draw(g,{...o,sec,t:sec/d,beat:sec*o.bpm/60})}finally{g.restore()}}
function defaultScore(i){return i%2?null:{freq:i%8===0?105:270,level:i%8===0?.7:.36,len:.10}}
