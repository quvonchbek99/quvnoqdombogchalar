/* Kun masalasi: olimlar va ular hayoti bo'yicha bekatlar (kun-masalasi.html).
 * Har kuni bitta olim, ro'yxat tartibida. Yangi olim qo'shish: ro'yxat OXIRIGA {nom, yil, kim, rang, b:[S(...)]} yozing.
 * S(yil, sarlavha, hikoya, sonlar(r), savol(v), maslahat(v), yechim(v), rasm(v, tugadi)). v ning OXIRGI elementi — to'g'ri javob.
 * r: r.n(a,b) — a..b oralig'ida butun son, r.p([...]) — tasodifiy element. */
window.KUN_OLIMLAR = function (H) {
"use strict";
const {uz,svg,gear,stars,mod,gcd,DIR,cap,jumboq,riddlePic}=H;
const f=x=>typeof x==='function'?x:()=>x;
const S=(y,name,story,gen,ask,hint,why,pic,extra)=>Object.assign({y,name,story,gen,ask,hint:f(hint),why,pic},extra);
/* ---------- rasmlar ---------- */
const I='#0b2928',P='#fff7e8',B='#efb84a',G='#c98f2c',R='#ff6a45',Q='#0c4745';
const T=(x,y,s,z=18,c=I,a='middle')=>`<text x="${x}" y="${y}" font-size="${z}" fill="${c}" text-anchor="${a}">${s}</text>`;
const W=(bg,s)=>svg(bg,s);
const rad=a=>a*Math.PI/180;
const note=(bg,big,sub='')=>W(bg,`<path d="M66 30q130-16 268 0l8 172q-140 14-284 0z" fill="${I}" opacity=".22"/><path d="M58 22q136-14 276 0l8 172q-142 14-290 0z" fill="${P}"/><path d="M58 22q136-14 276 0l1 14q-138-14-278 0z" fill="#e3d5b0"/>`+T(197,sub?112:122,big,Math.min(46,400/String(big).length+6))+(sub?T(197,156,sub,18,'#7b4a2b'):''));
const tri=(bg,a,b,c)=>{const n=x=>+String(x).replace(/[^\d.]/g,'')||1,k=Math.min(210/n(b),135/n(a)),w=n(b)*k,h=Math.max(46,n(a)*k),x=200-w/2,y=190;return W(bg,`<path d="M40 12h320v206H40z" fill="${P}"/><path d="M${x} ${y}V${y-h}L${x+w} ${y}z" fill="${R}" stroke="${I}" stroke-width="3" stroke-linejoin="round"/><path d="M${x} ${y-14}h14v14" fill="none" stroke="${I}" stroke-width="2.5"/>`+T(x-20,y-h/2+6,a)+T(x+w/2,y+20,b)+T(x+w/2+24,y-h/2-10,c))};
const lever=(bg,m1,d1,m2,d2)=>W(bg,`<path d="M0 196h400v34H0z" fill="${I}" opacity=".3"/><path d="M160 196l24-52 24 52z" fill="${Q}"/><path d="M40 134h320v11H40z" fill="${P}"/><path d="M48 78h58v56H48z" fill="${I}"/><path d="M92 78h14v56H92z" opacity=".3"/><circle cx="332" cy="112" r="22" fill="${B}"/>`+T(77,112,m1,16,P)+T(332,82,m2,17,P)+T(130,166,d1,16,P)+T(280,166,d2,16,P));
const tank=(bg,obj,lab,nima='')=>W(bg,`<path d="M110 40h180v170H110z" fill="${P}" opacity=".35"/><path d="M116 92h168v112H116z" fill="#2f8fb8"/><path d="M116 92h168v10H116z" fill="#8fd0e6"/><path d="M110 40v170h180V40" fill="none" stroke="${P}" stroke-width="6"/>`+(nima==='toj'?`<path d="M160 182v-40l16 14 24-26 24 26 16-14v40z" fill="${B}"/><path d="M200 130l24 26 16-14v40h-40z" fill="${G}"/>`:nima==='tosh'?`<path d="M166 182l-10-24 20-26 34-4 26 22 4 32z" fill="${B}"/><path d="M210 128l26 22 4 32h-44z" fill="${G}"/>`:'')+T(200,30,obj,17,P)+T(306,112,lab,16,P,'start'));
const ring=(bg,l)=>W(bg,`<circle cx="200" cy="115" r="92" fill="${P}"/><circle cx="200" cy="115" r="92" fill="none" stroke="${R}" stroke-width="8"/><path d="M108 115h184" stroke="${I}" stroke-width="3"/><circle cx="200" cy="115" r="5" fill="${I}"/>`+T(200,104,l));
const cyl=bg=>W(bg,`<path d="M124 46v138q76 34 152 0V46" fill="${P}" opacity=".45"/><circle cx="200" cy="115" r="75" fill="${R}"/><path d="M200 40a75 75 0 0 1 0 150q40-75 0-150" fill="#d14a28"/><ellipse cx="200" cy="46" rx="76" ry="16" fill="none" stroke="${P}" stroke-width="4"/><path d="M124 46v138q76 34 152 0V46" fill="none" stroke="${P}" stroke-width="4"/>`);
const parab=bg=>W(bg,`<path d="M40 10h320v210H40z" fill="${P}"/><path d="M80 200Q200-150 320 200z" fill="${B}"/><path d="M80 200L200 25 320 200z" fill="${R}"/><path d="M80 200Q200-150 320 200z" fill="none" stroke="${I}" stroke-width="3"/>`+T(200,150,'uchburchak',17));
const sunalt=(bg,l,s='Quyosh')=>W(bg,`<path d="M0 180h400v50H0z" fill="${I}" opacity=".45"/><path d="M110 180L300 58" stroke="${P}" stroke-width="3" stroke-dasharray="7 6"/><circle cx="312" cy="50" r="26" fill="${B}"/><path d="M170 180a60 60 0 0 0-10-32" fill="none" stroke="${R}" stroke-width="5"/><path d="M96 180v-32l14-12 14 12v32z" fill="${P}"/>`+T(192,166,l,18,P,'start')+T(312,96,s,15,P));
const globe=(bg,l,sub='')=>W(bg,stars(24)+`<circle cx="150" cy="120" r="88" fill="#2c8f8a"/><path d="M92 76q40-34 78-12t-10 44-62 16-6-48zM150 140q46-10 58 14t-30 40-28-54z" fill="#7fb77e"/><path d="M150 32a88 88 0 0 1 0 176q46-88 0-176" fill="${I}" opacity=".2"/><path d="M150 120L262 60M150 120L272 104" stroke="${R}" stroke-width="3"/>`+T(290,92,l,20,P,'start')+T(268,170,sub,15,P));
const board=(bg,n)=>W(bg,Array.from({length:64},(_,i)=>`<path d="M${100+i%8*25} ${14+(i>>3)*25}h25v25h-25z" fill="${i<n?R:(i%8+(i>>3))%2?'#7b4a2b':P}"/>`).join('')+Array.from({length:Math.min(n,4)},(_,i)=>T(112.5+i*25,33,2**i,15)).join(''));
const tower=(bg,l)=>W(bg,`<path d="M0 200h400v30H0z" fill="${I}" opacity=".4"/><path d="M96 200V44h70v156z" fill="${P}"/><path d="M138 200V44h28v156z" fill="#d8c9a5"/><path d="M84 44h94V30H84z" fill="${G}"/><path d="M114 200v-34a17 17 0 0 1 34 0v34z" fill="${I}"/><circle cx="236" cy="52" r="12" fill="${R}" opacity=".5"/><circle cx="236" cy="84" r="12" fill="${R}" opacity=".7"/><circle cx="236" cy="150" r="14" fill="${R}"/><path d="M236 170v22m-7-8l7 9 7-9" stroke="${P}" stroke-width="3" fill="none"/>`+T(262,124,l,18,P,'start'));
const scope=(bg,a,b)=>W(bg,stars(40)+`<g transform="rotate(-22 200 110)"><path d="M90 86h190v48H90z" fill="${B}"/><path d="M90 112h190v22H90z" fill="${G}"/><path d="M280 78h26v64h-26z" fill="${P}"/><path d="M58 96h32v28H58z" fill="${P}"/></g><path d="M196 128l-40 92M204 128l40 92M200 128v92" stroke="${P}" stroke-width="7"/>`+T(330,190,a,16,P)+T(74,60,b,16,P));
const block=(bg,m,F)=>W(bg,`<path d="M0 180h400v50H0z" fill="${I}" opacity=".4"/><path d="M180 90h110v90H180z" fill="${P}"/><path d="M260 90h30v90h-30z" fill="#d8c9a5"/><path d="M60 128h84v-16l32 24-32 24v-16H60z" fill="${R}"/>`+T(222,142,m,20)+T(104,104,F,18,P));
const orbit=(bg,a,b,c=B)=>W(bg,stars(50)+`<ellipse cx="200" cy="112" rx="160" ry="74" fill="none" stroke="${P}" stroke-width="2" stroke-dasharray="5 7"/><circle cx="200" cy="112" r="38" fill="${c}"/><path d="M200 74a38 38 0 0 1 0 76q22-38 0-76" opacity=".25"/><circle cx="348" cy="84" r="13" fill="#8fd0e6"/>`+T(200,172,a,16,P)+T(344,58,b,16,P));
const star=(bg,n,l)=>{const p=Array.from({length:n*2},(_,i)=>{const q=i%2?46:92,t=rad(i*180/n-90);return `${(200+q*Math.cos(t)).toFixed(1)} ${(115+q*Math.sin(t)).toFixed(1)}`}).join('L');return W(bg,`<path d="M60 8h280v214H60z" fill="#d9ecef"/><path d="M${p}z" fill="#1f7f9c" stroke="${G}" stroke-width="5"/><circle cx="200" cy="115" r="30" fill="${P}"/>`+T(200,122,l,18))};
const poly=(bg,n,l)=>{const p=Array.from({length:n},(_,i)=>{const t=rad(i*360/n-90);return `${(200+94*Math.cos(t)).toFixed(1)} ${(115+94*Math.sin(t)).toFixed(1)}`});return W(bg,`<path d="M${p.join('L')}z" fill="${P}" stroke="${R}" stroke-width="5"/>${p.slice(2,-1).map(x=>`<path d="M${p[0]}L${x}" stroke="${G}" stroke-width="2"/>`).join('')}`+`<circle cx="200" cy="115" r="26" fill="${I}"/>`+T(200,122,l,18,P))};
const sext=(bg,l)=>W(bg,stars(30)+`<path d="M70 40A190 190 0 0 0 330 206" fill="none" stroke="${P}" stroke-width="24"/><path d="M70 40A190 190 0 0 0 330 206" fill="none" stroke="${G}" stroke-width="24" stroke-dasharray="2 14"/><path d="M286 36L90 116M286 36L190 190" stroke="${R}" stroke-width="3"/><circle cx="286" cy="36" r="9" fill="${B}"/>`+T(238,112,l,18,P));
const bars=(bg,h,lab)=>{const m=Math.max(...h),w=300/h.length;return W(bg,`<path d="M36 14h328v194H36z" fill="${P}"/>`+h.map((x,i)=>`<path d="M${50+i*w} 180h${w*.78}v${-140*x/m}h${-w*.78}z" fill="${i%2?R:B}"/>`+T(50+i*w+w*.39,199,lab[i],15)).join(''))};
const decay=(bg,k,l)=>W(bg,Array.from({length:64},(_,i)=>`<circle cx="${62+i%8*22}" cy="${38+(i>>3)*22}" r="8.5" fill="${i<64/2**k?'#9df08a':'#35525a'}"/>`).join('')+T(262,120,l,18,P,'start'));
const pile=(bg,l)=>W(bg,`<path d="M0 190h400v40H0z" fill="${I}" opacity=".5"/><path d="M40 190q70-120 130-104t90 104z" fill="#4a3f3a"/><path d="M120 190q50-60 80-40t60 40z" fill="#6b5b50"/><path d="M302 190v-64l-8-30h44l-8 30v64z" fill="#d9ecef"/><path d="M304 190v-22h24v22z" fill="#9df08a"/>`+T(200,46,l,18,P));
const lamp=(bg,l)=>W(bg,`<path d="M70 115L340 30v170z" fill="#9df08a" opacity=".25"/><path d="M70 115L200 74v82z" fill="#9df08a" opacity=".4"/><circle cx="70" cy="115" r="22" fill="#9df08a"/><path d="M200 74v82M340 30v170" stroke="${P}" stroke-width="5"/>`+T(200,186,'1 m',17,P)+T(326,222,l,17,P));
const sieve=(bg,n)=>W(bg,Array.from({length:40},(_,i)=>{const x=i+1;let p=x>1;for(let d=2;d*d<=x;d++)if(x%d===0)p=false;return `<path d="M${42+i%10*32} ${26+Math.floor(i/10)*44}h29v40h-29z" fill="${x===1||x<=4?(p?B:'#7f8f86'):P}"/>`+T(56.5+i%10*32,52+Math.floor(i/10)*44,x,16)}).join('')+T(200,222,`1 dan ${n} gacha`,16,P));
const shadow=(bg,a,b,c)=>W(bg,`<circle cx="352" cy="42" r="24" fill="${B}"/><path d="M0 186h400v44H0z" fill="${I}" opacity=".4"/><path d="M250 186V52h34v134z" fill="${P}"/><path d="M250 186H70l30-8h150z" fill="${I}"/><path d="M360 186v-38h7v38z" fill="${P}"/><path d="M360 186h-50l8-5h42z" fill="${I}"/>`+T(238,112,a,18,P,'end')+T(160,208,b,16,P)+T(338,208,c,15,P));
const map=(bg,l)=>W(bg,`<path d="M50 24l100 16 100-16 100 16v166l-100-16-100 16-100-16z" fill="#e8d6a4"/><path d="M150 40v166M250 24v166" stroke="#c9b27a" stroke-width="3"/><path d="M84 100q50-50 110-20t110 0q10 60-60 70T84 100z" fill="#7fb77e"/><circle cx="120" cy="100" r="7" fill="${R}"/><circle cx="276" cy="110" r="7" fill="${R}"/><path d="M120 100L276 110" stroke="${R}" stroke-width="3" stroke-dasharray="7 6"/>`+T(200,94,l,18));
const graph=(bg,d)=>W(bg,`<path d="M0 60q200 40 400 0v28q-200 40-400 0zM0 160q200-40 400 0v28q-200-40-400 0z" fill="#2f8fb8" opacity=".55"/>`+[[80,115],[200,36],[320,115],[200,194]].map((p,i,A)=>`<path d="M${p}L${A[(i+1)%4]}" stroke="${G}" stroke-width="7"/>`).join('')+`<path d="M80 115h240" stroke="${G}" stroke-width="7"/>`+[[80,115],[200,36],[320,115],[200,194]].map((p,i)=>`<circle cx="${p[0]}" cy="${p[1]}" r="23" fill="${P}"/>`+T(p[0],p[1]+7,d[i],20)).join(''));
const cube=(bg,l)=>W(bg,`<path d="M130 80l70-40 70 40-70 40z" fill="${P}"/><path d="M130 80v80l70 42v-82z" fill="${R}"/><path d="M270 80v80l-70 42v-82z" fill="#c23f22"/>`+T(296,130,l,18,P,'start'));
const pulse=(bg,l)=>W(bg,`<path d="M30 30h340v150H30z" fill="${I}"/><path d="M40 110h50l14-20 14 20h20l12-60 18 104 14-44h40l14-20 14 20h20l12-60 18 104 14-44h46" fill="none" stroke="#9df08a" stroke-width="4" stroke-linejoin="round"/>`+T(200,212,l,18,P));
const pend=(bg,a,b)=>W(bg,`<path d="M110 20h180v12H110z" fill="${G}"/><path d="M160 32v62M250 32L296 176" stroke="${P}" stroke-width="3"/><circle cx="160" cy="106" r="16" fill="${B}"/><circle cx="300" cy="188" r="18" fill="${R}"/>`+T(134,72,a,17,P,'end')+T(262,130,b,17,P,'end'));
const PIP={1:[4],2:[0,8],3:[0,4,8],4:[0,2,6,8],5:[0,2,4,6,8],6:[0,2,3,5,6,8]};
const dice=(bg,s)=>W(bg,[[60,3],[160,5],[260,2]].map(([x,n],j)=>`<rect x="${x}" y="${50+j%2*16}" width="80" height="80" rx="14" fill="${P}"/>`+PIP[n].map(k=>`<circle cx="${x+18+k%3*22}" cy="${68+j%2*16+Math.floor(k/3)*22}" r="7" fill="${I}"/>`).join('')).join('')+T(200,196,`Yig'indi: ${s}`,20,P));
const ellipse=(bg,a,b,c)=>W(bg,stars(36)+`<ellipse cx="200" cy="104" rx="150" ry="78" fill="none" stroke="${P}" stroke-width="3"/><path d="M200 104h150M200 104V26" stroke="${B}" stroke-width="2.5"/><circle cx="104" cy="104" r="17" fill="${B}"/><circle cx="296" cy="104" r="4" fill="${P}"/><circle cx="306" cy="49" r="9" fill="#8fd0e6"/>`+T(262,126,a,16,P)+T(210,66,b,16,P,'start')+T(104,214,c,16,P));
const hex=(bg,k)=>{let s='';const m=Math.min(k,4),q=88/(2*m+1);for(let x=-m;x<=m;x++)for(let y=-m;y<=m;y++)if(Math.abs(x+y)<=m)s+=`<circle cx="${(200+(x+y/2)*q*2.2).toFixed(1)}" cy="${(115+y*q*1.9).toFixed(1)}" r="${q.toFixed(1)}" fill="${x||y?P:R}"/>`;return W(bg,s)};
const barrel=(bg,r,h)=>W(bg,`<path d="M130 40q-26 75 0 150h140q26-75 0-150z" fill="#a5642f"/><path d="M200 40h70q26 75 0 150h-70z" fill="#7b4a2b"/><path d="M121 76h158M121 154h158" stroke="${B}" stroke-width="9"/><ellipse cx="200" cy="40" rx="70" ry="14" fill="#d79a5c"/><path d="M200 40h70" stroke="${I}" stroke-width="3"/>`+T(236,28,r,16,P)+T(312,120,h,16,P,'start'));
const press=(bg,a,b)=>W(bg,`<path d="M70 90v110h260V70h-90v90H130V90z" fill="#2f8fb8"/><path d="M64 90h72v14H64zM234 70h102v16H234z" fill="${P}"/><path d="M100 40v44m-9-11l9 12 9-12" stroke="${R}" stroke-width="6" fill="none"/><path d="M285 64V22m-10 12l10-13 10 13" stroke="${R}" stroke-width="8" fill="none"/>`+T(100,30,a,16,P)+T(200,58,b,16,P));
const pasc=bg=>W(bg,Array.from({length:6},(_,n)=>{let c=1,o='';for(let k=0;k<=n;k++){o+=`<circle cx="${200+(k-n/2)*42}" cy="${28+n*35}" r="16" fill="${(n+k)%2?B:P}"/>`+T(200+(k-n/2)*42,34+n*35,c,16);c=c*(n-k)/(k+1)}return o}).join(''));
const mount=(bg,l)=>W(bg,`<path d="M0 210L130 60l50 50 70-86 150 186v20H0z" fill="${Q}"/><path d="M250 24l150 186h-90z" fill="${I}" opacity=".4"/><path d="M250 24l34 42-20-4-14 14-16-14-16 2z" fill="${P}"/><path d="M60 40h12v110H60z" fill="${P}"/><path d="M63 80h6v68h-6z" fill="#8b98a5"/>`+T(84,60,l,16,P,'start'));
const wheels=(bg,n)=>W(bg,`<path d="M30 50h340v130H30z" fill="${G}"/><path d="M30 150h340v30H30z" fill="#a87420"/>`+[0,1,2].map(i=>`<circle cx="${100+i*100}" cy="120" r="38" fill="${P}"/>${Array.from({length:10},(_,k)=>`<path d="M${100+i*100} 84v9" stroke="${I}" stroke-width="3" transform="rotate(${k*36} ${100+i*100} 120)"/>`).join('')}<circle cx="${100+i*100}" cy="120" r="9" fill="${I}"/>`).join('')+T(200,34,n,18,P)+T(100,74,'yuzlik',14)+T(200,74,"o'nlik",14)+T(300,74,'birlik',14));
const coins=(bg,l)=>W(bg,[[90,6],[150,9],[210,4],[270,7],[330,3]].map(([x,n])=>Array.from({length:n},(_,i)=>`<ellipse cx="${x-10}" cy="${190-i*13}" rx="27" ry="10" fill="${G}"/><ellipse cx="${x-10}" cy="${186-i*13}" rx="27" ry="10" fill="${B}"/>`).join('')).join('')+T(200,42,l,18,P));
const compass=()=>W('#b8432b',`<ellipse cx="206" cy="208" rx="108" ry="14" fill="#8f2f1d"/><circle cx="200" cy="112" r="102" fill="${G}"/><path d="M200 10a102 102 0 0 1 0 204" fill="#a87420"/><circle cx="200" cy="112" r="88" fill="${P}"/>${DIR.map((_,i)=>`<path d="M200 27v${i%2?10:7}" stroke="${I}" stroke-width="3" transform="rotate(${i*45} 200 112)"/>`).join('')}`+T(200,54,'Sh',17)+T(259,118,'Sq',17)+T(200,186,'J',17)+T(141,118,"G'",17)+`<g id="needle" style="transform-origin:200px 112px;transition:transform .35s"><path d="M200 60l11 52h-22z" fill="#e0452a"/><path d="M200 164l11-52h-22z" fill="${Q}"/></g><circle cx="200" cy="112" r="8" fill="${B}"/>`);
const gears=([a,b])=>{const m=1.75,r=a*m,q=b*m,x=200-q;return W('#d9e3d6',`<path d="M0 206h400v24H0z" fill="#7b4a2b"/><path d="M34 8h332v200H34z" fill="${P}"/><g transform="translate(${x} 104)"><g id="g1">${gear(a,r,R)}</g></g><g transform="translate(${x+r+q} 104)"><g id="g2" transform="rotate(${180/b})">${gear(b,q,G)}</g></g>`+T(x,104+r+24,a+' tish',16)+T(Math.min(330,x+r+q*1.9),28,b+' tish',16))};
const rocket=([,,t,E],ok)=>W(I,`${stars(46)}<circle cx="54" cy="246" r="112" fill="#2c8f8a"/><path d="M-8 160q46-24 74 4t60 14l-14 70H-10z" fill="#7fb77e"/><g transform="rotate(-10 250 100)"><path d="M150 100L40 84v32z" fill="${R}"/><path d="M155 100L84 92v16z" fill="${B}"/><path d="M150 66l-28-26h48l40 26zM150 134l-28 26h48l40-26z" fill="#c23f22"/><path d="M146 66h110q62 4 92 34-30 30-92 34H146z" fill="${P}"/><path d="M146 100h202q-30 30-92 34H146z" fill="#c5dcd3"/><circle cx="268" cy="98" r="19" fill="${Q}" stroke="${B}" stroke-width="5"/></g>`+T(292,190,`Kemada: ${t} yil`,18,P)+T(76,212,`Yerda: ${ok?E:'?'} yil`,18,P));
const energy=([m])=>W(R,`${Array.from({length:18},(_,i)=>`<path d="M200 112L-60 90v44z" fill="${B}" transform="rotate(${i*20} 200 112)"/>`).join('')}<circle cx="200" cy="112" r="80" fill="${P}"/><path d="M168 146l6-56h52l6 56z" fill="${G}"/><path d="M200 90h26l6 56h-32z" fill="#a87420"/><path d="M186 90v-9a14 14 0 0 1 28 0v9" fill="none" stroke="#a87420" stroke-width="7"/>`+T(200,174,m,16));
const eclipse=()=>W('#123f4a',`${stars(34)}${Array.from({length:14},(_,i)=>`<path d="M200 128q${i%2?14:20}-60 0-${i%2?88:112}q-${i%2?14:20} ${i%2?28:52} 0 ${i%2?88:112}" fill="${P}" opacity=".5" transform="rotate(${i*25.7} 200 128)"/>`).join('')}<circle cx="200" cy="128" r="58" fill="${B}"/><circle cx="200" cy="128" r="54" fill="#07302f"/><path d="M14 46Q200 8 390 46" fill="none" stroke="${R}" stroke-width="4"/><circle cx="14" cy="46" r="8" fill="${P}"/>`+T(10,74,'Yulduz',15,P,'start')+T(388,70,'Yerga',15,P,'end'));
const sq=(bg,p)=>W(bg,`<path d="M90 20h130v130H90z" fill="${R}"/><path d="M220 20h50v130h-50zM90 150h130v50H90z" fill="${B}"/><path d="M220 150h50v50h-50z" fill="none" stroke="${P}" stroke-width="3" stroke-dasharray="6 5"/>`+T(155,92,'x²',28)+T(245,92,p+'x',18)+T(155,182,p+'x',18)+T(245,182,'?',20,P));
const scale=(bg,a,b)=>W(bg,`<path d="M196 40h8v150h-8zM150 190h100v14H150z" fill="${B}"/><path d="M50 52h300v8H50z" fill="${B}"/><path d="M90 60L40 132h100zM310 60l-50 72h100z" fill="none" stroke="${P}" stroke-width="3"/><path d="M34 132h112q-10 30-56 30t-56-30zM254 132h112q-10 30-56 30t-56-30z" fill="${P}"/>`+T(90,153,a,18)+T(310,153,b,18));
const C=(n,k)=>{let c=1;for(let i=0;i<k;i++)c=c*(n-i)/(i+1);return Math.round(c)};
const pf=n=>{let c=0;for(let x=2;x<=n;x++){let p=1;for(let d=2;d*d<=x;d++)if(x%d===0)p=0;c+=p}return c};
const TR=[[3,4,5],[5,12,13],[8,15,17],[7,24,25],[20,21,29]];

return [
{nom:'Albert Eynshteyn',yil:'1879–1955',kim:'nisbiylik nazariyasi muallifi',b:[
S('1884','Sirli kompas',"5 yoshida otasi unga kompas ko'rsatadi. Strelkani ko'rinmas kuch burayotgani uni hayratga soladi.",
 r=>{let v;do v=[0,0,0].map(()=>45*r.n(1,6));while(mod(v[0]-v[1]+v[2],360)===0);return[...v,mod(v[0]-v[1]+v[2],360)]},
 ([a,b,c])=>`Sayohatchi shimolga qarab turibdi. U o'ngga ${a}°, keyin chapga ${b}°, so'ng yana o'ngga ${c}° burildi. Strelkani u endi qarab turgan tomonga buring.`,
 "O'ngga burilish qo'shiladi, chapga burilish ayriladi. To'liq aylanish 360°.",
 ([a,b,c,m])=>{const s=a-b+c;return `${a}° − ${b}° + ${c}° = ${String(s).replace('-','−')}°${s!==m?`, bu ${m}° bilan bir xil`:''}. Yo'nalish: ${DIR[m/45].toLowerCase()}.`},compass,{tur:'kompas'}),
S('1891','Geometriya kitobi',"12 yoshida qo'liga geometriya kitobi tushadi. U kitobni keyinchalik \"muqaddas\" deb eslaydi.",
 r=>{const t=r.p(TR),k=r.n(2,5);return t.map(x=>x*k)},([a,b])=>`To'g'ri burchakli uchburchakning katetlari ${a} va ${b}. Gipotenuzani toping.`,
 'Pifagor teoremasi: c² = a² + b².',([a,b,c])=>`c² = ${a}² + ${b}² = ${a*a} + ${b*b} = ${c*c}, demak c = ${c}.`,([a,b,c],ok)=>tri(B,a,b,ok?c:'?')),
S('1902','Patent idorasi',"O'qituvchilik ishi topilmaydi. U Bern shahridagi patent idorasida ixtirolarni tekshira boshlaydi.",
 r=>{const[a,b]=r.p([[24,36],[20,50],[18,30],[16,40],[28,42],[24,40],[18,48],[20,32]]),g=gcd(a,b),k=r.n(2,8);return[a,b,b/g*k,a/g*k]},
 ([a,b,n])=>`Stolingizga mexanizm chizmasi keldi. ${a} tishli g'ildirak ${n} marta aylansa, unga ulangan ${b} tishli g'ildirak necha marta aylanadi?`,
 "Ikkala g'ildirakdan o'tgan tishlar soni teng.",([a,b,n,q])=>`O'tgan tishlar: ${a} · ${n} = ${a*n}. Ikkinchi g'ildirak: ${a*n} : ${b} = ${q} marta.`,gears,{tur:'tish'}),
S('1905','Sekinlashgan vaqt',"\"Mo'jizalar yili\". Maxsus nisbiylik nazariyasiga ko'ra, juda tez uchayotgan kemada vaqt Yerdagidan sekinroq o'tadi.",
 r=>{const k=r.n(1,9);return r.n(0,1)?[.6,.8,4*k,5*k]:[.8,.6,3*k,5*k]},
 ([v,,t])=>`Kema yorug'lik tezligining ${uz(v)} qismi bilan uchmoqda. Kemada ${t} yil o'tdi. Yerda necha yil o'tadi? Yerdagi vaqt = kemadagi vaqt : √(1 − v²).`,
 ([v])=>`Avval v² ni toping: ${uz(v)} · ${uz(v)}. Keyin uni 1 dan ayirib, ildiz chiqaring.`,
 ([v,q,t,E])=>`√(1 − ${uz(v)}²) = √${uz(+(1-v*v).toFixed(2))} = ${uz(q)}. ${t} : ${uz(q)} = ${E} yil.`,rocket),
S('1905','E = mc²',"O'sha yilning o'zida u massa va energiya bir narsaning ikki ko'rinishi ekanini ko'rsatadi.",
 r=>{const[m,p,k]=r.p([['1 milligramm','10⁻⁶',-6],['10 milligramm','10⁻⁵',-5],['100 milligramm','10⁻⁴',-4],['1 gramm','10⁻³',-3],['10 gramm','10⁻²',-2],['100 gramm','10⁻¹',-1],['10 kilogramm','10¹',1]]);return[m,p,16+k]},
 ([m])=>`${m} modda butunlay energiyaga aylansa, E = 9 · 10ⁿ joul bo'ladi. n nechaga teng? (c = 3 · 10⁸ m/s)`,
 'Massani kilogrammda, 10 ning darajasi qilib yozing. Keyin c² ni hisoblang.',([,p,n])=>`c² = (3 · 10⁸)² = 9 · 10¹⁶. E = ${p} · 9 · 10¹⁶ = 9 · 10ⁿ, bunda n = ${n}.`,energy),
S('1919','Quyosh tutilishi',"29-may kuni olimlar tutilish paytida yulduz nuri Quyosh yonida egilishini o'lchaydi. Umumiy nisbiylik nazariyasi tasdiqlanadi.",
 r=>{const n=r.p([2,4,5,7,10,14,20,25,35,50]);return[uz(+(1.75/n).toFixed(4)),n]},
 ([d])=>`Quyosh chetidan o'tgan nur 1,75″ (yoy sekundi) ga egiladi. Quyosh markazigacha masofa necha marta ortsa, egilish shuncha marta kamayadi. Nur ${d}″ ga egilgan bo'lsa, u markazdan necha Quyosh radiusi uzoqda o'tgan?`,
 ([d])=>`Masofa = 1,75 : ${d}.`,([d,n])=>`1,75 : ${d} = ${n}. Nur markazdan ${n} Quyosh radiusi masofasida o'tgan.`,eclipse),
S('1933',"Uchta uy jumbog'i","U AQShga ko'chadi va umrining oxirigacha Prinstonda ishlaydi. Mashhur \"Eynshteyn jumbog'i\" unga nisbat beriladi, lekin uni aynan u tuzganiga dalil yo'q. Bu uning kichik nusxasi.",
 jumboq,v=>`${cap(v.V[2][v.q])}ni kim boqadi? Uylar chapdan o'ngga 1, 2, 3. Kataklarni bosib, uchala uyni to'ldiring.`,
 v=>`1-uyning rangi: ${v.V[0][v.yech[0][0]-1]}.`,
 v=>{const h=v.yech.findIndex(x=>x[2]-1===v.q);return `${cap(v.V[2][v.q])}ni ${v.V[1][v.yech[h][1]-1]} boqadi. `+v.yech.map((x,i)=>`${i+1}-uy: ${x.map((o,k)=>v.V[k][o-1]).join(', ')}.`).join(' ')},riddlePic,{tur:'uylar'})]},

{nom:'Muhammad al-Xorazmiy',yil:'taxm. 780–850',kim:'algebra asoschisi, Xorazm farzandi',b:[
S('taxm. 820','Al-jabr',"Bag'doddagi \"Donishmandlik uyi\"da mashhur kitobini yozadi. \"Algebra\" so'zi kitob nomidagi \"al-jabr\"dan kelib chiqqan.",
 r=>{const x=r.n(3,15),c=r.n(1,4),a=c+r.n(1,5),b=r.n(2,20),d=(a-c)*x-b;return d>0?[a,b,c,d,x]:[a,1,c,(a-c)*x-1,x]},
 ([a,b,c,d])=>`Tenglamani yeching: ${a}x − ${b} = ${c===1?'':c}x + ${d}. x nechaga teng?`,
 "Al-jabr: ayrilayotgan sonni tenglikning boshqa tomoniga qo'shib o'tkazing.",
 ([a,b,c,d,x])=>`${a}x − ${c===1?'':c}x = ${d} + ${b}, ya'ni ${a-c}x = ${d+b}. x = ${x}.`,([a,b,c,d])=>scale('#1f6f63',`${a}x − ${b}`,`${c===1?'':c}x + ${d}`)),
S('taxm. 820','Kvadratni to\'ldirish',"U kvadrat tenglamalarni kvadrat va to'g'ri to'rtburchak chizib yechadi. Kitobidagi mashhur misol: x² + 10x = 39.",
 r=>{const x=r.n(2,12),p=r.n(2,8);return[p,x*x+2*p*x,x]},([p,q])=>`x² + ${2*p}x = ${q} tenglamaning musbat yechimini toping.`,
 ([p])=>`Ikkala tomonga ${p}² qo'shing: chap tomon (x + ${p})² bo'ladi.`,([p,q,x])=>`(x + ${p})² = ${q} + ${p*p} = ${q+p*p} = ${x+p}². x = ${x+p} − ${p} = ${x}.`,([p])=>sq('#1f6f63',p)),
S('taxm. 820',"Meros masalasi","Kitobining katta qismi merosni bo'lish masalalariga bag'ishlangan.",
 r=>{const s=r.n(1,4),d=r.n(1,4),k=r.n(5,40)*5;return[s,d,(2*s+d)*k,k]},
 ([s,d,q])=>`${q} dirham ${s} o'g'il va ${d} qizga bo'linadi. Har bir o'g'il har bir qizdan ikki barobar ko'p oladi. Bir qizga necha dirham tegadi?`,
 "O'g'ilning ulushini 2 qism, qiznikini 1 qism deb oling.",([s,d,q,k])=>`Jami 2 · ${s} + ${d} = ${2*s+d} qism. ${q} : ${2*s+d} = ${k} dirham.`,([,,q])=>coins('#1f6f63',`${q} dirham`)),
S('taxm. 825','Hind raqamlari',"U o'nta raqam bilan hisoblashni tushuntiradi. Kitobi lotinchaga o'girilgach, uning ismidan \"algoritm\" so'zi paydo bo'ladi.",
 r=>{const x=r.n(4,30),a=r.n(3,9),b=r.n(5,40),c=r.n(2,4);return[a,b,c,(x*a+b)*c,x]},
 ([a,b,c,q])=>`Algoritm: sonni ${a} ga ko'paytir, ${b} ni qo'sh, natijani ${c} ga ko'paytir. Natija ${q} chiqdi. Boshidagi son nechta edi?`,
 'Amallarni oxiridan boshiga qarab, teskarisiga bajaring.',([a,b,c,q,x])=>`${q} : ${c} = ${q/c}. ${q/c} − ${b} = ${q/c-b}. ${q/c-b} : ${a} = ${x}.`,([,,,q])=>note('#1f6f63',`? → ${q}`,'algoritm')),
S('taxm. 833',"Yer tasviri","\"Kitob surat al-arz\" asarida shahar, tog' va dengizlarning kenglik va uzunliklarini jamlaydi.",
 r=>{const h=r.n(2,9);return[15*h+r.n(5,40),h].reduce((_,x,i,A)=>[A[0]-15*h,A[0],h])},
 ([a,b])=>`Bir shahar ${a}°, ikkinchisi ${b}° sharqiy uzunlikda. Yer bir soatda 15° aylanadi. Ikki shaharda tush vaqti necha soat farq qiladi?`,
 'Avval uzunliklar ayirmasini toping.',([a,b,h])=>`${b}° − ${a}° = ${b-a}°. ${b-a} : 15 = ${h} soat.`,([a,b])=>globe('#1b3f55',`${b-a}°`))]},

{nom:'Arximed',yil:'taxm. mil. avv. 287–212',kim:'Sirakuzalik matematik va muhandis',b:[
S('Yoshligi','Richag',"\"Menga tayanch nuqtasi bering, Yerni ko'taraman\" degan mashhur gap unga nisbat beriladi.",
 r=>{const m=r.n(2,12)*10,d=r.n(1,3),k=r.n(2,8);return[m*k,d,d*k,m]},
 ([M,d,D])=>`Richagning bir uchida, tayanchdan ${d} m masofada ${M} kg tosh turibdi. Ikkinchi uchi tayanchdan ${D} m uzoqda. Muvozanat uchun u yerga necha kg yuk kerak?`,
 "Muvozanat: massa · yelka ikkala tomonda teng.",([M,d,D,m])=>`${M} · ${d} = ${M*d}. ${M*d} : ${D} = ${m} kg.`,([M,d,D],ok)=>lever('#8a5a2b',M+' kg',d+' m','? kg',D+' m')),
S('Saroyda','Podshoh toji',"Rivoyatga ko'ra, u toj sof oltindanmi yoki yo'qligini suvga botirib aniqlagan.",
 r=>{const v=r.n(3,20)*10;return[v*19.3,v]},([m])=>`Toj massasi ${uz(m)} g. Oltinning zichligi 19,3 g/sm³. Toj sof oltindan bo'lsa, u necha sm³ suvni siqib chiqaradi?`,
 'Hajm = massa : zichlik.',([m,v])=>`${uz(m)} : 19,3 = ${v} sm³. Suv bundan ko'p siqib chiqarilsa, tojga yengilroq metall qo'shilgan.`,([m])=>tank('#8a5a2b',uz(m)+' g','? sm³','toj'),),
S('Asar',"π soni","\"Doirani o'lchash\" asarida 96 tomonli ko'pburchaklar yordamida π ning 3 10/71 va 3 1/7 orasida ekanini isbotlaydi.",
 r=>{const k=r.n(2,15);return[7*k,22*k]},([d])=>`Doira diametri ${d} sm. π ≈ 22/7 deb olib, aylana uzunligini toping (sm).`,
 'C = π · d.',([d,c])=>`${d} · 22/7 = ${d/7} · 22 = ${c} sm.`,([d])=>ring('#8a5a2b',`d = ${d} sm`)),
S('Asar','Shar va silindr',"Shar hajmi uni o'rab turgan silindr hajmining 2/3 qismi ekanini topadi. Shu shaklni qabriga chizishni so'ragani aytiladi.",
 r=>{const k=r.n(5,60);return[3*k,2*k]},([v])=>`Shar silindr ichiga taqalib joylashgan. Silindr hajmi ${v} sm³. Shar hajmi necha sm³?`,
 'Shar silindrning 2/3 qismini egallaydi.',([v,s])=>`${v} · 2/3 = ${s} sm³.`,()=>cyl('#8a5a2b')),
S('Asar',"Parabola yuzi","Parabola segmentini cheksiz ko'p uchburchakka bo'lib, uning yuzini aniq hisoblaydi.",
 r=>{const k=r.n(4,40);return[3*k,4*k]},([a])=>`Segment ichiga chizilgan birinchi uchburchak yuzi ${a}. Keyingi qatlamlar yuzi har safar 4 marta kamayadi: ${a} + ${uz(a/4)} + ${uz(a/16)} + … Butun yig'indi nechaga teng?`,
 "Cheksiz geometrik progressiya: S = a : (1 − 1/4).",([a,s])=>`S = ${a} : 3/4 = ${a} · 4/3 = ${s}.`,()=>parab('#8a5a2b'))]},

{nom:'Abu Rayhon Beruniy',yil:'973–1048',kim:"Xorazmlik qomusiy olim",b:[
S('990',"Kat kengligi","17 yoshida Quyoshning eng katta balandligini kuzatib, Kat shahrining kengligini hisoblaydi.",
 r=>{const h=r.n(44,58);return[h,90-h]},([h])=>`Bahorgi tengkunlikda tush paytida Quyosh ufqdan ${h}° balandda. Joyning shimoliy kengligi necha gradus?`,
 'Tengkunlikda: kenglik = 90° − Quyosh balandligi.',([h,f])=>`90° − ${h}° = ${f}°.`,([h])=>sunalt('#2a5a86',h+'°')),
S('taxm. 1000','Taqvimlar kitobi',"\"Qadimgi xalqlardan qolgan yodgorliklar\" asarida turli xalqlarning taqvimlarini solishtiradi.",
 r=>{const n=r.n(4,30);return[n,11*n]},([n])=>`Quyosh yilini 365 kun, qamariy yilni 354 kun deb oling. ${n} yilda ikki taqvim orasidagi farq necha kunga yetadi?`,
 'Avval bir yillik farqni toping.',([n,q])=>`365 − 354 = 11 kun. 11 · ${n} = ${q} kun.`,()=>note('#2a5a86','365 va 354','kun')),
S('taxm. 1000',"Shaxmat donlari","Shaxmat taxtasidagi don haqidagi mashhur masalani ham hisoblagan: har katakda don avvalgisidan ikki marta ko'p.",
 r=>{const n=r.n(5,12);return[n,2**n-1]},([n])=>`Birinchi katakda 1 ta, ikkinchisida 2 ta, uchinchisida 4 ta don. Dastlabki ${n} ta katakda jami nechta don bor?`,
 "Yig'indi keyingi katakdagi dondan bitta kam bo'ladi.",([n,s])=>`2 ning ${n}-darajasi ${s+1}. ${s+1} − 1 = ${s} ta don.`,([n])=>board('#2a5a86',n)),
S('taxm. 1020','Yer aylanasi',"Nandana qal'asi yonidagi tog'dan ufqning pasayish burchagini o'lchab, Yer radiusini hayratlanarli aniqlikda topadi.",
 r=>{const w=r.n(108,114),k=r.n(2,8);return[k,w*k,w*360]},([k,d])=>`Meridian bo'ylab ${k}° yoyning uzunligi ${d} km chiqdi. Shunga ko'ra Yer aylanasining uzunligi necha km?`,
 'Avval 1° ga necha km to\'g\'ri kelishini toping.',([k,d,q])=>`${d} : ${k} = ${d/k} km. ${d/k} · 360 = ${q} km.`,([k,d])=>globe('#1b3f55',k+'°',d+' km')),
S('Keksaligi',"Toshlarning og'irligi","\"Mineralogiya\" asarida maxsus idish yordamida metall va qimmatbaho toshlarning solishtirma og'irligini juda aniq o'lchaydi.",
 r=>{const[n,p]=r.p([['Yoqut',4],['Kvars',2.6],['Zumrad',2.7],['Temir',7.8],['Mis',8.9],["Qo'rg'oshin",11.3]]),v=r.n(2,9)*10;return[n,+(p*v).toFixed(1),v,p]},
 ([n,m,v])=>`${n} namunasining massasi ${uz(m)} g, u ${v} sm³ suvni siqib chiqardi. Zichligi necha g/sm³?`,
 'Zichlik = massa : hajm.',([n,m,v,p])=>`${uz(m)} : ${v} = ${uz(p)} g/sm³.`,([n,m,v])=>tank('#2a5a86',uz(m)+' g',v+' sm³','tosh'))]},

{nom:'Isaak Nyuton',yil:'1643–1727',kim:'mexanika qonunlari muallifi',b:[
S('1665','Binom formulasi',"Vabo tufayli Kembrij yopiladi. Uyda ishlagan Nyuton qavslarni istalgan darajaga ko'tarish formulasini topadi.",
 r=>{const n=r.n(5,14);return[n,n*(n-1)/2]},([n])=>`(1 + x) ning ${n}-darajasi ochilganda x² oldidagi koeffitsient nechaga teng?`,
 'n(n − 1) : 2.',([n,k])=>`${n} · ${n-1} : 2 = ${k}.`,([n])=>pasc('#5b3a6e')),
S('1666','Olma tushishi',"Bog'da tushgan olma uni Oyni ham shu kuch tutib turibdimi, degan o'yga soladi. Buni Nyutonning o'zi do'stlariga so'zlab bergan.",
 r=>{const t=r.n(2,9);return[5*t*t,t]},([h])=>`Jism ${h} m balandlikdan erkin tushdi. g = 10 m/s² deb oling. U necha sekundda yerga yetadi?`,
 'h = g · t² : 2.',([h,t])=>`t² = 2 · ${h} : 10 = ${t*t}. t = ${t} s.`,([h])=>tower('#5b3a6e',h+' m')),
S('1668',"Ko'zguli teleskop","Linza o'rniga botiq ko'zgu ishlatib, birinchi amaliy ko'zguli teleskopni yasaydi.",
 r=>{const f=r.n(4,25),k=r.n(10,40);return[f*k,f,k]},([F,f])=>`Teleskop ko'zgusining fokus masofasi ${F} mm, okulyarniki ${f} mm. Teleskop necha marta kattalashtiradi?`,
 "Kattalashtirish = ko'zgu fokusi : okulyar fokusi.",([F,f,k])=>`${F} : ${f} = ${k} marta.`,([F,f])=>scope(I,f+' mm',F+' mm')),
S('1687','Ikkinchi qonun',"\"Natural falsafaning matematik asoslari\" kitobida harakatning uch qonunini bayon qiladi.",
 r=>{const m=r.n(3,40),a=r.n(2,12);return[m,a*m,a]},([m,F])=>`${m} kg jismga ${F} N kuch ta'sir qilyapti, ishqalanish yo'q. Tezlanish necha m/s²?`,
 'F = m · a.',([m,F,a])=>`a = ${F} : ${m} = ${a} m/s².`,([m,F])=>block('#5b3a6e',m+' kg',F+' N')),
S('1687',"Butun olam tortishishi","Shu kitobda olma ham, Oy ham bitta qonunga bo'ysunishini ko'rsatadi: kuch masofa kvadratiga teskari proporsional.",
 r=>{const k=r.n(2,8),q=r.n(3,20);return[k*k*q,k,q]},([F,k])=>`Ikki jism orasidagi tortishish kuchi ${F} N. Masofa ${k} marta ortsa, kuch necha N bo'ladi?`,
 ([,k])=>`Masofa ${k} marta ortsa, kuch ${k}² marta kamayadi.`,([F,k,q])=>`${F} : ${k*k} = ${q} N.`,()=>orbit(I,'Yer','Oy','#2c8f8a'))]},

{nom:"Mirzo Ulug'bek",yil:'1394–1449',kim:'Samarqand rasadxonasi asoschisi',b:[
S('1420','Madrasa naqshlari',"Samarqandda madrasasi qurib bitkaziladi. Uning peshtoqini yulduzli naqshlar bezaydi, ichida matematika va astronomiya o'qitiladi.",
 r=>{const n=r.p([5,6,8,9,10,12,15,18,20]);return[n,360/n]},([n])=>`Naqshdagi yulduzning ${n} ta uchi bor va ular bir xil oraliqda joylashgan. Qo'shni uchlar orasidagi markaziy burchak necha gradus?`,
 "To'liq aylana 360°.",([n,q])=>`360° : ${n} = ${q}°.`,([n])=>star('#1d4f7a',n,'?°')),
S('1428','Ulkan sekstant',"Radiusi taxminan 40 metr bo'lgan sekstant quriladi. Unda 1° yoy qariyb 70 sm, shuning uchun juda mayda burchaklarni ham o'lchash mumkin.",
 r=>{const k=r.n(1,9);return[7*k,6*k]},([s])=>`Sekstantda 1° yoy 70 sm. Quyosh nuri belgidan ${s} sm surildi. Bu necha yoy minuti? (1° = 60 minut)`,
 '1 minutga 70 : 60 sm to\'g\'ri keladi. Proporsiya tuzing.',([s,m])=>`${s} · 60 : 70 = ${m} minut.`,([s])=>sext(I,s+' sm')),
S('1437','Yulduzlar jadvali',"\"Ziji jadidi Ko'ragoniy\"da 1018 ta yulduzning o'rni beriladi.",
 r=>{const d=r.n(2,38);return[d,50+d]},([d])=>`Samarqand kengligini 40° deb oling. Og'ishi +${d}° bo'lgan yulduz janub tomonda meridiandan o'tmoqda. Uning ufqdan balandligi necha gradus? Balandlik = 90° − kenglik + og'ish.`,
 'Avval 90° dan kenglikni ayiring.',([d,h])=>`90° − 40° + ${d}° = ${h}°.`,()=>sunalt(I,'?°','Yulduz')),
S('1437','Yil uzunligi',"Zijda yulduz yili 365 kun 6 soat 10 minut 8 sekund deb berilgan. Bu hozirgi qiymatdan atigi 58 sekund farq qiladi.",
 r=>{const n=r.n(3,20);return[n,58*n]},([n])=>`Yiliga 58 sekund xato ${n} yilda necha sekund bo'lib yig'iladi?`,
 "58 ni 60 − 2 deb hisoblash qulay.",([n,q])=>`58 · ${n} = 60 · ${n} − 2 · ${n} = ${q} sekund.`,()=>note('#1d4f7a','365 kun 6 soat','10 minut 8 sekund')),
S('1437','Sinuslar jadvali',"Zijga juda aniq sinus va tangens jadvallari ham kiritilgan.",
 r=>{const[s,k]=r.p([[.6,6],[.8,8],[.5,5]]),c=r.n(2,15);return[s,10*c,k*c]},([s,c])=>`To'g'ri burchakli uchburchakning gipotenuzasi ${c}, o'tkir burchagining sinusi ${uz(s)}. Shu burchak qarshisidagi katetni toping.`,
 'sin α = qarshi katet : gipotenuza.',([s,c,a])=>`${c} · ${uz(s)} = ${a}.`,([s,c,a],ok)=>tri('#1d4f7a',ok?a:'?','',c).replace('?','?'))]},

{nom:'Karl Fridrix Gauss',yil:'1777–1855',kim:'"matematiklar qiroli"',b:[
S('Bolaligi',"1 dan 100 gacha","Hikoya qilishlaricha, maktabda o'qituvchi sonlarni qo'shishni buyurganda, kichik Gauss javobni bir zumda topgan.",
 r=>{const n=r.n(3,20)*10;return[n,n*(n+1)/2]},([n])=>`1 + 2 + 3 + … + ${n} yig'indini toping.`,
 'Birinchi va oxirgi sonni juftlang.',([n,s])=>`${n} · ${n+1} : 2 = ${s}.`,()=>bars('#3f4a7a',[1,2,3,4,5,6,7,8],[1,2,3,4,5,6,7,8])),
S('1796',"17 burchak","18 yoshida muntazam 17 burchakni sirkul va chizg'ich bilan yasash mumkinligini isbotlaydi va matematik bo'lishga qaror qiladi.",
 r=>{const n=r.n(7,20);return[n,n*(n-3)/2]},([n])=>`Qavariq ${n} burchakning nechta diagonali bor?`,
 'n(n − 3) : 2.',([n,d])=>`${n} · ${n-3} : 2 = ${d}.`,([n])=>poly('#3f4a7a',n,n)),
S('1801','Qoldiqlar arifmetikasi',"\"Arifmetik tadqiqotlar\" kitobida taqqoslamalar tilini va ≡ belgisini kiritadi.",
 r=>{const m=r.p([7,9,11,13]),a=r.n(20,90),b=r.n(20,90);return[a,b,m,a*b%m]},([a,b,m])=>`${a} · ${b} ko'paytmani ${m} ga bo'lganda qoldiq nechaga teng?`,
 "Avval har bir sonning qoldig'ini toping, keyin ularni ko'paytiring.",([a,b,m,q])=>`${a} ning qoldig'i ${a%m}, ${b} niki ${b%m}. ${a%m} · ${b%m} = ${(a%m)*(b%m)}, uning qoldig'i ${q}.`,([a,b,m])=>note('#3f4a7a',`${a}·${b} ≡ ?`,`mod ${m}`)),
S('1809',"O'lchov xatolari","Yo'qolgan Serera mitti sayyorasini hisoblab topgach, eng kichik kvadratlar usulini e'lon qiladi. Bir kattalik ko'p marta o'lchansa, eng yaxshi qiymat o'rtacha bo'ladi.",
 r=>{const m=r.n(40,90),a=r.n(1,6),b=r.n(1,6),c=r.n(1,6);return[m+a,m-b,m+c,m-a+b-c,m]},v=>`Burchak to'rt marta o'lchandi: ${v.slice(0,4).map(x=>x+'°').join(', ')}. Eng ishonchli qiymat necha gradus?`,
 "Yig'indini 4 ga bo'ling.",v=>`(${v.slice(0,4).join(' + ')}) : 4 = ${v[4]*4} : 4 = ${v[4]}°.`,v=>bars('#3f4a7a',v.slice(0,4),v.slice(0,4))),
S('1833','Telegraf',"Fizik Veber bilan Gyottingenda elektromagnit telegraf quradi. Harflar ikki xil signal bilan uzatiladi.",
 r=>{const n=r.n(3,10);return[n,2**n]},([n])=>`Har bir signal chapga yoki o'ngga bo'ladi. ${n} ta signaldan iborat nechta turli kod tuzish mumkin?`,
 'Har signal variantlar sonini 2 marta oshiradi.',([n,q])=>`2 ni ${n} marta o'zaro ko'paytiramiz: ${q}.`,()=>note('#3f4a7a','← → → ← →','signal'))]},

{nom:'Mariya Kyuri',yil:'1867–1934',kim:'ikki fan bo\'yicha Nobel mukofoti sohibasi',b:[
S('1898','Yangi elementlar',"Eri Pyer bilan poloniy va radiyni kashf etadi. Poloniyga vatani Polsha nomini beradi.",
 r=>{const n=r.n(1,8);return[n,238-4*n]},([n])=>`Uran-238 yadrosi parchalanish zanjirida ${n} ta alfa zarra chiqardi. Har bir alfa zarraning massa soni 4. Hosil bo'lgan yadroning massa soni nechaga teng? (Beta parchalanish massa sonini o'zgartirmaydi)`,
 'Har alfa parchalanishda massa soni 4 ga kamayadi.',([n,a])=>`238 − 4 · ${n} = ${a}.`,()=>orbit('#26323a','U-238','α','#9df08a')),
S('1902',"Tonnalab ruda","Sovuq saroyda bir necha tonna rudani qayta ishlab, taxminan 0,1 gramm toza radiy xlorid ajratib oladi.",
 r=>{const c=r.p([4,5,10,12.5,20,25]);return[c,100/c]},([c])=>`Faraz qiling, 1 tonna rudadan ${uz(c)} mg modda ajraladi. 0,1 g olish uchun necha tonna ruda kerak?`,
 '0,1 g = 100 mg.',([c,q])=>`100 : ${uz(c)} = ${q} tonna.`,()=>pile('#26323a','1 tonna → ? mg')),
S('1903','Birinchi Nobel',"Radioaktivlik tadqiqotlari uchun Pyer Kyuri va Anri Bekkerel bilan birga fizika bo'yicha Nobel mukofotini oladi.",
 r=>{const k=r.n(2,6),m=r.n(1,9);return[m*2**k,k,m]},([M,k])=>`Poloniy-210 ning yarimyemirilish davri taxminan 138 kun. Boshida ${M} mg bor edi. ${138*k} kundan keyin necha mg qoladi?`,
 'Nechta yarimyemirilish davri o\'tganini toping.',([M,k,m])=>`${138*k} : 138 = ${k} davr. ${M} : ${2**k} = ${m} mg.`,([,k])=>decay('#26323a',k,'qolgani')),
S('1911','Ikkinchi Nobel',"Radiy va poloniy uchun kimyo bo'yicha ham Nobel mukofotini oladi.",
 r=>{const k=r.n(2,6);return[2**k,1600*k]},([q])=>`Radiy-226 ning yarimyemirilish davri taxminan 1600 yil. Undan 1/${q} qismi qolishi uchun necha yil kerak?`,
 ([q])=>`${q} soni 2 ning nechanchi darajasi?`,([q,t])=>`${q} soni 2 ning ${t/1600}-darajasi. ${t/1600} · 1600 = ${t} yil.`,([q])=>decay('#26323a',Math.log2(q),'1/'+q)),
S('1914',"Rentgen mashinalari","Birinchi jahon urushida yaradorlar uchun ko'chma rentgen mashinalarini tashkil qiladi. Ularni \"kichik Kyurilar\" deb atashgan.",
 r=>{const k=r.n(2,9),q=r.n(2,12);return[k*k*q,k,q]},([I0,k])=>`Nuqtaviy manbadan 1 m masofada nurlanish ${I0} birlik. ${k} m masofada necha birlik bo'ladi?`,
 'Nurlanish masofa kvadratiga teskari proporsional.',([I0,k,q])=>`${I0} : ${k}² = ${I0} : ${k*k} = ${q}.`,([,k])=>lamp('#26323a',k+' m'))]},

{nom:'Eratosfen',yil:'taxm. mil. avv. 276–194',kim:"Yerni o'lchagan kutubxonachi",b:[
S('Iskandariya','Tub sonlar g\'alviri',"Tub sonlarni topishning oddiy usulini o'ylab topadi: karrali sonlar birma-bir o'chiriladi.",
 r=>{const n=r.p([20,30,40,50,60,70,80,100]);return[n,pf(n)]},([n])=>`1 dan ${n} gacha nechta tub son bor?`,
 '1 tub son emas. 2, 3, 5 va 7 ga karrali sonlarni o\'chiring (ularning o\'zini qoldiring).',([n,q])=>`G'alvirdan keyin ${q} ta tub son qoladi.`,([n])=>sieve('#7a4b1f',n)),
S('Iskandariya','Soya va balandlik',"Quyosh nurlari Yerga parallel tushadi, deb oladi. Uning butun o'lchovi soyalarga tayangan.",
 r=>{const a=r.n(2,6),h=r.n(5,20);return[a,a*h,h]},([a,b])=>`1 m tayoqning soyasi ${a} m. Shu paytda minoraning soyasi ${b} m. Minora balandligi necha metr?`,
 "Uchburchaklar o'xshash.",([a,b,h])=>`${b} : ${a} = ${h} m.`,([a,b])=>shadow('#7a4b1f','? m',b+' m',a+' m')),
S('taxm. mil. avv. 240',"Yer aylanasi","Siyenada quduq tubiga quyosh tik tushganda, Iskandariyada soya 7,2° burchak hosil qiladi. Shundan Yer aylanasini hisoblaydi.",
 r=>{const[a,n]=r.p([[7.2,50],[6,60],[9,40],[8,45],[7.5,48],[5,72]]),d=r.n(4,9)*1000;return[a,d,n*d]},([a,d])=>`Ikki shahar bitta meridianda. Ular orasi ${d} stadiy, burchaklar farqi ${uz(a)}°. Yer aylanasi necha stadiy?`,
 ([a])=>`360° ichida ${uz(a)}° necha marta borligini toping.`,([a,d,q])=>`360 : ${uz(a)} = ${q/d}. ${q/d} · ${d} = ${q} stadiy.`,([a,d])=>globe('#1b3f55',uz(a)+'°',d+' stadiy')),
S('Asar','Geografiya',"\"Geografiya\" asarini yozadi va dunyo xaritasiga parallel va meridian chiziqlarini tushiradi.",
 r=>{const k=r.n(2,9),c=r.n(3,15);return[k,c,k*10*c]},([k,c])=>`Xarita masshtabi 1 : ${k} 000 000. Xaritada ikki shahar orasi ${c} sm. Haqiqiy masofa necha km?`,
 ([k])=>`1 sm ga ${k*10} km to'g'ri keladi.`,([k,c,q])=>`${c} · ${k*10} = ${q} km.`,([,c])=>map('#7a4b1f',c+' sm')),
S('Asar','Voqealar sanasi',"Tarixiy voqealarni tartibga solishda Olimpiya o'yinlaridan foydalanadi. Birinchi o'yinlar an'anaga ko'ra mil. avv. 776-yilda bo'lgan.",
 r=>{const n=r.n(5,120);return[n,776-4*(n-1)]},([n])=>`Olimpiya o'yinlari har 4 yilda o'tgan. ${n}-o'yinlar miloddan avvalgi nechanchi yilda bo'lgan?`,
 "Birinchi o'yinlardan keyin n − 1 ta oraliq o'tadi, mil. avv. yillar kamayib boradi.",([n,y])=>`776 − 4 · ${n-1} = ${y}. Javob: mil. avv. ${y}-yil.`,([n])=>note('#7a4b1f',`${n}-o'yinlar`,'mil. avv. 776 dan'))]},

{nom:'Leonard Eyler',yil:'1707–1783',kim:"eng ko'p asar yozgan matematiklardan biri",b:[
S('1736',"Kyonigsberg ko'priklari","Yettita ko'prikning har biridan bir martadan o'tib aylanib bo'lmasligini isbotlaydi. Graflar nazariyasi shundan boshlanadi.",
 r=>{const v=[r.n(2,6),r.n(2,6),r.n(2,6),r.n(2,6)];if(v.reduce((a,b)=>a+b)%2)v[0]++;return[...v,v.reduce((a,b)=>a+b)/2]},v=>`Daryo shaharni to'rt qismga bo'ladi. Har qismdan chiqqan ko'priklar soni: ${v.slice(0,4).join(', ')}. Jami nechta ko'prik bor?`,
 "Har bir ko'prik ikki marta sanalgan.",v=>`(${v.slice(0,4).join(' + ')}) : 2 = ${v[4]}.`,v=>graph('#2c5b4a',v)),
S('1748','Funksiya',"\"Cheksizlar tahliliga kirish\" kitobida funksiyani matematikaning markaziga qo'yadi. f(x) yozuvi ham undan qolgan.",
 r=>{const a=r.n(2,5),b=r.n(1,9),x=r.n(1,6);return[a,b,x,a*(a*x+b)+b]},([a,b,x])=>`f(x) = ${a}x + ${b}. f(f(${x})) nechaga teng?`,
 ([,,x])=>`Avval f(${x}) ni toping.`,([a,b,x,q])=>`f(${x}) = ${a*x+b}. f(${a*x+b}) = ${a} · ${a*x+b} + ${b} = ${q}.`,([a,b])=>note('#2c5b4a',`f(x) = ${a}x + ${b}`)),
S('1758',"Ko'pyoqlar","Har qanday qavariq ko'pyoqda uchlar − qirralar + yoqlar = 2 ekanini e'lon qiladi.",
 r=>{const n=r.n(3,14),t=r.n(0,1);return t?[2*n,3*n,n+2]:[n+1,2*n,n+1]},([u,q])=>`Qavariq ko'pyoqning ${u} ta uchi va ${q} ta qirrasi bor. Nechta yog'i bor?`,
 'U − Q + Y = 2.',([u,q,y])=>`Y = 2 − ${u} + ${q} = ${y}.`,()=>cube('#2c5b4a','U − Q + Y = 2').replace('x="296"','x="284"').replace('font-size="18"','font-size="15"')),
S('1763','Eyler funksiyasi',"n dan katta bo'lmagan va n bilan umumiy bo'luvchisi 1 bo'lgan sonlar nechtaligini o'rganadi. Bugun shu natija internet shifrlarida ishlatiladi.",
 r=>{const n=r.p([9,10,12,14,15,16,18,20,21,24,30]);let c=0;for(let i=1;i<=n;i++)if(gcd(i,n)===1)c++;return[n,c]},([n])=>`1 dan ${n} gacha ${n} bilan o'zaro tub sonlar nechta?`,
 ([n])=>`${n} ning tub bo'luvchilariga karrali sonlarni o'chiring. 1 ham sanaladi.`,([n,c])=>`${Array.from({length:n},(_,i)=>i+1).filter(i=>gcd(i,n)===1).join(', ')}: jami ${c} ta.`,([n])=>note('#2c5b4a',`φ(${n}) = ?`)),
S('1765',"Eyler to'g'ri chizig'i","Uchburchakning balandliklar, medianalar va tashqi aylana markazlari bitta to'g'ri chiziqda yotishini topadi.",
 r=>{const k=r.n(3,30);return[3*k,2*k]},([o])=>`Balandliklar kesishgan H nuqtadan tashqi aylana markazi O gacha ${o} sm. Medianalar kesishgan G nuqta kesmani H dan boshlab 2 : 1 nisbatda bo'ladi. HG necha sm?`,
 'Kesma 3 ta teng qismdan iborat.',([o,g])=>`${o} : 3 · 2 = ${g} sm.`,()=>W('#2c5b4a',`<path d="M60 200L330 200 250 24z" fill="${P}"/><path d="M250 146L205 128" stroke="${R}" stroke-width="0"/><path d="M286 172L176 118" stroke="${R}" stroke-width="5"/><circle cx="286" cy="172" r="8" fill="${I}"/><circle cx="212.7" cy="136" r="8" fill="${R}"/><circle cx="176" cy="118" r="8" fill="${I}"/>`+T(300,166,'H',18,I,'start')+T(212,122,'G')+T(164,136,'O')))]},

{nom:'Abu Ali ibn Sino',yil:'980–1037',kim:'buxorolik tabib va qomusiy olim',b:[
S('Bolaligi','Hind hisobi',"Tarjimai holida hind hisobini sabzavot sotuvchidan o'rganganini yozadi. O'sha davr hisobchilari amalni 9 ga bo'lgandagi qoldiq bilan tekshirgan.",
 r=>{const a=r.n(1234,98765);return a%9?[a,a%9]:[a+1,1]},([a])=>`${a} sonini 9 ga bo'lganda qoldiq nechaga teng?`,
 "Raqamlar yig'indisining qoldig'i ham xuddi shunday bo'ladi.",([a,q])=>{const s=[...String(a)].reduce((x,y)=>x+ +y,0);return `Raqamlar yig'indisi ${s}. ${s} ni 9 ga bo'lganda qoldiq ${q}.`},([a])=>note('#7a2f3a',a,'9 ga bo\'ling')),
S('Yoshligi','Tomir urishi',"Yosh tabib Buxoro hukmdori Nuh ibn Mansurni davolaydi va mukofotiga saroy kutubxonasidan foydalanishga ruxsat oladi.",
 r=>{const[s,k]=r.p([[10,6],[15,4],[20,3]]),b=r.n(60,96);const c=Math.round(b/k);return[s,c,c*k]},([s,c])=>`${s} sekundda tomir ${c} marta urdi. Bir daqiqada necha marta uradi?`,
 'Bir daqiqada 60 sekund bor.',([s,c,q])=>`60 : ${s} = ${60/s}. ${c} · ${60/s} = ${q} marta.`,([s,c])=>pulse('#7a2f3a',`${s} sekundda ${c} marta`)),
S('taxm. 1025','Tib qonunlari',"Besh kitobdan iborat \"Tib qonunlari\" asrlar davomida Sharq va G'arbda asosiy darslik bo'lib xizmat qiladi.",
 r=>{const a=r.n(1,4),b=a+r.n(1,5),k=r.n(10,60);return[a,b,(a+b)*k,a*k]},([a,b,q])=>`Sharbatda asal va suv ${a} : ${b} nisbatda. ${q} g sharbatda necha gramm asal bor?`,
 "Jami qismlar sonini toping.",([a,b,q,k])=>`${a} + ${b} = ${a+b} qism. ${q} : ${a+b} · ${a} = ${k} g.`,([,,q])=>tank('#7a2f3a',q+' g','sharbat')),
S('Asar','Harakat haqida',"\"Shifo kitobi\"da otilgan jism qarshilik bo'lmasa, harakatini to'xtatmasligi kerakligini muhokama qiladi. Bu inersiya g'oyasiga yaqin fikr edi.",
 r=>{const v=r.n(3,25),t=r.n(6,40);return[v,v*t,t]},([v,s])=>`Jism qarshiliksiz ${v} m/s o'zgarmas tezlikda harakatlanmoqda. ${s} m yo'lni necha sekundda bosib o'tadi?`,
 't = s : v.',([v,s,t])=>`${s} : ${v} = ${t} s.`,([v,s])=>block('#7a2f3a',s+' m',v+' m/s')),
S('Asar','Shifo kitobidagi geometriya',"\"Shifo kitobi\"ning matematika qismida geometriya, arifmetika, astronomiya va musiqa bayon qilinadi.",
 r=>{const a=r.n(25,80),b=r.n(25,80);return[a,b,a+b]},([a,b])=>`Uchburchakning ikki ichki burchagi ${a}° va ${b}°. Uchinchi uchidagi tashqi burchak necha gradus?`,
 "Tashqi burchak o'ziga qo'shni bo'lmagan ikki ichki burchak yig'indisiga teng.",([a,b,q])=>`${a}° + ${b}° = ${q}°.`,([a,b])=>W('#7a2f3a',`<path d="M60 186L236 186 150 40z" fill="${P}"/><path d="M236 186h120" stroke="${P}" stroke-width="4"/><path d="M286 186a50 50 0 0 0-75-43" fill="none" stroke="${R}" stroke-width="6"/>`+T(98,178,a+'°')+T(150,92,b+'°')+T(276,136,'?',22,P)))]},

{nom:'Galileo Galiley',yil:'1564–1642',kim:'tajribaga tayangan fizik',b:[
S('Yoshligi','Mayatnik',"Rivoyatga ko'ra, Piza soborida tebranayotgan qandilni kuzatib, mayatnikka qiziqib qoladi. Tebranish davri uzunlikning kvadrat ildiziga proporsional.",
 r=>{const k=r.n(2,6),t=r.n(1,4);return[k*k,t,t*k]},([q,t])=>`Mayatnikning tebranish davri ${t} s. Ipi ${q} marta uzaytirilsa, davr necha sekund bo'ladi?`,
 ([q])=>`√${q} ni toping.`,([q,t,T1])=>`√${q} = ${Math.sqrt(q)}. ${t} · ${Math.sqrt(q)} = ${T1} s.`,([q])=>pend('#4b4a2a','1 ×',q+' ×')),
S('1604','Tushish qonuni',"Qiya tekislikda shar yumalatib, yo'l vaqtning kvadratiga proporsional ekanini topadi: ketma-ket oraliqlar 1 : 3 : 5 : 7 kabi o'sadi.",
 r=>{const d=r.n(2,9),n=r.n(3,8);return[d,n,d*n*n]},([d,n])=>`Shar birinchi sekundda ${d} sm yumaladi. ${n} sekundda jami necha sm yumalaydi?`,
 ([,n])=>`1 + 3 + 5 + … (${n} ta had) = ${n}².`,([d,n,s])=>`${d} · ${n}² = ${d} · ${n*n} = ${s} sm.`,([d])=>W('#4b4a2a',`<path d="M40 60L360 190H40z" fill="${G}"/><path d="M40 60L360 190" stroke="${P}" stroke-width="5"/><circle cx="72" cy="55" r="17" fill="${R}"/><circle cx="142" cy="84" r="17" fill="${R}" opacity=".7"/><circle cx="282" cy="140" r="17" fill="${R}" opacity=".5"/>`+T(120,48,d+' sm',18,P,'start'))),
S('1610',"Yupiter yo'ldoshlari","O'zi yasagan teleskopda Yupiter atrofida aylanayotgan to'rtta yo'ldoshni ko'radi.",
 r=>{const w=r.n(2,12);return[w,4*w]},([w])=>`Io Yupiter atrofini taxminan 42 soatda bir marta aylanadi. ${w} haftada necha marta aylanadi?`,
 'Bir haftada 7 · 24 = 168 soat.',([w,q])=>`168 : 42 = 4 marta. 4 · ${w} = ${q} marta.`,()=>orbit(I,'Yupiter','Io','#d79a5c')),
S('taxm. 1620',"Uchta o'yin toshi","Undan nega uchta toshda 10 yig'indi 9 dan ko'proq chiqishini so'rashadi. U barcha hollarni sanab, javobni topadi.",
 r=>r.p([[4,3],[5,6],[6,10],[7,15],[8,21],[9,25],[10,27],[11,27],[12,25],[13,21]]),([s])=>`Uchta har xil rangli toshni tashlaganda yig'indi ${s} bo'ladigan nechta hol bor? (jami 216 hol)`,
 "Yig'indisi mos uchliklarni yozing va har birining o'rin almashtirishlarini sanang: uchtasi har xil bo'lsa 6, ikkitasi teng bo'lsa 3, uchalasi teng bo'lsa 1.",
 ([s,q])=>{const o=[];for(let a=1;a<7;a++)for(let b=a;b<7;b++){const c=s-a-b;if(c>=b&&c<7)o.push([a,b,c])}return o.map(t=>`${t.join('+')}: ${new Set(t).size===3?6:new Set(t).size===2?3:1}`).join('; ')+`. Jami ${q}.`},([s])=>dice('#4b4a2a',s)),
S('1638','Kattalik qonuni',"Uy qamog'ida yozgan so'nggi kitobida nega ulkan hayvonning suyagi yo'g'onroq bo'lishini tushuntiradi: hajm yuzaga qaraganda tez o'sadi.",
 r=>{const k=r.n(2,6),m=r.n(2,9);return[k,m,m*k**3]},([k,m])=>`Haykalning kichik nusxasi ${m} kg. Xuddi shu materialdan barcha o'lchamlari ${k} marta katta haykal yasalsa, massasi necha kg bo'ladi?`,
 ([k])=>`Hajm ${k}³ marta ortadi.`,([k,m,q])=>`${m} · ${k}³ = ${m} · ${k**3} = ${q} kg.`,([k])=>cube('#4b4a2a','× '+k))]},

{nom:'Iogann Kepler',yil:'1571–1630',kim:'sayyoralar harakati qonunlarini topgan astronom',b:[
S('1609','Ellips orbita',"Marsning yo'lini yillar davomida hisoblab, sayyoralar doira emas, ellips bo'ylab aylanishini topadi. Quyosh ellipsning fokusida turadi.",
 r=>{const[a,b,c]=r.p(TR),k=r.n(1,5);return[c*k,b*k,a*k]},([a,b])=>`Ellipsning katta yarim o'qi ${a}, kichik yarim o'qi ${b}. Markazdan fokusgacha masofani toping.`,
 'c² = a² − b².',([a,b,c])=>`c² = ${a*a} − ${b*b} = ${c*c}. c = ${c}.`,([a,b])=>ellipse(I,a,b,'Quyosh')),
S('1609','Yaqin va uzoq nuqta',"Sayyora Quyoshga yaqinlashganda tezlashadi, uzoqlashganda sekinlashadi. Bu uning ikkinchi qonuni.",
 r=>{const a=r.n(60,300),d=r.n(5,40);return[a-d,a+d,a]},([p,q])=>`Sayyora Quyoshga eng yaqin kelganda ${p} mln km, eng uzoqlashganda ${q} mln km masofada bo'ladi. Orbitaning katta yarim o'qi necha mln km?`,
 "Ikki masofa yig'indisi katta o'qning to'liq uzunligiga teng.",([p,q,a])=>`(${p} + ${q}) : 2 = ${a} mln km.`,([p,q])=>ellipse(I,'','',p+' … '+q)),
S('1611','Qor uchquni',"Kichik risolasida qor uchquni nega olti burchakli ekanini o'ylaydi va sharlarni eng zich taxlash haqida fikr yuritadi.",
 r=>{const k=r.n(2,10);return[k,1+3*k*(k+1)]},([k])=>`Bitta tanga atrofiga 6 ta, keyingi halqaga 12 ta, undan keyin 18 ta tanga zich teriladi. ${k} ta halqa terilsa, markazdagisi bilan jami nechta tanga bo'ladi?`,
 '6 · (1 + 2 + … + k) + 1.',([k,s])=>`6 · ${k*(k+1)/2} + 1 = ${s}.`,([k])=>hex('#2b4a7a',k)),
S('1615','Vino bochkalari',"To'yida savdogar bochka hajmini shunchaki tayoq bilan o'lchaganini ko'rib hayron qoladi va aylanma jismlar hajmi haqida kitob yozadi.",
 r=>{const q=r.n(2,8),h=r.n(5,15);return[q,h,3*q*q*h]},([q,h])=>`Silindr shaklidagi bochkaning radiusi ${q} dm, balandligi ${h} dm. π ≈ 3 deb olib, unga necha litr suyuqlik sig'ishini toping. (1 dm³ = 1 litr)`,
 'V = π · r² · h.',([q,h,v])=>`3 · ${q*q} · ${h} = ${v} litr.`,([q,h])=>barrel('#2b4a7a',q+' dm',h+' dm')),
S('1619','Uchinchi qonun',"Aylanish davrining kvadrati katta yarim o'qning kubiga proporsional ekanini topadi. Yer uchun: 1 yil va 1 a.b. (astronomik birlik).",
 r=>{const k=r.n(2,8);return[k*k,k**3]},([a])=>`Sayyoraning katta yarim o'qi ${a} a.b. U Quyoshni necha yilda bir marta aylanadi?`,
 'T² = a³.',([a,t])=>`T² = ${a}³ = ${a**3}. T = ${t} yil.`,([a])=>orbit(I,'Quyosh',a+' a.b.'))]},

{nom:'Blez Paskal',yil:'1623–1662',kim:'ehtimollik nazariyasi asoschilaridan',b:[
S('1642','Hisoblash mashinasi',"Soliq hisobi bilan band otasiga yordam berish uchun g'ildirakli hisoblash mashinasini yasay boshlaydi. G'ildirak to'liq aylansa, chapdagisi bir qadam suriladi.",
 r=>{const a=r.n(105,899),b=r.n(26,99);return[a,b,Math.floor((a+b)/10)-Math.floor(a/10)]},([a,b])=>`Mashinada ${a} turibdi. Birlik g'ildiragi yana ${b} qadam oldinga buraldi. O'nlik g'ildiragi necha qadam suriladi?`,
 "Oxirgi sonni toping va o'nliklar soni qanchaga oshganini ko'ring.",([a,b,q])=>`${a} + ${b} = ${a+b}. O'nliklar ${Math.floor(a/10)} dan ${Math.floor((a+b)/10)} ga yetdi: ${q} qadam.`,([a])=>wheels('#5a3030',a)),
S('1648',"Tog'dagi barometr","Pochchasi barometr bilan Pyui-de-Dom tog'iga chiqadi. Yuqorida simob ustuni pasayadi: havoning og'irligi bor!",
 r=>{const k=r.n(10,90);return[12*k,k]},([h])=>`Balandlik har 12 m ortganda simob ustuni taxminan 1 mm pasayadi. ${h} m balandlikka chiqilganda u necha mm pasayadi?`,
 'Balandlikni 12 ga bo\'ling.',([h,k])=>`${h} : 12 = ${k} mm.`,([h])=>mount('#5a86a8',h+' m')),
S('taxm. 1653','Gidravlik press',"Suyuqlik bosimni hamma tomonga bir xil uzatishini ko'rsatadi. Bugungi avtomobil tormozi va domkrat shu qonunda ishlaydi.",
 r=>{const s=r.n(2,10),k=r.n(5,30),F=r.n(4,30)*5;return[s,s*k,F,F*k]},([s,S2,F])=>`Kichik porshen yuzi ${s} sm², kattasi ${S2} sm². Kichigiga ${F} N kuch qo'yildi. Katta porshen necha N kuch beradi?`,
 "Kuch yuzalar nisbatiga ko'ra ortadi.",([s,S2,F,q])=>`${S2} : ${s} = ${S2/s}. ${F} · ${S2/s} = ${q} N.`,([s,S2,F])=>press('#5a3030',F+' N','')),
S('1654','Paskal uchburchagi',"Avval ham Sharqda ma'lum bo'lgan sonli uchburchak haqida risola yozadi va uni ehtimollikka qo'llaydi.",
 r=>{const n=r.n(5,10),k=r.n(2,3);return[n,k,C(n,k)]},([n,k])=>`${n} ta o'quvchidan ${k} tasini necha xil usulda tanlash mumkin?`,
 ([n,k])=>`${Array.from({length:k},(_,i)=>n-i).join(' · ')} ni ${k===2?'2':'6'} ga bo'ling.`,([n,k,q])=>`${Array.from({length:k},(_,i)=>n-i).join(' · ')} : ${k===2?2:6} = ${q}.`,()=>pasc('#5a3030')),
S('1654',"To'xtagan o'yin","Ferma bilan xat yozishib, chala qolgan o'yinda tikilgan pulni adolatli bo'lish yo'lini topadi. Ehtimollik nazariyasi shu xatlardan boshlanadi.",
 r=>{const k=r.n(4,40);return[4*k,3*k]},([m])=>`Ikki teng kuchli o'yinchi o'ynayapti. G'alabaga birinchisiga 1 ta, ikkinchisiga 2 ta yutuq qolganda o'yin to'xtadi. Sovrin ${m} tanga. Birinchisiga necha tanga berish adolatli?`,
 "Ikkinchisi yutishi uchun ketma-ket 2 marta yutishi kerak: ehtimoli 1/4.",([m,q])=>`Birinchisining imkoni 3/4. ${m} · 3/4 = ${q} tanga.`,([m])=>coins('#5a3030',m+' tanga'))]},

{nom:'Srinivasa Ramanujan',yil:'1887–1920',kim:"o'zi o'rgangan hind matematigi",b:[
S('1903','Formulalar kitobi',"15–16 yoshida minglab formulalar to'plamini qo'lga kiritadi va ularni o'zi mustaqil isbotlab chiqadi.",
 r=>{const a=r.n(21,99),b=r.n(2,19);return[a+b,a,b,(a+b)**2-a*a]},([c,a])=>`Qisqa ko'paytirish formulasi bilan hisoblang: ${c}² − ${a}².`,
 '(a − b)(a + b).',([c,a,b,q])=>`(${c} − ${a}) · (${c} + ${a}) = ${b} · ${c+a} = ${q}.`,([c,a])=>note('#7a3d1a',`${c}² − ${a}²`)),
S('1911','Ichma-ich ildizlar',"Jurnalda o'quvchilarga ichma-ich cheksiz ildizlar masalasini beradi. Javobi 3 bo'lgan mashhur ildizni hech kim yecholmaydi.",
 r=>{const x=r.n(3,20);return[x*x-x,x]},([a])=>`x = √(${a} + √(${a} + √(${a} + …))). x nechaga teng?`,
 ([a])=>`Ildiz ichida yana x turibdi: x² = ${a} + x.`,([a,x])=>`x² − x = ${a}, ya'ni x(x − 1) = ${x} · ${x-1}. x = ${x}.`,([a])=>note('#7a3d1a',`√(${a} + √(${a} + …))`)),
S('1913','Hardiga xat',"Kembrijdagi professor Hardiga formulalar to'la xat yuboradi. Hardi ularni ko'rib, haqiqiy daho yozganini tushunadi.",
 r=>{const n=r.n(4,20);return[n,(n*(n+1)/2)**2]},([n])=>`1³ + 2³ + 3³ + … + ${n}³ yig'indini toping.`,
 ([n])=>`Bu yig'indi (1 + 2 + … + ${n})² ga teng.`,([n,s])=>`1 + 2 + … + ${n} = ${n*(n+1)/2}. ${n*(n+1)/2}² = ${s}.`,([n])=>note('#7a3d1a',`1³ + 2³ + … + ${n}³`)),
S('1918',"Sonlarni bo'laklash","Hardi bilan birga sonni qo'shiluvchilarga necha xil yoyish mumkinligi formulasini topadi. Masalan, 4 = 3+1 = 2+2 = 2+1+1 = 1+1+1+1, sonning o'zi bilan jami 5 xil.",
 r=>r.p([[3,3],[5,7],[6,11],[7,15],[8,22]]),([n])=>`${n} sonini natural qo'shiluvchilarga necha xil yoyish mumkin? Tartib hisobga olinmaydi, sonning o'zi ham sanaladi.`,
 "Eng katta qo'shiluvchi bo'yicha tartib bilan yozib chiqing.",([n,q])=>{const o=[];(function g(m,x,a){if(!m){o.push(a.join('+'));return}for(let i=Math.min(m,x);i;i--)g(m-i,i,[...a,i])})(n,n,[]);return `${o.join(', ')}: jami ${q}.`},([n])=>note('#7a3d1a',`${n} = ? + ? + …`)),
S('1919','Taksi raqami 1729',"Hardi kasal Ramanujanni ko'rgani kelib, taksisi raqami 1729 zerikarli son ekanini aytadi. Ramanujan: yo'q, u ikki kub yig'indisi qilib ikki xil yoziladigan eng kichik son!",
 r=>{const x=r.p([[1,12,9,10,1729],[2,16,9,15,4104],[2,24,18,20,13832],[10,27,19,24,20683]]),t=r.n(0,1);return t?[x[4],x[0],x[1],x[2],x[3]]:[x[4],x[2],x[3],x[0],x[1]]},
 ([n,a,b,c])=>`${n} = ${a}³ + ${b}³. Shu son ${c}³ + y³ ga ham teng. y nechaga teng?`,
 ([n,,,c])=>`${n} dan ${c}³ = ${c**3} ni ayiring.`,([n,,,c,d])=>`${n} − ${c**3} = ${n-c**3} = ${d}³. y = ${d}.`,([n])=>note('#7a3d1a',n,'taksi raqami'))]}
];
};
