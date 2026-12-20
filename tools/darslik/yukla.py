#!/usr/bin/env python3
"""Darslik miyasi — 2-bosqich: chiqish/*.json ni Cloudflare D1 (kuvi-kitob) bazasiga yozish.

Matnlar GitHub'da SAQLANMAYDI — faqat yopiq D1 bazada turadi, Kuvi serveri (/kitob) undan qidiradi.
Takror ishga tushsa — yozib bo'lingan kitoblarni o'tkazib yuboradi (kitob jadvalida bor bo'lsa).
"""
import json, os, re, subprocess, sys, glob

DB = "kuvi-kitob"
CHIQ = os.environ.get("CHIQ", "chiqish")
CFG = os.environ.get("CFG", "wrangler.kuvi.toml")

SXEMA = """
CREATE TABLE IF NOT EXISTS kitob(id TEXT PRIMARY KEY, fan TEXT, sinf INTEGER, qism INTEGER, fayl TEXT, url TEXT, jami INTEGER, n INTEGER);
CREATE TABLE IF NOT EXISTS sahifa(rowid INTEGER PRIMARY KEY, kid TEXT, p INTEGER, bet INTEGER, t TEXT);
CREATE INDEX IF NOT EXISTS sahifa_kid ON sahifa(kid, p);
CREATE VIRTUAL TABLE IF NOT EXISTS izla USING fts5(n, content='', contentless_delete=1, tokenize='unicode61 remove_diacritics 2');
"""


def norm(s):
    """Qidiruv uchun: kichik harf, oʻ/gʻ va apostroflar bir xil (server ham shunday qiladi)."""
    s = s.lower()
    s = re.sub(r"[ʻʼ‘’`´']", "", s)
    return s


def q(s):
    return "NULL" if s is None else "'" + str(s).replace("'", "''") + "'"


def wr(*a):
    r = subprocess.run(["npx", "--yes", "wrangler@4"] + list(a), capture_output=True, text=True)
    return r.returncode, r.stdout + r.stderr


def bajar(sql_fayl):
    for urin in range(3):
        c, out = wr("d1", "execute", DB, "--remote", "--config", CFG, "--file", sql_fayl, "--yes")
        if c == 0:
            return True
        print("   d1 xato (%d): %s" % (urin + 1, out[-600:]), flush=True)
    return False


def bor_kitoblar():
    c, out = wr("d1", "execute", DB, "--remote", "--config", CFG, "--json", "--command", "SELECT id FROM kitob")
    try:
        j = json.loads(out[out.find("["):])
        return {r["id"] for r in j[0]["results"]}
    except Exception:
        return set()


def main():
    tartib = {k["id"]: i for i, k in enumerate(json.load(open(os.path.join(os.path.dirname(__file__), "royxat.json"), encoding="utf-8")))}
    open("/tmp/sxema.sql", "w").write(SXEMA)
    if not bajar("/tmp/sxema.sql"):
        sys.exit("D1 sxemasi yaratilmadi")
    bor = bor_kitoblar()
    print("Bazada bor:", len(bor), "ta kitob", flush=True)
    fayllar = sorted(glob.glob(os.path.join(CHIQ, "*.json")))
    yozildi = 0
    for f in fayllar:
        d = json.load(open(f, encoding="utf-8"))
        if d["id"] in bor:
            continue
        base = (tartib.get(d["id"], 900) + 1) * 2000
        sah = d["sahifalar"]
        # bitta faylda ~400 KB dan oshmasin (D1 so'rov chegarasi)
        bolak, hajm, qism = [], 0, []
        ochir = "DELETE FROM izla WHERE rowid BETWEEN %d AND %d;\nDELETE FROM sahifa WHERE kid=%s;\n" % (base, base + 1999, q(d["id"]))
        bolak.append(ochir)
        for s in sah:
            rid = base + s["p"]
            t = s["t"][:20000]
            line = "INSERT INTO sahifa(rowid,kid,p,bet,t) VALUES(%d,%s,%d,%s,%s);\nINSERT INTO izla(rowid,n) VALUES(%d,%s);\n" % (
                rid, q(d["id"]), s["p"], "NULL" if s.get("bet") is None else int(s["bet"]), q(t), rid, q(norm(t)))
            if hajm + len(line) > 400000:
                qism.append("".join(bolak)); bolak, hajm = [], 0
            bolak.append(line); hajm += len(line)
        bolak.append("INSERT OR REPLACE INTO kitob(id,fan,sinf,qism,fayl,url,jami,n) VALUES(%s,%s,%s,%s,%s,%s,%s,%d);\n" % (
            q(d["id"]), q(d["fan"]), q(d["sinf"]), q(d.get("qism") or 0), q(d["fayl"]), q(d["url"]), q(d.get("jami")), len(sah)))
        qism.append("".join(bolak))
        ok = True
        for j, s in enumerate(qism):
            p = "/tmp/k-%d.sql" % j
            open(p, "w", encoding="utf-8").write(s)
            if not bajar(p):
                ok = False; break
        print(("✓ " if ok else "✗ ") + d["id"] + " (%d sahifa)" % len(sah), flush=True)
        if not ok:
            print("::warning::D1 ga yozish to'xtadi (kunlik limit bo'lishi mumkin) — ertaga o'zi davom etadi")
            break
        yozildi += 1
    print("Bu safar yozildi:", yozildi, flush=True)


if __name__ == "__main__":
    main()
