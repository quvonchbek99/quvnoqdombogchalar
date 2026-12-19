#!/usr/bin/env python3
# Kuvi ovoz kutubxonasi — sinf o'yinlari sharhlari (ka-oyin-ai.js uchun).
# gen.py «Kuvi ovoz serveri» (Azure kaliti) orqali ishlaydi; bu skript esa kalitsiz, Microsoft Edge ovozlari bilan
# (uz-UZ-MadinaNeural — f, uz-UZ-SardorNeural — m) yozadi. Fayl nomi (hash), imlo (oʻ, gʻ) va format — gen.py bilan bir xil.
#
#   pip install edge-tts ; python3 tools/ovoz-kutubxona/gen-edge.py            — yo'q fayllarni yozadi, lib.json'ga qo'shadi
#   python3 tools/ovoz-kutubxona/gen-edge.py --tekshir                        — faqat tekshiradi
#
# MUHIM: bitta yozuv = bitta gap (kaAI.libSplit matnni . ! ? … bo'yicha bo'ladi). Mavjud yozuvlar va "v" o'zgarmaydi.
import asyncio, json, os, re, subprocess, sys, tempfile
import certifi
CA = os.environ.get('SSL_CERT_FILE') or os.path.expanduser('~/.ccr/ca-bundle.crt')
if os.path.exists(CA): certifi.where = lambda: CA  # proksi ortida ham TLS tekshiruvi yoqiq qoladi

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, '..', '..', 'ovoz', 'k')
VOICE = {'f': 'uz-UZ-MadinaNeural', 'm': 'uz-UZ-SardorNeural'}

TEAMS = ["Sherlar", "Bo'rilar", "Burgutlar", "Yo'lbarslar", "Ayiqlar", "Tulkilar", "Delfinlar", "Tulporlar", "Arilar", "Boyqushlar",
         "Qizlar", "O'g'il bolalar", "Robot",
         # fan sahifalaridagi (geometriya-7.html kabi 195 ta) o'yin jamoalari
         "Lochinlar", "Qaldirg'ochlar", "Moychechaklar", "Shunqorlar", "Yulduzlar", "Chaqmoqlar", "Ninjalar", "Raketalar"]
TEAM_T = ["{x} oldinda!", "{x} g'alabaga juda yaqin!", "{x} g'olib!", "Navbat sizga, {x}!"]
GENERAL = {
    'happy': [
        "Men Kuvi, o'yinni birga kuzataman!", "O'yin boshlandi!", "Hammaga omad!",
        "To'g'ri topdingiz!", "Juda zo'r javob!", "Ajoyib, shunday davom eting!", "Aqlingizga balli!", "Juda aniq javob!", "Mana buni bilim deydilar!", "Yashang!",
        "Qani, keyingi savolga!", "Navbat keyingi jamoaga!", "Tayyormisiz?",
        "Omad kulib boqdi!", "Zo'r sovg'a chiqdi!"],
    'love': [
        "Ketma-ket uch ta to'g'ri javob!", "Ketma-ket to'rt ta to'g'ri javob!", "Ketma-ket besh ta to'g'ri javob!", "Bu jamoani to'xtatish qiyin!", "To'g'ri javoblar ketma-ket kelyapti!",
        "G'oliblarni tabriklaymiz!", "Ajoyib o'yin bo'ldi!", "Hammangizga katta rahmat!", "Qarsaklar bo'lsin!", "Robotni yengdingiz!"],
    'sad': [
        "Hechqisi yo'q, keyingisini topasiz!", "Xato ham o'rgatadi!", "Shoshilmang, yaxshilab o'ylang.", "Dadil bo'ling, hali imkoniyat bor!", "Yechimga bir nazar tashlang.",
        "Vaqt tugadi!", "Keyingi safar albatta ulgurasiz!"],
    'wow': [
        "Yetakchi o'zgardi!", "Kurash qizib ketdi!", "Ortda qolganlar, bo'shashmang!", "G'alabaga juda oz qoldi!", "Endi har bir javob muhim!", "Oxirgi kuchni yig'ing!",
        "Oxirgi o'ttiz soniya!", "Vaqt oz qoldi, dadil harakat qiling!",
        "Robot javob berdi!", "Robot bo'sh kelmayapti!", "Qani, robotga yetib olamiz!", "Bu safar robot yutdi!", "Keyingi safar albatta siz yutasiz!", "Endi navbat robotga!",
        "Durang!", "Kuchlar teng ekan!", "Do'stlik g'alaba qozondi!",
        "Voy, bomba chiqdi!", "Xafa bo'lmang, o'yin hali davom etadi!", "Mana bu kutilmagan burilish!", "Hisob o'zgardi!", "Hisoblar almashdi!"],
}
MOOD = {'happy': ('+6%', '+4Hz'), 'love': ('+5%', '+3Hz'), 'sad': ('+0%', '+0Hz'), 'wow': ('+8%', '+5Hz')}

