#!/usr/bin/env python3
"""Qurilgan mavzulardan tarjima qilinmagan matn satrlarini chiqaradi: python3 kalitlar.py t7 t8 ..."""
import sys, re, glob, os, json
from playwright.sync_api import sync_playwright
D = os.path.dirname(os.path.abspath(__file__))
T = {}
for f in glob.glob(os.path.join(D, '*-tarjima.py')):
    ns = {}; exec(open(f, encoding='utf-8').read(), ns); T.update(ns['T'])
norm = lambda s: re.sub(r'\s+', ' ', s).strip()
have = {norm(k) for k in T}
out = {}; errs = []
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(); pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto('http://localhost:8765/mashqlar.html', wait_until='networkidle'); pg.wait_for_timeout(1500)
    for t in sys.argv[1:]:
        r = pg.evaluate("""(t)=>{const r=document.querySelector('#'+t+' .mz-boy');if(!r)return null;const w=document.createTreeWalker(r,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.parentNode.closest('.katex,svg')?2:1});const o=[];let n;while(n=w.nextNode()){const s=n.data.replace(/\\s+/g,' ').trim();if(s&&/[A-Za-z]{2}/.test(s))o.push(s)}
          const bad=[...r.querySelectorAll('.mz-plot')].filter(e=>!e.querySelector('path.kg-c')||e.querySelector('path.kg-c').getAttribute('d').length<40).map(e=>e.dataset.f);return {o:[...new Set(o)],bad}}""", t)
        if r is None: print(t, 'YO\'Q'); continue
        new = [a for a in r['o'] if a not in have and not (len(a) < 22 and re.fullmatch(r'(sin|cos|tg|ctg|y =|f\(x\)).*', a))]
        have |= set(new); out[t] = new
        if r['bad']: print(t, 'BUZUQ GRAFIK:', r['bad'])
    b.close()
print('xatolar:', errs)
json.dump(out, open('/tmp/kalit.json', 'w'), ensure_ascii=False, indent=0)
for t, v in out.items():
    print('##', t, len(v))
    for a in v: print(a)
