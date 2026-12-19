/* Kuvonch Academy — «Daraja daraxti» indeksini yig'adi.
 * Har bir fan → sinflar → manbalar (darslik fayllari) → mavzular [id, nom, emoji, savollar soni].
 * Ishga tushirish (repo ildizida): node tools/fan-daraja-build.js  →  fan-daraja-index.js */
"use strict";
var fs = require("fs"), vm = require("vm"), path = require("path");
var ROOT = path.join(__dirname, "..");
process.chdir(ROOT);

// fan: [kalit, nom, emoji, [[sinf, [manba, ...]], ...]]  — manba = fayl prefiksi (masalan "ona-tili-5")
function rng(a, b, f) { var r = []; for (var g = a; g <= b; g++) r.push([g, f(g)]); return r; }
var FANLAR = [
  ["matematika", "Matematika", "🧮", rng(1, 6, function (g) { return ["matematika-" + g]; }).concat(rng(7, 11, function (g) { return ["algebra-" + g, "geometriya-" + g]; }))],
  ["ona-tili", "Ona tili", "🔤", [[1, ["alifbe-1", "ona-tili-1"]]].concat(rng(2, 11, function (g) { return ["ona-tili-" + g]; }))],
  ["adabiyot", "O'qish va adabiyot", "📚", rng(1, 4, function (g) { return ["oqish-" + g]; }).concat(rng(5, 11, function (g) { return ["adabiyot-" + g]; }))],
  ["ingliz-tili", "Ingliz tili", "🇬🇧", rng(1, 11, function (g) { return ["ingliz-tili-" + g]; })],
  ["rus-tili", "Rus tili", "🇷🇺", rng(2, 11, function (g) { return ["rus-tili-" + g]; })],
  ["nemis-tili", "Nemis tili", "🇩🇪", rng(1, 11, function (g) { return ["nemis-tili-" + g]; })],
  ["fransuz-tili", "Fransuz tili", "🇫🇷", rng(1, 11, function (g) { return ["fransuz-tili-" + g]; })],
  ["ozbek-tili", "O'zbek tili (davlat tili)", "🇺🇿", rng(5, 11, function (g) { return ["ozbek-tili-" + g]; })],
  ["tabiiy-fanlar", "Tabiiy fanlar", "🌱", rng(1, 6, function (g) { return ["tabiiy-fanlar-" + g]; })],
  ["fizika", "Fizika", "⚛️", rng(6, 11, function (g) { return ["fizika-" + g]; })],
  ["kimyo", "Kimyo", "🧪", rng(7, 11, function (g) { return ["kimyo-" + g]; })],
  ["biologiya", "Biologiya", "🧬", rng(5, 11, function (g) { return ["biologiya-" + g]; })],
  ["geografiya", "Geografiya", "🌍", rng(5, 11, function (g) { return ["geografiya-" + g]; })],
  ["tarix", "Tarix", "🏛️", [[5, ["tarixdan-hikoyalar-5"]], [6, ["tarix-6"]]].concat(rng(7, 11, function (g) { return ["ozbekiston-tarixi-" + g, "jahon-tarixi-" + g]; }))],
  ["informatika", "Informatika", "💻", rng(1, 11, function (g) { return ["informatika-" + g]; })],
  ["tarbiya", "Tarbiya va odobnoma", "🤝", rng(1, 4, function (g) { return ["tarbiya-" + g, "odobnoma-" + g]; }).concat(rng(5, 11, function (g) { return ["tarbiya-" + g]; }))],
  ["huquq", "Huquq", "⚖️", rng(8, 11, function (g) { return ["huquq-" + g]; })],
  ["iqtisod", "Iqtisodiyot va tadbirkorlik", "💰", [[8, ["iqtisod-8"]], [9, ["iqtisod-9"]], [11, ["tadbirkorlik-11"]]]],
  ["texnologiya", "Texnologiya", "🛠️", rng(1, 11, function (g) { return ["texnologiya-" + g]; })],
  ["tasviriy", "Tasviriy san'at", "🎨", rng(1, 7, function (g) { return ["tasviriy-" + g]; })],
  ["musiqa", "Musiqa", "🎵", rng(1, 7, function (g) { return ["musiqa-" + g]; })],
  ["jismoniy-tarbiya", "Jismoniy tarbiya", "🏃", rng(1, 11, function (g) { return ["jismoniy-tarbiya-" + g]; })],
  ["chizmachilik", "Chizmachilik", "📐", rng(8, 9, function (g) { return ["chizmachilik-" + g]; })],
  ["chqbt", "ChQBT", "🎖️", rng(10, 11, function (g) { return ["chqbt-" + g]; })],
  ["astronomiya", "Astronomiya", "🔭", [[11, ["astronomiya-11"]]]],
  ["dunyo-dinlari", "Dunyo dinlari tarixi", "🕊️", rng(10, 11, function (g) { return ["dunyo-dinlari-" + g]; })]
];
var NOMI = { algebra: "Algebra", geometriya: "Geometriya", "ozbekiston-tarixi": "O'zbekiston tarixi", "jahon-tarixi": "Jahon tarixi", odobnoma: "Odobnoma", alifbe: "Alifbe", "ona-tili": "Ona tili", tarbiya: "Tarbiya" };

