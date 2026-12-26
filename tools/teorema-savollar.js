#!/usr/bin/env node
/* teoremalar.js + pogorelov-1.js -> teorema-savollar.js (viktorina va sinf o'yinlari savollari) va teorema-img/*.svg
 * Ishga tushirish: node tools/teorema-savollar.js && node tools/bolimlar.js */
"use strict";
const fs = require("fs"), path = require("path"), ROOT = path.join(__dirname, "..");
global.window = global;
require(path.join(ROOT, "pogorelov-1.js")); require(path.join(ROOT, "teoremalar.js"));
const D = TEOREMALAR(), T = D.t, YQ = D.yaqin;
let seed = 2027; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const ar = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
// kasr va ildizlar oddiy matnga: [[a//b]] -> a/b, √{x} -> √(x), v{a} -> a vektor belgisi
const qavs = s => /[ +−·]/.test(s.trim()) && !/^\([^()]*\)$/.test(s.trim()) ? "(" + s.trim() + ")" : s.trim();
const M = s => String(s).replace(/√\{([^{}]*)\}/g, "√($1)").replace(/v\{([^{}]*)\}/g, "$1\u20D7").replace(/\[\[(.+?)\/\/(.+?)\]\]/g, (_, a, b) => qavs(a) + "/" + qavs(b));
const yq = (a, b) => YQ.some(g => g.includes(a.id) && g.includes(b.id));
function xato(x, f, pool) { // 3 ta noto'g'ri variant: avval shu mavzudan, keyin shu bo'limdan, keyin hammasidan
  const o = [], bor = new Set([f(x)]);
  for (const p of [pool, T.filter(y => y.b === x.b), T]) for (const y of ar(p)) {
    if (o.length === 3) return o; const v = f(y);
    if (y === x || !v || bor.has(v) || yq(x, y)) continue; bor.add(v); o.push(v);
  }
  return o;
}
const n = (a, b) => x => x.id[0] === "p" && x.s >= a && x.s <= b;
const MAVZU = [
  ["a", "Burchaklar, uchburchaklar, parallel chiziqlar", n(1, 4)], ["b", "Aylana, to'rtburchaklar, Pifagor teoremasi", n(5, 7)],
  ["c", "Koordinatalar, harakat, vektorlar", n(8, 10)], ["d", "O'xshashlik, uchburchakni yechish, yuzlar", n(11, 14)],
  ["e", "Nomdor geometriya teoremalari: Cheva, Menelay, Ptolemey …", x => x.id[0] === "q" && x.b === "pl"],
  ["f", "Fazoda parallellik va perpendikulyarlik", n(15, 17)], ["g", "Ko'pyoqlar, aylanish jismlari, hajmlar", n(18, 22)],
  ["h", "Algebra va sonlar nazariyasi", x => x.b === "al"], ["i", "Matematik analiz", x => x.b === "an"], ["j", "Ehtimollar nazariyasi", x => x.b === "eh"]
];
const nom = x => x.n, tar = x => M(x.t), dv = x => { const d = D.davomi(x); return d ? M(d.b) : null; };
const izoh = x => "<b>" + x.n + ".</b> " + M(x.t);
const out = [];
for (const [id, t, f] of MAVZU) {
  const L = T.filter(f), q = [];
  L.forEach(x => q.push({ t: "m", h: 1, q: "Bu qaysi teorema yoki xossa?<br><b>" + tar(x) + "</b>", a: [nom(x), ...xato(x, nom, L)], e: izoh(x) }));
  L.filter(dv).forEach(x => q.push({ t: "m", h: 1, q: "Teoremani davom ettiring:<br><b>" + M(D.davomi(x).a) + " …</b>", a: [dv(x), ...xato(x, y => y !== x && y.s === x.s ? null : dv(y), L)], e: izoh(x) }));
  const qisqa = x => tar(x).length <= 110 ? tar(x) : null;
  L.filter(qisqa).forEach(x => q.push({ t: "m", h: 1, q: "To'g'ri ta'rifni tanlang:<br><b>" + nom(x) + "</b>", a: [qisqa(x), ...xato(x, qisqa, L)], e: izoh(x) }));
  out.push({ id, n: "", t, q });
}
// chizmadan tani
const dir = path.join(ROOT, "teorema-img"); fs.mkdirSync(dir, { recursive: true });
const C = T.filter(x => D.chizma[x.id]);
out.push({ id: "k", n: "", t: "Chizmadan tani", q: C.map(x => {
  const svg = D.chizma[x.id], [, w, h] = /viewBox="0 0 (\d+) (\d+)"/.exec(svg), fayl = x.id.replace(/\W/g, "-") + ".svg";
  fs.writeFileSync(path.join(dir, fayl), svg.replace(/^<svg class="sv"/, `<svg xmlns="http://www.w3.org/2000/svg" width="${w * 2}" height="${h * 2}"`).replace(/>/, `><rect x="-1" y="-1" width="${+w + 2}" height="${+h + 2}" fill="#141f44" stroke="none"/>`));
  return { t: "m", h: 1, q: "Chizmada qaysi teorema tasvirlangan?", a: [nom(x), ...xato(x, nom, C)], e: izoh(x), img: "teorema-img/" + fayl };
}) });
// atamalar (Pogorelov lug'ati)
let i = 0; const A = POG_DATA.map(p => p.a.map(z => ({ n: z[0], t: z[3], ru: z[1], en: z[2], k: i++ })));
[["l", "Atamalar: planimetriya", 0, 14], ["m", "Atamalar: stereometriya", 14, 22]].forEach(([id, t, a, b]) => {
  const L = A.slice(a, b).flat();
  out.push({ id, n: "", t, q: L.map(x => { const bor = new Set([x.n]), w = []; for (const y of ar(L)) if (w.length < 3 && !bor.has(y.n) && !y.n.includes(x.n) && !x.n.includes(y.n)) { bor.add(y.n); w.push(y.n); }
    return { t: "m", h: 1, q: "Bu qaysi atama?<br><b>" + M(x.t) + "</b>", a: [x.n, ...w].map(M), e: "<b>" + M(x.n) + "</b> — " + x.ru + " · " + x.en }; }) });
});
let bad = 0; out.forEach(s => s.q.forEach(q => { if (q.a.length !== 4 || new Set(q.a).size !== 4 || /\[\[|√\{|v\{|undefined/.test(JSON.stringify(q))) { bad++; console.error("✖", s.id, q.q, q.a); } }));
fs.writeFileSync(path.join(ROOT, "teorema-savollar.js"), "/* Avtomatik: node tools/teorema-savollar.js — qo'lda o'zgartirmang (manba: teoremalar.js) */\nwindow.TEOREMA_Q = (window.TEOREMA_Q || []).concat([\n" + out.map(s => JSON.stringify(s)).join(",\n") + "\n]);\n");
out.forEach(s => console.log(s.id, s.t, s.q.length)); console.log("jami", out.reduce((a, s) => a + s.q.length, 0), "xato", bad); if (bad) process.exitCode = 1;
