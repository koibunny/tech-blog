import * as T from 'three';
export type Surface = 'wood'|'floor'|'grass'|'stone'|'plaster'|'roof'|'leaf'|'water'|'bark'|'rug'|'fabric';
let seed=73051;
export function resetRandom(){seed=73051;}
export function random():number { seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296; }
export function canvasTexture(size:number,paint:(g:CanvasRenderingContext2D)=>void):T.CanvasTexture{
 const c=document.createElement('canvas');c.width=c.height=size;const g=c.getContext('2d')!;g.imageSmoothingEnabled=false;paint(g);
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.magFilter=T.NearestFilter;t.minFilter=T.NearestMipmapNearestFilter;t.wrapS=t.wrapT=T.RepeatWrapping;return t;
}
export function makeTextures():Record<Surface,T.CanvasTexture>{
 const palette:Record<Surface,string[]>={wood:['#c29b70','#dfbb8d','#e9caa0','#c5a077','#edd4ae'],floor:['#d5ad7d','#e2bf92','#d9b486','#ebcea5','#c69d70'],grass:['#6fab54','#78b65a','#83be63','#6ca34c','#8cc16a'],stone:['#c8c2b2','#d8d3c4','#e7dfcd','#bcb9ab','#a6a89e'],plaster:['#f1e8d6','#f7efdf','#e7dfcf','#eee5d3','#fbf6eb'],roof:['#536681','#687d94','#798da3','#475971','#8a9bad'],leaf:['#d7e4c2','#ebf1de','#f5f8eb','#c1d3a9','#fffdf1'],water:['#069dd8','#08b2ed','#05bee9','#58d9f2','#e3fbff'],bark:['#b08d69','#b28c66','#ba9773','#a67d58','#c3a27b'],rug:['#e6e1c5','#faf1da','#a3bfc2','#6b9cae','#c5a66f'],fabric:['#ecebdc','#faf7e6','#e8e6d6','#dedfce','#fffdee']};
 const out={} as Record<Surface,T.CanvasTexture>;
 for(const name of Object.keys(palette) as Surface[]){out[name]=canvasTexture(64,g=>{
  const p=palette[name];g.fillStyle=p[1];g.fillRect(0,0,64,64);
  if(name==='floor'){
   const boards=['#dfbb8b','#e7c69a','#dbb786','#e4c193'];for(let y=0;y<64;y+=16){g.fillStyle=boards[y/16];g.fillRect(0,y,64,16);g.fillStyle='#c49f74';g.fillRect(0,y+15,64,1);g.fillRect(y%32===0?19:45,y,1,16);g.fillStyle='#f0d7af';g.fillRect(1,y+1,62,1);for(let k=0;k<5;k++){g.fillStyle=k%2?'#d7b182':'#e7c699';g.fillRect(Math.floor(random()*48),y+4+Math.floor(random()*7),10+Math.floor(random()*10),1);}}return;
  }
  if(name==='wood'||name==='bark'){
   g.fillStyle=p[1];g.fillRect(0,0,64,64);for(let i=0;i<16;i++){g.fillStyle=i%3?p[2]:p[0];g.fillRect(Math.floor(random()*44),Math.floor(random()*64),12+Math.floor(random()*18),1);}g.fillStyle=p[3];g.fillRect(0,63,64,1);return;
  }
  if(name==='rug'){
   g.fillStyle=p[1];g.fillRect(0,0,64,64);g.strokeStyle=p[3];g.lineWidth=3;g.strokeRect(3.5,3.5,57,57);g.strokeStyle=p[4];g.lineWidth=1;g.strokeRect(7.5,7.5,49,49);
   for(let y=12;y<60;y+=10)for(let x=12;x<60;x+=10){g.fillStyle=(x+y)%20?p[2]:p[4];g.fillRect(x-1,y-2,3,5);g.fillRect(x-2,y-1,5,3);}g.fillStyle=p[3];g.fillRect(25,30,14,4);g.fillRect(30,25,4,14);return;
  }
  if(name==='fabric'){g.fillStyle=p[1];g.fillRect(0,0,64,64);for(let y=3;y<64;y+=4){g.fillStyle=p[y%3];g.fillRect(0,y,64,1);}return;}
  if(name==='grass'){g.fillStyle=p[1];g.fillRect(0,0,64,64);for(let i=0;i<38;i++){const x=Math.floor(random()*62),y=Math.floor(random()*60);g.fillStyle=p[i%4];g.fillRect(x,y,1,2);if(i%3===0)g.fillRect(x+1,y-1,1,2);}return;}
  if(name==='leaf'){g.fillStyle=p[1];g.fillRect(0,0,64,64);for(let i=0;i<24;i++){g.fillStyle=p[i%5];g.fillRect(Math.floor(random()*29)*2,Math.floor(random()*30)*2,4,2);}return;}
  if(name==='water'){g.fillStyle=p[1];g.fillRect(0,0,64,64);for(let i=0;i<18;i++){g.fillStyle=i%4===0?'#daf7f6':p[3];g.fillRect(Math.floor(random()*26)*2,Math.floor(random()*32)*2,4+Math.floor(random()*5)*2,1);}return;}
  if(name==='plaster'){
   g.fillStyle='#f4e8ce';g.fillRect(0,0,64,64);for(let i=0;i<100;i++){g.fillStyle=i%2?'#eee0c3':'#f8eed9';g.fillRect(Math.floor(random()*64),Math.floor(random()*64),2,1);}return;
  }
  for(let i=0;i<450;i++){const x=Math.floor(random()*32)*2,y=Math.floor(random()*32)*2;g.fillStyle=p[Math.floor(random()*p.length)];g.fillRect(x,y,2+Math.floor(random()*3)*2,2+Math.floor(random()*2)*2);}
  if(name==='roof'){for(let y=0;y<64;y+=16){g.fillStyle=p[3];g.fillRect(0,y+14,64,2);for(let x=(y%32===0?0:-8);x<64;x+=16){g.fillStyle=p[4];g.fillRect(x+1,y+2,12,2);g.fillStyle=p[3];g.fillRect(x+14,y,2,14);}}}
  if(name==='stone'){g.fillStyle=p[4];for(let y=0;y<64;y+=32){g.fillRect(0,y,64,2);g.fillRect(y===0?20:45,y,2,32);}}
 });}return out;
}
