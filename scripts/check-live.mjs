import tls from 'node:tls';
import assert from 'node:assert/strict';
import edge from '../edgeone.json' with {type:'json'};
const failures=[];
async function check(label,fn) {
  try { await fn(); console.log('OK',label); }
  catch(e){ failures.push(label+': '+e.message); }
}
const domain='koibunny.cn';
const fetchOnce=url=>fetch(url,{redirect:'manual',signal:AbortSignal.timeout(20000)});
for(const host of [domain,'koibunny.github.io']){
  await check(host+' TLS',()=>new Promise((resolve,reject)=>{
    const socket=tls.connect({host,port:443,servername:host,rejectUnauthorized:true},()=>{
      const days=Math.floor((Date.parse(socket.getPeerCertificate().valid_to)-Date.now())/86400000);
      socket.end();
      console.log(host,'certificate days left:',days);
      if(!(days>=14))reject(Error('Certificate expires in under 14 days'));
      else resolve();
    });
    socket.setTimeout(15000,()=>socket.destroy(Error('TLS timeout')));
    socket.once('error',reject);
  }));
}
for (const path of ['/','/play/koibunny-villa/']){
  await check('HTTP redirect '+path,async()=>{
    const r=await fetchOnce('http://'+domain+path);
    await r.body?.cancel();
    assert.ok([301,302,307,308].includes(r.status),'HTTP status '+r.status);
    assert.equal(r.headers.get('location'),'https://'+domain+path);
  });
}
for(const root of ['https://koibunny.cn/','https://koibunny.github.io/tech-blog/']){
  for(const [route,marker] of [['','锦鲤兔'],['play/koibunny-villa/','id="canvas"'],['play/koibunny-villa/lab.html','AI实验室']]){
    await check(root+route,async()=>{
      const r=await fetchOnce(root+route);
      assert.equal(r.status,200);
      const html=await r.text();
      assert.ok(html.includes(marker),'Unexpected page content');
      assert.match(html,/http-equiv=["']?Content-Security-Policy/i,'Missing content security policy in HTML');
      if(root==='https://koibunny.cn/')for(const {key,value} of edge.headers[0].headers){
        const actual=r.headers.get(key);
        if(key==='Strict-Transport-Security') assert.match(actual||'',/max-age=[1-9]\d*/i);
        else assert.equal(actual,value,key+' differs');
      }
    });
  }
}
if(failures.length){console.error(failures.join('\n'));process.exitCode=1;}
