import * as T from 'three';
import {buildWorld} from './world';
import {createBunny,preloadBunnyAssets} from './avatar';
await preloadBunnyAssets();
const level=new URLSearchParams(location.search).get('level')==='1'?1:0;
document.querySelector('#title')!.textContent=level?'二层｜开放书房、共享平台与并排生活区':'一层｜玄关、挑高客厅与开放餐厨';
const renderer=new T.WebGLRenderer({canvas:document.querySelector('canvas')!,antialias:false});renderer.setSize(1440,1080);renderer.setPixelRatio(1);renderer.outputColorSpace=T.SRGBColorSpace;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.05;renderer.clippingPlanes=[new T.Plane(new T.Vector3(0,-1,0),level?7.0:3.4)];if(level)renderer.clippingPlanes.push(new T.Plane(new T.Vector3(0,1,0),-3.889));
const scene=new T.Scene();scene.background=new T.Color('#e8e0c9');const world=buildWorld(scene);world.configureShadows(512,false);world.animate(0);world.root.traverse(o=>{if(o instanceof T.Mesh&&o.material instanceof T.ShaderMaterial)o.visible=false;});
const bunny=createBunny();bunny.root.position.set(level?8.5:3.6,level?3.9:.04,level?0:10);scene.add(bunny.root);
const camera=new T.OrthographicCamera(-20.75,20.75,15.5625,-15.5625,.1,100);camera.position.set(-1.75,60,-1.45);camera.up.set(0,0,-1);camera.lookAt(-1.75,0,-1.45);camera.updateMatrixWorld();
const labels=level?[['开放书房',[6,3.9,-8]],['中央共享平台',[5,3.9,.7]],['休息区',[3.1,3.9,10.8]],['活动区',[8,3.9,9.7]],['盥洗台',[6.1,3.9,11.45]],['楼梯平台',[11.7,3.9,-1.5]],['挑空栏廊',[-.8,3.9,-5]],['客厅挑空 · 无二层地面',[-7,3.9,-4]],['景观阳台',[-7,3.9,5.1]]]:[['挑高客厅',[-7,.1,-.8]],['开放餐厨',[6.8,.1,-8]],['开放玄关',[6,.1,5.5]],['楼梯',[11.7,.1,4]],['窗边长桌',[9.65,.1,11.3]],['高椅',[9.65,.1,9.8]],['临湖廊台',[-18,.1,-1.5]],['入口',[3.6,.1,11.6]]];
for(const [text,at] of labels as Array<[string,[number,number,number]]>){const p=new T.Vector3(...at).project(camera),label=document.createElement('div');label.className='label';label.textContent=text;label.style.left=`${(p.x*.5+.5)*1440}px`;label.style.top=`${(-p.y*.5+.5)*1080}px`;document.querySelector('#stage')!.append(label);}
let raf=0,last=0;function render(time:number){raf=requestAnimationFrame(render);if(time-last<100)return;last=time;renderer.render(scene,camera);document.body.dataset.ready='true';}raf=requestAnimationFrame(render);
window.addEventListener('pagehide',()=>{cancelAnimationFrame(raf);world.dispose();bunny.dispose();renderer.dispose();});
