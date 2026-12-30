import {tr} from './i18n';
import * as T from 'three'
import './journal.css'

const trips=[
 {id:'salon',name:tr('星灯回响'),place:tr('临湖客厅'),rule:tr('记住亮灯的顺序，依次点亮四盏彩灯。'),unit:tr('次失误')},
 {id:'camp',name:tr('花间寻蝶'),place:tr('前院露营'),rule:tr('看准图案，找出六只指定的蝴蝶。'),unit:tr('次失误')},
 {id:'bridge',name:tr('锦鲤投喂'),place:tr('锦鲤小桥'),rule:tr('在金色区域撒鱼食，五次里投准三次。'),unit:tr('次命中')}
] as const
type Trip=typeof trips[number]
type Id=Trip['id']
type Records=Partial<Record<Id,number>>
const key='koibunny-lakeside-journal-v1'
const hues=['#ff744e','#ffbd39','#23c5ad','#ae8bf5']
const colors=[tr('珊瑚红'),tr('琥珀黄'),tr('薄荷绿'),tr('紫藤色')]
const marks=['♥','★','◆','☾']
const symbols=[tr('爱心'),tr('星星'),tr('菱形'),tr('月亮')]
const medal=(i:number)=>`<svg viewBox="0 0 48 48" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">${[
 '<path d="M24 5l5 12 14 2-10 10 2 14-11-7-12 7 3-14L5 19l14-2z"/><path d="M19 25h.1m9.9 0h.1M22 29q2 2 4 0"/>',
 '<path d="M24 25C19 5 1 0 6 16q2 7 9 9C1 38 19 46 24 28c5 18 23 10 9-3q7-2 9-9C47 0 29 5 24 25ZM19 7q5 3 5 13 0-10 5-13"/>',
 '<path d="M5 24Q18 4 35 21l8-7-1 10 1 10-8-7Q18 44 5 24ZM17 15q7 9 0 18M12 23h.2M23 18l3-6 6 8M9 11h.2M5 6h.2"/>'
 ][i]}</svg>`

function load(){
 const records:Records={}
 try{
  const data=JSON.parse(localStorage.getItem(key)??'{}')
  for(const t of trips){
   const n=data?.[t.id]
   if(Number.isSafeInteger(n)&&n>=0&&(t.id!=='bridge'||n>=3&&n<=5))records[t.id]=n
  }
 }catch{/* Storage is optional. */}
 return records
}
const random=(n:number)=>Math.floor(Math.random()*n)
function different(prev:number){return (prev+1+random(3))%4}
function shuffled(){
 const a=[0,1,2,3]
 for(let i=3;i>0;i--){const j=random(i+1);[a[i],a[j]]=[a[j],a[i]]}
 return a
}
function butterfly(i:number){
 return `<svg class="butterfly" aria-hidden="true" viewBox="0 0 84 72" style="--hue:${hues[i]}">
 ${[1,-1].map(s=>`<g transform="translate(42 36) scale(${s} 1)"><g class="wing">
 <path d="M1 1C11-23 36-39 38-24 41-10 30 1 21 3 39 17 18 40 5 17Z" fill="var(--hue)" stroke="#553046" stroke-width="3"/>
 <path d="M10-2Q23-20 31-21M11 9l7 10" stroke="#ffefc3" stroke-width="5" stroke-linecap="round"/>
 <circle cx="29" cy="-10" r="3" fill="#fff"/></g></g>`).join('')}
 <path d="M35 16q7 3 7 13 0-10 7-13" stroke="#563049" stroke-width="2" fill="none"/>
 <rect x="39" y="26" width="6" height="28" rx="3" fill="#4f2c40"/></svg>`
}

