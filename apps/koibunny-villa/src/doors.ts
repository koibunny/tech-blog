import {tr} from './i18n';
import * as T from 'three';
import type {Block,Point} from './navigation';
import type {Level} from './floors';
import {raiseY} from './storeys';
export interface DoorSpec{id:string;name:string;x:number;z:number;y:number;width:number;height:number;turn:boolean;level:Level}
export function createDoors(root:T.Group,blocks:Block[],glass:T.Material){
 const doors:Array<{spec:DoorSpec;leaf:T.Group;block:Block;open:boolean;progress:number;blocked:boolean}>=[];
 const wood=new T.MeshLambertMaterial({color:'#b77d4e'}),metal=new T.MeshLambertMaterial({color:'#e8bc61'});let revision=0;
 function part(group:T.Group,w:number,h:number,d:number,x:number,y:number,z:number,m:T.Material){const o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.castShadow=m!==glass;group.add(o);}
 function add(spec:DoorSpec){
  const pivot=new T.Group();pivot.position.set(spec.x,raiseY(spec.y),spec.z);pivot.rotation.y=spec.turn?Math.PI/2:0;root.add(pivot);
  const leaf=new T.Group();pivot.add(leaf);const w=spec.width,h=spec.height*1.5;
  // Transparent centre inside a thin timber frame.
  for(const x of [-w/2+.045,w/2-.045])part(leaf,.09,h,.09,x,h/2,0,wood);
  for(const y of [.05,h-.05])part(leaf,w,.10,.09,0,y,0,wood);
  part(leaf,w,.07,.075,0,.36,0,wood);
  const pane=new T.Mesh(new T.PlaneGeometry(w-.18,h-.22),glass);pane.position.y=h/2;leaf.add(pane);
  part(leaf,.055,.32,.07,w/2-.22,1.15,.075,metal);
  // A fixed head track makes the sliding direction legible in both views.
  part(pivot,w*2+.2,.12,.16,-w*.5,h+.07,0,wood);
  const block:Block={x:spec.x,z:spec.z,w:spec.turn?.12:w,d:spec.turn?w:.12,bottom:spec.y,top:spec.y+spec.height};blocks.push(block);
  doors.push({spec,leaf,block,open:false,progress:0,blocked:true});
 }
 function approach(id:string,p:Point):Point{const d=doors.find(d=>d.spec.id===id)!;const {x,z,turn}=d.spec;return turn?[x+(p[0]<x?-1.15:1.15),z]:[x,z+(p[1]<z?-1.15:1.15)];}
 function toggle(id:string,p:Point){const d=doors.find(d=>d.spec.id===id);if(!d)return 'missing';if(d.open&&Math.abs(p[0]-d.block.x)<d.block.w/2+.5&&Math.abs(p[1]-d.block.z)<d.block.d/2+.5)return 'occupied';
  d.open=!d.open;if(!d.open&&!d.blocked){blocks.push(d.block);d.blocked=true;revision++;}return d.open?'opening':'closing';}
 function animate(dt:number,reducedMotion=false){for(const d of doors){const target=d.open?1:0;d.progress=T.MathUtils.clamp(d.progress+Math.sign(target-d.progress)*dt*(reducedMotion?20:2),0,1);d.leaf.position.x=-d.progress*(d.spec.width+.12);if(d.progress===1&&d.blocked&&d.open){const i=blocks.indexOf(d.block);if(i>=0)blocks.splice(i,1);d.blocked=false;revision++;}}}
 function label(id:string){const d=doors.find(d=>d.spec.id===id)!;return (d.open?tr('关闭'):tr('打开'))+d.spec.name;}
 return {add,approach,toggle,animate,label,get revision(){return revision},snapshot:()=>doors.map(d=>({id:d.spec.id,open:d.open,progress:d.progress,blocked:d.blocked,level:d.spec.level,at:[d.spec.x,d.spec.z]}))};
}
