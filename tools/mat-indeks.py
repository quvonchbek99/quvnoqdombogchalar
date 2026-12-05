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