type JournalOptions={
 open:(title:string,html:string)=>void
 panel:HTMLDialogElement
 body:HTMLElement
 arrive:(spot:string,festival?:boolean)=>void
 sprinkle:(index:number)=>void
 fish:()=>number[][]
}
export function createJournal({open,panel,body,arrive,fish,sprinkle}:JournalOptions){
 const book=document.querySelector<HTMLButtonElement>('#journal')!
 const stage=document.createElement('section')
 stage.id='lake-game';stage.hidden=true;stage.setAttribute('aria-label',tr('湖畔挑战'))
 document.body.append(stage)
 const records=load()
 let saved=true
 let total=Object.keys(records).length
 const count=()=>total
 function refresh(){
  book.innerHTML=`<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M6 3h14v18H6a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3ZM3 18q0-3 3-3h14M8 3v12M12 7h5m-5 3h3"/></svg>${tr('湖畔手账')} <b>${count()}/3</b>`
 }
 refresh()
 let trip:Trip|null=null,round=0,step=0,mistakes=0,score=0,goal=0,order:number[]=[],slots:number[]=[]
 let time=0,timer=0,phase:'show'|'play'|'pause'='play',flash=-1,wait=0
 let controls:HTMLButtonElement[]=[],message:HTMLElement,status:HTMLElement,slider:HTMLElement,target:HTMLElement
 const p=new T.Vector3()
 function leave(){
  trip=null;stage.hidden=true;stage.replaceChildren();document.body.classList.remove('playing')
  book.focus({preventScroll:true})
 }
 function showBook(){
  if(trip)leave()
  open(tr('湖畔手账'),`<p class="journal-intro">${tr('收集三枚印章，解锁东岸码头的祈愿灯会。')}</p>
  <div class="trip-list">${trips.map((t,i)=>`<button type="button" data-trip="${t.id}" class="${records[t.id]!==undefined?'stamped':''}">
   <img src="./library/stop-${t.id}.webp" alt=""><span><small>${t.place}</small><strong>${t.name}</strong><span>${t.rule}</span></span>
   <span class="stamp">${medal(i)}<small>${records[t.id]===undefined?tr('去挑战'):tr('最佳 {0} {1}',records[t.id],t.unit)}</small></span>
  </button>`).join('')}</div>
  <button id="festival" class="lake-primary" ${count()<3?'disabled':''}>${count()<3?tr('祈愿灯会 · {0} / 3 枚印章',count()):tr('前往码头看灯会 →')}</button>
  <p class="journal-foot">${saved?tr('印章和最佳成绩保存在此浏览器中。'):tr('浏览器无法存档，进度仅在本次游玩中保留。')}</p>`)
  panel.classList.add('journal-panel')
  body.querySelectorAll<HTMLButtonElement>('[data-trip]').forEach(b=>b.onclick=()=>start(b.dataset.trip!))
  body.querySelector<HTMLButtonElement>('#festival')!.onclick=()=>{if(count()===3)arrive('pier',true)}
 }
 function finish(){
  const t=trip!
  const won=t.id!=='bridge'||score>=3,prior=records[t.id],best=t.id==='bridge'?score:mistakes
  if(won&&(prior===undefined||(t.id==='bridge'?best>prior:best<prior))){
   records[t.id]=best;total=Object.keys(records).length
   try{localStorage.setItem(key,JSON.stringify(records));saved=true}catch{saved=false}
   refresh()
  }
  leave()
  const next=trips.find(o=>records[o.id]===undefined)
  open(won?prior===undefined?tr('收到了新印章！'):tr('挑战完成'):tr('差一点就喂到了'),
   `<div class="trip-result"><span class="stamp">${medal(trips.indexOf(t))}</span>
    <strong>${t.name} · ${best} ${t.unit}</strong>
    <p>${!won?tr('等滑块进入金色区域再投喂，命中三次即可盖章。'):next?tr('手账已集齐 {0} / 3 枚，下一站去{1}。',count(),next.place):tr('三枚印章已集齐，锦鲤兔在码头等你看灯。')}</p>
    <button class="lake-primary" data-continue>${!won?tr('再试一次'):next?tr('继续 · ')+next.name:tr('去看祈愿灯会')}</button>
    ${won?`<button data-replay>${tr('再玩一次')}</button>`:''}<button data-book>${tr('打开手账')}</button></div>`)
  panel.classList.add('journal-panel')
  body.querySelector<HTMLButtonElement>('[data-continue]')!.onclick=()=>!won?start(t.id):next?start(next.id):arrive('pier',true)
  const again=body.querySelector<HTMLButtonElement>('[data-replay]')
  if(again)again.onclick=()=>start(t.id)
  body.querySelector<HTMLButtonElement>('[data-book]')!.onclick=showBook
 }
 function start(id:string){
  trip=trips.find(t=>t.id===id)??null
  if(!trip)return
  arrive(id);round=step=mistakes=time=score=wait=timer=0;phase='play';flash=-1
  document.body.classList.add('playing')
  stage.hidden=false
  stage.innerHTML=`<div class="lake-top"><div>${medal(trips.indexOf(trip))}<b>${trip.name}</b><span id="lake-score"></span></div><button class="lake-exit" aria-label="${tr('退出挑战')}">${tr('退出 ×')}</button></div>
   <div class="lake-tip" role="status"></div><div class="lake-field"></div>
   <div class="lake-bottom">${id==='salon'?`<button data-repeat>${tr('重看灯序')}</button>`:id==='bridge'?`<div class="cast-track"><i></i><b></b></div><button data-cast>${tr('撒鱼食')}</button>`:tr('找出六只蝴蝶 · 形状和颜色都相同')}</div>`
  stage.querySelector<HTMLButtonElement>('.lake-exit')!.onclick=leave
  message=stage.querySelector('.lake-tip')!;status=stage.querySelector('#lake-score')!
  const field=stage.querySelector<HTMLElement>('.lake-field')!
  if(id==='bridge'){
   field.innerHTML=`<button class="fish-aim" aria-label="${tr('向标记的锦鲤投喂')}"></button>`
   target=field.querySelector('button')!;slider=stage.querySelector('.cast-track b')!
   const cast=stage.querySelector<HTMLButtonElement>('[data-cast]')!
   cast.onclick=target.onclick=()=>choose(0)
   cast.focus()
   setCast()
  }else{
   field.innerHTML=Array.from({length:4},(_,i)=>`<button class="${id==='salon'?'star-lamp':'moth'}" data-index="${i}"></button>`).join('')
   controls=Array.from(field.querySelectorAll('button'))
   controls.forEach((b,i)=>{b.onclick=()=>choose(i)})
   if(id==='salon'){
    controls.forEach((b,i)=>{
     b.style.setProperty('--hue',hues[i]);b.style.setProperty('--cord',i===0||i===3?'42%':'53%')
     b.style.left=(14+24*i)+'%';b.innerHTML='<span>'+marks[i]+'</span><small>'+(i+1)+'</small>'
     b.setAttribute('aria-label',colors[i]+symbols[i]+tr('灯 ')+(i+1))
    })
    stage.querySelector<HTMLButtonElement>('[data-repeat]')!.onclick=()=>{if(phase==='play'){mistakes++;sequence(false)}}
    sequence(true)
   }else{goal=random(4);setButterflies()}
   controls[0].focus({preventScroll:true})
  }
 }
 function light(n:number){
  if(n===flash)return
  flash=n;controls.forEach((b,i)=>b.classList.toggle('lit',i===n))
 }
 function sequence(fresh:boolean){
  if(fresh){order=[random(4)];while(order.length<3+round)order.push(different(order.at(-1)!))}
  phase='show';step=timer=0;light(-1)
  status.textContent=tr('第 {0} / 3 轮',round+1)
  message.textContent=tr('记住亮灯顺序 · 共 {0} 下',order.length)
  stage.querySelector<HTMLButtonElement>('[data-repeat]')!.disabled=true
 }
 function setButterflies(){
  slots=shuffled();phase='play'
  status.textContent=step+tr(' / 6 只')
  message.innerHTML=tr('找到 ')+'<span style="color:'+hues[goal]+'">'+marks[goal]+'</span> '+colors[goal]+symbols[goal]+tr('蝶')
  controls.forEach((b,i)=>{
   const n=slots[i];b.innerHTML=butterfly(n)+'<b>'+marks[n]+'</b>'
   b.setAttribute('aria-label',colors[n]+symbols[n]+tr('蝶'))
  })
 }
 function setCast(){
  timer=0;goal=-1;phase='play'
  status.textContent=tr('命中 {0} · 还剩 {1} 次',score,5-step)
  message.textContent=tr('滑块进入金色区域时，点击撒鱼食')
  const center=30+random(41),width=32-3*step
  const zone=stage.querySelector<HTMLElement>('.cast-track i')!
  zone.style.left=(center-width/2)+'%';zone.style.width=width+'%'
  slider.style.left='0%';slider.dataset.hit='false'
 }
 function choose(i:number){
  if(!trip||phase!=='play'||(trip.id==='bridge'&&goal<0))return
  if(trip.id==='salon'){
   light(i);wait=.26
   if(i!==order[step]){
    mistakes++;phase='pause';wait=.95;message.textContent=tr('顺序不对，再看一遍吧');return
   }
   step++;message.textContent=tr('按顺序点灯 · ')+step+' / '+order.length
   if(step===order.length){phase='pause';wait=.74;message.textContent=tr('全点亮了！')}
  }else if(trip.id==='camp'){
   if(slots[i]!==goal){
    mistakes++;message.textContent=tr('这只不同哦，找 ')+marks[goal]+' '+colors[goal]+symbols[goal]+tr('蝶');return
   }
   step++;status.textContent=step+tr(' / 6 只');phase='pause';wait=.56
   message.textContent=tr('找到啦！');controls[i].classList.add('found')
  }else{
   const hit=slider.dataset.hit==='true'
   if(hit){score++;if(goal>=0)sprinkle(goal)}
   step++;status.textContent=tr('命中 {0} · 还剩 {1} 次',score,5-step)
   phase='pause';wait=.85;target.classList.toggle('fed',hit)
   message.textContent=hit?tr('吃到啦！'):tr('偏了一点，等下一个时机')
  }
 }
 function tick(dt:number,camera:T.Camera,soft:boolean){
  if(!trip)return
  if(stage.classList.contains('calm')!==soft)stage.classList.toggle('calm',soft)
  time+=dt;timer+=dt;wait-=dt
  if(phase==='pause'&&wait<=0){
   if(trip.id==='salon'){
    const ok=step===order.length
    if(ok&&++round===3)return finish()
    sequence(ok)
   }else if(trip.id==='camp'){
    if(step===6)return finish()
    controls.forEach(b=>b.classList.remove('found'));goal=different(goal);setButterflies()
   }else{
    if(step===5)return finish()
    target.classList.remove('fed');setCast()
   }
  }
  if(trip.id==='salon'){
   if(phase==='show'){
    const t=(timer-.65)/.88,n=Math.floor(t)
    if(n>=order.length){
     phase='play';light(-1);message.textContent=tr('轮到你了，按顺序点灯')
     stage.querySelector<HTMLButtonElement>('[data-repeat]')!.disabled=false
    }else light(n>=0&&t-n<.68?order[n]:-1)
   }else if(wait<=0)light(-1)
  }else if(trip.id==='camp'){
   controls.forEach((b,i)=>{
    const t=soft?0:time*(.65+step*.1)+i*1.6
    b.style.left=((i%2?73:27)+Math.sin(t)*11)+'%'
    b.style.top=((i<2?37:66)+Math.sin(1.29*t)*6)+'%'
   })
  }else{
   const fishAt=fish().map(point=>{
    p.fromArray(point).project(camera)
    return {x:(p.x+1)*50,y:(1-p.y)*50}
   })
   const visible=({x,y}:{x:number,y:number})=>x>10&&x<90&&y>23&&y<67
   if(goal<0||!visible(fishAt[goal])){
    const choices=fishAt.map((_,i)=>i).filter(i=>visible(fishAt[i]))
    goal=choices[(step*3)%choices.length]??0
   }
   target.style.left=fishAt[goal].x+'%';target.style.top=fishAt[goal].y+'%'
   if(phase==='play'){
    const x=100*(1-Math.abs(1-timer*(soft?.64:.85+step*.105)%2))
    const zone=slider.previousElementSibling as HTMLElement,low=parseFloat(zone.style.left)
    slider.style.left=x+'%';slider.dataset.hit=String(x>=low&&x<=low+parseFloat(zone.style.width))
   }
  }
 }
 function keydown(e:KeyboardEvent){
  if(!trip||e.repeat)return
  if(e.key==='Escape'){e.preventDefault();leave()}
  else if(trip.id==='bridge'&&e.code==='Space'){e.preventDefault();choose(0)}
  else if(trip.id!=='bridge'&&/^[1-4]$/.test(e.key)){e.preventDefault();choose(Number(e.key)-1)}
 }
 book.onclick=showBook;document.addEventListener('keydown',keydown)
 return {start,tick,showBook,get active(){return !!trip},get festival(){return count()===3},
  action(id:string){return trips.find(t=>t.id===id)?.name},
  dispose(){if(trip)leave();book.onclick=null;stage.remove();document.removeEventListener('keydown',keydown)}}
}
