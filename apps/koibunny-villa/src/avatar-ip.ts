import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {canvasTexture} from './textures';
import type {ActivityPose} from './activity';

export function createBunny(){
 const root=new T.Group(),body=new T.Group();root.name='koibunny-lop-ear-IP';root.add(body);
 const fur=canvasTexture(64,g=>{g.fillStyle='#f2a052';g.fillRect(0,0,64,64);for(let i=0;i<95;i++){g.fillStyle=i%3?'#f5ab63':'#e7984c';g.fillRect((i*17+9)%63,(i*29+5)%61,1,2);}});
 const mats={orange:new T.MeshLambertMaterial({color:'#ffe8db',map:fur}),light:new T.MeshLambertMaterial({color:'#ffb76b'}),white:new T.MeshLambertMaterial({color:'#fff6e5',emissive:'#fff3df',emissiveIntensity:.12}),pink:new T.MeshLambertMaterial({color:'#f29d9d'}),pinkLight:new T.MeshLambertMaterial({color:'#ffc3b4'}),ink:new T.MeshBasicMaterial({color:'#472718',side:T.BackSide}),line:new T.MeshBasicMaterial({color:'#573021'}),blue:new T.MeshLambertMaterial({color:'#227eb2'}),blueDark:new T.MeshLambertMaterial({color:'#175786'}),gold:new T.MeshBasicMaterial({color:'#b96a26'}),brown:new T.MeshBasicMaterial({color:'#773319'}),pupil:new T.MeshBasicMaterial({color:'#23191b'}),shine:new T.MeshBasicMaterial({color:'#fffdf4'}),mouth:new T.MeshBasicMaterial({color:'#96332e'}),tongue:new T.MeshBasicMaterial({color:'#f36d75'})};
 const sphere=new T.SphereGeometry(.5,28,18),outlines:T.Mesh[]=[];
 function mesh(parent:T.Object3D,geo:T.BufferGeometry,m:T.Material,x=0,y=0,z=0,outline=false){const o=new T.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;parent.add(o);if(outline){const ink=new T.Mesh(geo,mats.ink);ink.scale.setScalar(1.035);o.add(ink);ink.castShadow=false;outlines.push(ink);}return o;}
 function oval(parent:T.Object3D,w:number,h:number,d:number,x:number,y:number,z:number,m:T.Material,outline=false){const o=mesh(parent,sphere,m,x,y,z,outline);o.scale.set(w,h,d);return o;}
 function box(parent:T.Object3D,w:number,h:number,d:number,x:number,y:number,z:number,m:T.Material){return mesh(parent,new RoundedBoxGeometry(w,h,d,2,Math.min(w,h,d)*.22),m,x,y,z);}
 function stroke(parent:T.Object3D,points:number[][],radius:number,m:T.Material){return mesh(parent,new T.TubeGeometry(new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p))),16,radius,6,false),m);}
 function lock(parent:T.Object3D,base:number[],bend:number[],tip:number[],radius:number,m:T.Material){
  const curve=new T.QuadraticBezierCurve3(new T.Vector3(),new T.Vector3(...bend),new T.Vector3(...tip)),frames=curve.computeFrenetFrames(12,false),vertices:number[]=[],uvs:number[]=[],indices:number[]=[];
  for(let i=0;i<=12;i++){const t=i/12,p=curve.getPoint(t),r=radius*Math.pow(1-t,.75)+.001;for(let j=0;j<=8;j++){const a=j/8*Math.PI*2,v=p.clone().addScaledVector(frames.normals[i],Math.cos(a)*r).addScaledVector(frames.binormals[i],Math.sin(a)*r*.65);vertices.push(v.x,v.y,v.z);uvs.push(j/8,t);if(i<12&&j<8){const n=i*9+j;indices.push(n,n+1,n+9,n+1,n+10,n+9);}}}
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uvs,2));geo.setIndex(indices);geo.computeVertexNormals();return mesh(parent,geo,m,base[0],base[1],base[2],true);
 }
 const pear=new T.LatheGeometry([[0,-.35],[.14,-.35],[.26,-.28],[.31,-.10],[.285,.10],[.20,.28],[.10,.32],[0,.32]].map(p=>new T.Vector2(...p)),28);const torso=mesh(body,pear,mats.orange,0,.53,0,true);torso.scale.z=.80;
 oval(body,.43,.54,.095,0,.47,.221,mats.white);
 const tail=new T.Group();tail.position.set(0,.36,-.26);body.add(tail);oval(tail,.21,.22,.22,0,0,0,mats.white,true);for(const [x,y,z]of [[-.075,.02,-.015],[.06,.045,-.025],[-.02,.08,-.03]])oval(tail,.095,.105,.095,x,y,z,mats.white);
 const head=new T.Group();head.position.y=1.075;body.add(head);oval(head,.79,.68,.64,0,0,0,mats.orange,true);
 // Real white muzzle volumes remain visible in profile.
 for(const side of [-1,1]){oval(head,.36,.275,.19,side*.145,-.155,.245,mats.white);for(let i=0;i<3;i++)lock(head,[side*.27,-.12-i*.05,.25],[side*.035,-.006,.015],[side*(.105-i*.012),.015-i*.009,0],.028-i*.003,mats.white);}
 oval(head,.42,.18,.17,0,-.235,.27,mats.white);
 const openEyes=new T.Group(),closedEyes=new T.Group();openEyes.position.z=-.026;head.add(openEyes,closedEyes);closedEyes.visible=false;
 for(const side of [-1,1]){
  const x=side*.172;
  oval(openEyes,.245,.29,.11,x,.055,.266,mats.line);oval(openEyes,.223,.272,.105,x,.050,.278,mats.shine);
  const irisGeo=sphere.clone(),colors:number[]=[];const irisPositions=irisGeo.getAttribute('position');for(let i=0;i<irisPositions.count;i++){const t=irisPositions.getY(i)+.5,c=new T.Color('#c47b2a').lerp(new T.Color('#562715'),t);colors.push(c.r,c.g,c.b);}irisGeo.setAttribute('color',new T.Float32BufferAttribute(colors,3));const irisMat=new T.MeshBasicMaterial({vertexColors:true}),iris=mesh(openEyes,irisGeo,irisMat,x-side*.012,.036,.324);iris.scale.set(.139,.211,.045);oval(openEyes,.077,.150,.025,x-side*.012,.068,.346,mats.pupil);
  oval(openEyes,.041,.047,.012,x-.027,.119,.363,mats.shine);oval(openEyes,.015,.019,.011,x+.027,.013,.363,mats.shine);
  const brow=[[-.075,.215],[-.04,.244],[0,.251],[.04,.244],[.075,.215]].map(([dx,y])=>{const xx=x+dx;return[xx,y,.32*Math.sqrt(Math.max(.01,1-(xx/.395)**2-(y/.34)**2))+.009];});stroke(head,brow,.018,mats.white);
  stroke(closedEyes,[[x-.082,.052,.297],[x-.035,.025,.321],[x+.04,.026,.319],[x+.082,.05,.298]],.012,mats.line);
  for(let i=0;i<2;i++)stroke(head,[[side*.22,-.126-i*.042,.335],[side*.28,-.12-i*.04,.322],[side*.335,-.105-i*.041,.30]],.006,mats.white);
 }
 const noseShape=new T.Shape();noseShape.moveTo(-.055,.018);noseShape.quadraticCurveTo(0,.055,.055,.018);noseShape.quadraticCurveTo(.055,-.006,0,-.037);noseShape.quadraticCurveTo(-.055,-.006,-.055,.018);
 mesh(head,new T.ExtrudeGeometry(noseShape,{depth:.018,bevelEnabled:true,bevelSegments:2,steps:1,bevelSize:.008,bevelThickness:.006}),mats.pink,0,-.092,.354);
 oval(head,.033,.010,.008,-.012,-.077,.382,mats.pinkLight);
 const smile=new T.Group(),sleepSmile=new T.Group();head.add(smile,sleepSmile);sleepSmile.visible=false;
 const mouthShape=new T.Shape();mouthShape.moveTo(-.075,-.17);mouthShape.quadraticCurveTo(0,-.215,.075,-.17);mouthShape.quadraticCurveTo(.06,-.30,0,-.30);mouthShape.quadraticCurveTo(-.06,-.30,-.075,-.17);mesh(smile,new T.ShapeGeometry(mouthShape,20),mats.mouth,0,0,.367);oval(smile,.079,.040,.012,0,-.269,.378,mats.tongue);
 stroke(smile,[[-.11,-.153,.355],[-.085,-.183,.369],[-.036,-.182,.377],[0,-.158,.382],[.036,-.182,.377],[.085,-.183,.369],[.11,-.153,.355]],.009,mats.line);
 stroke(sleepSmile,[[-.05,-.187,.368],[0,-.20,.378],[.05,-.187,.368]],.008,mats.line);
 oval(head,.28,.105,.19,0,.30,.13,mats.orange);
 for(const [bx,by,bz,tx,ty,tz,r]of [[-.015,.289,.09,-.25,.13,.10,.047],[0,.30,.08,-.16,.22,.035,.052],[.015,.31,.06,-.035,.24,.01,.048],[.02,.30,.09,.09,.19,.10,.047],[.015,.28,.12,.23,.13,.07,.042],[0,.27,.15,.15,.025,.14,.043]])lock(head,[bx,by,bz],[tx*.3,ty*.65,tz*.2],[tx*.9,ty*.65,tz],r,mats.orange);
 const ears:T.Group[]=[];
 for(const side of [-1,1]){
  const ear=new T.Group();ear.position.set(side*.285,.255,0);head.add(ear);ears.push(ear);
  const curve=new T.CubicBezierCurve3(new T.Vector3(),new T.Vector3(side*.15,-.06,.005),new T.Vector3(side*.26,-.47,.025),new T.Vector3(side*.22,-.65,.08));
  function frame(t:number){const center=curve.getPoint(t),tangent=curve.getTangent(t).normalize(),n=new T.Vector3(1,0,0).addScaledVector(tangent,-tangent.x).normalize(),front=new T.Vector3().crossVectors(tangent,n).normalize(),shape=Math.pow(Math.max(0,Math.sin(Math.PI*t)),.30);return {center,n,front,width:(.103+t*.035)*shape,depth:.062*shape};}
  const vertices:number[]=[],uvs:number[]=[],indices:number[]=[];for(let i=0;i<=24;i++){const t=i/24,f=frame(t);for(let j=0;j<=16;j++){const a=j/16*Math.PI*2,v=f.center.clone().addScaledVector(f.n,Math.cos(a)*f.width).addScaledVector(f.front,Math.sin(a)*f.depth);vertices.push(v.x,v.y,v.z);uvs.push(j/16,t);if(i<24&&j<16){const n=i*17+j;indices.push(n,n+1,n+17,n+1,n+18,n+17);}}}
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uvs,2));geo.setIndex(indices);geo.computeVertexNormals();mesh(ear,geo,mats.orange,0,0,0,true);
  function lining(width:number,start:number,end:number,m:T.Material,offset:number){const vs:number[]=[],uv:number[]=[],ix:number[]=[];for(let i=0;i<=24;i++){const t=start+(end-start)*i/24,f=frame(t),cap=Math.pow(Math.max(0,Math.sin(Math.PI*i/24)),.3);for(let j=0;j<=10;j++){const u=(j/10*2-1)*width*cap,v=f.center.clone().addScaledVector(f.n,u*f.width).addScaledVector(f.front,Math.sqrt(1-u*u)*f.depth+offset);vs.push(v.x,v.y,v.z);uv.push(j/10,i/24);if(i<24&&j<10){const n=i*11+j;ix.push(n,n+11,n+1,n+1,n+11,n+12);}}}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(vs,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals();mesh(ear,g,m);}
  lining(.83,.055,.975,mats.white,.003);lining(.61,.085,.88,mats.pink,.006);
 }
 const arms:T.Group[]=[],legs:T.Group[]=[];
 for(const side of [-1,1]){
  const a=new T.Group();a.position.set(side*.30,.735,0);body.add(a);oval(a,.175,.34,.20,side*.018,-.145,.008,mats.orange,true);oval(a,.175,.14,.205,side*.025,-.292,.023,mats.white);arms.push(a);
  const leg=new T.Group();leg.position.set(side*.15,.32,0);body.add(leg);oval(leg,.215,.255,.24,0,-.065,0,mats.orange,true);oval(leg,.245,.135,.34,0,-.23,.063,mats.white,true);for(const dx of [-.045,.045])stroke(leg,[[dx,-.215,.211],[dx,-.241,.222],[dx,-.258,.203]],.0045,mats.light);legs.push(leg);
 }
 stroke(body,[[-.18,.80,.11],[-.19,.79,-.07],[0,.78,-.19],[.19,.79,-.07],[.18,.80,.11]],.019,mats.blueDark);
 for(const side of [-1,1])stroke(body,[[side*.18,.80,.13],[side*.11,.68,.24],[0,.57,.285]],.020,mats.blueDark);
 box(body,.042,.066,.025,0,.565,.299,mats.blue);box(body,.198,.234,.035,0,.434,.299,mats.blueDark);box(body,.174,.210,.012,0,.434,.322,mats.blue);
 const badge=canvasTexture(64,g=>{g.fillStyle='#e9f7ff';g.fillRect(0,0,64,64);g.strokeStyle='#82c8ed';g.lineWidth=3;g.strokeRect(3,3,58,58);g.fillStyle='#f4ad62';g.beginPath();g.ellipse(32,37,19,16,0,0,Math.PI*2);g.fill();for(const x of [20,43]){g.beginPath();g.ellipse(x,18,6,14,x===20?-.3:.3,0,Math.PI*2);g.fill();}g.fillStyle='#f1a0a4';g.fillRect(18,8,4,13);g.fillRect(41,8,4,13);g.fillStyle='#fff4e3';g.beginPath();g.ellipse(32,43,16,10,0,0,Math.PI*2);g.fill();g.fillStyle='#3a2a24';g.fillRect(22,33,5,7);g.fillRect(39,33,5,7);g.fillStyle='#eb8490';g.fillRect(29,41,7,4);});
 const badgeMat=new T.MeshBasicMaterial({map:badge}),badgeFace=mesh(body,new T.PlaneGeometry(.145,.18),badgeMat,0,.434,.330);badgeFace.name='rabbit-ID-badge';
 const fp=new T.Group();for(const side of [-1,1]){oval(fp,.155,.16,.25,side*.29,-.28,-.52,mats.orange);oval(fp,.145,.10,.10,side*.29,-.25,-.64,mats.white);}fp.visible=false;
 const food=new T.Group();body.add(food);food.position.set(-.13,.61,.39);oval(food,.29,.10,.25,0,0,0,mats.white);oval(food,.23,.035,.19,0,.065,0,mats.light);food.visible=false;
 const spoon=new T.Group();arms[1].add(spoon);box(spoon,.035,.035,.23,0,-.34,.12,mats.blueDark);oval(spoon,.09,.025,.09,0,-.34,.25,mats.white);spoon.visible=false;
 const cloth=new T.Group();body.add(cloth);cloth.position.set(0,.62,.43);const clothLeft=new T.Group(),clothRight=new T.Group();cloth.add(clothLeft,clothRight);box(clothLeft,.30,.025,.32,-.15,0,0,mats.blue);box(clothRight,.30,.025,.32,.15,0,0,mats.blue);cloth.visible=false;
 const fpFood=food.clone(true),fpSpoon=spoon.clone(true),fpCloth=cloth.clone(true);fpFood.position.set(-.14,-.28,-.52);fpSpoon.position.set(.23,.1,-.67);fpCloth.position.set(0,-.3,-.65);fp.add(fpFood,fpSpoon,fpCloth);fp.traverse(o=>{if(o instanceof T.Mesh)o.castShadow=false;});
 const fadeMats=new Set<T.Material>();for(const g of [root,fp])g.traverse(o=>{if(o instanceof T.Mesh)for(const m of Array.isArray(o.material)?o.material:[o.material])fadeMats.add(m);});let opacity=1,sleepEyes=false,time=0;
 function setOpacity(value:number){if(Math.abs(value-opacity)<.002)return;opacity=value;fadeMats.forEach(m=>{const hash=value<.999;if(m.alphaHash!==hash){m.alphaHash=hash;m.needsUpdate=true;}m.opacity=value;});outlines.forEach(o=>o.visible=value>.97);}
 function animate(dt:number,moving:boolean,pose:ActivityPose,reducedMotion:boolean){time+=dt;const phase=time*9,walk=moving?1:0,b=pose.blend,t=pose.time,k=pose.kind,sitting=k==='sit'||k==='eat',soft=reducedMotion?.45:1;
  body.rotation.set(k==='sleep'?-Math.PI/2*b:0,0,k==='stretch'?Math.sin(t*2)*.12*b*soft:0);body.position.y=moving&&!reducedMotion?Math.abs(Math.sin(phase))*.025:k==='sleep'?Math.sin(t*1.7)*.009*b*soft:0;
  arms.forEach((a,i)=>{a.rotation.set(Math.sin(phase+i*Math.PI)*.48*walk+(sitting?-.55*b:0),0,i===0?-.12:.12);if(k==='eat')a.rotation.x=(-1.15+(i===1?Math.sin(t*3.2)*.38:0)*soft)*b;if(k==='wash'||k==='fold'){a.rotation.x=(-1.5+Math.sin(t*5+i)*.13*soft)*b;a.rotation.z=(i===0?.45:-.45)*b;}if(k==='stretch'){a.rotation.z=(i===0?-1:1)*(1.8+Math.sin(t*2.2)*.65*soft)*b;a.rotation.x=-.15*b;}});
  legs.forEach((l,i)=>{l.rotation.x=sitting?-1.35*b:Math.sin(phase+(1-i)*Math.PI)*.48*walk;l.position.x=(i===0?-1:1)*(k==='stretch'?.23:.15);});head.rotation.z=moving&&!reducedMotion?Math.sin(phase*.5)*.018:0;
  ears.forEach((e,i)=>{e.rotation.x=reducedMotion?0:Math.sin(phase+i)*.055*walk;e.rotation.z=reducedMotion?0:Math.sin(phase*.6+i)*.025*walk;});fp.position.y=moving&&!reducedMotion?Math.sin(phase)*.018:0;
  food.visible=spoon.visible=k==='eat'&&b>.2;cloth.visible=k==='fold'&&b>.2;clothLeft.rotation.z=Math.max(0,Math.sin(t*3))*1.5*b;clothRight.rotation.z=-Math.max(0,Math.sin(t*3+1))*1.5*b;sleepEyes=k==='sleep'&&b>.7;openEyes.visible=smile.visible=!sleepEyes;closedEyes.visible=sleepSmile.visible=sleepEyes;
  fpFood.visible=fpSpoon.visible=food.visible;fpCloth.visible=cloth.visible;fpCloth.children[0].rotation.z=clothLeft.rotation.z;fpCloth.children[1].rotation.z=clothRight.rotation.z;fp.position.y+=k==='wash'||k==='eat'||k==='fold'?Math.sin(t*4)*.02*b*soft:0;fpSpoon.rotation.x=Math.sin(t*3.2)*.35*b*soft;fp.rotation.x=k==='wash'?Math.sin(t*5)*.04*b*soft:0;
 }
 function dispose(){const geos=new Set<T.BufferGeometry>(),materials=new Set<T.Material>();for(const g of [root,fp])g.traverse(o=>{if(o instanceof T.Mesh){geos.add(o.geometry);for(const m of Array.isArray(o.material)?o.material:[o.material])materials.add(m);}});geos.forEach(g=>g.dispose());materials.forEach(m=>m.dispose());fur.dispose();badge.dispose();}
 return {root,fp,animate,setOpacity,dispose,joints:()=>({armL:arms[0].rotation.x,armR:arms[1].rotation.x,legL:legs[0].rotation.x,legR:legs[1].rotation.x,bodyX:body.rotation.x,bodyZ:body.rotation.z,opacity,food:food.visible,cloth:cloth.visible,clothFold:clothLeft.rotation.z,sleepEyes})};
}
