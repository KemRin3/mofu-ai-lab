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
