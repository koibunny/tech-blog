import * as T from 'three';

export function repairSkin(mesh:T.SkinnedMesh){
 const g=mesh.geometry,p=g.getAttribute('position'),j=g.getAttribute('skinIndex'),w=g.getAttribute('skinWeight'),names=mesh.skeleton.bones.map(b=>b.name),id=(name:string)=>names.indexOf(name);
 const regions:number[]=[],masks:number[]=[],changes={face:0,rump:0,badge:0,weldedNormals:0,winding:0};
 const write=(i:number,a:number,b:number=a,t=0)=>{j.setXYZW(i,a,b,0,0);w.setXYZW(i,1-t,t,0,0);};
 for(let i=0;i<p.count;i++){
  const x=p.getX(i),y=p.getY(i),z=p.getZ(i),ax=Math.abs(x);let ear=0,tail=0,badge=0,arm=0;
  for(let k=0;k<4;k++){const n=names[j.getComponent(i,k)],weight=w.getComponent(i,k);if(n.startsWith('Ear'))ear+=weight;if(n.startsWith('Tail'))tail+=weight;if(n==='Badge')badge+=weight;if(n.includes('Arm')||n.startsWith('Hand'))arm+=weight;}
  const isFace=y>.87&&((ax<.34&&y>.94)||(ax<.46&&z>.16)||y>1.38),isTail=z<-.265&&x>.075&&x<.36&&y>.16&&y<.55;
  if(isFace){write(i,id('Head'));changes.face++;}
  else if(isTail)write(i,id('TailTip'));
  else if(tail>.2){const t=T.MathUtils.smoothstep(y,.35,.60);write(i,id('Hips'),id('Spine'),t);changes.rump++;}
  else if(badge>.15){const t=T.MathUtils.smoothstep(y,.43,.69);write(i,id('Spine'),id('Chest'),t);changes.badge++;}
  const region=isFace?1:ear>.35&&y>.63?2:isTail?3:arm>.3&&ax>.26&&y<.65?4:0;regions.push(region);masks.push(region===1?1:0,region===2?1:0,region===3?1:0,region===4?1:0);
 }
 j.needsUpdate=w.needsUpdate=true;
 g.setAttribute('paintPosition',new T.Float32BufferAttribute(Array.from(p.array),3));g.setAttribute('paintRegion',new T.Float32BufferAttribute(regions,1));g.setAttribute('paintMasks',new T.Float32BufferAttribute(masks,4));
 // UV islands duplicate positions. Sharing their normals removes visible triangle seams.
 const n=g.getAttribute('normal'),sum=new Map<string,T.Vector3>(),keys:string[]=[];
 for(let i=0;i<p.count;i++){const key=[p.getX(i),p.getY(i),p.getZ(i)].map(v=>Math.round(v*100000)).join(',');keys.push(key);const v=new T.Vector3(n.getX(i),n.getY(i),n.getZ(i));if(sum.has(key)){sum.get(key)!.add(v);changes.weldedNormals++;}else sum.set(key,v);}
 for(let i=0;i<p.count;i++){const v=sum.get(keys[i])!;if(v.lengthSq()>.001){v.normalize();n.setXYZ(i,v.x,v.y,v.z);}}n.needsUpdate=true;
 const index=g.index;if(index){const a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3(),normal=new T.Vector3();for(let i=0;i<index.count;i+=3){const ia=index.getX(i),ib=index.getX(i+1),ic=index.getX(i+2);a.fromBufferAttribute(p,ia);b.fromBufferAttribute(p,ib).sub(a);c.fromBufferAttribute(p,ic).sub(a);normal.set(n.getX(ia)+n.getX(ib)+n.getX(ic),n.getY(ia)+n.getY(ib)+n.getY(ic),n.getZ(ia)+n.getZ(ib)+n.getZ(ic));if(b.cross(c).dot(normal)<0){index.setX(i+1,ic);index.setX(i+2,ib);changes.winding++;}}index.needsUpdate=true;}
 return changes;
}

