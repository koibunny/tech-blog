import * as T from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import type {Point} from './navigation';

// The existing playable structure also serves as the fallback during loading.
// All furniture, interior glass, doors and interaction targets remain independent.
export function createVillaExterior(root:T.Group){
 let disposed=false,ready=false;
 const sunset={value:0};
 let building:T.Group|undefined,dormer:T.Object3D|undefined;
 let glass:T.MeshBasicMaterial|undefined,lamps:T.MeshBasicMaterial|undefined;
 function twilight(value:boolean){
  sunset.value=Number(value);
  if(glass)glass.opacity=value?.82:.71;
  lamps?.color.set(value?'#fff1aa':'#ffe68c');
 }
 async function load(){
  try{
   const {scene}=await new GLTFLoader().loadAsync('./models/villa.glb');
   scene.traverse(part=>{
    if(!(part instanceof T.Mesh))return;
    part.material.dispose();
    if(disposed){part.geometry.dispose();return}
    if(part.name==='LakeGlass'){
     // Keep the actual furnishings visible behind graduated exterior reflections.
     // The glass is front-facing, so views out of the villa remain clear.
     glass=new T.MeshBasicMaterial({vertexColors:true,transparent:true,depthWrite:false,toneMapped:false});
     glass.onBeforeCompile=shader=>{
      shader.uniforms.sunset=sunset;
      shader.fragmentShader='uniform float sunset;\n'+shader.fragmentShader.replace(
       '#include <color_fragment>',
       `#include <color_fragment>
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.36,.072)*(.50+1.48*vColor.g),sunset);`);
     };
     part.material=glass;part.renderOrder=1;
    }else if(part.name==='Lanterns'){
     lamps=new T.MeshBasicMaterial({toneMapped:false});part.material=lamps;
    }else{
     if(part.name==='Dormer')dormer=part;
     part.material=new T.MeshLambertMaterial({vertexColors:true,flatShading:true});
     part.receiveShadow=part.castShadow=true;
    }
   });
   if(disposed)return;
   building=scene;root.add(scene);ready=true;
   root.getObjectByName('welcome-sign')?.position.set(3.7,4.89,14.01);
   twilight(!!sunset.value);
  }catch(error){if(!disposed)console.warn('主楼外立面加载失败，保留木结构',error)}
 }
 void load();
 const inside=(x:number,z:number)=>x>=0&&x<=14&&z>=-16&&z<=12||x>=-14&&x<0&&z>=-12&&z<=4;
 function update(camera:T.Vector3,[x,z]:Point,level:number){
  if(!building)return;
  // A few authored indoor views are taken from just beyond the window.
  building.visible=level===2||!inside(x,z)||inside(camera.x,camera.z);
  if(dormer)dormer.visible=level!==2;
 }
 return {update,twilight,get ready(){return ready},dispose(){disposed=true}};
}
