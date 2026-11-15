import * as T from 'three';
import {GLTFLoader,type GLTF} from 'three/addons/loaders/GLTFLoader.js';
import {clone as cloneSkeleton} from 'three/addons/utils/SkeletonUtils.js';
import type {ActivityPose} from './activity';
import {correctedSkinMaterial,repairSkin} from './skin-repair';

const MODEL_URL='./models/koibunny-repaired-v1.glb';
let template:GLTF|null=null,reference:T.Texture|null=null,pending:Promise<void>|null=null;
export function preloadBunnyAssets(){
 return pending??=Promise.all([new GLTFLoader().loadAsync(MODEL_URL),new T.TextureLoader().loadAsync('./art/koibunny-ip-reference.png')]).then(([gltf,texture])=>{template=gltf;reference=texture;reference.colorSpace=T.SRGBColorSpace;reference.magFilter=T.NearestFilter;reference.minFilter=T.LinearMipmapLinearFilter;}).catch(error=>{pending=null;throw error;});
}
export function createBunny(){
 if(!template)throw Error('用户提供的锦鲤兔模型尚未载入');
 const root=new T.Group(),body=new T.Group(),model=cloneSkeleton(template.scene);
 root.name='koibunny-user-GLB';root.add(body);body.add(model);
 const sleepUniform={value:0};
 const textures=new Map<T.Texture,T.Texture>(),geometries=new Set<T.BufferGeometry>(),materials=new Set<T.Material>(),skeletons=new Set<T.Skeleton>();
 const bones=new Map<string,T.Bone>(),rest=new Map<string,{q:T.Quaternion;p:T.Vector3;parent:T.Quaternion}>();
 const hidden:T.Mesh[]=[],openEyes:T.Object3D[]=[],closedEyes:T.Object3D[]=[],skinRepairs:ReturnType<typeof repairSkin>[]=[];let sourceMesh:T.SkinnedMesh|null=null;const paintTexture=reference!.clone();textures.set(reference!,paintTexture);
 model.traverse(o=>{
  if(o instanceof T.Bone)bones.set(o.name,o);
  if(o.name.startsWith('Eye_Open_'))openEyes.push(o);
  if(o.name.startsWith('Eye_Closed_')){closedEyes.push(o);o.visible=false;}
  if(!(o instanceof T.Mesh))return;
  o.geometry=o.geometry.clone();geometries.add(o.geometry);o.castShadow=true;o.receiveShadow=true;
  // Materials and GPU textures belong to this instance; the decoded source remains reusable.
  const own=(m:T.Material)=>{if(m.name.startsWith('Body')&&o instanceof T.SkinnedMesh){skinRepairs.push(repairSkin(o));const fixed=correctedSkinMaterial(paintTexture,sleepUniform);materials.add(fixed);return fixed;}const c=m.name.startsWith('Rump_')?new T.MeshLambertMaterial({color:'#ed8e39'}):m.clone();materials.add(c);for(const key of Object.keys(c)){const value=(c as unknown as Record<string,unknown>)[key];if(value instanceof T.Texture){if(!textures.has(value))textures.set(value,value.clone());(c as unknown as Record<string,unknown>)[key]=textures.get(value)!;}}return c;};
  o.material=Array.isArray(o.material)?o.material.map(own):own(o.material);
  const all=Array.isArray(o.material)?o.material:[o.material];
  if(all.some(m=>m.name==='Outline')){o.visible=false;hidden.push(o);}else if(o instanceof T.SkinnedMesh&&o.name!=='Head_Rounded_IP'&&all.some(m=>m.name==='IP-corrected-continuous-surface'))sourceMesh=o;
  if(o instanceof T.SkinnedMesh){skeletons.add(o.skeleton);o.frustumCulled=false;}
 });
 model.updateMatrixWorld(true);
 for(const [name,bone]of bones){const parent=new T.Quaternion();bone.parent?.getWorldQuaternion(parent);rest.set(name,{q:bone.quaternion.clone(),p:bone.position.clone(),parent});}
 const mixer=new T.AnimationMixer(model),actions=new Map<string,T.AnimationAction>();
 for(const clip of template.animations)actions.set(clip.name,mixer.clipAction(clip));
 let active:T.AnimationAction|null=null,activeName='',previewClip:string|null=null,opacity=1,time=0,viewAngle=0,sleepEyes=false;
 function selectClip(name:string){const next=actions.get(name)||actions.get('Idle')!;if(next===active)return;next.reset().setEffectiveWeight(1).setEffectiveTimeScale(1).play();if(active)active.crossFadeTo(next,.22,false);active=next;activeName=name;}
 selectClip('Idle');mixer.update(0);
 function rotate(name:string,x=0,y=0,z=0){const bone=bones.get(name),r=rest.get(name);if(!bone||!r)return;const delta=new T.Quaternion().setFromEuler(new T.Euler(x,y,z));delta.premultiply(r.parent.clone().invert()).multiply(r.parent);bone.quaternion.premultiply(delta);}
 function delta(name:string){const bone=bones.get(name),r=rest.get(name);if(!bone||!r)return [0,0,0];const q=bone.quaternion.clone().multiply(r.q.clone().invert()).premultiply(r.parent).multiply(r.parent.clone().invert()),e=new T.Euler().setFromQuaternion(q);return [e.x,e.y,e.z];}
 function ownedMesh(geometry:T.BufferGeometry,material:T.Material,parent:T.Object3D){geometries.add(geometry);materials.add(material);const mesh=new T.Mesh(geometry,material);parent.add(mesh);return mesh;}
 const cream=new T.MeshLambertMaterial({color:'#fff3de'}),orange=new T.MeshLambertMaterial({color:'#f5a044'}),blue=new T.MeshLambertMaterial({color:'#337f9f'});
  const fp=new T.Group();fp.name='first-person-source-model-hands';fp.visible=false;
 // Extract actual rigged hands/forearms with their original UVs for first-person use.
 function handGeometry(mesh:T.SkinnedMesh,side:'L'|'R'){
  const geo=mesh.geometry,skin=geo.getAttribute('skinIndex'),weights=geo.getAttribute('skinWeight'),p=geo.getAttribute('position'),n=geo.getAttribute('normal'),uv=geo.getAttribute('uv'),indices=geo.index;
  const eligible=new Set(mesh.skeleton.bones.map((b,i)=>b.name===`Hand${side}`||b.name===`ForeArm${side}`?i:-1).filter(i=>i>=0)),selected:number[]=[],vs:number[]=[],ns:number[]=[],us:number[]=[],paintRegions:number[]=[],paintMasks:number[]=[],remap=new Map<number,number>();
  const score=(i:number)=>{let sum=0;for(let j=0;j<4;j++)if(eligible.has(skin.getComponent(i,j)))sum+=weights.getComponent(i,j);return sum;};
  for(let i=0;i<(indices?.count??p.count);i+=3){const tri=[0,1,2].map(j=>indices?indices.getX(i+j):i+j);if(!tri.every(v=>score(v)>.35))continue;for(const v of tri){if(!remap.has(v)){remap.set(v,remap.size);vs.push(p.getX(v),p.getY(v),p.getZ(v));ns.push(n.getX(v),n.getY(v),n.getZ(v));us.push(uv.getX(v),uv.getY(v));paintRegions.push(geo.getAttribute('paintRegion').getX(v));for(let k=0;k<4;k++)paintMasks.push(geo.getAttribute('paintMasks').getComponent(v,k));}selected.push(remap.get(v)!);}}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(vs,3));g.setAttribute('paintPosition',new T.Float32BufferAttribute(vs,3));g.setAttribute('paintRegion',new T.Float32BufferAttribute(paintRegions,1));g.setAttribute('paintMasks',new T.Float32BufferAttribute(paintMasks,4));g.setAttribute('paintLining',new T.Float32BufferAttribute(new Float32Array(vs.length/3*2),2));g.setAttribute('normal',new T.Float32BufferAttribute(ns,3));g.setAttribute('uv',new T.Float32BufferAttribute(us,2));g.setIndex(selected);g.computeBoundingBox();const center=g.boundingBox!.getCenter(new T.Vector3()),size=g.boundingBox!.getSize(new T.Vector3());g.translate(-center.x,-center.y,-center.z);g.scale(.22/Math.max(size.x,size.y,size.z,.001),.22/Math.max(size.x,size.y,size.z,.001),.22/Math.max(size.x,size.y,size.z,.001));return g;
 }
 if(sourceMesh){const source:T.SkinnedMesh=sourceMesh;for(const side of ['L','R'] as const){const m=ownedMesh(handGeometry(source,side),(Array.isArray(source.material)?source.material[0]:source.material),fp);m.position.set(side==='L'?-.29:.29,-.28,-.52);m.rotation.set(-.25,0,Math.PI);m.castShadow=false;}}
 // Props remain independent of the imported mesh and do not alter the user's GLB.
 const food=new T.Group(),spoon=new T.Group(),cloth=new T.Group();body.add(food,spoon,cloth);food.position.set(-.13,.61,.42);spoon.position.set(.20,.68,.44);cloth.position.set(0,.62,.43);
 const bowl=ownedMesh(new T.SphereGeometry(.13,16,10),cream,food);bowl.scale.set(1,.45,1);const rice=ownedMesh(new T.SphereGeometry(.105,16,8),orange,food);rice.scale.y=.22;rice.position.y=.05;
 const handle=ownedMesh(new T.BoxGeometry(.025,.025,.20),blue,spoon);handle.position.z=.07;const cup=ownedMesh(new T.SphereGeometry(.04,12,8),cream,spoon);cup.scale.y=.3;cup.position.z=.19;
 const clothLeft=ownedMesh(new T.BoxGeometry(.30,.025,.32),blue,cloth),clothRight=ownedMesh(new T.BoxGeometry(.30,.025,.32),blue,cloth);clothLeft.position.x=-.15;clothRight.position.x=.15;
 const fpFood=food.clone(true),fpSpoon=spoon.clone(true),fpCloth=cloth.clone(true);fp.add(fpFood,fpSpoon,fpCloth);fpFood.position.set(-.14,-.28,-.52);fpSpoon.position.set(.23,-.15,-.6);fpCloth.position.set(0,-.3,-.65);
 food.visible=spoon.visible=cloth.visible=fpFood.visible=fpSpoon.visible=fpCloth.visible=false;
 let sleepSupport=0;
 const supportPoints:number[]=[];if(sourceMesh){const p=(sourceMesh as T.SkinnedMesh).geometry.getAttribute('position');for(let i=0;i<p.count;i+=8)if(p.getY(i)>.32&&p.getY(i)<.85&&p.getZ(i)<.015&&Math.abs(p.getX(i))<.23)supportPoints.push(i);}
 function animate(dt:number,moving:boolean,pose:ActivityPose,reducedMotion:boolean){
  time+=dt;const k=pose.kind,b=pose.blend,t=pose.time,sitting=k==='sit'||k==='eat'||k==='swing',soft=reducedMotion?.35:1;
  for(const [name,bone]of bones){const r=rest.get(name)!;bone.quaternion.copy(r.q);bone.position.copy(r.p);}selectClip(k?'Idle':previewClip??(moving?'Walk':'Idle'));mixer.update(dt*(reducedMotion?.35:1));
  // Resting poses have their own stable support; idle root bobs must not lift them off furniture.
  if(k==='sleep'||sitting)for(const [name,bone]of bones){const r=rest.get(name)!;bone.quaternion.copy(r.q);bone.position.copy(r.p);}
  // Mixer resets the source pose each frame before additive villa activities.
  for(const side of ['L','R'])for(const [i,prefix]of ['Ear','EarMid','EarTip'].entries()){const name=prefix+side,bone=bones.get(name),r=rest.get(name);if(bone&&r){bone.quaternion.copy(r.q);bone.position.copy(r.p);const phase=time*(moving?7:1.7)-i*.58,amplitude=(moving?.070:.018)*(reducedMotion?.3:1)*(k==='sleep'?0:1);rotate(name,Math.sin(phase)*amplitude*.45,0,(side==='L'?1:-1)*Math.sin(phase+.4)*amplitude);}}
  if(sitting){rotate('UpperLegL',-1.35*b);rotate('UpperLegR',-1.35*b);rotate('UpperArmL',-.35*b);rotate('UpperArmR',-.35*b);}
  if(k==='eat'){rotate('UpperArmL',-.65*b);rotate('UpperArmR',(-1.0+Math.sin(t*3.2)*.22*soft)*b);rotate('ForeArmR',-.35*b);}
  if(k==='stretch'){const lift=(1.3+Math.sin(t*2.2)*.25*soft)*b;rotate('UpperArmL',0,0,lift);rotate('UpperArmR',0,0,-lift);rotate('UpperLegL',0,0,-.10*b);rotate('UpperLegR',0,0,.10*b);}
  if(k==='sleep')for(const [name,dz]of [['Neck',.34],['Tail',.18]] as const){const bone=bones.get(name),r=rest.get(name);if(bone&&r)bone.position.add(new T.Vector3(0,0,dz*b).applyQuaternion(r.parent.clone().invert()));}
  if(k==='wash'||k==='fold'){rotate('UpperArmL',-1.0*b,0,.22*b);rotate('UpperArmR',-1.0*b,0,-.22*b);}
  body.rotation.set(k==='sleep'?-Math.PI/2*b:0,0,k==='stretch'?Math.sin(t*2)*.08*b*soft:0);body.position.y=0;sleepSupport=0;
  if(k==='sleep'&&sourceMesh){root.updateMatrixWorld(true);const mesh=sourceMesh as T.SkinnedMesh,p=mesh.geometry.getAttribute('position'),v=new T.Vector3();mesh.skeleton.update();let min=Infinity;for(const i of supportPoints){v.fromBufferAttribute(p,i);mesh.applyBoneTransform(i,v);mesh.localToWorld(v);body.parent!.worldToLocal(v);min=Math.min(min,v.y);}sleepSupport=Number.isFinite(min)?Math.max(0,-min+.008):0;body.position.y=sleepSupport*b;}
  food.visible=spoon.visible=k==='eat'&&b>.2;cloth.visible=k==='fold'&&b>.2;spoon.rotation.x=Math.sin(t*3.2)*.35*b*soft;clothLeft.rotation.z=Math.max(0,Math.sin(t*3))*1.5*b;clothRight.rotation.z=-Math.max(0,Math.sin(t*3+1))*1.5*b;
  fpFood.visible=fpSpoon.visible=food.visible;fpCloth.visible=cloth.visible;fp.position.y=moving?Math.sin(time*9)*.012*soft:0;fpSpoon.rotation.x=spoon.rotation.x;fpCloth.children[0].rotation.z=clothLeft.rotation.z;fpCloth.children[1].rotation.z=clothRight.rotation.z;
  sleepEyes=k==='sleep'&&b>.7;sleepUniform.value=sleepEyes?1:0;for(const o of openEyes)o.visible=!sleepEyes;for(const o of closedEyes)o.visible=sleepEyes;
 }
 const fadeMats=new Set<T.Material>();for(const group of [root,fp])group.traverse(o=>{if(o instanceof T.Mesh)for(const m of Array.isArray(o.material)?o.material:[o.material])fadeMats.add(m);});
 function setOpacity(value:number){if(Math.abs(value-opacity)<.002)return;opacity=value;for(const m of fadeMats){const fade=value<.999;if(m.transparent!==fade){m.transparent=fade;m.depthWrite=!fade;m.needsUpdate=true;}m.opacity=value;}}
 function faceCamera(camera:T.Camera){const p=camera.getWorldPosition(new T.Vector3()),at=root.getWorldPosition(new T.Vector3()),a=Math.atan2(p.x-at.x,p.z-at.z)-root.rotation.y;viewAngle=Math.atan2(Math.sin(a),Math.cos(a));}
 function dispose(){mixer.stopAllAction();mixer.uncacheRoot(model);for(const s of skeletons)s.dispose();for(const g of geometries)g.dispose();for(const m of materials)m.dispose();for(const t of textures.values())t.dispose();}
 function bounds(){root.updateMatrixWorld(true);const box=new T.Box3(),v=new T.Vector3();model.traverse(o=>{if(!(o instanceof T.SkinnedMesh))return;o.skeleton.update();const p=o.geometry.getAttribute('position');for(let i=0;i<p.count;i+=24){v.fromBufferAttribute(p,i);o.applyBoneTransform(i,v);o.localToWorld(v);box.expandByPoint(v);}});return box.expandByScalar(.045);}
 return {root,fp,animate,faceCamera,setOpacity,dispose,bounds,setPreviewClip:(clip:string|null)=>{previewClip=clip&&actions.has(clip)?clip:null;},joints:()=>({representation:'user-rigged-GLB',modelURL:MODEL_URL,clip:activeName,clips:[...actions.keys()],bones:bones.size,skinRepairs,textureMapping:'repaired-bind-space',tail:'restored-source-v1',sleepSupport,viewAngle,earL:delta('EarL'),earR:delta('EarR'),armL:delta('UpperArmL')[0],armR:delta('UpperArmR')[0],legL:delta('UpperLegL')[0],legR:delta('UpperLegR')[0],bodyX:body.rotation.x,bodyZ:body.rotation.z,opacity,food:food.visible,cloth:cloth.visible,clothFold:clothLeft.rotation.z,sleepEyes})};
}
