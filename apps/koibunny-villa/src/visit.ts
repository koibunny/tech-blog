import {tr} from './i18n';
import {labPoint,labFloors,labLevel} from './lab-config';
import type {Point} from './navigation';
export type Stop={id:string,name:string,level:number,p:Point,aim:[number,number,number],yaw:number,pitch:number,dist:number,actions:string[],story:string,door?:string,fov?:number};
// Use the same eye and focus points as the approved views. Angles are in radians.
function view(eye:[number,number,number],aim:[number,number,number],fov:number){
 const [dx,dy,dz]=eye.map((v,i)=>v-aim[i]);
 return {aim,fov,yaw:Math.atan2(dx,dz),pitch:Math.atan2(dy,Math.hypot(dx,dz)),dist:Math.hypot(dx,dy,dz)};
}
function labView(x:number,y:number,z:number):[number,number,number]{
 const [u,v]=labPoint(x,z);return [u,y,v];
}
export const labStop:Stop={id:'lab',name:tr('临湖实验楼'),level:0,p:labPoint(-.62,-7.02),
 ...view(labView(4,9.8,-29),labView(.45,6.1,-.2),45),actions:['enter','lift','evening'],story:tr('沿花径来到兔耳门楼。')};
const visual=labFloors.findIndex(f=>f.id==='visual');
export const cityStop:Stop|undefined=visual<0?undefined:{id:'city',name:tr('视觉实验室 · 月门江城'),level:labLevel(visual),p:labPoint(1.44,-1.09),
 ...view(labView(2.35,2.89,-4.9),labView(3.15,.84,-1.23),46),actions:['lift','lab'],story:tr('在窗边看看城市沙盘。')};
