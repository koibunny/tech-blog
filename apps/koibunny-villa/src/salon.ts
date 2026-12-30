import {tr} from './i18n';
import * as T from 'three';
import {loadFurniture} from './load-furniture';
import type {Hotspot} from './world';
import './salon.css';
export function installSalon(root:T.Group,legacy:T.Group,spots:Hotspot[],lamp:T.PointLight){
 const seat=spots.find(s=>s.id==='sofa')!;
 let kit:T.Group|undefined,shade:T.MeshStandardMaterial|undefined,ready=false,disposed=false,lit=false,modern=false;
 const button=document.querySelector<HTMLButtonElement>('#compare')!;
 const title=document.querySelector<HTMLElement>('#variant')!;
 const url=new URLSearchParams(location.search);
 const floor=new T.Group();floor.name='Soft contacts';root.add(floor);
 const shadowCanvas=document.createElement('canvas');shadowCanvas.width=shadowCanvas.height=128;
 const ctx=shadowCanvas.getContext('2d')!;
 const ramp=ctx.createRadialGradient(64,64,2,64,64,64);
 ramp.addColorStop(0,'#58250572');ramp.addColorStop(.53,'#5e311851');ramp.addColorStop(1,'#67462000');
 ctx.fillStyle=ramp;ctx.fillRect(0,0,128,128);
 const shadowMap=new T.CanvasTexture(shadowCanvas);shadowMap.colorSpace=T.SRGBColorSpace;
 const mat=new T.MeshBasicMaterial({map:shadowMap,transparent:true,depthWrite:false});
 const plane=new T.PlaneGeometry(1,1);
 const stamps=[[-3.2,-7.8,.95,.78,.042],[-13.2,-6.3,1.15,4.9,.041],[-7.7,-7.15,5.4,2.18,.069],[-9.3,-5.75,1.97,3.7,.069],[-6.5,-3.7,3.32,1.92,.069],[-6.49,-3.64,.96,.67,.716],[-5.66,-3.98,.51,.45,.716],[-7.22,-3.48,.48,.44,.716]];
 const bunnyShadow=new T.Mesh(plane,mat);bunnyShadow.rotation.x=-Math.PI/2;bunnyShadow.scale.set(1.15,.78,1);floor.add(bunnyShadow);
 function contact(at:T.Vector3,visible:boolean,blend:number){
  bunnyShadow.visible=visible&&blend<.15;
  const rug=Math.abs(at.x+7)<3.25&&Math.abs(at.z+4.6)<2.75;
  bunnyShadow.position.set(at.x,rug?.072:.044,at.z);
 }
 const o=new T.InstancedMesh(plane,mat,stamps.length);
 stamps.forEach(([x,z,w,d,y],i)=>o.setMatrixAt(i,new T.Matrix4().makeRotationX(-Math.PI/2).scale(new T.Vector3(w,d,1)).setPosition(x,y,z)));
 o.computeBoundingSphere();floor.add(o);floor.visible=false;
 let seatY=.86;
 function light(on:boolean){lit=on;lamp.intensity=on?(modern?7:4):0;if(shade){shade.emissive.set('#ffbd59');shade.emissiveIntensity=lit?1.75:0}}
 function choose(use:boolean){
  modern=use&&ready;legacy.visible=!modern;floor.visible=modern;if(kit)kit.visible=modern;
  seat.activity!.anchor=modern?[-7.10,seatY,-6.69]:[-7.10,.87,-6.75];
  title.textContent=modern?tr('临湖全屋  /  新版'):tr('临湖全屋  /  原版');
  button.textContent=modern?tr('看原版'):tr('看新版');
  button.setAttribute('aria-pressed',String(modern));light(lit);
 }
 button.disabled=true;button.textContent=tr('布置中…');title.textContent=tr('临湖客厅');
 function free(group:T.Group){
  const tex=new Set<T.Texture>();
  group.traverse(m=>{if(m instanceof T.Mesh){m.geometry.dispose();for(const a of (Array.isArray(m.material)?m.material:[m.material])){for(const t of Object.values(a))if(t instanceof T.Texture)tex.add(t);a.dispose()}}});
  tex.forEach(t=>{t.dispose();(t.image as ImageBitmap|null)?.close?.()});
 }
 async function load(refresh:()=>void){
  try{
   const model=await loadFurniture('salon',()=>disposed);
   if(disposed){free(model.scene);return}
   kit=model.scene;kit.name='Lakeside salon';kit.updateMatrixWorld(true);
   let found=false;
   kit.traverse(o=>{if(o instanceof T.Mesh){
    o.castShadow=true;o.receiveShadow=true;
    if(o.material.name==='Lantern')shade=o.material;
    if(o.name.includes('sofa')){
     const h=new T.Raycaster(new T.Vector3(-7.1,2,-6.69),new T.Vector3(0,-1,0)).intersectObject(o)[0];
     if(!h||h.point.y<.65||h.point.y>1.04)throw Error('请核对座高');
     seatY=h.point.y;found=true;
     o.material.map.anisotropy=4;
     o.material.emissiveMap=o.material.map;o.material.emissive.setRGB(.095,.19,.22);
     o.material.color.setRGB(1.04,1.25,1.15);
    }
   }});
   if(!found||!shade)throw Error('家具模块不完整');
   root.add(kit);ready=true;button.disabled=false;choose(url.get('room')!=='old');refresh();
   button.onclick=()=>{choose(!modern);refresh()};
  }catch(err){if(disposed)return;console.warn('客厅升级包暂不可用',err);choose(false);button.textContent=tr('重载家具');button.disabled=false;button.onclick=()=>{button.disabled=true;void load(refresh)}}
 }
 return {load,light,contact,dispose(){disposed=true;button.onclick=null;if(kit){root.remove(kit);free(kit)}o.dispose()},get modern(){return modern},get ready(){return ready},get seatY(){return seatY}};
}
