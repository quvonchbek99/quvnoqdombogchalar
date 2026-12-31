// AI Ustoz 1.0 Telegram boti (Cloudflare Worker). Bu yerda KALIT YO'Q: BOT_TOKEN Cloudflare'da Secret bo'lib turadi.
import {DurableObject} from 'cloudflare:workers';
import {qadam,eslatma,yangi,nechta,foiz,D} from './bot.js';
import {sahifa} from './sertifikat.js';
const KUN=864e5;
async function tg(env,usul,data){const r=await fetch(`${env.TG_API||'https://api.telegram.org'}/bot${env.BOT_TOKEN}/${usul}`,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(data)});
const j=await r.json().catch(()=>({ok:false,description:'javob o\'qilmadi'}));if(!j.ok&&!/not modified/.test(j.description||''))console.log(usul,j.error_code,j.description);return j}
async function maxfiy(env){const h=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('ai-ustoz:'+env.BOT_TOKEN));return [...new Uint8Array(h)].map(x=>x.toString(16).padStart(2,'0')).join('')}
const obj=(env,n)=>env.BAZA.get(env.BAZA.idFromName(n));

// Har o'quvchiga, har sertifikatga va statistikaga bittadan kichik xotira
export class Baza extends DurableObject{
async oqi(){return await this.ctx.storage.get('x')}
async yoz(x){await this.ctx.storage.put('x',x)}
async tozala(){await this.ctx.storage.deleteAlarm();await this.ctx.storage.deleteAll()}
async qosh(k){const x=await this.ctx.storage.get('x')||{};for(const a of k)x[a]=(x[a]||0)+1;await this.ctx.storage.put('x',x)}
async xabar(u,manzil){
const chat=(u.message||u.callback_query?.message)?.chat?.id,admin=this.env.ADMIN_ID||'';
const stat=u.message?.text?.startsWith('/stat')&&String(chat)===String(admin)?await obj(this.env,'stat').oqi():null;
// Telegram javob kechiksa xabarni qayta yuboradi: bittasi ikki marta bajarilmasin
const n=await this.ctx.blockConcurrencyWhile(async()=>{const s=await this.ctx.storage.get('x')||yangi();if(s.oxirgi>=u.update_id)return null;
s.oxirgi=u.update_id;const n=qadam(s,u,{manzil,admin,stat});
if(n.ochir){await this.ctx.storage.deleteAlarm();await this.ctx.storage.deleteAll();n.sert=s.sert}
else{s.chat=chat;await this.ctx.storage.put('x',s);if(s.esl&&nechta(s)<D.length)await this.ctx.storage.setAlarm(Date.now()+KUN);else await this.ctx.storage.deleteAlarm();n.s=s}return n});
if(!n)return;
if(n.sert)await obj(this.env,'sert:'+n.sert).tozala();
if(n.s?.sert)await obj(this.env,'sert:'+n.s.sert).yoz({ism:n.s.ism,foiz:foiz(n.s),sana:n.s.sana});
for(const [a,d] of n.amal)await tg(this.env,a,d);
if(n.stat.length)await obj(this.env,'stat').qosh(n.stat)}
async alarm(){const s=await this.ctx.storage.get('x');if(!s?.chat)return;const e=eslatma(s,s.chat);if(!e)return;await this.ctx.storage.put('x',s);
const j=await tg(this.env,...e);if(s.bosqich<2&&j.error_code!==403)await this.ctx.storage.setAlarm(Date.now()+3*KUN)}}

const matn=(t,s=200)=>new Response(t,{status:s,headers:{'content-type':'text/plain; charset=utf-8'}});
export default{async fetch(req,env){const u=new URL(req.url);
if(u.pathname==='/ping')return Response.json({ok:true,token:!!env.BOT_TOKEN,dars:D.length});
const c=u.pathname.match(/^\/s\/([a-f0-9]{16})$/);
if(c){const x=await obj(env,'sert:'+c[1]).oqi();return x?new Response(sahifa(x),{headers:{'content-type':'text/html; charset=utf-8','cache-control':'no-store','referrer-policy':'no-referrer'}}):matn('Bunday sertifikat topilmadi.',404)}
if(!env.BOT_TOKEN)return matn('Bot hali ulanmagan: Cloudflare\'da BOT_TOKEN qo\'yilmagan.',503);
if(u.pathname==='/ulash'){const k=await tg(env,'getMe',{});if(!k.ok)return matn('Telegram tokenni qabul qilmadi. BOT_TOKEN to\'g\'ri nusxalanganini tekshiring.',502);
const r=await tg(env,'setWebhook',{url:u.origin+'/tg',secret_token:await maxfiy(env),allowed_updates:['message','callback_query'],max_connections:40});
await tg(env,'setMyCommands',{commands:[['darslar','Darslar ro\'yxati'],['natija','Natijam'],['sertifikat','Sertifikat'],['yordam','Yordam']].map(([command,description])=>({command,description}))});
return r.ok?matn(`Tayyor! @${k.result.username} ulandi. Telegramda ochib, Start bosing.`):matn('Webhook ulanmadi: '+r.description,502)}
if(u.pathname==='/tg'&&req.method==='POST'){if(req.headers.get('x-telegram-bot-api-secret-token')!==await maxfiy(env))return matn('Ruxsat yo\'q',403);
try{const x=await req.json(),f=(x.message||x.callback_query)?.from;if(f?.id&&!f.is_bot)await obj(env,'u:'+f.id).xabar(x,u.origin)}catch(e){console.log('xato',e?.stack||e)}return matn('ok')}
return matn('Topilmadi',404)}};
