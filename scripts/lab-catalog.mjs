import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
export const site=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
export const catalogPath=path.join(site,'data/ai-lab.json');
const id=/^[a-z0-9][a-z0-9-]{0,63}$/;
export function validateCatalog(c){
 if(!c||c.schemaVersion!==1||!Array.isArray(c.floors)||!Array.isArray(c.experiments))throw Error('内容结构或版本不正确');
 const b=c.building;if(!b||!['x','z','rotation','width','depth','storeyHeight'].every(k=>Number.isFinite(b[k])))throw Error('建筑坐标不正确');
 if(b.width!==12||b.depth!==10||b.storeyHeight!==3.6||Math.abs(b.x-32)>1||Math.abs(b.z-32)>1||b.rotation!==45)throw Error('请保留已经确认的建筑位置、尺寸与45°朝向');
 if(c.floors.filter(f=>f.enabled).length>12)throw Error('首版最多启用12层');
 const ids=new Set();for(const f of c.floors){if(!id.test(f.id)||ids.has(f.id)||!f.name?.trim()||typeof f.enabled!=='boolean'||!Number.isFinite(f.order)||!/^#[0-9a-f]{6}$/i.test(f.color)||!Array.isArray(f.exhibits)||f.exhibits.length!==3||f.exhibits.some(s=>typeof s!=='string'||s.length>16))throw Error('楼层ID、名称、排序、色值或三个展台名称不正确');ids.add(f.id);}
 const expIds=new Set();for(const e of c.experiments){if(!id.test(e.id)||expIds.has(e.id)||!e.title?.trim()||!ids.has(e.floorId)||!['draft','published','archived'].includes(e.status))throw Error('实验ID、标题、所属楼层或发布状态不正确');expIds.add(e.id);if(!Array.isArray(e.resources))throw Error('实验材料必须为列表');
  for(const r of e.resources){if(!['web','video','image','article','repo'].includes(r.type)||!r.label?.trim()||typeof r.url!=='string'||!r.url.trim()||!/^(https?:\/\/|\/(?!\/)|[a-z0-9_.-]+\/)/i.test(r.url)||/[\u0000-\u0020\\]/.test(r.url))throw Error('资源必须有名称及有效的http(s)或站内地址');}
  if(e.tags&&!Array.isArray(e.tags))throw Error('标签必须是列表');for(const k of ['summary','model','version','platform','testedAt','conditions','observations','limitations','prompt','article'])if(e[k]!==undefined&&typeof e[k]!=='string')throw Error('实验文字字段不正确：'+k);
 }
 return c;
}
export function readCatalog(){return validateCatalog(JSON.parse(fs.readFileSync(catalogPath,'utf8')));}
export function publicCatalog(c){validateCatalog(c);const floors=c.floors.filter(f=>f.enabled).sort((a,b)=>a.order-b.order||a.id.localeCompare(b.id));const ids=new Set(floors.map(f=>f.id));return{schemaVersion:1,building:c.building,floors,experiments:c.experiments.filter(e=>e.status==='published'&&ids.has(e.floorId))};}
export const catalogDigest=c=>createHash('sha256').update(JSON.stringify(c)).digest('hex');
export function prepareLab(){const c=publicCatalog(readCatalog()),dest=path.join(site,'apps/koibunny-villa/src/lab-catalog.generated.json');fs.writeFileSync(dest,JSON.stringify(c,null,2)+'\n','utf8');fs.writeFileSync(path.join(site,'apps/koibunny-villa/public/ai-lab-manifest.json'),JSON.stringify({schemaVersion:1,digest:catalogDigest(c),floors:c.floors.map(f=>f.id),experiments:c.experiments.map(e=>e.id)},null,2)+'\n','utf8');return c;}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){const c=prepareLab();console.log('AI lab prepared: '+c.floors.length+' floors, '+c.experiments.length+' published experiments');}
