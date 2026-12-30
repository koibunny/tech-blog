import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {buildIsland,islandObstacles,type PlaceAsset} from './island'
import type {Block,Point} from './navigation'
import {ISLAND,PIER} from './garden-layout'

// Slots follow the original 20-piece garden collection, shared by the lawn and island.
const files=['wish-tree','tulips','tent','cedar','koi-lantern','pier','boat','camp-set','firepit',
 'windmill','greenhouse','picnic','arch','mailbox','hammock','cafe','treehouse','cinema','train','observatory']
type Model=T.Mesh<T.BufferGeometry,T.MeshStandardMaterial>
type Asset={state:'idle'|'pending'|'ready'|'error', attempts:number, retryAt:number, model?:Model}
type Slot={x:number,z:number,span:number,yaw:number,y:number}
type Slots=Map<number,Slot[]>

function place(slots:Slots):PlaceAsset{
 return (id,x,z,span,yaw=0,y=0)=>{
  if(!slots.has(id))slots.set(id,[])
  slots.get(id)!.push({x,z,span,yaw,y})
 }
}

function furnish(parent:T.Group,model:Model,slots:Slot[]){
 const mesh=new T.InstancedMesh(model.geometry,model.material,slots.length)
 mesh.name=model.name
 mesh.castShadow=mesh.receiveShadow=true
 const t=new T.Object3D()
 slots.forEach(({x,z,y,span,yaw},i)=>{
  t.position.set(x,y,z);t.rotation.y=yaw;t.scale.setScalar(span);t.updateMatrix()
  mesh.setMatrixAt(i,t.matrix)
 })
 mesh.computeBoundingSphere()
 parent.add(mesh)
}

function release(model:Model){
 model.geometry.dispose()
 const map=model.material.map
 map?.dispose();(map?.image as ImageBitmap|undefined)?.close?.()
 model.material.dispose()
}