// Each portrait frame keeps both the visitor and the main subject inside the narrow viewport.
export const portraitFrames:Record<string,{dist:number,pitch:number,fov:number,shift?:number}>={
 bridge:{dist:10.4,pitch:1.03,fov:75},camp:{dist:29,pitch:.38,fov:67,shift:.68},pier:{dist:12.9,pitch:.34,fov:79,shift:.74},
 island:{dist:52,pitch:.68,fov:81},city:{dist:7.8,pitch:.32,fov:73},
 lab:{dist:26.4,pitch:.13,fov:78,shift:.65},garden:{dist:60,pitch:.37,fov:64}
};
export function faceVisitor(s:Stop){
 const radius=s.dist*Math.cos(s.pitch);
 return Math.atan2(s.aim[0]+Math.sin(s.yaw)*radius-s.p[0],s.aim[2]+Math.cos(s.yaw)*radius-s.p[1])+.18;
}
export const stops:Stop[]=[
 {id:'salon',name:tr('临湖客厅'),level:0,p:[-4.55,-5.35],aim:[-7.3,1.05,-5.68],yaw:.47,pitch:.29,dist:6.65,actions:['sofa','album','tv','lamp'],story:tr('坐进蓝沙发，翻翻茶几上的相册。')},
 {id:'dining',name:tr('湖景餐厅'),level:0,p:[3,-9.6],aim:[4.45,.99,-11.25],yaw:-.33,pitch:.34,dist:6.05,actions:['dining','atlas:kitchen'],story:tr('早餐已摆好，窗外就是湖。')},
 {id:'kitchen',name:tr('薄荷厨房'),level:0,p:[8.07,-12.55],aim:[10,1.15,-13.1],yaw:-.36,pitch:.34,dist:6.25,actions:['recipe','atlas:patio'],story:tr('看看今日食谱，绕过岛台去露台。')},
 {id:'patio',name:tr('东岸茶座'),level:0,p:[16.35,-11.45],aim:[18,.92,-12.3],yaw:-.72,pitch:.32,dist:5.2,actions:['patio-seat','atlas:counter'],story:tr('沿着厨房侧边的小门，去户外喝茶。'),door:'kitchen-door'},
 {id:'counter',name:tr('窗边咖啡'),level:0,p:[8.7,9.08],aim:[9.5,1.15,10.47],yaw:3.73,pitch:.35,dist:5.5,actions:['counter-2','counter-4'],story:tr('选个喜欢的位置，看院子里的花。')},
 {id:'foyer',name:tr('迎宾玄关'),level:0,p:[2.62,3.38],aim:[1.8,1.14,2.98],yaw:-.32,pitch:.33,dist:3.95,actions:['guide','atlas:study'],story:tr('看木雕和鲜花，往东是上楼的木阶。')},
 {id:'study',name:tr('湖畔书房'),level:1,p:[4.6,-10.1],aim:[5.74,1.19,-12.02],yaw:-.43,pitch:.33,dist:5.95,actions:['books','computer'],story:tr('去书架挑本书，或在电脑上浏览项目。')},
 {id:'balcony',name:tr('绣球阳台'),level:1,p:[-7.68,5.49],aim:[-8.85,1.07,5.63],yaw:1.42,pitch:.28,dist:4.65,actions:['bloom','atlas:bedroom'],story:tr('沿花箱散步，向南看庭院和锦鲤池。'),door:'balcony-door'},
 {id:'bedroom',name:tr('暖阳卧室'),level:1,p:[5.35,8.6],aim:[3.36,1.02,8.15],yaw:.40,pitch:.42,dist:5.8,actions:['bed','evening'],story:tr('躺下来休息，看看夜晚的小窝。')},
 {id:'atelier',name:tr('画室与瑜伽'),level:1,p:[7.1,7.5],aim:[8.16,1.07,8.66],yaw:3.32,pitch:.34,dist:5.25,actions:['mat','painting'],story:tr('在软垫上伸展，近看画架上的新作。')},
 {id:'arbor',name:tr('葡萄花架'),level:2,p:[2.96,-10.02],aim:[4.7,1.12,-10.95],yaw:3.52,pitch:.26,dist:4.55,actions:['roof-seat','evening'],story:tr('花架下喝杯茶，眺望远山。')},
 {id:'swing',name:tr('屋顶秋千'),level:2,p:[5.5,10.6],aim:[5.41,1.18,8.98],yaw:.48,pitch:.25,dist:5.32,actions:['swing','evening'],story:tr('坐上秋千，吹一会儿湖风。')},
 {id:'veranda',name:tr('湖边廊台'),level:0,p:[-17.17,2.37],aim:[-18.2,.97,3.33],yaw:2.75,pitch:.32,dist:5.4,actions:['bench','atlas:bridge'],story:tr('走过落地玻璃门，在廊台小憩。'),door:'garden-door'},
 {id:'bridge',name:tr('锦鲤小桥'),level:0,p:[-18.35,18.48],aim:[-18.5,.32,20.53],yaw:3.46,pitch:.87,dist:7.3,actions:['feed','evening'],story:tr('在桥头撒一把鱼食，等锦鲤聚过来。')},
 {id:'garden',name:tr('花园与别墅'),level:0,p:[3.28,21.87],...view([-9,16.1,50.8],[.65,5.7,13.5],39),actions:['atlas:camp','lab'],story:tr('从许愿树旁回望整座小窝。')},
 {id:'camp',name:tr('前院露营'),level:0,p:[3.36,22.08],...view([-.45,6.5,34.2],[2.94,1.81,19.75],42),actions:['evening','atlas:pier','lab'],story:tr('穿过花门，到许愿树下野餐。')},
 {id:'pier',name:tr('东岸码头'),level:0,p:[18.08,-20.34],...view([19.06,3.64,-11.28],[17.73,1.38,-22.37],41.6),door:'kitchen-door',actions:['atlas:island','evening'],story:tr('走上木栈桥，望向湖心的风车。')},
 {id:'island',name:tr('环岛花园'),level:0,p:[18.08,-20.34],...view([17,21.6,-10],[12,1.65,-52],38),door:'kitchen-door',actions:['atlas:pier','evening','atlas:salon'],story:tr('从码头俯瞰小火车和环岛花径。')}
];
export const stopById=(id:string)=>stops.find(s=>s.id===id)!;
export const labels:Record<string,string>={cross:tr('上岛散步'),return:tr('返回码头'),sofa:tr('坐沙发'),album:tr('翻相册'),tv:tr('电视'),lamp:tr('开灯'),dining:tr('吃早餐'),recipe:tr('今日食谱'),'patio-seat':tr('坐下喝茶'),'counter-2':tr('坐左边'),'counter-4':tr('坐右边'),guide:tr('小窝导览'),books:tr('读文章'),computer:tr('看项目'),bed:tr('躺下休息'),mat:tr('做伸展'),painting:tr('赏画'),bloom:tr('花间拾色'),'roof-seat':tr('坐下看湖'),swing:tr('荡秋千'),bench:tr('坐长椅'),feed:tr('喂锦鲤'),evening:tr('看晚霞'),lab:tr('实验室'),city:tr('月门江城'),enter:tr('进入实验楼')};
