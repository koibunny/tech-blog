import {createMeter} from './performance';
import {stops,stopById,labels,type Stop} from './visit';
import './visit.css';
import * as T from 'three';
import { buildWorld,type Hotspot } from './world';
import { createBunny } from './avatar';
import type {Travel} from './avatar-glb33';
import { createLibrary } from './library';
import {type Point} from './navigation';
import {createFloors,place,height,type Place,type Level} from './floors';
import {createActivity} from './activity';
import {createPreferences,type Quality} from './preferences';
import {createLabBrowser} from './lab-panel';
import {labFloors,labPoint,labLevel,labIndex,isInLab,LAB_LIFT} from './lab-config';
import './lab.css';
import {placeInteraction,type ScreenRect} from './interaction-layout';
export function startGame(canvas:HTMLCanvasElement,onFailure:()=>void){
 const renderer=new T.WebGLRenderer({canvas,antialias:false,powerPreference:'high-performance'});renderer.setPixelRatio(Math.min(devicePixelRatio,1));renderer.outputColorSpace=T.SRGBColorSpace;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.05;renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.BasicShadowMap;renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true;
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(58,1,.08,220);scene.add(camera);
 const world=buildWorld(scene),bunny=createBunny();let nav=createFloors(world.blocks),navRevision=world.doors.revision;scene.add(bunny.root);camera.add(bunny.fp);
 const ui={cam:document.querySelector<HTMLButtonElement>('#camera')!,hint:document.querySelector<HTMLElement>('#hint')!,hintText:document.querySelector<HTMLElement>('#hint-label')!,act:document.querySelector<HTMLButtonElement>('#interact')!,location:document.querySelector<HTMLElement>('#location')!,panel:document.querySelector<HTMLDialogElement>('#panel')!,title:document.querySelector<HTMLElement>('#panel-title')!,body:document.querySelector<HTMLElement>('#panel-body')!,toast:document.querySelector<HTMLElement>('#toast')!};
 const library=createLibrary(ui.panel,ui.title,ui.body),activity=createActivity(),preferences=createPreferences(),actionStatus=document.querySelector<HTMLElement>('#action-status')!;
 const fromEntry=new URLSearchParams(location.search).has('entry');
 let stopAt=stops[0];let wide=!fromEntry,blend=wide?1:0;
 const entrySpot=():Point=>innerWidth<innerHeight?[-4.96,-4.91]:[-4.55,-5.35];
 let current=place(fromEntry?[3.6,10]:entrySpot()),pos:Point=current.point,path:Place[]|null=null,segment=1,pending:Hotspot|null=null,mode:'third'|'first'='third',yaw=fromEntry?.37:.47,pitch=fromEntry?.24:.29,distance=fromEntry?3.2:5.5,disposed=false,raf=0,lastTime=0,lastRender=0,elapsed=0,selected:Hotspot|null=null,queuedGoal:Place|null=null,toastTimer=0,hintClock=0,standingYaw=0,shadowClock=0,shadowUpdates=0,frames=0,lastInput=0,lastFrameMs=0;
 const labBrowser=createLabBrowser(ui.body,ui.title,undefined,id=>transferLab(id));
 const labRoute=document.createElement('button');labRoute.className='lab-button lab-route';labRoute.type='button';labRoute.textContent='⚗ AI实验室 →';labRoute.setAttribute('aria-label','沿花园步道前往AI实验室');labRoute.hidden=!labFloors.length;document.body.append(labRoute);
 const fade=document.createElement('div');fade.className='lab-fade';fade.setAttribute('aria-hidden','true');document.body.append(fade);let liftTimer=0;
 let facing=Math.PI,targetFps=0;let room='',lastHint='';const target=new T.Vector3(),desired=new T.Vector3(),visual=new T.Vector3(),forward=new T.Vector3(),ray=new T.Ray(),boxHit=new T.Vector3();let cameraReady=false;
 const marker=new T.Mesh(new T.RingGeometry(.23,.32,12),new T.MeshBasicMaterial({color:'#ffe3a1',side:T.DoubleSide,transparent:true,opacity:.95,depthWrite:false}));marker.rotation.x=-Math.PI/2;marker.visible=false;scene.add(marker);let markerLife=0;
 const raycaster=new T.Raycaster(),cursor=new T.Vector2(),pointers=new Map<number,{x:number;y:number;px:number;py:number;max:number;type:string;button:number}>();let multi=false,pinchDistance=0;
 const note=(text:string)=>{ui.toast.textContent=text;ui.toast.hidden=false;clearTimeout(toastTimer);toastTimer=window.setTimeout(()=>ui.toast.hidden=true,3000);};
 const travel:Travel={distance:0,trot:false};
 let routeLeft=0,brisk=false;
 function go(goal:Place,hot:Hotspot|null=null){
  if(ui.panel.open)return false;
  if(activity.active){activity.stop();queuedGoal=goal;pending=hot;return true;}
  const p=nav.path(current,goal);if(!p){note('这边暂时走不过去，点一下空地或楼梯试试');return false;}wide=false;path=p;segment=1;pending=hot;
  routeLeft=0;
  for(let i=1;i<p.length;i++){
   const a=p[i-1],b=p[i];
   routeLeft+=Math.hypot(b.point[0]-a.point[0],b.point[1]-a.point[1],height(b)-height(a));
  }
  brisk=routeLeft>4.5;
  marker.position.set(goal.point[0],height(goal)+.035,goal.point[1]);marker.visible=true;markerLife=2;document.querySelector<HTMLElement>('#welcome')!.hidden=true;return true;
 }
 function openPanel(title:string,html:string){cancelWalk();library.reset();labBrowser.reset();ui.panel.classList.remove('is-lab');path=null;pending=null;queuedGoal=null;marker.visible=false;actionStatus.hidden=true;clearPointers();ui.title.textContent=title;ui.body.innerHTML=html;ui.hint.hidden=true;if(!ui.panel.open)ui.panel.showModal();document.querySelector<HTMLButtonElement>('#close-panel')!.focus();}
 function showLab(floorId?:string){openPanel('AI实验室','');ui.panel.classList.add('is-lab');labBrowser.open(floorId);}
 function transferLab(id:string){const index=labFloors.findIndex(f=>f.id===id);if(index<0)return;labBrowser.reset();ui.panel.close();fade.classList.add('active');clearTimeout(liftTimer);liftTimer=window.setTimeout(()=>{activity.reset();path=null;pending=null;queuedGoal=null;marker.visible=false;current=place(labPoint(...LAB_LIFT),labLevel(index));pos=current.point;bunny.root.rotation.y=Math.PI/4;facing=Math.PI/4;cameraReady=false;yaw=Math.PI/4+Math.PI;pitch=.22;world.lab.update(current.level,pos);updateCamera(0);renderer.shadowMap.needsUpdate=true;lastInput=performance.now();fade.classList.remove('active');note(`已到达 ${index+1}F ${labFloors[index].name}`);},preferences.value.reducedMotion?0:170);}
 function lift(){openPanel('实验楼层导览','');ui.panel.classList.add('is-lab');const list=document.createElement('div');list.className='lab-lift-list';labFloors.forEach((f,i)=>{const b=document.createElement('button');b.type='button';b.className='lab-button';b.textContent=`${i+1}F ${f.name}`;b.addEventListener('click',()=>transferLab(f.id));list.append(b);});ui.body.append(list);}
 function activate(h:Hotspot){
  if(h.kind==='lab'){showLab(h.labFloorId);return;}
  if(h.kind==='lift'){lift();return;}
  if(h.kind==='door'){path=null;pending=null;marker.visible=false;const result=world.doors.toggle(h.id,pos);if(world.doors.revision!==navRevision){nav=createFloors(world.blocks);navRevision=world.doors.revision;}note(result==='occupied'?'先离开门槛，再关门。':result==='opening'?'门正在打开，稍等一下再通过。':'门正在关上。');renderer.shadowMap.needsUpdate=true;return;}
  if(h.activity){path=null;pending=null;queuedGoal=null;marker.visible=false;standingYaw=bunny.root.rotation.y;facing=standingYaw;activity.start(h.id,h.activity);if(mode==='first'&&h.id==='sofa'){yaw=Math.PI+.19;pitch=.41;}renderer.shadowMap.needsUpdate=true;return;}
  if(h.kind==='album'){openPanel('锦鲤兔的相册','');void library.open('albums');}
  if(h.kind==='tv'){openPanel('湖边放映室','');void library.open('videos');}
  if(h.kind==='articles'){openPanel('锦鲤兔的书架','');void library.open('articles');}
  if(h.kind==='skills'){openPanel('锦鲤兔的SKILL书架','');void library.open('skills');}
  if(h.kind==='projects'){openPanel('锦鲤兔的工作桌','');void library.open('projects');}
  if(h.kind==='lamp')note(world.toggleLamp()?'暖灯亮了，坐一会儿吧。':'暖灯关好了。');
  if(h.id==='guide'){showGuide();return}
  if(h.id==='feed'){world.feed();aimHere(stopById('bridge'));note('看，锦鲤都朝小桥游过来了。');return}
  if(h.id==='recipe'){openPanel('湖边早餐','<h2>香橙吐司与煎蛋</h2><p>把橙子切成薄片，留两瓣挤进酸奶。吐司烤到边缘金黄，抹上黄油，配一枚煎蛋。最后撒几片薄荷。</p><button id="breakfast" class="to-lab">去餐桌吃早餐 →</button>');document.querySelector<HTMLButtonElement>('#breakfast')!.onclick=()=>{ui.panel.close();yaw=-2.48;interact(world.hotspots.find(o=>o.id==="dining")!)};return}
  if(h.id==='painting'||h.id==='bloom'){const art=h.id==='painting';openPanel(art?'画室 · 湖上来信':'阳台 · 绣球花开','<p>'+(art?'蓝和绿铺成了湖，留一抹橘红给跃出水面的锦鲤。':'蓝紫的绣球、橙黄的小花，从栏杆一直长到了屋顶。')+'</p>');const img=document.createElement('img');const file='library/stop-'+(art?'atelier':'balcony')+'.webp';img.src='./'+file;img.style.cssText='width:100%;border-radius:15px';ui.body.append(img);return}
  if(h.kind==='guide')openPanel('在小窝走走',`<p>一层玄关、客厅和餐厨彼此敞开，可直接走到东侧木楼梯。</p><ul><li>一层门口：靠窗长桌与高椅，可坐下看花园。</li><li>一层客厅：茶几相册、电视、暖灯，穿过花园门到临湖廊台。</li><li>二层：沿木阶到公共通道，北侧临湖书房可读文章、看项目；南侧休息区和活动区并排布置，中间没有房间隔墙。</li><li>中央共享平台可到书房和南侧生活区，打开阳台门，到客厅前侧的景观阳台向西看花园。</li><li>二层楼梯南端继续上行可到屋顶花架露台。按原路下楼。</li><li>厨房东侧门接餐饮露台，外部花径与庭院相连。</li></ul><p class="muted">点击可见地面或木阶行走；按住右键环顾。楼层随实际行走变化，无需换层按钮。</p>`);
 }
 const approach=(h:Hotspot)=>h.kind==='door'?world.doors.approach(h.id,pos):h.approach;
 function interact(h:Hotspot){const at=approach(h);if(activity.active){if(activity.snapshot().id===h.id){activity.stop();queuedGoal=null;pending=null;}else go(place(at,h.level),h);return;}const d=Math.hypot(pos[0]-at[0],pos[1]-at[1]);if(current.stair!==null||current.level!==h.level||d>.55){go(place(at,h.level),h);return;}activate(h);}
 function advance(dt:number){
  travel.distance=0;
  if(!path)return;
  // Short trips and the approach to furniture use Walk. Cross large rooms at a quicker cadence.
  travel.trot=mode==='first'||(brisk&&routeLeft>.85);
  const speed=mode==='first'?3.4:travel.trot?(pendingVisit?3.35:2.7):.72;
  let rem=speed*Math.min(dt,.12);
  while(path&&segment<path.length&&rem>1e-6){const p=path[segment],dx=p.point[0]-pos[0],dz=p.point[1]-pos[1],dist=Math.hypot(dx,dz,height(p)-height(current)),step=Math.min(rem,dist),t=dist<1e-6?1:step/dist;const next:Point=[pos[0]+dx*t,pos[1]+dz*t];if(current.stair===null&&p.stair===null&&current.level===p.level&&!nav.layers[current.level].line(pos,next)){path=null;pending=null;marker.visible=false;note('门已关闭，请先开门再通过。');return;}current=dist<=step+.0001?place(p.point,p.level,p.stair):place(next,current.stair!==null?current.level:p.level,current.stair??p.stair);pos=current.point;if(dist>.0001)facing=Math.atan2(dx,dz);rem-=step;travel.distance+=step;routeLeft-=step;if(dist<=step+.0001)segment++;if(segment>=path.length){path=null;markerLife=.5;const nextHot=pending;pending=null;if(nextHot)activate(nextHot);}}
 }
 function visibleHint(h:Hotspot){const at=approach(h);if(current.stair!==null||current.level!==h.level||Math.hypot(pos[0]-at[0],pos[1]-at[1])>2.5)return false;if(!nav.layers[h.level].line(pos,at)||blocked(camera.position,h.at,.12))return false;const p=h.at.clone().project(camera);return p.z>-1&&p.z<1&&Math.abs(p.x)<.85&&Math.abs(p.y)<.75;}
 function blocked(a:T.Vector3,b:T.Vector3,endMargin=.08){const direction=b.clone().sub(a),length=direction.length();const testRay=new T.Ray(a,direction.normalize());return world.occluders.some(box=>{if(box.containsPoint(a))return false;const hit=testRay.intersectBox(box,new T.Vector3());return !!hit&&hit.distanceTo(a)<length-endMargin;});}
 let avatarScreen:ScreenRect|null=null,hintPlacement:ScreenRect|null=null,hintFor='';
 function updateHint(dt:number){
  const pose=activity.snapshot();hintClock+=dt;if(hintClock<.10)return;hintClock=0;
  selected=ui.panel.open?null:activity.active?world.hotspots.find(h=>h.id===pose.id)??null:world.hotspots.filter(visibleHint).sort((a,b)=>a.at.distanceToSquared(visual)-b.at.distanceToSquared(visual))[0]??null;
  if(!selected||pendingVisit||journey||(wide&&selected.id==='feed')||ui.panel.open||pose.phase==='exit'){ui.hint.hidden=true;hintPlacement=null;return;}
  const p=selected.at.clone().add(new T.Vector3(0,.6,0)).project(camera),label=activity.active?'结束动作':selected.kind==='lamp'?(world.lampOn?'关掉暖灯':'点亮落地灯'):selected.kind==='door'?world.doors.label(selected.id):selected.label;if(label!==lastHint){lastHint=label;ui.hintText.textContent=label;}
  const placementKey=selected.id+':'+activity.active;if(hintFor!==placementKey){hintFor=placementKey;hintPlacement=null;}
  ui.hint.classList.toggle('is-active',activity.active);ui.hint.hidden=false;ui.hint.style.visibility='hidden';
  avatarScreen=null;if(mode==='third'&&bunny.root.visible){const box=bunny.bounds(),pts:T.Vector3[]=[];for(const x of [box.min.x,box.max.x])for(const y of [box.min.y,box.max.y])for(const z of [box.min.z,box.max.z])pts.push(new T.Vector3(x,y,z).project(camera));if(pts.every(p=>p.z<1&&p.z>-1))avatarScreen={left:Math.min(...pts.map(p=>(p.x*.5+.5)*innerWidth))-12,right:Math.max(...pts.map(p=>(p.x*.5+.5)*innerWidth))+12,top:Math.min(...pts.map(p=>(-p.y*.5+.5)*innerHeight))-12,bottom:Math.max(...pts.map(p=>(-p.y*.5+.5)*innerHeight))+12};}
  const rect=ui.hint.getBoundingClientRect(),reserved=[...document.querySelectorAll<HTMLElement>('.hud,#action-status,#toast')].filter(e=>!e.hidden).map(e=>e.getBoundingClientRect()),at=placeInteraction({x:(p.x*.5+.5)*innerWidth,y:(-p.y*.5+.5)*innerHeight},avatarScreen,rect.width,rect.height,{width:innerWidth,height:innerHeight},reserved,hintPlacement);
  hintPlacement=at;ui.hint.hidden=!at;if(at){ui.hint.style.left=`${Math.round((at.left+at.right)/2)}px`;ui.hint.style.top=`${Math.round(at.bottom)}px`;}ui.hint.style.visibility='';
 }
 function updateCamera(dt:number){
  visual.set(pos[0],height(current),pos[1]);
  const pose=activity.snapshot();if(pose.spec){visual.lerp(new T.Vector3(...pose.spec.anchor),pose.blend);const delta=Math.atan2(Math.sin(pose.spec.yaw-standingYaw),Math.cos(pose.spec.yaw-standingYaw));bunny.root.rotation.y=standingYaw+delta*pose.blend;}
  if(pose.kind==='swing'){const sway=world.swing();visual.y+=sway.deltaY;visual.z+=sway.deltaZ;}
  bunny.root.position.copy(visual);
  world.salon.contact(visual,mode==='third'&&current.level===0&&current.stair===null&&pos[0]<0&&pos[0]>-14&&pos[1]<4&&pos[1]>-12,pose.blend);
  target.copy(visual).add(new T.Vector3(0,1.14,0));
  if(pose.kind==='sleep')target.lerp(visual.clone().add(new T.Vector3(0,.24,-1.04)),pose.blend);
  if(mode==='third'){
   blend=preferences.value.reducedMotion?Number(wide):T.MathUtils.damp(blend,Number(wide),5,dt);
   const portrait=camera.aspect<1;
   target.lerp(stopAt.id==="salon"&&portrait?new T.Vector3(-6.61,1.05,-5.62):new T.Vector3(stopAt.aim[0],stopAt.aim[1]+height(place(stopAt.p,stopAt.level))-.04,stopAt.aim[2]),blend);
   const shot=T.MathUtils.lerp(distance,stopAt.dist*(portrait?Math.min(1.48,.92/camera.aspect):Math.max(1,1.35/camera.aspect)),blend),radius=shot*Math.cos(pitch);
   desired.set(target.x+Math.sin(yaw)*radius,target.y+Math.sin(pitch)*shot,target.z+Math.cos(yaw)*radius);
   const diff=desired.clone().sub(target),len=diff.length();ray.set(target,diff.normalize());let nearest=len;
   if(!(wide&&blend>.95))for(const b of world.occluders){const hit=ray.intersectBox(b.clone().expandByScalar(.12),boxHit);if(hit){const d=hit.distanceTo(target);if(d>.01&&d<nearest)nearest=Math.max(.18,d-.16);}}
   if(nearest<len)desired.copy(target).addScaledVector(ray.direction,nearest);
   desired.y=Math.max(height(current)+.22,desired.y);if(!cameraReady||nearest<len||preferences.value.reducedMotion)camera.position.copy(desired);else camera.position.lerp(desired,1-Math.exp(-dt*14));if(blocked(target,camera.position,.02))camera.position.copy(desired);camera.lookAt(target);
  }else{
   camera.position.copy(target);forward.set(-Math.sin(yaw)*Math.cos(pitch),-Math.sin(pitch),-Math.cos(yaw)*Math.cos(pitch));camera.lookAt(target.clone().add(forward));
  }
  world.lab.clampCamera(camera.position,current.level,pos);camera.lookAt(mode==='third'?target:camera.position.clone().add(forward));
  cameraReady=true;const opacity=mode==='first'?1:T.MathUtils.smoothstep(camera.position.distanceTo(target),.7,2.5);bunny.setOpacity(opacity);bunny.root.visible=mode==='third'&&opacity>.015;bunny.fp.visible=mode==='first'&&!(pose.kind==='sleep'&&pose.blend>.7);camera.updateMatrixWorld();bunny.faceCamera(camera);
 }
 function updateLocation(){if(wide&&!path){room=stopAt.name;ui.location.textContent=room;return;}if(isInLab(pos,current.level)){const i=labIndex(current.level),f=labFloors[i];const label=f?`AI实验室 · ${i+1}F ${f.name}`:'AI实验室';if(room!==label){room=label;ui.location.textContent=label;}return;}const text=current.stair!==null?'楼梯 · 顺着木阶慢慢走':current.level===2?'屋顶花架 · 吹一阵湖风':current.level===1?(pos[0]<0&&pos[1]>4?'景观阳台 · 沿客厅前侧看花园':pos[0]<.45?'挑空栏廊 · 客厅的光透上来':pos[1]<-6?'开放书房 · 读一点喜欢的文字':pos[1]>6&&pos[0]<6?'休息区 · 与活动区并排相连':pos[1]>4.3&&pos[0]>=6&&pos[0]<10?'活动区 · 留一块自由玩耍的地方':'共享平台 · 书房、休息区与阳台彼此敞开'):pos[0]<-14?(pos[1]>10?'花园 · 小桥边有锦鲤在游':'临湖廊台 · 慢一点，也很好'):pos[0]<0?(pos[1]>4?'庭院 · 客厅窗外的花园':'客厅 · 与玄关和餐厨连通'):pos[0]>14&&pos[1]<-8?'餐饮露台 · 从厨房走到花园':pos[1]<-7?'开放餐厨 · 阳光落在餐桌上':(pos[1]>12||pos[0]>14)?'庭院 · 顺着花径走走':pos[0]>5.8&&pos[1]>8.6?'窗边长桌 · 坐下来看看花园':'玄关 · 直接走向客厅、餐厨和楼梯';if(text!==room){room=text;ui.location.textContent=text;}}
 function frame(time:number){if(disposed||document.hidden)return;raf=requestAnimationFrame(frame);if(ui.panel.open){lastTime=0;lastRender=0;return;}const profile=preferences.profile,busy=!!path||activity.active||pointers.size>0||time-lastInput<250,gap=1000/(busy?profile.fps:profile.idle);targetFps=busy?profile.fps:profile.idle;if(time-lastRender<gap-.25)return;lastFrameMs=lastTime?time-lastTime:0;lastRender=time-((time-lastRender)%gap);const dt=lastTime?Math.min((time-lastTime)/1000,.12):0;lastTime=time;elapsed+=dt;
  world.lighting.update([pos[0],height(current),pos[1]],current.level,preferences.value.quality,dt);world.doors.animate(dt,preferences.value.reducedMotion);if(world.doors.revision!==navRevision){nav=createFloors(world.blocks);navRevision=world.doors.revision;}const wasActive=activity.active;activity.update(dt);if(wasActive&&!activity.active)renderer.shadowMap.needsUpdate=true;
  if(!activity.active&&queuedGoal){const p=queuedGoal,h=pending;queuedGoal=null;go(p,h);}advance(dt);updateTour(dt,time);if(!activity.active){const delta=Math.atan2(Math.sin(facing-bunny.root.rotation.y),Math.cos(facing-bunny.root.rotation.y));bunny.root.rotation.y+=delta*(1-Math.exp(-dt*14));}const pose=activity.snapshot(),soft=preferences.value.reducedMotion;bunny.animate(dt,!!path,pose,soft,travel);world.animate(dt*(soft?.25:1));world.activityEffect(pose.kind,pose.time,soft,pose.blend);
  if(markerLife>0){markerLife-=dt;if(markerLife<=0)marker.visible=false;}
  const actionText=pose.kind?({sit:'坐着歇一会儿',eat:'慢慢吃一顿饭',wash:'洗洗手',sleep:'躺下来休息',stretch:'伸个懒腰',fold:'把衣服叠好',swing:'坐在秋千上轻轻荡'}[pose.kind]+' · 点击地面或按 Esc 结束'):'';actionStatus.hidden=!activity.active;if(actionStatus.textContent!==actionText)actionStatus.textContent=actionText;
  world.lab.update(current.level,pos);updateCamera(dt);updateHint(dt);updateLocation();syncButtons();shadowClock+=dt;if(profile.shadows&&(path||activity.active)&&shadowClock>=(preferences.value.quality==='clear'?.15:.3)){shadowClock=0;renderer.shadowMap.needsUpdate=true;}if(renderer.shadowMap.needsUpdate&&profile.shadows)shadowUpdates++;renderer.render(scene,camera);frames++;
  meter?.frame(time,!!pendingVisit,stopAt.id,world.salon.modern);
 }
 let lastClick:unknown=null;const click=(x:number,y:number)=>{if(ui.panel.open)return;cancelWalk();cursor.set(x/innerWidth*2-1,-y/innerHeight*2+1);raycaster.setFromCamera(cursor,camera);const hits=raycaster.intersectObjects([...world.pickObjects,...world.pickFloors],false).filter(hit=>{const data=hit.object.userData;return data.stair!==undefined?(current.stair===data.stair||current.level===data.stair||current.level===data.stair+1):(current.stair===null?data.level===current.level:data.level===current.stair||data.level===current.stair+1);});const hit=hits.find(h=>!blocked(camera.position,h.point,.15));if(!hit){if(activity.active){activity.stop();queuedGoal=null;pending=null;note('先停一下，再点空地继续。');}return;}lastClick={x,y,hit:hit.point.toArray(),hotspot:hit.object.userData.hotspot??null,level:hit.object.userData.level,stair:hit.object.userData.stair??null,camera:camera.position.toArray(),yaw,pitch};if(hit.object.userData.hotspot){const h=world.hotspots.find(h=>h.id===hit.object.userData.hotspot)!;interact(h);}else go(place([hit.point.x,hit.point.z],hit.object.userData.level as Level,hit.object.userData.stair??null));};
 function clearPointers(){for(const id of pointers.keys())if(canvas.hasPointerCapture(id))canvas.releasePointerCapture(id);pointers.clear();multi=false;pinchDistance=0;}
 const down=(e:PointerEvent)=>{if(journey||pendingVisit)stopGuide();if(ui.panel.open)return;lastInput=performance.now();canvas.setPointerCapture(e.pointerId);pointers.set(e.pointerId,{x:e.clientX,y:e.clientY,px:e.clientX,py:e.clientY,max:0,type:e.pointerType,button:e.button});if(pointers.size>1){multi=true;const ps=[...pointers.values()];pinchDistance=Math.hypot(ps[0].px-ps[1].px,ps[0].py-ps[1].py);}};
 const move=(e:PointerEvent)=>{const p=pointers.get(e.pointerId);if(!p)return;lastInput=performance.now();const dx=e.clientX-p.px,dy=e.clientY-p.py;p.px=e.clientX;p.py=e.clientY;p.max=Math.max(p.max,Math.hypot(e.clientX-p.x,e.clientY-p.y));if(pointers.size>1){const ps=[...pointers.values()],dist=Math.hypot(ps[0].px-ps[1].px,ps[0].py-ps[1].py);wide=false;if(pinchDistance>0)distance=T.MathUtils.clamp(distance-(dist-pinchDistance)*.02,2.2,10);pinchDistance=dist;}else if(p.button===2||p.max>8){wide=false;yaw-=dx*.005;pitch=T.MathUtils.clamp(pitch+dy*.004,mode==='first'?-.8:.05,mode==='first'?.9:1.0);}};
 const up=(e:PointerEvent)=>{const p=pointers.get(e.pointerId);pointers.delete(e.pointerId);const wasMulti=multi;if(!pointers.size){multi=false;pinchDistance=0;}if(p&&p.max<7&&!wasMulti&&p.button===0)click(e.clientX,e.clientY);};
 const cancel=(e:PointerEvent)=>{pointers.delete(e.pointerId);if(!pointers.size)multi=false;};
 const wheel=(e:WheelEvent)=>{wide=false;e.preventDefault();lastInput=performance.now();if(mode==='third'&&!ui.panel.open)distance=T.MathUtils.clamp(distance+e.deltaY*.007,2.2,10);};
 const context=(e:Event)=>e.preventDefault();const lost=(e:Event)=>{e.preventDefault();dispose();onFailure();};
 const resize=()=>{const scale=preferences.value.quality==='balanced'&&innerWidth*innerHeight<650000?1:preferences.profile.scale;if(wide&&!path&&stopAt.id==="salon"){current=place(entrySpot());pos=current.point;cameraReady=false;}renderer.setSize(Math.round(innerWidth*scale),Math.round(innerHeight*scale),false);camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();};
 const visibility=()=>{cancelAnimationFrame(raf);clearPointers();lastTime=0;lastRender=0;if(!document.hidden&&!disposed)raf=requestAnimationFrame(frame);};
 const toggle=()=>{wide=false;blend=0;mode=mode==='third'?'first':'third';if(activity.snapshot().id==='sofa'){yaw=mode==='first'?Math.PI+.19:.32;pitch=mode==='first'?.41:.31}pitch=T.MathUtils.clamp(pitch,mode==='third'?.05:-.8,mode==='third'?1:.9);cameraReady=false;lastInput=performance.now();renderer.shadowMap.needsUpdate=true;ui.cam.querySelector('span')!.textContent=mode==='third'?'第一人称':'第三人称';ui.cam.setAttribute('aria-label',`切换到${mode==='third'?'第一人称':'第三人称'}`);document.body.classList.toggle('first',mode==='first');};
 const help=()=>openPanel('在湖边的小窝走走',`<p>门关闭时不能穿过；靠近并点击物件旁的提示开门，门完全打开后再通过。玻璃窗不可穿行。鼠标左键点击可见地面或木阶行走；按住右键环顾，滚轮调整第三人称距离。近处家具可能挡住远处落点，可先走到通道再继续。</p><p>花园东南侧的石径连接AI实验楼；入口朝向住宅。进入展厅后点击展台看实验，靠近电梯可选择楼层。东侧楼梯连接一层、二层和屋顶，角色会沿木阶移动。书架和电脑已搬到二层北侧书房，茶几相册和电视在一层客厅。</p><p>二层中央共享平台可到开放书房、并排的休息区与活动区，以及客厅前侧的景观阳台。右上角切换视角会保留位置与楼层；关闭内容浮层也会回到原地。</p>`);
 const closedLab=()=>{ui.panel.classList.remove("atlas");labBrowser.reset();ui.panel.classList.remove('is-lab');};ui.panel.addEventListener('close',closedLab);
 const routeToLab=()=>{cancelWalk();if(ui.panel.open)ui.panel.close();if(current.level>=3){showLab(labFloors[labIndex(current.level)]?.id);return;}yaw=Math.PI*1.25;pitch=.36;distance=7;cameraReady=false;go(place(labPoint(0,-6.6),0));note('沿花园石径走向实验楼，进入后靠近展台或电梯。');};labRoute.addEventListener('click',routeToLab);
 const close=()=>ui.panel.close();const act=()=>{cancelWalk();if(selected)interact(selected);};const dismiss=()=>document.querySelector<HTMLElement>('#welcome')!.hidden=true;
 function applyPreferences(){const profile=preferences.profile;renderer.shadowMap.enabled=profile.shadows;world.configureShadows(profile.shadowSize,profile.shadows);scene.traverse(o=>{if(o instanceof T.Mesh)for(const m of Array.isArray(o.material)?o.material:[o.material])m.needsUpdate=true;});resize();renderer.shadowMap.needsUpdate=true;lastRender=0;if(cameraReady){renderer.render(scene,camera);frames++;}}
 const greet=()=>{cancelWalk();if(activity.active){note('先结束当前动作，再打招呼吧。');return;}path=null;pending=null;queuedGoal=null;marker.visible=false;bunny.wave();renderer.shadowMap.needsUpdate=true;};document.querySelector('#wave')!.addEventListener('click',greet);
 const settings=()=>{openPanel('小窝设置',`<div class="settings-form"><label for="quality">画面</label><select id="quality"><option value="clear">清晰 · 更细的像素与完整阴影</option><option value="balanced">均衡 · 日常探索</option><option value="light">流畅 · 减少阴影与画面负担</option></select><label class="settings-check"><input id="reduced-motion" type="checkbox">减少环境晃动和角色起伏</label><p>设置仅保存在这台设备的浏览器中。</p><p id="settings-note" role="status"></p><button id="reset-settings" type="button">恢复默认</button></div>`);const quality=ui.body.querySelector<HTMLSelectElement>('#quality')!,motion=ui.body.querySelector<HTMLInputElement>('#reduced-motion')!,status=ui.body.querySelector<HTMLElement>('#settings-note')!;
  const sync=()=>{quality.value=preferences.value.quality;motion.checked=preferences.value.reducedMotion;status.textContent=preferences.saved?'设置已应用。':'选择已应用；当前浏览器未能保存设置。';};sync();const change=()=>{preferences.set({quality:quality.value as Quality,reducedMotion:motion.checked});applyPreferences();sync();};quality.addEventListener('change',change);motion.addEventListener('change',change);ui.body.querySelector('#reset-settings')!.addEventListener('click',()=>{preferences.reset();applyPreferences();sync();});};
 const key=(e:KeyboardEvent)=>{if(e.key==='Escape'&&!ui.panel.open&&activity.active){e.preventDefault();queuedGoal=null;pending=null;activity.stop();note('先歇到这里，继续走走吧。');}};
 ui.cam.addEventListener('click',toggle);document.querySelector('#help')!.addEventListener('click',help);document.querySelector('#settings')!.addEventListener('click',settings);document.querySelector('#close-panel')!.addEventListener('click',close);document.querySelector('#dismiss-welcome')!.addEventListener('click',dismiss);ui.act.addEventListener('click',act);document.addEventListener('keydown',key);
 canvas.addEventListener('pointerdown',down);canvas.addEventListener('pointermove',move);canvas.addEventListener('pointerup',up);canvas.addEventListener('pointercancel',cancel);canvas.addEventListener('wheel',wheel,{passive:false});canvas.addEventListener('contextmenu',context);canvas.addEventListener('webglcontextlost',lost);window.addEventListener('resize',resize);document.addEventListener('visibilitychange',visibility);
 const requestedFloor=new URLSearchParams(location.search).get('labFloor');const requestedIndex=labFloors.findIndex(f=>f.id===requestedFloor);if(requestedIndex>=0){wide=false;blend=0;current=place(labPoint(0,-2.9),labLevel(requestedIndex));pos=current.point;yaw=Math.PI/4+Math.PI;pitch=.23;}world.lab.update(current.level,pos);
 bunny.root.rotation.y=requestedIndex>=0?Math.PI/4:wide?-.36:Math.PI;facing=bunny.root.rotation.y;document.body.classList.remove('first');ui.cam.querySelector('span')!.textContent='第一人称';ui.cam.setAttribute('aria-label','切换到第一人称');actionStatus.hidden=true;applyPreferences();updateCamera(0);world.animate(0);renderer.render(scene,camera);raf=requestAnimationFrame(frame);

 const tour=document.querySelector<HTMLElement>('#tour')!,dock=document.querySelector<HTMLElement>('#dock')!,progress=document.querySelector<HTMLElement>('#route-progress')!;
 let lastActions='',journey=false,waitUntil=0,pendingVisit:Stop|null=null,crossing='',fitTick=0;
 function cancelWalk(){journey=false;waitUntil=0;pendingVisit=null;crossing='';progress.hidden=true;}
 function nearestStop(){return stops.filter(s=>s.level===current.level).sort((a,b)=>Math.hypot(a.p[0]-pos[0],a.p[1]-pos[1])-Math.hypot(b.p[0]-pos[0],b.p[1]-pos[1]))[0]||stopAt;}
 function aimHere(s:Stop){
  stopAt=s;wide=true;blend=1;yaw=s.yaw;pitch=s.pitch;distance=5.15;cameraReady=false;
  facing=bunny.root.rotation.y=s.id==='bridge'?0:s.id==='arbor'?3.2:s.id==='balcony'?1.14:s.yaw-.34;
  renderer.shadowMap.needsUpdate=true;lastInput=performance.now();lastActions='';marker.visible=false;selected=null;ui.hint.hidden=true;
 }
 function walkTo(s:Stop,continuing=false){
  if(ui.panel.open)ui.panel.close();if(!continuing)cancelWalk();
  if(mode==='first')toggle();clearPointers();pendingVisit=s;
  if(current.level>=3){transferLab(labFloors[0].id);return}
  if(activity.active){activity.stop();queuedGoal=null;pending=null;return}
  path=null;pending=null;queuedGoal=null;wide=false;waitUntil=0;
  const out=current.stair!==null?'':current.level===1&&pos[0]<-.05&&pos[1]>4.17?'balcony-door':current.level===0&&pos[0]<-14&&pos[1]<6.4?'garden-door':current.level===0&&pos[0]>14&&pos[1]<-8?'kitchen-door':'';
  const need=world.doors.snapshot().find(d=>d.blocked&&((d.id===out&&out!==s.door)||(d.id===s.door&&out!==s.door)));
  if(need){
   const target:Point=need.id===out?pos:need.id==='garden-door'?[0,0]:need.id==='balcony-door'?[4,0]:[9,0];
   if(go(place(world.doors.approach(need.id,target),need.level))){crossing=need.id;return}
  }
  if(!go(place(s.id==='salon'?entrySpot():s.p,s.level))){cancelWalk();return}
  pitch=.36;distance=5.2;
 }
 function updateTour(dt:number,time:number){
  fitTick-=dt;if(fitTick<=0){
   fitTick=.22;world.fits.choose(world.salon.modern);
   if(world.salon.modern)world.fits.tick(pos,current.level);
   const info=world.fits.stats();document.body.dataset.furnished=String(info.loaded.length);document.body.dataset.failed=info.failed.join(',');
  }
  if(pendingVisit&&!path&&!activity.active&&current.level<3){
   if(crossing){
    const d=world.doors.snapshot().find(d=>d.id===crossing)!;
    if(!d.open)world.doors.toggle(d.id,pos);
    if(!d.blocked){crossing='';walkTo(pendingVisit,true);}
   }else{
    const s=pendingVisit;
    if(current.level!==s.level||current.stair!==null||Math.hypot(pos[0]-s.p[0],pos[1]-s.p[1])>1.12){walkTo(s,true);return}
    pendingVisit=null;aimHere(s);
    if(journey){waitUntil=time+4100;if(stops.indexOf(s)===stops.length-1){journey=false;note('逛完小窝了，去喜欢的地方坐坐吧。')}}
   }
  }
  if(journey&&waitUntil&&time>waitUntil&&!path)walkTo(stops[(stops.indexOf(stopAt)+1)%stops.length],true);
  if(pendingVisit&&path&&path[segment]){
   const at=path[segment].point,dir=Math.atan2(pos[0]-at[0],pos[1]-at[1]);
   if(!preferences.value.reducedMotion)yaw+=Math.atan2(Math.sin(dir-yaw),Math.cos(dir-yaw))*(1-Math.exp(-dt*3.6));
   pitch=current.stair!==null?.24:.34;distance=4.55;
  }
  const active=pendingVisit||stopAt;progress.hidden=!(pendingVisit||journey);
  if(!progress.hidden){const t=(pendingVisit?'正在前往  ':'停留在  ')+active.name+(journey?'  ·  '+(stops.indexOf(active)+1)+' / '+stops.length:'');if(progress.children[0].textContent!==t)progress.children[0].textContent=t}
 }
 function syncButtons(){
  const s=wide||journey||pendingVisit?stopAt:nearestStop(),a=activity.snapshot();
  const key=[s.id,a.id,!!pendingVisit,journey,world.lampOn,world.dusk,current.level>=3].join('/');
  if(key===lastActions)return;lastActions=key;
  const opts=activity.active?['end']:pendingVisit?['stop']:current.level>=3?['lift','lab']:s.actions;
  dock.innerHTML=opts.map(id=>'<button data-go="'+id+'">'+(id==='lamp'&&world.lampOn?'关灯':id==='evening'&&world.dusk?'回到白天':id==='end'?'结束动作':id==='stop'?'停下':id==='lift'?'电梯':id.startsWith('atlas:')?stopById(id.slice(6)).name:labels[id])+'</button>').join('');
  const next=tour.querySelector<HTMLButtonElement>('#next-room')!;
  next.textContent=journey?'结束导览':'下一站';next.title=journey?'结束导览':stops[(stops.indexOf(s)+1)%stops.length].name;
 }
 function showGuide(){
  const here=nearestStop();cancelWalk();path=null;pending=null;queuedGoal=null;
  openPanel('想去哪里？','');ui.panel.classList.add('atlas');ui.panel.scrollTop=0;
  ui.body.innerHTML='<div class="atlas-lead"><span>沿木阶和花径逛一圈</span><button data-route="all">自动逛全屋 →</button></div>'+
   ['一层 · 日常','二层 · 创作与休息','屋顶 · 花园露台','室外 · 湖畔花园'].map((title,i)=>'<section><h2>'+title+'</h2><div class="rooms">'+stops.filter((_,n)=>n<6?i===0:n<10?i===1:n<12?i===2:i===3).map(s=>'<button class="card-room" data-route="'+s.id+'"><span style="background-image:url('+ ('./library/stop-'+s.id+'.webp') +')"></span><b>'+s.name+'</b><small>'+(s.id===here.id?'当前区域':s.story)+'</small></button>').join('')+'</div></section>').join('')+'<button class="to-lab" data-route="lab">沿花园步道走到 AI 实验室 ↗</button>';
  ui.body.querySelectorAll<HTMLButtonElement>('[data-route]').forEach(b=>b.onclick=()=>{
   const id=b.dataset.route!;ui.panel.close();
   if(id==='all'){journey=true;walkTo(stops[0],true)}
   else if(id==='lab'){if(current.level>=3)showLab(labFloors[labIndex(current.level)]?.id);else routeToLab()}
   else walkTo(stopById(id));
  });
 }
 function stopGuide(){cancelWalk();path=null;pending=null;queuedGoal=null;marker.visible=false;}
 progress.querySelector('button')!.onclick=stopGuide;
 function sunset(){const isNight=world.toggleDusk();renderer.shadowMap.needsUpdate=true;document.querySelector('#sun-time')!.textContent=isNight?'☀ 白天':'☾ 黄昏';note(isNight?'灯亮了，湖面染上了晚霞。':'湖边又是晴朗的一天。');}
 const sunToggle=document.querySelector<HTMLButtonElement>('#sun-time')!;sunToggle.onclick=sunset;
 tour.onclick=e=>{
  const b=(e.target as Element).closest('button');if(!b||ui.panel.open)return;
  if(b.id==='all-rooms'){showGuide();return}
  if(b.id==='next-room'){if(journey){stopGuide();return}const here=pendingVisit??(wide?stopAt:nearestStop());walkTo(stops[(stops.indexOf(here)+1)%stops.length]);return}
  const id=b.dataset.go!;
  if(id==='stop'){stopGuide();return}
  if(id==='evening'){sunset();return}
  if(id==='end'){stopGuide();activity.stop();return}
  if(id==='lift'){lift();return}
  if(id==='lab'){stopGuide();routeToLab();return}
  if(id.startsWith('atlas:')){walkTo(stopById(id.slice(6)));return}
  const h=world.hotspots.find(h=>h.id===id);if(!h)return;
  cancelWalk();if(mode==='first')toggle();
  if(id==='feed'&&Math.hypot(pos[0]+18.35,pos[1]-18.48)<1.15){activate(h);return}
  wide=false;lastInput=performance.now();pitch=id==='bed'?.61:.34;distance=id==='bed'?4.2:4.45;
  yaw=({sofa:.32,album:.74,tv:1.43,lamp:.5,bed:.33,mat:3.46,bench:2.85,dining:-2.48,swing:.47,'roof-seat':2.62,'patio-seat':3.45} as Record<string,number>)[id]??stopAt.yaw;
  interact(h);
 };
 world.fits.start(()=>{renderer.shadowMap.needsUpdate=true;lastInput=performance.now()});

 const meter=new URLSearchParams(location.search).get('perf')==='1'?createMeter(canvas,preferences.value.quality,id=>walkTo(stopById(id)),stopGuide):null;
 const startTime=performance.now();let measured=false;
 void world.salon.load(()=>{renderer.shadowMap.needsUpdate=true;lastInput=performance.now();document.body.dataset.loaded=world.salon.modern?'new':'old';if(!measured){document.body.dataset.ms=String(Math.round(performance.now()-startTime));measured=true}});
 function dispose(){if(disposed)return;meter?.dispose();tour.onclick=null;clearTimeout(liftTimer);labRoute.removeEventListener('click',routeToLab);labRoute.remove();fade.remove();ui.panel.removeEventListener('close',closedLab);labBrowser.dispose();disposed=true;cancelAnimationFrame(raf);clearTimeout(toastTimer);clearPointers();activity.reset();actionStatus.hidden=true;ui.toast.hidden=true;canvas.removeEventListener('pointerdown',down);canvas.removeEventListener('pointermove',move);canvas.removeEventListener('pointerup',up);canvas.removeEventListener('pointercancel',cancel);canvas.removeEventListener('wheel',wheel);canvas.removeEventListener('contextmenu',context);canvas.removeEventListener('webglcontextlost',lost);window.removeEventListener('resize',resize);document.removeEventListener('visibilitychange',visibility);ui.cam.removeEventListener('click',toggle);document.querySelector('#wave')!.removeEventListener('click',greet);document.querySelector('#settings')!.removeEventListener('click',settings);document.removeEventListener('keydown',key);document.querySelector('#help')!.removeEventListener('click',help);document.querySelector('#close-panel')!.removeEventListener('click',close);document.querySelector('#dismiss-welcome')!.removeEventListener('click',dismiss);ui.act.removeEventListener('click',act);ui.hint.hidden=true;library.dispose();if(ui.panel.open)ui.panel.close();world.dispose();bunny.dispose();marker.geometry.dispose();(marker.material as T.Material).dispose();renderer.dispose();renderer.forceContextLoss();}
 return {dispose,snapshot:()=>({salon:{ready:world.salon.ready,modern:world.salon.modern,seat:world.salon.seatY,triangles:renderer.info.render.triangles},lab:world.lab.snapshot(),labContent:labBrowser.snapshot(),presentation:{avatarScreen,duvet:world.bed(),swing:world.swing(),garden:world.garden()},lastClick,position:[...pos],level:current.level,stair:current.stair,height:height(current),visualPosition:bunny.root.position.toArray(),mode,yaw,pitch,moving:!!path,path:path?.map(p=>({...p,point:[...p.point],height:height(p)}))??[],rest:activity.snapshot().kind==='sit'&&activity.active,restBlend:activity.snapshot().kind==='sit'?activity.snapshot().blend:0,action:activity.snapshot(),inputPointers:pointers.size,rendering:{targetFps,...preferences.value,...preferences.profile,width:canvas.width,height:canvas.height,frames,shadowUpdates,lastFrameMs},modalOpen:ui.panel.open,content:library.snapshot(),nearestInteraction:selected?.id??null,lampOn:world.lampOn,elapsed,resources:{geometries:renderer.info.memory.geometries,textures:renderer.info.memory.textures,calls:renderer.info.render.calls},lighting:world.lighting.snapshot(),doors:world.doors.snapshot(),windows:world.windows.map(b=>({...b})),world:world.stats,colliders:world.blocks.map(b=>({...b})),occluders:world.occluders.map(b=>({min:b.min.toArray(),max:b.max.toArray()})),navCells:nav.cellCount,joints:bunny.joints(),camera:camera.position.toArray(),targets:world.hotspots.map(h=>({id:h.id,at:h.at.toArray(),approach:h.approach,level:h.level,activity:h.activity})),viewport:{width:innerWidth,height:innerHeight},projection:(p:[number,number,number])=>new T.Vector3(...p).project(camera).toArray()})};
}
