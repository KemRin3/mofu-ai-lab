function scoreWave(r,o){
 const rate=24000,len=Math.ceil(period(r,o)/o.speed*rate),samples=new Float32Array(len),pcm=new ArrayBuffer(44+len*2),v=new DataView(pcm);
 for(let i=0;i<32;i++){const hit=(r.score||defaultScore)(i);if(!hit)continue;
 const start=Math.round(i*30/o.bpm/o.speed*rate),duration=Math.max(.025,(hit.len||.19)*60/o.bpm/o.speed),level=Math.max(.001,Math.min(.26,hit.level*.24));
 for(let n=0;n<rate*duration&&start+n<len;n++){const t=n/rate,amp=t<.01?.0001*Math.pow(level/.0001,t/.01):level*Math.pow(.0001/level,(t-.01)/(duration-.01));samples[start+n]+=amp*Math.sin(2*Math.PI*(hit.freq||220)*t)}}
 const label=(pos,s)=>[...s].forEach((c,i)=>v.setUint8(pos+i,c.charCodeAt(0)));label(0,'RIFF');v.setUint32(4,pcm.byteLength-8,true);label(8,'WAVE');label(12,'fmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,rate,true);v.setUint32(28,rate*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);label(36,'data');v.setUint32(40,len*2,true);for(let i=0;i<len;i++)v.setInt16(44+i*2,Math.round(Math.max(-1,Math.min(1,samples[i]))*32767),true);return new Uint8Array(pcm)
}
