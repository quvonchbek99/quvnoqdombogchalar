#!/usr/bin/env python3
"""Darslik miyasi — 1-bosqich: PDF darsliklarni sahifa va qatorlarga ajratish.

GitHub Actions'da ishlaydi (internetga chiqa oladi). Har kitob uchun:
  PDF yuklanadi -> har sahifa matni (pdftotext) -> matn bo'lmasa OCR (tesseract) ->
  chiqish/<id>.json = {id, fan, sinf, qism, url, fayl, sahifalar: [{p, bet, t}]}
  p   — PDF dagi sahifa raqami (1 dan), bet — kitobda bosilgan bet raqami (topilsa), t — sahifa matni (qatorlari bilan).

Ishlatish: python3 qur.py <bo'lak raqami> <bo'laklar soni>
"""
import json, os, re, subprocess, sys, urllib.request

ICH = os.path.dirname(os.path.abspath(__file__))
CHIQ = os.environ.get("CHIQ", "chiqish")
os.makedirs(CHIQ, exist_ok=True)


def sh(*a, **k):
    return subprocess.run(a, capture_output=True, text=True, **k)


def sahifa_soni(pdf):
    r = sh("pdfinfo", pdf)
    m = re.search(r"Pages:\s+(\d+)", r.stdout)
    return int(m.group(1)) if m else 0


def tozala(t):
    t = t.replace("\r", "").replace("\u00ad", "")
    qator = [re.sub(r"[ \t]+", " ", x).strip() for x in t.split("\n")]
    # bo'sh qatorlarni qisqartiramiz, lekin qator tartibi saqlanadi
    out, bosh = [], 0
    for q in qator:
        if q:
            out.append(q); bosh = 0
        elif not bosh:
            out.append(""); bosh = 1
    return "\n".join(out).strip()


def bet_raqami(t, p):
    """Sahifa boshida yoki oxirida yolg'iz turgan son — kitobdagi bosma bet raqami."""
    q = [x for x in t.split("\n") if x.strip()]
    for x in q[:2] + q[-2:]:
        if re.fullmatch(r"\d{1,3}", x.strip()):
            n = int(x)
            if abs(n - p) <= 30:
                return n
    return None


def ocr(pdf, p, til="uzb+eng"):
    png = "/tmp/s-%d" % p
    sh("pdftoppm", "-r", "220", "-gray", "-f", str(p), "-l", str(p), "-singlefile", "-png", pdf, png)
    r = sh("tesseract", png + ".png", "-", "-l", til, "--psm", "3", timeout=180)
    try: os.remove(png + ".png")
    except OSError: pass
    return r.stdout


def kitob(k):
    yol = os.path.join(CHIQ, k["id"] + ".json")
    if os.path.exists(yol):
        return
    pdf = "/tmp/%s.pdf" % k["id"]
    req = urllib.request.Request(k["url"], headers={"User-Agent": "Mozilla/5.0 KuviDarslik/1.0"})
    for urin in range(3):
        try:
            with urllib.request.urlopen(req, timeout=300) as r, open(pdf, "wb") as f:
                f.write(r.read())
            break
        except Exception as e:
            print("  yuklanmadi (%d): %s" % (urin + 1, e), flush=True)
    else:
        return
    n = sahifa_soni(pdf)
    sah, ocr_n = [], 0
    for p in range(1, n + 1):
        t = sh("pdftotext", "-enc", "UTF-8", "-f", str(p), "-l", str(p), pdf, "-").stdout
        harf = len(re.findall(r"[A-Za-zА-Яа-яЁёЎўҚқҒғҲҳʻʼ'’]", t))
        if harf < 40:  # skaner qilingan sahifa — OCR
            try:
                t2 = ocr(pdf, p, "rus+uzb" if k["fan"] == "Rus tili" else "uzb+eng"); ocr_n += 1
                if len(t2.strip()) > len(t.strip()):
                    t = t2
            except Exception as e:
                print("  OCR xato p%d: %s" % (p, e), flush=True)
        t = tozala(t)
        if not t:
            continue
        sah.append({"p": p, "bet": bet_raqami(t, p), "t": t})
    os.remove(pdf)
    d = dict(k); d["sahifalar"] = sah; d["jami"] = n
    with open(yol, "w", encoding="utf-8") as f:
        json.dump(d, f, ensure_ascii=False)
    print("  ✓ %s: %d/%d sahifa (OCR: %d)" % (k["id"], len(sah), n, ocr_n), flush=True)


def main():
    i, n = int(sys.argv[1]), int(sys.argv[2])
    L = json.load(open(os.path.join(ICH, "royxat.json"), encoding="utf-8"))
    mening = [k for j, k in enumerate(L) if j % n == i]
    for j, k in enumerate(mening, 1):
        print("[%d/%d] %s" % (j, len(mening), k["fayl"]), flush=True)
        try:
            kitob(k)
        except Exception as e:
            print("  XATO:", e, flush=True)


if __name__ == "__main__":
    main()
