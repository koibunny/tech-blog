import './lab.css';
import {createLabBrowser} from './lab-panel';
import {labCatalog} from './lab-config';
const host=document.querySelector<HTMLElement>('#lab-page')!,title=document.querySelector<HTMLElement>('#lab-page-title')!,params=new URLSearchParams(location.search),browser=createLabBrowser(host,title);
const experiment=labCatalog.experiments.find(e=>e.id===params.get('experiment'));
const floor=experiment?.floorId??params.get('floor')??undefined;
browser.open(floor,params.get('experiment')??undefined);
const cottage=new URL('./',location.href);if(floor)cottage.searchParams.set('labFloor',floor);document.querySelector<HTMLAnchorElement>('#return-cottage')!.href=cottage.href;
window.addEventListener('pagehide',()=>browser.dispose());
