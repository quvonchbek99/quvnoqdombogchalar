#!/usr/bin/env node
/* Boyitilgan mavzu manbasini (tools/mavzu-boy/tN.html) KaTeX bilan tayyor HTML'ga aylantirib,
 * mashqlar.html dagi <section id="tN"> ning </h2> va test tugmasi orasiga joylaydi.
 * Ishlatish: NODE_PATH=<katex o'rnatilgan node_modules> node tools/mavzu-boy/qur.js t1 [t2 ...]
 * Formulalar sahifada oldindan chizilgan bo'ladi — brauzerda faqat katex.min.css kerak. */
const fs = require("fs"), path = require("path"), katex = require("katex");
const ROOT = path.join(__dirname, "..", "..");
const PAGE = path.join(ROOT, "mashqlar.html");

function render(src) {
  src = src.replace(/<!--[\s\S]*?-->/g, "");
  src = src.replace(/\$\$([\s\S]+?)\$\$/g, (_, t) => '<div class="mz-m">' + katex.renderToString(t.trim(), { displayMode: true, throwOnError: true, output: "html" }) + "</div>");
  src = src.replace(/\$([^$\n]+?)\$/g, (_, t) => katex.renderToString(t.trim(), { displayMode: false, throwOnError: true, output: "html" }));
  return src.trim();
}

let html = fs.readFileSync(PAGE, "utf8");
for (const id of process.argv.slice(2)) {
  const src = fs.readFileSync(path.join(__dirname, id + ".html"), "utf8");
  const out = render(src);
  const start = html.indexOf('<section class="topic" id="' + id + '">');
  if (start < 0) throw new Error(id + " topilmadi");
  const h2end = html.indexOf("</h2>", start) + 5;
  const end = html.indexOf("</section>", start);
  let cta = html.indexOf('<div class="test-cta">', h2end);
  // test tugmasi bo'lmagan mavzular (61–102, A1–A8) — mazmun «Mundarijaga qaytish» havolasidan oldin turadi
  if (cta < 0 || cta > end) cta = html.indexOf('<a class="back-top"', h2end);
  if (cta < 0 || cta > end) throw new Error(id + ": joylash nuqtasi topilmadi");
  // mavzu ichi <template class="mz-tb"> da saqlanadi (tools/mashq-qolip.py) — sahifa tez ochilishi uchun
  html = html.slice(0, h2end) + '\n<template class="mz-tb">\n  ' + out + "\n</template>\n  " + html.slice(cta);
  console.log(id + ": " + out.length + " belgi");
}
fs.writeFileSync(PAGE, html);
