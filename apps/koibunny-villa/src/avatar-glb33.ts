import * as T from 'three';
import {GLTFLoader,type GLTF} from 'three/addons/loaders/GLTFLoader.js';
import {clone as cloneSkeleton} from 'three/addons/utils/SkeletonUtils.js';
import type {ActivityPose} from './activity';

const MODEL_URL='./models/koibunny-33-game-v2.glb';
const SCALE=1.6/.999512;
const walkStride=.256*SCALE,trotStride=walkStride*.55/.125;
export type Travel={distance:number;trot:boolean};
let template:GLTF|null=null,pending:Promise<void>|null=null;
async function loadAvatar(){
 const loader=new GLTFLoader();
 // Use the smaller transport asset first. Keep the original GLB for older browsers and failed edge caches.
 if(typeof DecompressionStream==='function'){
  try{
   const response=await fetch('./models/bunny-33-v2.bin');
   if(!response.ok||!response.body)throw Error('HTTP '+response.status);
   const bytes=await new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
   return await loader.parseAsync(bytes,'./models/');
  }catch(error){console.warn('使用原始角色资源',error)}
 }
 return loader.loadAsync(MODEL_URL);
}
export function preloadBunnyAssets(){
 return pending??=loadAvatar().then(gltf=>{
  for(const name of ['Idle','Walk','Trot','Wave','Sit','Eat','Sleep','Stretch','Wash','Fold','Swing'])if(!gltf.animations.some(c=>c.name===name))throw Error('角色模型缺少动作：'+name);
  template=gltf;
 }).catch(error=>{pending=null;throw error;});
}

