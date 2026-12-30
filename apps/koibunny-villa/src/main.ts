import {initLanguage} from './i18n';
import './style.css';
initLanguage();
let game:ReturnType<typeof import('./game')['startGame']>|null=null;
let revision=0;
const loading=document.querySelector<HTMLElement>('#loading')!,fallback=document.querySelector<HTMLElement>('#fallback')!;let canvas=document.querySelector<HTMLCanvasElement>('#canvas')!;
function failed(){game?.dispose();game=null;loading.hidden=true;fallback.hidden=false;document.querySelector<HTMLElement>('.hud')!.hidden=true;document.querySelector<HTMLElement>('#welcome')!.hidden=true;}
async function start(){const token=++revision;fallback.hidden=true;loading.hidden=false;try{const [{startGame},{preloadBunnyAssets}]=await Promise.all([import('./game'),import('./avatar')]);await preloadBunnyAssets();if(token!==revision)return;game=startGame(canvas,failed);loading.hidden=true;document.querySelector<HTMLElement>('.hud')!.hidden=false;}catch(error){console.error('Villa initialization failed',error);game?.dispose();game=null;failed();}}
document.querySelector('#retry')!.addEventListener('click',()=>{game?.dispose();game=null;const fresh=canvas.cloneNode(false) as HTMLCanvasElement;canvas.replaceWith(fresh);canvas=fresh;void start();});
window.addEventListener('pagehide',()=>{revision++;game?.dispose();game=null;});
window.addEventListener('pageshow',e=>{if(e.persisted)void start();});
if(import.meta.env.DEV)window.__villaSnapshot=()=>game?.snapshot()??null;
void start();
