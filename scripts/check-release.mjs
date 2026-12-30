import fs from 'node:fs';
import path from 'node:path';
import {gunzipSync} from 'node:zlib';
import {readCatalog,publicCatalog,catalogDigest} from './lab-catalog.mjs';
const output = path.resolve(process.argv[2] || 'public');
const catalog = JSON.parse(fs.readFileSync(path.join(output, 'index.json'), 'utf8'));
if (catalog.schemaVersion !== 1) throw Error('Shared catalog schema is missing');
for (const kind of ['articles', 'projects', 'skills', 'albums', 'videos']) if (!Array.isArray(catalog[kind])) throw Error('Missing collection: ' + kind);
const files = [];
function collect(dir) { for (const entry of fs.readdirSync(dir, { withFileTypes: true })) { const file = path.join(dir, entry.name); if (entry.isDirectory()) collect(file); else files.push(file); } }
collect(output);
const failures = [];
// Audit the actual upload, including assets copied directly from static/.
const fontFile = /\.(?:woff2?|[ot]tf|[ot]tc|eot|pfa|pfb|dfont)$/i;
const webFont = /@font-face\b|new\s+FontFace\s*\(|data:(?:font\/|application\/(?:x-)?(?:font|vnd\.ms-fontobject))|fonts\.(?:googleapis|gstatic)\.com|(?:use|p)\.typekit\.net|\bas\s*=\s*["']?font\b/i;
for (const file of files) {
  if (fontFile.test(file)) failures.push('Unreviewed font file: ' + path.relative(output, file));
  if (!/\.(?:html|json|css|m?js|svg|xml|txt)$/i.test(file)) continue;
  const content = fs.readFileSync(file, 'utf8');
  // A tutorial can legitimately discuss @font-face in a code sample.
  const markup = /\.html$/i.test(file) ? content.replace(/<code\b[^>]*>[\s\S]*?<\/code>/gi, '') : content;
  if (/\.(?:css|m?js|html|svg)$/i.test(file) && webFont.test(markup))
    failures.push('Review web font source: ' + path.relative(output, file));
  if (/https?:\/\/(?:localhost|127\.0\.0\.1)(?::\d+)?(?:\/|["'])/i.test(content)) failures.push('Local preview address: ' + path.relative(output, file));
  if (file.includes(path.join('play', 'koibunny-villa')) && /[A-Z]:[\\/](?:Users|codex-project)/i.test(content)) failures.push('Machine path: ' + path.relative(output, file));
}
const game = path.join(output, 'play/koibunny-villa');
const notices = 'THIRD-PARTY-NOTICES.txt';
const app = new URL('../apps/koibunny-villa/', import.meta.url);
const packages = JSON.parse(fs.readFileSync(new URL('package-lock.json',app),'utf8')).packages;
const licenseText = fs.readFileSync(new URL('public/' + notices,app),'utf8').replaceAll('\r\n','\n');
if (fs.readFileSync(path.join(game,notices),'utf8').replaceAll('\r\n','\n') !== licenseText)
  failures.push('Third-party notices differ from the app source');
for (const name of [...Object.keys(packages[''].dependencies), 'vite']) {
  const title = (name === 'three' ? 'three.js' : name) + ' ' + packages['node_modules/' + name].version;
  if (!licenseText.toLowerCase().includes(title.toLowerCase())) failures.push('Review third-party notices for ' + title);
}
for (const marker of ['three.js authors', 'VoidZero Inc.', 'Mapbox', 'Brandon Jones', 'Permission is hereby granted', 'ISC License'])
  if (!licenseText.includes(marker)) failures.push('Incomplete third-party notice: ' + marker);
// When dependencies are installed (including CI), verify the full upstream texts.
for (const file of ['three/LICENSE', 'vite/LICENSE.md']) {
  const source = new URL('node_modules/' + file, app);
  if (!fs.existsSync(source)) continue;
  const upstream = fs.readFileSync(source,'utf8').replaceAll('\r\n','\n');
  const license = file.startsWith('vite/')
    ? upstream.split('# Licenses of bundled dependencies')[0].split('under the MIT license:')[1]
    : upstream;
  if (!license?.trim() || !licenseText.includes(license.trim())) failures.push('Review license changes: ' + file);
}
const labManifest=path.join(game,'ai-lab-manifest.json');
if(!fs.existsSync(path.join(game,'lab.html'))||!fs.existsSync(labManifest))failures.push('Missing AI lab standalone page or manifest');
else{const m=JSON.parse(fs.readFileSync(labManifest,'utf8')),expected=publicCatalog(readCatalog());if(m.digest!==catalogDigest(expected)||JSON.stringify(m.floors)!==JSON.stringify(expected.floors.map(f=>f.id))||JSON.stringify(m.experiments)!==JSON.stringify(expected.experiments.map(e=>e.id)))failures.push('AI lab source and runtime snapshot differ');}
for (const file of ['index.html', 'art/lakeside-panorama-v1.webp','models/salon.glb','models/villa.glb',...['bed','bedside','bench','books','desk','easel','flowers','foyer','island','kitchen','table','tea'].map(name=>'models/'+name+'.glb'),...['salon','dining','kitchen','patio','counter','foyer','study','balcony','bedroom','atelier','arbor','swing','veranda','bridge','garden'].map(name=>'library/stop-'+name+'.webp'), 'art/home-reference.webp', 'cottage-content.json']) if (!fs.existsSync(path.join(game, file))) failures.push('Missing villa runtime file: ' + file);
// Validate both paths. A stale compressed file would otherwise silently mask an updated GLB.
function avatarData(bytes) {
  const end=20+bytes.readUInt32LE(12);
  if(bytes.toString('ascii',0,4)!=='glTF'||bytes.readUInt32LE(8)!==bytes.length) throw Error('Invalid avatar GLB');
  const doc=JSON.parse(bytes.subarray(20,end));
  const clips=new Set(doc.animations.map(a=>a.name));
  for(const name of ['Idle','Walk','Trot','Wave','Sit','Eat','Sleep','Stretch','Wash','Fold','Swing']){
    if(!clips.has(name))failures.push('Missing villa animation: '+name);
  }
  const bones=new Set(doc.skins[0].joints.map(i=>doc.nodes[i].name));
  for(const name of ['EarMidL','EarMidR','CalfVolumeL','CalfVolumeR','EyelidL','EyelidR','Badge']){
    if(!bones.has(name))failures.push('Missing villa joint: '+name);
  }
  return doc.bufferViews.filter((_,i)=>i!==doc.images[0].bufferView).map(v=>{
    const start=end+8+(v.byteOffset||0);
    return bytes.subarray(start,start+v.byteLength);
  });
}
const raw=avatarData(fs.readFileSync(path.join(game,'models/koibunny-33-game-v2.glb')));
const packed=avatarData(gunzipSync(fs.readFileSync(path.join(game,'models/bunny-33-v2.bin'))));
if(raw.length!==packed.length||!raw.every((v,i)=>v.equals(packed[i])))failures.push('Villa avatar variants disagree');
if(!fs.readFileSync(path.join(game,'index.html'),'utf8').includes('bunny-33-v2.bin'))failures.push('Stale avatar preload');
const cottageContentPath = path.join(game, 'cottage-content.json');
if (fs.existsSync(cottageContentPath)) {
  const cottageContent = JSON.parse(fs.readFileSync(cottageContentPath, 'utf8'));
  if (cottageContent.schemaVersion !== 1 || cottageContent.contentStatus !== 'awaiting-selection') failures.push('Cottage content has not been explicitly selected');
  for (const kind of ['articles', 'projects', 'skills', 'albums', 'videos']) if (!Array.isArray(cottageContent[kind]) || cottageContent[kind].length !== 0) failures.push('Unselected cottage content: ' + kind);
}
for (const forbidden of ['character.html', 'review.html', 'library/catalog.json','qa-video.mp4']) if (fs.existsSync(path.join(game, forbidden))) failures.push('Development or duplicate content shipped: ' + forbidden);
const home = fs.readFileSync(path.join(output, 'index.html'), 'utf8');
if (!home.includes('/play/koibunny-villa/' + notices)) failures.push('Missing third-party notices link');
for (const legacy of ['images/og-default.png','images/cottage/rabbit-door.png','images/cottage/villa-garden.png']) {
  if (fs.existsSync(path.join(output, legacy))) failures.push('Legacy image in release: ' + legacy);
}
const games = JSON.parse(fs.readFileSync(new URL('../data/games.json', import.meta.url), 'utf8'));
for (const {id} of games) {
  for (const file of ['cover.webp', 'preview.mp4']) {
    const asset = `games/${id}/${file}`;
    if (!home.includes('/' + asset) || !fs.statSync(path.join(output, asset), {throwIfNoEntry: false})?.size) {
      failures.push('Missing homepage game asset: ' + asset);
    }
  }
}
// CSS background references aren't included in the HTML link checks.
const margin = path.join(output, 'icons', 'cream-margin.svg');
if (!fs.existsSync(margin) || !fs.readFileSync(margin, 'utf8').includes('href="#carrot"')) {
  failures.push('Missing homepage carrot artwork');
}
const order = ['home', 'about-koibunny', 'koibunny-cottage', ...(games.length ? ['games'] : []), 'explore-content', 'latest-notes', 'selected-work', 'category-strip'];
for (const file of ['index.html', 'en/index.html', 'ja/index.html']) {
  const page = file === 'index.html' ? home : fs.readFileSync(path.join(output, file), 'utf8');
  const sheet = page.match(/\/(css\/cream-home[\w.-]*\.css)\b/)?.[1];
  if (!sheet || !fs.existsSync(path.join(output, sheet)) ||
      !fs.readFileSync(path.join(output, sheet), 'utf8').includes('../icons/cream-margin.svg')) {
    failures.push(file + ': missing homepage background stylesheet or artwork reference');
  }
  for (const spot of ['camp', 'salon', 'bridge', 'pier']) {
    for (const attribute of ['data-map-stop', 'data-destination']) {
      if (!new RegExp(`\\b${attribute}=["']?${spot}(?:["'\\s>])`).test(page)) {
        failures.push(file + ': missing ' + attribute + ' for ' + spot);
      }
    }
  }
  let previous = -1;
  for (const token of order) {
    const attribute = token === 'category-strip' ? 'class' : 'id';
    const match = new RegExp(`\\b${attribute}=["']?${token}(?:["'\\s>])`).exec(page);
    const at = match?.index ?? -1;
    if (at <= previous) failures.push(file + ': homepage order for ' + token);
    previous = at;
  }
}
if (failures.length) throw Error(failures.join('\n'));
console.log(JSON.stringify({ status: 'passed', files: files.length, counts: Object.fromEntries(['articles', 'projects', 'skills', 'albums', 'videos'].map(k => [k, catalog[k].length])) }));
