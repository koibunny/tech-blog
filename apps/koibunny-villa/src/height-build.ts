import * as T from 'three';
import type {Block} from './navigation';
import {raiseY,furnitureY} from './storeys';
export function createHeightBuild(){
 let mode:'ground'|'structure'|'furniture'='ground';const seen=new WeakSet<Block>();
 const y=(value:number)=>mode==='structure'?raiseY(value):mode==='furniture'?furnitureY(value):value;
 const transform=(m:T.Matrix4)=>{if(mode==='structure')m.premultiply(new T.Matrix4().makeScale(1,1.5,1)).premultiply(new T.Matrix4().makeTranslation(0,-.02,0));else if(mode==='furniture')m.elements[13]=furnitureY(m.elements[13]);return m;};
 class Blocks extends Array<Block>{push(...items:Block[]){for(const b of items)if(!seen.has(b)){const middle=((b.bottom??0)+(b.top??0))/2,offset=mode==='furniture'?y(middle)-middle:0;if(b.bottom!==undefined)b.bottom=mode==='structure'?raiseY(b.bottom):b.bottom+offset;if(b.top!==undefined)b.top=mode==='structure'?raiseY(b.top):b.top+offset;seen.add(b);}return super.push(...items);}}
 class Boxes extends Array<T.Box3>{push(...items:T.Box3[]){for(const b of items){if(mode==='structure'){b.min.y=raiseY(b.min.y);b.max.y=raiseY(b.max.y);}else if(mode==='furniture'){const middle=(b.min.y+b.max.y)/2,offset=furnitureY(middle)-middle;b.min.y+=offset;b.max.y+=offset;}}return super.push(...items);}}
 return{getMode:()=>mode,setMode:(next:typeof mode)=>mode=next,y,transform,blocks:new Blocks(),occluders:new Boxes()};
}
