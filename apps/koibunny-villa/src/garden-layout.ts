// Geometry, water collision and walking heights share the same authored layout.
export const GARDEN_POND=[{x:-18.5,z:22.3,rx:4.6,rz:4.0},{x:-18.3,z:17.0,rx:2.4,rz:3.3}];
export const GARDEN_BRIDGE={x0:-21.4,x1:-15.2,z:18.5,width:2.5,rise:.70};
export const GARDEN_RING=[[-8,20.8],[-7,18.4],[-4,16.7],[.5,16.3],[5,16.2],[9,17.1],[13,18.7],[15,21.2],[14.8,24.1],[12,26.6],[7,27.5],[1,27.7],[-4,26.9],[-7,24.5]];
// Lawn edge is authored separately from the path, with three planted bays cutting
// into the clearing. Scaling the path into a second oval made the former lawn too formal.
export const GARDEN_LAWN_EDGE=[[-6.1,20.3],[-5.2,19.2],[-3.5,18.2],[-1.3,17.8],[1,17.9],[3.7,17.1],[5.5,17.4],[6.0,19.3],[7.4,20.2],[8.9,19.9],[10.0,18.9],[10.7,18.8],[11.3,19.7],[12.5,19.9],[13.5,21.2],[12.8,22.1],[11.6,22.8],[11.9,23.8],[11.3,24.7],[9.2,25.9],[7.4,25.7],[5.7,26.4],[3.7,26.2],[2.8,25.6],[1.3,25.0],[.1,25.2],[-1,25.9],[-3,25.8],[-4,24.7],[-5.6,24.3],[-5.1,23.3],[-4.8,22.4],[-5.8,21.6]];
export const GARDEN_LAWN_POCKETS=[{id:'north-fern-rock',x:7.9,z:19.2,rx:2.1,rz:1.20},{id:'west-meadow',x:-5.6,z:22.4,rx:.8,rz:1.55},{id:'east-shrub',x:12.5,z:23.2,rx:.9,rz:1.35},{id:'south-daisy',x:1.2,z:26.05,rx:2.1,rz:.82}];
export const GARDEN_LAWN_LIGHTS=[{x:-4.9,z:18.8},{x:10.8,z:19.4},{x:11.1,z:25.0},{x:-3.8,z:24.3}];
export function gardenWater(x:number,z:number,margin=0){return GARDEN_POND.some(p=>((x-p.x)/(p.rx+margin))**2+((z-p.z)/(p.rz+margin))**2<1);}
export function gardenBridgeHeight(x:number,z:number){const b=GARDEN_BRIDGE;return x>=b.x0&&x<=b.x1&&Math.abs(z-b.z)<b.width/2?.04+Math.sin((x-b.x0)/(b.x1-b.x0)*Math.PI)*b.rise:.04;}
export function insideLawn(x:number,z:number){let inside=false;for(let i=0,j=GARDEN_RING.length-1;i<GARDEN_RING.length;j=i++){const a=GARDEN_RING[i],b=GARDEN_RING[j];if((a[1]>z)!==(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])inside=!inside;}return inside;}
export function insideLawnClearing(x:number,z:number){let inside=false;for(let i=0,j=GARDEN_LAWN_EDGE.length-1;i<GARDEN_LAWN_EDGE.length;j=i++){const a=GARDEN_LAWN_EDGE[i],b=GARDEN_LAWN_EDGE[j];if((a[1]>z)!==(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])inside=!inside;}return inside;}
