/* Umumiy bilimlar to'plamini yig'adi: ka-fan-umumiy.js = davlatlar (Ibrohim tarix bazasidan C) + /ub qismlari + mexanizm.
 * Ishga tushirish: node tools/umumiy-bilim-build.js <ub qismlari papkasi> */
"use strict";
var fs = require("fs"), path = require("path"), dir = process.argv[2];
var s = fs.readFileSync(path.join(__dirname, "..", "ibrohim-tarix-bilim.js"), "utf8"), i = s.indexOf("var C=["), d = 0, j = i + 6;
for (; j < s.length; j++) { if (s[j] === "[") d++; else if (s[j] === "]") { d--; if (!d) break; } }
var parts = fs.readdirSync(dir).filter(function (f) { return /\.js$/.test(f); }).sort().map(function (f) { return fs.readFileSync(path.join(dir, f), "utf8"); });
var out = "/*! Kuvonch Academy — 🌐 Umumiy bilimlar: davlatlar (bayroq, poytaxt, pul birligi, til), tillar, daryolar, ko'llar, dengizlar, tog'lar, cho'llar,\n" +
  " *  daraxtlar, gullar, mevalar va sabzavotlar vatani, avtomobillar, kompaniyalar, olimlar, urf-odatlar, obidalar. window.UB + viktorina mavzulari ub1–ub16.\n" +
  " *  Avtomatik yig'iladi: node tools/umumiy-bilim-build.js. ES5 (eski telefonlar uchun ham). */\n(function () {\n\"use strict\";\n" +
  "var C = " + s.slice(i + 6, j + 1) + ";\n" + parts.join("\n") + "\n})();\n";
fs.writeFileSync(path.join(__dirname, "..", "ka-fan-umumiy.js"), out);
console.log((out.length / 1024).toFixed(1) + " KB");
