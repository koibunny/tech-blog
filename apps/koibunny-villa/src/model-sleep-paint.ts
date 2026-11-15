import * as T from 'three';
// An expression overlay on the actual skinned surface, never floating eyelid meshes.
export function installSleepPaint(material:T.Material,sleep:{value:number}){
 material.onBeforeCompile=shader=>{
  shader.uniforms.uSleep=sleep;shader.uniforms.uLidFur={value:new T.Color('#e5a04b')};
  shader.vertexShader='varying vec3 vSleepBind;\n'+shader.vertexShader;
  shader.vertexShader=shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvSleepBind=position;');
  shader.fragmentShader='varying vec3 vSleepBind;uniform float uSleep;uniform vec3 uLidFur;\n'+shader.fragmentShader;
  shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
   if(uSleep>.5){
    vec3 p=vSleepBind;vec2 eye=vec2((abs(p.x)-.187)/.112,(p.y-1.126)/.123);
    float region=(1.-smoothstep(.82,1.,length(eye)))*smoothstep(.12,.21,p.z);
    diffuseColor.rgb=mix(diffuseColor.rgb,uLidFur,region);
    float ex=(abs(p.x)-.187)/.105;
    float line=(1.-smoothstep(.004,.009,abs(p.y-(1.118+.026*ex*ex))))*(1.-smoothstep(.087,.102,abs(abs(p.x)-.187)))*region;
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.075,.034,.014),line);
   }
  `);
 };material.customProgramCacheKey=()=> 'source-GLB-sleep-surface-v1';material.needsUpdate=true;
}
