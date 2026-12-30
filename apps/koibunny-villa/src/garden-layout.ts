import {tr} from './i18n';
// Geometry, water collision and walking heights share the same authored layout.
export const PANORAMA_RADIUS=112;
export const SHORE=-18.5;
export const LAWN_RADIUS=112;
export const FRONT_LAWN_START=30;
export const ISLAND={x:12,z:-54,scale:1.44,y:.61,rx:13.26,rz:11.39};
export const islandX=(x:number)=>ISLAND.x+x*ISLAND.scale;
export const islandZ=(z:number)=>ISLAND.z+z*ISLAND.scale;
export const offshore=(z:number)=>z<islandZ(ISLAND.rz+1);
export function onIsland(x:number,z:number,margin=0){
 return ((x-ISLAND.x)/(ISLAND.rx*ISLAND.scale-margin))**2+((z-ISLAND.z)/(ISLAND.rz*ISLAND.scale-margin))**2<=1;
}
export function onMainland(x:number,z:number,margin=0){
 return z>=SHORE+margin&&x*x+z*z<=(LAWN_RADIUS-margin)**2;
}
export function meadowName(x:number,z:number){
 if(offshore(z))return tr('环岛花园 · 沿着小火车的轨道散步');
 if(z<SHORE||onPier(x,z))return tr('东岸码头 · 远眺环岛花园');
 if(z<-16||z<-12&&x<0)return tr('湖畔 · 屋后的草地');
 if(x<-27)return tr('西岸 · 林间草地');
 if(x>27)return tr('东岸 · 实验楼旁的草地');
 return z>=FRONT_LAWN_START?tr('前院 · 花径外的草地'):'';
}

// Clear walking strip between the mooring posts, including the approach stones.
export const PIER={x:18,width:1.42,shore:-16.6,end:-24.75};
export const onPier=(x:number,z:number)=>z<=PIER.shore&&z>=PIER.end&&Math.abs(x-PIER.x)<=PIER.width/2;
export const GARDEN_POND=[{x:-18.5,z:22.3,rx:4.6,rz:4.0},{x:-18.3,z:17.0,rx:2.4,rz:3.3}];
export const GARDEN_BRIDGE={x0:-21.4,x1:-15.2,z:18.5,width:2.5,rise:.70};
export const GARDEN_RING=[[-8,20.8],[-7,18.4],[-4,16.7],[.5,16.3],[5,16.2],[9,17.1],[13,18.7],[15,21.2],[14.8,24.1],[12,26.6],[7,27.5],[1,27.7],[-4,26.9],[-7,24.5]];
// Lawn edge is authored separately from the path, with three planted bays cutting
// into the clearing. Scaling the path into a second oval made the former lawn too formal.
export const GARDEN_LAWN_EDGE=[[-6.1,20.3],[-5.2,19.2],[-3.5,18.2],[-1.3,17.8],[1,17.9],[3.7,17.1],[5.5,17.4],[6.0,19.3],[7.4,20.2],[8.9,19.9],[10.0,18.9],[10.7,18.8],[11.3,19.7],[12.5,19.9],[13.5,21.2],[12.8,22.1],[11.6,22.8],[11.9,23.8],[11.3,24.7],[9.2,25.9],[7.4,25.7],[5.7,26.4],[3.7,26.2],[2.8,25.6],[1.3,25.0],[.1,25.2],[-1,25.9],[-3,25.8],[-4,24.7],[-5.6,24.3],[-5.1,23.3],[-4.8,22.4],[-5.8,21.6]];
export const GARDEN_LAWN_POCKETS=[{id:'north-fern-rock',x:7.9,z:19.2,rx:2.1,rz:1.20},{id:'west-meadow',x:-5.6,z:22.4,rx:.8,rz:1.55},{id:'east-shrub',x:12.5,z:23.2,rx:.9,rz:1.35},{id:'south-daisy',x:1.2,z:26.05,rx:2.1,rz:.82}];
export const GARDEN_LAWN_LIGHTS=[{x:-4.9,z:18.8},{x:10.8,z:19.4},{x:11.1,z:25.0},{x:-3.8,z:24.3}];
export function gardenWater(x:number,z:number,margin=0){return GARDEN_POND.some(p=>((x-p.x)/(p.rx+margin))**2+((z-p.z)/(p.rz+margin))**2<1);}
export function gardenBridgeHeight(x:number,z:number){
 if(offshore(z)){
  // The grass, sleepers and rails sit at different heights on the miniature railway.
  const u=(x-ISLAND.x)/ISLAND.scale,v=(z-ISLAND.z)/ISLAND.scale;
  const edge=Math.abs(Math.hypot(u/11.65,v/9.86)-1);
  return ISLAND.y+.03+ISLAND.scale*.16*Math.max(0,Math.min(1,(.088-edge)/.045));
 }
 if(onPier(x,z))return Math.max(.04,.067+.015*(x-PIER.x)+.009*Math.max(0,-z-21)+.016*Math.min(0,-z-18));
 const b=GARDEN_BRIDGE;return x>=b.x0&&x<=b.x1&&Math.abs(z-b.z)<b.width/2?.04+Math.sin((x-b.x0)/(b.x1-b.x0)*Math.PI)*b.rise:.04;}
export function insideLawn(x:number,z:number){let inside=false;for(let i=0,j=GARDEN_RING.length-1;i<GARDEN_RING.length;j=i++){const a=GARDEN_RING[i],b=GARDEN_RING[j];if((a[1]>z)!==(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])inside=!inside;}return inside;}
export function insideLawnClearing(x:number,z:number){let inside=false;for(let i=0,j=GARDEN_LAWN_EDGE.length-1;i<GARDEN_LAWN_EDGE.length;j=i++){const a=GARDEN_LAWN_EDGE[i],b=GARDEN_LAWN_EDGE[j];if((a[1]>z)!==(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])inside=!inside;}return inside;}
