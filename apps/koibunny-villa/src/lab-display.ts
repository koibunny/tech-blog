// Screen overlays follow the angle of each Tripo monitor. One screen per floor
// keeps the original baked artwork. Playback symbols denote the video catalogue.
import * as T from 'three';
import type {desks} from './lab-kit';

type Desk=keyof typeof desks;
const fit={
 model:[-.032,1.53, .169,.097,.907,.518],
 game: [0,1.495,-.066,.165,1.57,.738],
 visual:[.022,1.664,.22,.078,1.18,.635]
};
export function display(parent:T.Group,id:Desk,slot:number,x:number,y:number){
 if((id==='visual'?1:0)===slot)return;
 const [dx,h,z,slope,w,d]=fit[id];
 const panel=document.createElement('canvas');panel.width=512;panel.height=288;
 const c=panel.getContext('2d')!;
 c.beginPath();c.roundRect(0,0,512,288,22);c.clip();
 const video=id==='visual'?slot===2:slot===1;
 const tone=id==='model'?'#66e7cc':id==='game'?'#85d8ff':'#ffb36d';
 const dot=(a:number,b:number,r:number,col:string)=>{c.fillStyle=col;c.beginPath();c.arc(a,b,r,0,7);c.fill()};
 const rect=(a:number,b:number,w:number,h:number,col:string)=>{c.fillStyle=col;c.fillRect(a,b,w,h)};
 if(video){
  if(id==='model'){
   rect(0,0,512,288,'#102a32');
   for(let n=0;n<60;n++){
    const a=n/59,v=Math.sin(a*57)*19+Math.sin(a*21)*57;
    rect(19+n*8,145-Math.abs(v),5,2*Math.abs(v)+4,n<31?tone:'#2696aa');
   }
  }
  dot(256,135,68,'#122533ba');c.strokeStyle='white';c.lineWidth=6;c.stroke();
  c.fillStyle='#fff6d7';c.beginPath();c.moveTo(238,99);c.lineTo(294,135);c.lineTo(238,171);c.fill();
  rect(26,258,460,9,'#172e40');rect(26,258,165,9,tone);dot(191,262,10,'white');
 }else if(id==='game'){
  rect(0,0,512,288,'#152940');rect(0,0,512,53,'#2e5165');
  for(let n=0;n<3;n++)dot(27+25*n,26,7,['#ff8675','#ffda8d',tone][n]);
  for(let i=0;i<6;i++){
   rect(40,80+i*31,12,10,'#7797a9');
   const q=80+[0,30,58,58,30,0][i];rect(q,80+i*31,65,11,i%2?'#fbac74':tone);rect(q+81,80+i*31,i%2?155:107,11,'#a2c3ba');
  }
  c.fillStyle='#ffe3a5';c.font='bold 54px monospace';c.fillText('</>',375,166);
 }else{
  rect(0,0,512,288,'#fff4dc');rect(0,0,512,46,id==='visual'?'#d67254':'#248e82');
  for(let n=0;n<3;n++)dot(28+23*n,24,6,'#fff6dc');
  if(id==='visual'){
   rect(22,65,285,199,'#9bdeeb');dot(231,113,34,'#ffe793');
   for(let j=0;j<2;j++){c.fillStyle=j?'#5eaba7':'#76b1c8';c.beginPath();c.moveTo(22,260);c.lineTo(100+j*109,125+j*26);c.lineTo(307,222);c.lineTo(307,264);c.lineTo(22,264);c.fill()}
   for(let i=0;i<4;i++)rect(337,83+i*32,i===0?152:113,13,i===0?'#c85e45':'#b39270');
   rect(337,228,117,33,'#ed9452');
  }else{
   rect(30,76,241,25,'#32776c');
   for(let i=0;i<5;i++)rect(30,132+i*27,232+Math.sin(i)*26,10,'#9aab91');
   for(let i=0;i<4;i++)rect(314+i*43,232-33*i,27,28+33*i,['#dba458','#ed8762','#3e8d88','#256863'][i]);
  }
 }
 const map=new T.CanvasTexture(panel);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
 const screen=new T.Mesh(new T.PlaneGeometry(w,d),new T.MeshBasicMaterial({map,alphaTest:.5,toneMapped:false}));
 screen.rotation.order='YXZ';screen.rotation.set(-slope,Math.PI,0);screen.position.set(x+dx,y+h,2.79+z);parent.add(screen);
}
