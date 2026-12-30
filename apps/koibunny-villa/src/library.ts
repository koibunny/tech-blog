import {tr} from './i18n';
export type LibraryKind='articles'|'projects'|'albums'|'videos'|'skills';
interface Entry{id:string;title:string;summary:string;date:string;url:string;html:string;tags:string[]}
interface Picture{src:string;thumb:string;alt:string;caption:string}
interface Album extends Entry{cover:string;images:Picture[]}
interface Film extends Entry{poster:string;media:string;external:string;duration:string}
interface Skill extends Entry{availability:string;repo:string;download:string}
interface Catalog{schemaVersion:1;siteBase:string;articles:Entry[];projects:Entry[];albums:Album[];videos:Film[];skills:Skill[]}
const names:Record<LibraryKind,string>={articles:tr('锦鲤兔的书架'),projects:tr('锦鲤兔的工作桌'),albums:tr('锦鲤兔的相册'),videos:tr('湖边放映室'),skills:tr('锦鲤兔的SKILL书架')};
const str=(v:unknown):string=>typeof v==='string'?v:'';
const obj=(v:unknown):Record<string,unknown>=>v&&typeof v==='object'&&!Array.isArray(v)?v as Record<string,unknown>:{};
function parseCatalog(value:unknown):Catalog{
 const c=obj(value);if(c.schemaVersion!==1)throw Error('内容清单版本不兼容');
 for(const k of ['articles','projects','albums','videos'])if(!Array.isArray(c[k]))throw Error('内容清单不完整');
 const entry=(v:unknown):Entry=>{const p=obj(v);if(!str(p.id)||!str(p.title)||!str(p.url))throw Error('内容条目缺少标题或链接');return {id:str(p.id),title:str(p.title),summary:str(p.summary),date:str(p.date),url:str(p.url),html:str(p.html),tags:Array.isArray(p.tags)?p.tags.filter((s):s is string=>typeof s==='string'):[]};};
 return {schemaVersion:1,siteBase:str(c.siteBase),skills:(Array.isArray(c.skills)?c.skills:[]).map(v=>{const p=obj(v);return {...entry(v),availability:str(p.availability),repo:str(p.repo),download:str(p.download)};}),articles:(c.articles as unknown[]).map(entry),projects:(c.projects as unknown[]).map(entry),albums:(c.albums as unknown[]).map(v=>{const p=obj(v);return {...entry(v),cover:str(p.cover),images:(Array.isArray(p.images)?p.images:[]).map(i=>{const im=obj(i);return {src:str(im.src),thumb:str(im.thumb),alt:str(im.alt),caption:str(im.caption)};})};}),videos:(c.videos as unknown[]).map(v=>{const p=obj(v);return {...entry(v),poster:str(p.poster),media:str(p.media),external:str(p.external),duration:str(p.duration)};})};
}
const appBase=new URL(import.meta.env.BASE_URL,document.baseURI);
const siteHome=new URL(document.querySelector<HTMLMetaElement>('meta[name="koibunny-site-base"]')?.content||'../../',document.baseURI);
function allowedURL(value:string,base:string|URL):string|null{if(!value)return null;try{const u=new URL(value,base);return u.protocol==='http:'||u.protocol==='https:'?u.href:null;}catch{return null;}}
const assetURL=(value:string,siteBase:string)=>value?allowedURL(value,value.startsWith('library/')?appBase:siteBase):null;
function element<K extends keyof HTMLElementTagNameMap>(tag:K,cls='',text=''):HTMLElementTagNameMap[K]{const e=document.createElement(tag);if(cls)e.className=cls;if(text)e.textContent=text;return e;}
function button(text:string,fn:()=>void,cls='library-button'){const b=element('button',cls,text);b.type='button';b.addEventListener('click',fn);return b;}
function link(text:string,url:string|null){const a=element('a','library-link',text);if(url){a.href=url;a.target='_blank';a.rel='noopener noreferrer';}else{a.removeAttribute('href');a.setAttribute('aria-disabled','true');}return a;}

