/** Local-only measurement, enabled explicitly with ?perf=1. No analytics endpoint. */
const route = ['kitchen','study','swing','veranda','bridge','garden'];
const ms=(x:number)=>Math.round(x);
function stats(values:number[]){
 const sorted=values.slice().sort((a,b)=>a-b),sum=sorted.reduce((a,b)=>a+b,0);
 return {frames:values.length,ms:ms(sum),fps:sum?Math.round(10000*values.length/sum)/10:0,
  p95:ms(sorted[Math.ceil(.95*sorted.length)-1]||0),max:ms(sorted.at(-1)||0),over100:values.filter(g=>g>100).length};
}
export function createMeter(canvas:HTMLCanvasElement,quality:string,walk:(id:string)=>void,end:()=>void){
 const box=document.createElement('aside');
 box.setAttribute('aria-label','本机漫游测速');
 box.style.cssText='position:fixed;z-index:12;top:20%;left:50%;transform:translateX(-50%);max-width:94vw;width:max-content;padding:12px 16px;border-radius:14px;background:#102f2bed;color:white;line-height:1.65;font:14px/1.7 system-ui;box-sizing:border-box';
 const text=document.createElement('div'),close=document.createElement('button');
 text.textContent='正在测量客厅加载时间…';
 close.textContent='停止测速';close.style.cssText='background:#f8f3dc;border:none;color:#1d433c;border-radius:9px;padding:5px 12px;margin-top:6px';
 box.append(text,close);document.body.append(box);
 const steps:Array<{id:string,frames:number,ms:number,fps:number,p95:number,max:number,over100:number}>=[];
 const all:number[]=[];
 let leg:number[]=[],index=-1,last=0,start=0,ready=0,submitted=false,done=false,next=0;
 const first=ms(performance.now());
 const visibility=()=>{if(document.hidden)finish('切换到了后台，本次测速已中断')};
 const clear=()=>{document.removeEventListener('visibilitychange',visibility);box.remove()};
 document.addEventListener('visibilitychange',visibility);
 close.onclick=()=>{if(!done)end();done=true;clear()};
 function finish(error=''){
  if(done)return;
  done=true;document.removeEventListener('visibilitychange',visibility);
  const summary=stats(all),nav=performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
  const results={viewport:[innerWidth,innerHeight],buffer:[canvas.width,canvas.height],quality,first,ready,ttfb:ms(nav.responseStart),steps,summary,error,missing:document.body.dataset.failed||'',loaded:Number(document.body.dataset.furnished)};
  text.style.whiteSpace='pre-line';
  text.textContent=(error||'全屋测速完成')+' · '+innerWidth+' × '+innerHeight+'\n角色首帧 '+(first/1000).toFixed(2)+' 秒 · 新客厅 '+(ready/1000).toFixed(2)+' 秒\n行走平均 '+summary.fps+' FPS · 帧间隔 P95 '+summary.p95+' ms\n超过 100 ms 的帧间隔 '+summary.over100+' 次 / '+summary.frames+' 帧\n家具加载 '+results.loaded+' / 12'+(results.missing?'\n加载异常 '+results.missing:'');
  for(const s of steps)text.textContent+='\n'+({kitchen:'餐厨',study:'书房',swing:'屋顶',veranda:'廊台',bridge:'小桥',garden:'花园'} as Record<string,string>)[s.id]+'   '+s.fps+' FPS';
  close.textContent='结束并自由漫游';
  box.dataset.result=JSON.stringify(results);
 }
 return {
  dispose:clear,
  frame(time:number,moving:boolean,arrived:string,modern:boolean){
   if(done)return;
   if(!ready){
    if(submitted){ready=ms(performance.now());next=time+500;}
    else if(modern&&document.body.dataset.lakeReady&&document.body.dataset.artReady)submitted=true;
    if(time>90000&&!ready)finish('客厅加载超时');
    return;
   }
   if(next){
    if(time<next)return;
    if(++index>=route.length){finish();return}
    next=0;last=0;start=time;leg=[];
    text.textContent='新客厅 '+(ready/1000).toFixed(2)+' 秒 · 漫游测速 '+(index+1)+' / '+route.length+'，请保持前台';
    walk(route[index]);return;
   }
   if(time-start>90000){finish('路线超时');end();return}
   if(last&&time>last){leg.push(time-last);all.push(time-last)}
   last=moving?time:0;
   if(!moving){
    if(arrived!==route[index]){finish('路线已中断');return;}
    steps.push({id:arrived,...stats(leg)});next=time+650;
   }
  }
 };
}
