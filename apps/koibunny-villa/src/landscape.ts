import * as T from 'three';
// The walkable scene remains 3D. Only the unreachable distant vista is painted.
export function createLandscape(root:T.Group){
 const map=new T.TextureLoader().load('./art/lakeside-panorama-v1.webp',()=>{document.body.dataset.lakeReady='true'});map.colorSpace=T.SRGBColorSpace;map.magFilter=T.NearestFilter;map.minFilter=T.LinearMipmapLinearFilter;map.wrapS=T.RepeatWrapping;map.repeat.x=3;
 const geometry=new T.CylinderGeometry(112,112,86,128,1,true);
 const material=new T.MeshBasicMaterial({map,side:T.BackSide,fog:false,toneMapped:false,transparent:true,depthWrite:false});
 material.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <alphamap_fragment>','#include <alphamap_fragment>\ndiffuseColor.a*=smoothstep(0.,.035,vMapUv.y)*(1.-smoothstep(.91,1.,vMapUv.y));');};
 material.customProgramCacheKey=()=> 'pixel-distant-lakeside-v1';
 const panorama=new T.Mesh(geometry,material);panorama.name='painted-distant-lake-mountain-forest';panorama.position.y=21;panorama.rotation.y=.25;panorama.renderOrder=-2;root.add(panorama);
 return {stats:{kind:'painted-360-panorama-with-3D-near-trees',asset:'art/lakeside-panorama-v1.webp',radius:112,repeat:3,oldBallMountains:0},dispose:()=>{geometry.dispose();material.dispose();map.dispose();}};
}
