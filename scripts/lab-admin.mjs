import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import {randomBytes} from 'node:crypto';
import {readCatalog,validateCatalog,prepareLab,catalogPath,site} from './lab-catalog.mjs';

const port = Number(process.env.LAB_ADMIN_PORT || 5177);
const host = '127.0.0.1:' + port, origin = 'http://' + host;
const html = fs.readFileSync(new URL('./lab-admin.html', import.meta.url),'utf8');
const writeToken = randomBytes(32).toString('hex');
const maxBytes = 4_000_000;

http.createServer(async (req,res) => {
  const nonce = randomBytes(18).toString('base64');
  function end(status, body, type='application/json; charset=utf-8') {
    res.writeHead(status,{
      'Content-Type':type, 'Cache-Control':'no-store',
      'X-Content-Type-Options':'nosniff','X-Frame-Options':'DENY',
      'Referrer-Policy':'no-referrer','Cross-Origin-Resource-Policy':'same-origin',
      'Content-Security-Policy':"default-src 'none'; connect-src 'self'; style-src 'unsafe-inline'; script-src 'nonce-"+nonce+"'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'; frame-src http://127.0.0.1:5176"
    });
    res.end(typeof body === 'string' ? body : JSON.stringify(body));
  }
  if (req.headers.host !== host || (req.headers.origin && req.headers.origin !== origin))
    return end(403,{error:'仅支持本机同源维护页面'});
  if (req.url === '/' && req.method === 'GET')
    return end(200,html.replace('__NONCE__',nonce).replace('__WRITE_TOKEN__',writeToken),'text/html; charset=utf-8');
  if (req.url !== '/api/catalog') return end(404,{error:'未找到页面'});
  if (req.method === 'GET') {
    try { return end(200,readCatalog()); }
    catch { return end(500,{error:'请检查本机内容文件和格式'}); }
  }
  if (req.method !== 'PUT') return end(405,{error:'仅支持读取或保存'});
  if (req.headers.origin !== origin || req.headers['x-lab-token'] !== writeToken)
    return end(403,{error:'请刷新本机维护页后重试'});
  if (req.headers['content-type']?.split(';')[0].trim().toLowerCase() !== 'application/json')
    return end(415,{error:'只接受JSON'});
  const tooLarge = () => end(413,{error:'内容过大，请使用媒体链接'});
  if (Number(req.headers['content-length']) > maxBytes) return tooLarge();
  try {
    const chunks = [];
    let bytes = 0;
    for await (const chunk of req) {
      bytes += chunk.length;
      if (bytes > maxBytes) return tooLarge();
      chunks.push(chunk);
    }
    const c = validateCatalog(JSON.parse(Buffer.concat(chunks).toString('utf8')));
    const old = readCatalog(), removed = old.floors.filter(f=>!c.floors.some(n=>n.id===f.id));
    for (const f of removed) if (c.experiments.some(e=>e.floorId===f.id))
      throw Error('请先迁移实验内容，再删除楼层');
    const backups = path.join(site,'.local/lab-backups');
    fs.mkdirSync(backups,{recursive:true});
    fs.copyFileSync(catalogPath,path.join(backups,Date.now()+'-'+randomBytes(4).toString('hex')+'.json'));
    const tmp = catalogPath+'.tmp';
    fs.writeFileSync(tmp,JSON.stringify(c,null,2)+'\n','utf8');
    fs.renameSync(tmp,catalogPath);
    prepareLab();
    return end(200,{ok:true,message:'已保存到工程。预览会更新；线上生效需构建发布。'});
  } catch (e) {
    return end(400,{error:e.code || e instanceof SyntaxError ? '保存失败，请检查文件权限及 JSON 格式' : e.message});
  }
}).listen(port,'127.0.0.1',()=>console.log('AI lab local editor: '+origin));
