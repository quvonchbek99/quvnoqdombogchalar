// Botning mantig'i: holat (s) + kelgan xabar -> yuboriladigan so'rovlar. Tarmoq bilan ishlamaydi, shuning uchun sinash oson.
import D from './darslar.gen.js';
export {D};
const SAYT='https://kuvonch.uz/ai-ustoz-1.html';
const q=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const b=(text,callback_data)=>({text,callback_data});
export const yangi=()=>({ball:{},ism:'',test:null,kut:'',esl:true,bosqich:0,sert:''});
export const nechta=s=>D.filter((_,i)=>(s.ball[i]||0)>=2).length;
export const foiz=s=>Math.round(D.reduce((a,_,i)=>a+(s.ball[i]||0),0)/(D.length*3)*100);
const keyingi=s=>D.findIndex((_,i)=>(s.ball[i]||0)<2);
const davom=s=>{const k=keyingi(s);return k<0?b('🎓 Sertifikat','s'):b(`▶️ ${k+1}-darsni ${s.ball[k]===undefined&&!nechta(s)?'boshlash':'ochish'}`,`d:${k}:0`)};
const menyu=s=>({t:`<b>AI Ustoz 1.0</b>\n\nTopshirildi: ${nechta(s)} / ${D.length}\n${'🟩'.repeat(nechta(s))}${'⬜'.repeat(D.length-nechta(s))}`,k:[[davom(s)],...D.map((d,i)=>[b(`${(s.ball[i]||0)>=2?'✅':i+1+'.'} ${d.t}`,`d:${i}:0`)]),[b('📊 Natijam','n'),b('🎓 Sertifikat','s')]]});
const salom=(s,ism)=>({t:`Assalomu alaykum${ism?', '+q(ism):''}!\n\nBu <b>AI Ustoz 1.0</b> kursining boti. ${D.length} ta qisqa darsda Claude bilan ishlashni o'rganasiz. Kurs bepul.\n\n1. Darsni o'qiysiz\n2. Topshiriqni bajarasiz\n3. 3 savollik testdan o'tasiz, 2 ta to'g'ri javob yetadi\n4. Oxirida sertifikat olasiz\n\nBot natijangizni eslab turadi. Ma'lumotni o'chirish: /ochir`,k:[[davom(s)],[b('📚 Hamma darslar','m')]]});
function dars(i,p){const d=D[i],n=d.sah.length;p=Math.min(Math.max(p,0),n-1);
const y=[];if(p)y.push(b('⬅️ Orqaga',`d:${i}:${p-1}`));if(p<n-1)y.push(b(`Davomi (${p+2}/${n}) ➡️`,`d:${i}:${p+1}`));
const k=[y];if(p===0&&d.video)k.unshift([{text:'🎬 Videoni ko\'rish',url:d.video}]);if(p===n-1)k.push([b('📝 Testni boshlash',`t:${i}`)]);k.push([b('📚 Darslar','m')]);
return {t:`<b>${i+1}-dars. ${q(d.t)}</b>\n${p?'':`Taxminan ${d.v} daqiqa\n`}\n${d.sah[p]}`,k:k.filter(x=>x.length)}}
function savol(i,n){const x=D[i].q[n];return {t:`<b>${i+1}-dars testi. ${n+1}/${D[i].q.length}</b>\n\n${q(x[0])}\n\n${x[1].map((j,a)=>`<b>${'ABCD'[a]})</b> ${q(j)}`).join('\n')}`,k:[x[1].map((_,a)=>b('ABCD'[a],`a:${i}:${n}:${a}`))]}}
function natija(s){return {t:`<b>Natijangiz</b>\n\n${D.map((d,i)=>`${(s.ball[i]||0)>=2?'✅':'▫️'} ${i+1}-dars: ${s.ball[i]===undefined?'topshirilmagan':s.ball[i]+' / 3'}`).join('\n')}\n\nTopshirildi: ${nechta(s)} / ${D.length}`,k:[[davom(s)],[b(s.esl?'🔕 Eslatmani o\'chirish':'🔔 Eslatmani yoqish','e')],[b('📚 Darslar','m')]]}}
function sert(s,manzil){if(nechta(s)<D.length)return {t:`Sertifikat hamma dars testidan o'tgach ochiladi.\n\nHozir: ${nechta(s)} / ${D.length}`,k:[[davom(s)],[b('📚 Darslar','m')]]};
if(!s.ism){s.kut='ism';return {t:'Tabriklayman, hamma darsni topshirdingiz! 🎉\n\nSertifikatga yoziladigan <b>ism va familiyangizni</b> yuboring. Masalan: Aziza Karimova',k:[]}}
return {t:`<b>${q(s.ism)}</b>, sertifikatingiz tayyor.\n\nNatija: ${foiz(s)}%\nTugmani bosib, rasm qilib yuklab oling. Havolani bilgan odam sertifikatni ko'ra oladi.`,k:[[{text:'🎓 Sertifikatni ochish',url:`${manzil}/s/${s.sert}`}],[b('✏️ Ismni tuzatish','i')],[b('📚 Darslar','m')]]}}
/** @returns {{amal:object[],stat:string[],ochir?:boolean}} */
export function qadam(s,u,{manzil='',admin='',stat=null,id=()=>crypto.randomUUID().replaceAll('-','').slice(0,16)}={}){
const amal=[],st=[],m=u.message,c=u.callback_query,chat=(m||c?.message)?.chat;
if(!chat||chat.type!=='private')return {amal,stat:st};
const opt=v=>({chat_id:chat.id,text:v.t,parse_mode:'HTML',link_preview_options:{is_disabled:true},reply_markup:{inline_keyboard:v.k}});
const yubor=v=>amal.push(['sendMessage',opt(v)]);
if(s.yangi!==false){s.yangi=false;st.push('odam')}
if(s.bosqich)s.bosqich=0;
if(m){const x=(m.text||'').trim(),k=x.split(/[\s@]/)[0].toLowerCase();
if(k[0]==='/'){s.kut='';
if(k==='/start')yubor(salom(s,m.from?.first_name));else if(k==='/darslar')yubor(menyu(s));else if(k==='/natija')yubor(natija(s));else if(k==='/sertifikat')yubor(sert(s,manzil));
else if(k==='/id')yubor({t:`Sizning ID: <code>${chat.id}</code>`,k:[]});
else if(k==='/stat'&&admin&&String(chat.id)===String(admin))yubor({t:`<b>Statistika</b>\n\nO'quvchilar: ${stat?.odam||0}\nSertifikat olganlar: ${stat?.sert||0}\n\n${D.map((_,i)=>`${i+1}-dars: ${stat?.['d'+i]||0} kishi topshirdi`).join('\n')}`,k:[]});
else if(k==='/ochir')yubor({t:'Natijalaringiz, ismingiz va sertifikatingiz butunlay o\'chiriladi. Buni qaytarib bo\'lmaydi. O\'chiraymi?',k:[[b('Ha, o\'chirilsin','O')],[b('Yo\'q','m')]]});
else yubor({t:`<b>Buyruqlar</b>\n\n/darslar darslar ro'yxati\n/natija natijangiz\n/sertifikat sertifikat\n/ochir ma'lumotni o'chirish\n\nKursning saytdagi ko'rinishi: <a href="${SAYT}">kuvonch.uz</a>`,k:[[davom(s)]]});
}else if(s.kut==='ism'&&nechta(s)===D.length){const ism=x.replace(/\s+/g,' ');
if(!/^[\p{L}\p{M}'‘’ʻʼ`. -]{3,40}$/u.test(ism))yubor({t:'Ism va familiyani harflar bilan yozing, 3 dan 40 belgigacha.',k:[]});
else{s.ism=ism;s.kut='';if(!s.sert){s.sert=id();s.sana=new Date(Date.now()+5*36e5).toISOString().slice(0,10);st.push('sert')}yubor(sert(s,manzil))}
}else yubor({t:'Men kursni olib boraman, erkin savolga javob bera olmayman. Savolingizni Claude\'ga bering: <a href="https://claude.ai">claude.ai</a>',k:[[davom(s)],[b('📚 Darslar','m')]]});
return {amal,stat:st}}
const [a,i,p,j]=String(c.data||'').split(':').map((v,n)=>n?Number(v):v);let gap='',ochir=false;
const tahrir=v=>amal.push(['editMessageText',{...opt(v),message_id:c.message.message_id}]);
const bor=Number.isInteger(i)&&!!D[i];
if(a==='m')tahrir(menyu(s));else if(a==='n')tahrir(natija(s));else if(a==='s')tahrir(sert(s,manzil));
else if(a==='e'){s.esl=!s.esl;gap=s.esl?'Eslatma yoqildi':'Eslatma o\'chirildi';tahrir(natija(s))}
else if(a==='i'&&s.ism){s.kut='ism';yubor({t:'Yangi ism va familiyani yuboring.',k:[]})}
else if(a==='O'){ochir=true;tahrir({t:'Ma\'lumotlaringiz o\'chirildi. Qaytadan boshlash: /start',k:[]})}
else if(a==='d'&&bor)tahrir(dars(i,p||0));
else if(a==='t'&&bor){s.test={i,n:0,b:0};tahrir(savol(i,0))}
else if(a==='a'&&bor){const t=s.test;
if(!t||t.i!==i||t.n!==p||t.jav||!D[i].q[p]?.[1][j])gap='Bu savol eskirgan. Testni qaytadan boshlang.';
else{const x=D[i].q[p],ok=j===x[2],oxiri=p===D[i].q.length-1;if(ok)t.b++;
let t1=`<b>${i+1}-dars testi. ${p+1}/${D[i].q.length}</b>\n\n${q(x[0])}\n\n${x[1].map((y,n)=>`${n===x[2]?'✅':n===j?'❌':'▫️'} ${'ABCD'[n]}) ${q(y)}`).join('\n')}\n\n${ok?'To\'g\'ri.':'Noto\'g\'ri.'} ${q(x[3])}`,k;
if(!oxiri){t.jav=true;k=[[b('Keyingi savol ➡️',`k:${i}:${p+1}`)]]}
else{const eski=s.ball[i]||0,otdi=t.b>=2;s.ball[i]=Math.max(eski,t.b);if(eski<2&&otdi)st.push('d'+i);
t1+=`\n\n<b>Natija: ${t.b} / 3.</b> ${otdi?'Dars topshirildi 🎉':'Kamida 2 ta to\'g\'ri kerak. Darsni qayta ko\'rib, yana urinib ko\'ring.'}`;
k=otdi?[[davom(s)],[b('📚 Darslar','m')]]:[[b('🔁 Testni qaytarish',`t:${i}`)],[b('📖 Darsni o\'qish',`d:${i}:0`)]];s.test=null}
tahrir({t:t1,k})}}
else if(a==='k'&&bor){const t=s.test;if(t&&t.i===i&&t.jav&&p===t.n+1&&D[i].q[p]){t.n=p;t.jav=false;tahrir(savol(i,p))}else gap='Bu savol eskirgan. Testni qaytadan boshlang.'}
else gap='Bu tugma eskirgan. /darslar ni bosing.';
amal.unshift(['answerCallbackQuery',{callback_query_id:c.id,...(gap?{text:gap}:{})}]);
return {amal,stat:st,ochir}}
/** Eslatma: 1 kundan keyin, yana 3 kundan keyin, so'ng to'xtaydi */
export function eslatma(s,chat){if(!s.esl||nechta(s)===D.length||s.bosqich>=2)return null;s.bosqich++;const k=keyingi(s);
return ['sendMessage',{chat_id:chat,parse_mode:'HTML',text:`Kursda ${nechta(s)} / ${D.length} dars topshirildi. Navbatdagisi: <b>${k+1}-dars. ${q(D[k].t)}</b>`,reply_markup:{inline_keyboard:[[davom(s)],[b('🔕 Boshqa eslatma','e')]]}}]}
