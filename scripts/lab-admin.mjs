import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import {readCatalog,validateCatalog,prepareLab,catalogPath,site} from './lab-catalog.mjs';
const port=Number(process.env.LAB_ADMIN_PORT||5177),origin=`http://127.0.0.1:${port}`;
const html=fs.readFileSync(new URL('./lab-admin.html',import.meta.url),'utf8');
http.createServer(async(req,res)=>{
 const end=(status,body,type='application/json; charset=utf-8')=>{res.writeHead(status,{'Content-Type':type,'Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Content-Security-Policy':"default-src 'self'; style-src 'self' 'unsafe-inline'; script-src 'self' 'unsafe-inline'; frame-src http://127.0.0.1:5176"});res.end(typeof body==='string'?body:JSON.stringify(body));};
 if(req.headers.host!==`127.0.0.1:${port}`||req.headers.origin&&req.headers.origin!==origin)return end(403,{error:'仅支持本机同源维护页面'});
 if(req.url==='/'&&req.method==='GET')return end(200,html,'text/html; charset=utf-8');
 if(req.url==='/api/catalog'&&req.method==='GET')return end(200,readCatalog());
 if(req.url==='/api/catalog'&&req.method==='PUT'){
  if(!req.headers['content-type']?.startsWith('application/json'))return end(415,{error:'只接受JSON'});
  try{let data='';for await(const chunk of req){data+=chunk;if(data.length>4_000_000)throw Error('内容过大，请使用媒体链接');}const c=validateCatalog(JSON.parse(data));const old=readCatalog(),removed=old.floors.filter(f=>!c.floors.some(n=>n.id===f.id));for(const f of removed)if(c.experiments.some(e=>e.floorId===f.id))throw Error('请先迁移实验内容，再删除楼层');
   const backups=path.join(site,'.local/lab-backups');fs.mkdirSync(backups,{recursive:true});fs.copyFileSync(catalogPath,path.join(backups,Date.now()+'.json'));
   const tmp=catalogPath+'.tmp';fs.writeFileSync(tmp,JSON.stringify(c,null,2)+'\n','utf8');fs.renameSync(tmp,catalogPath);prepareLab();return end(200,{ok:true,message:'已保存到工程。预览会更新；线上生效需构建发布。'});
  }catch(e){return end(400,{error:e.message});}
 }
 end(404,{error:'未找到页面'});
}).listen(port,'127.0.0.1',()=>console.log('AI lab local editor: '+origin));
