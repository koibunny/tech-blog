import {tr, appUrl} from './i18n';
import {labCatalog,type LabCatalog,type LabExperiment,type LabResource} from './lab-config';
export function createLabBrowser(host:HTMLElement,title:HTMLElement,catalog:LabCatalog=labCatalog,onFloor?:(id:string)=>void){
 let floorId=catalog.floors[0]?.id??'',query='',filter='all',view='list',selected='',videos:HTMLVideoElement[]=[];
 const siteHome=new URL(document.querySelector<HTMLMetaElement>('meta[name="koibunny-site-base"]')?.content||'../../',document.baseURI);
 const appHome=new URL('./',document.baseURI);
 const el=<K extends keyof HTMLElementTagNameMap>(tag:K,cls='',text='')=>{const e=document.createElement(tag);e.className=cls;e.textContent=text;return e;};
 const btn=(text:string,fn:()=>void,cls='lab-button')=>{const b=el('button',cls,text);b.type='button';b.addEventListener('click',fn);return b;};
 function url(value:string){try{const u=new URL(value.startsWith('/')?value.slice(1):value,siteHome);return /^https?:$/.test(u.protocol)?u.href:null;}catch{return null;}}
 function anchor(label:string,value:string){const a=el('a','lab-button',label),u=url(value);if(u){a.href=u;a.target='_blank';a.rel='noopener noreferrer';}else{a.setAttribute('aria-disabled','true');}return a;}
 function stop(){for(const v of videos){v.pause();v.removeAttribute('src');v.load();}videos=[];}
 function clear(){stop();host.replaceChildren();host.classList.add('lab-browser');}
 function render(){clear();title.textContent=tr('AI实验室');view='list';const layout=el('div','lab-layout'),nav=el('nav','lab-floors');nav.setAttribute('aria-label',tr('实验室楼层'));
  const select=el('select','lab-mobile-floor');select.setAttribute('aria-label',tr('选择实验楼层'));catalog.floors.forEach((f,i)=>{const b=btn(`${i+1}F ${f.name}`,()=>{floorId=f.id;query='';filter='all';render();},'lab-floor');b.style.setProperty('--floor-color',f.color);b.setAttribute('aria-pressed',String(f.id===floorId));nav.append(b);const o=el('option','',`${i+1}F ${f.name}`);o.value=f.id;select.append(o);});select.value=floorId;select.addEventListener('change',()=>{floorId=select.value;query='';filter='all';render();});
  const content=el('section','lab-content'),floor=catalog.floors.find(f=>f.id===floorId);content.append(select);
  if(!floor){content.append(el('h2','',tr('实验楼暂未开放')),el('p','',tr('楼层设置完成后会在这里展示。')));layout.append(content);host.append(layout);return;}
  content.append(el('h2','',floor.name),el('p','lab-description',floor.description));if(onFloor)content.append(btn(tr('前往这一层 ↕'),()=>onFloor(floor.id)));
  const search=el('input','lab-search');search.type='search';search.placeholder=tr('搜索实验名称、模型或标签');search.setAttribute('aria-label',search.placeholder);search.value=query;
  const toolbar=el('div','lab-filter');for(const[value,label]of[['all',tr('全部')],['web',tr('网页')],['video',tr('视频')],['image',tr('图片')],['article',tr('文章')],['repo',tr('源码')]]){const b=btn(label,()=>{filter=value;draw();for(const n of toolbar.querySelectorAll('button'))n.setAttribute('aria-pressed',String(n===b));},'lab-chip');b.setAttribute('aria-pressed',String(filter===value));toolbar.append(b);}
  const results=el('div','lab-results'),count=el('p','lab-count');
  function draw(){results.replaceChildren();const q=query.toLocaleLowerCase(),items=catalog.experiments.filter(e=>e.floorId===floorId&&e.status==='published'&&(!q||[e.title,e.summary,e.model,...e.tags??[]].join(' ').toLocaleLowerCase().includes(q))&&(filter==='all'||e.resources.some(r=>r.type===filter)));count.textContent=tr('{0} 项实验',items.length);if(!items.length){results.append(el('div','lab-empty',q||filter!=='all'?tr('没有找到相关实验，试试其他条件。'):tr('实验记录待上架。这里将展示真实作品、测试过程与评价。')));return;}
   for(const e of items.slice(0,shown)){const b=btn('',()=>detail(e),'lab-card'),icon=el('span','lab-card-icon',e.resources.some(r=>r.type==='image')?'▧':e.resources.some(r=>r.type==='repo')?'⌘':'▤'),copy=el('span','lab-card-copy');copy.append(el('strong','',e.title),el('span','',e.summary||tr('查看实验记录')),el('small','',[e.model,e.version,e.testedAt].filter(Boolean).join(' · ')));b.append(icon,copy);results.append(b);}if(items.length>shown)results.append(btn(tr('再显示24项'),()=>{shown+=24;draw();}));
  }
  let shown=24;search.addEventListener('input',()=>{query=search.value;shown=24;draw();});content.append(search,toolbar,count,results);draw();layout.append(nav,content);host.append(layout);
 }
 function detail(e:LabExperiment){clear();view='detail';selected=e.id;title.textContent=e.title;const wrap=el('article','lab-detail');wrap.append(btn(tr('← 返回实验列表'),render),el('p','lab-description',e.summary||''));
  const tabs=el('div','lab-tabs'),area=el('section','lab-tab-content');tabs.setAttribute('role','tablist');let first:HTMLButtonElement|null=null;
  const show=(name:string)=>{stop();area.replaceChildren();for(const b of tabs.querySelectorAll('button'))b.setAttribute('aria-selected',String(b.dataset.tab===name));if(name===tr('作品')){if(!e.resources.length)area.append(el('p','',tr('暂未添加作品材料。')));for(const r of e.resources)resource(r,area);if(e.article)area.append(el('div','lab-prose',e.article));}
   if(name===tr('测试记录')){for(const[label,value]of[[tr('模型 / 版本'),[e.model,e.version].filter(Boolean).join(' ')],[tr('使用平台'),e.platform],[tr('测试日期'),e.testedAt],[tr('实验条件'),e.conditions],[tr('观察结果'),e.observations],[tr('限制与失败'),e.limitations]]){const block=el('section','lab-record');block.append(el('h3','',label),el('p','lab-prose',value||tr('未记录')));area.append(block);}}
   if(name===tr('提示词')){if(!e.prompt){area.append(el('p','',tr('这项实验尚未记录提示词。')));return;}const pre=el('pre','lab-prompt',e.prompt),status=el('p','lab-description');const copy=btn(tr('复制完整提示词'),()=>{void(async()=>{try{await navigator.clipboard.writeText(e.prompt!);status.textContent=tr('已复制完整提示词。');}catch{const input=el('textarea','lab-copy-fallback');input.value=e.prompt!;input.setAttribute('aria-label',tr('手动复制提示词'));area.append(input);input.focus();input.select();status.textContent=tr('请手动复制选中的提示词。');}})();});area.append(pre,copy,status);}
  };
  for(const t of[tr('作品'),tr('测试记录'),tr('提示词')]){const b=btn(t,()=>show(t),'lab-tab');b.dataset.tab=t;b.setAttribute('role','tab');tabs.append(b);first??=b;}first?.setAttribute('aria-selected','true');wrap.append(tabs,area);
  const permalink=appUrl(new URL('lab.html',appHome));permalink.searchParams.set('experiment',e.id);wrap.append(anchor(tr('独立实验页面 ↗'),permalink.href));host.append(wrap);show(tr('作品'));
 }
 function resource(r:LabResource,parent:HTMLElement){const box=el('section','lab-resource'),u=url(r.url);box.append(el('h3','',r.label));if(!u){box.append(el('p','',tr('资源地址不可用。')));parent.append(box);return;}
  if(r.type==='image'){const img=el('img','lab-image');img.src=u;img.alt=r.label;img.loading='lazy';img.addEventListener('click',()=>img.classList.toggle('is-zoomed'));img.addEventListener('error',()=>{img.hidden=true;box.append(el('p','',tr('图片暂时无法加载，可打开原始资源。')));});box.append(img);}
  if(r.type==='video'){const play=btn(tr('加载并播放视频'),()=>{play.disabled=true;const video=el('video','lab-video');video.src=u;video.controls=true;video.preload='none';video.playsInline=true;video.addEventListener('error',()=>box.append(el('p','',tr('视频暂时无法播放，请打开原始资源。'))));videos.push(video);box.append(video);void video.play().catch(()=>{play.disabled=false;play.textContent=tr('请使用播放器开始播放');});});box.append(play);}
  box.append(anchor(r.type==='repo'?tr('查看GitHub仓库 ↗'):r.type==='web'?tr('打开网页体验 ↗'):tr('打开原始资源 ↗'),u));parent.append(box);
 }
 const visibility=()=>{if(document.hidden)videos.forEach(v=>v.pause());};document.addEventListener('visibilitychange',visibility);
 return{open(id?:string,experiment?:string){floorId=catalog.floors.some(f=>f.id===id)?id!:catalog.floors[0]?.id??'';query='';filter='all';const e=experiment?catalog.experiments.find(e=>e.id===experiment&&e.status==='published'):null;if(e){floorId=e.floorId;detail(e);}else render();},reset(){stop();host.classList.remove('lab-browser');},dispose(){stop();document.removeEventListener('visibilitychange',visibility);},snapshot:()=>({floorId,view,selected,mediaCount:videos.length,playing:videos.filter(v=>!v.paused).length})};
}
