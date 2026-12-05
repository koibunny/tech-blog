import {createNavigation,floorHeight,type Block,type Point} from './navigation';
import {HEIGHTS} from './storeys';
import {labFloors,labLevel,labHeight,labIndex,labInterior,labGroundAccess} from './lab-config';
export type Level=number;
export interface Place{point:Point;level:Level;stair:0|1|null}
export {HEIGHTS};
export const place=(point:Point,level:Level=0,stair:0|1|null=null):Place=>({point:[...point],level,stair});
export function height(p:Place):number{if(p.stair!==null){const t=Math.max(0,Math.min(1,(8-p.point[1])/8));return HEIGHTS[p.stair]+t*(HEIGHTS[p.stair+1]-HEIGHTS[p.stair]);}return p.level>=3?labHeight(labIndex(p.level)):p.level===0?floorHeight(...p.point):HEIGHTS[p.level];}
export function createFloors(blocks:Block[]){
 const allowed=(level:Level,p:Point)=>{const[x,z]=p;
  if(level>=3)return labInterior(p);
  if(level===0)return(x>=-27.1&&x<=27&&z>=-16.6&&z<=29.4||labGroundAccess(p))&&!(x>10.05&&x<13.35&&z>-.05&&z<8.35);
  const main=x>=.45&&x<=13.55&&z>=-15.55&&z<=11.55,gallery=level===1&&x>=-1.35&&x<=.45&&z>=-11.55&&z<=6.75,balcony=level===1&&x>=-13.55&&x<=.45&&z>=4.35&&z<=6.75;
  return(main||gallery||balcony)&&!(x>10.05&&x<13.35&&z>-.05&&z<8.35);
 };
 const layers=[0,1,2,...labFloors.slice(1).map((_,i)=>labLevel(i+1))].map(level=>{const y=level>=3?labHeight(labIndex(level)):HEIGHTS[level],active=blocks.filter(b=>(b.bottom??0)<y+1.85&&(b.top??3)>y+.08);return createNavigation(active,{allowed:p=>allowed(level,p),water:level===0,bounds:level===0||level>=3?{x0:-27.1,x1:43,z0:-16.6,z1:43}:undefined});});
 const endpoint=(s:0|1,top:boolean)=>place([11.7,top?-.8:8.8],s+(top?1:0));
 const ramp=(s:0|1,top:boolean)=>place([11.7,top?0:8],s,s);
 function flat(a:Place,b:Place):Place[]|null{return layers[a.level]?.path(a.point,b.point)?.map(p=>place(p,a.level))??null;}
 function regular(a:Place,b:Place):Place[]|null{if(a.level!==b.level&&(a.level>=3||b.level>=3))return null;let cursor=a;const out:Place[]=[a];while(cursor.level!==b.level){const up=cursor.level<b.level,s=(up?cursor.level:cursor.level-1)as 0|1,entry=endpoint(s,!up),exit=endpoint(s,up),r=flat(cursor,entry);if(!r)return null;out.push(...r.slice(1),ramp(s,!up),ramp(s,up),exit);cursor=exit;}const end=flat(cursor,b);return end?out.concat(end.slice(1)):null;}
 function ends(p:Place):{at:Place;trail:Place[]}[]{if(p.stair===null)return[{at:p,trail:[p]}];return[false,true].map(top=>({at:endpoint(p.stair!,top),trail:[p,ramp(p.stair!,top),endpoint(p.stair!,top)]}));}
 const cost=(r:Place[])=>r.slice(1).reduce((n,p,i)=>n+Math.hypot(p.point[0]-r[i].point[0],p.point[1]-r[i].point[1],height(p)-height(r[i])),0);
 function free(p:Place){return p.stair===null?layers[p.level]?.free(p.point)??false:p.level===p.stair&&p.point[0]>=10.85&&p.point[0]<=12.55&&p.point[1]>=-.8&&p.point[1]<=8.8;}
 function path(a:Place,b:Place):Place[]|null{if(!free(a)||!free(b))return null;if(a.stair!==null&&a.stair===b.stair)return[a,b];let best:Place[]|null=null,bestCost=Infinity;for(const start of ends(a))for(const end of ends(b)){const route=regular(start.at,end.at);if(!route)continue;const candidate=[...start.trail,...route.slice(1),...end.trail.slice(0,-1).reverse()],length=cost(candidate);if(length<bestCost){best=candidate;bestCost=length;}}return best;}
 return{path,free,layers,height,cellCount:layers.reduce((n,l)=>n+l.cellCount,0),endpoint};
}
