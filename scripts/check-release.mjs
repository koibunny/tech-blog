import fs from 'node:fs';
import path from 'node:path';
import {readCatalog,publicCatalog,catalogDigest} from './lab-catalog.mjs';
const output = path.resolve(process.argv[2] || 'public');
const catalog = JSON.parse(fs.readFileSync(path.join(output, 'index.json'), 'utf8'));
if (catalog.schemaVersion !== 1) throw Error('Shared catalog schema is missing');
for (const kind of ['articles', 'projects', 'skills', 'albums', 'videos']) if (!Array.isArray(catalog[kind])) throw Error('Missing collection: ' + kind);
const files = [];
function collect(dir) { for (const entry of fs.readdirSync(dir, { withFileTypes: true })) { const file = path.join(dir, entry.name); if (entry.isDirectory()) collect(file); else files.push(file); } }
collect(output);
const failures = [];
for (const file of files) {
  if (!/\.(?:html|json|css|js|xml|txt)$/.test(file)) continue;
  const content = fs.readFileSync(file, 'utf8');
  if (/https?:\/\/(?:localhost|127\.0\.0\.1)(?::\d+)?(?:\/|["'])/i.test(content)) failures.push('Local preview address: ' + path.relative(output, file));
  if (file.includes(path.join('play', 'koibunny-villa')) && /[A-Z]:[\\/](?:Users|codex-project)/i.test(content)) failures.push('Machine path: ' + path.relative(output, file));
}
const game = path.join(output, 'play/koibunny-villa');
const labManifest=path.join(game,'ai-lab-manifest.json');
if(!fs.existsSync(path.join(game,'lab.html'))||!fs.existsSync(labManifest))failures.push('Missing AI lab standalone page or manifest');
else{const m=JSON.parse(fs.readFileSync(labManifest,'utf8')),expected=publicCatalog(readCatalog());if(m.digest!==catalogDigest(expected)||JSON.stringify(m.floors)!==JSON.stringify(expected.floors.map(f=>f.id))||JSON.stringify(m.experiments)!==JSON.stringify(expected.experiments.map(e=>e.id)))failures.push('AI lab source and runtime snapshot differ');}
for (const file of ['index.html', 'models/koibunny-33-game.glb','models/bunny-33-v1.bin', 'art/lakeside-panorama-v1.webp','models/salon.glb',...['bed','bedside','bench','books','desk','easel','flowers','foyer','island','kitchen','table','tea'].map(name=>'models/'+name+'.glb'),...['salon','dining','kitchen','patio','counter','foyer','study','balcony','bedroom','atelier','arbor','swing','veranda','bridge','garden'].map(name=>'library/stop-'+name+'.webp'), 'art/home-reference.webp', 'cottage-content.json']) if (!fs.existsSync(path.join(game, file))) failures.push('Missing villa runtime file: ' + file);
const cottageContentPath = path.join(game, 'cottage-content.json');
if (fs.existsSync(cottageContentPath)) {
  const cottageContent = JSON.parse(fs.readFileSync(cottageContentPath, 'utf8'));
  if (cottageContent.schemaVersion !== 1 || cottageContent.contentStatus !== 'awaiting-selection') failures.push('Cottage content has not been explicitly selected');
  for (const kind of ['articles', 'projects', 'skills', 'albums', 'videos']) if (!Array.isArray(cottageContent[kind]) || cottageContent[kind].length !== 0) failures.push('Unselected cottage content: ' + kind);
}
for (const forbidden of ['character.html', 'review.html', 'library/catalog.json','qa-video.mp4']) if (fs.existsSync(path.join(game, forbidden))) failures.push('Development or duplicate content shipped: ' + forbidden);
const home = fs.readFileSync(path.join(output, 'index.html'), 'utf8');
const order = ['home', 'about-koibunny', 'koibunny-cottage', 'explore-content', 'latest-notes', 'category-strip', 'selected-work'];
let previous = -1;
for (const token of order) { const attribute = token === 'category-strip' ? 'class' : 'id'; const match = new RegExp(`\\b${attribute}=["']?${token}(?:["'\\s>])`).exec(home); const at = match?.index ?? -1; if (at <= previous) failures.push('Homepage order: ' + token); previous = at; }
if (failures.length) throw Error(failures.join('\n'));
console.log(JSON.stringify({ status: 'passed', files: files.length, counts: Object.fromEntries(['articles', 'projects', 'skills', 'albums', 'videos'].map(k => [k, catalog[k].length])) }));
