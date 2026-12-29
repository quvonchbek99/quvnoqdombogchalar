#!/usr/bin/env python3
"""classroom.html ro'yxatini (ka-classroom-data.js) yig'adi. Yangi dars/o'yin qo'shilganda: python3 tools/classroom-royxat.py"""
import glob, html, json, os, re
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
def oqi(f): return open(f, encoding="utf8", errors="ignore").read()
def toza(s): return re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", "", s))).strip()
def nom(f):
    m = re.search(r"<title>(.*?)</title>", oqi(f), re.S)
    return re.sub(r"\s*[—|·-]\s*kuvonch\.uz.*$", "", re.sub(r"\s*[—|·-]\s*(Virtual \| )?Kuvonch Academy.*$", "", toza(m[1]))) if m else ""
YOQ = ("reels.html", "ezop-reels.html", "playables/", "bugun.html")  # topshiriq qilib berilmaydigan sahifalar
NOM = {"fan.html?f=ingliz": "Ingliz tili — darslik mavzulari", "fan.html?f=rus": "Rus tili — darslik mavzulari"}
out, bor = [], set()
def qosh(tur, n, u, sinf=0, izoh=""):
    if u in bor or not n or u.startswith(YOQ): return
    if u in NOM: n = NOM[u]
    if not os.path.exists(u.split("?")[0] + ("index.html" if u.split("?")[0].endswith("/") else "")): return
    bor.add(u); out.append([tur, n, u, sinf, izoh])
# 1. Fanlar
qosh("fan", "Matematika", "matematika.html"); qosh("fan", "Ingliz tili", "english/"); qosh("fan", "Rus tili", "rus-tili/")
for k, n in re.findall(r'\{ k: "(\w+)",(?: vik: "\w+",)? nom: "([^"]+)"', oqi("ka-fanlar-royxat.js")): qosh("fan", n, "fan.html?f=" + k)
for u in ["ibrohim-tarix.html", "robototexnika.html", "dron.html", "fizika.html", "laboratoriya.html", "matematika-texnikum.html", "sat-kurs.html", "sat-english.html", "sertifikat.html"]:
    a = re.split(r" [—|] ", nom(u), maxsplit=1); qosh("fan", a[0], u, 0, a[1] if len(a) > 1 else "")
qosh("fan", "Avtotest", "avtotest/")
# 2. Sinf darsliklari: sarlavhasi «N-sinf …» bo'lgan sahifalar
d = []
for f in glob.glob("*.html"):
    m = re.match(r"(\d+)-sinf,? (.+?)(?: — (.+))?$", nom(f))
    if m: d.append((int(m[1]), m[2][0].upper() + m[2][1:], f))
for s, n, f in sorted(d): qosh("darslik", n + (" (1-qism)" if "-qism1-" in f else ""), f, s)
# 3. O'yinlar
for f in ["oyinlar.html", "sinf-oyinlari.html"]:
    b = oqi(f); b = b[b.find("</header>"):]
    for u, n, p in re.findall(r'<a [^>]*class="[^"]*(?:tile|game)[^"]*"[^>]*href="([^"#:]+)"(?:(?!</a>).)*?<h[23][^>]*>(.*?)</h[23]>(?:\s*<p[^>]*>(.*?)</p>)?', b, re.S):
        qosh("oyin", toza(n), u, 0, toza(p))
QOL = "arqon viktorina kataklar shoh-savol oltin-sandiq omad-gildiragi mol-ur moslashtir jamoa kartalar chempionat bekinmachoq besh-tosh chillak doppi klassik lanka oq-terak oshiq bozor-oyin dokon kommunal osh-hisob tamir tarozi mahsulot-muddat yashirin-son shakl-ovchisi savat-oyini funksiya-ovchisi matematik-snayper tub-sonlar-poygasi royale royale-orol royale-airdrop aralashma kuprik zambarak futbol raketa masshtab metod-oyinlar milliy-oyinlar virtual sudoku shaxmat sherlock eynshteyn rubik mental-arifmetika xotira ha-yoq ezop-oyin aqlli-oyin chqbt-avtomat".split()
for x in QOL:
    u = x + ".html"
    if os.path.exists(u) and u not in bor:
        a = re.split(r" [—|:] ?|: ", nom(u), maxsplit=1); qosh("oyin", a[0], u, 0, a[1] if len(a) > 1 else "")
for i in range(1, 200):
    u = "virtual-%d.html" % i
    if os.path.exists(u): qosh("virtual", re.sub(r"^\d+\.\s*", "", nom(u)), u)
with open("ka-classroom-data.js", "w", encoding="utf8") as o:
    o.write("/* Avtomatik: tools/classroom-royxat.py — [tur, nom, manzil, sinf, izoh] */\nwindow.KA_CLASSROOM = [\n" + ",\n".join(json.dumps(x, ensure_ascii=False) for x in out) + "\n];\n")
from collections import Counter
print(Counter(x[0] for x in out), len(out))
