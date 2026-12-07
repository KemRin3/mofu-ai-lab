function saveBlob(blob,name){const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),30000)}
const crcTable=Uint32Array.from({length:256},(_,v)=>{for(let n=0;n<8;n++)v=(v>>>1)^((v&1)?0xedb88320:0);return v>>>0});
function crc32(arr){let crc=0xffffffff;for(const b of arr)crc=(crc>>>8)^crcTable[(crc^b)&255];return (crc^0xffffffff)>>>0}
function header(length,values){const bytes=new Uint8Array(length),v=new DataView(bytes.buffer);for(const [offset,size,value] of values)v['setUint'+size](offset,value,true);return bytes}
function zipFiles(files){
 const parts=[],directory=[];let offset=0,dirSize=0;
 for(const [name,bytes] of files){
  const n=new TextEncoder().encode(name),len=bytes.length,crc=crc32(bytes);
  const h=header(30,[[0,32,0x04034b50],[4,16,20],[14,32,crc],[18,32,len],[22,32,len],[26,16,n.length]]);
  const central=header(46,[[0,32,0x02014b50],[4,16,20],[6,16,20],[16,32,crc],[20,32,len],[24,32,len],[28,16,n.length],[42,32,offset]]);
  parts.push(h,n,bytes);directory.push(central,n);offset+=30+n.length+len;dirSize+=46+n.length;
 }
 return new Blob([...parts,...directory,header(22,[[0,32,0x06054b50],[8,16,files.length],[10,16,files.length],[12,32,dirSize],[16,32,offset]])],{type:'application/zip'});
}
async function exportFrames(d,view,progress,signal){
 const canvas=document.createElement('canvas');canvas.width=640;canvas.height=360;
 const fps=12,count=Math.max(2,Math.ceil(d.duration*fps)),files=[];
 for(let i=0;i<count;i++){
  if(signal.aborted)return;
  draw(canvas,d,i/(count-1),view);
  const blob=await new Promise(ok=>canvas.toBlob(ok,'image/png'));
  files.push([String(i+1).padStart(5,'0')+'.png',new Uint8Array(await blob.arrayBuffer())]);progress(i+1,count);
 }
 if(!signal.aborted)saveBlob(zipFiles(files),d.id+'-640x360-12fps.zip');
}
function exportDefinition(d){
 const def={...d,units:'metres',up:'Y',time:'normalized 0..1'};
 if(d.path)Object.assign(def,{keyFields:[d.flags.includes('orbit')?'azimuthDegrees':'x','height',d.flags.includes('orbit')?'radius':'z','aimX','aimY','aimZ','rollDegrees','verticalFovDegrees'],defaults:[0,1.6,5,0,1,0,0,47]});
 else {def.joints=jointNames;def.bones=bonePairs;if(d.frames){def.source='CMU '+d.id;def.sampleUnit='millimetres';def.samples=Array.from(captures.get(d.id));def.layout='frame, joint, XYZ'} }
 saveBlob(new Blob([JSON.stringify(def)],{type:'application/json'}),d.id+'.json');
}
