#!/usr/bin/env python3
"""tools/mavzu-boy/*-tarjima.py dagi barcha lug'atlarni yig'ib, ka-til-{ru,en,kk,ky}-mashq.js oxiriga bitta blok qilib yozadi."""
import glob, json, os, re
D = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(os.path.dirname(D))
norm = lambda s: re.sub(r'\s+', ' ', s).strip()
T = {}
for f in sorted(glob.glob(os.path.join(D, '*-tarjima.py'))):
    ns = {}; exec(open(f, encoding='utf-8').read(), ns); T.update(ns['T'])
for i, l in enumerate(['ru', 'en', 'kk', 'ky']):
    p = os.path.join(ROOT, f'ka-til-{l}-mashq.js'); s = open(p, encoding='utf-8').read()
    s = re.sub(r'\n/\* mavzu-boy[^*]*\*/.*', '', s, flags=re.S).rstrip('\n')
    d = {norm(k): v[i] for k, v in T.items()}
    s += '\n/* mavzu-boy (tools/mavzu-boy/tarjima.py) */Object.assign(window.KA_TR.' + l + ',' + json.dumps(d, ensure_ascii=False) + ');\n'
    open(p, 'w', encoding='utf-8').write(s)
print(len(T), 'ta satr')
