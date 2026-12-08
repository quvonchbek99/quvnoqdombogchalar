#!/usr/bin/env python3
"""Matematika bo'limi qidiruvi uchun indeks yasaydi -> ka-mat-indeks.js
Manbalar: matematika.html kartalari, mashqlar.html mavzulari (sarlavha + kalit so'zlar),
kitob-data/sinf-N.js (elektron kitob mavzulari), noldan-pi.js (kurslar).
Ishga tushirish (repo ildizidan):  python3 tools/mat-indeks.py
"""
import json, re, subprocess, os
from bs4 import BeautifulSoup

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)
def txt(n): return re.sub(r"\s+", " ", n.get_text(" ", strip=True)).strip()

items = []  # [turi, nom, havola, izoh, kalit so'zlar]

# 1) matematika.html bo'limlari va kartalari
s = BeautifulSoup(open("matematika.html", encoding="utf-8").read(), "html.parser")
seen = set()
for a in s.select("a.card[href]"):
    h3, p = a.find("h3"), a.find("p")
    if not h3: continue
    href = a["href"]
    if href.startswith("#") or href in seen: continue
    seen.add(href)
    sec = a.find_parent("section")
    head = sec.find("h2") if sec else None
    items.append(["b", txt(h3), href, txt(p) if p else "", txt(head) if head else ""])
for a in s.select(".hero a.btn[href]"):
    href = a["href"]
    if href.startswith("#") or href.startswith("http") or href in seen: continue
    seen.add(href); items.append(["b", re.sub(r"^\W+\s*", "", txt(a)), href, "", ""])

# Kalkulyator (matematika.html'da karta bo'lsa ham kalit so'zlari bilan)
items = [i for i in items if i[2] != "kalkulyator.html"]
items.insert(0, ["b", "Kalkulyator", "kalkulyator.html", "Ilmiy kalkulyator, tenglama, kasr, foiz, EKUB/EKUK, grafik",
                 "hisoblagich calculator калькулятор sin cos log ildiz kvadrat tenglama diskriminant kasr foiz ekub ekuk grafik funksiya"])
for tab, nom, kw in [("tenglama", "Kvadrat tenglama yechuvchi (kalkulyator)", "diskriminant viyet ax2 sistema kramer chiziqli tenglama"),
                     ("kasr", "Kasrlar kalkulyatori", "oddiy kasr qo'shish ayirish ko'paytirish bo'lish qisqartirish aralash son o'nli"),
                     ("foiz", "Foiz kalkulyatori", "foiz chegirma ustama murakkab foiz omonat kredit necha foiz"),
                     ("ekub", "EKUB va EKUK kalkulyatori", "eng katta umumiy bo'luvchi eng kichik umumiy karrali tub ko'paytuvchi bo'luvchilar"),
                     ("grafik", "Funksiya grafigini chizish", "grafik chizish parabola sinusoida funksiya koordinata")]:
    items.insert(1, ["b", nom, "kalkulyator.html#" + tab, "Kalkulyator", kw])

# 2) mashqlar.html mavzulari
m = BeautifulSoup(open("mashqlar.html", encoding="utf-8").read(), "html.parser")
for sec in m.select("section.topic[id]"):
    h2 = sec.find("h2")
    if not h2: continue
    kws = []
    for n in sec.find_all(["h3", "h4", "b", "strong"]):
        t = txt(n)
        if 2 < len(t) < 70 and t not in kws: kws.append(t)
    kw = " · ".join(kws)[:320]
    items.append(["m", txt(h2), "mashqlar.html#" + sec["id"], "", kw])

