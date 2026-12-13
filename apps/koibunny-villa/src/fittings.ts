import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {HEIGHTS} from './storeys';
import {createDetails} from './details';
import type {Point} from './navigation';

type Slot=[x:number,z:number,level:number,w:number,h:number,d:number,rotation?:number];
const plans:Record<string,Slot[]>={
 kitchen:[[9.75,-14.88,0,4.55,2.68,1.06]],
 table:[[4.2,-11.2,0,3,1.34,1.8]],
 bed:[[3.3,8.5,1,2.84,1.445,3.85]],
 desk:[[6.3,-11.2,1,2.83,1.50,1.32]],
 books:[[3.6,-14.8,1,2.37,3.28,.77],[6.25,-14.8,1,2.34,3.02,.77],[8.91,-14.8,1,2.37,3.28,.77]],
 easel:[[9.74,10.82,1,1.26,2.23,1.03,Math.PI]],
 flowers:[[-7.83,6.74,1,2.35,1.31,.53,Math.PI],[-11.6,6.74,1,2.34,1.39,.53,Math.PI],[2.2,9.9,2,2.6,1.62,.96,1.57],[8.89,-12.48,2,2.45,1.45,.82,-1.57],[-20.91,-2.98,0,2.27,1.57,.92,1.57],[9.4,12.84,0,3,1.8,1.06]],
 bench:[[4.9,-9.6,2,2.88,1.01,.99,Math.PI],[-18,3.7,0,2.65,1.04,1,Math.PI]],
 foyer:[[1.12,2.8,0,1.9,1.49,.78]],
 island:[[10,-10.9,0,2.84,1.51,1.48]],
 bedside:[[1.1,7,1,.81,1.4,.74],[5.5,7,1,.81,1.4,.74]],
 tea:[[4.9,-11.2,2,2.7,1.35,1.48],[18,-12,0,2.04,1.49,1.24],[-18,-5.8,0,2.32,1.49,1.29]]
};
export function makeFittings(root:T.Group,transform:(m:T.Matrix4)=>T.Matrix4){
 const store=new Map<string,{before:T.Group;after:T.Group;detail:ReturnType<typeof createDetails>;batch:Map<T.Material,T.Matrix4[]>}>();
 for(const id of Object.keys(plans)){
  const before=new T.Group(),after=new T.Group();before.name='原版 '+id;after.name='Tripo '+id;root.add(before,after);
  store.set(id,{before,after,detail:createDetails(before,transform),batch:new Map()});
 }
 let current='',modern=true,disposed=false;
 const loaded=new Set<string>(),waiting=new Set<string>(),failed=new Set<string>();
 const loader=new GLTFLoader();let refresh=()=>{};
 function finalize(unit:T.BoxGeometry){
  for(const {detail,batch,before} of store.values()){
   detail.finish();
   for(const [m,matrices] of batch){const o=new T.InstancedMesh(unit,m,matrices.length);matrices.forEach((a,i)=>o.setMatrixAt(i,a));o.castShadow=o.receiveShadow=true;o.computeBoundingSphere();before.add(o);}
  }
 }
 function choose(value:boolean){
  modern=value;
  for(const [id,{before,after}] of store){after.visible=modern&&loaded.has(id);before.visible=!after.visible}
 }
 function release(g:T.Object3D){
  g.traverse(m=>{if(m instanceof T.Mesh){m.geometry.dispose();for(const mat of [m.material].flat()){for(const val of Object.values(mat))if(val instanceof T.Texture){val.dispose();(val.image as ImageBitmap|null)?.close?.()}mat.dispose()}}});
 }
 async function fetchAsset(id:string){
  waiting.add(id);
  try{
   const model=(await loader.loadAsync('./models/'+id+'.glb')).scene;
   if(disposed){release(model);return;}
   const slot=store.get(id)!;
   model.traverse(m=>{if(m instanceof T.Mesh){m.castShadow=m.receiveShadow=true;if(m.material.map){m.material.map.anisotropy=4;m.material.emissiveMap=m.material.map;m.material.emissive.setScalar(.21);m.material.roughness=.84;m.material.metalness=0}}});
   for(const [x,z,l,w,h,d,ry=0] of plans[id]){
    const stand=new T.Group(),mesh=model.clone();stand.add(mesh);
    const bounds=new T.Box3().setFromObject(mesh,true),s=bounds.getSize(new T.Vector3()),c=bounds.getCenter(new T.Vector3());
    if(!isFinite(s.x)||Math.min(s.x,s.y,s.z)<1e-4)throw Error(id);
    mesh.position.sub(new T.Vector3(c.x,bounds.min.y,c.z));
    stand.scale.set(w/s.x,h/s.y,d/s.z);stand.rotation.y=ry;stand.position.set(x,HEIGHTS[l]+.006,z);
    stand.name=id+'_'+l;slot.after.add(stand);
   }
   loaded.add(id);choose(modern);refresh();
  }catch(err){failed.add(id);console.warn('保留当前家具',id,err)}
  finally{waiting.delete(id)}
 }
 let priority='',origin:Point=[-4,-5],level=0;
 function tick(point:Point,l:number,focus=''){
  origin=point;level=l;priority=focus;
  if(!modern||disposed||waiting.size>=2||loaded.size+failed.size===store.size)return;
  const distance=(id:string)=>Math.min(...plans[id].map(([x,z,f])=>Math.hypot(x-origin[0],z-origin[1])+Math.abs(level-f)*24));
  const queue=Object.keys(plans).filter(id=>!loaded.has(id)&&!waiting.has(id)&&!failed.has(id)&&(distance(id)<13||priority==='all'||priority===id));
  queue.sort((a,b)=>distance(a)-distance(b));
  for(const id of queue.slice(0,2-waiting.size))void fetchAsset(id);
 }
 return {select:(id='')=>{current=id},get part(){return store.get(current)},finalize,choose,tick,
  start:(f:()=>void)=>{refresh=f},
  active:(id:string)=>!!store.get(id)?.after.visible&&loaded.has(id),
  stats:()=>({loaded:[...loaded],waiting:[...waiting],failed:[...failed]}),
  dispose(){disposed=true;for(const s of store.values()){if(s.after.children.length)release(s.after.children[0]);root.remove(s.after)}}};
}
