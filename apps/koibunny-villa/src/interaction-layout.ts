export interface ScreenRect{left:number;top:number;right:number;bottom:number}
const overlap=(a:ScreenRect,b:ScreenRect)=>Math.max(0,Math.min(a.right,b.right)-Math.max(a.left,b.left))*Math.max(0,Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top));
export function placeInteraction(anchor:{x:number;y:number},avatar:ScreenRect|null,width:number,height:number,viewport:{width:number;height:number},reserved:ScreenRect[],previous?:ScreenRect|null){
 const margin=16,gap=22,limit={left:margin,top:164,right:viewport.width-margin,bottom:viewport.height-margin};
 const raw=avatar?[
  {x:avatar.right+gap+width/2,y:(avatar.top+avatar.bottom)/2},
  {x:avatar.left-gap-width/2,y:(avatar.top+avatar.bottom)/2},
  {x:anchor.x,y:Math.min(anchor.y,avatar.top-gap-height/2)},
  {x:anchor.x,y:avatar.bottom+gap+height/2}
 ]:[anchor];
 const avoid=[...reserved,...(avatar?[avatar]:[])];
 const candidates=raw.map(c=>{const x=Math.max(limit.left+width/2,Math.min(limit.right-width/2,c.x)),y=Math.max(limit.top+height/2,Math.min(limit.bottom-height/2,c.y));return{left:x-width/2,top:y-height/2,right:x+width/2,bottom:y+height/2};}).filter(c=>c.left>=limit.left&&c.right<=limit.right&&c.top>=limit.top&&c.bottom<=limit.bottom&&avoid.every(b=>overlap(c,b)===0));
 if(previous&&previous.left>=limit.left&&previous.right<=limit.right&&previous.top>=limit.top&&previous.bottom<=limit.bottom&&avoid.every(b=>overlap(previous,b)===0)&&candidates.some(c=>Math.abs(c.left-previous.left)<40&&Math.abs(c.top-previous.top)<40))return previous;
 candidates.sort((a,b)=>Math.hypot((a.left+a.right)/2-anchor.x,(a.top+a.bottom)/2-anchor.y)-Math.hypot((b.left+b.right)/2-anchor.x,(b.top+b.bottom)/2-anchor.y));return candidates[0]??null;
}
