function basicSVG(index,seconds,o){
 const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');
 svg.setAttribute('xmlns',ns);svg.setAttribute('viewBox','0 0 640 360');svg.setAttribute('width','640');svg.setAttribute('height','360');
 function node(parent,type,attrs){const e=document.createElementNS(ns,type);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,v);parent.append(e);return e}
 const defs=node(svg,'defs',{}),t=seconds/o.duration,w=Math.sin(Math.PI*t)**2,a=o.amount,chars=glyphs(o.text.replace(/\n/g,' ')).slice(0,32),s=Math.min(100,525/Math.max(1,chars.length));
 if(!o.transparent){const grad=node(defs,'linearGradient',{id:'bg',x2:'100%',y2:'100%'});node(grad,'stop',{offset:0,'stop-color':'#151a2c'});node(grad,'stop',{offset:1,'stop-color':'#26213a'});node(svg,'rect',{width:640,height:360,fill:'url(#bg)'})}
 const group=node(svg,'g',{fill:o.color,'font-family':o.font,'font-weight':'bold','font-size':s,'text-anchor':'middle','dominant-baseline':'central'});
 if(index===1){const clip=node(defs,'clipPath',{id:'line'});node(clip,'rect',{x:0,y:180-s*.57,width:640,height:s*1.14});group.setAttribute('clip-path','url(#line)')}
 if(index===5){const filter=node(defs,'filter',{id:'focus',x:'-100%',y:'-100%',width:'300%',height:'300%'});node(filter,'feGaussianBlur',{stdDeviation:(1-w)*a*15});group.setAttribute('filter','url(#focus)')}
 chars.forEach((ch,i)=>{const dx=320+(i-(chars.length-1)/2)*s*(index===0?1+(1-w)*a:1),dy=180+(index===1?(1-w)*s:index===6?-Math.abs(Math.sin(Math.PI*(2*t+i*.5)))*55*a:0);let x=1,y=1;if(index===2){x+=w*a;y-=w*a*.6}if(index===3)x=y=.7+.3*w+Math.sin(t*18)*Math.exp(-4*t)*a;if(index===4)x=Math.cos(Math.PI*(1-w)*.49);if(index===7)y=1-.85*a*(1-w);node(group,'text',{transform:'translate('+dx+' '+dy+') scale('+x+' '+y+')'}).textContent=ch});
 return new XMLSerializer().serializeToString(svg)
}