# 3) Elektron kitob va 4) Noldan π gacha — node orqali o'qiymiz
js = r"""
const fs=require('fs'),vm=require('vm');const ctx={window:{}};vm.createContext(ctx);
const out=[];
for(let i=1;i<=11;i++){try{vm.runInContext(fs.readFileSync('kitob-data/sinf-'+i+'.js','utf8'),ctx)}catch(e){}}
const K=ctx.window.KA_KITOB||{};
Object.keys(K).forEach(n=>{(K[n].boblar||[]).forEach(b=>(b.mavzular||[]).forEach(t=>out.push(['k',t.nom,'kitob.html?sinf='+n+'#'+t.id,n+'-sinf · '+b.nom,''])))});
const ctx2={window:{},document:{}};vm.createContext(ctx2);
try{vm.runInContext(fs.readFileSync('noldan-pi.js','utf8'),ctx2)}catch(e){}
(ctx2.window.kaNPdata||[]).forEach(k=>{out.push(['n',k.t,'noldan-pigacha.html',k.d,'kurs']);k.u.forEach(u=>out.push(['n',u.t,'noldan-pigacha.html',k.t,'']))});
process.stdout.write(JSON.stringify(out));
"""
extra = json.loads(subprocess.check_output(["node", "-e", js]))
items += extra

# 5) Dron bo'limi (dron.html): 300 qurilma, atamalar, uchish rejimlari, jarayonlar — qidiruvda «d» turi
jsd = r"""
const fs=require('fs'),vm=require('vm');const c={window:{}};vm.createContext(c);
vm.runInContext(fs.readFileSync('dron-data.js','utf8'),c);vm.runInContext(fs.readFileSync('dron-bilim.js','utf8'),c);
const D=c.window.DRON_DATA,B=c.window.DRON_BILIM,o=[],u=q=>'dron.html#q='+encodeURIComponent(q);
o.push(['d','Dron elektronikasi — 3D dron va 300 qurilma','dron.html','Mikrosxema, mikroplata, aloqa, logika, ulanish, jarayonlar, uchish rejimlari','dron kvadrokopter fpv drone квадрокоптер дрон']);
o.push(['d','Toshkent FPV simulyatori','fpv-simulyator.html','Dron uchirish simulyatori: Angle va Acro rejimlari','fpv simulyator dron uchirish o\'yin angle acro']);
o.push(['d','Robototexnika — Dronlar menyusi','robototexnika.html#dron','Robototexnika sahifasidagi dron bo\'limi','robot dron']);
[['l','Dron ishlash logikasi (PID, mikser, boshqaruv halqasi)','pid mikser mixer halqa signal'],['w','Dron ulanish sxemasi va pinlar','ulanish sxema pin uart i2c lehim'],['y','Dron yig\'ish jarayonlari bosqichma-bosqich','yig\'ish lehim proshivka sozlash sinov'],['r','Dron uchish rejimlari','angle acro horizon rth poshold rejim'],['g','Dron atamalari lug\'ati','atama lug\'at termin'],['k','Dron uchish vaqti hisoblagichi','hisoblagich batareya mah tyaga']].forEach(x=>o.push(['d',x[1],'dron.html#t='+x[0],'Dron bo\'limi',x[2]]));
const T={chips:'Mikrosxema',boards:'Mikroplata',comm:'Aloqa vositasi'};
['chips','boards','comm'].forEach(k=>D[k].forEach(d=>o.push(['d',d.name,u(d.name.replace(/\s*\(.*?\)/g,'')),T[k]+' · '+d.p,'dron '+d.u])));
D.gloss.concat(B.gloss).forEach(g=>o.push(['d',g[0],u(g[0].split(/[ (\/]/)[0]),'Dron atamasi · '+g[1],'atama']));
B.modes.forEach(m=>o.push(['d','Uchish rejimi: '+m.n,'dron.html#t=r','Dron · '+m.d,m.fw]));
process.stdout.write(JSON.stringify(o));
"""
items += json.loads(subprocess.check_output(["node", "-e", jsd]))

# takrorlarni olib tashlash
uniq, keys = [], set()
for it in items:
    k = (it[0], it[1].lower(), it[2] if it[0] != "n" else it[3])
    if k in keys: continue
    keys.add(k); uniq.append(it)

hdr = "/* Avtomatik yasalgan: python3 tools/mat-indeks.py — qo'lda tahrirlamang. [turi, nom, havola, izoh, kalit so'zlar] */\n"
open("ka-mat-indeks.js", "w", encoding="utf-8").write(hdr + "window.KA_MAT_INDEKS=" + json.dumps(uniq, ensure_ascii=False, separators=(",", ":")) + ";\n")
from collections import Counter
print(len(uniq), Counter(i[0] for i in uniq), os.path.getsize("ka-mat-indeks.js"), "bayt")
