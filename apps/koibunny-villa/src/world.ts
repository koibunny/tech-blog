import {tr} from './i18n';
import {makeFittings} from './fittings';
import * as T from 'three';
import {installSalon} from './salon';
import { makeTextures,random,resetRandom,type Surface } from './textures';
import type { Block,Point } from './navigation';
import {type Level} from './floors';
import {DESIGN_HEIGHTS as HEIGHTS,HEIGHTS as WORLD_HEIGHTS,raiseY,levelOffset,STOREY_FACTOR} from './storeys';
import {createHeightBuild} from './height-build';
import {createRoofSwing} from './roof-swing';
import {createGarden} from './garden-art';
import {createVillaExterior} from './villa';
import {offshore} from './garden-layout';
import {addLakeLights} from './lake-lights';
import {createWater} from './water';
import {makeWindowMaterials} from './glass';
import {createDetails} from './details';
import {createDoors} from './doors';
import {createLighting} from './lighting';
import {addRefinements} from './refinements';
import {createLandscape,createMeadow} from './landscape';
import {createDuvet} from './duvet';
import {addRoofGarden} from './roof-garden';
import {addEntryPavilion} from './entry-pavilion';
import {createLakeside} from './lakeside';
import {createLabBuilding} from './lab-architecture';
import type {ActivitySpec,ActivityKind} from './activity';
export interface Hotspot{id:string;label:string;at:T.Vector3;approach:Point;level:Level;labFloorId?:string;activity?:ActivitySpec;kind:'album'|'tv'|'lamp'|'bench'|'guide'|'articles'|'projects'|'skills'|'life'|'door'|'lab'|'lift'|'city'}
export function buildWorld(scene:T.Scene){
 resetRandom();
 const heightBuild=createHeightBuild(),blocks=heightBuild.blocks,occluders=heightBuild.occluders;const root=new T.Group();scene.add(root);const textures=makeTextures(),materials=new Map<string,T.MeshLambertMaterial>(),batches=new Map<T.Material,T.Matrix4[]>(),pickFloors:T.Mesh[]=[],pickObjects:T.Mesh[]=[],hotspots:Hotspot[]=[],unique:T.Object3D[]=[];
 const material=(color:string,surface?:Surface)=>{const key=color+surface;let m=materials.get(key);if(!m){m=new T.MeshLambertMaterial({color,map:surface?textures[surface]:null});materials.set(key,m);}return m;};
 const fits=makeFittings(root,heightBuild.transform);const legacy=new T.Group();root.add(legacy);legacy.name='Classic salon';
 let classic=false;
 const localBatches=new Map<T.Material,T.Matrix4[]>();
 const oldDetail=createDetails(legacy,heightBuild.transform);
 const details=createDetails(root,heightBuild.transform);
 let counterPlantBounds=new T.Box3();let counterTopBounds=new T.Box3();let skillPlantBounds=new T.Box3();
 const soft=(w:number,h:number,d:number,x:number,y:number,z:number,color:string,surface?:Surface)=>(classic?oldDetail:fits.part?.detail??details).shape('soft',material(color,surface),w,h,d,x,y,z);
 const foliage=(w:number,h:number,d:number,x:number,y:number,z:number,color:string)=>(classic?oldDetail:fits.part?.detail??details).shape('leaf',material(color,'leaf'),w,h,d,x,y,z);
 const matrix=new T.Matrix4(),q=new T.Quaternion(),v=new T.Vector3(),scale=new T.Vector3();
 const stairRails:{flight:number;side:number;segments:number[][][]}[]=[],chairPlacements:{x:number;z:number;yaw:number;front:number[]}[]=[],balconyPots:{x:number;z:number;size:number}[]=[];
 function box(w:number,h:number,d:number,x:number,y:number,z:number,color:string,surface?:Surface,rz=0,ry=0){const m=material(color,surface);q.setFromEuler(new T.Euler(0,ry,rz));heightBuild.transform(matrix.compose(v.set(x,y,z),q,scale.set(w,h,d)));const stack=classic?localBatches:fits.part?.batch??batches;if(!stack.has(m))stack.set(m,[]);stack.get(m)!.push(matrix.clone());}
 function solid(w:number,h:number,d:number,x:number,y:number,z:number,color:string,surface?:Surface){box(w,h,d,x,y,z,color,surface);blocks.push({x,z,w,d,bottom:y-h/2,top:y+h/2});occluders.push(new T.Box3(new T.Vector3(x-w/2,y-h/2,z-d/2),new T.Vector3(x+w/2,y+h/2,z+d/2)));}
 function beam(a:number[],b:number[],width:number,color:string,surface:Surface='wood'){const from=new T.Vector3(a[0],heightBuild.y(a[1]),a[2]),to=new T.Vector3(b[0],heightBuild.y(b[1]),b[2]),direction=to.clone().sub(from),m=material(color,surface),transform=new T.Matrix4().compose(from.add(to).multiplyScalar(.5),new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),direction.clone().normalize()),new T.Vector3(width,direction.length()+.015,width));if(!batches.has(m))batches.set(m,[]);batches.get(m)!.push(transform);}
 function floor(w:number,d:number,x:number,z:number,surface:Surface,y=.025,color='#ffffff',level:Level=0){
  const tx=textures[surface].clone();tx.repeat.set(surface==='rug'?1:w/2,surface==='rug'?1:d/2);tx.needsUpdate=true;const m=surface==='water'?new T.MeshBasicMaterial({color,map:tx,toneMapped:false}):new T.MeshLambertMaterial({color,map:tx});const o=new T.Mesh(new T.PlaneGeometry(w,d),m);o.rotation.x=-Math.PI/2;o.position.set(x,levelOffset(y,level),z);o.userData.level=level;o.receiveShadow=true;(classic?legacy:root).add(o);pickFloors.push(o);unique.push(o);return o;
 }
 const invisible=new T.MeshBasicMaterial({visible:false});
 function hot(id:string,label:string,kind:Hotspot['kind'],at:[number,number,number],approach:Point,bounds:[number,number,number],level:Level=0){const point=new T.Vector3(at[0],levelOffset(at[1],level),at[2]);const h={id,label,kind,at:point,approach,level};hotspots.push(h);const proxy=new T.Mesh(new T.BoxGeometry(...bounds),invisible);proxy.position.copy(point);proxy.userData.hotspot=id;proxy.userData.level=level;root.add(proxy);pickObjects.push(proxy);unique.push(proxy);}
 const sky=new T.Mesh(new T.SphereGeometry(150,24,16),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,toneMapped:false,uniforms:{top:{value:new T.Color('#039cfb')},bottom:{value:new T.Color('#039cfb')}},vertexShader:'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform vec3 top;uniform vec3 bottom;varying vec3 p;void main(){float t=clamp(normalize(p).y*1.3,0.,1.);gl_FragColor=vec4(mix(bottom,top,t),1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}' }));root.add(sky);unique.push(sky);
 scene.fog=new T.Fog('#b9dce1',64,165);
 const hemi=new T.HemisphereLight('#e3f3ff','#b9af91',1.6);scene.add(hemi);const sun=new T.DirectionalLight('#fff0d1',2.25);sun.position.set(-24,42,22);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-38,right:38,top:35,bottom:-30,near:1,far:100});sun.shadow.bias=-.0005;sun.shadow.normalBias=.04;scene.add(sun,sun.target);
 pickFloors.push(createMeadow(root,textures.grass));
 const landscape=createLandscape(root),water=createWater(root),villa=createVillaExterior(root);
 function followView(eye:T.Vector3,at:Point,level:Level){
  villa.update(eye,at,level);
  sky.position.copy(eye);
  // Preserve the original composition close to the house, then follow long walks.
  const f=T.MathUtils.smoothstep(Math.hypot(eye.x,eye.z),25,85);
  landscape.panorama.position.set(eye.x*f,21,eye.z*f);
 }
 // Cloud silhouettes and forest ridges are painted into the distant panorama.
 heightBuild.setMode('structure');
 // Main L-shaped house: west double-height living hall, east two-storey volume.
 floor(14,16,-7,-4,'floor');floor(14,28,7,-2,'floor');floor(8,18,-18,-2,'floor');
 box(14,.45,16,-7,-.22,-4,'#ffffff','stone');box(14,.45,28,7,-.22,-2,'#ffffff','stone');box(8,.35,18,-18,-.18,-2,'#ffffff','stone');
 const timber='#e6ba8d';
 function column(x:number,z:number,h=7.4){solid(.30,h,.30,x,h/2,z,timber,'wood');box(.48,.16,.48,x,.08,z,'#b3a58e','stone');box(.42,.13,.42,x,h-.12,z,'#ffffff','wood');}
 const followObstacles:T.Box3[]=[];
 const {pane:glassMaterial,sheen:glintMaterial,reflection:glassReflection}=makeWindowMaterials();
 const doors=createDoors(root,blocks,glassMaterial),windows:Block[]=[];
 function glazing(w:number,h:number,x:number,y:number,z:number,turn=false){
  // Extend behind the structural sill and lintel instead of leaving open horizontal strips.
  let bottom=y-h/2,top=y+h/2;
  if(Math.abs(bottom-.04)<.28)bottom=-.025;else if(Math.abs(bottom-3.9)<.25)bottom=3.83;
  if(Math.abs(top-3.6)<.29)top=3.70;else if(Math.abs(top-7.4)<.29)top=7.49;
  h=top-bottom;y=(top+bottom)/2;
  const barrier={x,z,w:turn?.10:w,d:turn?w:.10,bottom:y-h/2,top:y+h/2};blocks.push(barrier);windows.push(barrier);
  // Stop the walking camera at the facade without making tour cameras collide with glass.
  followObstacles.push(new T.Box3(
   new T.Vector3(x-barrier.w/2,barrier.bottom,z-barrier.d/2),
   new T.Vector3(x+barrier.w/2,barrier.top,z+barrier.d/2)));
  // One two-sided surface prevents duplicate tint across front/back box faces.
  matrix.compose(v.set(x,y,z),q.setFromAxisAngle(new T.Vector3(0,1,0),turn?Math.PI/2:0),scale.set(w,h,1));
  if(!batches.has(glassMaterial))batches.set(glassMaterial,[]);batches.get(glassMaterial)!.push(heightBuild.transform(matrix).clone());
  const mark=(u:number,dy:number,ww:number,hh:number)=>{matrix.compose(v.set(x+(turn?0:u),y+dy,z+(turn?u:0)),new T.Quaternion(),scale.set(turn?.014:ww,hh,turn?ww:.014));if(!batches.has(glintMaterial))batches.set(glintMaterial,[]);batches.get(glintMaterial)!.push(heightBuild.transform(matrix).clone());};
  for(const side of [-1,1])mark(side*(w/2-.025),0,.025,h-.04);
  mark(0,-h/2+.025,w-.04,.025);mark(0,h/2-.025,w-.04,.025);
  // Short stepped diagonal strokes retain the pixel style and leave clear sightlines.
  const step=Math.min(w*.037,h*.035,.13);
  for(let i=0;i<7;i++){mark(-w*.28+i*step,h*.29-i*step,step*1.12,step*.45);if(i<4)mark(-w*.28+(i+2)*step,h*.29-(i+3)*step,step*.8,step*.32);}
 }
 for(const z of [-12,-8,-4,0,4])column(-14,z);
 for(const x of [-10,-6,-2,0]){column(x,-12);column(x,4);}
 for(const z of [-10,-6,-2]){glazing(3.7,7,-14,3.65,z,true);blocks.push({x:-14,z,w:.12,d:3.7});}
 // The short return between the backs of the two wings also borders accessible grass.
 glazing(3.7,7,0,3.65,-14,true);
 // West garden door is a real 3.2m opening, with a transom above it.
 glazing(3.7,4.2,-14,5.35,2,true);
 for(const x of [-12,-8,-4,-1]){const w=x===-1?1.7:3.7;glazing(w,7,x,3.65,-12);glazing(w,7,x,3.65,4);blocks.push({x,z:-12,w,d:.12},{x,z:4,w,d:.12});}
 for(const z of [-12,4])for(const y of [3.6,7.2])box(14.4,.18,.2,-7,y,z,timber,'wood');
 for(const y of [3.6,7.2])box(.2,.18,16.3,-14,y,-4,timber,'wood');
 // Reference plan: the entry, living room and kitchen share a continuous open floor.
 box(.24,.3,4,0,3.5,2,timber,'wood');
 for(const z of [4,8,12])column(0,z,3.6);for(const z of [6,10]){glazing(3.7,3.35,0,1.85,z,true);blocks.push({x:0,z,w:.12,d:3.7});}
 for(const z of [-16,-9,-2,5,12])column(14,z,7.5);
 for(const x of [0,3.5,7,10.5]){column(x,-16,7.5);if(x>6)column(x,12,7.5);}
 for(let j=0;j<4;j++){const z=-12.5+j*7;if(j===0){glazing(6.72,1.22,14,3.01,z,true);for(const dz of [-2.75,2.75]){glazing(1.1,2.5,14,1.3,z+dz,true);blocks.push({x:14,z:z+dz,w:.15,d:1.1});}}else{glazing(6.72,3.35,14,1.9,z,true);blocks.push({x:14,z,w:.15,d:6.72});}glazing(6.72,3.3,14,5.7,z,true);blocks.push({x:14,z,w:.15,d:6.72,bottom:3.9,top:7.5});}
 for(let j=0;j<4;j++){glazing(3.2,3.4,1.75+j*3.5,1.9,-16);blocks.push({x:1.75+j*3.5,z:-16,w:3.2,d:.12});glazing(3.2,3.35,1.75+j*3.5,5.7,-16);}
 solid(2.2,.65,.25,1.1,.325,12,timber,'wood');glazing(2.2,2.75,1.1,2.025,12);blocks.push({x:1.1,z:12,w:2.2,d:.15,bottom:0,top:3.6});
 solid(5.6,.65,.25,8,.325,12,timber,'wood');glazing(5.6,2.75,8,2.025,12);glazing(3.2,3.35,12.4,1.85,12);
 for(const x of [2.2,5.2])column(x,12,3.6);
 // The taller framed entry and its open leaves are built in actual world metres below.
 for(const y of [3.6,7.4]){box(14.4,.2,.28,7,y,-16,timber,'wood');box(.28,.2,28.4,14,y,-2,timber,'wood');box(14.4,.2,.28,7,y,12,timber,'wood');}
 // Two real slabs with a shared stairwell opening; the living room remains double height.
 function slab(w:number,d:number,x:number,z:number,level:1|2){const y=HEIGHTS[level];floor(w,d,x,z,'floor',y,'#ffffff',level);box(w,.22,d,x,y-.12,z,'#ffffff','wood');occluders.push(new T.Box3(new T.Vector3(x-w/2,y-.24,z-d/2),new T.Vector3(x+w/2,y-.015,z+d/2)));}
 for(const level of [1,2] as const){slab(10.35,28,5.175,-2,level);slab(.85,28,13.575,-2,level);slab(2.8,16,11.75,-8,level);slab(2.8,4,11.75,10,level);}
 slab(1.8,16,-.9,-4,1);
 for(const x of [1.75,5.25,8.75,12.25]){glazing(3.40,3.5,x,5.65,12);blocks.push({x,z:12,w:3.4,d:.1,bottom:3.9,top:7.5});}
 for(const x of [0,3.5,7,10.5,14])box(.12,3.58,.16,x,5.65,12,timber,'wood');
 glazing(4.66,3.5,0,5.65,9.6,true);blocks.push({x:0,z:9.6,w:.1,d:4.66,bottom:3.9,top:7.5});for(const z of [7.2,12])solid(.18,3.6,.18,0,5.7,z,timber,'wood');
 // Timber planks replace the tiled surfaces seen from the upstairs gallery.
 for(const side of [-1,1])for(let i=0;i<40;i++)box(8.45,.20,.44,-7+side*4,8.7,-12.775+i*.45,i%3?'#f4e2c5':'#ead5b5','wood',-side*.315);
 box(.32,.33,18.3,-7,10.06,-4,timber,'wood');
 for(const z of [-12.6,4.6])for(const side of [-1,1])box(8.5,.19,.2,-7+side*4,8.58,z,timber,'wood',-side*.315);
 // Veranda columns, pergola, flower boxes and balcony railing.
 for(const z of [-10,-5,0,6])column(-21.6,z,3.15);
 for(const x of [-21.6,-18,-14.3])box(.22,.28,18.5,x,3.05,-2,timber,'wood');
 for(let z=-10;z<7;z+=1.4)box(8,.18,.16,-18,3.2,z,timber,'wood');
 for(let i=0;i<40;i++)box(8.1,.12,.45,-18,3.32,-11.02+i*.463,i%3?'#f4e2c5':'#ead5b5','wood');
 function railing(x:number,z:number,w:number,turn=false,y=0){const previousMode=heightBuild.getMode();heightBuild.setMode('furniture');const n=Math.ceil(w/.85);for(let i=0;i<=n;i++){const d=-w/2+i*w/n;box(.10,1.0,.10,x+(turn?0:d),y+.5,z+(turn?d:0),timber,'wood');}box(turn?.13:w,.13,turn?w:.13,x,y+1.0,z,timber,'wood');box(turn?.10:w,.10,turn?w:.10,x,y+.22,z,timber,'wood');blocks.push({x,z,w:turn?.13:w,d:turn?w:.13,bottom:y,top:y+1.1});heightBuild.setMode(previousMode);}
 railing(-21.6,-4,11,true);railing(-18,-10,7.5);railing(-19.8,6.5,3.7);
 // The balcony follows the front of the living-room void, as in the approved reference image.
 slab(14,3.2,-7,5.6,1);railing(-7,7.2,14,false,3.9);railing(-14,5.6,3.2,true,3.9);for(const x of [-13.6,-7,-.4])column(x,7,3.7);
 // Balcony access is a framed door in the glazed boundary, not an invisible passage.
 glazing(.6,3.25,0,5.575,4.1,true);glazing(.4,3.25,0,5.575,7.0,true);
 glazing(2.4,.35,0,7.275,5.6,true);
 for(const spec of [
  {id:'balcony-door',name:tr('阳台门'),x:0,z:5.6,y:3.9,width:2.4,height:3.2,turn:true,level:1 as Level},
  {id:'garden-door',name:tr('花园门'),x:-14,z:2,y:.04,width:3.2,height:3.25,turn:true,level:0 as Level},
  {id:'kitchen-door',name:tr('露台门'),x:14,z:-12.5,y:.04,width:4.25,height:2.42,turn:true,level:0 as Level}
 ]){doors.add(spec);hot(spec.id,tr('打开')+spec.name,'door',[spec.x,spec.y+1.2,spec.z],[spec.x+(spec.x<0?1.15:spec.x>0?-1.15:1.15),spec.z],[.35,2.3,spec.width],spec.level);const proxy=pickObjects[pickObjects.length-1];proxy.userData.doorWidth=spec.width;proxy.userData.doorZ=spec.z;}
 railing(-1.8,-4,16,true,3.9);railing(-.9,-12,1.8,false,3.9);
 for(const z of [-16,12])railing(7,z,14,false,7.64);for(const x of [0,14])railing(x,-2,28,true,7.64);
 // Smooth walk surfaces run over visible voxel treads. Both flights are stacked with full headroom.
 for(const stair of [0,1] as const){const y0=HEIGHTS[stair],rise=HEIGHTS[stair+1]-y0;
  for(let i=0;i<36;i++){const z=8-(i+.5)*8/36,y=y0+(i+1)/36*rise;box(2.4,.12,8/36,11.7,y-.06,z,timber,'wood');for(const x of [10.4,13]){const top=y0+(i+.5)/36*rise+.6533333333,height=top-y;box(.07,height,.07,x,y+height/2,z,timber,'wood');box(.13,.05,.13,x,y+.025,z,'#b98b57','wood');}}
  for(const x of [10.4,13]){const points=[[x,y0+.6533333333,8.8],[x,y0+.6533333333,8],[x,y0+rise+.6533333333,0],[x,y0+rise+.6533333333,-.8]],segments:number[][][]=[];for(let j=0;j<points.length-1;j++){beam(points[j],points[j+1],.13,timber);segments.push([points[j],points[j+1]]);}stairRails.push({flight:stair,side:x,segments});beam([x,y0+.32,8],[x,y0+rise+.32,0],.065,'#c99b65');for(const z of [8.8,-.8]){const y=z>0?y0:y0+rise;box(.12,.6533333333,.12,x,y+.3266666667,z,timber,'wood');}const edge=x<12?10.3:13.1;beam([x,y0+rise+.6533333333,-.8],[edge,y0+rise+.6666666667,-.8],.13,timber);beam([edge,y0+rise+.6666666667,-.8],[edge,y0+rise+.6666666667,0],.13,timber);if(stair===1){beam([x,y0+.6533333333,8.8],[edge,y0+.6666666667,8.8],.13,timber);beam([edge,y0+.6666666667,8.8],[edge,y0+.6666666667,8.2],.13,timber);}}
  const vertices=[10.5,y0,8.8,12.9,y0,8.8,10.5,y0,8,12.9,y0,8,10.5,y0+rise,0,12.9,y0+rise,0,10.5,y0+rise,-.8,12.9,y0+rise,-.8];const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(vertices.map((v,i)=>i%3===1?raiseY(v):v),3));geo.setIndex([0,1,2,2,1,3,2,3,4,4,3,5,4,5,6,6,5,7]);geo.computeVertexNormals();const mesh=new T.Mesh(geo,invisible);mesh.userData.stair=stair;mesh.userData.level=stair;root.add(mesh);pickFloors.push(mesh);unique.push(mesh);
 }
 for(const level of [1,2] as const){railing(10.3,4.1,8.2,true,HEIGHTS[level]);railing(13.1,4.1,8.2,true,HEIGHTS[level]);}railing(11.7,8.2,2.8,false,7.64);
 heightBuild.setMode('furniture');
 // Furniture helpers: open legs, separate seats and visible textile cushions.
 function table(x:number,z:number,w=2.4,d=1.3,h=.8,y=0){solid(w,.12,d,x,y+h,z,'#ead0a5','wood');for(const sx of [-1,1])for(const sz of [-1,1])box(.12,h,.12,x+sx*(w/2-.15),y+h/2,z+sz*(d/2-.15),'#996135','wood');}
 function chair(x:number,z:number,ry=0){const part=(w:number,h:number,d:number,dx:number,y:number,dz:number,c:string)=>box(w,h,d,x+Math.cos(ry)*dx+Math.sin(ry)*dz,y,z-Math.sin(ry)*dx+Math.cos(ry)*dz,c,'wood',0,ry);part(.6,.12,.6,0,.48,0,'#caa36a');for(const a of [-1,1])for(const b of [-1,1])part(.07,.45,.07,a*.22,.22,b*.22,'#e5c08c');part(.60,.65,.08,0,.87,-.27,'#f0d5a4');blocks.push({x,z,w:.65,d:.65});chairPlacements.push({x,z,yaw:ry,front:[Math.sin(ry),Math.cos(ry)]});}
 function pot(x:number,z:number,y=0,size=.6,color='#c49b6b'){
  if(size>.4)blocks.push({x,z,w:size,d:size,bottom:y,top:y+size*2.2});
  details.shape('pot',material(color),size*.9,size,size*.9,x,y+size/2,z);(fits.part?.detail??details).shape('round',material('#f8eddb'),size,.08,size,x,y+size,z);(fits.part?.detail??details).shape('round',material('#66503d'),size*.78,.05,size*.78,x,y+size+.045,z);
  for(let i=0;i<8;i++){const a=i*2.4,r=size*(.20+random()*.4);details.shape('leaf',material(['#69a34f','#8cbb65','#51945b'][i%3],'leaf'),size*.34,size*.98,size*.19,x+Math.cos(a)*r,y+size*1.50,z+Math.sin(a)*r,Math.cos(a)*.8,a);if(size>.4&&i%2===0){const cx=x+Math.cos(a)*r,cz=z+Math.sin(a)*r;for(let p=0;p<5;p++){const a2=p*1.256;foliage(.16,.10,.16,cx+Math.cos(a2)*.085,y+size*1.92,cz+Math.sin(a2)*.085,['#f2aeca','#f3d887','#fff2dc'][i%3]);}foliage(.07,.09,.07,cx,y+size*1.99,cz,'#edbe5b');}}
 }
 function sofa(x:number,z:number,w:number,d:number){solid(w,.28,d,x,.3,z,'#dab98b','wood');soft(w-.2,.30,d-.1,x,.59,z,'#69b4d4','fabric');soft(w,.65,.26,x,.91,z-d/2+.1,'#4f99ba','fabric');for(const sx of [-1,1])soft(.25,.58,d,x+sx*(w/2-.10),.7,z,'#5ca4c6','fabric');for(let i=0;i<Math.floor(w);i++)soft(.75,.16,d-.3,x-w/2+.55+i*.95,.79,z,'#88c9de','fabric');}
 classic=true;sofa(-7.7,-7.2,4.6,1.65);sofa(-9.45,-5.2,1.1,2.5);
 // Protect the edge of the chaise, leaving free space around the table and the sofa approach.
 blocks.push({x:-8.77,z:-5.50,w:.36,d:1.8,bottom:.08,top:.85});
 soft(.7,.65,.24,-6.2,1.03,-7.6,'#f5cc69','fabric');soft(.65,.6,.24,-8.6,1.03,-7.6,'#eef2de','fabric');box(1.0,.08,1.45,-6.1,.83,-7.1,'#e9bd69','fabric');
 floor(6.5,5.5,-7,-4.6,'rug',.055,'#ffffff');
 for(const z of [-7.1,-2.1])box(6.2,.025,.14,-7,.07,z,'#f3e8c3');for(const x of [-10,-4])box(.14,.025,5,x,.07,-4.6,'#f3e8c3');
 table(-6.5,-3.7,2.5,1.45,.65);box(.64,.10,.48,-6.5,.78,-3.7,'#b84939');box(.53,.05,.41,-6.5,.85,-3.7,'#fbe7be');box(.54,.025,.42,-6.5,.89,-3.7,'#d76748');box(.2,.012,.12,-6.5,.91,-3.7,'#f9d88e');
 hot('album',tr('翻看相册'),'album',[-6.5,.95,-3.7],[-6.5,-2.1],[.8,.4,.7]);
 // Television is thin and faces into the room; a framed site artwork above the sofa.
 solid(.45,.6,4,-13.2,.3,-6.3,'#e9c891','wood');classic=false;box(.16,1.9,3.2,-13.3,1.85,-6.3,'#253d40');
 classic=false;
 // Both surfaces use the same image with independent UV transforms and filtering.
 const painting=new T.Texture();
 painting.colorSpace=T.SRGBColorSpace;
 painting.magFilter=T.NearestFilter;
 const screenMap=new T.TextureLoader().load('./art/home-reference.webp',t=>{
  painting.image=t.image;painting.needsUpdate=true;
  document.body.dataset.artReady='true';
 });
 screenMap.colorSpace=T.SRGBColorSpace;screenMap.repeat.set(.57,.70);screenMap.offset.set(.16,.2);
 const tvmat=new T.MeshBasicMaterial({color:'#fbedd6',toneMapped:false,map:screenMap});const screen=new T.Mesh(new T.PlaneGeometry(2.95,1.65),tvmat);screen.rotation.y=Math.PI/2;screen.position.set(-13.20,1.85,-6.3);root.add(screen);unique.push(screen);
 for(let i=0;i<10;i++)random(); // Preserve the villa's deterministic placement seed.
 hot('tv',tr('看看电视'),'tv',[-13.1,1.8,-6.3],[-11.6,-6.3],[.8,2.5,3.5]);
 const artmat=new T.MeshLambertMaterial({map:painting});
 box(3.8,1.7,.1,-7,2.2,-11.84,'#965b2e','wood');const art=new T.Mesh(new T.PlaneGeometry(3.55,1.39),artmat);art.position.set(-7,2.2,-11.77);root.add(art);unique.push(art);
 // Detailed console, hollow bookshelf and small side furniture.
 function shelf(x:number,z:number,y=0){blocks.push({x,z,w:2.2,d:.45,bottom:y,top:y+2.5});occluders.push(new T.Box3(new T.Vector3(x-1.1,y,z-.225),new T.Vector3(x+1.1,y+2.5,z+.225)));for(const dx of [-1.05,1.05])box(.12,2.5,.45,x+dx,y+1.25,z,'#e4bf86','wood');box(2.2,2.5,.06,x,y+1.25,z-.22,'#91603a','wood');for(let j=0;j<5;j++){box(2.1,.09,.44,x,y+.1+j*.55,z,'#edcc98','wood');for(let i=0;i<10;i++)box(.11,.3+random()*.14,.29,x-.89+i*.19,y+.30+j*.55,z+.04,['#ac5e43','#529aad','#d5ac4f','#8e9c63','#e7d4a9'][i%5]);}}
 shelf(-11.7,-11.45);hot('skills-books',tr('查看SKILL技能库'),'skills',[-11.7,1.35,-11.24],[-11.7,-10.2],[2.3,2.4,.65]);
 // Kitchen atmosphere is visible across the hall; full interaction is a later stage.
 fits.select("kitchen"); solid(4.5,.9,.7,9.75,.46,-14.9,'#eee1bc','wood');box(4.5,.12,.85,9.75,.96,-14.9,'#eadbb5','stone');fits.select(); fits.select("island");solid(2.7,.95,1.35,10,.48,-10.9,'#dfc08e','wood');box(2.85,.1,1.48,10,.99,-10.9,'#faf0d2','stone');fits.select(); fits.select("table");table(4.2,-11.2,3,1.8,.8);fits.select();chair(4.2,-9.7,Math.PI);chair(2.2,-11.2,Math.PI/2);chair(6.2,-11.2,-Math.PI/2);

 // Sink, hob, backsplash, tall fridge, cupboard fronts and open kitchen shelf.
 solid(1.1,2.2,.85,12.75,1.1,-15,'#d9ded5');soft(1.02,.66,.07,12.75,1.80,-14.55,'#f8f2de');soft(1.02,1.29,.07,12.75,.79,-14.55,'#f2ead5');box(.98,.035,.025,12.75,1.44,-14.50,'#95a6a0');for(const y of [1.79,1.10]){soft(.055,.32,.07,13.05,y,-14.48,'#8d9e9d');box(.045,.035,.10,13.05,y-.14,-14.51,'#677978');box(.045,.035,.10,13.05,y+.14,-14.51,'#677978');}box(.24,.10,.012,12.49,2.02,-14.505,'#b8d8d0');box(.13,.025,.015,12.49,2.02,-14.495,'#effff4');box(.95,.055,.02,12.75,.075,-14.55,'#8f9e94');
 fits.select("kitchen"); for(const x of [8.1,9.1,10.1,11.1]){box(.9,.65,.035,x,.46,-14.53,'#f5e8ce','wood');box(.25,.035,.035,x,.69,-14.48,'#a57d4c');}fits.select();
 fits.select("kitchen"); box(1.1,.035,.53,8.5,1.035,-14.9,'#bed4d0');(fits.part?.detail??details).shape('round',material('#8ab7bc'),.7,.025,.4,8.5,1.06,-14.9);box(.055,.35,.055,8.5,1.23,-15.14,'#b4aaa0');box(.055,.055,.24,8.5,1.4,-15.04,'#b4aaa0');fits.select();
 fits.select("kitchen"); box(1.1,.035,.56,10.7,1.04,-14.9,'#435c63');for(const x of [10.4,11])for(const z of [-15.04,-14.76])(fits.part?.detail??details).shape('round',material('#7d9797'),.22,.02,.22,x,1.065,z);fits.select();
 fits.select("kitchen"); box(4.5,1.30,.07,9.75,1.67,-15.37,'#efe6cf');box(4.5,.09,.35,9.75,2.4,-15.3,'#ebce9d','wood');for(let i=0;i<5;i++){const x=8.2+i*.65;(fits.part?.detail??details).shape('round',material(['#ebba7d','#b1cfc7','#e8e2cd'][i%3]),.22,.33,.22,x,2.61,-15.3);}fits.select();
 // Entry rug, guide table, arch, flowers and a functional warm floor lamp.
 floor(3.2,6.0,3.6,8.5,'rug',.055,'#ffffff');
 solid(.55,.15,1.8,1.0,.48,7.5,'#d7b885','wood');pot(1.3,4.9,0,.6);
 fits.select("foyer"); table(1.1,2.8,1.5,.6,.8);pot(.7,2.8,.86,.3);fits.select();hot('guide',tr('小窝导览'),'guide',[1.1,.95,2.8],[2.5,2.8],[1.7,1.2,.8]);
 // Convenience-store style window counter replaces all downstairs utility/WC rooms.
 table(10,11.3,5.9,.72,1.15);box(5.95,.05,.75,10,1.23,11.3,'#f8eedc','wood');counterTopBounds=new T.Box3(new T.Vector3(-.5,-.5,-.5),new T.Vector3(.5,.5,.5)).applyMatrix4(matrix);
 for(let i=0;i<5;i++){const x=7.5+i*1.2;(fits.part?.detail??details).shape('round',material('#c08b59'),.55,.10,.55,x,.86,10.05);soft(.48,.08,.48,x,.93,10.05,'#74afba','fabric');for(const dx of [-.18,.18])for(const dz of [-.18,.18])box(.055,.82,.055,x+dx,.43,10.05+dz,'#79583f');box(.42,.045,.045,x,.35,9.87,'#c6a374');soft(.5,.24,.07,x,1.08,9.82,'#74afba','fabric');blocks.push({x,z:10.05,w:.58,d:.58,bottom:0,top:1.22});
  life('counter-'+(i+1),tr('坐在窗边'),[x,1.1,10.05],[x,9.05],[.65,.6,.65],0,{kind:'sit',anchor:[x,.97,10.05],yaw:0,duration:0});}
 for(const x of [8.05,10.2,12.25]){(fits.part?.detail??details).shape('round',material('#fff3df'),.18,.23,.18,x,1.37,11.15);(fits.part?.detail??details).shape('round',material('#8c6242'),.13,.012,.13,x,1.49,11.15);box(.055,.08,.07,x+.1,1.38,11.15,'#fff3df');}pot(7.35,11.3,1.26,.22,'#e8d7b9');pot(11.5,11.3,1.26,.22,'#e8d7b9');
 // One open upper studio: north study, central commons, two south-side life zones.
 const upper=3.9;
 floor(6.0,7.0,5.0,.2,'rug',3.912,'#fff7e6',1);
 // A full study with books, desk, soft reading chair and pale green rug.
 fits.select("books"); shelf(3.6,-14.8,upper);shelf(6.3,-14.8,upper);shelf(8.8,-14.8,upper);fits.select();
 hot('books',tr('翻翻书架'),'articles',[3.6,5.2,-14.58],[3.6,-13.3],[2.3,2.4,.6],1);
 fits.select("desk"); table(6.3,-11.2,2.5,1.2,.78,upper);box(.32,.035,.25,6.3,4.78,-11.3,'#765039','wood');box(.065,.28,.07,6.3,4.92,-11.4,'#564430');box(.78,.46,.065,6.3,5.18,-11.4,'#3e514e');box(.69,.37,.012,6.3,5.18,-11.36,'#7dc6cb');box(.58,.035,.18,6.3,4.78,-10.9,'#e9dcb8');fits.select();
 fits.select("desk"); for(let i=0;i<3;i++)soft(.43,.045,.3,5.45,4.75+i*.05,-11.15,['#b8c9b2','#e5b66b','#faf0db'][i]);box(.30,.018,.42,7.05,4.76,-11.05,'#fcf5e5');box(.26,.025,.04,7.05,4.79,-11.05,'#5596b0');fits.select();
 fits.select("desk"); for(let i=0;i<3;i++)box(.35-i*.07,.024,.008,6.23,5.26-i*.08,-11.35,'#e8f3da');fits.select();hot('computer',tr('看看项目'),'projects',[6.3,5.18,-11.35],[6.3,-9.7],[.86,.65,.4],1);
 floor(6.6,6,5.5,-10.9,'rug',3.915,'#eff4e9',1);pot(12.9,-14.4,upper,.5);pot(.9,-10,upper,.6);
 // South-west sleeping corner is zoned with a rug and low furniture, without enclosing walls.
 floor(5.4,5.4,3.3,8.7,'rug',3.917,'#fff0d2',1);
 fits.select("bed"); solid(2.8,.42,3.8,3.3,4.15,8.5,'#d6b488','wood');soft(2.6,.28,3.55,3.3,4.48,8.5,'#fff7e9','fabric');soft(2.8,1.05,.16,3.3,4.6,6.6,'#e9d1ad','fabric');for(const x of [2.65,3.9])soft(.88,.22,.65,x,4.72,7.3,'#fff3d7','fabric');fits.select();
 const duvet=createDuvet(root,textures.fabric,WORLD_HEIGHTS[1]-HEIGHTS[1]);
 fits.select("bedside"); solid(.65,.65,.65,1.1,4.25,7,'#e7bf83','wood');solid(.65,.65,.65,5.5,4.25,7,'#e7bf83','wood');fits.select();solid(.7,1.05,1.7,.9,4.425,10,'#d9b47d','wood');
 solid(1.05,.8,.55,6.1,4.3,10.6,'#eee1be','wood');box(.7,.06,.4,6.1,4.75,10.6,'#9bc4c7');
 // South-east leisure zone sits beside the bed, leaving the central platform completely open.
 floor(2.6,3.8,8.1,6.2,'fabric',3.92,'#a9a0cb',1);for(const z of [4.5,7.9])box(2.3,.015,.08,8.1,3.935,z,'#e5dff4');
 for(const z of [9.1,9.8]){solid(.65,.14,.22,9.1,4.16,z,'#485859');box(.10,.25,.32,8.8,4.16,z,'#718f92');box(.10,.25,.32,9.4,4.16,z,'#718f92');}
 table(8.1,10.8,1.7,.7,.65,upper);box(1.35,.035,.5,8.1,4.64,10.8,'#719b65');for(let i=0;i<6;i++)box(.10,.08,.10,7.65+i%3*.3,4.71,10.65+Math.floor(i/3)*.25,i%2?'#f1ce7e':'#714e38');pot(12.9,11,upper,.48);
 // A reading cushion and framed easel make the leisure corner a furnished space.
 soft(1.05,.45,1.05,6.95,4.16,9.2,'#e9c66b','fabric');soft(.8,.28,.32,6.95,4.47,9.5,'#fff0c9','fabric');blocks.push({x:6.95,z:9.2,w:1.05,d:1.05,bottom:3.9,top:4.65});
 fits.select("easel"); for(const x of [9.4,10])box(.055,1.6,.055,x,4.75,10.7,'#bd8e5b','wood');box(.85,.65,.065,9.7,5.3,10.7,'#e4bc84','wood');box(.7,.5,.015,9.7,5.3,10.74,'#f8edce');foliage(.22,.24,.02,9.55,5.32,10.76,'#e5b1cb');foliage(.22,.24,.02,9.82,5.3,10.76,'#9bb78b');fits.select();
 // The upstairs balcony is a plant-only garden, with a clear central walking strip.
 for(const [x,z]of [[-13.1,6.62],[-10.1,6.62],[-9.4,6.62],[-6.25,6.62],[-5.5,6.62],[-2.1,6.62],[-1.15,6.62],[-13.25,4.7],[-13.25,5.5],[-13.25,6.15],[-1.15,4.65],[-2.3,4.65]]){const size=.46;pot(x,z,upper,size,['#e9d9b4','#ca9966','#8ab7b4'][balconyPots.length%3]);balconyPots.push({x,z,size});}
 fits.select("tea"); table(4.9,-11.2,2.8,1.4,.72,7.64);fits.select(); fits.select("bench");solid(2.8,.2,.85,4.9,8.05,-9.6,'#b8ca92');box(2.8,.55,.13,4.9,8.38,-9.2,'#6b9d69');fits.select();pot(1.1,-9.2,7.64,.65);pot(8.5,-14.5,7.64,.65);
 const lampLight=new T.PointLight('#ffcc79',0,8,2);lampLight.position.set(-3.2,1.8,-7.8);scene.add(lampLight);
 classic=true;solid(.38,.12,.38,-3.2,.06,-7.8,'#6d5138');box(.065,1.65,.065,-3.2,.87,-7.8,'#997242');const lampMat=new T.MeshLambertMaterial({color:'#ffe1a3',emissive:'#ffc76d',emissiveIntensity:0});const shade=new T.Mesh(new T.CylinderGeometry(.28,.43,.5,8),lampMat);shade.position.copy(lampLight.position);legacy.add(shade);classic=false;unique.push(shade);hot('lamp',tr('点亮落地灯'),'lamp',[-3.2,1.45,-7.8],[-2.4,-6.8],[.9,2,.9]);
 for(const p of [[-13.4,-11.05],[-2,2],[-16,-8],[-20,5],[1,11],[6,11]]){if(p[0]===-13.4)skillPlantBounds=details.measure(()=>pot(p[0],p[1],0,.56,'#d9c18c'));else if(p[0]===6)counterPlantBounds=details.measure(()=>pot(p[0],p[1],0,.7,'#d3a773'));else pot(p[0],p[1],0,.7,p[0]<0?'#d9c18c':'#d3a773');}
 // Veranda table and bench, reachable through living-room garden opening.
  fits.select("tea");table(-18,-5.8,2.4,1.3,.8);fits.select();chair(-18,-7);chair(-19.6,-5.8,Math.PI/2);chair(-16.4,-5.8,-Math.PI/2); fits.select("bench");solid(2.6,.12,.8,-18,.52,3.7,'#dfb276','wood');for(const x of [-19,-17])box(.15,.5,.6,x,.28,3.7,'#bd8f56','wood');box(2.6,.65,.13,-18,.92,4.05,'#e6bd80','wood');fits.select();hot('bench',tr('坐下来看看湖'),'bench',[-18,.8,3.7],[-18,2.5],[2.8,.8,1.1]);
 // Roof gardens and subtle facade vines give the building its finished silhouette.
 for(const z of [-15,-10,-5,0,5,10])pot(13.5,z,7.64,.5);
 // Planting stays in pots and balcony planters, never as floating green window rectangles.
 heightBuild.setMode('structure');const roofGarden=addRoofGarden(root,box,beam,foliage,glassMaterial,()=>heightBuild.setMode('furniture'));heightBuild.setMode('furniture');
 blocks.push({x:.50,z:-4,w:1.1,d:18,bottom:7.64,top:10.2});
 for(const x of [1.8,8.2])for(const z of [-14.3,-8.5])blocks.push({x,z,w:.30,d:.30,bottom:7.64,top:10.6});
 // Garden rebuilt from the approved reference; building and indoor furniture retain their own heights.
 heightBuild.setMode('ground');const garden=createGarden(root,blocks,pickFloors,textures,water.pool);heightBuild.setMode('furniture');
 floor(3.7,1.0,3.7,12.6,'stone',.04);floor(7,8,17.5,-12,'stone',.02); fits.select("tea");table(18,-12,2,1.2,.8);fits.select();chair(18,-14);chair(18,-10,Math.PI);pot(20,-15,0,.65);
 // Life interactions keep navigation roots outside furniture; only the visual pose moves onto it.
 function life(id:string,label:string,at:[number,number,number],approach:Point,bounds:[number,number,number],level:Level,spec:ActivitySpec){hot(id,label,'life',at,approach,bounds,level);hotspots[hotspots.length-1].activity={...spec,anchor:[spec.anchor[0],levelOffset(spec.anchor[1],level),spec.anchor[2]]};}
 hotspots.find(h=>h.id==='bench')!.activity={kind:'sit',anchor:[-18,.58,3.7],yaw:Math.PI,duration:0};
 life('sofa',tr('在沙发坐一会儿'),[-7.58,1.03,-7.12],[-7.1,-5.8],[3.94,1.04,1.35],0,{kind:'sit',anchor:[-7.1,.87,-6.75],yaw:0,duration:0});
 life('dining',tr('坐下来吃饭'),[4.2,.92,-10.8],[4.2,-8.65],[1.2,.55,1.1],0,{kind:'eat',anchor:[4.2,.54,-9.7],yaw:Math.PI,duration:6});
 life('bed',tr('躺下休息'),[3.3,4.9,8.5],[5.35,8.6],[1.8,.55,2.3],1,{kind:'sleep',anchor:[3.3,4.63,8.65],yaw:0,duration:0});
 life('mat',tr('伸个懒腰'),[8.1,4.03,6.2],[8.1,8.2],[2.2,.16,3.2],1,{kind:'stretch',anchor:[8.1,3.94,6.2],yaw:Math.PI,duration:6});
 life('roof-seat',tr('在花架下坐一会儿'),[4.9,8.35,-9.6],[4.9,-8.35],[2.5,.6,.8],2,{kind:'sit',anchor:[4.9,8.15,-9.6],yaw:Math.PI,duration:0});
 fits.select("table"); box(.65,.07,.5,4.2,.91,-10.9,'#fff3d5');box(.40,.08,.3,4.2,.98,-10.9,'#f0be60');for(const x of [3.7,4.7])box(.15,.24,.15,x,.99,-10.8,'#e3eee1');fits.select();
 // Hanging lanterns and framed trims establish the warm illustrated interior.
 heightBuild.setMode('ground');const roofSwing=createRoofSwing(root,blocks);heightBuild.setMode('furniture');
 life('swing',tr('坐上秋千'),[5.5,8.55,8.8],[5.5,10.6],[2.2,1.4,1.2],2,{kind:'swing',anchor:[5.5,8.59,8.8],yaw:0,duration:0});
 heightBuild.setMode('ground');const entrancePavilion=addEntryPavilion(root,blocks,textures,glassMaterial);heightBuild.setMode('furniture');
 const lighting=createLighting(root);
 heightBuild.setMode('ground');const lab=createLabBuilding(root,blocks,pickFloors,pickObjects,hotspots,textures,glassMaterial);const lakeside=createLakeside(root,blocks,pickFloors,occluders);heightBuild.setMode('furniture');
 // On the island keep the follow camera out of the buildings and large tree trunks.
 for(const b of blocks){
  if(!offshore(b.z)||b.w<.4||b.d<.4)continue;
  followObstacles.push(new T.Box3(new T.Vector3(b.x-b.w*.46,.6,b.z-b.d*.46),
   new T.Vector3(b.x+b.w*.46,b.top,b.z+b.d*.46)));
 }
 const refinements=addRefinements({box,soft,foliage},false,value=>classic=value,id=>fits.select(id));
 for(const [x,z,y]of [[1,2.7,2.1],[3.3,6.48,5.7]]){box(1.15,.9,.08,x,y,z,'#b78c60','wood');box(.99,.74,.02,x,y,z+.05,'#ece5cb');for(let i=0;i<4;i++)foliage(.18,.22,.018,x-.32+i*.21,y-.12+Math.sin(i)*.16,z+.07,['#a0b96b','#ecc37b','#b6ccd0','#e0a4b5'][i]);}
 function activityEffect(kind:ActivityKind|null,_time:number,_reducedMotion:boolean,blend=1){duvet.visible(!fits.active('bed'));duvet.update(kind==='sleep'?blend:0);roofSwing.update(_time,kind==='swing'?blend:0,_reducedMotion);}
 function configureShadows(size:number,enabled:boolean){sun.castShadow=enabled;if(!enabled||sun.shadow.mapSize.x!==size){sun.shadow.dispose();sun.shadow.map=null;sun.shadow.mapPass=null;sun.shadow.mapSize.set(size,size);}}
 // Create static geometry batches once. Moving koi, shade and glass remain separate.
 const unit=new T.BoxGeometry(1,1,1),glassUnit=new T.PlaneGeometry(1,1);const instanced:T.InstancedMesh[]=[];
 for(const [m,matrices]of batches){const mesh=new T.InstancedMesh(m===glassMaterial?glassUnit:unit,m,matrices.length);matrices.forEach((a,i)=>mesh.setMatrixAt(i,a));mesh.castShadow=!m.transparent;mesh.receiveShadow=true;mesh.computeBoundingSphere();root.add(mesh);instanced.push(mesh);}
 details.finish();oldDetail.finish();fits.finalize(unit);
 for(const [m,matrices]of localBatches){
   const obj=new T.InstancedMesh(unit,m,matrices.length);matrices.forEach((a,i)=>obj.setMatrixAt(i,a));obj.castShadow=obj.receiveShadow=true;obj.computeBoundingSphere();legacy.add(obj);
 }
 heightBuild.setMode('ground');
 for(const [x,z,w,d,l] of [[9.74,10.82,1.21,1.02,1],[2.2,9.9,.95,2.6,2],[8.89,-12.48,.82,2.44,2],[-20.91,-2.98,.92,2.24,0],[9.4,12.84,2.98,1.06,0],[-7.83,6.74,2.34,.54,1],[-11.6,6.74,2.34,.54,1]]){
  blocks.push({x,z,w,d,bottom:WORLD_HEIGHTS[l],top:WORLD_HEIGHTS[l]+1.5});
 }
 life('patio-seat',tr('在茶座歇会儿'),[18,.86,-10],[16.97,-10],[.75,1.15,.75],0,{kind:'sit',anchor:[18,.54,-10],yaw:Math.PI,duration:0});
 hot('feed',tr('喂锦鲤'),'guide',[-18.37,1.03,19.55],[-18.35,18.48],[1.75,1.45,1.24]);
 hot('recipe',tr('翻看今日食谱'),'guide',[10,1.22,-10.84],[8.1,-10.88],[2.84,1.45,1.48]);
 hot('painting',tr('看看画架上的画'),'guide',[9.74,5.26,10.68],[9.89,9.83],[1.15,1.85,1.04],1);
 hot('bloom',tr('看看绣球花'),'guide',[-7.83,4.69,6.68],[-7.68,5.49],[2.22,1.4,.55],1);
 let dusk=false;
 function toggleDusk(){
  dusk=!dusk;water.twilight(dusk);villa.twilight(dusk);lab.twilight(dusk);lakeside.twilight(dusk);
  sun.position.set(...(dusk?[-38,16,-15]:[-24,42,22]) as [number,number,number]);
  sun.color.set(dusk?'#ffad75':'#fff0d1');sun.intensity=dusk?1.35:2.25;
  hemi.color.set(dusk?'#b7b5ed':'#e3f3ff');hemi.intensity=dusk?1.13:1.6;
  sky.material.uniforms.top.value.set(dusk?'#454686':'#039cfb');sky.material.uniforms.bottom.value.set(dusk?'#ffad76':'#039cfb');
  const lake=root.getObjectByName('painted-distant-lake-mountain-forest') as T.Mesh<T.BufferGeometry,T.MeshBasicMaterial>;
  lake.material.color.set(dusk?'#d8899b':'#ffffff');
  if(scene.fog)scene.fog.color.set(dusk?'#f6c0a6':'#b9dce1');
  if(lampOn!==dusk)toggleLamp();
  return dusk;
 }
 const decorations=addLakeLights(root);
 const salon=installSalon(root,legacy,hotspots,lampLight);
 let lampOn=false;
 function animate(dt:number){for(const d of doors.snapshot()){const proxy=pickObjects.find(p=>p.userData.hotspot===d.id);if(proxy)proxy.position.z=proxy.userData.doorZ+d.progress*(proxy.userData.doorWidth+.12);}garden.animate(dt);water.animate(dt);}
 function toggleLamp(){lampOn=!lampOn;salon.light(lampOn);lampMat.emissiveIntensity=lampOn?.8:0;return lampOn;}
 function dispose(){decorations.dispose();villa.dispose();lab.kit.dispose();lakeside.dispose();fits.dispose();salon.dispose();const gs=new Set<T.BufferGeometry>(),ms=new Set<T.Material>(),ts=new Set<T.Texture>();root.traverse(o=>{if(o instanceof T.InstancedMesh)o.dispose();if(o instanceof T.Mesh){gs.add(o.geometry);for(const m of Array.isArray(o.material)?o.material:[o.material]){ms.add(m);if((m instanceof T.MeshLambertMaterial||m instanceof T.MeshBasicMaterial)&&m.map)ts.add(m.map);}}});gs.forEach(g=>g.dispose());ms.forEach(m=>m.dispose());Object.values(textures).forEach(t=>ts.add(t));ts.forEach(t=>t.dispose());lighting.dispose();glassReflection.dispose();sun.shadow.dispose();scene.remove(root,sun,sun.target,lampLight,hemi);}
 return {decorations,salon,fits,lakeside,villa,followView,followObstacles,toggleDusk,get dusk(){return dusk},feed:()=>garden.feed(),lab,garden:()=>garden.snapshot(),swing:()=>roofSwing.snapshot(),bed:()=>duvet.snapshot(),root,blocks,occluders,pickFloors,pickObjects,hotspots,animate,toggleLamp,activityEffect,configureShadows,dispose,doors,windows,lighting,get lampOn(){return lampOn},stats:{storeys:{factor:STOREY_FACTOR,design:[...HEIGHTS],floors:[...WORLD_HEIGHTS]},entrancePavilion,roofGarden,garden:garden.stats,landscape:landscape.stats,stairRails:stairRails.map(r=>({...r,segments:r.segments.map(segment=>segment.map(point=>[point[0],raiseY(point[1]),point[2]]))})),chairPlacements,balcony:{seating:0,pots:balconyPots},kitchen:{counterMaxX:12,fridgeMinX:12.2,gap:.2},refinements,staticInstances:[...batches.values()].reduce((n,v)=>n+v.length,0),staticBatches:instanced.length,furniture:{skillShelf:{x:-11.7,z:-11.45,w:2.2,d:.45,plant:{min:skillPlantBounds.min.toArray(),max:skillPlantBounds.max.toArray()}},counterTop:{min:counterTopBounds.min.toArray(),max:counterTopBounds.max.toArray()},counterPlant:{min:counterPlantBounds.min.toArray(),max:counterPlantBounds.max.toArray()}},floorSurfaces:pickFloors.map(f=>({level:f.userData.level,stair:f.userData.stair??null}))}};
}
