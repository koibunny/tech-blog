import * as T from 'three';
import {HEIGHTS} from './storeys';
import type {Block} from './navigation';
export function createRoofSwing(root:T.Group,blocks:Block[]){
 const floor=HEIGHTS[2],frame=new T.Group();frame.name='roof-swing';root.add(frame);const timber=new T.MeshLambertMaterial({color:'#bf874f'}),rope=new T.MeshLambertMaterial({color:'#ddc59a'}),fabric=new T.MeshLambertMaterial({color:'#8dbcb6'});const centre=new T.Vector3(5.5,floor+2.9,8.8);
 function bar(parent:T.Group,a:T.Vector3,b:T.Vector3,width:number,material:T.Material){const d=b.clone().sub(a),o=new T.Mesh(new T.CylinderGeometry(width,width,d.length(),8),material);o.position.copy(a).add(b).multiplyScalar(.5);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());o.castShadow=true;parent.add(o);}
 for(const x of [4.1,6.9]){for(const z of [7.8,9.8]){bar(frame,new T.Vector3(x,floor+.06,z),new T.Vector3(x,floor+2.9,8.8),.075,timber);blocks.push({x,z,w:.25,d:.25,bottom:floor,top:floor+2.9});}bar(frame,new T.Vector3(x,floor+.85,8.08),new T.Vector3(x,floor+.85,9.52),.055,timber);}
 bar(frame,new T.Vector3(3.8,centre.y,8.8),new T.Vector3(7.2,centre.y,8.8),.105,timber);
 const pivot=new T.Group();pivot.position.copy(centre);frame.add(pivot);const length=2.1;
 for(const x of [-.76,.76])for(const z of [-.25,.25])bar(pivot,new T.Vector3(x,0,z),new T.Vector3(x,-length,z),.018,rope);
 function part(w:number,h:number,d:number,x:number,y:number,z:number,m:T.Material){const mesh=new T.Mesh(new T.BoxGeometry(w,h,d),m);mesh.position.set(x,y,z);mesh.castShadow=mesh.receiveShadow=true;pivot.add(mesh);}
 part(1.9,.12,.72,0,-length,0,timber);part(1.76,.10,.64,0,-length+.1,0,fabric);part(1.9,.64,.09,0,-length+.36,-.33,timber);for(const x of [-.91,.91])part(.10,.30,.72,x,-length+.16,0,timber);
 blocks.push({x:5.5,z:8.8,w:2.05,d:.85,bottom:floor,top:floor+1.5});let angle=0,blend=0;
 return{update:(time:number,b:number,reduced:boolean)=>{blend=b;angle=Math.sin(time*1.6)*.10*b*(reduced?.25:1);pivot.rotation.x=angle;},snapshot:()=>({angle,blend,deltaY:(1-Math.cos(angle))*length,deltaZ:-Math.sin(angle)*length,floor,centre:centre.toArray(),seatHeight:floor+.8,legs:4,insideRailing:true})};
}
