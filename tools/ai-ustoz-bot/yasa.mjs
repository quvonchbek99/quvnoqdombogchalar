// Saytdagi ai-ustoz-1-darslar.js ni Telegram ko'rinishiga o'giradi -> darslar.gen.js (qo'lda tahrirlanmaydi)
import fs from 'node:fs';import vm from 'node:vm';import path from 'node:path';import {fileURLToPath} from 'node:url';
const J=path.dirname(fileURLToPath(import.meta.url)),SAYT='https://kuvonch.uz/ai-ustoz-1.html';
const manba=['../../ai-ustoz-1-darslar.js','../ai-ustoz-1-darslar.js'].map(f=>path.join(J,f)).find(f=>fs.existsSync(f));
const w={};vm.runInNewContext(fs.readFileSync(manba,'utf8'),{window:w});
const videolar=JSON.parse(fs.readFileSync(path.join(J,'videolar.json'),'utf8'));
const toza=s=>s.replace(/<strong>/g,' <b>').replace(/<\/strong>/g,'</b> ').replace(/<small>|<\/small>/g,'').replace(/href="#([^"]*)"/g,`href="${SAYT}#$1"`).replace(/<(?!\/?(b|a)\b)[^>]+>/g,' ').replace(/\s+/g,' ').replace(/ ([.,!?])/g,'$1').trim();
const qochir=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
function jadval(h){const q=[...h.matchAll(/<tr>(.*?)<\/tr>/gs)].map(r=>[...r[1].matchAll(/<t[hd]>(.*?)<\/t[hd]>/gs)].map(c=>toza(c[1])));const b=q.shift();
return q.map(r=>r.length===2?`• <b>${r[0]}</b>: ${r[1]}`:`<b>${r[0]}</b>\n`+r.slice(1).map((c,i)=>`• ${b[i+1]}: ${c}`).join('\n')).join(q[0].length===2?'\n':'\n\n')}
function ogir(h){let o=[];
h=h.replace('<div id="oyna"></div>',`<p><a href="${SAYT}#dars-2">Raqamli chizmani saytda ochish</a></p>`).replace('<div id="sinov"></div>',`<p><a href="${SAYT}#dars-9">Ball jadvalini saytda ochish</a></p>`);
const re=/<table.*?<\/table>|<(ol|ul)([^>]*)>(.*?)<\/\1>|<div class="(?:juft|uch|tarif)">(.*?)<\/div><\/div>|<p[^>]*>(.*?)<\/p>/gs;
for(const m of h.matchAll(re)){
if(m[0].startsWith('<table'))o.push(jadval(m[0]));
else if(m[1])o.push([...m[3].matchAll(/<li>(.*?)<\/li>/gs)].map((l,i)=>(m[1]==='ol'&&!/yol/.test(m[2])?i+1+'. ':'• ')+toza(/yol/.test(m[2])?l[1].replace('</b>',':</b> '):l[1])).join('\n'));
else if(m[4]!==undefined)o.push((m[4]+'</div>').split('</div>').map(d=>d.replace(/^\s*<div>/,'')).filter(d=>d.trim()).map(d=>{const [,b,q]=d.match(/^<b>(.*?)<\/b>(.*)$/s);return `<b>${b}</b>${/^<strong>/.test(q)?' ':'\n'}`+q.replace(/<strong>(.*?)<\/strong>/,'$1\n').replace(/<\/p>/g,'\n').split('\n').map(toza).filter(Boolean).join('\n')}).join('\n\n'));
else o.push(toza(m[5]))}
return o.join('\n\n')}
const D=w.DARSLAR.map((d,i)=>{const b=[];const [bosh,...q]=d.b.split('<h3>');b.push(ogir(bosh));
for(const x of q){const [t,...r]=x.split('</h3>');b.push(`<b>${toza(t)}</b>\n\n${ogir(r.join('</h3>'))}`)}
b.push(`<b>Tayyor so'rov</b>\nUstiga bosing, nusxa olinadi. Qavs ichini o'zingizniki bilan almashtiring.\n\n`+d.p.map(p=>`<pre>${qochir(p)}</pre>`).join('\n'));
b.push(`<b>Ko'p qilinadigan xatolar</b>\n\n`+d.x.map(x=>`❌ ${toza(x[0])}\n✅ ${toza(x[1])}`).join('\n\n'));
b.push(`<b>Amaliy topshiriq</b>\n\n${toza(d.m)}`);
const sah=[];for(const x of b.filter(x=>x.trim())){const k=sah.length-1;if(k>=0&&(sah[k]+x).length<1300)sah[k]+='\n\n'+x;else sah.push(x)}
return {t:d.t,v:d.v,video:videolar[i]||'',sah,q:d.q}});
fs.writeFileSync(path.join(J,'darslar.gen.js'),'export default '+JSON.stringify(D,null,1)+';\n');
console.log(D.map((d,i)=>`${i+1}: ${d.sah.length} sahifa, eng uzuni ${Math.max(...d.sah.map(x=>x.length))}`).join('\n'));
