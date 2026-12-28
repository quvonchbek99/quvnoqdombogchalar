#!/usr/bin/env python3
"""kuvonch.uz avto-post: kunlik masala videolarini yasaydi.

  python3 tools/yasa.py 2027-01-01 60     # sanadan boshlab 60 kun

Natija: public/v/SANA.mp4 va public/reja.json. Har javob ikki yo'l bilan tekshiriladi
(formula va to'g'ridan-to'g'ri hisob); mos kelmasa dastur to'xtaydi.
Kerak: pip install playwright numpy, ffmpeg, Chrome yoki `playwright install chromium`.
"""
import datetime as dt, html, json, math, os, random, shutil, subprocess, sys, tempfile, wave
from fractions import Fraction as F
from pathlib import Path
import numpy as np

ROOT = Path(__file__).resolve().parent.parent
PUB = ROOT / "public"
BOSH = dt.date(2026, 10, 1)   # 1-masala sanasi
ILK = dt.date(2026, 12, 30)   # avto-post boshlangan kun
SUP = str.maketrans("0123456789-+xn", "⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺ˣⁿ")
sup = lambda s: "<sup>%s</sup>" % s
kasr = lambda f: str(f.numerator) if f.denominator == 1 else f"{f.numerator}/{f.denominator}"
son = lambda n: f"{n:,}".replace(",", " ") if isinstance(n, int) and abs(n) >= 10000 else str(n).replace(".", ",")


def m_teskari(r):
    k = r.randint(3, 12)
    a = (k + math.sqrt(k * k - 4)) / 2
    assert abs(a * a + 1 / a**2 - (k * k - 2)) < 1e-6
    return dict(mavzu="Algebra", teg="algebra", savol=f"a + 1/a = {k}<br>a{sup(2)} + 1/a{sup(2)} = ?",
        javob=k * k - 2, xato=[k * k, k * k + 2, 2 * k],
        yechim=["Ikkala tomonni kvadratga oshiramiz", f"a{sup(2)} + 2 + 1/a{sup(2)} = {k*k}", f"{k*k} − 2 = {k*k-2}"])

def m_foiz(r):
    p = r.choice([10, 20, 30, 40, 50])
    j = F(p * p, 100)
    assert 100 - F(100) * F(100 + p, 100) * F(100 - p, 100) == j
    return dict(mavzu="Foizlar", teg="foiz", savol=f"Narx {p}% oshdi, keyin {p}% tushdi.<br>Boshlang‘ich narxga nisbatan qanday o‘zgardi?",
        javob=f"{j}% kamaydi", xato=["O‘zgarmadi", f"{j}% oshdi", f"{p}% kamaydi"],
        yechim=["Narx 100 bo‘lsin", f"100 → {100+p} → {100+p} · {(100-p)/100:g}".replace(".", ","), f"{100-int(j)} qoldi, ya’ni {j}% kam"])

def m_pifagor(r):
    a, b, c = r.choice([(3, 4, 5), (5, 12, 13), (8, 15, 17), (7, 24, 25), (20, 21, 29)])
    k = r.randint(1, 4) if c < 20 else r.randint(1, 2)
    a, b, c = a * k, b * k, c * k
    assert a * a + b * b == c * c
    return dict(mavzu="Geometriya", teg="geometriya", savol=f"To‘g‘ri burchakli uchburchak katetlari {a} va {b}.<br>Gipotenuza nechaga teng?",
        javob=c, xato=[a + b, c + k, c - k],
        yechim=[f"Pifagor teoremasi: c{sup(2)} = a{sup(2)} + b{sup(2)}", f"{a*a} + {b*b} = {c*c}", f"c = √{c*c} = {c}"])

