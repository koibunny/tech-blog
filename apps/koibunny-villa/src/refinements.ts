import type {Surface} from './textures';
import {random} from './textures';
type Draw=(w:number,h:number,d:number,x:number,y:number,z:number,colour:string,surface?:Surface,rz?:number,ry?:number)=>void;
// Decoration stays within existing furniture and planting beds. No new partitions.
export function addRefinements({box,soft,foliage}:{box:Draw;soft:Draw;foliage:Draw},includeGarden=true,record:(flag:boolean)=>void=()=>{},part:(id?:string)=>void=()=>{}){
 let hydrangeas=0,flowerHeads=0,planters=0,reeds=0;
 const greens=['#367e53','#57995a','#79af62'];
 function bloom(x:number,y:number,z:number,size:number,colour:string){
  for(let j=0;j<7;j++){const a=j*2.399,r=j?size*.27:0;for(let p=0;p<4;p++){const b=p*Math.PI/2;foliage(size*.19,size*.095,size*.19,x+Math.cos(a)*r+Math.cos(b)*size*.075,y+(j%3)*size*.08,z+Math.sin(a)*r+Math.sin(b)*size*.075,colour);}foliage(size*.06,size*.07,size*.06,x+Math.cos(a)*r,y+.04+(j%3)*size*.08,z+Math.sin(a)*r,'#fff2bd');}flowerHeads++;
 }
 function hydrangea(x:number,z:number,s:number,y=0){hydrangeas++;
  for(let i=0;i<11;i++){const a=i*2.399,r=Math.sqrt(i/11)*s*.52;foliage(s*.52,s*.32,s*.45,x+Math.cos(a)*r,y+s*.32+(i%3)*.07,z+Math.sin(a)*r,greens[i%3]);}
  for(let i=0;i<6;i++){const a=i*2.399,r=Math.sqrt(i/6)*s*.37;bloom(x+Math.cos(a)*r,y+s*(.52+(i%2)*.12),z+Math.sin(a)*r,s*.58,['#a0c8ed','#edbadb','#eee9ee'][i%3]);}
 }
 if(includeGarden)for(const [x,z,s]of [[-12,6.5,1.25],[-10.8,7.4,1.15],[-8.1,8,1.25],[-5,6.3,1.2],[-3,7,1.1],[8.4,13.7,1.1],[11.7,13.8,1.25],[18,10,1.5],[20,11.3,1.4],[-24,23,1.4],[-22.7,24,1.3],[-24,-6,1.2],[19,-15,1.35],[-2,27,1.5]])hydrangea(x,z,s);
 function flowerbox(x:number,y:number,z:number,w:number,turn=false){planters++;const d=.42;
  box(turn?d:w,.35,turn?w:d,x,y+.175,z,'#b57849','wood');box(turn?d+.06:w+.06,.07,turn?w+.06:d+.06,x,y+.36,z,'#efd1a4','wood');box(turn?.31:w-.14,.025,turn?w-.14:.31,x,y+.405,z,'#594c34');
  for(let i=0;i<8;i++){const t=(i/7-.5)*(w-.22),xx=x+(turn?0:t),zz=z+(turn?t:0);foliage(.35,.28,.33,xx,y+.49,zz,greens[i%3]);bloom(xx,y+.64,zz,.31,['#e8a8c9','#d6e2fc','#fff0d2'][i%3]);}
 }
 for(const z of [-8,-3,2])flowerbox(-21.35,0,z,2.0,true);
 part('flowers');for(const x of [-11.7,-7.9])flowerbox(x,3.9,6.88,1.8);part();flowerbox(-3.8,3.9,6.88,1.8);
 // Bank planting leaves the bridge and both approaches open.
 if(includeGarden)for(let i=0;i<24;i++){const a=i/24*Math.PI*2,z=18+Math.sin(a)*4.8;if(Math.abs(z-18)<1.5)continue;const x=-15+Math.cos(a)*5.5;
  foliage(.52,.12,.38,x,.14,z,'#7c9b57');for(let j=0;j<3;j++){const xx=x+(j-1)*.13,h=.55+random()*.5;box(.025,h,.025,xx,h/2,z,'#79965b');foliage(.045,.24,.045,xx,h+.07,z,'#a48248');reeds++;}
 }
 // Smaller grass fans at garden edges; lower than the flowering shrubs.
 if(includeGarden)for(const [x,z]of [[-10,9],[-4,9],[12,14.4],[19,13],[-23,25],[-25,11],[17,-16]])for(let i=0;i<11;i++){const a=i*2.4;box(.025,.28+random()*.16,.035,x+Math.cos(a)*.25,.17,z+Math.sin(a)*.25,'#6b9750',undefined,Math.sin(a)*.5);}
 record(true);
 // Woven rug fringe and inset geometric stitching, all within the existing rug.
 for(let i=0;i<36;i++)for(const z of [-7.43,-1.77])box(.035,.012,.16,-10.0+i*.17,.064,z,'#f4e6c5');
 for(let i=0;i<14;i++){const x=-9.7+i*.41;for(const z of [-6.7,-2.5]){box(.09,.012,.09,x,.071,z,'#bd9860',undefined,0,Math.PI/4);box(.045,.012,.045,x,.073,z,'#f1dcad');}}
 // Sofa piping, stitched cushions and a folded throw.
 for(const x of [-8.6,-7.65,-6.7])box(.70,.018,.018,x,.881,-7.6,'#d7edf0');
 for(let i=0;i<10;i++)box(.055,.012,.74,-6.55+i*.085,.878,-7.1,i%2?'#dfb36b':'#f9e3a4','fabric');
 soft(.54,.46,.22,-7.4,1.0,-7.59,'#d7b5c1','fabric');box(.40,.025,.015,-7.4,1.0,-7.47,'#f4dce4');
 // Coffee-table flowers and a second book stack leave the album proxy unobscured.
 soft(.20,.26,.20,-5.64,.86,-3.94,'#7eaeb7');for(let i=0;i<4;i++){const a=i*2.4;box(.014,.24,.014,-5.64+Math.cos(a)*.05,1.05,-3.94+Math.sin(a)*.05,'#668b50');bloom(-5.64+Math.cos(a)*.10,1.17,-3.94+Math.sin(a)*.10,.17,['#efb7c8','#f9e7ae'][i%2]);}
 for(let i=0;i<3;i++)box(.42,.045,.31,-7.25,.75+i*.05,-3.9,['#6b9fac','#d7af6b','#ecd9af'][i]);
 record(false);
 // Fine book spines add binding, labels and uneven heights.
 for(const [x,z,y]of [[-11.7,-11.45,0]])for(let j=0;j<4;j++)for(let i=0;i<10;i++){const xx=x-.89+i*.19,yy=y+.30+j*.55;box(.085,.017,.008,xx,yy+.08,z+.191,'#f6e8c7');box(.055,.045,.008,xx,yy-.025,z+.191,i%2?'#f4e6c6':'#d8c9a6');}
 part('kitchen'); // Backsplash tiles inside the existing kitchen wall plane.
 for(let j=0;j<5;j++)for(let i=0;i<16;i++)box(.26,.20,.018,7.65+i*.28,1.28+j*.22,-15.32,(i+j)%4?'#d9e6db':'#95c4ba');
 for(const x of [9.45,10.05,10.65]){box(.035,.25,.025,x,1.92,-15.24,'#7e8b78');soft(.14,.18,.035,x,1.75,-15.22,'#ad9271');}
 // Quilt stitching is attached to the deforming duvet in duvet.ts.
 part('bench'); // Roof bench upholstery and glazed tea set, within existing furniture bounds.
 for(const x of [4.1,5.6])soft(.65,.45,.18,x,8.46,-9.32,x<5?'#f1cf7d':'#95c4bd','fabric');
 part('tea');for(const x of [4.35,5.25]){soft(.16,.18,.16,x,8.48,-11.2,'#faf1d7');box(.10,.01,.10,x,8.578,-11.2,'#946b45');}
 part();return {hydrangeas,flowerHeads,planters,reeds,layout:'open-plan-preserved'};
}
