import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import assert from 'node:assert/strict';
import edge from '../edgeone.json' with {type:'json'};

const checks = Object.fromEntries(edge.headers[0].headers.map(h=>[h.key,h.value]));
assert.equal(edge.headers[0].source,'/*');
for(const name of ['Permissions-Policy','Referrer-Policy','X-Frame-Options','X-Content-Type-Options','Content-Security-Policy','Strict-Transport-Security'])
  assert.ok(checks[name],name);
assert.equal(checks['X-Content-Type-Options'],'nosniff');
assert.match(checks['Strict-Transport-Security'],/^max-age=[1-9]\d*/);
assert.ok(checks['Content-Security-Policy'].split('; ').includes("frame-ancestors 'self'"));
const policy=checks['Content-Security-Policy'].split('; frame-ancestors')[0];
for(const rule of ["script-src 'self'","base-uri 'none'","object-src 'none'","script-src-attr 'none'","font-src 'none'"]) assert.ok(policy.split('; ').includes(rule),rule);

const forbidden=/(^|\/)(\.env(?!\.example$)(?:\..+)?|\.git|\.local|\.npmrc|credentials\.json|id_(?:rsa|ed25519)|[^/]+\.(?:pfx|pem|jks|key|p12|bak|tmp|sql|sqlite\d*|kdbx|bundle))$/i;
const secret=/(?:AKIA[0-9A-Z]{16}|github_pat_[a-zA-Z0-9_]{40,}|gh[pousr]_[A-Za-z0-9]{30,}|sk-[a-zA-Z0-9_-]{26,}|AIza[\w-]{35}|-----BEGIN (?:[A-Z0-9]+ )?PRIVATE KEY-----)/;
function inspect(file,rel,isOutput){
  assert.ok(!forbidden.test(rel),'Sensitive filename: '+rel);
  assert.ok(!fs.lstatSync(file).isSymbolicLink(),'Unexpected symbolic link: '+rel);
  if(isOutput) assert.ok(!/(^|\/)(\.git|\.local|node_modules|lab-admin[^/]*|.*\.(?:map|log|ts|mjs))($|\/)/i.test(rel),'Private file in output: '+rel);
  if(/\.(?:avif|webp|png|ico|jpg|gif|woff2?|mp4|glb|bin)$/i.test(file)) return;
  const data=fs.readFileSync(file,'utf8');
  assert.ok(!secret.test(data),'Possible credential: '+rel);
  if(!isOutput)return;
  assert.ok(!/\/@vite\/client|\/api\/catalog|__WRITE_TOKEN__|__NONCE__/.test(data),'Development reference: '+rel);
  if(!rel.endsWith('.html'))return;
  const scripts=data.match(/<script\b[^>]*>/gi)||[];
  if(!scripts.length && !/<body\b[^>]*class=/i.test(data))return; // verification and redirect files
  const html=data.replace(/&#(?:39|x27);|&apos;/gi,"'");
  assert.ok(/<meta\s+http-equiv=["']?Content-Security-Policy/i.test(html) && html.includes(policy),'Missing or outdated CSP: '+rel);
  assert.ok(!/\son(?:click|load|error|mouseover)\s*=/i.test(data),'Inline handler: '+rel);
  for (const script of scripts) {
    if(/\btype=["']?application\/ld\+json/i.test(script)) continue;
    const src=script.match(/\bsrc=["']?([^'"\s>]+)/i)?.[1];
    assert.ok(src&&/^(?:\.\/|\/(?!\/))/.test(src)&&!src.includes('\\'),'Non-local or inline script: '+rel);
  }
}
const tracked=execFileSync('git',['ls-files','-z'],{encoding:'utf8'}).split('\0').filter(Boolean);
for(const rel of tracked) inspect(rel,rel,false);
const output=process.argv[2]||'public';
const files=fs.readdirSync(output,{recursive:true,withFileTypes:true});
for(const ent of files){
  if(ent.isDirectory())continue;
  const f=path.join(ent.parentPath,ent.name);
  inspect(f,path.relative(output,f).split(path.sep).join('/'),true);
}
for(const file of ['index.html','play/koibunny-villa/index.html','play/koibunny-villa/lab.html'])assert.ok(fs.existsSync(path.join(output,file)));
console.log('Security checks passed:',tracked.length,'tracked files,',files.filter(f=>f.isFile()).length,'published files');
