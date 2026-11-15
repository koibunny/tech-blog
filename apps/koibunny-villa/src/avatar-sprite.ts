import * as T from 'three';
import type {ActivityPose} from './activity';
type Frame={x:number;y:number;w:number;h:number};
type Sheet={image:HTMLImageElement;frames:Frame[]};
let assets:Promise<[Sheet,Sheet]>|null=null;
async function loadSheet(url:string):Promise<Sheet>{const image=new Image();image.src=url;await image.decode();const canvas=document.createElement('canvas');canvas.width=image.width;canvas.height=image.height;const g=canvas.getContext('2d')!;g.drawImage(image,0,0);const data=g.getImageData(0,0,image.width,image.height).data,frames:Frame[]=[];
 for(let index=0;index<16;index++){const col=index%4,row=Math.floor(index/4),x0=Math.round(col*image.width/4),y0=Math.round(row*image.height/4),x1=Math.round((col+1)*image.width/4),y1=Math.round((row+1)*image.height/4);let left=x1,top=y1,right=x0,bottom=y0;for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++)if(data[(y*image.width+x)*4+3]>224){left=Math.min(left,x);right=Math.max(right,x);top=Math.min(top,y);bottom=Math.max(bottom,y);}if(right<=left||bottom<=top)throw Error('角色素材缺少第'+(index+1)+'帧');frames.push({x:left,y:top,w:right-left+1,h:bottom-top+1});}
 return {image,frames};}
