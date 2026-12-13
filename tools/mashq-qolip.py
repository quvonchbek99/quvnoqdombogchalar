#!/usr/bin/env python3
"""mashqlar.html: har bir mavzu ichini (</h2> dan test tugmasi / «Mundarijaga qaytish» gacha)
<template class="mz-tb"> ga o'raydi. Brauzer bu qismni sahifa ochilganda chizmaydi —
mavzu ochilganda (yoki bo'sh vaqtda) kaMavzuOch() uni joyiga qo'yadi. Qayta ishga tushirsa ham xavfsiz."""
import re, sys
P = sys.argv[1] if len(sys.argv) > 1 else "mashqlar.html"
s = open(P, encoding="utf-8").read()
n = 0
def wrap(m):
    global n
    head, body = m.group(1), m.group(2)
    if '<template class="mz-tb">' in body:
        return m.group(0)
    h = body.find("</h2>") + 5
    ends = [i for i in (body.find('<div class="test-cta">', h), body.find('<a class="back-top"', h)) if i >= 0]
    e = min(ends) if ends else len(body)
    inner = body[h:e]
    if not inner.strip():
        return m.group(0)
    n += 1
    return head + body[:h] + '\n<template class="mz-tb">' + inner.rstrip() + '\n</template>\n  ' + body[e:] + "</section>"
s = re.sub(r'(<section class="topic" id="t\d+"[^>]*>)(.*?)</section>', wrap, s, flags=re.S)
open(P, "w", encoding="utf-8").write(s)
print(n, "ta mavzu o'raldi")
