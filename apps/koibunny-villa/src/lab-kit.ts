import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';

export const desks = {
 model: [2.58,1.86,1.24],
 game: [2.12,2.16,1.48],
 visual: [2.54,2.01,1.28]
} as const;
export type LabAsset = 'roof'|'portal'|'city'|keyof typeof desks;
type Placement = {original:T.Group, fitted:T.Group, dims:readonly [number,number,number], slot:T.Group};
type Part = {attempts:number, retryAt:number, placements:Placement[], asset?:T.Group, state:'idle'|'pending'|'ready'|'error'};
export function createLabKit(){
 const parts = new Map<LabAsset,Part>();
 let modern=true, disposed=false, revision=0;
 const loader = new GLTFLoader();
 function register(id:LabAsset, parent:T.Group, original:T.Group, dims:Placement['dims'], x:number,y:number,z:number){
  if(!parts.has(id))parts.set(id,{state:'idle',attempts:0,retryAt:0,placements:[]});
  const fitted=new T.Group(),slot=new T.Group();
  slot.position.set(x,y,z);slot.rotation.y=Math.PI;
  fitted.name='Tripo / '+id;fitted.visible=false;
  fitted.add(slot);parent.add(fitted);
  parts.get(id)!.placements.push({original,fitted,dims,slot});
  return fitted;
 }
 function apply(){
  for(const p of parts.values())for(const a of p.placements){
   a.fitted.visible=modern && p.state==='ready';
   a.original.visible=!a.fitted.visible;
  }
  revision++;
 }
 function release(scene:T.Group){
  const maps=new Set<T.Texture>();
  scene.traverse(o=>{if(o instanceof T.Mesh){
   o.geometry.dispose();
   for(const m of [o.material].flat()){
    for(const v of Object.values(m))if(v instanceof T.Texture)maps.add(v);
    m.dispose();
   }
  }});
  maps.forEach(m=>{m.dispose();(m.image as ImageBitmap|null)?.close?.()});
 }
 async function load(id:LabAsset,p:Part){
  p.state='pending';p.attempts++
  try{
   const mesh=(await loader.loadAsync(id==='city'?'./models/moon-gate.glb':'./models/lab-'+id+'.glb')).scene;
   if(disposed){release(mesh);return}
   p.asset=mesh;
   const b=new T.Box3().setFromObject(mesh,true),s=b.getSize(new T.Vector3()),c=b.getCenter(new T.Vector3());
   if(!s.toArray().every(v=>v>0&&isFinite(v)))throw Error('不完整的网格');
   mesh.position.sub(new T.Vector3(c.x,b.min.y,c.z));
   mesh.traverse(o=>{if(o instanceof T.Mesh){
    o.castShadow=o.receiveShadow=true;
    const m=o.material as T.MeshStandardMaterial;
    if(m.map){m.map.anisotropy=4;m.emissiveMap=m.map;m.emissive.setScalar(id==='roof'?.13:id==='city'?.36:.26)}
    m.roughness=.83;m.metalness=.02;
   }});
   for(const {slot,dims} of p.placements){
    slot.scale.set(dims[0]/s.x,dims[1]/s.y,dims[2]/s.z);
    slot.add(mesh.clone());
   }
   p.state='ready';
  }catch(e){
   if(p.asset){release(p.asset);delete p.asset}
   p.state='error';p.retryAt=performance.now()+3000*p.attempts;console.warn('保留原实验楼组件',id,e)}
  if(!disposed)apply();
 }
 function choose(value:boolean){
  if(modern===value)return;
  modern=value;
  if(modern)for(const p of parts.values())if(p.state==='error')p.state='idle';
  apply();
 }
 function tick(near:boolean,focus:string){
  if(!modern||!near||disposed)return;
  let count=0;
  for(const p of parts.values())if(p.state==='pending')count++;
  for(const k of [focus,'roof','portal',...parts.keys()]){
   if(count>=2)return;
   const id=k as LabAsset,p=parts.get(id);
   if(id==='city'&&focus!=='visual')continue;
   if(p?.state==='idle'||(p?.state==='error'&&p.attempts<3&&performance.now()>p.retryAt)){count++;void load(id,p)}
  }
 }
 function snapshot(){return {modern,revision,parts:[...parts].map(([key,p])=>({key,state:p.state,count:p.placements.length}))}}
 function dispose(){
  disposed=true;
  for(const p of parts.values()){
   for(const {slot} of p.placements)slot.clear();
   if(p.asset)release(p.asset);
  }
 }
 function retryCity(){
  const p=parts.get('city');
  if(p?.state==='error'){p.state='idle';p.attempts=0}
 }
 return {retryCity,get cityFailed(){return parts.get('city')?.state==='error'},ready:(id:LabAsset)=>modern&&parts.get(id)?.state==='ready',register,tick,choose,snapshot,dispose,get revision(){return revision},get modern(){return modern}};
}
