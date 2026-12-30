import {tr} from './i18n';
import * as T from 'three';
import {createDetails} from './details';
import type {Block} from './navigation';
import type {Surface} from './textures';
import {raiseY} from './storeys';

/** All measurements here are actual world metres, including the raised storeys. */
export function addEntryPavilion(root:T.Group,blocks:Block[],textures:Record<Surface,T.Texture>,glass:T.Material){
 const group=new T.Group();group.name='entry-and-flower-veranda';root.add(group);
 const details=createDetails(group),materials=new Map<string,T.MeshLambertMaterial>(),batches=new Map<T.BufferGeometry,Map<T.Material,T.Matrix4[]>>();
 const cube=new T.BoxGeometry(1,1,1),cylinder=new T.CylinderGeometry(.5,.5,1,8);
 const leafOutline=new T.Shape();leafOutline.moveTo(0,-.52);leafOutline.lineTo(-.30,-.26);leafOutline.lineTo(-.50,.10);leafOutline.lineTo(-.33,.40);leafOutline.lineTo(0,.30);leafOutline.lineTo(.33,.40);leafOutline.lineTo(.50,.10);leafOutline.lineTo(.30,-.26);leafOutline.closePath();
 const leafGeometry=new T.ShapeGeometry(leafOutline);
 const leafCanvas=document.createElement('canvas');leafCanvas.width=leafCanvas.height=64;const lg=leafCanvas.getContext('2d')!;lg.fillStyle='#d9e9ba';lg.fillRect(0,0,64,64);lg.strokeStyle='#8ba76f';lg.lineWidth=2;lg.beginPath();lg.moveTo(32,4);lg.lineTo(32,61);for(const y of [16,27,39,50]){lg.moveTo(32,y);lg.lineTo(7,y-11);lg.moveTo(32,y);lg.lineTo(57,y-11);}lg.stroke();lg.fillStyle='#edfacd';for(let i=0;i<18;i++)lg.fillRect((i*19)%61,(i*29)%61,2,2);const leafTexture=new T.CanvasTexture(leafCanvas);leafTexture.colorSpace=T.SRGBColorSpace;leafTexture.magFilter=T.NearestFilter;
 const leafMaterials=['#458f3e','#5fa443','#7ab34d','#99c765'].map(color=>new T.MeshLambertMaterial({color,map:leafTexture,side:T.DoubleSide}));
 const mat=(color:string,surface?:Surface,glow=false)=>{const key=color+surface+glow;let m=materials.get(key);if(!m){m=new T.MeshLambertMaterial({color,map:surface?textures[surface]:null,side:T.DoubleSide,emissive:glow?'#ffd18a':'#000000',emissiveIntensity:glow?.48:0});materials.set(key,m);}return m;};
 function instance(geometry:T.BufferGeometry,m:T.Material,at:T.Vector3,q:T.Quaternion,s:T.Vector3){if(!batches.has(geometry))batches.set(geometry,new Map());const byMat=batches.get(geometry)!;if(!byMat.has(m))byMat.set(m,[]);byMat.get(m)!.push(new T.Matrix4().compose(at,q,s));}
 function box(w:number,h:number,d:number,x:number,y:number,z:number,c:string,surface?:Surface,rz=0,ry=0){instance(cube,mat(c,surface),new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(0,ry,rz)),new T.Vector3(w,h,d));}
 function beam(a:number[],b:number[],w:number,c:string){const start=new T.Vector3(...a),end=new T.Vector3(...b),delta=end.clone().sub(start);instance(cylinder,mat(c),start.add(end).multiplyScalar(.5),new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),delta.clone().normalize()),new T.Vector3(w,delta.length(),w));}
 const timber='#bc8148',lightWood='#e1b273',darkWood='#855433',brass='#c99d50';
 const greens=['#468849','#5b9a47','#79ad4e','#96bf63'];
 let roofLeaves=0,edgeLeaves=0,flowerHeads=0,vineSegments=0,planters=0,hangingPots=0,lanterns=0;
 function leaf(x:number,y:number,z:number,w:number,d:number,angle:number,i:number,horizontal=true){const colour=Math.abs(Math.floor(Math.sin(i*47.13)*917))%4;instance(leafGeometry,leafMaterials[colour],new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(horizontal?new T.Euler(-Math.PI/2+.16*Math.sin(i*2.13),.16*Math.sin(i*1.7),angle):new T.Euler(.12,angle,.22*Math.sin(i))),new T.Vector3(w,d,1));if(horizontal)roofLeaves++;else edgeLeaves++;}
 function bloom(x:number,y:number,z:number,s:number,color:string){flowerHeads++;for(let i=0;i<5;i++){const a=i*Math.PI*2/5;details.shape('leaf',mat(color),s*.51,s*.23,s*.51,x+Math.cos(a)*s*.23,y,z+Math.sin(a)*s*.23);}details.shape('leaf',mat('#f2ce67'),s*.22,s*.21,s*.22,x,y+.035,z);}
 function stem(points:number[][],w=.028){for(let i=1;i<points.length;i++){beam(points[i-1],points[i],w,'#71814a');vineSegments++;}}
 function plant(x:number,z:number,s=.65,color='#e5cf9f',base=0){
  planters++;if(base<.1)blocks.push({x,z,w:s*.95,d:s*.95,bottom:base,top:base+s*2.15});
  details.shape('pot',mat(color,'stone'),s*.85,s,s*.85,x,base+s/2,z);details.shape('round',mat('#fff0d1'),s*.96,.075,s*.96,x,base+s,z);details.shape('round',mat('#655338'),s*.79,.03,s*.79,x,base+s+.025,z);
  for(let i=0;i<12;i++){const a=i*2.399,r=s*(.12+.18*(i%3));const xx=x+Math.cos(a)*r,zz=z+Math.sin(a)*r;beam([x,base+s,z],[xx,base+s*(1.4+(i%3)*.13),zz],.018,'#61944a');details.shape('leaf',mat(greens[i%4],'leaf'),s*.37,s*.90,s*.20,xx,base+s*1.45,zz,Math.cos(a)*.66,a);if(i%4===0)bloom(xx,base+s*1.94,zz,s*.47,['#e8aed2','#faf0d4','#c3b7e7'][i%3]);}
 }
 // Main entrance: 4.65m high framed leaves under the 5.38m facade beam.
 const floor=.04,doorHeight=4.65,doorTop=floor+doorHeight;
 for(const x of [2.2,5.2]){box(.25,5.17,.34,x,2.625,12,timber,'wood');box(.34,.12,.37,x,.10,12,'#bba889','stone');box(.32,.16,.36,x,4.78,12,lightWood,'wood');box(.28,.11,.33,x,5.18,12,lightWood,'wood');}
 box(3.28,.18,.36,3.7,5.28,12,timber,'wood');box(2.93,.12,.25,3.7,doorTop+.055,12,lightWood,'wood');
 // Glazed transom fills the space above the door without reducing its clear height.
 instance(new T.PlaneGeometry(2.72,.49),glass,new T.Vector3(3.7,4.995,12),new T.Quaternion(),new T.Vector3(1,1,1));
 for(const x of [2.8,3.7,4.6])box(.055,.49,.075,x,4.995,12,lightWood,'wood');
 for(const side of [-1,1]){
  const x=3.7+side*1.34,z=12.70,w=1.34;
  // Leaves are held open along their side bays. All frame and glass parts stay out of the walking corridor.
  blocks.push({x,z,w:.19,d:w+.08,bottom:floor,top:doorTop});
  for(const zz of [z-w/2,z+w/2])box(.17,doorHeight,.12,x,floor+doorHeight/2,zz,timber,'wood');
  for(const [yy,hh]of [[.13,.18],[.87,.11],[3.22,.08],[doorTop-.07,.15]])box(.17,hh,w,x,yy,z,lightWood,'wood');
  box(.15,.62,w-.13,x,.49,z,darkWood,'wood');box(.175,.46,w-.30,x,.49,z,lightWood,'wood');
  for(const [yy,hh]of [[2.04,2.28],[3.92,1.29]])instance(new T.PlaneGeometry(w-.14,hh),glass,new T.Vector3(x,yy,z),new T.Quaternion().setFromAxisAngle(new T.Vector3(0,1,0),Math.PI/2),new T.Vector3(1,1,1));
  box(.19,doorHeight-.2,.05,x,2.36,z,lightWood,'wood');
  // Brass pull bars, backplates and hinge knuckles read clearly from both sides.
  for(const face of [-1,1]){const xx=x+face*.145,zz=z+.43;box(.035,.79,.12,xx,1.96,zz,'#735a38');beam([xx+face*.065,1.61,zz],[xx+face*.065,2.31,zz],.052,brass);for(const yy of [1.63,2.29])box(.10,.045,.065,xx+face*.04,yy,zz,brass);}
  for(const yy of [.52,2.35,4.18])beam([x,yy-.085,12.04],[x,yy+.085,12.04],.075,brass);
 }
 // Pixel-edged welcome plaque, drawn locally with the site's cream / timber palette.
 const canvas=document.createElement('canvas');canvas.width=640;canvas.height=120;const ctx=canvas.getContext('2d')!;ctx.fillStyle='#754e2e';ctx.fillRect(0,0,640,120);ctx.fillStyle='#e1b777';ctx.fillRect(6,6,628,108);ctx.fillStyle='#fff1d1';ctx.fillRect(12,12,616,96);ctx.fillStyle='#67452b';ctx.font='bold 55px system-ui,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(tr('锦鲤兔的小窝'),320,61,590);const signTex=new T.CanvasTexture(canvas);signTex.colorSpace=T.SRGBColorSpace;signTex.magFilter=T.NearestFilter;const sign=new T.Mesh(new T.PlaneGeometry(2.48,.465),new T.MeshLambertMaterial({map:signTex}));sign.name='welcome-sign';sign.position.set(3.7,5.04,12.205);group.add(sign);
 // Planters sit around the perimeter, leaving the two entrances and furniture approaches clear.
 plant(-20.65,-9.2,.78,'#e7c59b');plant(-15.2,-9.7,.64,'#88b9ad');plant(-20.65,-1.1,.67,'#cfaa80');plant(-15.15,-3.9,.57,'#e3ce9f');plant(-15.3,5.6,.62,'#8ab7b0');
 // A small display console, books and pottery in the sheltered north corner.
 blocks.push({x:-18.15,z:-9.48,w:2.15,d:.52,bottom:0,top:.92});box(2.15,.10,.52,-18.15,.88,-9.48,lightWood,'wood');
 for(const x of [-19.03,-17.27])for(const z of [-9.63,-9.33])box(.09,.83,.09,x,.42,z,timber,'wood');
 for(let i=0;i<3;i++)box(.43,.052,.30,-18.45,.97+i*.055,-9.46,['#96b8ac','#d9b577','#eee2c2'][i]);
 plant(-17.65,-9.48,.25,'#f3e4c3',.95);details.shape('soft',mat('#8bb6bb'),.24,.39,.24,-18.94,1.12,-9.46);
 // Bench cushions and a folded woven throw fit within its existing footprint.
 for(const x of [-18.75,-17.3]){details.shape('soft',mat(x<-18?'#e7bba0':'#a3c5bb','fabric'),.60,.42,.22,x,.93,3.94,0,0);}
 box(.72,.035,.65,-18.1,.60,3.7,'#c9b5d3','fabric');for(let i=0;i<8;i++)box(.028,.014,.62,-18.55+i*.084,.625,3.7,'#eee5cf');
 // Tea tray, ceramic pot, cups and a tiny flower vase on the veranda table.
 box(.90,.035,.57,-18.55,.89,-5.82,darkWood,'wood');box(.81,.015,.49,-18.55,.915,-5.82,'#cba36e','wood');
 details.shape('soft',mat('#e4ede0'),.28,.25,.28,-18.68,1.06,-5.82);details.shape('round',mat('#afbe9a'),.21,.035,.21,-18.68,1.20,-5.82);beam([-18.60,1.08,-5.82],[-18.39,1.15,-5.82],.08,'#e4ede0');
 for(const z of [-5.98,-5.65]){details.shape('round',mat('#fff2d8'),.14,.15,.14,-18.27,.995,z);details.shape('round',mat('#a57445'),.105,.013,.105,-18.27,1.077,z);}
 // Low side table and sculptural vase remain beside the perimeter, away from the bench approach.
 blocks.push({x:-20.8,z:6.05,w:.65,d:.65,bottom:0,top:.7});box(.65,.075,.65,-20.8,.66,6.05,lightWood,'wood');for(const dx of [-.23,.23])for(const dz of [-.23,.23])box(.055,.64,.055,-20.8+dx,.32,6.05+dz,timber,'wood');
 details.shape('soft',mat('#e6dabd'),.21,.31,.21,-20.8,.86,6.05);for(let i=0;i<3;i++){beam([-20.8,.97,6.05],[-20.97+i*.16,1.36+i*.04,6.05],.015,'#759549');bloom(-20.97+i*.16,1.36+i*.04,6.05,.22,['#fff1cc','#eab2cf','#c7b6df'][i]);}
 const roofY=raiseY(3.40);
 // Dense, overlapping ivy covers the complete 8.1 x 18.2m roof rather than isolated stripes.
 const grid={cols:19,rows:43,x0:-21.94,x1:-14.06,z0:-11.03,z1:7.02};
 for(let row=0;row<grid.rows;row++)for(let col=0;col<grid.cols;col++){
  const i=row*grid.cols+col,x=grid.x0+col*(grid.x1-grid.x0)/(grid.cols-1)+.09*Math.sin(i*11.31),z=grid.z0+row*(grid.z1-grid.z0)/(grid.rows-1)+.09*Math.sin(i*5.73),size=.86+.10*Math.sin(i*7.37);
  leaf(x,roofY+.11+.075*Math.sin(i*1.7),z,size,size*1.06,i*2.399,i);
  if((row+col)%3===0)leaf(x+.12,roofY+.22,z-.08,.67,.72,i*1.81,i+1);
  if((row*3+col)%19===0)bloom(x,roofY+.20,z,.27,['#f5d5e5','#eee2f3','#fff0d6'][i%3]);
 }
 for(const x of [-21.8,-19.5,-17.1,-14.4]){stem(Array.from({length:27},(_,i)=>[x+Math.sin(i*.9)*.14,roofY+.025,-10.8+i*.67]),.045);}
 // Vines climb actual posts; shorter tendrils hang from the eaves, above head height.
 for(const z of [-9.8,-5.2,.1,5.8]){
  const points=Array.from({length:25},(_,i)=>{const t=i/24;return[-21.6+Math.cos(t*20)*.19,.35+t*(roofY-.20),z+Math.sin(t*20)*.19];});stem(points,.036);
  for(let i=0;i<18;i++){const t=i/17;leaf(-21.85+Math.sin(i)*.10,.65+t*(roofY-.65),z+.18*Math.cos(i),.36,.44,-Math.PI/2,i,false);}
 }
 for(let i=0;i<34;i++){
  const west=i<23,x=west?-22.02:-21.75+(i-23)*.71,z=west?-10.6+i*.78:7.13,length=.38+(i%5)*.12;
  stem(Array.from({length:7},(_,j)=>[x+.075*Math.sin(j*1.5+i),roofY-j*length/6,z+.065*Math.sin(j+i)]),.018);
  for(let j=0;j<5;j++){leaf(x+.09*Math.sin(j+i),roofY-.13-j*length/5,z,.29,.32,west?-Math.PI/2:0,i+j,false);if(i%3===0&&j>1)bloom(x,roofY-.16-j*length/5,z,.19,i%2?'#d4b4e5':'#fff0d4');}
 }
 for(const [x,z]of [[-20.6,-8.6],[-15.0,-8.6],[-20.6,4.8]]){
  hangingPots++;const bottom=roofY-.88;for(const dx of [-.19,.19])beam([x,roofY-.10,z],[x+dx,bottom+.24,z],.015,darkWood);
  details.shape('pot',mat('#d3ad7d'),.43,.34,.43,x,bottom,z);for(let i=0;i<8;i++){const a=i*2.4;details.shape('leaf',mat(greens[i%4]),.26,.34,.16,x+Math.cos(a)*.20,bottom+.17,z+Math.sin(a)*.20,0,a);leaf(x+Math.cos(a)*.25,bottom-.19,z+Math.sin(a)*.25,.23,.30,a,i,false);}
 }
 for(const z of [-8.6,-2,4.8]){
  lanterns++;const y=roofY-.62;beam([-18,roofY-.16,z],[-18,y+.24,z],.025,darkWood);details.shape('soft',mat('#ffe2a6',undefined,true),.37,.42,.37,-18,y,z);
  for(const dy of [-.25,.25])box(.49,.055,.49,-18,y+dy,z,timber,'wood');for(const dx of [-.20,.20])for(const dz of [-.20,.20])box(.035,.49,.035,-18+dx,y,z+dz,darkWood);
 }
 details.finish();let instances=0;for(const [g,byMat]of batches)for(const [m,transforms]of byMat){const mesh=new T.InstancedMesh(g,m,transforms.length);transforms.forEach((t,i)=>mesh.setMatrixAt(i,t));mesh.castShadow=true;mesh.receiveShadow=true;mesh.computeBoundingSphere();group.add(mesh);instances+=transforms.length;}
 return{entrance:{doorHeight,doorTop,facadeBeam:raiseY(3.6),clearWidth:2.49,openLeaves:2,transom:true,brassHandles:4,plaque:true,leafColliders:[{x:2.36,z:12.7},{x:5.04,z:12.7}]},pavilion:{roofY,roofBounds:{x0:-22.05,x1:-13.95,z0:-11.25,z1:7.25},grid,roofLeaves,edgeLeaves,vineSegments,flowerHeads,planters,hangingPots,lanterns,teaSet:true,benchCushions:2,instances},groupName:group.name};
}
