import * as T from 'three';
import type {Level} from './floors';
import type {Quality} from './preferences';
import {raiseY,levelOffset} from './storeys';
type Fixture={id:string;zone:string;kind:'pendant'|'ceiling'|'spot'|'desk';levels:Level[];position:T.Vector3;target:T.Vector3;intensity:number;distance:number;color:string};
export function createLighting(root:T.Group){
 const group=new T.Group();group.name='room-lighting';root.add(group);const fixtures:Fixture[]=[],active:string[]=[];
 const metal=new T.MeshLambertMaterial({color:'#8c684b'}),cream=new T.MeshLambertMaterial({color:'#fff0cf',emissive:'#ffd493',emissiveIntensity:.48}),bulb=new T.MeshBasicMaterial({color:'#ffecc0',toneMapped:false});
 function part(g:T.BufferGeometry,m:T.Material,x:number,y:number,z:number){const o=new T.Mesh(g,m);o.position.set(x,y,z);group.add(o);return o;}
 const cylinder=(r:number,h:number,x:number,y:number,z:number,m:T.Material)=>part(new T.CylinderGeometry(r,r,h,12),m,x,y,z);
 function pendant(id:string,zone:string,x:number,z:number,ceiling:number,y:number,levels:Level[],lantern=false){
  ceiling=raiseY(ceiling);y=zone==='挑高客厅'?raiseY(y):levelOffset(y,levels[0])+.55;
  cylinder(.13,.065,x,ceiling-.035,z,metal);cylinder(.014,ceiling-y-.23,x,(ceiling+y+.20)/2-.04,z,metal);
  if(lantern){part(new T.BoxGeometry(.48,.38,.48),cream,x,y,z);for(const dx of [-.25,.25])part(new T.BoxGeometry(.035,.43,.51),metal,x+dx,y,z);for(const dy of [-.22,.22])part(new T.BoxGeometry(.57,.045,.57),metal,x,y+dy,z);}
  else{part(new T.CylinderGeometry(.16,.34,.30,12,1,true),cream,x,y,z);cylinder(.30,.035,x,y-.155,z,bulb);}
  fixtures.push({id,zone,kind:'pendant',levels,position:new T.Vector3(x,y-.22,z),target:new T.Vector3(x,levelOffset(levels[0]===0?.8:4.7,levels[0]),z),intensity:lantern?12:9,distance:lantern?9:5.5,color:'#ffd59b'});
 }
 function ceiling(id:string,zone:string,x:number,z:number,y:number,level:Level){y=raiseY(y);cylinder(.30,.07,x,y,z,metal);cylinder(.26,.12,x,y-.08,z,cream);cylinder(.23,.025,x,y-.15,z,bulb);fixtures.push({id,zone,kind:'ceiling',levels:[level],position:new T.Vector3(x,y-.21,z),target:new T.Vector3(x,levelOffset(level?4.6:.8,level),z),intensity:12,distance:7,color:'#ffe4b5'});}
 function spot(id:string,zone:string,x:number,z:number,y:number,target:T.Vector3,level:Level){y=raiseY(y);target.y=zone==='楼梯'?raiseY(target.y):levelOffset(target.y,level);cylinder(.10,.08,x,y+.07,z,metal);const housing=cylinder(.075,.16,x,y-.03,z,metal);const dir=target.clone().sub(new T.Vector3(x,y,z)).normalize();housing.quaternion.setFromUnitVectors(new T.Vector3(0,-1,0),dir);const lens=cylinder(.055,.014,x+dir.x*.12,y+dir.y*.12,z+dir.z*.12,bulb);lens.quaternion.copy(housing.quaternion);fixtures.push({id,zone,kind:'spot',levels:[level],position:new T.Vector3(x,y-.12,z),target,intensity:24,distance:6,color:'#ffe5bd'});}
 function desk(id:string,zone:string,x:number,z:number,y:number,level:Level){y=levelOffset(y,level);if(!id.startsWith("bedside")&&id!=="study-desk"){cylinder(.14,.045,x,y,z,metal);cylinder(.018,.33,x,y+.18,z,metal);part(new T.CylinderGeometry(.12,.23,.23,12,1,true),cream,x,y+.43,z);cylinder(.20,.015,x,y+.305,z,bulb);}fixtures.push({id,zone,kind:'desk',levels:[level],position:new T.Vector3(x,y+.28,z),target:new T.Vector3(x,y,z),intensity:2.8,distance:2.8,color:'#ffcd89'});}
 pendant('living-a','挑高客厅',-7,-5.2,9.8,6.3,[0,1],true);pendant('living-b','挑高客厅',-7,-1.8,9.8,6.75,[0,1],true);pendant('living-c','挑高客厅',-9,-3.5,9.22,5.9,[0,1],true);
 pendant('dining','餐桌',4.2,-11.2,3.65,2.85,[0]);ceiling('entry','玄关',3.6,8.6,3.57,0);
 for(const x of [8,10,12])pendant('counter-'+x,'窗边长桌',x,11.3,3.65,2.75,[0]);
 for(const x of [9.2,10.8])spot('island-'+x,'厨房岛台',x,-10.9,3.52,new T.Vector3(x,1.02,-10.9),0);
 for(const x of [8.5,11])spot('kitchen-'+x,'厨房操作台',x,-14.05,3.52,new T.Vector3(x,1,-14.9),0);
 for(const level of [0,1] as Level[])spot('stairs-'+level,'楼梯',13.5,4,3.45+level*3.74,new T.Vector3(11.7,2+level*3.74,4),level);
 ceiling('study','书房',5.8,-10.8,7.31,1);desk('study-desk','书桌',7.15,-11.65,4.77,1);
 ceiling('bed','休息区',3.3,8.6,7.31,1);for(const x of [1.1,5.5])desk('bedside-'+x,'床头',x,7,4.60,1);
 ceiling('commons','共享平台',5,.4,7.31,1);for(const x of [7.4,9.2])spot('activity-'+x,'活动区',x,6.2,7.24,new T.Vector3(x,4,6.2),1);
 const points=Array.from({length:4},()=>{const l=new T.PointLight('#ffdbab',0,6,2);l.castShadow=false;group.add(l);return l;});
 const spots=Array.from({length:2},()=>{const l=new T.SpotLight('#ffe5bd',0,6,.62,.65,2);l.castShadow=false;group.add(l,l.target);return l;});let clock=1,lastLevel=-1,lastQuality='';
 function update(position:[number,number,number],level:Level,quality:Quality,dt:number){clock+=dt;if(clock<.22&&lastLevel===level&&lastQuality===quality)return;clock=0;lastLevel=level;lastQuality=quality;const candidates=fixtures.filter(f=>f.levels.includes(level)).sort((a,b)=>a.position.distanceToSquared(new T.Vector3(...position))-b.position.distanceToSquared(new T.Vector3(...position)));active.length=0;
  const apply=(light:T.PointLight|T.SpotLight,f:Fixture|undefined)=>{if(!f){light.intensity=0;return;}light.position.copy(f.position);light.color.set(f.color);light.intensity=f.intensity;light.distance=f.distance;if(light instanceof T.SpotLight)light.target.position.copy(f.target);active.push(f.id);};
  const p=candidates.filter(f=>f.kind!=='spot'),s=candidates.filter(f=>f.kind==='spot');points.forEach((l,i)=>{l.visible=i<(quality==='light'?2:4);apply(l,l.visible?p[i]:undefined);});spots.forEach((l,i)=>{l.visible=quality!=='light';apply(l,l.visible?s[i]:undefined);});
 }
 update([3.6,.04,10],0,'balanced',1);
 return {update,dispose:()=>spots.forEach(s=>s.shadow.dispose()),snapshot:()=>({fixtures:fixtures.map(f=>({id:f.id,zone:f.zone,kind:f.kind,levels:f.levels,position:f.position.toArray()})),active:[...active],slots:6,renderedSlots:[...points,...spots].filter(l=>l.visible).length,activeLights:[...points,...spots].filter(l=>l.intensity>0&&l.visible).length})};
}
