// Import this module and pass the THREE namespace used by your project.
// Relief masks, fog integration and illustrated contours live in lighting.frag.
export function buildLightingRig(THREE,scene,definition){
 const group=new THREE.Group();scene.add(group);
 for(const l of definition.lights){if(l.shape==='flag')continue;
 const light=l.shape==='sun'?new THREE.DirectionalLight(l.color,l.power):l.shape==='spot'?new THREE.SpotLight(l.color,l.power,0,l.cone,.2):new THREE.PointLight(l.color,l.power);
 light.name=l.role+' / '+l.source;light.position.fromArray(l.position);light.castShadow=true;group.add(light);
 if(light.target){light.target.position.fromArray(l.target);group.add(light.target)}}
 group.add(new THREE.AmbientLight(0xffffff,definition.flags.ambient??.11));return group
}
