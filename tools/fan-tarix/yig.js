// node tools/fan-tarix/yig.js → fan-tarix/<fan>.json
const fs=require("fs"),p=require("path"),D=__dirname,O=p.join(D,"../../fan-tarix");
const M={...require("./malumot-1.js"),...require("./malumot-2.js")},S=require("./malumot-sinf.js"),W=JSON.parse(fs.readFileSync(p.join(D,"wikidata.json"),"utf8"));
const YER={ingliz:["Angliya","Buyuk Britaniya","AQSh","Shotlandiya","Uels","Irlandiya","Kanada","Avstraliya","Yangi Zelandiya"],rus:["Rossiya","SSSR"],nemis:["Germaniya","Avstriya","Shveysariya"],fransuz:["Fransiya","Belgiya"]};
fs.mkdirSync(O,{recursive:true});
for(const k in M){const x=M[k],o={nom:x.nom,cat:x.cat,t:x.t,ev:x.ev,ol:x.ol.map(a=>{const w=W[a[1]]||{};return [a[0],a[2],a[3],a[4],w.uz||w.en||""]})};
 if(YER[k])o.yer=YER[k];if(x.bugun)o.bugun=x.bugun;if(k==="matematika")o.sinf=S;fs.writeFileSync(p.join(O,k+".json"),JSON.stringify(o))}
console.log(Object.keys(M).length+" fan yig'ildi");
