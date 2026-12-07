function lightingFrame(row,time=0){
 const phase=time*2*Math.PI/(row.duration||4), wave=Math.sin(phase), lights=structuredClone(row.lights);
 lights.forEach((l,i)=>{let p=l.position,a=l.target;
 switch(row.flags.anim){
 case 'fire':l.power*=.85+.1*Math.sin(phase*7+i)+.08*Math.cos(phase*11);break;
 case 'orbit':{let x=p[0],z=p[2];p[0]=x*Math.cos(phase)+z*wave;p[2]=z*Math.cos(phase)-x*wave;break}
 case 'pass':p[0]+=2*wave;break;case 'sweep':a[0]+=1.4*wave;break;
 case 'rise':p[1]+=.8*wave;break;case 'cross':l.power*=.6+.4*wave*(i%2?-1:1);break;
 case 'flash':l.power*=.18+1.6*Math.pow(Math.max(0,wave),10);break;
 case 'ignite':l.power*=.05+1.4*(1-Math.cos(phase))*.5;break;
 case 'pulse':l.power*=.75+.5*wave;break;
 }});return lights
}
function buildRenderer(canvas){
 const gl=canvas.getContext('webgl2',{preserveDrawingBuffer:true,antialias:false});if(!gl)throw Error('WebGL 2 を利用できません');
 function compile(type,source){const s=gl.createShader(type);gl.shaderSource(s,source);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));return s}
 const prog=gl.createProgram();gl.attachShader(prog,compile(gl.VERTEX_SHADER,vertexSource));gl.attachShader(prog,compile(gl.FRAGMENT_SHADER,fragmentSource));gl.linkProgram(prog);if(!gl.getProgramParameter(prog,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(prog));gl.useProgram(prog);
 const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const v=gl.getAttribLocation(prog,'vertex');gl.enableVertexAttribArray(v);gl.vertexAttribPointer(v,2,gl.FLOAT,false,0,0);
 const loc={},textures=new Map(),u=k=>loc[k]??=gl.getUniformLocation(prog,k);
 async function prepare(scene){if(!textures.has(scene))textures.set(scene,(async()=>{const img=new Image();img.src=subjectImages[scene];await img.decode();const tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);for(const key of [gl.TEXTURE_MAG_FILTER,gl.TEXTURE_MIN_FILTER])gl.texParameteri(gl.TEXTURE_2D,key,gl.NEAREST);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,img);return tex})());return textures.get(scene)}
 return {canvas,gl,async paint(row,time=0,mode=0,reference='tech'){
 const texture=await prepare(row.scene),f=reference==='tech'?row.flags:{},ls=lightingFrame(reference==='tech'?row:{...lightingCatalog[0],scene:row.scene},time);
 gl.viewport(0,0,canvas.width,canvas.height);gl.bindTexture(gl.TEXTURE_2D,texture);
 const color=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)/255);
 for(const [k,values] of Object.entries({lamps:ls.map(l=>[...l.position,l.power]),colors:ls.map(l=>[...color(l.color),shapes.indexOf(l.shape)]),aims:ls.map(l=>[...l.target,0]),dims:ls.map(l=>[l.size,l.cone,+(l.role==='背景灯'),0])}))gl.uniform4fv(u(k+'[0]'),new Float32Array(values.flat()));
 for(const [k,value] of Object.entries({atlas:0,count:ls.length,pattern:patterns.indexOf(f.pattern||''),style:styles.indexOf(f.style||''),backdrop:backdrops.indexOf(f.bg||''),mode,partic:+!!f.particles,lowMist:+!!f.mist}))gl.uniform1i(u(k),value);
 for(const [k,value] of Object.entries({ambient:f.ambient??.11,exposure:row.exposure??1,fog:f.fog||0,t:time,travel:f.anim==='drift'?time*.18:0,halo:f.halo||0,visible:f.visible||0,wet:f.wet||0,unlit:+(reference==='none')}))gl.uniform1f(u(k),value);
 gl.drawArrays(gl.TRIANGLES,0,3);return canvas
 }}
}
