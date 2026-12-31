// Haqiqiy Worker muhiti (miniflare) + soxta Telegram. Internetga chiqmaydi.
import http from 'node:http';import assert from 'node:assert/strict';import path from 'node:path';import {fileURLToPath} from 'node:url';import {createHash} from 'node:crypto';import {Miniflare} from 'miniflare';import {D} from './bot.js';
const J=path.dirname(fileURLToPath(import.meta.url)),log=[];
const tg=http.createServer((q,r)=>{let b='';q.on('data',x=>b+=x).on('end',()=>{const u=q.url.split('/').pop();log.push([u,JSON.parse(b||'{}'),q.url]);r.setHeader('content-type','application/json');r.end(JSON.stringify({ok:true,result:u==='getMe'?{username:'sinov_bot'}:true}))})});
await new Promise(r=>tg.listen(0,'127.0.0.1',r));
const ol=b=>new Miniflare({modules:true,rootPath:J,scriptPath:path.join(J,'worker.js'),modulesRules:[{type:'ESModule',include:['*.js']}],compatibilityDate:'2026-08-01',durableObjects:{BAZA:{className:'Baza',useSQLite:true}},bindings:{TG_API:`http://127.0.0.1:${tg.address().port}`,...b}});
const y=ol({});assert.equal((await y.dispatchFetch('https://b.test/ulash')).status,503);assert.deepEqual(await (await y.dispatchFetch('https://b.test/ping')).json(),{ok:true,token:false,dars:10});await y.dispose();
const T='1:sinov',M=ol({BOT_TOKEN:T,ADMIN_ID:'9'});
assert.match(await (await M.dispatchFetch('https://b.test/ulash')).text(),/@sinov_bot ulandi/);
const w=log.find(x=>x[0]==='setWebhook')[1];assert.equal(w.url,'https://b.test/tg');const S=w.secret_token;assert.equal(S,createHash('sha256').update('ai-ustoz:'+T).digest('hex'));
let n=200;const yubor=async(id,x,k=++n,s=S)=>{const chat={id,type:'private'},from={id,first_name:'Ali'};const u=x[0]==='!'?{update_id:k,callback_query:{id:'c'+k,from,data:x.slice(1),message:{message_id:3,chat}}}:{update_id:k,message:{message_id:k,chat,from,text:x}};log.length=0;const r=await M.dispatchFetch('https://b.test/tg',{method:'POST',headers:{'x-telegram-bot-api-secret-token':s},body:JSON.stringify(u)});await r.text();return r.status};
assert.equal(await yubor(5,'/start',1,'yolgon'),403);assert.equal(log.length,0);
assert.equal(await yubor(5,'/start',101),200);assert.equal(log.length,1);await yubor(5,'/start',101);assert.equal(log.length,0,'takror xabar');
for(let i=0;i<10;i++){await yubor(5,'!t:'+i);for(let k=0;k<3;k++){await yubor(5,`!a:${i}:${k}:${D[i].q[k][2]}`);if(k<2)await yubor(5,`!k:${i}:${k+1}`)}}
await yubor(5,'!s');await yubor(5,'Aziza Karimova');const url=log.at(-1)[1].reply_markup.inline_keyboard[0][0].url;assert.match(url,/^https:\/\/b\.test\/s\/[a-f0-9]{16}$/);
let r=await M.dispatchFetch(url),h=await r.text();assert.equal(r.status,200);assert.match(h,/Aziza Karimova/);assert.match(h,/"foiz":100/);
await yubor(6,'/natija');assert.match(log.at(-1)[1].text,/0 \/ 10/,'boshqa odam aralashmaydi');
await yubor(9,'/stat');assert.match(log.at(-1)[1].text,/O'quvchilar: 2\nSertifikat olganlar: 1/);assert.match(log.at(-1)[1].text,/10-dars: 1 kishi/);
await yubor(5,'!O');r=await M.dispatchFetch(url);await r.text();assert.equal(r.status,404,'ochirilgan sertifikat');await yubor(5,'/natija');assert.match(log.at(-1)[1].text,/0 \/ 10/);
await M.dispose();tg.close();console.log('server sinovi o\'tdi');if(process.argv[2])(await import('node:fs')).writeFileSync(process.argv[2],h);
