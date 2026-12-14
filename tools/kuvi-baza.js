/* Kuvi AI bilim bazasini yasaydi:  node tools/kuvi-baza.js  →  kuvi-ai/baza.js
 * Manbalar: kitob-data/sinf-1…11.js (elektron kitob qoidalari) va tools/kuvi-atamalar.txt (ta'riflar lug'ati).
 * Kuvi savolga mos ta'rif va qoidani shu bazadan olib, AI ga «ishonchli ma'lumot» sifatida beradi (kuvi-ai/kuvi-ai.js → baza()). */
var fs = require("fs"), path = require("path"), R = path.join(__dirname, "..");
global.window = {};
for (var i = 1; i <= 11; i++) eval(fs.readFileSync(path.join(R, "kitob-data/sinf-" + i + ".js"), "utf8"));
function toza(s) { return String(s || "").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim(); }
function qirq(s, n) { if (s.length <= n) return s; var c = s.slice(0, n), k = Math.max(c.lastIndexOf(". "), c.lastIndexOf("; ")); return (k > n * 0.5 ? c.slice(0, k + 1) : c.replace(/\s+\S*$/, "") + "…"); }
var k = [], K = window.KA_KITOB;
Object.keys(K).map(Number).sort(function (a, b) { return a - b; }).forEach(function (s) {
  K[s].boblar.forEach(function (b) { b.mavzular.forEach(function (m) {
    var q = qirq(toza((m.qoida || []).join(" ")), 900), ms = (m.misol || [])[0];
    if (ms) q += " Misol: " + qirq(toza(ms[0]) + " — " + toza(ms[1]), 220);
    k.push([s, m.id, toza(m.nom), q]);
  }); });
});
var a = [];
fs.readFileSync(path.join(__dirname, "kuvi-atamalar.txt"), "utf8").split("\n").forEach(function (l) {
  l = l.trim(); if (!l || l[0] === "#") return;
  var p = l.indexOf("|"); if (p < 0) throw new Error("| yo'q: " + l.slice(0, 60));
  var bosh = l.slice(0, p).split(";"), t = l.slice(p + 1).trim();
  if ((t.match(/\$/g) || []).length % 2) throw new Error("$ juft emas: " + l.slice(0, 60));
  a.push([bosh[0].trim(), (bosh[1] || "").trim(), t]);
});
var v = new Date().toISOString().slice(0, 10);
fs.writeFileSync(path.join(R, "kuvi-ai/baza.js"), "/* Avtomatik yasalgan: node tools/kuvi-baza.js — qo'lda tahrirlamang.\n   k: [sinf, id, mavzu, qoida] — elektron kitob;  a: [atama, kalit so'zlar, ta'rif] — tools/kuvi-atamalar.txt */\nwindow.KUVI_BAZA=" + JSON.stringify({ v: v, k: k, a: a }) + ";\n");
console.log("kitob mavzulari:", k.length, "| ta'riflar:", a.length, "| hajm:", fs.statSync(path.join(R, "kuvi-ai/baza.js")).size);
