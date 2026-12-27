import assert from 'node:assert/strict';
import {test} from 'node:test';
import {spawn} from 'node:child_process';
import {once} from 'node:events';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import net from 'node:net';

test('local editor allows only authorized JSON writes and backs up the previous file',{timeout:25000},async t=>{
  const root=fs.mkdtempSync(path.join(os.tmpdir(),'koibunny-editor-'));
  for (const dir of ['scripts','data','apps/koibunny-villa/src','apps/koibunny-villa/public'])
    fs.mkdirSync(path.join(root,dir),{recursive:true});
  for(const name of ['lab-admin.mjs','lab-admin.html','lab-catalog.mjs'])
    fs.copyFileSync(path.join('scripts',name),path.join(root,'scripts',name));
  const file=path.join(root,'data/ai-lab.json');
  fs.copyFileSync('data/ai-lab.json',file);
  const before=fs.readFileSync(file);
  const server=net.createServer().listen(0,'127.0.0.1');
  await once(server,'listening');
  const {port}=server.address();
  await new Promise(resolve=>server.close(resolve));
  const child=spawn(process.execPath,['scripts/lab-admin.mjs'],{cwd:root,env:{...process.env,LAB_ADMIN_PORT:String(port)},stdio:['ignore','pipe','inherit']});
  t.after(async()=>{
    if(child.exitCode===null){const done=once(child,'exit');child.kill();await done;}
    if(path.dirname(root)===path.resolve(os.tmpdir())&&path.basename(root).startsWith('koibunny-editor-'))
      fs.rmSync(root,{recursive:true,force:true});
  });
  await once(child.stdout,'data',{signal:AbortSignal.timeout(6000)});
  const origin='http://127.0.0.1:'+port, url=origin+'/api/catalog';
  const page=await fetch(origin);
  assert.equal(page.headers.get('x-frame-options'),'DENY');
  const html=await page.text();
  const token=html.match(/const labToken='([a-f0-9]{64})'/)?.[1];
  assert.ok(token);
  assert.ok(page.headers.get('content-security-policy').includes("'nonce-"+html.match(/<script nonce="([^"]+)"/)[1]+"'"));
  const catalog=await (await fetch(url)).json();
  const send=(headers,body=JSON.stringify(catalog))=>fetch(url,{method:'PUT',headers,body});
  const valid={origin,'X-Lab-Token':token,'Content-Type':'application/json'};
  assert.equal((await send({'Content-Type':'application/json',origin})).status,403);
  assert.equal((await send({...valid,origin:'https://example.org'})).status,403);
  assert.equal((await send({...valid,'Content-Type':'text/plain'})).status,415);
  assert.equal((await send(valid,'{}')).status,400);
  assert.equal((await send(valid,'x'.repeat(4_000_001))).status,413);
  assert.deepEqual(fs.readFileSync(file),before);
  catalog.floors[0].name='本机保存测试';
  assert.equal((await send(valid)).status,200);
  assert.equal(JSON.parse(fs.readFileSync(file)).floors[0].name,'本机保存测试');
  const backups=path.join(root,'.local/lab-backups');
  assert.deepEqual(fs.readFileSync(path.join(backups,fs.readdirSync(backups)[0])),before);
});