export function preloadBunnyAssets(){return assets??=Promise.all([loadSheet('./art/koibunny-sprite-atlas.png'),loadSheet('./art/koibunny-action-atlas.png')]).catch(error=>{assets=null;throw error;});}
export function createBunny(){
 const root=new T.Group();root.name='koibunny-multidirection-pixel-IP';const card=new T.Mesh(new T.PlaneGeometry(1,1,72,88));card.name='IP-pixel-character';card.visible=false;root.add(card);
 const shadowCanvas=document.createElement('canvas');shadowCanvas.width=shadowCanvas.height=64;const shadowContext=shadowCanvas.getContext('2d')!,gradient=shadowContext.createRadialGradient(32,32,2,32,32,31);gradient.addColorStop(0,'rgba(53,49,35,.25)');gradient.addColorStop(1,'rgba(53,49,35,0)');shadowContext.fillStyle=gradient;shadowContext.fillRect(0,0,64,64);const shadowTexture=new T.CanvasTexture(shadowCanvas),shadowMaterial=new T.MeshBasicMaterial({map:shadowTexture,transparent:true,depthWrite:false,toneMapped:false}),shadow=new T.Mesh(new T.PlaneGeometry(.76,.47),shadowMaterial);shadow.rotation.x=-Math.PI/2;shadow.position.y=.012;root.add(shadow);
 const uniforms={uPhase:{value:0},uMotion:{value:0},uTurn:{value:0},uProfile:{value:0},uPose:{value:0}};
 const material=new T.MeshBasicMaterial({transparent:false,alphaTest:.005,side:T.DoubleSide,depthWrite:true,toneMapped:false,fog:true});card.material=material;
 material.onBeforeCompile=shader=>{Object.assign(shader.uniforms,uniforms);shader.vertexShader='uniform float uPhase;uniform float uMotion;uniform float uTurn;uniform float uProfile;uniform float uPose;\n'+shader.vertexShader;shader.vertexShader=shader.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
  float side=uv.x<.5?-1.:1.;
  float edge=abs(uv.x-.5);
  float spread=smoothstep(.22,.34,edge);
  if(uProfile>.5)spread=smoothstep(.55,.76,uv.x);
  if(uProfile<-.5)spread=1.-smoothstep(.24,.45,uv.x);
  float ear=spread*smoothstep(.37,.52,uv.y)*(1.-smoothstep(.87,.98,uv.y));
  float tip=1.-smoothstep(.48,.94,uv.y);
  float sway=(sin(uPhase+side*.82)*.042+sin(uPhase*1.7+side)*.013)*uMotion;
  transformed.x+=ear*(sway*tip-uTurn*tip);
  transformed.y+=ear*cos(uPhase+side*.82)*.021*uMotion*tip;
  transformed.z+=ear*sin(uPhase*.7+side)*.020*uMotion*tip;
  float feet=(1.-smoothstep(.12,.23,uv.y))*smoothstep(.025,.10,edge)*(1.-uPose);
  transformed.y+=feet*max(0.,sin(uPhase+side*3.14159))*.027*uMotion;
 `);shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
 #ifdef USE_MAP
 if(texture2D(map,vMapUv).a<.88)discard;
 #endif
 `);};material.customProgramCacheKey=()=> 'koibunny-pixel-ear-rig-v1';
 const textures:T.Texture[]=[];let sheets:[Sheet,Sheet]|null=null,disposed=false,frame=-1,sheet=-1,kind:ActivityPose['kind']=null,blend=0,phase=0,motion=0,turn=0,lastYaw=0,lastDt=.016,opacity=1,direction=0,lastDirection=-1,poseName='idle';
 void preloadBunnyAssets().then(loaded=>{if(disposed)return;sheets=loaded;for(const s of sheets){const tex=new T.Texture(s.image);tex.colorSpace=T.SRGBColorSpace;tex.magFilter=T.NearestFilter;tex.minFilter=T.NearestFilter;tex.generateMipmaps=false;tex.needsUpdate=true;textures.push(tex);}card.visible=true;}).catch(()=>{});
 // Only the hands and held props need volume in first-person view.
 const fp=new T.Group(),orange=new T.MeshLambertMaterial({color:'#ed9c52'}),white=new T.MeshLambertMaterial({color:'#fff2df'}),blue=new T.MeshLambertMaterial({color:'#3f95b8'});
 const sphere=new T.SphereGeometry(.5,16,12);
 function oval(parent:T.Object3D,w:number,h:number,d:number,x:number,y:number,z:number,m:T.Material){const o=new T.Mesh(sphere,m);o.scale.set(w,h,d);o.position.set(x,y,z);parent.add(o);return o;}
 for(const side of [-1,1]){oval(fp,.15,.16,.25,side*.29,-.28,-.52,orange);oval(fp,.14,.10,.10,side*.29,-.25,-.64,white);}fp.visible=false;
 const fpFood=new T.Group();oval(fpFood,.30,.11,.25,0,0,0,white);oval(fpFood,.23,.035,.19,0,.065,0,orange);fpFood.position.set(-.14,-.28,-.52);fp.add(fpFood);const fpSpoon=new T.Group();oval(fpSpoon,.035,.035,.23,0,0,0,blue);oval(fpSpoon,.09,.025,.09,0,0,-.13,white);fpSpoon.position.set(.23,-.22,-.67);fp.add(fpSpoon);const fpCloth=new T.Group();oval(fpCloth,.5,.025,.30,0,0,0,blue);fpCloth.position.set(0,-.3,-.65);fp.add(fpCloth);fpFood.visible=fpSpoon.visible=fpCloth.visible=false;
 function setOpacity(value:number){if(Math.abs(value-opacity)<.002)return;opacity=value;material.opacity=value;const hash=value<.999;if(material.alphaHash!==hash){material.alphaHash=hash;material.needsUpdate=true;}}
 function selectFrame(){const ordered=[0,1,6,3,4,5,2,7];let next=ordered[direction],which=0,flip=false,h=1.55,w=1.2,y=.775;
  poseName='idle';if(blend>.15){if(kind==='sleep'){next=direction<4?12:13;poseName='sleep';w=1.7;h=.72;y=.14;}else if(kind==='eat'||kind==='stretch'){which=1;next=(kind==='stretch'?8:0)+direction;poseName=kind;if(kind==='eat'&&direction===6){next=2;flip=true;}h=kind==='eat'?1.18:1.58;y=h/2+.04;}else if(kind==='sit'){next=8+Math.round(direction/2)%4;poseName='sit';h=1.18;y=h/2+.10;}}
  if(sheets){const s=sheets[which],f=s.frames[next];if(poseName!=='sleep')w=h*f.w/f.h;const tex=textures[which];tex.repeat.set((flip?-1:1)*f.w/s.image.width,f.h/s.image.height);tex.offset.set((f.x+(flip?f.w:0))/s.image.width,1-(f.y+f.h)/s.image.height);tex.updateMatrix();if(material.map!==tex){material.map=tex;material.needsUpdate=true;}frame=next;sheet=which;}
  card.scale.set(w,h,1);card.position.y=y+(poseName==='idle'?Math.abs(Math.sin(phase))*.012*motion:0);shadow.visible=poseName==='idle';uniforms.uProfile.value=direction===2?1:direction===6?-1:0;uniforms.uPose.value=poseName==='idle'?0:1;
 }
 function animate(dt:number,moving:boolean,pose:ActivityPose,reducedMotion:boolean){lastDt=Math.max(.001,dt);phase+=dt*8.5;motion=T.MathUtils.damp(motion,moving?(reducedMotion?.35:1):0,10,dt);const delta=Math.atan2(Math.sin(root.rotation.y-lastYaw),Math.cos(root.rotation.y-lastYaw));lastYaw=root.rotation.y;turn=T.MathUtils.damp(turn,T.MathUtils.clamp(delta/lastDt*.014,-.065,.065),12,dt);kind=pose.kind;blend=pose.blend;uniforms.uPhase.value=phase;uniforms.uMotion.value=motion;uniforms.uTurn.value=turn;fp.position.y=moving&&!reducedMotion?Math.sin(phase)*.018:0;fpFood.visible=fpSpoon.visible=kind==='eat'&&blend>.2;fpCloth.visible=kind==='fold'&&blend>.2;fpSpoon.rotation.x=Math.sin(pose.time*3.2)*.35*blend;selectFrame();}
 function faceCamera(camera:T.Camera){const p=camera.getWorldPosition(new T.Vector3()),at=root.getWorldPosition(new T.Vector3()),yaw=Math.atan2(p.x-at.x,p.z-at.z),relative=Math.atan2(Math.sin(yaw-root.rotation.y),Math.cos(yaw-root.rotation.y));const next=(Math.round(relative/(Math.PI/4))+8)%8;if(lastDirection<0||Math.abs(Math.atan2(Math.sin(relative-direction*Math.PI/4),Math.cos(relative-direction*Math.PI/4)))>Math.PI/8+.045){direction=next;lastDirection=direction;}card.rotation.y=yaw-root.rotation.y;selectFrame();}
 function dispose(){disposed=true;card.geometry.dispose();material.dispose();textures.forEach(t=>t.dispose());sphere.dispose();orange.dispose();white.dispose();blue.dispose();shadow.geometry.dispose();shadowMaterial.dispose();shadowTexture.dispose();}
 return {root,fp,animate,faceCamera,setOpacity,dispose,joints:()=>({armL:0,armR:0,legL:0,legR:0,bodyX:0,bodyZ:0,opacity,food:kind==='eat'&&blend>.2,cloth:kind==='fold'&&blend>.2,clothFold:0,sleepEyes:kind==='sleep'&&blend>.7,sprite:{ready:!!sheets,frame,sheet,direction,pose:poseName,earMotion:motion,earPhase:phase,turnLag:turn,representation:'multi-angle-pixel'}})};
}
