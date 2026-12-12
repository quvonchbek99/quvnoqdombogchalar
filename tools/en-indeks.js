#!/usr/bin/env node
/* english/assets/grammar-data.js (550 KB) dan bosh sahifa uchun yengil indeks yasaydi -> english/assets/grammar-index.js (~10 KB).
   english/index.html faqat modul nomlari, guruhi va test soni kerak; to'liq ma'lumot faqat grammatika.html da yuklanadi.
   Ishga tushirish (repo ildizidan): node tools/en-indeks.js  (bolimlar.yml workflow'i ham ishga tushiradi) */
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm");
const root = path.join(__dirname, "..");
const ctx = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(root, "english/assets/grammar-data.js"), "utf8"), ctx);
const M = (ctx.window.EN_GRAMMAR || []).map(m => ({ id: m.id, en: m.en, uz: m.uz, group: m.group, q: (m.quiz || []).length }));
const out = "/* AVTOMATIK: tools/en-indeks.js yasaydi — qo'lda o'zgartirmang. Manba: grammar-data.js */\nwindow.EN_GRAMMAR_INDEX = " + JSON.stringify(M) + ";\n";
fs.writeFileSync(path.join(root, "english/assets/grammar-index.js"), out);
console.log("grammar-index.js:", M.length, "modul,", out.length, "bayt");
