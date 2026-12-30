export type Quality='clear'|'balanced'|'light';
export interface Preferences{quality:Quality;reducedMotion:boolean}
const key='koibunny-villa-preferences-v1';
export const profiles={clear:{scale:1,fps:45,idle:18,shadows:true,shadowSize:2048},balanced:{scale:.8,fps:30,idle:15,shadows:true,shadowSize:1024},light:{scale:.6,fps:30,idle:12,shadows:false,shadowSize:512}} as const;
export function createPreferences(){
 const defaults:Preferences={quality:'balanced',reducedMotion:matchMedia('(prefers-reduced-motion: reduce)').matches};let value={...defaults},saved=true;
 try{const raw=localStorage.getItem(key);if(raw){const p:unknown=JSON.parse(raw);if(p&&typeof p==='object'){const q=p as Record<string,unknown>;if(q.quality==='clear'||q.quality==='balanced'||q.quality==='light')value.quality=q.quality;if(typeof q.reducedMotion==='boolean')value.reducedMotion=q.reducedMotion;}}}catch{saved=false;}
 return {get value(){return {...value};},get profile(){return profiles[value.quality];},get saved(){return saved;},set(next:Preferences){value={...next};try{localStorage.setItem(key,JSON.stringify(value));saved=true;}catch{saved=false;}},reset(){this.set(defaults);}};
}
