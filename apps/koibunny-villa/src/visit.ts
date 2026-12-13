import type {Point} from './navigation';
export type Stop={id:string,name:string,level:number,p:Point,aim:[number,number,number],yaw:number,pitch:number,dist:number,actions:string[],story:string,door?:string};
export const stops:Stop[]=[
 {id:'salon',name:'临湖客厅',level:0,p:[-4.55,-5.35],aim:[-7.3,1.05,-5.68],yaw:.47,pitch:.29,dist:6.65,actions:['sofa','album','tv','lamp'],story:'坐进蓝沙发，翻翻茶几上的相册。'},
 {id:'dining',name:'湖景餐厅',level:0,p:[3,-9.6],aim:[4.45,.99,-11.25],yaw:-.33,pitch:.34,dist:6.05,actions:['dining','atlas:kitchen'],story:'早餐已摆好，窗外就是湖。'},
 {id:'kitchen',name:'薄荷厨房',level:0,p:[8.07,-12.55],aim:[10,1.15,-13.1],yaw:-.36,pitch:.34,dist:6.25,actions:['recipe','atlas:patio'],story:'看看今日食谱，绕过岛台去露台。'},
 {id:'patio',name:'东岸茶座',level:0,p:[16.35,-11.45],aim:[18,.92,-12.3],yaw:-.72,pitch:.32,dist:5.2,actions:['patio-seat','atlas:counter'],story:'沿着厨房侧边的小门，去户外喝茶。',door:'kitchen-door'},
 {id:'counter',name:'窗边咖啡',level:0,p:[8.7,9.08],aim:[9.5,1.15,10.47],yaw:3.73,pitch:.35,dist:5.5,actions:['counter-2','counter-4'],story:'选个喜欢的位置，看院子里的花。'},
 {id:'foyer',name:'迎宾玄关',level:0,p:[2.62,3.38],aim:[1.8,1.14,2.98],yaw:-.32,pitch:.33,dist:3.95,actions:['guide','atlas:study'],story:'看木雕和鲜花，往东是上楼的木阶。'},
 {id:'study',name:'湖畔书房',level:1,p:[4.6,-10.1],aim:[5.74,1.19,-12.02],yaw:-.43,pitch:.33,dist:5.95,actions:['books','computer'],story:'去书架挑本书，或在电脑上浏览项目。'},
 {id:'balcony',name:'绣球阳台',level:1,p:[-7.68,5.49],aim:[-8.85,1.07,5.63],yaw:1.42,pitch:.28,dist:4.65,actions:['bloom','atlas:bedroom'],story:'沿花箱散步，向南看庭院和锦鲤池。',door:'balcony-door'},
 {id:'bedroom',name:'暖阳卧室',level:1,p:[5.35,8.6],aim:[3.36,1.02,8.15],yaw:.40,pitch:.42,dist:5.8,actions:['bed','evening'],story:'躺下来休息，看看夜晚的小窝。'},
 {id:'atelier',name:'画室与瑜伽',level:1,p:[7.1,7.5],aim:[8.16,1.07,8.66],yaw:3.32,pitch:.34,dist:5.25,actions:['mat','painting'],story:'在软垫上伸展，近看画架上的新作。'},
 {id:'arbor',name:'葡萄花架',level:2,p:[2.96,-10.02],aim:[4.7,1.12,-10.95],yaw:3.52,pitch:.26,dist:4.55,actions:['roof-seat','evening'],story:'花架下喝杯茶，眺望远山。'},
 {id:'swing',name:'屋顶秋千',level:2,p:[5.5,10.6],aim:[5.41,1.18,8.98],yaw:.48,pitch:.25,dist:5.32,actions:['swing','evening'],story:'坐上秋千，吹一会儿湖风。'},
 {id:'veranda',name:'湖边廊台',level:0,p:[-17.17,2.37],aim:[-18.2,.97,3.33],yaw:2.75,pitch:.32,dist:5.4,actions:['bench','atlas:bridge'],story:'走过落地玻璃门，在廊台小憩。',door:'garden-door'},
 {id:'bridge',name:'锦鲤小桥',level:0,p:[-18.35,18.48],aim:[-18.5,.32,20.53],yaw:3.46,pitch:.87,dist:7.3,actions:['feed','evening'],story:'在桥头撒一把鱼食，等锦鲤聚过来。'},
 {id:'garden',name:'花园与别墅',level:0,p:[2.4,21.2],aim:[-1.6,5.3,5.8],yaw:-.35,pitch:.39,dist:32,actions:['atlas:salon','lab'],story:'回望整栋木屋，沿东南小径还能去实验室。'}
];
export const stopById=(id:string)=>stops.find(s=>s.id===id)!;
export const labels:Record<string,string>={sofa:'坐沙发',album:'翻相册',tv:'电视',lamp:'开灯',dining:'吃早餐',recipe:'今日食谱','patio-seat':'坐下喝茶','counter-2':'坐左边','counter-4':'坐右边',guide:'小窝导览',books:'读文章',computer:'看项目',bed:'躺下休息',mat:'做伸展',painting:'赏画',bloom:'花间拾色','roof-seat':'坐下看湖',swing:'荡秋千',bench:'坐长椅',feed:'喂锦鲤',evening:'看晚霞',lab:'实验室'};
