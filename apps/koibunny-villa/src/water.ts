import * as T from 'three';
import {ISLAND,LAWN_RADIUS,SHORE} from './garden-layout';

// Both surfaces use world metres. A shared clock also keeps the shallows and
// boat wakes in step with the reduced-motion speed of the fish and cascade.
export function createWater(root:T.Group){
 const time={value:0},twilight={value:0};
 const vertexShader=`
  varying vec3 vWorld;
  void main(){
   vec4 p=modelMatrix*vec4(position,1.);
   vWorld=p.xyz;
   gl_Position=projectionMatrix*viewMatrix*p;
  }`;
 const fragmentShader=`
  varying vec3 vWorld;
  uniform float t, dusk;
  uniform vec4 island;
  uniform vec2 bank;
  float hash(vec2 p) {
   vec3 p3=fract(p.xyx*vec3(.1031,.1030,.0973));
   p3+=dot(p3,p3.yzx+33.33);
   return fract((p3.x+p3.y)*p3.z);
  }
  float noise(vec2 p){
   vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
   return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),
              mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);
  }
  float crest(float a,float w){
   float f=max(fwidth(a),.015);
   return (1.-smoothstep(w,w+f,abs(a)))*(1.-smoothstep(.45,1.35,f));
  }
  float wake(vec2 uv,vec2 radii){
   float d=(length(uv/radii)-1.)*min(radii.x,radii.y);
   return crest(sin(d*8.-t*3.2),.10)*smoothstep(-.25,.16,d)*(1.-smoothstep(.16,1.38,d));
  }
  void main(){
   vec2 p=vWorld.xz;
   vec3 view=normalize(cameraPosition-vWorld);
   float grazing=pow(1.-clamp(view.y,0.,1.),3.);
   float swell=noise(p*vec2(.56,1.45)+vec2(-.21,.36)*t);
   vec2 q=p+vec2(swell*.75,swell*.24);
   float wind=noise(q*vec2(1.4,4.4)+vec2(.31,-.7)*t);
   float small=noise(q*vec2(3.8,11.2)-vec2(.71,.9)*t);
   float wave=swell*.48+wind*.40+small*.12;
   float streak=crest(wind+.23*small-.91,.015)*smoothstep(.55,.85,swell);
   float shine=smoothstep(.68,.88,wind*.58+small*.42);
   vec3 light=mix(vec3(.84,1.,1.),vec3(1.,.70,.36),dusk);
   #ifdef POND
    float rings=length(p-vec2(-19.2,15.78));
    float foam=crest(sin(rings*13.-t*5.+swell*1.6),.075)*(1.-smoothstep(.12,1.8,rings));
    vec3 base=mix(vec3(.008,.29,.40),vec3(.15,.82,.73),smoothstep(.16,.85,wave));
    base=mix(base,vec3(.12,.12,.32)+wave*vec3(.35,.13,.03),dusk);
    float lit=clamp(.85*streak+shine+foam*.7,0.,1.);
    gl_FragColor=vec4(mix(base,light,lit),.29+.15*swell+.50*lit);
   #else
    float coast=max(bank.x-p.y,length(p)-bank.y);
    float isle=(length((p-island.xy)/island.zw)-1.)*island.w;
    float depth=min(coast,isle);
    float nearBank=1.-smoothstep(0.,5.6,depth+1.4*(swell-.5));
    vec3 deep=mix(vec3(.012,.29,.59),vec3(.051,.055,.215),dusk);
    vec3 shallow=mix(vec3(.026,.72,.64),vec3(.13,.23,.36),dusk);
    vec3 sky=mix(vec3(.19,.68,.93),vec3(1.,.33,.115),dusk);
    vec3 col=mix(deep,shallow,.15+.84*nearBank);
    col*=.74+.44*wave;
    col=mix(col,sky,clamp(.07+grazing*.66+(wave-.43)*.7,0.,.93));
    float strand=depth+.14*sin(2.3*t+p.x*.9)+.21*wind;
    float foam=.8*crest(strand-.22,.042)+.42*crest(strand-.49,.022)*swell;
    foam+=.72*(wake(p-vec2(15.24,-22.06),vec2(.78,2.13))+
                wake(p-vec2(16.46,-35.61),vec2(2.44,.86)));
    float path=1.-smoothstep(.03,.65,abs(view.x+.16+.23*(swell-.5)));
    float glitter=streak*.56+shine*.38+path*smoothstep(.60,.86,wave)*1.32;
    col=mix(col,light,clamp(foam+glitter,0.,.95));
    gl_FragColor=vec4(col,1.);
   #endif
   #include <colorspace_fragment>
  }`;
 function material(pond:boolean){
  return new T.ShaderMaterial({
   vertexShader,fragmentShader,defines:pond?{POND:1}:{},toneMapped:false,
   transparent:pond,depthWrite:!pond,
   uniforms:{t:time,dusk:twilight,bank:{value:new T.Vector2(SHORE,LAWN_RADIUS)},
    island:{value:new T.Vector4(ISLAND.x,ISLAND.z,ISLAND.rx*ISLAND.scale+.45,ISLAND.rz*ISLAND.scale+.45)}}
  });
 }
 const lake=new T.Mesh(new T.PlaneGeometry(480,480),material(false));
 lake.rotation.x=-Math.PI/2;lake.position.y=-.14;lake.name='Lake';root.add(lake);
 return {pool:material(true),animate(dt:number){time.value+=dt},twilight(night:boolean){twilight.value=Number(night)}};
}
