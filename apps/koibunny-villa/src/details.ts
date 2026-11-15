import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';

// Shared silhouettes for illustrated pixel scenery, rather than stacked cubes.
export function createDetails(root:T.Group,transformMatrix:(m:T.Matrix4)=>T.Matrix4=m=>m){
 const canopy=new T.IcosahedronGeometry(.5,2),p=canopy.getAttribute('position');for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),r=1+.14*Math.sin(x*27+z*19)+.08*Math.sin(y*31-x*17);p.setXYZ(i,x*r,y*r,z*r);}canopy.computeVertexNormals();
 const shapes={soft:new RoundedBoxGeometry(1,1,1,2,.12),leaf:new T.IcosahedronGeometry(.5,1),canopy,round:new T.CylinderGeometry(.5,.5,1,12),pot:new T.CylinderGeometry(.5,.36,1,12),stone:new T.CylinderGeometry(.5,.54,1,7)};
 const batches=new Map<T.BufferGeometry,Map<T.Material,T.Matrix4[]>>();
 let measuring:T.Box3|null=null;
 function shape(kind:keyof typeof shapes,m:T.Material,w:number,h:number,d:number,x:number,y:number,z:number,rz=0,ry=0){const geometry=shapes[kind];if(!batches.has(geometry))batches.set(geometry,new Map());const byMat=batches.get(geometry)!;if(!byMat.has(m))byMat.set(m,[]);const transform=transformMatrix(new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(0,ry,rz)),new T.Vector3(w,h,d)));byMat.get(m)!.push(transform);if(measuring){if(!geometry.boundingBox)geometry.computeBoundingBox();measuring.union(geometry.boundingBox!.clone().applyMatrix4(transform));}}
 function measure(draw:()=>void){const previous=measuring,bounds=new T.Box3();measuring=bounds;try{draw();}finally{measuring=previous;}return bounds;}
 function finish(){for(const [geometry,byMat] of batches)for(const [material,matrices] of byMat){const mesh=new T.InstancedMesh(geometry,material,matrices.length);matrices.forEach((m,i)=>mesh.setMatrixAt(i,m));mesh.castShadow=true;mesh.receiveShadow=true;mesh.computeBoundingSphere();root.add(mesh);}}
 return {shape,finish,measure};
}