def wanted():
    out = []
    for x in TEAMS:
        for t in TEAM_T:
            if x == 'Robot' and t.startswith('Navbat'): continue  # «Endi navbat robotga!» — umumiy ro'yxatda
            out.append({'t': t.format(x=x), 'n': 0, 'm': 'happy' if t.startswith('Navbat') else 'love' if "g'olib" in t else 'wow', 'e': 1})
    for m, a in GENERAL.items(): out += [{'t': t, 'n': 0, 'm': m, 'e': 1} for t in a]
    # o'yinlardagi Kuvi dalda gaplari — ro'yxat ka-kuvi-dalda.js ning o'zidan olinadi (bitta manba)
    js = open(os.path.join(HERE, '..', '..', 'ka-kuvi-dalda.js'), encoding='utf-8').read()
    seen = {norm(p['t']) for p in out}
    for t, m in re.findall(r'\["((?:[^"\\]|\\.)+)", "(\w+)"\]', js):
        for s in re.findall(r'[^.!?…]+[.!?…]*["»”]?\s*', t):  # bir nechta gapli yozuv — har gap alohida
            s = s.strip()
            if s and norm(s) not in seen: seen.add(norm(s)); out.append({'t': s, 'n': 0, 'm': m, 'e': 1})
    return out

def norm(t): return re.sub(r'\s+', ' ', re.sub(r'\.\.\.', '…', re.sub(r"[ʻʼ‘’`´]", "'", t.lower()))).strip()
def h(s):
    x = 2166136261
    for ch in s: x ^= ord(ch); x = (x * 16777619) & 0xffffffff
    return format(x, 'x') + format(len(s), 'x')
def orth(t): return re.sub(r"([oOgG])['‘’`ʼ]", lambda m: m.group(1) + 'ʻ', t)
def dur(fn):
    r = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', fn], capture_output=True, text=True)
    try: return float(r.stdout.strip())
    except ValueError: return 0
def good(fn): return os.path.exists(fn) and os.path.getsize(fn) > 1024 and .4 < dur(fn) < 9

async def make(p, g, fn, sem):
    import edge_tts
    rate, pitch = MOOD.get(p.get('m'), ('+4%', '+0Hz'))
    async with sem:
        for att in range(5):
            raw = tempfile.mktemp(suffix='.mp3'); tmp = fn + '.tmp.mp3'
            try:
                await edge_tts.Communicate(orth(p['t']), VOICE[g], rate=rate, pitch=pitch).save(raw)
                # bosh va oxiridagi uzun jimlik kesiladi (gaplar bir-biriga tabiiy ulanadi, hajm ~2 baravar kichik)
                cut = 'silenceremove=start_periods=1:start_threshold=-48dB:start_silence=0.05'
                subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', raw, '-af', f'{cut},areverse,{cut.replace("0.05", "0.18")},areverse', '-map_metadata', '-1',
                                '-ar', '24000', '-ac', '1', '-c:a', 'libmp3lame', '-b:a', '48k', tmp], check=True)
                if good(tmp): os.replace(tmp, fn); return True
            except Exception as e:
                print('  qayta:', p['t'], type(e).__name__, str(e)[:90], flush=True)
            finally:
                for f in (raw, tmp):
                    if os.path.exists(f): os.remove(f)
            await asyncio.sleep(2 + 3 * att)
    print('XATO', g, p['t'], flush=True); return False

async def main():
    pf = os.path.join(HERE, 'phrases.json'); lf = os.path.join(OUT, 'lib.json')
    ph = json.load(open(pf)); lib = json.load(open(lf)); have = {norm(p['t']) for p in ph}
    new = [p for p in wanted() if norm(p['t']) not in have]
    for p in wanted():  # har yozuv — bitta gap ekanini tekshiramiz
        assert len(re.findall(r'[^.!?…]+[.!?…]*["»”]?\s*', p['t'])) == 1, p['t']
    if '--tekshir' not in sys.argv:
        if new: ph += new; open(pf, 'w').write(json.dumps(ph, ensure_ascii=False, indent=1))
        sem = asyncio.Semaphore(4)
        jobs = [(p, g, f"{OUT}/{g}/{h(norm(p['t']))}.mp3") for p in ph for g in 'fm']
        await asyncio.gather(*[make(p, g, fn, sem) for p, g, fn in jobs if not (os.path.exists(fn) and os.path.getsize(fn) > 500)])
        rows = ''
        for p in ph:
            n = norm(p['t']); hh = h(n)
            if n not in lib['k'] and all(good(f"{OUT}/{g}/{hh}.mp3") for g in 'fm'): lib['k'][n] = hh; rows += f"{hh}.mp3\t{p['t']}\n"
        json.dump(lib, open(lf, 'w'), ensure_ascii=False, separators=(',', ':'))
        if rows: open(os.path.join(OUT, 'royxat.txt'), 'a').write(rows)
    bad = [p['t'] for p in ph if norm(p['t']) not in lib['k'] or not all(good(f"{OUT}/{g}/{h(norm(p['t']))}.mp3") for g in 'fm')]
    size = sum(os.path.getsize(f"{OUT}/{g}/{h(norm(p['t']))}.mp3") for p in ph if p.get('e') for g in 'fm' if os.path.exists(f"{OUT}/{g}/{h(norm(p['t']))}.mp3"))
    print(len(lib['k']), 'ta gap kutubxonada /', len(ph), '· Edge fayllari:', round(size / 1e6, 2), 'MB · muammo:', bad)
asyncio.run(main())
