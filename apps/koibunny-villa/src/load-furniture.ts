import {GLTFLoader, type GLTF} from 'three/addons/loaders/GLTFLoader.js';

const loader = new GLTFLoader();

// These are self-contained GLBs. Keep retries inside the existing two-slot loading queue.
export async function loadFurniture(id:string, disposed:()=>boolean):Promise<GLTF>{
 const url='./models/'+id+'.glb';
 for(let attempt=0;;attempt++){
  if(disposed())throw new Error('Scene disposed');
  const abort=new AbortController();
  const timer=window.setTimeout(()=>abort.abort(),20000);
  try{
   const response=await fetch(url,{signal:abort.signal,cache:attempt?'reload':'default'});
   if(!response.ok)throw new Error(id+' HTTP '+response.status);
   const data=await response.arrayBuffer();
   if(disposed())throw new Error('Scene disposed');
   return await loader.parseAsync(data,'./models/');
  }catch(error){
   if(attempt>=2||disposed())throw error;
  }finally{
   clearTimeout(timer);
  }
  await new Promise<void>(resolve=>window.setTimeout(resolve,attempt?1700:550));
 }
}
