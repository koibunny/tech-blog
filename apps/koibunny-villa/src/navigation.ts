import {GARDEN_POND,GARDEN_BRIDGE,gardenWater,gardenBridgeHeight,SHORE,onPier} from './garden-layout.ts';
export type Point=[number,number];
export interface Block {x:number;z:number;w:number;d:number;bottom?:number;top?:number;yaw?:number}
export const RADIUS=.29,STEP=.35;
export function floorHeight(x:number,z:number):number{
 return gardenBridgeHeight(x,z);
}
export function createNavigation(blocks:Block[],options:{allowed?:(p:Point)=>boolean;water?:boolean;bounds?:{x0:number;x1:number;z0:number;z1:number}}={}){
 const bounds=options.bounds??{x0:-27.1,x1:27,z0:-16.6,z1:29.4},X0=bounds.x0,Z0=bounds.z0,NX=Math.ceil((bounds.x1-X0)/STEP)+1,NZ=Math.ceil((bounds.z1-Z0)/STEP)+1;
 const local=(p:Point,b:Block):Point=>{const x=p[0]-b.x,z=p[1]-b.z,c=Math.cos(b.yaw??0),s=Math.sin(b.yaw??0);return[c*x-s*z,s*x+c*z];};
 // Cache walkable grid edges and reject distant walls before exact segment tests.
 const walls=blocks.map(b=>{
  const c=Math.abs(Math.cos(b.yaw??0)),s=Math.abs(Math.sin(b.yaw??0)),x=(b.w*.5+RADIUS)*c+(b.d*.5+RADIUS)*s,z=(b.w*.5+RADIUS)*s+(b.d*.5+RADIUS)*c;
  return {b,x0:b.x-x,x1:b.x+x,z0:b.z-z,z1:b.z+z};
 });
 function onSurface(p:Point):boolean{
  const [x,z]=p;if(x<bounds.x0||x>bounds.x1||z<bounds.z0||z>bounds.z1||options.allowed&&!options.allowed(p))return false;
  const b=GARDEN_BRIDGE,bridge=x>=b.x0&&x<=b.x1&&Math.abs(z-b.z)<b.width/2-RADIUS;
  return options.water===false||bridge||!gardenWater(x,z,.18);
 }
 function insideBlock(p:Point,b:Block){
  const [u,v]=local(p,b);
  return Math.abs(u)<b.w/2+RADIUS&&Math.abs(v)<b.d/2+RADIUS;
 }
 function free(p:Point):boolean{
  if(!onSurface(p))return false;
  const [x,z]=p;
  for(const wall of walls){if(x<wall.x0||x>wall.x1||z<wall.z0||z>wall.z1)continue;if(insideBlock(p,wall.b))return false;}
  return true;
 }
 function interval(a:Point,b:Point,minX:number,maxX:number,minZ:number,maxZ:number):[number,number]|null{
  let low=0,high=1;for(const [axis,min,max]of [[0,minX,maxX],[1,minZ,maxZ]]){const delta=b[axis]-a[axis];if(Math.abs(delta)<1e-10){if(a[axis]<min||a[axis]>max)return null;continue;}let enter=(min-a[axis])/delta,exit=(max-a[axis])/delta;if(enter>exit)[enter,exit]=[exit,enter];low=Math.max(low,enter);high=Math.min(high,exit);if(low>high)return null;}return [low,high];
 }
 function line(a:Point,b:Point):boolean{
  return free(a)&&free(b)&&clearSegment(a,b,true);
 }
 function clearSegment(a:Point,b:Point,checkWalls:boolean):boolean{
  // A long diagonal can clip the lake corner between two samples. Check the
  // exact shore crossing in both directions before smoothing a path to the pier.
  const bank=SHORE+RADIUS;
  if(options.water!==false&&(a[1]<bank)!==(b[1]<bank)){
   const t=(bank-a[1])/(b[1]-a[1]);
   if(!onPier(a[0]+t*(b[0]-a[0]),bank))return false;
  }
  if(options.allowed){const count=Math.ceil(Math.hypot(a[0]-b[0],a[1]-b[1])/.08);for(let i=1;i<count;i++)if(!options.allowed([a[0]+(b[0]-a[0])*i/count,a[1]+(b[1]-a[1])*i/count]))return false;}
  if(checkWalls){
   const x0=Math.min(a[0],b[0]),x1=Math.max(a[0],b[0]),z0=Math.min(a[1],b[1]),z1=Math.max(a[1],b[1]);
   for(const w of walls){if(x0>w.x1||x1<w.x0||z0>w.z1||z1<w.z0)continue;const c=w.b;if(interval(local(a,c),local(b,c),-c.w/2-RADIUS,c.w/2+RADIUS,-c.d/2-RADIUS,c.d/2+RADIUS))return false;}
  }
  if(options.water===false)return true;
  const g=GARDEN_BRIDGE,bridge=interval(a,b,g.x0,g.x1,g.z-g.width/2+RADIUS,g.z+g.width/2-RADIUS);
  for(const pond of GARDEN_POND){const rx=pond.rx+.18,rz=pond.rz+.18,x=(a[0]-pond.x)/rx,z=(a[1]-pond.z)/rz,dx=(b[0]-a[0])/rx,dz=(b[1]-a[1])/rz,A=dx*dx+dz*dz,B=2*(x*dx+z*dz),C=x*x+z*z-1;
   if(A<1e-16)continue;const discriminant=B*B-4*A*C;if(discriminant<0)continue;
   const lo=Math.max(0,(-B-Math.sqrt(discriminant))/(2*A)),hi=Math.min(1,(-B+Math.sqrt(discriminant))/(2*A));if(lo>hi)continue;
   if(!bridge||lo<bridge[0]-1e-9||hi>bridge[1]+1e-9)return false;
  }return true;
 }
 // Rebuilds on door changes should not test every meadow cell against every wall.
 const points:Point[]=new Array(NX*NZ),valid=new Uint8Array(NX*NZ),nearWall=new Uint8Array(NX*NZ);
 for(let j=0;j<NZ;j++)for(let i=0;i<NX;i++){
  const n=j*NX+i,p:Point=[X0+i*STEP,Z0+j*STEP];
  if(onSurface(p)){points[n]=p;valid[n]=1;}
 }
 for(const wall of walls){
  // Round outwards to include both endpoints of any grid edge that could clip this wall.
  const i0=Math.max(0,Math.floor((wall.x0-X0)/STEP)),i1=Math.min(NX-1,Math.ceil((wall.x1-X0)/STEP));
  const j0=Math.max(0,Math.floor((wall.z0-Z0)/STEP)),j1=Math.min(NZ-1,Math.ceil((wall.z1-Z0)/STEP));
  for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){
   const n=j*NX+i;
   nearWall[n]=1;
   if(valid[n]&&insideBlock(points[n],wall.b))valid[n]=0;
  }
 }
 function near(p:Point):number{const ix=Math.round((p[0]-X0)/STEP),iz=Math.round((p[1]-Z0)/STEP);let found=-1,d=Infinity;for(let j=-3;j<=3;j++)for(let i=-3;i<=3;i++){const x=ix+i,z=iz+j;if(x<0||x>=NX||z<0||z>=NZ)continue;const n=z*NX+x;if(!valid[n])continue;const dist=Math.hypot(p[0]-points[n][0],p[1]-points[n][1]);if(dist<d&&line(p,points[n])){found=n;d=dist;}}return found;}
 const edges=new Int8Array(points.length*9);
 function stepOK(n:number,nn:number,d:number){
  const i=n*9+d;
  if(edges[i])return edges[i]>0;
  // Both endpoints are valid here. Still check the water and floor between them.
  edges[nn*9+8-d]=edges[i]=clearSegment(points[n],points[nn],!!(nearWall[n]||nearWall[nn]))?1:-1;
  return edges[i]>0;
 }
 function path(a:Point,b:Point):Point[]|null{
  if(!free(a)||!free(b))return null;if(line(a,b))return [[...a],[...b]];
  const start=near(a),end=near(b);if(start<0||end<0)return null;
  const g=new Float64Array(points.length).fill(Infinity),parent=new Int32Array(points.length).fill(-1),closed=new Uint8Array(points.length);g[start]=0;
  const heap:Array<[number,number]>=[];
  const push=(n:number,v:number)=>{heap.push([n,v]);let i=heap.length-1;while(i>0){const p=(i-1)>>1;if(heap[p][1]<=v)break;heap[i]=heap[p];i=p;}heap[i]=[n,v];};
  const pop=()=>{const result=heap[0][0],last=heap.pop()!;if(heap.length){let i=0;while(i*2+1<heap.length){let c=i*2+1;if(c+1<heap.length&&heap[c+1][1]<heap[c][1])c++;if(heap[c][1]>=last[1])break;heap[i]=heap[c];i=c;}heap[i]=last;}return result;};
  push(start,0);
  while(heap.length){const n=pop();if(closed[n])continue;if(n===end){const raw:Point[]=[[...b]];let k=end;while(k!==-1){raw.push(points[k]);k=parent[k];}raw.push([...a]);raw.reverse();const smooth:Point[]=[raw[0]];let i=0;while(i<raw.length-1){let next=raw.length-1;while(next>i+1&&!line(raw[i],raw[next]))next--;smooth.push(raw[next]);i=next;}return smooth;}
   closed[n]=1;const x=n%NX,z=Math.floor(n/NX);
   for(let dz=-1;dz<=1;dz++)for(let dx=-1;dx<=1;dx++){if(!dx&&!dz)continue;const xx=x+dx,zz=z+dz;if(xx<0||xx>=NX||zz<0||zz>=NZ)continue;const nn=zz*NX+xx;if(!valid[nn]||closed[nn]||!stepOK(n,nn,4+dx+3*dz))continue;const cost=g[n]+Math.hypot(dx,dz)*STEP;if(cost<g[nn]){g[nn]=cost;parent[nn]=n;push(nn,cost+Math.hypot(points[nn][0]-points[end][0],points[nn][1]-points[end][1]));}}
  }return null;
 }
 return {free,line,path,cellCount:valid.reduce((s,v)=>s+v,0)};
}