export function correctedSkinMaterial(reference:T.Texture,sleep:{value:number}){
 const m=new T.MeshLambertMaterial({color:'#ffffff',map:reference,side:T.DoubleSide});m.name='IP-corrected-continuous-surface';
 m.onBeforeCompile=s=>{
  Object.assign(s.uniforms,{uSleep:sleep,uFur:{value:new T.Color('#ed8e39')},uCream:{value:new T.Color('#fff2dd')},uPink:{value:new T.Color('#f3a2ad')},uBlue:{value:new T.Color('#176c9e')}});
  s.vertexShader='attribute vec3 paintPosition;attribute vec4 paintMasks;varying vec3 vPaintPosition;varying vec4 vPaintMasks;\n'+s.vertexShader;
  s.vertexShader=s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvPaintPosition=paintPosition;vPaintMasks=paintMasks;');
  s.fragmentShader='varying vec3 vPaintPosition;varying vec4 vPaintMasks;uniform float uSleep;uniform vec3 uFur;uniform vec3 uCream;uniform vec3 uPink;uniform vec3 uBlue;\n'+s.fragmentShader;
  s.fragmentShader=s.fragmentShader.replace('void main() {',`float segmentDistance(vec2 p,vec2 a,vec2 b){vec2 d=b-a;return length(p-a-d*clamp(dot(p-a,d)/dot(d,d),0.,1.));}
   vec3 originalPixel(vec2 pixel){return texture2D(map,vec2(pixel.x/1916.,1.-pixel.y/821.)).rgb;}
   void main() {`);
  s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',`
   vec3 p=vPaintPosition;float ax=abs(p.x);
   float grain=fract(sin(dot(floor(p*190.),vec3(12.9898,78.233,33.719)))*43758.5453);
   vec3 colour=uFur*(.965+.055*grain);
   // All markings are anchored to bind-space vertices, independent of the camera and old UV islands.
   float belly=(1.-smoothstep(.91,1.03,length(vec2(p.x/.247,(p.y-.53)/.36))))*smoothstep(.14,.25,p.z);
   colour=mix(colour,uCream*(.98+.025*grain),belly);
   float muzzle=(1.-smoothstep(.86,1.05,length(vec2(p.x/.305,(p.y-.96)/.17))))*smoothstep(.12,.24,p.z);
   colour=mix(colour,uCream,muzzle);
   float paws=(1.-smoothstep(.125,.155,p.y))*smoothstep(.045,.09,ax);
   float hands=(1.-smoothstep(.80,1.05,length(vec3((ax-.405)/.095,(p.y-.352)/.105,(p.z-.085)/.12))))*smoothstep(.25,.85,vPaintMasks.w);
   colour=mix(colour,uCream*(.98+.025*grain),max(paws,hands));
   colour=mix(colour,uCream*(.975+.025*grain),smoothstep(.10,.70,vPaintMasks.z));
   if(vPaintMasks.y>.01){
    float h=pow(max(0.,sin(3.14159*clamp((p.y-.65)/.76,0.,1.))),.30);
    float center=.33+(1.37-p.y)*.40,cross=abs(ax-center)/max(.02,.115*h);
    float lining=(1.-smoothstep(.77,1.,cross))*smoothstep(-.015,.07,p.z)*smoothstep(.25,.85,vPaintMasks.y);
    colour=mix(colour,uCream,lining);colour=mix(colour,uPink*(.96+.035*grain),lining*(1.-smoothstep(.52,.79,cross)));
   }
   float face=(1.-smoothstep(.87,1.04,length(vec2(p.x/.365,(p.y-1.14)/.295))))*smoothstep(.11,.21,p.z)*smoothstep(.88,.94,p.y)*(1.-smoothstep(1.30,1.38,p.y));
   vec2 pixel=vec2(899.+p.x*270.,326.-(p.y-1.126)*295.);
   colour=mix(colour,originalPixel(pixel),face);
   float ribbon=min(segmentDistance(vec2(ax,p.y),vec2(.18,.83),vec2(.10,.70)),segmentDistance(vec2(ax,p.y),vec2(.10,.70),vec2(0.,.63)));
   float blue=(1.-smoothstep(.014,.021,ribbon))*smoothstep(.09,.17,p.z)*smoothstep(.60,.63,p.y)*(1.-smoothstep(.83,.86,p.y));colour=mix(colour,uBlue,blue);
   vec2 badgeUV=vec2(p.x/.215+.5,(p.y-.515)/.255+.5);
   if(p.z>.33&&badgeUV.x>0.&&badgeUV.x<1.&&badgeUV.y>0.&&badgeUV.y<1.)colour=originalPixel(vec2(865.+badgeUV.x*67.,547.-badgeUV.y*80.));
   if(uSleep>.5){vec2 eye=vec2((ax-.187)/.112,(p.y-1.126)/.123);float region=(1.-smoothstep(.82,1.,length(eye)))*smoothstep(.12,.21,p.z);colour=mix(colour,uFur,region);float ex=(ax-.187)/.105;float line=(1.-smoothstep(.004,.009,abs(p.y-(1.118+.026*ex*ex))))*(1.-smoothstep(.087,.102,abs(ax-.187)))*region;colour=mix(colour,vec3(.075,.034,.014),line);}
   diffuseColor.rgb*=colour;
  `);
 };m.customProgramCacheKey=()=> 'IP-source-reference-continuous-surface-v1';return m;
}
