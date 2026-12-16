# 😂 Kulgi to'plami: hazillar o'zimiz yozgan, ovoz — Edge neyron ovozlari (hech kimga taqlid emas). Ishga tushirish: python3 tools/ovoz-kutubxona/gen-kulgi.py
import os, json, asyncio, subprocess, tempfile, random, certifi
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
        f = os.path.join(tmp, 'h.mp3'); await say(t, 'mf'[i % 2], f, '+6%', '+6Hz')
        ff('-i', f, '-af', 'loudnorm=I=-18:TP=-2', '-ar', '24000', '-ac', '1', '-b:a', '48k', os.path.join(OUT, 'h%02d.mp3' % (i + 1)))
    L = [('Ha-ha-ha-ha-ha!', 'm', '+25%', '-12Hz'), ('Hi-hi-hi-hi-hi!', 'f', '+35%', '+45Hz'), ('Xa-xa-xa-xa!', 'm', '+30%', '+20Hz'), ('Ha-ha-ha-ha-ha-ha!', 'f', '+30%', '+15Hz'), ('Xo-xo-xo-xo!', 'm', '+10%', '-30Hz'), ('Hi-hi-hi! Ha-ha-ha!', 'm', '+35%', '+50Hz')]
    fs = []
    for i, (t, v, r, p) in enumerate(L):
        f = os.path.join(tmp, 'k%d.mp3' % i); await say(t, v, f, r, p); fs.append(f)
        ff('-i', f, '-af', 'silenceremove=start_periods=1:start_threshold=-45dB,loudnorm=I=-18:TP=-2', '-ar', '24000', '-ac', '1', '-b:a', '48k', os.path.join(OUT, 'k%d.mp3' % (i + 1)))
    # zal kulgisi: 18 ta kulgi turli tezlik va kechikish bilan ustma-ust
    random.seed(7); a = []; fl = []
    for j in range(18):
        a += ['-i', fs[j % 6]]; s = random.uniform(.82, 1.28)
        fl.append('[%d]aresample=24000,asetrate=%d,aresample=24000,adelay=%d,volume=%.2f[a%d]' % (j, 24000 * s, random.randint(0, 1300), random.uniform(.35, 1), j))
    fl.append(''.join('[a%d]' % j for j in range(18)) + 'amix=inputs=18:normalize=0,aecho=0.7:0.5:45|90:0.25|0.15,atrim=0:3.6,afade=t=in:d=0.15,afade=t=out:st=2.5:d=1.1,loudnorm=I=-18:TP=-2[o]')
    ff(*a, '-filter_complex', ';'.join(fl), '-map', '[o]', '-ar', '24000', '-ac', '1', '-b:a', '64k', os.path.join(OUT, 'zal.mp3'))
asyncio.run(main())
