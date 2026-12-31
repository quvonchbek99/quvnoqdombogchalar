import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';import vm from 'node:vm';
import {D,qadam,yangi,nechta,foiz,eslatma} from './bot.js';import {sahifa} from './sertifikat.js';
let n=0;const chat={id:7,type:'private'},m=(text,x={})=>({update_id:++n,message:{message_id:n,chat,from:{id:7,first_name:'A<b>'},text,...x}}),c=data=>({update_id:++n,callback_query:{id:'q'+n,from:{id:7},data,message:{message_id:5,chat}}});
const O={manzil:'https://b.test',admin:'7',id:()=>'0123456789abcdef'};
// Telegram qoidalari: teglar juft, uzunlik 4096, tugma 64 bayt
export function tekshir(amal){for(const [u,d] of amal){if(u==='answerCallbackQuery'){assert.ok((d.text||'').length<=200);continue}
assert.ok(d.text.length&&d.text.length<=4096);const st=[];for(const t of d.text.matchAll(/<(\/?)([a-z]+)([^>]*)>/g)){assert.ok(['b','a','pre','code'].includes(t[2]),t[0]);if(t[1])assert.equal(st.pop(),t[2]);else st.push(t[2])}assert.equal(st.length,0);
assert.ok(!/<(?!\/?(b|a|pre|code)\b)/.test(d.text),d.text);assert.ok(!/&(?!amp;|lt;|gt;)/.test(d.text));assert.ok(!/undefined|NaN|null/.test(d.text),d.text);
for(const q of d.reply_markup.inline_keyboard){assert.ok(q.length);for(const b of q){assert.ok(b.text);assert.ok(b.url||Buffer.byteLength(b.callback_data)<=64)}}}}
const yur=(s,u)=>{const r=qadam(s,u,O);tekshir(r.amal);return r};
const oxir=r=>r.amal.at(-1)[1];
function yech(s,i,xato=0){yur(s,c('t:'+i));let r;for(let k=0;k<3;k++){const t=D[i].q[k][2],j=k<xato?(t+1)%3:t;r=yur(s,c(`a:${i}:${k}:${j}`));if(k<2)yur(s,c(`k:${i}:${k+1}`))}return r}
test('darslar: matn yo\'qolmagan',()=>{const w={};const f=['../../ai-ustoz-1-darslar.js','../ai-ustoz-1-darslar.js'].map(x=>new URL(x,import.meta.url)).find(x=>fs.existsSync(x));vm.runInNewContext(fs.readFileSync(f,'utf8'),{window:w});
const soz=h=>h.replace(/<[^>]+>/g,' ').replace(/&\w+;/g,' ').match(/[\p{L}\d]+/gu);
w.DARSLAR.forEach((d,i)=>{const b=new Set(soz(D[i].sah.join(' ')));const yoq=soz(d.b.replace(/<thead>.*?<\/thead>/gs,'')+d.m+d.p.join(' ')+d.x.flat().join(' ')).filter(x=>!b.has(x));assert.deepEqual(yoq,[],`${i+1}-dars`)})});
test('hamma sahifa Telegram qoidasiga mos',()=>{const s=yangi();D.forEach((d,i)=>d.sah.forEach((_,p)=>yur(s,c(`d:${i}:${p}`))));for(const x of ['/start','/darslar','/natija','/sertifikat','/yordam','/id','/stat','/ochir','salom'])yur(s,m(x));yur(s,m(undefined,{photo:[]}))});
test('test: 1/3 o\'tmaydi, 2/3 o\'tadi, natija pasaymaydi',()=>{const s=yangi();yech(s,0,2);assert.equal(nechta(s),0);const r=yech(s,0,1);assert.equal(nechta(s),1);assert.deepEqual(r.stat,['d0']);assert.deepEqual(yech(s,0,0).stat,[]);yech(s,0,3);assert.equal(s.ball[0],3)});
test('ikki marta bosish va eski tugma ball qo\'shmaydi',()=>{const s=yangi();yur(s,c('t:0'));const a=`a:0:0:${D[0].q[0][2]}`;yur(s,c(a));assert.match(yur(s,c(a)).amal[0][1].text,/eskirgan/);assert.equal(s.test.b,1);yur(s,c('a:0:2:1'));assert.equal(s.test.b,1);for(const x of ['a:99:0:0','d:-1:0','d:0:999','zzz','','k:0:9'])yur(s,c(x))});
test('sertifikat: faqat 10 darsdan keyin, ism tekshiriladi',()=>{const s=yangi();assert.match(oxir(yur(s,m('/sertifikat'))).text,/0 \/ 10/);for(let i=0;i<10;i++)yech(s,i,i?0:1);assert.equal(foiz(s),97);yur(s,c('s'));assert.equal(s.kut,'ism');yur(s,m('<script>'));assert.equal(s.ism,'');const r=yur(s,m("Aziza  G'ulomova"));assert.equal(s.ism,"Aziza G'ulomova");assert.deepEqual(r.stat,['sert']);assert.equal(oxir(r).reply_markup.inline_keyboard[0][0].url,'https://b.test/s/0123456789abcdef');
yur(s,c('i'));assert.deepEqual(yur(s,m('Aziza Karimova')).stat,[]);assert.equal(s.sert,'0123456789abcdef');assert.equal(eslatma(s,7),null)});
test('statistika faqat adminga, guruhda jim',()=>{const s=yangi();assert.doesNotMatch(oxir(qadam(s,m('/stat'),{admin:'8'})).text,/Statistika/);assert.doesNotMatch(oxir(qadam(s,m('/stat'),{})).text,/Statistika/);assert.equal(qadam(s,{update_id:1,message:{chat:{id:-5,type:'group'},text:'/start'}}).amal.length,0)});
test('eslatma ko\'pi bilan 2 marta, o\'chirsa kelmaydi',()=>{const s=yangi();assert.ok(eslatma(s,7));assert.ok(eslatma(s,7));assert.equal(eslatma(s,7),null);yur(s,c('m'));assert.equal(s.bosqich,0);yur(s,c('e'));assert.equal(eslatma(s,7),null)});
test('sertifikat sahifasi zararli matnni ishlatmaydi',()=>{const h=sahifa({ism:'</script><img>',foiz:90,sana:'2027-01-11'});assert.ok(!h.includes('</script><img>'));assert.match(h,/11-yanvar/)});
