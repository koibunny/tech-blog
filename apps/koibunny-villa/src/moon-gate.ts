import {tr} from './i18n';
import * as T from 'three'
import {labPoint,labLevel,labHeight,LAB} from './lab-config'
import type {createLabKit} from './lab-kit'
import type {Block} from './navigation'
import type {Hotspot} from './world'

// The visual lab may change floors in the public catalogue.
export function installMoonGate(group:T.Group,index:number,kit:ReturnType<typeof createLabKit>,
 blocks:Block[],pickObjects:T.Mesh[],hotspots:Hotspot[]){
 const x=3.63,z=-1,y=labHeight(index)+.02
 const [wx,wz]=labPoint(x,z),level=labLevel(index)
 const stand=new T.Group()
 stand.name=tr('月门江城');stand.position.set(x,y,z);stand.rotation.y=Math.PI
 group.add(stand)
 const box=(width:number,depth:number,h:number,height:number,color:number,offset=0)=>{
  const m=new T.Mesh(new T.BoxGeometry(width,height,depth),new T.MeshStandardMaterial({color,roughness:.78}))
  m.position.set(0,h,offset);m.castShadow=m.receiveShadow=true;stand.add(m)
 }
 box(2.42,2.8,.075,.15,0x624132)
 box(2.3,2.69,.375,.51,0x20716b)
 box(2.4,2.8,.644,.04,0xfac565)
 box(2.83,3.23,.705,.115,0xbd7b40)
 box(2.86,3.26,.789,.06,0xffdda2)
 box(2.8,3.2,.824,.014,0x27444a)
 box(1.76,.252,.382,.326,0x936338,1.468)
 const label=document.createElement('canvas');label.width=1024;label.height=180
 const g=label.getContext('2d')!
 g.fillStyle='#164343';g.fillRect(0,0,1024,180);g.fillStyle='#ffe3aa';g.lineWidth=5
 g.strokeStyle='#e8b15a';g.strokeRect(5,5,1014,170);g.textAlign='center'
 g.font='bold 87px system-ui,sans-serif';g.fillText(tr('月 门 江 城'),512,121,900)
 const map=new T.CanvasTexture(label);map.colorSpace=T.SRGBColorSpace
 const plaque=new T.Mesh(new T.PlaneGeometry(1.62,.285),new T.MeshBasicMaterial({map,toneMapped:false}))
 plaque.position.set(0,.382,1.598);stand.add(plaque)

 const plate=new T.Group()
 const slot=kit.register('city',group,plate,[2.68,.704,3.1],x,y+.828,z)
 const spot=new T.PointLight(0xffefd5,5.8,4.4)
 spot.position.set(x-.5,y+2.69,z-1.12);slot.add(spot)
 blocks.push({x:wx,z:wz,w:2.86,d:3.26,bottom:y,top:y+1.58,yaw:LAB.rotation*Math.PI/180})
 hotspots.push({id:'city',kind:'city',label:tr('近看月门江城'),at:new T.Vector3(wx,y+1,wz),approach:labPoint(1.44,-1.09),level})
 const proxy=new T.Mesh(new T.BoxGeometry(2.86,1.52,3.26),new T.MeshBasicMaterial({visible:false}))
 proxy.position.y=.76;proxy.userData={level,hotspot:'city'}
 stand.add(proxy);pickObjects.push(proxy)
}
