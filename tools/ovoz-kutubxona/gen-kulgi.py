# Zal kulgisi (z1–z7.mp3) bu yerda yasalmaydi: freesound.org/s/383207, CC0.
# 😂 Hazillar: hazillar o'zimiz yozgan, ovoz — Edge neyron ovozlari (hech kimga taqlid emas). Ishga tushirish: python3 tools/ovoz-kutubxona/gen-kulgi.py
import os, json, asyncio, subprocess, tempfile, certifi
CA = os.path.expanduser('~/.ccr/ca-bundle.crt')
if os.path.exists(CA): certifi.where = lambda: CA
import edge_tts
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'); OUT = os.path.join(ROOT, 'ovoz', 'kulgi'); os.makedirs(OUT, exist_ok=True)
V = {'m': 'uz-UZ-SardorNeural', 'f': 'uz-UZ-MadinaNeural'}
H = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'kulgi.json'), encoding='utf8'))
def orth(t): return t.replace("o'", 'oʻ').replace("O'", 'Oʻ').replace("g'", 'gʻ').replace("G'", 'Gʻ')
async def say(t, v, f, rate='+4%', pitch='+0Hz'):
    for k in range(4):
        try: await edge_tts.Communicate(orth(t), V[v], rate=rate, pitch=pitch).save(f); return
        except Exception as e:
            if k == 3: raise
            await asyncio.sleep(2 * (k + 1))
def ff(*a): subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', *a], check=True)
async def main():
    tmp = tempfile.mkdtemp()
    for i, t in enumerate(H):
        if os.path.exists(os.path.join(OUT, 'h%02d.mp3' % (i + 1))): continue  # matni o'zgarsa — eski faylni o'chiring
        f = os.path.join(tmp, 'h.mp3'); await say(t, 'mf'[i % 2], f, '+6%', '+6Hz')
        ff('-i', f, '-af', 'loudnorm=I=-18:TP=-2', '-ar', '24000', '-ac', '1', '-b:a', '48k', os.path.join(OUT, 'h%02d.mp3' % (i + 1)))
asyncio.run(main())