export function createLakeside(parent:T.Group,blocks:Block[],pickFloors:T.Mesh[],occluders:T.Box3[]){
 const root=new T.Group(),island=new T.Group()
 root.name='湖畔花园';island.name='环岛花园'
 island.position.set(ISLAND.x,ISLAND.y,ISLAND.z);island.scale.setScalar(ISLAND.scale)
 parent.add(root,island)
 const mainland:Slots=new Map(), offshore:Slots=new Map()
 // Register collision before navigation is created, independent of GLB download order.
 buildIsland(island,islandObstacles(place(offshore),blocks))
 island.visible=false
 const grass=new T.Mesh(new T.CircleGeometry(1,140),new T.MeshBasicMaterial({visible:false}))
 grass.scale.set(ISLAND.rx,ISLAND.rz,1);grass.rotation.x=-Math.PI/2;grass.userData.level=0
 island.add(grass);pickFloors.push(grass)
 const register=place(mainland)
 const add=(id:number,x:number,z:number,span:number,yaw=0,y=.015)=>register(id-1,x,z,span,yaw,y)
 const flowers=(x:number,z:number,s:number,a=0)=>add(2,x,z,s,a,.01)
 function pine(x:number,z:number,h:number,r=0){
  add(4,x,z,h,r,-.05)
  // The trunk spans about 21% of the normalized cedar. Keep foliage passable.
  const trunk=h*.22
  blocks.push({x,z,w:trunk,d:trunk,yaw:r,bottom:0,top:h})
 }
 function shape(geo:T.BufferGeometry,c:number,x:number,y:number,z:number){
  const o=new T.Mesh(geo,new T.MeshStandardMaterial({color:c,roughness:.78}))
  o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;root.add(o);return o
 }
 function rod(x:number,y:number,z:number,h:number,r:number,c:number){return shape(new T.CylinderGeometry(r,r,h,16),c,x,y,z)}
 function lamp(x:number,z:number,sign=1){
  rod(x,1.39,z,2.78,.065,0x8b5126);rod(x,.14,z,.28,.115,0xc48944);rod(x,.065,z,.13,.205,0x774128)
  shape(new T.BoxGeometry(1.3,.11,.12),0x985729,x+sign*.49,2.67,z)
  shape(new T.SphereGeometry(.12,18,12),0xe0a642,x,2.8,z)
  rod(x+sign*.89,2.31,z,.766,.019,0x914e2e)
  add(5,x+sign*.89,z,1.47,-.12,1.64)
 }
 add(1,-1.7,20.38,5.95,.05)
 add(12,-.48,23.27,2.83,.15,.032)
 add(13,3.5,18.55,3.96,-.04)
 add(14,5.94,18.87,1.74,-.18)
 add(3,9.54,21.65,4.56,-.65)
 add(8,7.24,23.73,2.74,.16)
 add(9,8.32,25.11,1.24,.3)
 lamp(1.99,21.61,-1)
 for(const a of [[-3.45,20.62,1.3,.15],[-2.78,21.46,1,.34],[-1.91,21.9,.75],[.12,20.7,.92],[1.81,18.82,1.06],[5.21,19.2,1],[6.13,19.45,.78],[10.72,23.3,1.04,.6],[10.02,23.96,1.16],[9.79,24.44,.82],[-4.02,23.34,.82]]) flowers(a[0],a[1],a[2],a[3])
 for(const a of [[-30,8,7],[-29,11,5.7],[-31,18,9],[-27,26.6,7.6],[-29,23,9.4],[27,3,6.3],[29,9,7],[32,15,8.5],[30,20,5.8],[32,18,6.9],[20,34,5],[21.9,35,6.4],[24.2,36.2,7.3],[25.8,34,5.2],[34,21,6.58],[36.2,19.5,8.9],[39,20.7,7.2],[41.5,21,5.9],[43.8,24,7.5]]) pine(a[0],a[1],a[2])
 add(6,18,-21.63,7.32,Math.PI,-.787)
 add(7,15.24,-22.06,4.33,-1.56,-.217)
 function contactWater(x:number,z:number,a:number,b:number){
  const disk=new T.Mesh(new T.CircleGeometry(1,64),new T.MeshBasicMaterial({color:'#136c87',transparent:true,opacity:.22,depthWrite:false}))
  disk.rotation.x=-Math.PI/2;disk.position.set(x,-.136,z);disk.scale.set(a,b,1);root.add(disk)
 }
 contactWater(15.24,-22.06,.815,2.23)
 contactWater(16.46,-35.61,2.63,.96)
 const line=new T.CatmullRomCurve3([new T.Vector3(15.65,.29,-21.11),new T.Vector3(16.31,.089,-21.08),new T.Vector3(16.94,.66,-20.94)])
 shape(new T.TubeGeometry(line,24,.021,8,false),0xa97b43,0,0,0)
 lamp(20.33,-17.35,1)
 blocks.push({x:20.33,z:-17.35,w:.31,d:.31,top:2.8})
 for(let i=0;i<4;i++){
  const slab=shape(new T.DodecahedronGeometry(1),[0xd1c2a6,0xf3ead5,0xeadbbe,0xe2d8bd][i],18+Math.sin(i*1.8)*.18,-.018,-17.99+i*.62)
  slab.scale.set(.79,.068,.46);slab.rotation.y=.16*i
 }
 for(const a of [[19.92,-16.98,1.36],[20.98,-17.33,1.45],[21.82,-16.7,1.05],[16.25,-17.26,1.08],[15.48,-16.74,1.22],[14.9,-17.37,.96]])flowers(a[0],a[1],a[2],a[3])

 const contactTexture=document.createElement('canvas');contactTexture.width=contactTexture.height=128
 const brush=contactTexture.getContext('2d')!,gradient=brush.createRadialGradient(64,64,0,64,64,64)
 gradient.addColorStop(0,'#311d0faa');gradient.addColorStop(.46,'#40250f5a');gradient.addColorStop(1,'#45291000')
 brush.fillStyle=gradient;brush.fillRect(0,0,128,128)
 const ink=new T.CanvasTexture(contactTexture);ink.colorSpace=T.SRGBColorSpace
 function contact(x:number,y:number,z:number,w:number,d:number,alpha:number){
  const sh=new T.Mesh(new T.PlaneGeometry(w,d),new T.MeshBasicMaterial({map:ink,transparent:true,depthWrite:false,opacity:alpha}))
  sh.rotation.x=-Math.PI/2;sh.position.set(x,y,z);root.add(sh);return sh
 }

 for(const [x,z,w,d]of [[9.54,21.65,5.7,5.4],[7.24,23.73,3.57,2.04],[8.32,25.11,1.62,1.42]])contact(x,.037,z,w,d,.68)
 for(const [x,z,w,d]of [[-1.7,20.38,4.88,3.51],[1.99,21.61,.76,.61],[5.94,18.87,1.2,.78],[2.14,18.55,1.19,.9],[4.85,18.55,1.19,.9],[-.48,23.27,3.46,2.91]])contact(x,.031,z,w,d,.78)
 const feet=contact(0,0,0,1.38,.91,1)
 feet.visible=false
 const extras=[[-1.7,20.38,1.9,1.5],[2.13,18.55,.61,.78],[4.87,18.55,.61,.78],[5.94,18.87,.7,.7],[9.54,21.65,4.48,4.43],[7.24,23.73,2.76,1.54],[8.32,25.11,1.24,1.24],[1.99,21.61,.33,.33],[-.48,23.27,2.78,2.33]].map(([x,z,w,d])=>({x,z,w,d,bottom:0,top:2}))

 blocks.push(...extras)
 // Keep the camera outside the trunk and the canvas of the tent while walking.
 for(const {x,z,w,d} of extras.filter(b=>b.x===-1.7||b.x===9.54)){
  occluders.push(new T.Box3(new T.Vector3(x-w/2,0,z-d/2),new T.Vector3(x+w/2,3,z+d/2)))
 }
 const length=PIER.shore-PIER.end,mid=(PIER.end+PIER.shore)/2
 const deck=new T.Mesh(new T.PlaneGeometry(PIER.width,length),new T.MeshBasicMaterial({visible:false}))
 deck.rotation.x=-Math.PI/2;deck.position.set(PIER.x,.08,mid);deck.userData.level=0
 root.add(deck);pickFloors.push(deck)
 // Keep the walking surface visible even on a slow or interrupted request.
 const fallback=shape(new T.BoxGeometry(2.13,.23,7.32),0x9d5830,18,-.048,-21.63)
 const assets:Asset[]=files.map(()=>({state:'idle',attempts:0,retryAt:0}))
 const loader=new GLTFLoader()
 let disposed=false,revision=0,night=false,built=false
 function light(){
  const lamp=assets[4].model
  if(lamp)lamp.material.emissive.setScalar(night?1.2:.44)
 }
 async function load(id:number){
  const asset=assets[id]
  asset.state='pending';asset.attempts++
  try{
   const scene=(await loader.loadAsync('./models/garden/'+files[id]+'.glb')).scene
   const mesh=scene.getObjectByProperty('isMesh',true) as Model
   if(disposed){release(mesh);return}
   const geometry=mesh.geometry,material=mesh.material
   geometry.computeBoundingBox()
   const box=geometry.boundingBox!,center=box.getCenter(new T.Vector3()),size=box.getSize(new T.Vector3())
   const scale=1/Math.max(size.x,size.y,size.z)
   geometry.translate(-center.x,-box.min.y,-center.z);geometry.scale(scale,scale,scale)
   if(material.map){
    material.map.anisotropy=4;material.emissiveMap=material.map;material.emissive.setScalar(.135)
   }
   mesh.name=files[id];asset.model=mesh
   if(id===4)light()
   if(mainland.has(id))furnish(root,mesh,mainland.get(id)!)
   if(offshore.has(id))furnish(island,mesh,offshore.get(id)!)
   if(id===5)fallback.visible=false
   asset.state='ready';revision++
  }catch(error){
   if(disposed)return
   asset.state='error';asset.retryAt=performance.now()+asset.attempts*3000
   console.warn('花园模型暂不可用',files[id],error)
  }
 }
 // Do not compete with the avatar, living room or furniture for the first frame.
 // Start with the side the visitor is exploring. The island shares 12 mainland models.
 const shore=[5,6,4,1],yard=[12,0,2,7,8,13,11,4,1,3]
 function tick([x,z]:Point,inLab:boolean,panorama:boolean){
  if(disposed||inLab)return
  const lake=panorama||z< -7||z< -3&&x>0||Math.abs(x)>24
  if(lake&&!built){island.visible=built=true;revision++}
  const queue=panorama?[...yard,...offshore.keys()]:lake?[...shore,...offshore.keys()]:z>3||Math.abs(x)>23?[...yard,...shore]:[]
  let busy=assets.filter(a=>a.state==='pending').length
  for(const id of queue){
   if(busy>=3)break
   const a=assets[id]
   if(a.state==='idle'||(a.state==='error'&&a.attempts<3&&performance.now()>a.retryAt)){
    busy++;void load(id)
   }
  }
 }
 function dispose(){
  disposed=true
  for(const a of assets)if(a.model)release(a.model)
 }
 function moveContact(at:T.Vector3,visible:boolean){
  feet.visible=visible
  if(visible)feet.position.set(at.x,at.y+(at.z< -16.6?.015:at.z>26&&at.x>25?.032:.011),at.z)
 }
 return {tick,dispose,contact:moveContact,twilight(value:boolean){night=value;light()},
  get revision(){return revision},
  snapshot:()=>({island:built,loaded:files.filter((_,i)=>assets[i].state==='ready'),failed:files.filter((_,i)=>assets[i].state==='error')})}
}
