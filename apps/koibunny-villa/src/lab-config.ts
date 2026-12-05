import raw from './lab-catalog.generated.json';
import type {Point} from './navigation';
export interface LabFloor{id:string;name:string;description:string;color:string;enabled:boolean;order:number;exhibits:string[]}
export interface LabResource{type:'web'|'video'|'image'|'article'|'repo';label:string;url:string}
export interface LabExperiment{id:string;title:string;floorId:string;status:string;summary?:string;tags?:string[];model?:string;version?:string;platform?:string;testedAt?:string;conditions?:string;observations?:string;limitations?:string;prompt?:string;article?:string;resources:LabResource[]}
export interface LabCatalog{schemaVersion:number;building:{x:number;z:number;rotation:number;width:number;depth:number;storeyHeight:number};floors:LabFloor[];experiments:LabExperiment[]}
export const labCatalog=raw as LabCatalog;
export const labFloors=labCatalog.floors;
export const LAB=labCatalog.building;
const a=LAB.rotation*Math.PI/180,c=Math.cos(a),s=Math.sin(a);
export const labPoint=(x:number,z:number):Point=>[LAB.x+c*x+s*z,LAB.z-s*x+c*z];
export const labLocal=(p:Point):Point=>{const x=p[0]-LAB.x,z=p[1]-LAB.z;return[c*x-s*z,s*x+c*z];};
export const labLevel=(index:number)=>index===0?0:index+2;
export const labIndex=(level:number)=>level===0?0:level>=3?level-2:-1;
export const labHeight=(index:number)=>.04+index*LAB.storeyHeight;
export const labInterior=(p:Point)=>{const[u,v]=labLocal(p);return u>=-5.65&&u<=5.65&&v>=-4.65&&v<=4.65||u>=5.65&&u<=7&&Math.abs(v)<=4.35;};
export const LAB_PATH:Point[]=[[14.7,26.5],[20,29.4],[24.3,29.4],labPoint(0,-6.6)];
export const LAB_LIFT:Point=[-4.8,1.7];
export const LAB_EXHIBIT_X=[3.8,.75,-2.3] as const;
export const LAB_GARDEN_ROUTE={name:'AI实验室连接石径',width:1.85,points:[...LAB_PATH,labPoint(0,-5.05)]};
export const labPlantReserved=(p:Point,r=0)=>{if(!labFloors.length)return false;const[u,v]=labLocal(p);return u>=-6.4-r&&u<=7.5+r&&v>=-5.35-r&&v<=5.35+r||Math.abs(u)<2.65+r&&v>=-7.7-r&&v<=-4.8;};
function segmentDistance(p:Point,a:Point,b:Point){const dx=b[0]-a[0],dz=b[1]-a[1],t=Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dz)/(dx*dx+dz*dz)));return Math.hypot(p[0]-a[0]-t*dx,p[1]-a[1]-t*dz);}
export const labGroundAccess=(p:Point)=>{const[u,v]=labLocal(p);return labFloors.length>0&&(labInterior(p)||Math.abs(u)<2.3&&v>=-7.4&&v<=-4.4||LAB_PATH.slice(1).some((b,i)=>segmentDistance(p,LAB_PATH[i],b)<1.3));};
export const isInLab=(p:Point,level:number)=>level>=3||labFloors.length>0&&labInterior(p);