// Build a new document fragment from a small HTML allowlist. No source node or event handler is inserted.
export function safeArticle(html:string,base:string):DocumentFragment{
 const template=document.createElement('template');template.innerHTML=html;const out=document.createDocumentFragment();
 const allowed=new Set(['P','DIV','SPAN','H1','H2','H3','H4','H5','H6','A','IMG','FIGURE','FIGCAPTION','UL','OL','LI','BLOCKQUOTE','PRE','CODE','STRONG','EM','B','I','S','DEL','HR','BR','TABLE','THEAD','TBODY','TFOOT','TR','TH','TD','SUP','SUB','DETAILS','SUMMARY']);
 const denied=new Set(['SCRIPT','STYLE','IFRAME','OBJECT','EMBED','SVG','MATH','FORM','INPUT','BUTTON','LINK','META','BASE','TEMPLATE','VIDEO','AUDIO']);
 function copy(node:Node,parent:Node){if(node.nodeType===Node.TEXT_NODE){parent.appendChild(document.createTextNode(node.textContent||''));return;}if(!(node instanceof HTMLElement)||denied.has(node.tagName))return;if(!allowed.has(node.tagName)){for(const child of [...node.childNodes])copy(child,parent);return;}
  const e=document.createElement(node.tagName.toLowerCase());const id=node.getAttribute('id');if(id)e.id='reader-'+id;
  if(node.tagName==='A'){const href=node.getAttribute('href')||'';if(href.startsWith('#')){e.setAttribute('href','#reader-'+href.slice(1));e.addEventListener('click',ev=>{ev.preventDefault();let anchor=href.slice(1);try{anchor=decodeURIComponent(anchor);}catch{/* Keep literal ID. */}document.getElementById('reader-'+anchor)?.scrollIntoView({block:'start'});});}else{const url=allowedURL(href,base);if(url){e.setAttribute('href',url);e.setAttribute('target','_blank');e.setAttribute('rel','noopener noreferrer');}}}
  if(node.tagName==='IMG'){const src=assetURL(node.getAttribute('src')||'',base);if(!src)return;e.setAttribute('src',src);e.setAttribute('alt',node.getAttribute('alt')||tr('文章配图'));e.setAttribute('loading','lazy');}
  if(node.tagName==='CODE'||node.tagName==='SPAN'||node.tagName==='PRE'){const cls=node.getAttribute('class')||'';if(/^[\w\- ]{1,160}$/.test(cls))e.className=cls;}
  if(node.tagName==='TH')e.setAttribute('scope','col');for(const c of [...node.childNodes])copy(c,e);parent.appendChild(e);
 }
 for(const n of [...template.content.childNodes])copy(n,out);return out;
}

