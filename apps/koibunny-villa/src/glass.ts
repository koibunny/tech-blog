import * as T from 'three';

// Static pixel sky probe; no realtime reflection passes or external images.
export function makeWindowMaterials(){
 const faces=Array.from({length:6},(_,face)=>{
  const canvas=document.createElement('canvas');canvas.width=canvas.height=64;
  const g=canvas.getContext('2d')!;
  // Sky-only probe: no green rectangular patches on upstairs panes.
  const gradient=g.createLinearGradient(0,0,0,64);gradient.addColorStop(0,'#75c8ef');gradient.addColorStop(1,'#d4edf4');g.fillStyle=gradient;g.fillRect(0,0,64,64);
  if(face!==3){g.fillStyle='#e7f7f9';g.fillRect(7+face%3*5,12,24,4);g.fillRect(15+face%3*5,8,12,4);g.fillRect(40,22,14,3);}
  return canvas;
 });
 const reflection=new T.CubeTexture(faces);reflection.colorSpace=T.SRGBColorSpace;
 reflection.magFilter=T.NearestFilter;reflection.minFilter=T.LinearFilter;reflection.generateMipmaps=false;reflection.needsUpdate=true;
 const pane=new T.MeshPhongMaterial({color:'#a0dbea',specular:'#e9fbff',shininess:110,transparent:true,opacity:.17,depthWrite:false,side:T.DoubleSide,envMap:reflection,combine:T.MixOperation,reflectivity:.38});pane.name='window-glass';
 const sheen=new T.MeshBasicMaterial({color:'#d9f7ff',transparent:true,opacity:.29,depthWrite:false,toneMapped:false});sheen.name='window-pixel-highlights';
 return {pane,sheen,reflection};
}
