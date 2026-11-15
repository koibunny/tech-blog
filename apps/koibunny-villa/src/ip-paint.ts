import * as T from 'three';
type Rect=[number,number,number,number];
let atlas:HTMLImageElement|null=null,frames:Rect[]=[],pending:Promise<void>|null=null;
export function preloadBunnyAssets(){return pending??=(async()=>{const im=new Image();im.src='./art/koibunny-sprite-atlas.png';await im.decode();const c=document.createElement('canvas');c.width=im.width;c.height=im.height;const g=c.getContext('2d')!;g.drawImage(im,0,0);const d=g.getImageData(0,0,c.width,c.height).data,r:Rect[]=[];for(let k=0;k<16;k++){const x0=Math.round(k%4*c.width/4),x1=Math.round((k%4+1)*c.width/4),y0=Math.round(Math.floor(k/4)*c.height/4),y1=Math.round((Math.floor(k/4)+1)*c.height/4);let l=x1,t=y1,b=y0,right=x0;for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++)if(d[(y*c.width+x)*4+3]>224){l=Math.min(l,x);right=Math.max(right,x);t=Math.min(t,y);b=Math.max(b,y);}r.push([l/c.width,1-(b+1)/c.height,(right-l+1)/c.width,(b-t+1)/c.height]);}atlas=im;frames=r;})().catch(e=>{pending=null;throw e;});}
export function createIPPaint(){
 if(!atlas)throw Error('IP贴图未载入');const texture=new T.Texture(atlas);texture.colorSpace=T.SRGBColorSpace;texture.magFilter=T.NearestFilter;texture.minFilter=T.LinearMipmapLinearFilter;texture.needsUpdate=true;const sleep={value:0},cache=new Map<number,T.MeshBasicMaterial>();
 function material(part:number){if(cache.has(part))return cache.get(part)!;const m=new T.MeshBasicMaterial({map:texture,toneMapped:false});m.name='painted-IP-part-'+part;m.onBeforeCompile=s=>{Object.assign(s.uniforms,{uIPRect:{value:new T.Vector4(...frames[0])},uIPPart:{value:part},uIPSleep:sleep});s.vertexShader='attribute vec3 referencePosition;attribute vec3 referenceNormal;varying vec3 vReferencePosition;varying vec3 vReferenceNormal;varying vec3 vPaintNormal;varying vec2 vPartUV;\n'+s.vertexShader;s.vertexShader=s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvPartUV=uv;vReferencePosition=referencePosition;vReferenceNormal=referenceNormal;vPaintNormal=normalize(normalMatrix*normal);');s.fragmentShader='varying vec3 vReferencePosition;varying vec3 vReferenceNormal;varying vec3 vPaintNormal;varying vec2 vPartUV;uniform vec4 uIPRect;uniform float uIPPart;uniform float uIPSleep;\n'+s.fragmentShader;s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',`
 vec3 p=vReferencePosition;vec3 n=normalize(vReferenceNormal);
 vec2 grain=fract(p.xy*24.+p.zz*13.);
 // Clean fur swatches exclude the badge, straps and outlines.
 vec3 fur=texture2D(map,(vec2(132.,1254.-432.)+grain*vec2(13.,13.))/1254.).rgb;
 vec3 whiteFur=texture2D(map,(vec2(149.,1254.-250.)+grain*vec2(12.,8.))/1254.).rgb;
 fur=mix(texture2D(map,vec2(138.,1254.-426.)/1254.).rgb,fur,.22);
 whiteFur=mix(texture2D(map,vec2(154.,1254.-246.)/1254.).rgb,whiteFur,.18);
 vec3 colour=uIPPart>.5&&uIPPart<1.5?whiteFur:fur;
 if(uIPPart>1.5&&uIPPart<3.5){
  vec2 uv=clamp(vec2(.5+p.x/1.24,p.y/1.55),.002,.998);vec4 ink=texture2D(map,uIPRect.xy+uv*uIPRect.zw);
  float mask=smoothstep(.18,.70,n.z)*smoothstep(.80,.87,p.y);
  if(uIPPart<2.5)mask*=1.-smoothstep(1.32,1.38,p.y);
  if(uIPPart>2.5&&uIPPart<3.5)mask=smoothstep(-.1,.5,n.z);
  if(uIPPart>3.5)mask=smoothstep(.05,.55,n.z);
  colour=mix(colour,ink.rgb,mask*smoothstep(.65,.93,ink.a));
  if(uIPPart<2.5&&uIPSleep>.5){vec2 eye=vec2((abs(p.x)-.168)/.125,(p.y-1.105)/.145);float em=(1.-smoothstep(.85,1.,length(eye)))*mask;colour=mix(colour,fur,em);float ex=(abs(p.x)-.168)/.10;float ly=1.08+.035*ex*ex;float lid=(1.-smoothstep(.005,.012,abs(p.y-ly)))*(1.-smoothstep(.088,.105,abs(abs(p.x)-.168)))*mask;colour=mix(colour,vec3(.18,.075,.035),lid);}
 }
 if(uIPPart>4.5){float pink=1.-smoothstep(.28,.48,abs(vPartUV.x-.5));colour=mix(whiteFur,vec3(.96,.56,.57)*(whiteFur*.13+.87),pink);}
 float volume=.70+.30*max(0.,dot(normalize(vPaintNormal),normalize(vec3(-.2,.55,1.))));diffuseColor=vec4(colour*volume,opacity);
 `);};m.customProgramCacheKey=()=> 'IP-part-volume-v3-'+part;cache.set(part,m);return m;}
 return {material,sleep,texture,dispose:()=>texture.dispose()};
}
