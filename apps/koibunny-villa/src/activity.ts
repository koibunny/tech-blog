export type ActivityKind='sit'|'eat'|'wash'|'sleep'|'stretch'|'fold'|'swing';
export interface ActivitySpec{kind:ActivityKind;anchor:[number,number,number];yaw:number;duration:number}
export interface ActivityPose{kind:ActivityKind|null;blend:number;time:number;phase:'idle'|'enter'|'perform'|'exit';spec:ActivitySpec|null;id:string|null}
export function createActivity(){
 let state:ActivityPose={kind:null,blend:0,time:0,phase:'idle',spec:null,id:null},exitStart=0,phaseTime=0;
 const reset=()=>{state={kind:null,blend:0,time:0,phase:'idle',spec:null,id:null};phaseTime=0;};
 const stop=()=>{if(state.phase==='idle'||state.phase==='exit')return;exitStart=state.blend;phaseTime=0;state.phase='exit';};
 return {start(id:string,spec:ActivitySpec){if(state.phase!=='idle')return false;state={kind:spec.kind,spec,id,blend:0,time:0,phase:'enter'};phaseTime=0;return true;},stop,reset,
  update(dt:number){const delta=Math.max(0,Math.min(.12,dt));if(state.phase==='idle')return;phaseTime+=delta;
   if(state.phase==='enter'){const t=Math.min(1,phaseTime/.85);state.blend=t*t*(3-2*t);if(t===1){state.phase='perform';phaseTime=0;}}
   else if(state.phase==='perform'){state.time+=delta;if(state.spec!.duration>0&&state.time>=state.spec!.duration)stop();}
   else{const t=Math.min(1,phaseTime/.65);state.blend=exitStart*(1-t*t*(3-2*t));if(t===1)reset();}
  },get active(){return state.phase!=='idle';},snapshot:():ActivityPose=>({...state,spec:state.spec?{...state.spec,anchor:[...state.spec.anchor]}:null})};
}
