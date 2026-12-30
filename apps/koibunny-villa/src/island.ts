import * as T from 'three'
import {ISLAND,islandX,islandZ} from './garden-layout'
import type {Block} from './navigation'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
export const railway=(t:number)=>[11.65*Math.sin(t),9.86*Math.cos(t),Math.atan2(11.65*Math.cos(t),-9.86*Math.sin(t))]
export const start=-.57

// Dimensions and paths from the island model. Use the villa's lake in place of the display base.
export type PlaceAsset=(id:number,x:number,z:number,span:number,yaw?:number,y?:number)=>void
// Use the placement, heading and scale of the visible models for their footprints.
// Trees are solid only at the trunk. The two arch posts leave the path open.
export function islandObstacles(register:PlaceAsset,blocks:Block[]):PlaceAsset{
 const s=ISLAND.scale
 function wall(x:number,z:number,w:number,d:number,yaw=0){
  blocks.push({x:islandX(x),z:islandZ(z),w:w*s,d:d*s,yaw,bottom:ISLAND.y,top:ISLAND.y+3.8})
 }
 wall(1.04,3.61,.13,.13)
 const footprints:Record<number,number[]>={
  0:[.32,.26],2:[1,.95],3:[.22,.22],7:[1,.51],8:[.96,.96],9:[.72,.62],
  10:[1,.76],11:[1,.82],13:[.42,.39],14:[.95,.37],15:[.84,.81],
  16:[.73,.96],17:[1,.25],18:[.37,1],19:[.84,1]
 }
 return (id,x,z,span,yaw=0,y=0)=>{
  register(id,x,z,span,yaw,y)
  const size=footprints[id]
  if(size)wall(x,z,span*size[0],span*size[1],yaw)
  if(id===12)for(const side of [-1,1])wall(x+side*.34*span,z,.17*span,.2*span)
 }
}
export function buildIsland(island:T.Group,add:PlaceAsset){
 let seed=505
 const rnd=()=>{seed=(16807*seed)%2147483647;return seed/2147483647}
 const pieces=new Map<string,T.BufferGeometry[]>(),materials=new Map<string,T.MeshStandardMaterial>()
 function put(bucket:string,c:number,geo:T.BufferGeometry,x=0,y=0,z=0,w=1,h=1,d=1,yaw=0){
  const key=bucket+'_'+c.toString(16)
  if(!materials.has(key))materials.set(key,new T.MeshStandardMaterial({name:key,color:c,roughness:.88}))
  const g=geo.index?geo.toNonIndexed():geo.clone()
  g.scale(w,h,d);g.rotateY(yaw);g.translate(x,y,z)
  if(!pieces.has(key))pieces.set(key,[])
  pieces.get(key)!.push(g)
 }
 const stone=new T.DodecahedronGeometry(1),cube=new T.BoxGeometry(),round=new T.CylinderGeometry(1,.994,1,140),pebble=new T.SphereGeometry(1,9,6)
 function disc(c:number,x:number,y:number,z:number,u:number,h:number,v:number){put('Land',c,round,x,y-h/2,z,u,h,v)}
 disc(0xdeb17d,0,-.25,0,13.56,.44,11.71)
 disc(0xf5cf8b,0,-.105,0,13.53,.19,11.68)
 disc(0xa3c969,0,0,0,ISLAND.rx,.19,ISLAND.rz)
 const tau=2*Math.PI
 for(let i=0;i<176;i++){
  const [x,z,a]=railway(tau*i/176)
  put('Sleeper',0x92603e,cube,x,.041,z,1.02,.083,.171,a)
 }
 for(const r of [-.31,.31]){
  const pts=Array.from({length:192},(_,i)=>{const [x,z,a]=railway(tau*i/192);return new T.Vector3(x+r*Math.cos(a),.125,z-r*Math.sin(a))})
  put('Rail',0x545769,new T.TubeGeometry(new T.CatmullRomCurve3(pts,true),238,.055,7,true))
 }
 const path=(coords:number[][],n:number,w:number)=>{
  const line=new T.CatmullRomCurve3(coords.map(([x,z])=>new T.Vector3(x,0,z)))
  for(let j=0;j<n;j++){
   const p=line.getPointAt(j/(n-1)),v=line.getTangentAt(j/(n-1))
   put('Paths',[0xffe9b9,0xf1d5a8,0xe6c998][j%3],stone,p.x,.012,p.z,w*(.96+.08*rnd()),.048,.33,Math.atan2(v.x,v.z)+(rnd()-.5)*.27)
  }
 }
 path([[.1,9.05],[.05,6.5],[-.3,4.4],[.4,2.5],[.8,.9],[.5,-2.72],[-1.1,-4.55]],26,.58)
 path([[-7.58,2.15],[-5.9,3.08],[-3.98,2.72],[-1.24,2.97],[.3,2.91],[2.2,2.68],[4.23,2.37],[6.1,2.52],[7.53,1.73]],29,.47)
 path([[-6.09,2.99],[-5.4,1.52],[-4.72,-.61],[-5.45,-2.6]],12,.41)
 path([[.5,-2.7],[2,-3.32],[4.6,-2.76]],9,.37)
 path([[-5.45,-2.6],[-4.21,-3.38],[-2.55,-3.36],[-1.19,-4.55]],10,.4)
 path([[0,6.46],[1.56,5.84],[2.44,4.61],[4.95,4.27]],11,.35)
 const randomTree=(x:number,z:number,h:number)=>add(3,x,z,h,rnd()*tau,-.04)
 add(9,-6.12,-4.54,5.97,.23)
 add(16,-1.05,-6.19,4.8,.11)
 add(19,4.76,-4.98,4.76,-.21)
 add(15,-7.81,.15,3.97,.27)
 add(10,7.92,-.29,3.77,-.34)
 add(0,-1.9,-.01,4.74,.03)
 add(17,3.43,-1.0,3.4,-.15)
 add(2,6.44,4.34,3.0,-.52)
 add(7,3.69,5.62,2.1,.16)
 add(8,4.51,6.94,.96)
 add(11,-3.82,5.83,2.26,.23)
 add(12,.1,6.59,2.53)
 add(13,-6.45,2.1,1.38,.33)
 add(14,-6.4,4.85,2.49,-.26)
 add(4,1.78,3.61,1.19,-.35,1.27)
 add(5,0,12.64,4.92,0,-.554)
 add(6,3.1,12.78,3.47,.06,-.565)
 // A timber crossing, a brass fish lantern bracket and a short mooring rope.
 for(const z of [9.255,9.83,10.43])put('Crossing',0xbb8551,cube,0,.086,z,1.49,.132,.436)
 put('LanternBracket',0x7d482d,round,1.04,1.16,3.61,.058,2.32,.058)
 put('LanternBracket',0xa96338,cube,1.46,2.19,3.61,1.04,.088,.086)
 put('LanternBracket',0xe5aa49,pebble,1.04,2.33,3.61,.095,.097,.095)
 put('LanternBracket',0x7d482d,round,1.78,1.98,3.61,.016,.41,.016)
 put('LanternBracket',0xe5aa49,round,1.04,.14,3.61,.094,.28,.094)
 put('LanternBracket',0x97613c,round,1.04,.06,3.61,.16,.12,.16)
 const rope=new T.CatmullRomCurve3([new T.Vector3(.81,.47,13.30),new T.Vector3(1.08,.13,13.09),new T.Vector3(1.393,.048,12.88)])
 put('Mooring',0xa57542,new T.TubeGeometry(rope,12,.018,6))
 const [tx,tz,ta]=railway(start)
 add(18,tx,tz,3.0,ta,.175)
 for(const [x,z,h]of [[-9.9,-1.4,3.55],[-9,-3.53,4.18],[-8.32,-4.9,3.46],[-6.73,-6.46,3.73],[-4.6,-7.38,4.69],[-3.63,-6.09,3.43],[-2.92,-8.15,5.32],[.55,-8.27,4.37],[1.96,-7,3.58],[3.28,-7.84,4.22],[6.52,-6.4,3.19],[7.93,-4.88,4.61],[9.2,-3.68,3.8],[9.98,-1.9,2.54],[9.42,2.28,2.95],[8.57,3.38,2.05],[-9.69,2.46,2.11],[-8.21,4.33,2.64],[-7.47,5.54,1.95],[5.96,-1.5,1.86]])randomTree(x,z,h)
 function drift(x:number,z:number,w:number,d:number,n:number,s:number){
  for(let j=0;j<n;j++){
   let f=j/(n-1)
   add(1,x+f*w+(rnd()-.5)*.24,z+Math.sin(Math.PI*f)*.36+d*f+(rnd()-.5)*.25,s*(.81+.36*rnd()),rnd()*tau,-.045)
  }
 }
 drift(-9.6,1.65,.85,.38,3,.91);drift(-5.17,1.54,2.53,.23,5,.88)
 drift(-4.29,-1.88,1.95,.15,4,.8);drift(-3.3,7.53,2.41,-.26,5,.87)
 drift(-6.4,6.19,1.23,.44,4,.79);drift(1.09,7.14,2.34,.46,5,.81)
 drift(6.05,6.18,2.21,-1.69,4,.85);drift(7.9,1.42,1.71,-.73,4,.93)
 drift(2.02,.61,2.56,.19,6,.66);drift(5.82,-1.09,.26,2.42,4,.83)
 drift(-7.41,-2.45,.88,.03,3,.88);drift(6.2,-3.68,1.63,.17,3,.84)
 for(const angle of [-2.7,-1.94,-1.45,-.98,-.78,-.33,.5,.99,1.9,2.44,3.07]){
  for(let i=0;i<5;i++){
   const a=angle+rnd()*.137,s=.17+rnd()*.36
   put('Shore',i%3===0?0x99a497:0xb3b4a2,stone,(13.54+rnd()*.39)*Math.sin(a),-.4,(11.73+rnd()*.37)*Math.cos(a),s,s*.81,s*.73,rnd()*tau)
  }
 }
 for(const [key,list] of pieces){
  const m=new T.Mesh(mergeGeometries(list),materials.get(key));m.name=key;m.receiveShadow=true;m.castShadow=!key.startsWith('Land');island.add(m)
  list.forEach(g=>g.dispose())
 }
 for(const g of [stone,cube,round,pebble])g.dispose()
}
