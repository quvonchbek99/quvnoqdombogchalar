/*! Kuvi AI — «Oyna»: javobdagi sahifa, chizma, kod va uzun hujjat yonda alohida oynada ochiladi (ko'rish · kod · nusxa · yuklab olish). 2026-12-30
 *  HTML/SVG himoyalangan muhitda (sandbox, alohida manba) ishlaydi: saytga, akkauntga va xotiraga kira olmaydi.
 *  KuviOyna.tek(joy, md) — javob ostiga kartalar qo'yadi; KuviOyna.tizim — modelga ko'rsatma.
 */
(function () {
  "use strict";
  var K = window.KuviAI, D = document, el = null, joriy = null, qaytish = null;
  var TIL = { html: ["Sahifa", "html"], svg: ["Chizma", "svg"], javascript: ["JavaScript", "js"], js: ["JavaScript", "js"], python: ["Python", "py"], py: ["Python", "py"], css: ["CSS", "css"], json: ["JSON", "json"], cpp: ["C++", "cpp"], c: ["C", "c"], java: ["Java", "java"], csharp: ["C#", "cs"], sql: ["SQL", "sql"], tex: ["LaTeX", "tex"], latex: ["LaTeX", "tex"], csv: ["Jadval", "csv"] };
  var CSP = "<meta http-equiv=\"Content-Security-Policy\" content=\"default-src 'none'; script-src 'unsafe-inline' https://cdnjs.cloudflare.com https://cdn.jsdelivr.net; style-src 'unsafe-inline' https://cdnjs.cloudflare.com https://cdn.jsdelivr.net; img-src data: blob:; font-src data: https://cdnjs.cloudflare.com https://cdn.jsdelivr.net; media-src data: blob:\">";
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function top(md) {
    var out = [], m, re = /^[ \t]*```[ \t]*([\w+-]*)[ \t]*\n([\s\S]*?)^[ \t]*```[ \t]*$/gm, s = String(md || "").replace(/\r/g, "") + "\n";
    while ((m = re.exec(s))) {
      var kod = m[2].replace(/\n$/, ""), t = m[1].toLowerCase(); if (kod.length < 40) continue;
      if (/^\s*<svg[\s>]/i.test(kod)) t = "svg"; else if (/^\s*(<!doctype html|<html[\s>])/i.test(kod)) t = "html";
      var nom = t === "html" ? (/<title>([^<]{1,60})<\/title>/i.exec(kod) || [])[1] : ""; out.push({ tur: t, kod: kod, nom: nom || (TIL[t] || ["Kod"])[0] });
    }
    if (!out.length && s.length > 1800) { var h = /^#{1,3}\s+(.{3,70})$/m.exec(s); if (h) out.push({ tur: "md", kod: s.trim(), nom: h[1].replace(/[*_$`]/g, "") }); }
    return out;
  }
  function jonli(x) { return x.tur === "html" || x.tur === "svg" || x.tur === "md"; }
  function yarat() {
    if (el) return;
    el = D.createElement("section"); el.className = "ko"; el.id = "oyna"; el.setAttribute("role", "dialog"); el.setAttribute("aria-label", "Kuvi oynasi");
    el.innerHTML = '<div class="ko-h"><b class="ko-n"></b><div class="ko-t" role="group" aria-label="Ko‘rinish"><button type="button" data-k="kor">Ko‘rish</button><button type="button" data-k="kod">Kod</button></div><button type="button" class="kx-ik" data-k="nusxa" aria-label="Nusxalash" title="Nusxalash">📋</button><button type="button" class="kx-ik" data-k="yukla" aria-label="Yuklab olish" title="Yuklab olish">⬇</button><button type="button" class="kx-ik" data-k="yop" aria-label="Oynani yopish">✕</button></div><div class="ko-b"></div>';
    D.getElementById("kx").appendChild(el);
    el.addEventListener("click", function (e) {
      var b = e.target.closest("[data-k]"); if (!b) return; var k = b.getAttribute("data-k");
      if (k === "yop") return yop(); if (k === "kor" || k === "kod") return chiz(k);
      if (k === "nusxa") K.nusxa(joriy.kod).then(function () { K.toast("Nusxalandi"); });
      if (k === "yukla") { var q = joriy.tur === "md" ? "md" : (TIL[joriy.tur] || ["", "txt"])[1]; K.yukla("kuvi-" + (joriy.nom.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-|-$/g, "").slice(0, 40) || "fayl") + "." + q, joriy.kod, "text/plain;charset=utf-8"); }
    });
    D.addEventListener("keydown", function (e) { if (e.key === "Escape" && joriy) yop(); });
  }
  function chiz(k) {
    var b = el.querySelector(".ko-b"); b.innerHTML = "";
    Array.prototype.forEach.call(el.querySelectorAll(".ko-t button"), function (x) { x.setAttribute("aria-pressed", x.getAttribute("data-k") === k ? "true" : "false"); });
    if (k === "kod") { b.innerHTML = '<pre tabindex="0"><code>' + esc(joriy.kod) + "</code></pre>"; return; }
    if (joriy.tur === "md") { var d = D.createElement("div"); d.className = "ko-md"; b.appendChild(d); K.chiz(d, joriy.kod); return; }
    var f = D.createElement("iframe"); f.setAttribute("sandbox", "allow-scripts"); f.setAttribute("referrerpolicy", "no-referrer"); f.title = joriy.nom;
    f.srcdoc = "<!DOCTYPE html>" + CSP + (joriy.tur === "svg" ? '<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#fff}svg{max-width:100%;max-height:100vh}</style>' : '<meta name="viewport" content="width=device-width,initial-scale=1">') + joriy.kod.replace(/^\s*<!doctype html[^>]*>/i, "");
    b.appendChild(f);
  }
  function och(x, tugma) {
    yarat(); joriy = x; qaytish = tugma || null; el.querySelector(".ko-n").textContent = x.nom; el.querySelector(".ko-t").hidden = !jonli(x);
    D.getElementById("kx").classList.add("oynali"); chiz(jonli(x) ? "kor" : "kod"); if (tugma) el.querySelector('[data-k="yop"]').focus();
  }
  function yop() { joriy = null; D.getElementById("kx").classList.remove("oynali"); if (el) el.querySelector(".ko-b").innerHTML = ""; if (qaytish) qaytish.focus(); }
  function tek(joy, md, darrov) {
    var T = top(md); if (!T.length) return;
    var w = D.createElement("div"); w.className = "ko-kartalar";
    T.slice(0, 6).forEach(function (x) {
      var b = D.createElement("button"); b.type = "button"; b.className = "ko-karta"; b.innerHTML = "<span>" + (x.tur === "html" ? "🖥" : x.tur === "svg" ? "🎨" : x.tur === "md" ? "📄" : "⌨️") + "</span><b>" + esc(x.nom) + "</b><small>Oynada ochish</small>";
      b.addEventListener("click", function () { och(x, b); }); w.appendChild(b);
    });
    joy.appendChild(w);
    if (darrov && window.matchMedia("(min-width:1100px)").matches) { var j = T.filter(function (x) { return x.tur === "html" || x.tur === "svg"; })[0]; if (j) och(j); }
  }
  window.KuviOyna = { tek: tek, och: och, yop: yop, top: top,
    tizim: "## Oyna\nFoydalanuvchi sahifa, o'yin, test, interaktiv yoki jonli grafik, chizma yoxud dastur so'rasa — uni bitta to'liq ```html blokda (CSS va JS ichida, tashqi rasmsiz, telefonga mos) yoki ```svg blokda ber: u yonda jonli oynada ochiladi. Boshqa savolda bu haqda gapirma." };
})();
