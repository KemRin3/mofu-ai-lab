const sampleSets=new WeakMap();
function example(r,plates){if(!sampleSets.has(plates))sampleSets.set(plates,new Map());const cache=sampleSets.get(plates);if(cache.has(r.id))return cache.get(r.id);const inputs={...plates};
 if(r.name==='クロマキーの色差抜き'){const c=plateCanvas(),g=c.getContext('2d');g.fillStyle='#27d843';g.fillRect(94,13,295,287);g.drawImage(plates.person,0,0);inputs.person=c}
 if(r.name==='二枚の深度を同一距離で判定'){const c=plateCanvas(),g=c.getContext('2d'),v=g.createLinearGradient(155,0,300,0);v.addColorStop(0,'#222');v.addColorStop(.6,'#777');v.addColorStop(1,'#eee');g.fillStyle=v;g.fillRect(0,0,480,300);inputs.mask=c}
 cache.set(r.id,inputs);return inputs}