export function createBunny(){
 if(!template)throw Error('锦鲤兔新角色尚未载入');
 const root=new T.Group(),body=new T.Group(),model=cloneSkeleton(template.scene),fp=new T.Group();
 root.name='koibunny-33-game';root.add(body);body.add(model);model.scale.setScalar(SCALE);fp.name='koibunny-first-person-hands';fp.visible=false;
 const bones=new Map<string,T.Bone>(),meshes:T.SkinnedMesh[]=[],geometries=new Set<T.BufferGeometry>(),materials=new Set<T.Material>(),textures=new Map<T.Texture,T.Texture>(),skeletons=new Set<T.Skeleton>();
 model.traverse(o=>{
  if(o instanceof T.Bone)bones.set(o.name,o);
  if(!(o instanceof T.Mesh))return;
  // Each live instance owns its GPU resources; the loaded template survives retries.
  o.geometry=o.geometry.clone();geometries.add(o.geometry);o.castShadow=o.receiveShadow=true;
  const own=(source:T.Material)=>{const m=source.clone();materials.add(m);for(const key of Object.keys(m)){const record=m as unknown as Record<string,unknown>,value=record[key];if(value instanceof T.Texture){if(!textures.has(value))textures.set(value,value.clone());record[key]=textures.get(value)!;}}return m;};
  o.material=Array.isArray(o.material)?o.material.map(own):own(o.material);
  if(o instanceof T.SkinnedMesh){meshes.push(o);skeletons.add(o.skeleton);o.frustumCulled=false;}
 });
 const mixer=new T.AnimationMixer(model),actions=new Map<string,T.AnimationAction>();
 for(const clip of template.animations){const action=mixer.clipAction(clip);action.play().setEffectiveWeight(0);actions.set(clip.name,action);}
 const actionNames:Record<string,string>={sit:'Sit',eat:'Eat',sleep:'Sleep',stretch:'Stretch',wash:'Wash',fold:'Fold',swing:'Swing'};
 const walk=actions.get('Walk')!,trot=actions.get('Trot')!;
 let running=0,wasMoving=false,wasTrotting=false;
 let time=0,walking=0,greeting=0,greetingWeight=0,previewClip:string|null=null,activeName='Idle',opacity=1,viewAngle=0,sleepSupport=0,sleepEyes=false,lastKind:string|null=null;
 type Sample={mesh:T.SkinnedMesh;index:number};
 const v=new T.Vector3(),localBox=new T.Box3(),footSamples:Sample[]=[],seatSamples:Sample[]=[],backSamples:Sample[]=[],boundsSamples:Sample[]=[],bindPositions=new Map<T.SkinnedMesh,T.Vector3[]>();
 const mesh=[...meshes].sort((a,b)=>b.geometry.getAttribute('position').count-a.geometry.getAttribute('position').count)[0];if(!mesh)throw Error('锦鲤兔新模型缺少蒙皮网格');
 model.updateMatrixWorld(true);
 for(const mesh of meshes){const p=mesh.geometry.getAttribute('position'),canonical=Array.from({length:p.count},(_,i)=>model.worldToLocal(mesh.localToWorld(new T.Vector3().fromBufferAttribute(p,i))));bindPositions.set(mesh,canonical);for(let i=0;i<p.count;i++){
  const bind=canonical[i];
  const sample={mesh,index:i};
  if(i%32===0)boundsSamples.push(sample);
  if(i%6!==0)continue;
  if(bind.y<.075)footSamples.push(sample);
  const skin=mesh.geometry.getAttribute('skinIndex'),weight=mesh.geometry.getAttribute('skinWeight');let trunk=0;for(let k=0;k<4;k++)if(['Hips','Spine','Chest'].includes(mesh.skeleton.bones[skin.getComponent(i,k)].name))trunk+=weight.getComponent(i,k);
  if(trunk>.8&&Math.abs(bind.x)<.14&&bind.y>.13&&bind.y<.24&&bind.z<-.045&&bind.z>-.17)seatSamples.push(sample);
  if(trunk>.8&&Math.abs(bind.x)<.14&&bind.y>.25&&bind.y<.5&&bind.z<-.06)backSamples.push(sample);
 }}
 function minY(samples:Sample[]){let min=Infinity;for(const {mesh,index:i}of samples){v.fromBufferAttribute(mesh.geometry.getAttribute('position'),i);mesh.applyBoneTransform(i,v);mesh.localToWorld(v);body.worldToLocal(v);min=Math.min(min,v.y);}return Number.isFinite(min)?min:0;}
 function owned(geometry:T.BufferGeometry,material:T.Material,parent:T.Object3D){geometries.add(geometry);materials.add(material);const o=new T.Mesh(geometry,material);parent.add(o);o.castShadow=true;return o;}
 const cream=new T.MeshLambertMaterial({color:'#fff2d8'}),blue=new T.MeshLambertMaterial({color:'#3886a5'}),riceMat=new T.MeshLambertMaterial({color:'#fff9e8'});
 const food=new T.Group(),spoon=new T.Group(),cloth=new T.Group();bones.get('HandL')!.add(food);bones.get('HandR')!.add(spoon);body.add(cloth);
 food.position.set(0,.015,.075);const bowl=owned(new T.SphereGeometry(.075,16,10),blue,food);bowl.scale.y=.55;const rice=owned(new T.SphereGeometry(.066,16,8),riceMat,food);rice.scale.y=.18;rice.position.y=.028;
 spoon.position.set(0,0,.035);const handle=owned(new T.BoxGeometry(.012,.012,.19),cream,spoon);handle.position.z=.085;const cup=owned(new T.SphereGeometry(.027,12,8),cream,spoon);cup.scale.y=.25;cup.position.z=.19;
 cloth.position.set(0,.66,.48);const clothLeft=owned(new T.BoxGeometry(.25,.018,.27),blue,cloth),clothRight=owned(new T.BoxGeometry(.25,.018,.27),blue,cloth);clothLeft.position.x=-.125;clothRight.position.x=.125;
 // Extract the new model's actual palm/forearm surface, including its original UVs.
 for(const side of ['L','R']){const mesh=meshes.find(m=>m.name.includes('paw'+side))??[...meshes].sort((a,b)=>b.geometry.getAttribute('position').count-a.geometry.getAttribute('position').count)[0],p=mesh.geometry.getAttribute('position'),skin=mesh.geometry.getAttribute('skinIndex'),weight=mesh.geometry.getAttribute('skinWeight'),canonical=bindPositions.get(mesh)!;
  const eligible=new Set(mesh.skeleton.bones.map((b,i)=>b.name==='Hand'+side||b.name==='ForeArm'+side?i:-1).filter(i=>i>=0)),indices=mesh.geometry.index,vs:number[]=[],ns:number[]=[],uvs:number[]=[],n=mesh.geometry.getAttribute('normal'),uv=mesh.geometry.getAttribute('uv');
  const score=(i:number)=>{let sum=0;for(let k=0;k<4;k++)if(eligible.has(skin.getComponent(i,k)))sum+=weight.getComponent(i,k);return sum;};
  const normalMatrix=new T.Matrix3().getNormalMatrix(new T.Matrix4().copy(model.matrixWorld).invert().multiply(mesh.matrixWorld));
  for(let i=0;i<(indices?.count??p.count);i+=3){const tri=[0,1,2].map(k=>indices?indices.getX(i+k):i+k);if(!tri.every(i=>score(i)>.75))continue;for(const i of tri){vs.push(...canonical[i].toArray());const normal=new T.Vector3(n.getX(i),n.getY(i),n.getZ(i)).applyNormalMatrix(normalMatrix);ns.push(...normal.toArray());uvs.push(uv.getX(i),uv.getY(i));}}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(vs,3));g.setAttribute('normal',new T.Float32BufferAttribute(ns,3));g.setAttribute('uv',new T.Float32BufferAttribute(uvs,2));g.computeBoundingBox();const center=g.boundingBox!.getCenter(new T.Vector3()),size=g.boundingBox!.getSize(new T.Vector3());g.translate(-center.x,-center.y,-center.z);const scale=.26/Math.max(size.x,size.y,size.z,.001);g.scale(scale,scale,scale);const hand=owned(g,Array.isArray(mesh.material)?mesh.material[0]:mesh.material,fp);hand.name='first-person-palm-'+side;hand.position.set(side==='L'?-.25:.25,-.24,-.5);hand.rotation.x=-.45;hand.castShadow=false;
 }
 const fpFood=new T.Group(),fpSpoon=new T.Group(),fpCloth=cloth.clone();fp.add(fpFood,fpSpoon,fpCloth);fpFood.add(bowl.clone(),rice.clone());fpSpoon.add(handle.clone(),cup.clone());fpFood.position.set(-.17,-.23,-.5);fpSpoon.position.set(.2,-.17,-.48);fpCloth.position.set(0,-.3,-.55);
 function animate(dt:number,moving:boolean,pose:ActivityPose,reducedMotion:boolean,travel?:Travel){
  const delta=Math.max(0,Math.min(dt,.12)),soft=reducedMotion?.35:1;time+=delta;greeting=Math.max(0,greeting-delta);
  const k=pose.kind,b=T.MathUtils.clamp(pose.blend,0,1),activityClip=k?actionNames[k]:null,targetWalk=!k&&(moving||previewClip==='Walk')?1:0;
  walking=T.MathUtils.lerp(walking,targetWalk,1-Math.exp(-delta*12));if(walking<.001)walking=0;
  const wantWave=!k&&!moving&&(greeting>0||previewClip==='Wave');greetingWeight=T.MathUtils.lerp(greetingWeight,wantWave?1:0,1-Math.exp(-delta*12));if(greetingWeight<.001)greetingWeight=0;
  if(k!==lastKind){if(activityClip)actions.get(activityClip)?.reset().play();lastKind=k;}
  // Navigation owns translation. Drive the in-place clips by distance, including partial frames on arrival.
  const fast=!!travel?.trot&&!!targetWalk;
  if(targetWalk&&!wasMoving&&walking<.15){walk.time=0;trot.time=0;running=Number(fast);}
  else if(targetWalk&&fast!==wasTrotting){
   const phase=(wasTrotting?trot.time/trot.getClip().duration+.2125:walk.time/walk.getClip().duration);
   if(fast)trot.time=((phase+.7875)%1)*trot.getClip().duration;
   else walk.time=(phase%1)*walk.getClip().duration;
  }
  if(targetWalk)running=T.MathUtils.damp(running,Number(fast),16,delta);
  wasMoving=!!targetWalk;wasTrotting=fast;
  const speed=travel&&delta>0?travel.distance/delta:0;
  for(const [name,action]of actions){
   let amount=0,rate=soft;
   if(name==='Idle')amount=(1-b)*(1-walking)*(1-greetingWeight);
   if(name==='Walk'||name==='Trot'){
    const isTrot=name==='Trot';
    amount=(1-b)*walking*(isTrot?running:1-running);
    rate=travel?Math.min(isTrot?1.5:1.85,speed*action.getClip().duration/(isTrot?trotStride:walkStride)):1;
   }
   if(name==='Wave')amount=(1-b)*(1-walking)*greetingWeight;
   if(name===activityClip)amount=b;
   action.setEffectiveWeight(amount);action.setEffectiveTimeScale(rate);
  }
  mixer.update(delta);
  activeName=activityClip&&b>.5?activityClip:greetingWeight>.5?'Wave':walking>.5?(running>.5?'Trot':'Walk'):'Idle';
  body.position.y=0;root.updateMatrixWorld(true);for(const s of skeletons)s.update();
  // Anchors are actual support surfaces: feet on floors, pelvis on seats, back on mattress.
  const footY=minY(footSamples);
  const ground=.006-footY+Math.max(0,footY)*walking*running*(1-b);
  let support=ground;if(k==='sit'||k==='eat'||k==='swing')support=T.MathUtils.lerp(ground,-minY(seatSamples)+.008,b);
  if(k==='sleep')support=T.MathUtils.lerp(ground,-minY(backSamples)+.008,b);
  body.position.y=support;sleepSupport=k==='sleep'?support:0;sleepEyes=k==='sleep'&&b>.7;
  food.visible=spoon.visible=k==='eat'&&b>.1;cloth.visible=k==='fold'&&b>.1;
  if(food.visible){
   const orientation=model.getWorldQuaternion(new T.Quaternion()),parent=bones.get('HandL')!.getWorldQuaternion(new T.Quaternion());food.quaternion.copy(parent.invert().multiply(orientation));
   root.updateMatrixWorld(true);
   const lift=(1-Math.cos(actions.get('Eat')!.time/3.2*Math.PI*2))*.5,mouth=bones.get('Head')!.localToWorld(new T.Vector3(0,.04,.23)),rice=food.localToWorld(new T.Vector3(0,.03,0));
   spoon.lookAt(rice.lerp(mouth,lift));
  }
  clothLeft.rotation.z=Math.max(0,Math.sin(pose.time*2))*1.2*b;clothRight.rotation.z=-Math.max(0,Math.sin(pose.time*2+.3))*1.2*b;
  fpFood.visible=fpSpoon.visible=food.visible;fpCloth.visible=cloth.visible;fpSpoon.position.y=-.17+Math.sin(pose.time/3.2*Math.PI*2)*.07*b;const step=running>.5?trot:walk;
  fp.position.y=moving?Math.sin(step.time/step.getClip().duration*Math.PI*4)*.008*soft:0;
  const fpRight=fp.getObjectByName('first-person-palm-R');if(fpRight){fpRight.rotation.z=-greetingWeight*(.25+Math.sin(time*8)*.12);fpRight.position.y=-.24+greetingWeight*.12;}
  root.updateMatrixWorld(true);for(const s of skeletons)s.update();localBox.makeEmpty();for(const {mesh,index:i}of boundsSamples){v.fromBufferAttribute(mesh.geometry.getAttribute('position'),i);mesh.applyBoneTransform(i,v);mesh.localToWorld(v);root.worldToLocal(v);localBox.expandByPoint(v);}localBox.expandByScalar(.025);
 }
 function setOpacity(value:number){if(Math.abs(value-opacity)<.002)return;opacity=value;for(const m of materials){const fade=value<.999;if(m.transparent!==fade){m.transparent=fade;m.depthWrite=!fade;m.needsUpdate=true;}m.opacity=value;}}
 function faceCamera(camera:T.Camera){const at=root.getWorldPosition(new T.Vector3()),eye=camera.getWorldPosition(new T.Vector3());viewAngle=Math.atan2(eye.x-at.x,eye.z-at.z)-root.rotation.y;}
 function dispose(){mixer.stopAllAction();mixer.uncacheRoot(model);for(const s of skeletons)s.dispose();for(const g of geometries)g.dispose();for(const m of materials)m.dispose();for(const t of textures.values())t.dispose();}
 function joint(name:string){const bone=bones.get(name);return bone?new T.Euler().setFromQuaternion(bone.quaternion).toArray().slice(0,3):[0,0,0];}
 function contacts(){return{feet:minY(footSamples)+body.position.y,seat:minY(seatSamples)+body.position.y,back:minY(backSamples)+body.position.y};}
 function spoonToMouth(){return food.visible?cup.getWorldPosition(new T.Vector3()).distanceTo(bones.get('Head')!.localToWorld(new T.Vector3(0,.04,.23))):null;}
 const idle:ActivityPose={kind:null,blend:0,time:0,phase:'idle',spec:null,id:null};animate(0,false,idle,false);
 return{root,fp,animate,faceCamera,setOpacity,dispose,bounds:()=>localBox.clone().applyMatrix4(root.matrixWorld),wave:()=>{greeting=2.4;actions.get('Wave')?.reset();},setPreviewClip:(name:string|null)=>{previewClip=name&&actions.has(name)?name:null;},joints:()=>({representation:'koibunny-33-walk-v2',walkPhase:walk.time,trotPhase:trot.time,walking,running,modelURL:MODEL_URL,clip:activeName,clips:[...actions.keys()],bones:bones.size,textureMapping:'original-UV-embedded-JPEG',skinRepairs:[],sleepSupport,sleepEyes,viewAngle,opacity,food:food.visible,spoonToMouth:spoonToMouth(),cloth:cloth.visible,clothFold:clothLeft.rotation.z,earL:joint('EarL'),earR:joint('EarR'),armL:joint('UpperArmL')[0],armR:joint('UpperArmR')[0],legL:joint('UpperLegL')[0],legR:joint('UpperLegR')[0],bodyX:joint('Root')[0],bodyZ:joint('Root')[2],contacts:contacts(),supportLocalY:body.position.y,bounds:localBox.min.toArray().concat(localBox.max.toArray())})};
}