function files(pref) { return fs.readdirSync(".").filter(function (f) { return f.indexOf(pref + "-") === 0 && /^-\d+\.js$/.test(f.slice(pref.length)); }).sort(); }
function load(pref) {
  var fl = files(pref); if (!fl.length) return null;
  var c = {}; c.window = c;
  fl.forEach(function (f) { vm.runInNewContext(fs.readFileSync(f, "utf8"), c, { timeout: 4000 }); });
  var v = Object.keys(c).filter(function (k) { return k !== "window" && Array.isArray(c[k]) && c[k].length && c[k][0] && c[k][0].q; })[0];
  if (!v) return null;
  var mods = c[v].map(function (m) {
    var q = (m.q || []).filter(function (x) { return x.t === "m" || x.t === "tf" || (x.t === "o" && x.a && x.a.length > 1); });
    var e = (m.map && m.map.br && m.map.br[0] && m.map.br[0].e) || "";
    return [m.id, m.t, e, q.length];
  }).filter(function (m) { return m[3] >= 3; });
  return { v: v, f: fl, page: fs.existsSync(pref + ".html") ? pref + ".html" : "", m: mods };
}

var out = [], jami = { fan: 0, sinf: 0, mavzu: 0, savol: 0 };
FANLAR.forEach(function (F) {
  var sinflar = [];
  F[3].forEach(function (gs) {
    var src = [];
    gs[1].forEach(function (pref) {
      var d = load(pref); if (!d || !d.m.length) return;
      var base = pref.replace(/-\d+$/, "");
      src.push({ k: pref, n: NOMI[base] || "", v: d.v, f: d.f, p: d.page, m: d.m });
      jami.mavzu += d.m.length; d.m.forEach(function (m) { jami.savol += m[3]; });
    });
    if (src.length) sinflar.push({ g: gs[0], s: src });
  });
  if (sinflar.length) { out.push({ k: F[0], n: F[1], e: F[2], g: sinflar }); jami.fan++; jami.sinf += sinflar.length; }
});
var js = "/*! Kuvonch Academy — «Daraja daraxti» indeksi (avtomatik: node tools/fan-daraja-build.js).\n * " + jami.fan + " fan · " + jami.sinf + " sinf bosqichi · " + jami.mavzu + " mavzu · " + jami.savol + " ta avtomatik tekshiriladigan savol.\n * Fan: {k, n, e, g:[{g:sinf, s:[{k:prefiks, n:bo'lim, v:global massiv, f:[fayllar], p:sahifa, m:[[id, mavzu, emoji, savollar]]}]}]} */\nwindow.FAN_DARAJA = " + JSON.stringify(out) + ";\n";
fs.writeFileSync("fan-daraja-index.js", js);
console.log(jami, (js.length / 1024).toFixed(1) + " KB");
