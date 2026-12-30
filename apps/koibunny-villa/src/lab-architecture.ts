import {tr} from './i18n';
import {installMoonGate} from './moon-gate';
import {display} from './lab-display';
import {createLabKit,desks} from './lab-kit';
import * as T from 'three';
import {createDetails} from './details';
import type {Block,Point} from './navigation';
import type {Hotspot} from './world';
import type {Surface} from './textures';
import {LAB,LAB_LIFT,LAB_EXHIBIT_X,labFloors,labPoint,labLocal,labLevel,labIndex,labHeight,isInLab} from './lab-config';

/** Geometry follows the approved facade: three glazed bays, a right-hand lift bay,
 * a left balcony, shallow tiled gable and layered timber / cream infill. */
export function createLabBuilding(root:T.Group,blocks:Block[],pickFloors:T.Mesh[],pickObjects:T.Mesh[],hotspots:Hotspot[],textures:Record<Surface,T.Texture>,glass:T.Material){
 const kit=createLabKit(), fronts:T.Group[]=[],decor:T.Group[]=[],prior:T.Object3D[]=[];
 const group=new T.Group();group.name='ai-lab';group.position.set(LAB.x,0,LAB.z);group.rotation.y=LAB.rotation*Math.PI/180;root.add(group);
 const cube=new T.BoxGeometry(1,1,1),plane=new T.PlaneGeometry(1,1),hidden=new T.MeshBasicMaterial({visible:false});
 const lanterns=new T.MeshLambertMaterial({color:'#fff0c5',emissive:'#ffd37b',emissiveIntensity:.38});
 const sunstrip=new T.MeshBasicMaterial({color:'#fff4d0',toneMapped:false});
 const floors:T.Group[]=[],roof=new T.Group(),mats=new Map<string,T.Material>(),batches=new Map<T.Group,Map<T.Material,T.Matrix4[]>>();group.add(roof);
 const timber='#f0d0a2',light='#ffe0ab',dark='#c4925e',cream='#fff7e5';
 const material=(color:string,surface?:Surface)=>{const key=color+surface;if(!mats.has(key))mats.set(key,new T.MeshLambertMaterial({color,map:surface?textures[surface]:null}));return mats.get(key)!;};
 function box(parent:T.Group,w:number,h:number,d:number,x:number,y:number,z:number,color:string,surface?:Surface,rz=0){let map=batches.get(parent);if(!map){map=new Map();batches.set(parent,map);}const m=color==='#fff0c5'?lanterns:color==='#fff3d0'?sunstrip:material(color,surface),list=map.get(m)??[];map.set(m,list);list.push(new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromAxisAngle(new T.Vector3(0,0,1),rz),new T.Vector3(w,h,d)));}
 function collider(x:number,z:number,w:number,d:number,bottom:number,top:number){const p=labPoint(x,z);blocks.push({x:p[0],z:p[1],w,d,bottom,top,yaw:group.rotation.y});}
 // All artwork has a filled background. Keep it in the opaque depth pass so
 // large surfaces such as rugs cannot sort in front of the avatar or glazing.
 function art(parent:T.Group,paint:(ctx:CanvasRenderingContext2D,w:number,h:number)=>void,x:number,y:number,z:number,w:number,h:number,turn=Math.PI){const canvas=document.createElement('canvas');canvas.width=768;canvas.height=Math.round(768*h/w);const ctx=canvas.getContext('2d')!;ctx.imageSmoothingEnabled=false;paint(ctx,canvas.width,canvas.height);const texture=new T.CanvasTexture(canvas);texture.colorSpace=T.SRGBColorSpace;texture.magFilter=T.NearestFilter;const m=new T.MeshBasicMaterial({map:texture,toneMapped:false}),o=new T.Mesh(new T.PlaneGeometry(w,h),m);o.position.set(x,y,z);o.rotation.y=turn;parent.add(o);return o;}
 function label(parent:T.Group,txt:string,x:number,y:number,z:number,w:number,h:number,bg='#fff0d0',fg='#67482e',turn=Math.PI){return art(parent,(c,cw,ch)=>{c.fillStyle='#a47b4b';c.fillRect(0,0,cw,ch);c.fillStyle=bg;c.fillRect(5,5,cw-10,ch-10);c.fillStyle=fg;c.font=`bold ${Math.min(ch*.60,96)}px system-ui,sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillText(txt,cw/2,ch/2,cw-30);},x,y,z,w,h,turn);}
 function pane(parent:T.Group,x:number,y:number,z:number,w:number,h:number,turn=0){const m=new T.Mesh(plane,glass);m.position.set(x,y,z);m.rotation.y=turn;m.scale.set(w,h,1);parent.add(m);return m;}
 function floor(parent:T.Group,x:number,z:number,w:number,d:number,y:number,index:number){const tx=textures.floor.clone();tx.repeat.set(w/2,d/2);tx.needsUpdate=true;const m=new T.Mesh(new T.PlaneGeometry(w,d),new T.MeshLambertMaterial({map:tx,color:'#fff9ec'}));m.position.set(x,y,z);m.rotation.x=-Math.PI/2;m.receiveShadow=true;m.userData.level=labLevel(index);parent.add(m);pickFloors.push(m);}
 function hotspot(id:string,name:string,kind:'lab'|'lift',x:number,y:number,z:number,index:number,approach:Point){const p=labPoint(x,z),ap=labPoint(...approach),level=labLevel(index);hotspots.push({id,label:name,kind,at:new T.Vector3(p[0],y,p[1]),approach:ap,level,labFloorId:labFloors[index].id});const mesh=new T.Mesh(new T.BoxGeometry(kind==='lift'?1.9:2.5,kind==='lift'?1.9:2.72,kind==='lift'?.8:1.48),hidden);mesh.position.set(x,y,z);mesh.userData.hotspot=id;mesh.userData.level=level;group.add(mesh);pickObjects.push(mesh);}
 function foliage(details:ReturnType<typeof createDetails>,x:number,y:number,z:number,s=.65){
  details.shape('pot',material('#fff0d5'),s*.82,s,s*.82,x,y+s/2,z);details.shape('round',material('#ead7b5'),s*.94,.07,s*.94,x,y+s,z);details.shape('round',material('#6d5738'),s*.76,.035,s*.76,x,y+s+.03,z);
  for(let i=0;i<12;i++){const a=i*2.399,r=s*(.1+(i%3)*.075),h=s*(.65+(i%4)*.13);details.shape('leaf',material(['#669d50','#88b260','#a3c478'][i%3]),s*.32,h,s*.14,x+Math.cos(a)*r,y+s+h*.35,z+Math.sin(a)*r,Math.cos(a)*.52,a);}
 }
 function mug(details:ReturnType<typeof createDetails>,x:number,y:number,z:number,color:string){details.shape('round',material(color),.14,.17,.14,x,y+.085,z);details.shape('round',material('#8e6942'),.11,.01,.11,x,y+.173,z);}
 function landscape(c:CanvasRenderingContext2D,w:number,h:number){c.fillStyle='#a9dbe6';c.fillRect(0,0,w,h);c.fillStyle='#e7f2e7';c.fillRect(w*.12,h*.13,w*.22,h*.07);c.fillRect(w*.18,h*.09,w*.11,h*.11);for(const[p,col]of [[.62,'#92bd9c'],[.82,'#7da990']]as const){c.fillStyle=col;c.beginPath();c.moveTo(0,h);c.lineTo(w*.27,h*(1-p));c.lineTo(w*.57,h*.67);c.lineTo(w*.73,h*.3);c.lineTo(w,h*.72);c.lineTo(w,h);c.fill();}c.fillStyle='#8fbbce';c.fillRect(0,h*.76,w,h*.24);c.fillStyle='#d7e7c1';c.fillRect(0,h*.72,w,h*.06);}
 function screenPaint(kind:'web'|'video'|'article'|'game'|'repo'|'image',c:CanvasRenderingContext2D,w:number,h:number){
  c.fillStyle='#f8f5e9';c.fillRect(0,0,w,h);
  if(kind==='web'){c.fillStyle='#91b5be';c.fillRect(0,0,w,h*.12);for(let i=0;i<3;i++){c.fillStyle=['#e9bc9e','#e9d592','#dce5be'][i];c.beginPath();c.arc(24+i*26,h*.06,8,0,7);c.fill();}c.save();c.translate(w*.06,h*.2);landscape(c,w*.51,h*.58);c.restore();c.fillStyle='#d0d3c8';for(let i=0;i<4;i++)c.fillRect(w*.64,h*(.22+i*.13),w*(i===0?.28:.24),h*.055);c.fillStyle='#9ebc92';c.fillRect(w*.64,h*.8,w*.22,h*.08);}
  if(kind==='video'||kind==='image'){landscape(c,w,h);if(kind==='video'){c.fillStyle='#ffffffda';c.beginPath();c.arc(w*.5,h*.5,h*.19,0,7);c.fill();c.fillStyle='#607b7d';c.beginPath();c.moveTo(w*.475,h*.39);c.lineTo(w*.475,h*.61);c.lineTo(w*.57,h*.5);c.fill();}}
  if(kind==='article'){c.fillStyle='#adc6c7';c.fillRect(w*.1,h*.13,w*.62,h*.09);for(let i=0;i<5;i++){c.fillStyle=i%2?'#d3d9d0':'#c6d0c9';c.fillRect(w*.1,h*(.32+i*.11),w*(i===4?.52:.78),h*.045);}c.fillStyle='#aec2a3';c.fillRect(w*.65,h*.78,w*.22,h*.09);}
  if(kind==='game'){c.fillStyle='#9fd5e0';c.fillRect(0,0,w,h);c.fillStyle='#c2d9a2';c.fillRect(0,h*.82,w,h*.18);for(const[x,y,ww]of[[.04,.65,.3],[.48,.48,.25],[.79,.3,.18]]){c.fillStyle='#97b86b';c.fillRect(w*x,h*y,w*ww,h*.06);c.fillStyle='#c8a070';c.fillRect(w*x,h*(y+.06),w*ww,h*.05);}c.fillStyle='#edc08a';c.fillRect(w*.27,h*.42,w*.085,h*.15);c.fillStyle='#6c6656';c.fillRect(w*.285,h*.45,6,7);c.fillRect(w*.32,h*.45,6,7);}
  if(kind==='repo'){c.strokeStyle='#77938b';c.lineWidth=h*.04;c.beginPath();c.moveTo(w*.28,h*.75);c.lineTo(w*.28,h*.3);c.lineTo(w*.66,h*.3);c.stroke();for(const[x,y]of[[.28,.75],[.28,.3],[.66,.3]]){c.fillStyle='#f8f1dc';c.beginPath();c.arc(w*x,h*y,h*.095,0,7);c.fill();c.stroke();}c.fillStyle='#c3cbbb';for(let i=0;i<3;i++)c.fillRect(w*.52,h*(.59+i*.1),w*.27,h*.035);}
 }
 function picture(parent:T.Group,index:number,x:number,y:number,z:number){
  box(parent,3.5,1.35,.1,x,y,z,'#e3bf88','wood');
  art(parent,(c,w,h)=>{c.fillStyle='#f8ecd5';c.fillRect(0,0,w,h);if(index%3===0){const pts=[[.2,.53],[.47,.3],[.72,.49],[.49,.73]];c.strokeStyle='#a1ab83';c.lineWidth=5;c.beginPath();pts.forEach(([px,py],i)=>i?c.lineTo(px*w,py*h):c.moveTo(px*w,py*h));c.closePath();c.stroke();pts.forEach(([px,py],i)=>{c.fillStyle=['#9bb48a','#b2c8bf','#d8bd7c','#b4ae8b'][i];c.beginPath();c.arc(px*w,py*h,h*.12,0,7);c.fill();});}else if(index%3===1){c.fillStyle='#9aa6a3';c.beginPath();c.roundRect(w*.27,h*.28,w*.46,h*.48,20);c.fill();c.fillStyle='#f7f2dd';c.fillRect(w*.36,h*.41,w*.1,h*.05);c.fillRect(w*.39,h*.36,w*.035,h*.16);for(const[x0,y0]of[[.6,.44],[.64,.54]]){c.beginPath();c.arc(w*x0,h*y0,11,0,7);c.fill();}}else{for(let i=0;i<3;i++){c.strokeStyle='#c0a279';c.lineWidth=8;c.strokeRect(w*(.06+i*.31),h*.18,w*.26,h*.63);c.save();c.translate(w*(.07+i*.31),h*.2);landscape(c,w*.24,h*.59);c.restore();}}},x,y,z-.06,3.3,1.18);
 }
 const detailGroups:ReturnType<typeof createDetails>[]=[];
 function twilight(on:boolean){lanterns.emissiveIntensity=on?2.15:.38;sunstrip.color.set(on?'#ffce73':'#fff4d0')}
 if(!labFloors.length){label(group,tr('AI实验室 · 暂停开放'),0,1.3,-5.2,4,.7);return{group,kit,twilight,update:()=>{},clampCamera:()=>{},snapshot:()=>({enabled:false,floors:0,position:[LAB.x,LAB.z],rotation:LAB.rotation})};}
 box(group,12.4,.16,10.3,0,-.07,0,'#e5d6b7','stone');
 labFloors.forEach((f,index)=>{
  const frontGroup=new T.Group(),fresh=new T.Group(),original=new T.Group();
  const g=new T.Group(),y=labHeight(index),details=createDetails(g);g.name='lab-storey-'+f.id;group.add(g);floors.push(g);fronts.push(frontGroup);frontGroup.name='临街窗格 '+f.id;
  g.add(frontGroup);frontGroup.add(fresh,original);decor.push(fresh);prior.push(original);detailGroups.push(details);
  box(g,12.35,.20,10.35,0,y-.11,0,'#e8c99a','wood');floor(g,0,0,12,10,y+.013,index);box(g,12.15,.12,10.15,0,y+3.48,0,'#f2e4ca');
  // Layered light / dark bands give the exact repeated storey silhouette from the design.
  for(const z of[-5.05,5.05]){const g=z<0?frontGroup:floors[index];box(g,12.5,.27,.3,0,y+3.36,z,timber,'wood');box(g,12.5,.075,.34,0,y+3.53,z,light,'wood');box(g,12.5,.09,.3,0,y+.10,z,'#e9c694','wood');}
  for(const x of[-6.03,6.03]){box(g,.3,.27,10.4,x,y+3.36,0,timber,'wood');box(g,.34,.07,10.4,x,y+3.53,0,light,'wood');}
  for(const x of[-6,-3.65,-2,2,6])for(const z of[-5,5]){
   const g=z<0?frontGroup:floors[index];if(z===-5&&Math.abs(x)===2&&index>0)continue;
   box(g,.30,3.4,.30,x,y+1.78,z,timber,'wood');box(g,.40,.12,.40,x,y+.16,z,light,'wood');box(g,.43,.12,.43,x,y+3.17,z,'#efca93','wood');collider(x,z,.3,.3,y,y+3.6);
  }
  if(index>0)for(const x of[-.43,2.78]){box(frontGroup,.20,3.3,.20,x,y+1.75,-5,timber,'wood');collider(x,-5,.2,.2,y,y+3.6);}
  // Right facade lift strip is on negative local X when viewed from the main entrance.
  for(const x of[-6,-3.65])box(frontGroup,.16,3.3,.15,x,y+1.73,-5.17,light,'wood');
  box(frontGroup,2.3,.15,.16,-4.83,y+3.02,-5.17,light,'wood');box(frontGroup,2.05,2.95,.10,-4.83,y+1.66,-5.08,'#b4a58a');
  // An opaque shaft front separates the exterior sign from the inner lift door.
  // A second glass/decal stack exposed both icons and the garden through the shaft.
  const exteriorDoor=art(original,(c,w,h)=>{c.fillStyle='#a99b80';c.fillRect(0,0,w,h);c.strokeStyle='#d5c2a0';c.lineWidth=8;c.strokeRect(7,7,w-14,h-14);c.strokeStyle='#82775f';c.lineWidth=4;c.beginPath();c.moveTo(w*.5,0);c.lineTo(w*.5,h);c.stroke();c.strokeStyle='#fffbe8';c.lineWidth=9;c.strokeRect(w*.29,h*.39,w*.42,h*.27);c.fillStyle='#fffbe8';for(const xx of[.43,.57]){c.beginPath();c.arc(w*xx,h*.46,11,0,7);c.fill();c.fillRect(w*(xx-.019),h*.5,w*.038,h*.11);}c.beginPath();c.moveTo(w*.4,h*.27);c.lineTo(w*.4,h*.35);c.moveTo(w*.36,h*.30);c.lineTo(w*.4,h*.27);c.lineTo(w*.44,h*.30);c.moveTo(w*.6,h*.35);c.lineTo(w*.6,h*.27);c.moveTo(w*.56,h*.32);c.lineTo(w*.6,h*.35);c.lineTo(w*.64,h*.32);c.stroke();},-4.83,y+1.60,-5.14,2.02,2.84);exteriorDoor.name='lab-lift-exterior';
  collider(-4.83,-5,2.05,.13,y,y+3.6);
  const front=index===0?[[-2.53,1.94],[3.77,4.18]]:[[-2.06,3.0],[1.17,3.0],[4.42,3.0]];
  for(const[x,w]of front){pane(frontGroup,x,y+1.72,-5,w,3.0);collider(x,-5,w,.13,y,y+3.6);box(frontGroup,w,.10,.12,x,y+.26,-5.08,light,'wood');}
  if(index===0){
   for(const x of[-1.5,1.5]){box(frontGroup,.20,3.08,.22,x,y+1.54,-5,timber,'wood');collider(x,-5,.2,.22,y,y+3.1);}
   box(frontGroup,3.3,.2,.32,0,y+3.0,-5,timber,'wood');box(frontGroup,2.95,.10,.18,0,y+2.85,-5.08,light,'wood');pane(frontGroup,0,y+3.2,-5,2.8,.38);
   const door=new T.Group();frontGroup.add(door);
   kit.register('portal',frontGroup,door,[3.95,3.53,1.03],0,y-.02,-5.66);
   for(const x of[-1.35,1.35]){const frontGroup=door;for(const z of[-6.17,-4.94])box(frontGroup,.14,2.8,.12,x,y+1.43,z,timber,'wood');for(const hh of[.16,.78,2.2,2.77])box(frontGroup,.15,.105,1.24,x,y+hh,-5.55,light,'wood');box(frontGroup,.14,.48,1.12,x,y+.43,-5.55,'#d7ac72','wood');pane(frontGroup,x,y+1.49,-5.55,1.1,1.35,Math.PI/2);pane(frontGroup,x,y+2.47,-5.55,1.1,.43,Math.PI/2);for(const face of[-1,1])box(frontGroup,.05,.62,.05,x+face*.15,y+1.28,-5.96,'#b78f4f');collider(x,-5.55,.32,1.25,y,y+2.85);}
  }
  for(const x of[-6,6]){
   for(const z of x>0?[-2.5,-1.3,1.3,2.5]:[-2.5,0,2.5])box(g,.16,3.3,.15,x,y+1.7,z,timber,'wood');
   if(x>0)for(const z of[-3.15,3.15])pane(g,x,y+1.74,z,3.7,3,Math.PI/2);else pane(g,x,y+1.74,0,9.8,3,Math.PI/2);
   if(x<0)collider(x,0,.14,10,y,y+3.6);else{collider(x,-3.15,.14,3.7,y,y+3.6);collider(x,3.15,.14,3.7,y,y+3.6);}
   for(const z of[-3.7,3.7])box(g,.12,.11,2.5,x,y+.3,z,light,'wood');
  }
  box(g,12,2.85,.13,0,y+1.55,5,cream,'plaster');collider(0,5,12,.15,y,y+3.6);
  box(g,12,.12,.14,0,y+.35,4.88,light,'wood');const wall=new T.Group();prior.push(wall);g.add(wall);picture(wall,index,.4,y+2.65,4.90);
  // Left-hand side balcony, opposite the lift strip, with matching timber balustrade.
  box(g,1.3,.16,9,6.6,y-.09,0,timber,'wood');floor(g,6.6,0,1.25,9,y+.013,index);
  box(g,.14,.14,9,7.2,y+1.08,0,light,'wood');box(g,.12,.10,9,7.2,y+.22,0,timber,'wood');collider(7.2,0,.14,9,y,y+1.2);
  for(let k=0;k<13;k++)box(g,.075,1.04,.075,7.2,y+.55,-4.4+k*.73,timber,'wood');
  for(const z of[-4.4,4.4]){box(g,1.4,.13,.13,6.6,y+1.08,z,light,'wood');collider(6.6,z,1.4,.13,y,y+1.2);}
  foliage(details,6.65,y,3.45,.48);foliage(details,6.65,y,-3.45,.48);foliage(details,5.35,y,-3.8,.65);collider(5.35,-3.8,.6,.6,y,y+1.3);
  label(original,`${index+1}F  ${f.name}`,2.1,y+3.04,-5.24,4.7,.58,f.color,'#fffdf0');
  // The lift bay doubles as a level directory, leaving the centre bay clear.
  function plaque(parent:T.Group,x:number,yy:number,z:number,w:number,h:number,paint:(c:CanvasRenderingContext2D,w:number,h:number)=>void){
   const panel=art(parent,paint,x,yy,z,w,h);
   const m=panel.material.map!;m.magFilter=T.LinearFilter;m.anisotropy=4;
  }
  const accent=({model:'#387866',game:'#37688a',visual:'#ac5742'} as Record<string,string>)[f.id]||f.color;
  const wash=({model:'#9dbfa5',game:'#8cb7d0',visual:'#e7a78a'} as Record<string,string>)[f.id]||f.color;
  const font='system-ui,sans-serif';
  plaque(fresh,-4.83,y+1.63,-5.155,2.03,2.85,(c,w,h)=>{
   c.fillStyle=accent;c.fillRect(0,0,w,h);
   c.strokeStyle='#ffdc95';c.lineWidth=6;c.strokeRect(26,26,w-52,h-52);
   c.textAlign='center';c.textBaseline='middle';c.fillStyle='#ffe5ab';
   c.font='bold 56px '+font;c.fillText('✦    L A B    ✦',w/2,.18*h);
   c.font='bold 360px serif';c.fillStyle='#fff8df';c.fillText(String(index+1).padStart(2,'0'),w/2,.431*h);
   c.fillRect(w*.21,.632*h,w*.58,5);
   c.font='bold 110px '+font;c.fillText(f.name,w/2,.78*h,w*.83);
  });
  for(const zz of [-5.25,5.18]){
   box(zz<0?fresh:g,12.55,.085,.13,0,y+3.45,zz,accent);
  }
  for(const x of [-5.93,-3.65,5.94]){
   box(fresh,.39,.23,.16,x,y+.33,-5.21,'#b28146');
   for(const v of [-1,1])if(Math.abs(x+v*.32)<6.2&&x!==-3.65)
    box(fresh,.91,.13,.16,x+v*.31,y+2.91,-5.18,'#ce9757','wood',v*.72);
  }
  // Shallow plant boxes hanging at the edge of the external glazing.
  const garden=createDetails(fresh);detailGroups.push(garden);
  for(const [x,w] of (index===0?[[4.15,2.7],[-2.86,1.1]]:[[4.4,2.45],[1.18,2.45],[-2.06,2.45]])){
   box(fresh,w,.26,.42,x,y+.22,-5.36,'#eaac67','wood');
   box(fresh,w+.06,.07,.45,x,y+.35,-5.36,'#ffdfa1');
   for(let j=0;j<w*5;j++){
    const t=x-w*.45+j*.183;
    garden.shape('canopy',material(['#51855b','#759a57','#91b568'][j%3]),.41,.28+.09*Math.sin(j),.37,t,y+.45,-5.39);
    if(j%2===0)garden.shape('canopy',material(['#ffe6a2','#fff6d7',wash][(j+index)%3]),.23,.22,.24,t,y+.58,-5.46);
   }
  }
  // Framed glass elevator door and simple white floor-direction pictogram.
  const lx=LAB_LIFT[0];collider(lx,3.65,2.15,2.15,y,y+3.1);
  box(g,2.24,3.17,.14,lx,y+1.62,4.81,cream,'plaster');for(const x of[lx-1.12,lx+1.12]){box(g,.18,3.2,2.25,x,y+1.62,3.68,timber,'wood');box(g,.13,3.05,.15,x,y+1.55,2.52,light,'wood');}
  box(g,2.38,.18,2.5,lx,y+3.15,3.65,timber,'wood');pane(g,lx,y+1.45,2.61,1.98,2.66);box(g,1.98,2.65,.08,lx,y+1.4,2.70,'#b0b7aa');box(g,.025,2.65,.10,lx,y+1.4,2.63,'#d9d9c3');
  art(g,(c,w,h)=>{c.fillStyle='#b0b7aa';c.fillRect(0,0,w,h);c.strokeStyle='#fff9e8';c.fillStyle='#fff9e8';c.lineWidth=16;c.strokeRect(w*.28,h*.23,w*.44,h*.58);for(const xx of[.43,.57]){c.beginPath();c.arc(w*xx,h*.42,18,0,7);c.fill();c.fillRect(w*(xx-.022),h*.48,w*.044,h*.22);}for(const[xx,up]of[[.4,true],[.6,false]]as const){c.beginPath();c.moveTo(w*xx,h*.1);c.lineTo(w*xx,h*.21);c.stroke();c.beginPath();c.moveTo(w*(xx-.035),h*(up?.15:.17));c.lineTo(w*xx,h*(up?.10:.21));c.lineTo(w*(xx+.035),h*(up?.15:.17));c.stroke();}},lx,y+1.5,2.64,1.12,1.4);
  label(g,tr('楼层导览 ▸'),lx,y+2.9,2.47,1.95,.36);hotspot('lab-lift-'+f.id,tr('选择实验楼层'),'lift',lx,y+1.4,2.52,index,LAB_LIFT);
  const interior=new T.Group();decor.push(interior);g.add(interior);
  box(interior,9.48,2.94,.08,1.12,y+1.64,4.86,wash,'plaster');
  box(interior,9.52,.91,.09,1.12,y+.58,4.77,'#ecc18a','wood');
  for(const h of [1.08,3.06])box(interior,9.52,.095,.13,1.12,y+h,4.74,'#ffe3a8','wood');
  for(const x of [-3.45,-.78,2.29,5.47])box(interior,.105,2.97,.15,x,y+1.59,4.73,'#fff0c7','wood');
  for(const[x,slot]of LAB_EXHIBIT_X.map((x,i)=>[x,i]as const)){
   const exhibit=new T.Group();exhibit.position.z=1.45;g.add(exhibit);const furniture=createDetails(exhibit);detailGroups.push(furniture);
   furniture.shape('soft',material('#f2cf94','wood'),2.55,.13,1.25,x,y+.83,1.25);for(const dx of[-1.05,1.05])for(const dz of[-.42,.42])box(exhibit,.13,.79,.13,x+dx,y+.4,1.25+dz,dark,'wood');box(exhibit,2.3,.12,.09,x,y+.64,1.76,timber,'wood');collider(x,2.75,2.59,1.44,y,y+2.1);
   box(exhibit,.62,.07,.38,x,y+.95,1.55,'#827c68');box(exhibit,.12,.30,.10,x,y+1.08,1.57,'#847f6d');furniture.shape('soft',material('#66685d'),1.78,1.05,.11,x,y+1.7,1.55);
   const kind=index%3===1?(['game','video','repo']as const)[slot]:index%3===2?(['web','image','video']as const)[slot]:(['web','video','article']as const)[slot];art(exhibit,(c,w,h)=>screenPaint(kind,c,w,h),x,y+1.7,1.485,1.61,.9);
   for(const dx of[-.8,.8])box(exhibit,.06,.50,.065,x+dx,y+2.18,1.65,timber,'wood');label(exhibit,f.exhibits[slot],x,y+2.44,1.62,2.1,.36);
   for(let j=0;j<3;j++)box(exhibit,.35,.052,.26,x+.95,y+.95+j*.054,1.11,['#b4c9be','#e7ce9c','#efe8d3'][j]);mug(furniture,x-.98,y+.9,1.06,'#f5e7cb');
   if(Object.hasOwn(desks,f.id)){
    const id=f.id as keyof typeof desks;
    const stand=kit.register(id,g,exhibit,desks[id],x,y+.014,2.79);
    display(stand,id,slot,x,y);
    // Numbered enamel header above each physical console, aligned to its clickable volume.
    for(const dx of [-.72,.72])box(stand,.042,.69,.042,x+dx,y+2.97,2.85,'#b77c47');
    box(stand,2.25,.54,.115,x,y+2.56,2.85,'#c18a46');
    plaque(stand,x,y+2.56,2.78,2.19,.48,(c,w,h)=>{
      c.fillStyle='#fff1cb';c.fillRect(0,0,w,h);
      c.fillStyle=accent;c.fillRect(8,8,w-16,h-16);
      c.fillStyle='#ffe1a3';c.beginPath();c.arc(91,h/2,55,0,Math.PI*2);c.fill();
      c.font='bold 68px serif';c.textAlign='center';c.textBaseline='middle';c.fillStyle=accent;c.fillText(String.fromCharCode(65+slot),91,h/2+4);
      c.fillStyle='#fff9e7';c.font='bold 85px '+font;c.fillText(f.exhibits[slot],w*.58,h/2+4,w*.69);
    });
    const shadow=art(stand,(c,w,h)=>{const grad=c.createRadialGradient(w/2,h/2,0,w/2,h/2,w/2);grad.addColorStop(0,'#3f180988');grad.addColorStop(1,'#3f180900');c.fillStyle=grad;c.fillRect(0,0,w,h)},x,y+.023,2.8,3.1,3.1,0);
    shadow.scale.y=.66;shadow.rotation.x=-Math.PI/2;shadow.material.transparent=true;shadow.material.depthWrite=false;
   }
   hotspot('lab-exhibit-'+f.id+'-'+slot,tr('查看')+f.exhibits[slot],'lab',x,y+1.5,2.85,index,[x,1.33]);
  }
  if(f.id==='visual')installMoonGate(g,index,kit,blocks,pickObjects,hotspots);
  // A quiet rug in the entry, with floor-colour pixel stitching instead of bare planks.
  const rug=art(g,(c,w,h)=>{c.fillStyle='#f8edcf';c.fillRect(0,0,w,h);c.strokeStyle=f.color;c.lineWidth=14;c.strokeRect(12,12,w-24,h-24);c.lineWidth=4;c.strokeRect(35,35,w-70,h-70);c.fillStyle=f.color;for(let row=0;row<3;row++)for(let col=0;col<5;col++){const xx=86+col*140,yy=78+row*96;c.fillRect(xx-8,yy-20,16,40);c.fillRect(xx-22,yy-7,44,14);}},.35,y+.024,-2.5,4.8,3.3,0);prior.push(rug);
  const carpet=art(interior,(c,w,h)=>{
   c.fillStyle=accent;c.fillRect(0,0,w,h);c.lineWidth=4;c.strokeStyle='#ffe7a6';
   for(const r of [13,23]){c.beginPath();c.roundRect(r,r,w-r*2,h-r*2,34);c.stroke()}
   c.translate(w*.5,h*.5);c.fillStyle='#fff2cb';c.strokeStyle=wash;
   for(const r of [91,103]){c.beginPath();c.arc(0,0,r,0,7);c.stroke()}
   for(const k of [-1,1]){c.beginPath();c.ellipse(23*k,-33,15,43,k*.29,0,7);c.fill()}
   c.beginPath();c.ellipse(0,20,56,44,0,0,7);c.fill();
   for(const k of [-1,1]){c.fillStyle=accent;c.beginPath();c.arc(22*k,19,5,0,7);c.fill()}
   c.fillStyle='#de865b';c.beginPath();c.arc(0,29,4,0,7);c.fill();
   c.fillStyle='#ffd88e';c.textAlign='center';c.textBaseline='middle';c.font='39px serif';
   for(const v of [-1,1])for(const x of [155,225,295])c.fillText('✦',v*x,0);
  },0,y+.026,-2.37,4.93,3.1,0);carpet.rotation.x=-Math.PI/2;carpet.material.map!.magFilter=T.LinearFilter;
  rug.name='lab-rug';rug.rotation.x=-Math.PI/2;
  // Ceiling coffers and diffuse lamps at the same pitch as the display bays.
  for(const x of [-3.55,-.775,2.275,5.42]){
   box(interior,.13,.15,9.84,x,y+3.325,0,'#d9a86a','wood');
  }
  for(const z of [-2.4,1.22,4.12]){
   box(interior,11.9,.12,.13,0,y+3.30,z,'#d9a86a','wood');
  }
  for(const x of LAB_EXHIBIT_X){
   box(interior,1.9,.07,.28,x,y+3.25,1.22,'#986339','wood');
   box(interior,1.68,.035,.24,x,y+3.2,1.22,'#fff3d0');
  }
  for(const x of[-2.5,.5,3.5]){box(g,1.25,.07,.8,x,y+3.26,-.8,'#d6bd93');box(g,1.1,.025,.64,x,y+3.215,-.8,'#fff3d0');}
 });
 const top=labHeight(labFloors.length),angle=.16,center=1.2;
 // Real overlapping slate courses, matching the villa roof construction.
 for(const side of[-1,1]){
  box(roof,5.65,.15,10.9,center+side*2.65,top+.40,0,'#bd996d','wood',-side*angle);
  for(let row=0;row<10;row++)for(let col=0;col<24;col++){
   const d=.22+row*.56,z=-5.48+col*.47+(row%2?.235:0);if(z>5.5)continue;const x=center+side*d*Math.cos(angle),y=top+.99-d*Math.sin(angle);
   box(roof,.61,.055,.50,x,y,z,['#71888f','#7a9298','#647e89','#84989b'][(row+col*3)%4],undefined,-side*angle);box(roof,.028,.014,.46,x+side*.26*Math.cos(angle),y-.26*Math.sin(angle)+.037,z,'#aab9b7',undefined,-side*angle);
  }
 }
 for(let i=0;i<24;i++)box(roof,.28,.16,.5,center,top+1.09,-5.5+i*.48,'#c69962','wood');
 const gable=new T.BufferGeometry();gable.setAttribute('position',new T.Float32BufferAttribute([-4.4,top+.07,-5.48,center,top+1.02,-5.48,6.8,top+.07,-5.48],3));gable.setIndex([0,1,2]);gable.computeVertexNormals();roof.add(new T.Mesh(gable,material('#fff1d3')));
 for(const side of[-1,1])box(roof,5.72,.15,.18,center+side*2.75,top+.55,-5.55,light,'wood',-side*angle);
 // Separate shallow cap makes the narrow right-hand glazed lift bay legible outside.
 for(let col=0;col<24;col++)box(roof,2.45,.07,.48,-4.85,top+.30,-5.48+col*.47,['#71878e','#84969a'][col%2]);
 box(roof,2.7,.16,.25,-4.85,top+.20,-5.62,timber,'wood');
 art(roof,(c,w,h)=>{c.fillStyle='#9d7749';c.fillRect(0,0,w,h);c.fillStyle='#fff1d4';c.fillRect(5,5,w-10,h-10);c.strokeStyle='#967149';c.lineWidth=5;c.beginPath();c.moveTo(w*.13,h*.22);c.lineTo(w*.19,h*.22);c.lineTo(w*.19,h*.43);c.lineTo(w*.25,h*.78);c.lineTo(w*.07,h*.78);c.lineTo(w*.13,h*.43);c.closePath();c.stroke();c.fillStyle='#e0a24e';c.beginPath();c.moveTo(w*.115,h*.56);c.lineTo(w*.205,h*.56);c.lineTo(w*.24,h*.76);c.lineTo(w*.08,h*.76);c.fill();c.fillStyle='#65452a';c.font=`bold ${h*.55}px system-ui,sans-serif`;c.textBaseline='middle';c.fillText(tr('AI实验室'),w*.3,h*.52,w*.66);},1.2,top+1.15,-5.68,4.45,.84);
 const roofDetails=createDetails(roof);detailGroups.push(roofDetails);
 for(const x of[-2.5,4.8]){
  box(roof,1.25,.28,.62,x,top+.75,-4.7,'#e8cc9d','wood');box(roof,1.32,.06,.68,x,top+.91,-4.7,'#f8e7c3','wood');
  for(let i=0;i<12;i++){const a=i*2.399;roofDetails.shape('leaf',material(['#70a35b','#96b86d'][i%2]),.22,.28,.1,x+Math.cos(a)*.4,top+1.02,-4.7+Math.sin(a)*.14,Math.cos(a)*.6,a);}
  for(let j=0;j<3;j++)for(let k=0;k<18;k++){const a=k*2.399,yy=-.5+(k+.5)/18,rr=Math.sqrt(1-yy*yy)*.15,cx=x+(j-1)*.35+Math.cos(a)*rr,cy=top+1.13+yy*.17,cz=-4.7+Math.sin(a)*rr;for(let p=0;p<4;p++){const b=p*Math.PI/2;roofDetails.shape('leaf',material(['#e9bfd8','#cfb9e5','#fff0e1'][(j+k%3)%3]),.08,.025,.095,cx+Math.cos(b)*.025,cy,cz+Math.sin(b)*.025,0,b);}}
 }
 const crown=kit.register('roof',group,roof,[14.32,3.97,11.96],.13,top-.19,0);
 box(crown,12.5,.26,10.56,0,top+.015,0,'#bd8a54','wood');
 box(crown,12.57,.10,10.65,0,top+.10,0,'#fed495','wood');
 const crest=art(crown,(c,w,h)=>{
  c.fillStyle='#f4ba68';c.fillRect(0,0,w,h);c.fillStyle='#184f50';c.fillRect(8,8,w-16,h-16);
  c.textAlign='center';c.textBaseline='middle';c.fillStyle='#fff0ca';c.font='bold 91px system-ui,sans-serif';c.fillText(tr('AI 实验室'),w/2,h/2+3);
  c.fillStyle='#ffd38a';c.font='55px serif';for(const u of [.105,.895])c.fillText('✦',w*u,h/2);
 },.13,top+.98,-6.01,5.3,1.22);crest.material.map!.magFilter=T.LinearFilter;
 box(crown,5.45,1.32,.29,.13,top+.98,-5.853,'#885332','wood');
 const groundDetails=createDetails(group);detailGroups.push(groundDetails);
 for(const x of[-2.2,2.2]){
  collider(x,-6.05,.58,.58,0,1.16);
  box(group,.24,.65,.24,x,.34,-6.05,dark,'wood');box(group,.43,.40,.43,x,.81,-6.05,'#fff0c5');box(group,.58,.075,.58,x,1.05,-6.05,timber,'wood');box(group,.54,.07,.54,x,.59,-6.05,timber,'wood');for(const dx of[-.2,.2])for(const dz of[-.2,.2])box(group,.045,.44,.045,x+dx,.82,-6.05+dz,dark,'wood');groundDetails.shape('round',material('#c49a58'),.11,.11,.11,x,1.15,-6.05);
 }
 // Flower clusters are supplied by the garden's shared hydrangea renderer, not icosahedron placeholders.
 for(const x of[-4.35,4.35]){box(group,2.6,.40,.88,x,.23,-5.95,'#e4caa1','wood');box(group,2.7,.08,.96,x,.45,-5.95,'#f6e3bd','wood');box(group,2.45,.025,.75,x,.497,-5.95,'#685b3c');
  collider(x,-5.95,2.7,.96,0,.49);
  for(let j=0;j<16;j++){
   const t=x-1.14+j*.15;
   groundDetails.shape('canopy',material(['#45794b','#579558','#81a951'][j%3]),.42,.28+.11*Math.sin(j),.67,t,.55,-5.98);
   if(j%3===1)groundDetails.shape('canopy',material(j%2?'#ffc794':'#fff2cd'),.21,.18,.24,t,.71,-6.26);
  }}
 for(const[parent,map]of batches)for(const[m,transforms]of map){const mesh=new T.InstancedMesh(cube,m,transforms.length);transforms.forEach((t,i)=>mesh.setMatrixAt(i,t));mesh.castShadow=true;mesh.receiveShadow=true;mesh.computeBoundingSphere();parent.add(mesh);}
 detailGroups.forEach(d=>d.finish());
 let inside=false,currentIndex=-1;
 function update(level:number,p:Point){
  inside=isInLab(p,level);currentIndex=inside?labIndex(level):-1;
  floors.forEach((g,i)=>g.visible=!inside||i===currentIndex);
  decor.forEach(g=>g.visible=kit.modern);prior.forEach(g=>g.visible=!kit.modern);
  const near=Math.hypot(p[0]-LAB.x,p[1]-LAB.z)<33;
  kit.tick(near,labFloors[currentIndex]?.id??'roof');
  const hasRoof=kit.ready('roof');
  roof.visible=!inside&&!hasRoof;crown.visible=!inside&&hasRoof;
  fronts.forEach(g=>g.visible=true);
 }
 function clampCamera(p:T.Vector3,level:number,at:Point){if(!isInLab(at,level))return;const q=labLocal([p.x,p.z]),w=labPoint(Math.max(-6.3,Math.min(7.3,q[0])),Math.max(-9,Math.min(4.6,q[1])));if(q[1]<-4.25&&fronts[currentIndex])fronts[currentIndex].visible=false;p.x=w[0];p.z=w[1];p.y=Math.min(p.y,labHeight(labIndex(level))+3.1);}
 return{group,kit,twilight,update,clampCamera,snapshot:()=>({enabled:true,kit:kit.snapshot(),floors:labFloors.length,ids:labFloors.map(f=>f.id),position:[LAB.x,LAB.z],rotation:LAB.rotation,front:labPoint(0,-5),entrance:labPoint(0,-6.6),lift:labPoint(...LAB_LIFT),exhibitX:[...LAB_EXHIBIT_X],axis:'NE-SW',doorFacing:'NW toward existing villa',inside,currentIndex,design:{facadeBays:3,liftBay:'viewer-right',balcony:'viewer-left',roof:crown.visible?'tripo-blue-tiles':'overlapping-slate-courses',door:'timber-framed-glass',exhibits:'framed-preview-desks',rug:true}})};
}