def m_log(r):
    b = r.choice([2, 3, 5, 6, 10]); n = r.choice([2, 3])
    s = b**n; bol = [d for d in range(2, s) if s % d == 0 and d * d != s and d not in (b, s // b)] or [d for d in range(2, s) if s % d == 0]
    x = r.choice(bol); y = s // x
    assert abs(math.log(x, b) + math.log(y, b) - n) < 1e-9
    return dict(mavzu="Logarifm", teg="logarifm", savol=f"log<sub>{b}</sub>{x} + log<sub>{b}</sub>{y} = ?",
        javob=n, xato=[n + 1, n - 1, b if b != n else b + 3, n + 2],
        yechim=["Asoslar bir xil: sonlar ko‘paytiriladi", f"log<sub>{b}</sub>({x} · {y}) = log<sub>{b}</sub>{s}", f"{b}{sup(n)} = {s}, demak javob {n}"])

def m_progressiya(r):
    a, d, n = r.randint(1, 9), r.randint(2, 7), r.choice([10, 12, 20])
    S = n * (2 * a + (n - 1) * d) // 2; l = a + (n - 1) * d
    assert S == sum(a + i * d for i in range(n))
    return dict(mavzu="Progressiya", teg="progressiya", savol=f"{a}, {a+d}, {a+2*d}, …<br>Dastlabki {n} ta had yig‘indisi nechaga teng?",
        javob=S, xato=[S + n * d // 2, S - l, S + l],
        yechim=[f"a₁ = {a}, d = {d}", f"{n}-had: {a} + {n-1} · {d} = {l}", f"S = ({a} + {l}) · {n} : 2 = {S}"])

def m_viyet(r):
    while True:
        x, y = r.randint(1, 9), r.randint(1, 9)
        if x != y: break
    p, q = x + y, x * y; j = x * x + y * y
    assert j == p * p - 2 * q
    return dict(mavzu="Viyet teoremasi", teg="algebra", savol=f"x{sup(2)} − {p}x + {q} = 0<br>x₁{sup(2)} + x₂{sup(2)} = ?",
        javob=j, xato=[p * p, p * p - q, p * p + 2 * q],
        yechim=[f"x₁ + x₂ = {p},  x₁ · x₂ = {q}", f"x₁{sup(2)} + x₂{sup(2)} = (x₁ + x₂){sup(2)} − 2x₁x₂", f"{p*p} − {2*q} = {j}"])

def m_daraja(r):
    a, b = r.randint(1, 7), r.randint(1, 5); x = a + 2 * b
    assert 2 ** (x + a) == 4 ** (x - b)
    return dict(mavzu="Ko‘rsatkichli tenglama", teg="tenglama", savol=f"2{sup(f'x+{a}')} = 4{sup(f'x−{b}')}<br>x = ?",
        javob=x, xato=[a + b, x + 1, x - 1 if x - 1 != a + b else x + 2],
        yechim=[f"4 = 2{sup(2)}, asosni tenglaymiz", f"x + {a} = 2x − {2*b}", f"x = {a} + {2*b} = {x}"])

def m_ish(r):
    a, b = r.choice([(3, 6), (4, 12), (6, 12), (10, 15), (12, 24), (20, 30), (6, 30), (15, 30)])
    j = F(a * b, a + b); assert j.denominator == 1 and F(1, a) + F(1, b) == 1 / j
    return dict(mavzu="Ish masalasi", teg="mantiq", savol=f"Birinchi usta ishni {a} soatda, ikkinchisi {b} soatda tugatadi.<br>Birga necha soatda tugatishadi?",
        javob=int(j), xato=[(a + b) // 2, b - a, int(j) + 1, int(j) + 2],
        yechim=[f"1 soatda: 1/{a} + 1/{b} qism", f"Yig‘indi: 1/{int(j)}", f"Demak, birga {int(j)} soat"])

def m_oxirgi(r):
    b = r.choice([2, 3, 7, 8]); n = r.randint(21, 2027)
    sikl = [pow(b, i, 10) for i in range(1, 5)]; q = n % 4; j = sikl[q - 1]
    assert j == pow(b, n, 10)
    return dict(mavzu="Sonlar nazariyasi", teg="olimpiada", savol=f"{b}{sup(n)} soni qaysi raqam bilan tugaydi?",
        javob=j, xato=[s for s in sikl if s != j],
        yechim=["Oxirgi raqamlar takrorlanadi: " + ", ".join(map(str, sikl)), f"{n} ni 4 ga bo‘lsak, qoldiq {q}" , (f"Sikldagi {q}-raqam: {j}" if q else f"Qoldiq 0: sikldagi oxirgi raqam {j}")])

def m_hosila(r):
    a, b, x = r.randint(1, 4), r.randint(1, 6), r.randint(1, 3)
    j = 3 * a * x * x + 2 * b * x; f = lambda t: a * t**3 + b * t * t
    assert abs((f(x + 1e-5) - f(x - 1e-5)) / 2e-5 - j) < 1e-3
    A = "" if a == 1 else a; B = "" if b == 1 else b
    return dict(mavzu="Hosila", teg="hosila", savol=f"f(x) = {A}x{sup(3)} + {B}x{sup(2)}<br>f ′({x}) = ?",
        javob=j, xato=[f(x), j + 2 * b, j + x + 1, j - 1],
        yechim=[f"f ′(x) = {3*a}x{sup(2)} + {2*b}x", f"x = {x}: {3*a} · {x*x} + {2*b} · {x}", f"{3*a*x*x} + {2*b*x} = {j}"])

def m_trig(r):
    k, m = r.choice([(1, 2), (1, 3), (2, 3), (3, 4), (4, 3), (5, 4), (1, 4), (6, 5)])
    v = F(k, m); j = v * v - 1; assert -1 <= j <= 1
    t = math.asin(float(v) / math.sqrt(2)) - math.pi / 4
    assert abs(math.sin(2 * t) - float(j)) < 1e-9
    return dict(mavzu="Trigonometriya", teg="trigonometriya", savol=f"sin x + cos x = {k}/{m}<br>sin 2x = ?",
        javob=kasr(j).replace("-", "−"), xato=[kasr(z).replace("-", "−") for z in (-j, v * v, 2 * v, 1 + v * v)],
        yechim=["Ikkala tomonni kvadratga oshiramiz", f"1 + sin 2x = {kasr(v*v)}", f"sin 2x = {kasr(v*v)} − 1 = {kasr(j).replace('-', '−')}"])

def m_boluvchi(r):
    a, b = r.randint(2, 5), r.randint(1, 3); n = 2**a * 3**b; j = (a + 1) * (b + 1)
    assert j == sum(n % d == 0 for d in range(1, n + 1))
    return dict(mavzu="Bo‘luvchilar", teg="olimpiada", savol=f"{n} sonining nechta natural bo‘luvchisi bor?",
        javob=j, xato=[a * b, a + b, j + 2, j - 1],
        yechim=[f"{n} = 2{sup(a)} · 3{sup(b)}", "Har darajaga 1 qo‘shib ko‘paytiramiz", f"({a} + 1) · ({b} + 1) = {j}"])

def m_kvadrat(r):
    R = r.randint(3, 15); j = 2 * R * R
    assert abs((R * math.sqrt(2)) ** 2 - j) < 1e-9
    return dict(mavzu="Geometriya", teg="geometriya", savol=f"Radiusi {R} bo‘lgan aylanaga kvadrat ichki chizilgan.<br>Kvadrat yuzi nechaga teng?",
        javob=j, xato=[R * R, 4 * R * R, 2 * R * R + 2 * R],
        yechim=[f"Kvadrat diagonali = diametr = {2*R}", f"Yuz = d{sup(2)} : 2", f"{4*R*R} : 2 = {j}"])

def m_tezlik(r):
    a, b = r.choice([(40, 60), (60, 90), (30, 60), (20, 30), (60, 120), (45, 90), (70, 105), (80, 120)])
    j = F(2 * a * b, a + b); assert j.denominator == 1 and 2 / (F(1, a) + F(1, b)) == j
    return dict(mavzu="Harakat masalasi", teg="mantiq", savol=f"Mashina borishda {a} km/soat, qaytishda {b} km/soat tezlikda yurdi.<br>O‘rtacha tezlik qancha?",
        javob=f"{int(j)} km/soat", xato=[f"{(a+b)//2 if (a+b)%2==0 else (a+b)/2:g} km/soat".replace(".", ","), f"{int(j)+5} km/soat", f"{int(j)-4} km/soat"],
        yechim=["Yo‘l S bo‘lsin, umumiy yo‘l 2S", f"Vaqt: S/{a} + S/{b}", f"2 · {a} · {b} : ({a} + {b}) = {int(j)}"])

TURLAR = [m_teskari, m_foiz, m_pifagor, m_log, m_progressiya, m_viyet, m_daraja, m_ish, m_oxirgi, m_hosila, m_trig, m_boluvchi, m_kvadrat, m_tezlik]
ILMOQ = ["10 soniyada yecha olasizmi?", "Shoshilmang, tuzoq bor", "Qalamsiz yechib ko‘ring", "Imtihonga tayyormisiz?", "Javobni bilsangiz, izohda yozing"]


def masala(kun, olgan):
    n = (kun - BOSH).days + 1
    for urin in range(200):
        r = random.Random(n * 1000 + urin)
        m = TURLAR[(n * 5 + urin // 20) % len(TURLAR)](r)   # turi tugasa, keyingi turga o'tadi
        if m["savol"] in olgan: continue
        t = son(m["javob"]); v = [t]
        for x in m["xato"]:
            x = son(x)
            if x not in v and not (isinstance(m["javob"], int) and x.lstrip("-").isdigit() and int(x) < 0): v.append(x)
        if len(v) < 4 and not isinstance(m["javob"], int): continue
        q = 3
        while len(v) < 4:
            x = son(m["javob"] + q); q += 1
            if x not in v: v.append(x)
        v = v[:4]; r.shuffle(v)
        olgan.add(m["savol"])
        assert len(set(v)) == 4 and v.count(t) == 1
        return dict(n=n, sana=str(kun), ilmoq=ILMOQ[n % len(ILMOQ)], v=v, togri="ABCD"[v.index(t)], **m)
    raise SystemExit("takrorlanmas masala qolmadi: turlarni ko'paytiring")


def matn(s):
    import re
    s = re.sub(r"<sup>(.*?)</sup>", lambda m: m[1].replace("−", "-").translate(SUP), s)
    s = re.sub(r"<sub>(.*?)</sub>", lambda m: "".join("₀₁₂₃₄₅₆₇₈₉"[int(c)] for c in m[1]) + " ", s)
    return html.unescape(s.replace("<br>", "\n")).replace("‘", "'").replace("’", "'")

def izoh(m):
    v = "   ".join(f"{h}) {x}" for h, x in zip("ABCD", m["v"]))
    return matn(f"🧠 KUN MASALASI #{m['n']}<br>{m['savol']}<br><br>{v}<br><br>Javobingizni izohda yozing 👇 Yechim videoning oxirida.<br>Yana masala va o'yinlar: kuvonch.uz<br><br>"
                f"#matematika #milliysertifikat #dtm #{m['teg']} #kuvonchuz")


FONT = (ROOT / "tools/Montserrat.ttf").as_uri()
EMBLEMA = (ROOT / "public/emblema.png").as_uri()
CSS = f"""@font-face{{font-family:M;src:url('{FONT}');font-weight:100 900}}
*{{margin:0;box-sizing:border-box}}body{{width:1080px;height:1920px;background:#0b1220;color:#fff;font-family:M,'DejaVu Sans';padding:190px 90px 0;overflow:hidden}}
.b{{display:flex;align-items:center;gap:26px}}.b img{{width:132px;border-radius:50%}}.b b{{font-size:46px;font-weight:800}}.b span{{display:block;font-size:32px;color:#5ee6c7;font-weight:600;margin-top:4px}}
.h{{font-size:62px;font-weight:800;line-height:1.15;color:#f2b01e;margin-top:56px;min-height:72px}}
.s{{font-weight:700;line-height:1.36;margin-top:40px}}.v{{display:grid;grid-template-columns:1fr 1fr;gap:24px;margin-top:56px}}
.v div{{background:#17223a;border-radius:24px;padding:32px 30px;font-size:42px;font-weight:700;display:flex;gap:20px;align-items:center}}.v i{{font-style:normal;color:#5ee6c7}}
.v .t{{background:#5ee6c7;color:#0b1220}}.v .t i{{color:#0b1220}}
.y{{margin-top:52px;display:grid;gap:34px}}.y p{{font-size:47px;font-weight:600;line-height:1.35;display:flex;gap:26px}}.y p i{{font-style:normal;color:#f2b01e;font-weight:800}}
sup,sub{{font-size:.62em;line-height:0}}.k{{text-align:center;padding-top:120px}}.k img{{width:460px}}.k h1{{font-size:84px;font-weight:800;margin-top:56px;line-height:1.1}}.k p{{font-size:44px;line-height:1.4;margin-top:30px;color:#c9d6ee;font-weight:600}}"""

def sahna(m, qadam):
    """qadam: 0 savol; 1..3 yechim; 4 javob; 5 chaqiriq"""
    bosh = f'<div class=b><img src="{EMBLEMA}"><b>Kun masalasi #{m["n"]}<span>{m["mavzu"]}</span></b></div>'
    if qadam == 5:
        ich = f'<div class=k><img src="{EMBLEMA}"><h1>Ertaga<br>yangi masala</h1><p>Obuna bo‘ling va<br>kuvonch.uz da mashq qiling</p></div>'
        return f"<meta charset=utf-8><style>{CSS}</style>{ich}"
    uz = len(matn(m["savol"])); olcham = 82 if uz < 36 else 62 if uz < 80 else 52
    var = "".join(f'<div class="{"t" if qadam == 4 and h == m["togri"] else ""}"><i>{h}</i>{x}</div>' for h, x in zip("ABCD", m["v"]))
    if qadam == 0:
        ich = f'<div class=h>{m["ilmoq"]}</div><div class=s style="font-size:{olcham}px">{m["savol"]}</div><div class=v>{var}</div>'
    else:
        qat = "".join(f"<p><i>{i+1}</i><span>{q}</span></p>" for i, q in enumerate(m["yechim"][:min(qadam, 3)]))
        jav = f"<div class=v>{var}</div>" if qadam == 4 else ""
        ich = f'<div class=h>Yechim</div><div class=s style="font-size:{int(olcham*.78)}px">{m["savol"]}</div><div class=y>{qat}</div>{jav}'
    return f"<meta charset=utf-8><style>{CSS}</style>{bosh}{ich}"

VAQT = [10, 2.8, 2.8, 2.8, 4, 3.6]
JAMI = sum(VAQT)

def ovoz(yol):
    sr = 44100; N = int(JAMI * sr); y = np.zeros(N)
    def nota(t0, f, d, a, tur=0):
        i = int(t0 * sr); k = min(int(d * sr), N - i); t = np.arange(k) / sr
        y[i:i+k] += a * (np.sin(2*np.pi*f*t) + .3*np.sin(4*np.pi*f*t)) * np.exp(-t * (4 if tur else 30)) * np.minimum(1, t * 200)
    for s in range(10): nota(s, 880 if s < 7 else 1175, .15, .22)
    akk = [(220, 277.2, 329.6), (174.6, 220, 261.6), (196, 246.9, 293.7), (164.8, 207.7, 246.9)]
    t = 0.0; q = 0
    while t < JAMI - .5:
        for i, f in enumerate(akk[(q // 4) % 4]): nota(t + i * .08, f, 1.6, .05, 1)
        t += .5; q += 1
    t = VAQT[0]
    for f in (523, 587, 659): nota(t, f, 1, .2, 1); t += 2.8
    for i, f in enumerate((659, 784, 1047)): nota(t + i * .11, f, 1.6, .2, 1)
    y *= np.minimum(1, (N - np.arange(N)) / (sr * 1.0)); y *= .7 / np.abs(y).max()
    with wave.open(str(yol), "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes((y * 32767).astype("<i2").tobytes())


def main():
    kun = dt.date.fromisoformat(sys.argv[1]); soni = int(sys.argv[2])
    shutil.rmtree(PUB / "v", ignore_errors=True); (PUB / "v").mkdir(parents=True)
    rj = PUB / "reja.json"; reja = {}
    olgan, k = set(), ILK   # eski kunlarni qayta hisoblab, masalalar takrorlanmasligini ta'minlaydi
    while k < kun: masala(k, olgan); k += dt.timedelta(1)
    ms = [masala(kun + dt.timedelta(i), olgan) for i in range(soni)]
    from playwright.sync_api import sync_playwright
    tmp = Path(tempfile.mkdtemp()); ovoz(tmp / "a.wav")
    chrome = shutil.which("google-chrome") or shutil.which("chromium")
    with sync_playwright() as p:
        br = p.chromium.launch(executable_path=chrome, args=["--no-sandbox", "--allow-file-access-from-files"])
        pg = br.new_page(viewport={"width": 1080, "height": 1920})
        for m in ms:
            ro = []
            for q in range(6):
                f = tmp / f"s{q}.html"; f.write_text(sahna(m, q)); pg.goto(f.as_uri()); pg.evaluate("document.fonts.ready")
                past = pg.evaluate("Math.max(...[...document.body.querySelectorAll('div,p')].map(e=>e.getBoundingClientRect().bottom))")
                eng = pg.evaluate("Math.max(...[...document.body.querySelectorAll('div,p,span')].map(e=>Math.max(e.getBoundingClientRect().right,e.getBoundingClientRect().left+e.scrollWidth)))")
                assert past < 1600 and eng <= 1000, (m["sana"], q, past, eng)
                pg.screenshot(path=str(tmp / f"s{q}.png")); ro.append(f"file '{tmp}/s{q}.png'\nduration {VAQT[q]}")
            (tmp / "r.txt").write_text("\n".join(ro) + f"\nfile '{tmp}/s5.png'\n")
            chiz = "drawbox=x=90:y=1600:w=900:h=14:color=0x17223a:t=fill:enable='lt(t,10)'," + ",".join(
                f"drawbox=x=90:y=1600:w={900-i*18}:h=14:color=0xf2b01e:t=fill:enable='between(t,{i*.2:.1f},{i*.2+.199:.3f})'" for i in range(50))
            subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", str(tmp / "r.txt"), "-i", str(tmp / "a.wav"),
                "-vf", f"fps=30,{chiz},format=yuv420p", "-t", str(JAMI), "-c:v", "libx264", "-preset", "medium", "-tune", "stillimage", "-crf", "25", "-g", "60",
                "-c:a", "aac", "-b:a", "96k", "-ar", "44100", "-movflags", "+faststart", str(PUB / "v" / f"{m['sana']}.mp4")], check=True)
            reja[m["sana"]] = dict(n=m["n"], savol=m["savol"], javob=f"{m['togri']}) {son(m['javob'])}", mavzu=m["mavzu"], sarlavha=matn(f"Kun masalasi #{m['n']}: {m['mavzu']} | kuvonch.uz #shorts"), matn=izoh(m),
                hajm=(PUB / "v" / f"{m['sana']}.mp4").stat().st_size)
            print(m["sana"], m["mavzu"], reja[m["sana"]]["javob"], flush=True)
        br.close()
    rj.write_text(json.dumps(dict(sorted(reja.items())), ensure_ascii=False, indent=1)); shutil.rmtree(tmp)

if __name__ == "__main__":
    main()