export function createLibrary(dialog:HTMLDialogElement,title:HTMLElement,body:HTMLElement){
 let catalog:Catalog|null=null,controller:AbortController|null=null,revision=0,disposed=false,kind:LibraryKind|null=null,view='closed',loading=false,video:HTMLVideoElement|null=null,viewer:{album:Album;index:number;zoom:boolean}|null=null;
 let currentQuery='';
 const website=()=>catalog?.siteBase||siteHome.href;
 const original=(item:Entry)=>allowedURL(item.url,website());
 function cleanMedia(){if(video){const old=video;video=null;old.pause();old.removeAttribute('src');old.load();}viewer=null;}
 function reset(){revision++;controller?.abort();controller=null;cleanMedia();kind=null;view='closed';loading=false;currentQuery='';dialog.classList.remove('is-library');body.replaceChildren();}
 function shell(label:string,back?:()=>void){cleanMedia();body.replaceChildren();const wrap=element('div','library-browser');if(back)wrap.append(button('← '+label,back,'library-back'));body.append(wrap);return wrap;}
 function message(text:string){const p=element('p','library-message',text);p.setAttribute('role','status');return p;}
 function empty(kind:LibraryKind,wrap:HTMLElement){const text={articles:tr('文章内容待设置。'),projects:tr('项目内容待设置。'),albums:tr('相册内容待设置。'),videos:tr('视频内容待设置。'),skills:tr('SKILL 内容待设置。')}[kind];const box=element('div','empty');box.append(element('div','icon',kind==='videos'?'▷':kind==='albums'?'▧':'▤'),element('p','',text));wrap.append(box);}
 function card(item:Entry,open:()=>void,cover=''){const b=button('',open,'library-card');if(cover){const src=assetURL(cover,website());if(src){const img=element('img');img.src=src;img.alt=item.title;img.loading='lazy';b.append(img);}}const text=element('div','library-card-copy');text.append(element('small','',item.date),element('strong','',item.title),element('p','',item.summary));if(item.tags.length)text.append(element('span','library-tags',item.tags.join(' · ')));b.append(text);return b;}
 function list(){if(!catalog||!kind)return;const section=kind;view='list';title.textContent=names[section];const wrap=shell('');const items=catalog[section];
  if(!items.length){empty(section,wrap);return;}
  if(section==='articles'||section==='projects'||section==='skills'){
   const input=element('input','library-search');input.type='search';input.placeholder=section==='skills'?tr('搜索SKILL名称、用途或标签'):tr('找找想读的内容');input.setAttribute('aria-label',tr('搜索标题、摘要和标签'));input.value=currentQuery;
   const count=element('p','muted'),grid=element('div','library-list');const draw=()=>{currentQuery=input.value;const q=input.value.trim().toLocaleLowerCase();const found=(catalog![section] as Entry[]).filter(item=>(item.title+' '+item.summary+' '+item.tags.join(' ')).toLocaleLowerCase().includes(q));count.textContent=section==='skills'?tr('{0} 个SKILL',found.length):tr('{0} 篇{1}',found.length,section==='articles'?tr('文章'):tr('项目记录'));grid.replaceChildren();for(const item of found)grid.append(card(item,()=>section==='skills'?skillPage(item as Skill):read(item)));if(!found.length)grid.append(message(tr('没有找到相关内容，试试别的关键词。')));};input.addEventListener('input',draw);wrap.append(input,count,grid);draw();
  }else if(section==='albums'){const grid=element('div','library-grid');for(const a of catalog.albums)grid.append(card(a,()=>album(a),a.cover||a.images[0]?.thumb));wrap.append(grid);
  }else{const grid=element('div','library-grid');for(const film of catalog.videos){const c=card(film,()=>filmPage(film),film.poster);if(film.duration)c.append(element('small','library-duration',film.duration));grid.append(c);}wrap.append(grid);}
 }
 function read(item:Entry){view='article';title.textContent=item.title;const wrap=shell(tr('回到书架'),list);wrap.append(element('p','muted',item.date+' · '+item.tags.join(' / ')));const article=element('article','library-reader');article.append(safeArticle(item.html,original(item)||website()));wrap.append(article,link(tr('在网站打开原文 ↗'),original(item)));}
 function skillPage(item:Skill){view='skill';title.textContent=item.title;const wrap=shell(tr('全部SKILL'),list);wrap.append(element('p','muted',item.availability));const article=element('article','library-reader');article.append(safeArticle(item.html,original(item)||website()));wrap.append(article);if(item.repo)wrap.append(link(tr('查看技能源码 ↗'),allowedURL(item.repo,website())));if(item.download)wrap.append(link(tr('下载技能包 ↗'),allowedURL(item.download,website())));wrap.append(link(tr('在网站打开技能详情 ↗'),original(item)));}
 function album(a:Album){view='album';title.textContent=a.title;const wrap=shell(tr('全部相册'),list);wrap.append(element('p','library-summary',a.summary));if(!a.images.length){wrap.append(message(tr('这本相册暂时还没有图片。')));return;}const grid=element('div','library-grid picture-grid');a.images.forEach((p,i)=>{const b=button('',()=>picture(a,i),'library-picture');const src=assetURL(p.thumb||p.src,website());if(src){const img=element('img');img.src=src;img.alt=p.alt||a.title;img.loading='lazy';b.append(img);}b.append(element('span','',p.caption||tr('第 {0} 张',i+1)));grid.append(b);});wrap.append(grid,link(tr('在网站打开图集 ↗'),original(a)));}
 function picture(a:Album,index:number){view='picture';title.textContent=a.title;const wrap=shell(tr('回到这本相册'),()=>album(a));viewer={album:a,index,zoom:false};const stage=element('div','library-picture-stage');const image=element('img');image.alt=a.images[index].alt||a.title;const src=assetURL(a.images[index].src,website());if(src)image.src=src;
  const zoom=button('',()=>{if(!viewer)return;viewer.zoom=!viewer.zoom;stage.classList.toggle('zoomed',viewer.zoom);zoom.setAttribute('aria-pressed',String(viewer.zoom));},'library-zoom');zoom.setAttribute('aria-label',tr('切换图片放大'));zoom.setAttribute('aria-pressed','false');zoom.append(image);stage.append(zoom);image.addEventListener('error',()=>{if(view==='picture')stage.replaceChildren(message(tr('这张图片暂时没能打开，可以返回相册或查看原图。')));});
  const bar=element('div','library-pagination'),prev=button(tr('← 上一张'),()=>picture(a,index-1)),next=button(tr('下一张 →'),()=>picture(a,index+1));prev.disabled=index===0;next.disabled=index===a.images.length-1;bar.append(prev,element('span','',`${index+1} / ${a.images.length}`),next);wrap.append(stage,bar,element('p','library-caption',a.images[index].caption),link(tr('打开原图 ↗'),src));zoom.focus({preventScroll:true});
 }
 function filmPage(f:Film){view='film';title.textContent=f.title;const wrap=shell(tr('全部视频'),list);wrap.append(element('p','library-summary',f.summary));if(f.duration)wrap.append(element('p','muted',tr('片长 ')+f.duration));const src=assetURL(f.media,website()),external=allowedURL(f.external,website());
  if(src){const player=element('video','library-player');player.controls=true;player.preload='none';player.playsInline=true;const poster=assetURL(f.poster,website());if(poster)player.poster=poster;video=player;const state=message(tr('准备好了，点击播放再开始。'));const play=button(tr('▷ 播放视频'),()=>{if(video!==player)return;player.src=src;play.disabled=true;state.textContent=tr('正在打开视频…');void player.play().then(()=>{if(video===player)state.textContent='';}).catch(()=>{if(video===player){state.textContent=tr('请使用播放器的播放键继续。');play.disabled=false;}});},'library-play');player.addEventListener('error',()=>{if(video===player){state.textContent=tr('视频暂时没能播放，可以重试或打开原页面。');play.disabled=false;}});wrap.append(player,play,state);
  }else if(external){wrap.append(message(tr('这段视频由外部平台提供。')),link(tr('打开播放页面 ↗'),external));}else wrap.append(message(tr('视频文件还没有准备好。')));
  if(f.html){const description=element('div','library-reader');description.append(safeArticle(f.html,original(f)||website()));wrap.append(description);}wrap.append(link(tr('在网站打开原页面 ↗'),original(f)));
 }
 async function open(section:LibraryKind){reset();kind=section;view='loading';loading=true;dialog.classList.add('is-library');title.textContent=names[section];body.append(message(tr('正在从书架里找内容…')));const id=revision;controller=new AbortController();try{
   if(!catalog){const response=await fetch(new URL('cottage-content.json',appBase),{signal:controller.signal});if(!response.ok)throw Error(tr('内容暂时不可用（{0}）',response.status));const next=parseCatalog(await response.json());next.siteBase=new URL(next.siteBase||siteHome.href,siteHome).href;if(disposed||id!==revision)return;catalog=next;}
   if(disposed||id!==revision)return;loading=false;controller=null;list();
  }catch(error){if(disposed||id!==revision)return;loading=false;view='error';body.replaceChildren(message(error instanceof Error?error.message:tr('内容暂时没能打开')),button(tr('再试一次'),()=>void open(section)));}
 }
 const key=(e:KeyboardEvent)=>{if(!dialog.open||!viewer||!['ArrowLeft','ArrowRight'].includes(e.key)||e.target instanceof HTMLInputElement)return;const next=viewer.index+(e.key==='ArrowLeft'?-1:1);if(next<0||next>=viewer.album.images.length)return;e.preventDefault();picture(viewer.album,next);};
 const closed=()=>{if(!dialog.open)reset();};const visibility=()=>{if(document.hidden)video?.pause();};dialog.addEventListener('close',closed);dialog.addEventListener('keydown',key);document.addEventListener('visibilitychange',visibility);
 return {open,reset,dispose(){disposed=true;reset();dialog.removeEventListener('close',closed);dialog.removeEventListener('keydown',key);document.removeEventListener('visibilitychange',visibility);},snapshot:()=>({kind,view,loading,counts:catalog?{skills:catalog.skills.length,articles:catalog.articles.length,projects:catalog.projects.length,albums:catalog.albums.length,videos:catalog.videos.length}:null,picture:viewer?{index:viewer.index,count:viewer.album.images.length,zoom:viewer.zoom}:null,video:video?{paused:video.paused,time:video.currentTime,src:video.currentSrc||video.getAttribute('src')||'',readyState:video.readyState}:null})};
}
