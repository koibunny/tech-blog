import * as T from 'three';
import {LAWN_RADIUS,PANORAMA_RADIUS,SHORE,onMainland} from './garden-layout';
// A single cut-off disc replaces the overlapping lawns and their rectangular seams.
export function createMeadow(root:T.Group,texture:T.Texture){
 const shape=new T.Shape(),theta=Math.asin(-SHORE/LAWN_RADIUS);
 shape.absarc(0,0,LAWN_RADIUS,theta,Math.PI-theta,true);
 shape.closePath();
 const geometry=new T.ShapeGeometry(shape,192);
 geometry.rotateX(-Math.PI/2);
 const turf=texture.clone();turf.repeat.set(.5,.5);turf.needsUpdate=true;
 const material=new T.MeshLambertMaterial({map:turf});
 // Broad irregular colour variation breaks up repetition across the open field.
 material.onBeforeCompile=shader=>{
  shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
   #include <map_fragment>
   vec2 p=vMapUv;
   float m=sin(.77*p.x+.32*p.y)*cos(.91*p.y)+.5*sin(1.9*p.y-.5*p.x);
   diffuseColor.rgb*=1.+vec3(.105,.058,-.08)*m;
  `);
 };
 const meadow=new T.Mesh(geometry,material);
 meadow.position.y=-.02;meadow.name='Lakeside meadow';meadow.userData.level=0;meadow.receiveShadow=true;
 root.add(meadow);
 const rim=new T.ExtrudeGeometry(shape,{depth:.24,bevelEnabled:false,curveSegments:192});
 rim.rotateX(-Math.PI/2);
 const edge=new T.Mesh(rim,new T.MeshLambertMaterial({color:'#caa46b'}));edge.position.y=-.272;
 root.add(edge);
 addWildflowers(root);
 return meadow;
}
// Scattered clumps beyond the planted beds are soft ground cover, drawn in two batches.
function addWildflowers(root:T.Group){
 let state=713;
 const rand=()=>{state=(Math.imul(1664525,state)+1013904223)>>>0;return state/4294967296};
 const greens:T.Matrix4[]=[],flowers:T.Matrix4[]=[],dummy=new T.Object3D();
 for(let i=0;i<870;i++){
  const x=(rand()*2-1)*LAWN_RADIUS,z=SHORE+rand()*(LAWN_RADIUS-SHORE);
  if(!onMainland(x,z,3.6)||Math.abs(x)<26&&z<36||Math.hypot(x-32,z-32)<12)continue;
  for(let j=0;j<10;j++){
   const u=x+(rand()-.5)*5,v=z+(rand()-.5)*3,h=.09+rand()*.18;
   dummy.position.set(u,-.024,v);dummy.rotation.set(0,rand()*Math.PI,0);
   dummy.scale.set(.105,h,.07);dummy.updateMatrix();greens.push(dummy.matrix.clone());
   if(j%3===1){
    dummy.position.y=h-.035;dummy.scale.set(.078,.038,.076);dummy.updateMatrix();
    flowers.push(dummy.matrix.clone());
   }
  }
 }
 function scatter(geo:T.BufferGeometry,items:T.Matrix4[],palette:string[]){
  const mesh=new T.InstancedMesh(geo,new T.MeshLambertMaterial({side:T.DoubleSide}),items.length);
  items.forEach((m,i)=>{mesh.setMatrixAt(i,m);mesh.setColorAt(i,new T.Color(palette[i%palette.length]))});
  mesh.receiveShadow=true;mesh.name='Meadow flowers';root.add(mesh);
 }
 const blades=new T.BufferGeometry();
 blades.setAttribute('position',new T.Float32BufferAttribute([
  -.18,0,0, .18,0,0, -.08,1,.02,
   0,0,-.17, 0,0,.17, .92,.7,.6,
   .05,0,-.25, .05,0,.18, -.95,.59,-.42,
   -.12,0,-.12, .24,0,.11, .22,.71,-1.1
 ],3));
 blades.computeVertexNormals();
 scatter(blades,greens,['#5c933d','#75a63d','#649535']);
 scatter(new T.OctahedronGeometry(1),flowers,['#fffbdc','#ffca57','#fff3ce','#fff7f2']);
}
// The walkable scene remains 3D. Only the unreachable distant vista is painted.
export function createLandscape(root:T.Group){
 const map=new T.TextureLoader().load('./art/lakeside-panorama-v1.webp',()=>{document.body.dataset.lakeReady='true'});map.colorSpace=T.SRGBColorSpace;map.magFilter=T.NearestFilter;map.minFilter=T.LinearMipmapLinearFilter;map.wrapS=T.RepeatWrapping;map.repeat.x=3;
 const geometry=new T.CylinderGeometry(PANORAMA_RADIUS,PANORAMA_RADIUS,86,128,1,true);
 const material=new T.MeshBasicMaterial({map,side:T.BackSide,fog:false,toneMapped:false,transparent:true,depthWrite:false});
 material.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <alphamap_fragment>','#include <alphamap_fragment>\ndiffuseColor.a*=smoothstep(0.,.035,vMapUv.y)*(1.-smoothstep(.91,1.,vMapUv.y));');};
 material.customProgramCacheKey=()=> 'pixel-distant-lakeside-v1';
 const panorama=new T.Mesh(geometry,material);panorama.name='painted-distant-lake-mountain-forest';panorama.position.y=21;panorama.rotation.y=.25;panorama.renderOrder=-2;root.add(panorama);
 // The vista is at infinity. Following the camera prevents the far lawn clipping it.
 return {panorama,stats:{kind:'painted-360-panorama-with-3D-near-trees',asset:'art/lakeside-panorama-v1.webp',radius:PANORAMA_RADIUS,repeat:3,oldBallMountains:0},dispose:()=>{geometry.dispose();material.dispose();map.dispose();}};
}
