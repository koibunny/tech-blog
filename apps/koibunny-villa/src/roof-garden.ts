import * as T from 'three';
import type {Surface} from './textures';
import {raiseY,levelOffset} from './storeys';
type Box=(w:number,h:number,d:number,x:number,y:number,z:number,color:string,surface?:Surface,rz?:number,ry?:number)=>void;
export function addRoofGarden(root:T.Group,box:Box,beam:(a:number[],b:number[],w:number,c:string)=>void,foliage:(w:number,h:number,d:number,x:number,y:number,z:number,c:string)=>void,glass:T.Material,onPergola:()=>void=()=>{}){
 const timber='#cf985c',angle=.315;let tiles=0,leaves=0,grapes=0;
 // Exterior slate sits over the existing timber lining: visible joints and staggered courses.
 for(const side of [-1,1])for(let row=0;row<16;row++)for(let col=0;col<41;col++){
  const u=.27+row*.52,z=-12.6+col*.435+(row%2?.17:0);if(z>4.95)continue;
  const x=-7+side*u*Math.cos(angle),y=10.06-u*Math.sin(angle)+.125;
  const color=['#637da1','#7187a8','#5b7296','#7a91b0'][(row*7+col*3)%4];
  box(.575,.060,.462,x,y,z,color,undefined,-side*angle);tiles++;
  box(.028,.014,.425,x+side*.255*Math.cos(angle),y-.255*Math.sin(angle)+.037,z,'#a3b5cd',undefined,-side*angle);
 }
 for(let i=0;i<42;i++)box(.34,.21,.45,-7,10.22,-12.85+i*.435,i%3?'#dda35d':'#e8b975','wood');
 for(const side of [-1,1])beam([-7+side*8.1,7.45,-13],[-7+side*8.1,7.45,5.1],.20,timber);
 for(const z of [-13,5.1])for(const side of [-1,1])beam([-7,10.14,z],[-7+side*8.1,7.48,z],.22,timber);
 // Closed glazed gables follow the roof pitch; timber uprights make the window divisions legible.
 for(const z of [-12.86,4.96]){
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute([-15.1,raiseY(7.38),z,-7,raiseY(10.05),z,1.1,raiseY(7.38),z],3));geo.setIndex([0,1,2]);geo.computeVertexNormals();const pane=new T.Mesh(geo,glass);pane.name='roof-glazed-gable';root.add(pane);
  beam([-15.1,7.42,z],[1.1,7.42,z],.16,timber);
  for(const x of [-13,-10,-7,-4,-1]){const top=10.05-Math.abs(x+7)*Math.tan(angle)-.06;beam([x,7.42,z],[x,top,z],.13,timber);}
  beam([-12.4,8.24,z],[-1.6,8.24,z],.11,timber);
 }
 // A stable rectangle of main beams carries the cross rafters and their diagonal braces.
 onPergola();const posts=[];for(const x of [1.8,8.2])for(const z of [-14.3,-8.5]){posts.push([x,z]);box(.26,2.85,.26,x,9.065,z,timber,'wood');box(.42,.16,.42,x,7.73,z,'#b59773','stone');box(.33,.16,.33,x,10.53,z,'#e0b278','wood');}
 for(const x of [1.8,8.2])box(.23,.28,6.8,x,10.36,-11.4,timber,'wood');
 for(const z of [-14.3,-8.5])box(7.35,.28,.23,5,10.36,z,timber,'wood');
 for(let i=0;i<9;i++)box(7.35,.19,.13,5,10.60,-14.55+i*.79,'#e1b67c','wood');
 for(const [x,z]of posts){const dx=x<5?1:-1,dz=z<-11?1:-1;beam([x,9.60,z],[x+dx*.7,10.32,z],.13,timber);beam([x,9.60,z],[x,10.32,z+dz*.7],.13,timber);}
 const stem=new T.MeshLambertMaterial({color:'#695a30'});let vineTubes=0;
 function vine(points:T.Vector3[],radius=.024){const geometry=new T.TubeGeometry(new T.CatmullRomCurve3(points.map(p=>new T.Vector3(p.x,levelOffset(p.y,2),p.z))),32,radius,5,false),mesh=new T.Mesh(geometry,stem);mesh.castShadow=true;root.add(mesh);vineTubes++;}
 for(const [x,z]of posts){vine(Array.from({length:14},(_,i)=>{const t=i/13;return new T.Vector3(x+Math.cos(t*15)*.15,7.8+t*2.9,z+Math.sin(t*15)*.15);}));}
 for(let row=0;row<5;row++){
  const z=-14.1+row*1.28;vine(Array.from({length:20},(_,i)=>new T.Vector3(1.8+i*6.4/19,10.72+Math.sin(i*.6)*.06,z+Math.sin(i*.9)*.15)),.020);
  for(let i=0;i<15;i++){const x=1.85+i*.455,zz=z+Math.sin(i*1.9)*.22;
   for(let j=0;j<3;j++){const a=j*2.1+i;foliage(.31,.07,.32,x+Math.cos(a)*.14,10.76+j*.015,zz+Math.sin(a)*.18,['#5a983c','#79b545','#98c957'][(i+j)%3]);leaves++;}
   if(i%4===row%4){const top=10.45;beam([x,10.70,zz],[x,top,zz],.016,'#718347');for(let layer=0;layer<4;layer++)for(let j=0;j<4-layer;j++){const a=j*2.4+layer;foliage(.09,.095,.09,x+Math.cos(a)*(.11-layer*.022),top-layer*.09,zz+Math.sin(a)*(.11-layer*.022),['#805397','#9b6eb3','#6a448b'][(j+layer)%3]);grapes++;}}
  }
 }
 return{roof:{tiles,finish:'staggered-blue-grey-slate',timberLining:true,ridgeCaps:42,glazedGables:2},pergola:{posts:posts.length,mainBeams:4,rafters:9,braces:8,vineTubes,leaves,grapes,top:levelOffset(10.79,2)}};
}
