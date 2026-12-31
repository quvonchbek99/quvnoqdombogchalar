/*! 📴 Kuvi — internetsiz rejim (window.KuviOfflayn). AI emas: aniq qoidalar bilan ishlaydi, shuning uchun hisobda adashmaydi.
 *  javob(savol) → {t, m, model} yoki null. Tartib: 1) hisob va tenglama  2) 👍 olgan eski javob (KuviBaho.yod)  3) bilim bazasi (kuvi-ai/baza.js).
 *  tayyorla() — sahifa, skriptlar, KaTeX va bazani qurilmaga saqlaydi (kesh «kuvi-offlayn», sw.js uni o'chirmaydi).
 *  Hisob aniq kasrlarda (BigInt) yuradi. Matnli masalani yechishga urinmaydi: noto'g'ri tushungandan ko'ra ochiq aytgani yaxshi. */
(function () {
  "use strict";
  if (window.KuviOfflayn) return;
  var BOR = typeof BigInt === "function", K = window.KuviAI;
  function I(x) { return BigInt(x); }
  var N0 = BOR && I(0), N1 = BOR && I(1);
  /* ---------- Aniq kasr [surat, maxraj] ---------- */
  function abs(a) { return a < N0 ? -a : a; }
  function ekub(a, b) { a = abs(a); b = abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
  function kasr(a, b) { if (b === N0) throw new Error("nol"); if (b < N0) { a = -a; b = -b; } var g = ekub(a, b) || N1; return [a / g, b / g]; }
  function son(s) { var p = s.split("."), k = p[1] || ""; return kasr(I((p[0] || "0") + k), I("1" + k.replace(/\d/g, "0"))); }
  function qosh(a, b) { return kasr(a[0] * b[1] + b[0] * a[1], a[1] * b[1]); }
  function kop(a, b) { return kasr(a[0] * b[0], a[1] * b[1]); }
  function bol(a, b) { return kasr(a[0] * b[1], a[1] * b[0]); }
  function man(a) { return [-a[0], a[1]]; }
  function nolmi(a) { return a[0] === N0; }
  function butunIldiz(n) { if (n < N0) return null; if (n < I(2)) return n; var x = I(Math.floor(Math.sqrt(Number(n)))); while (x * x > n) x -= N1; while ((x + N1) * (x + N1) <= n) x += N1; return x * x === n ? x : null; }
  function ildiz(a) { var p = butunIldiz(a[0]), q = butunIldiz(a[1]); return p === null || q === null ? null : [p, q]; }
  /* ---------- Yozish (LaTeX, o'nli kasr vergul bilan) ---------- */
  function tex(a) {
    if (a[1] === N1) return String(a[0]);
    return (a[0] < N0 ? "-" : "") + "\\frac{" + abs(a[0]) + "}{" + a[1] + "}";
  }
  function onli(a) { // chekli o'nli kasr bo'lsa — aniq, bo'lmasa — taxminiy: [matn, aniqmi]
    var d = a[1], n = 0; while (d % I(2) === N0) { d /= I(2); n++; } while (d % I(5) === N0) { d /= I(5); n++; }
    var v = Number(a[0]) / Number(a[1]); if (!isFinite(v) || Math.abs(v) >= 1e15) return null;
    if (d === N1 && n <= 8) { var s = v.toFixed(8).replace(/0+$/, "").replace(/\.$/, ""); return [s.replace(".", "{,}"), true]; }
    return [son4(v), false];
  }
  function son4(v) { return v.toFixed(4).replace(/0+$/, "").replace(/\.$/, "").replace(".", "{,}"); }
  function toliq(a) { var t = tex(a); if (a[1] === N1) return t; var o = onli(a); return o ? t + (o[1] ? " = " : " \\approx ") + o[0] : t; }
  function qavs(a) { return a[0] < N0 || a[1] !== N1 ? "\\left(" + tex(a) + "\\right)" : tex(a); }
  /* ---------- Ko'phad: {daraja: kasr} ---------- */
  function P(a) { return nolmi(a) ? {} : { 0: a }; }
  function dar(p) { return Object.keys(p).reduce(function (m, k) { return Math.max(m, +k); }, 0); }
  function kf(p, i) { return p[i] || [N0, N1]; }
  function pq(a, b, ish) { var r = {}, k; for (k in a) r[k] = a[k]; for (k in b) { var s = qosh(kf(r, k), ish < 0 ? man(b[k]) : b[k]); if (nolmi(s)) delete r[k]; else r[k] = s; } return r; }
  function pk(a, b) { var r = {}; for (var i in a) for (var j in b) { var d = +i + +j; if (d > 12) throw new Error("katta"); var s = qosh(kf(r, d), kop(a[i], b[j])); if (nolmi(s)) delete r[d]; else r[d] = s; } return r; }
  function ptex(p, x) {
    var ds = Object.keys(p).map(Number).sort(function (a, b) { return b - a; }); if (!ds.length) return "0";
    return ds.map(function (d, i) {
      var c = p[d], m = c[0] < N0, a = [abs(c[0]), c[1]], bir = a[0] === N1 && a[1] === N1;
      return (m ? (i ? " - " : "-") : i ? " + " : "") + (d && bir ? "" : tex(a)) + (d ? x + (d > 1 ? "^{" + d + "}" : "") : "");
    }).join("");
  }
  /* ---------- Ifodani o'qish ---------- */
  function normal(t) {
    t = String(t).replace(/\$/g, " ").replace(/\\left|\\right/g, "").replace(/\\[,;! ]/g, " ").replace(/\{,\}/g, ",");
    for (var i = 0; i < 4; i++) t = t.replace(/\\[dt]?frac\s*\{([^{}]*)\}\s*\{([^{}]*)\}/g, "(($1)/($2))").replace(/\\sqrt\s*\{([^{}]*)\}/g, "√($1)");
    return t.replace(/\\(cdot|times)/g, "*").replace(/\\div/g, "/").replace(/[{]/g, "(").replace(/[}]/g, ")")
      .replace(/²/g, "^2").replace(/³/g, "^3").replace(/[−–—]/g, "-").replace(/[×·∙⋅]/g, "*").replace(/[÷:]/g, "/").replace(/\*\*/g, "^").replace(/sqrt\s*(?=\()/gi, "√")
      .replace(/(\d)\s*[xх]\s*(?=\d)/gi, "$1*").replace(/х/g, "x").replace(/(\d),(?=\d)/g, "$1.");
  }
  function oqi(s) { // → {p: ko'phad, x: harf, bol: x ga bo'lish bormi}
    var T = s.match(/\d+(?:\.\d+)?|\.\d+|[a-z]|[-+*\/^()√]/gi) || [], i = 0, harf = "", chuq = 0;
    if (T.join("") !== s.replace(/\s+/g, "")) throw new Error("belgi");
    if (/[\d.]\s+[\d.]/.test(s)) throw new Error("ikki son");
    function yig() { var a = kopay(); while (T[i] === "+" || T[i] === "-") { var b = T[i++] === "-" ? -1 : 1; a = pq(a, kopay(), b); } return a; }
    function kopay() {
      var a = ishora();
      for (;;) {
        var c = T[i];
        if (c === "*") { i++; a = pk(a, ishora()); }
        else if (c === "/") { i++; var b = ishora(); if (dar(b)) throw new Error("harfga bo'lish"); a = pk(a, P(bol([N1, N1], kf(b, 0)))); }
        else if (c && /^[a-z(√]$/i.test(c)) {
          if (T[i - 1] && /\d/.test(T[i - 1]) && T[i - 2] === "/") throw new Error("noaniq"); // 1/2x — ikki xil o'qiladi
          a = pk(a, daraja());
        } else return a;
      }
    }
    function ishora() { if (T[i] === "-") { i++; return pq({}, ishora(), -1); } if (T[i] === "+") { i++; return ishora(); } return daraja(); }
    function daraja() {
      var a = asos(); if (T[i] !== "^") return a; i++;
      var e = kf2(ishora()), n = Number(e[0]); if (e[1] !== N1 || Math.abs(n) > 200 || dar(a) && (n < 0 || n > 12)) throw new Error("daraja");
      if (n < 0) { a = P(bol([N1, N1], kf(a, 0))); n = -n; }
      if (!n && !Object.keys(a).length) throw new Error("0^0");
      var r = P([N1, N1]); while (n--) { r = pk(r, a); for (var k in r) if (String(r[k][0]).length > 60 || String(r[k][1]).length > 60) throw new Error("katta"); } return r;
    }
    function kf2(p) { if (dar(p)) throw new Error("daraja"); return kf(p, 0); }
    function asos() {
      var c = T[i++]; if (c === undefined || ++chuq > 400) throw new Error("tugadi");
      if (/[\d.]/.test(c)) return P(son(c));
      if (c === "(") { var a = yig(); if (T[i++] !== ")") throw new Error("qavs"); return a; }
      if (c === "√") { var q = kf2(asos()), r = ildiz(q); if (!r) throw new Error("ildiz"); return P(r); }
      if (/[a-z]/i.test(c)) { if (harf && harf !== c) throw new Error("ikki harf"); harf = c; return { 1: [N1, N1] }; }
      throw new Error("belgi");
    }
    var p = yig(); if (i < T.length) throw new Error("ortiqcha"); return { p: p, x: harf };
  }
  // savolda faqat buyruq so'zlari bo'lsa hisoblaymiz; boshqa so'z bo'lsa — bu matnli masala
  var BUYRUQ = /(tenglama(?:ni|ning)?|kvadrat|chiziqli|yech(?:ing|ib|gin|ish)?|hisobla(?:ng|b|gin|sh)?|top(?:ing|ib|gin)?|ber(?:ing|gin)?|ildiz(?:i|ini|lari|larini)|ifoda(?:ni|ning)?|qiymati(?:ni)?|misol(?:ni)?|javobi?(?:ni)?|natija(?:si|sini)?|necha(?:ga)?|qancha|nimaga|nima|teng|iltimos|soddalashtir(?:ing)?|bo'ladi|ni|va|=\s*\?)/gi;
  function ifoda(t) {
    // «3-misol:», «1)», «x ni toping:» — hisobga kirmaydi; «:» faqat son yoki qavsdan keyin bo'lish belgisi
    t = String(t).replace(/[‘’ʻʼ`´]/g, "'").replace(/^\s*\d+\s*[).]\s+/, "").replace(/\d+\s*-\s*(?=[a-z]{3,})/gi, " ").replace(/(^|\s)[a-z]\s*(?:ni|ning)(?=\s)/gi, " ").replace(/([a-z]{2,}|[^\d)\sa-z])\s*:/gi, "$1 ");
    return normal(t).replace(/=\s*\?/g, " ").replace(BUYRUQ, " ").replace(/(^|\s)'?(ni|ning|ga)(?=\s|$)/gi, " ").replace(/[?!;"«»]+|[.,]\s*$/g, " ").replace(/=\s*$/, " ").trim();
  }
  function bosh(t) { return "📴 _Internetsiz javob: hisob qurilmaning o‘zida bajarildi._\n\n" + t; }

  function hisob(q) {
    if (!BOR || q.length > 200) return null;
    var n = q.replace(/[‘’ʻʼ`´]/g, "'"), f = /^\s*(\d+(?:[.,]\d+)?)\s*(?:so'm|kg|m)?\s*(?:ning|sonining|dan)\s*(\d+(?:[.,]\d+)?)\s*(?:%|foiz)\s*(?:i|ini|si)?\s*(?:ni)?\s*(?:top(?:ing)?|hisobla(?:ng)?|qancha|necha|nechaga teng)?\s*[?.]*\s*$/i.exec(n);
    if (f) {
      var a = son(f[1].replace(",", ".")), b = son(f[2].replace(",", ".")), r = bol(kop(a, b), son("100")), d = function (x) { var o = onli(x); return o && o[1] ? o[0] : tex(x); };
      return bosh("**Qoida:** sonning foizini topish uchun sonni foizga ko‘paytirib, 100 ga bo‘lamiz.\n\n$$\\frac{" + d(a) + "\\cdot " + d(b) + "}{100} = " + d(r) + "$$\n\n**Javob:** $" + d(r) + "$");
    }
    if (/[\d)]\s*!|^\s*\+?[\d\s()-]{9,}$|\d{4}-\d\d?-\d/.test(n)) return null; // faktorial, telefon raqami, sana
    var s = ifoda(q); if (!/\d/.test(s) || !/[-+*\/^√=]/.test(s) || /[a-z]{2,}/i.test(s.replace(/\s+/g, " ")) || /[<>≤≥%]/.test(s)) return null;
    var y = s.split("="); if (y.length > 2) return null;
    try {
      if (y.length === 1) {
        var e = oqi(s), xom = korin(s);
        if (e.x) return bosh("**Soddalashtiramiz:**\n\n$$" + xom + " = " + ptex(e.p, e.x) + "$$\n\n**Javob:** $" + ptex(e.p, e.x) + "$");
        return bosh("$$" + xom + " = " + toliq(kf(e.p, 0)) + "$$\n\n**Javob:** $" + toliq(kf(e.p, 0)) + "$");
      }
      var L = oqi(y[0]), R = oqi(y[1]); if (L.x && R.x && L.x !== R.x) return null;
      return tenglama(L.p, R.p, L.x || R.x, korin(y[0]) + " = " + korin(y[1]));
    } catch (x) {
      if (x.message === "nol") return bosh("**Nolga bo‘lish mumkin emas**, shuning uchun bu ifodaning qiymati yo‘q.");
      return null;
    }
  }
  function korin(s) { // foydalanuvchi ifodasini LaTeX ko'rinishida
    s = s.trim().replace(/\s+/g, " ").replace(/\(\(([^()]*)\)\/\(([^()]*)\)\)/g, "\\frac{$1}{$2}").replace(/√\s*(\d+(?:\.\d+)?|[a-z])/gi, "\\sqrt{$1}").replace(/√\s*\(([^()]*)\)/g, "\\sqrt{$1}");
    return s.replace(/\^\s*(-?\d+)/g, "^{$1}").replace(/\*/g, " \\cdot ").replace(/\//g, " : ").replace(/(\d)\.(\d)/g, "$1{,}$2");
  }
  function qiymat(p, v) { var r = [N0, N1]; for (var d = dar(p); d >= 0; d--) r = qosh(kop(r, v), kf(p, d)); return r; }
  function tenglama(L, R, x, matn) {
    var p = pq(L, R, -1), n = dar(p), a, b, c;
    if (!x || !n) { var t = nolmi(kf(p, 0)); return bosh("$$" + matn + "$$\n\n" + (x ? (t ? "Ikkala tomon bir xil, shuning uchun **har qanday** $" + x + "$ yechim bo‘ladi." : "Soddalashtirsak, $" + tex(kf(p, 0)) + " = 0$ chiqadi, bu noto‘g‘ri. **Javob:** yechim yo‘q.") : t ? "Tenglik **to‘g‘ri**." : "Tenglik **noto‘g‘ri**: ikki tomon farqi $" + tex(kf(p, 0)) + "$.")); }
    var h = ["**Berilgan:** $" + matn + "$", "**Yechish.**"];
    function tek(v) { var l = qiymat(L, v), r = qiymat(R, v); if (l[0] !== r[0] || l[1] !== r[1]) throw new Error("tekshiruv"); return "$" + x + " = " + tex(v) + "$ da chap tomon $" + tex(l) + "$, o‘ng tomon $" + tex(r) + "$ ✓"; }
    if (n === 1) {
      a = kf(p, 1); b = man(kf(p, 0)); var v = bol(b, a);
      h.push("Noma’lumni chapga, sonlarni o‘ngga o‘tkazamiz:", "$$" + ptex({ 1: a }, x) + " = " + tex(b) + "$$");
      if (!(a[0] === N1 && a[1] === N1)) h.push("Ikkala tomonni $" + tex(a) + "$ ga bo‘lamiz:", "$$" + x + " = " + toliq(v) + "$$");
      h.push("**Tekshirish:** " + tek(v), "**Javob:** $" + x + " = " + toliq(v) + "$"); return bosh(h.join("\n\n"));
    }
    if (n > 2) return null;
    // butun koeffitsiyentlarga keltiramiz
    var m = kf(p, 2)[1] * kf(p, 1)[1] * kf(p, 0)[1], but = [2, 1, 0].map(function (i) { return kop(kf(p, i), [m, N1])[0]; }), g = ekub(ekub(but[0], but[1]), but[2]) || N1;
    if (but[0] < N0) g = -g; a = but[0] / g; b = but[1] / g; c = but[2] / g;
    var std = {}; [c, b, a].forEach(function (k, i) { if (k !== N0) std[i] = [k, N1]; });
    h.push("Standart ko‘rinishga keltiramiz:", "$$" + ptex(std, x) + " = 0,\\qquad a = " + a + ",\\ b = " + b + ",\\ c = " + c + "$$");
    var D = b * b - I(4) * a * c; h.push("$$D = b^2 - 4ac = " + qavs([b, N1]) + "^2 - 4\\cdot " + qavs([a, N1]) + "\\cdot " + qavs([c, N1]) + " = " + D + "$$");
    if (D < N0) { h.push("$D < 0$, shuning uchun haqiqiy ildiz yo‘q.", "**Javob:** haqiqiy yechim yo‘q ($x\\in\\varnothing$)".replace("x\\in", x + "\\in")); return bosh(h.join("\n\n")); }
    var ik = I(2) * a, r = butunIldiz(D);
    if (r !== null) {
      var x1 = kasr(-b - r, ik), x2 = kasr(-b + r, ik);
      if (r === N0) h.push("$$" + x + " = \\frac{-b}{2a} = " + toliq(x1) + "$$", "**Tekshirish:** " + tek(x1), "**Javob:** $" + x + " = " + toliq(x1) + "$");
      else h.push("$$" + x + "_{1,2} = \\frac{-b \\pm \\sqrt{D}}{2a} = \\frac{" + (-b) + " \\pm " + r + "}{" + ik + "}$$", "**Tekshirish:** " + tek(x1) + "; " + tek(x2), "**Javob:** $" + x + "_1 = " + toliq(x1) + ",\\quad " + x + "_2 = " + toliq(x2) + "$");
      return bosh(h.join("\n\n"));
    }
    if (D > I("1000000000000")) return null;
    var k = N1, q = D; for (var i = I(2); i * i <= q; i += N1) while (q % (i * i) === N0) { q /= i * i; k *= i; }
    var gg = ekub(ekub(b, k), ik), B = -b / gg, Kk = k / gg, M = ik / gg, ks = (Kk === N1 ? "" : Kk) + "\\sqrt{" + q + "}";
    var jv = M === N1 ? (B === N0 ? "\\pm " + ks : B + " \\pm " + ks) : "\\frac{" + (B === N0 ? "\\pm " + ks : B + " \\pm " + ks) + "}{" + M + "}", sq = Math.sqrt(Number(D));
    h.push("$$" + x + "_{1,2} = \\frac{-b \\pm \\sqrt{D}}{2a} = " + jv + "$$", "**Tekshirish (Viyet):** $" + x + "_1 + " + x + "_2 = -\\frac{b}{a} = " + tex(kasr(-b, a)) + ",\\ " + x + "_1 \\cdot " + x + "_2 = \\frac{c}{a} = " + tex(kasr(c, a)) + "$",
      "**Javob:** $" + x + "_{1,2} = " + jv + "$, ya’ni $" + x + "_1 \\approx " + son4((-Number(b) - sq) / Number(ik)) + "$, $" + x + "_2 \\approx " + son4((-Number(b) + sq) / Number(ik)) + "$");
    return bosh(h.join("\n\n"));
  }

  function javob(q) {
    q = String(q || "").trim(); var t = hisob(q); if (t) return { t: t, m: "happy", model: "offlayn" };
    var y = window.KuviBaho && KuviBaho.yod(q); if (y) return { t: "📴 _Internetsiz javob: siz avval 👍 bergan javob._\n\n" + y, m: "happy", model: "offlayn" };
    var top = K && K.baza ? K.baza.izla(q, 2) : []; if (!top.length) return null;
    return { t: "📴 _Internetsiz javob: darslik va ta’riflar bazasidan. Masalani to‘liq yechish uchun internet kerak._\n\n" + top.map(function (x) { return "### " + x.sarl.charAt(0).toUpperCase() + x.sarl.slice(1) + "\n\n" + x.matn; }).join("\n\n"), m: "neutral", model: "offlayn", manba: K.baza.manba(top) };
  }

  /* ---------- Qurilmaga saqlash ---------- */
  var KESH = "kuvi-offlayn", BELGI = "kuvi-ai.offlayn", KX = "https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/";
  function royxat() {
    var u = [location.origin + location.pathname];
    Array.prototype.forEach.call(document.querySelectorAll("script[src],link[rel=stylesheet]"), function (x) { var h = (x.src || x.href).replace(/#.*$/, ""), o = new URL(h).origin; if (o === location.origin || o === "https://cdn.jsdelivr.net") u.push(h); });
    u.push(K.base + "baza.js?v=" + K.v, KX + "katex.min.css", KX + "katex.min.js", KX + "contrib/mhchem.min.js");
    ["Main-Regular", "Main-Bold", "Main-Italic", "Math-Italic", "AMS-Regular", "Size1-Regular", "Size2-Regular", "Size3-Regular", "Size4-Regular"].forEach(function (f) { u.push(KX + "fonts/KaTeX_" + f + ".woff2"); });
    return u.filter(function (x, i) { return u.indexOf(x) === i; });
  }
  function tayyormi() { try { return !!localStorage.getItem(BELGI); } catch (e) { return false; } }
  function tayyorla() { // kuniga bir marta yoki fayllar o'zgarganda; hammasi saqlangandagina «tayyor»
    if (!window.caches || !navigator.serviceWorker || navigator.onLine === false) return Promise.resolve(false);
    var u = royxat(), iz = new Date().toISOString().slice(0, 10) + "|" + u.join("|"), eski = ""; try { eski = localStorage.getItem(BELGI) || ""; } catch (e) {}
    if (eski === iz) return Promise.resolve(true);
    return caches.open(KESH).then(function (c) {
      return Promise.all(u.map(function (x) { 
        // CDN skript va uslublari no-cors: service worker keshidagi nusxasi ham shunday (cors so'rovga uni berib bo'lmaydi)
        var nc = /^https:\/\/cdn\.jsdelivr\.net\/.*\.(js|css)$/.test(x);
        return fetch(x, { mode: nc ? "no-cors" : "cors", credentials: "omit" }).then(function (r) { if (!(r.ok || nc && r.type === "opaque") || r.redirected) throw new Error(x); return c.put(x, r); }); }))
        .then(function () { return c.keys(); }).then(function (ks) { return Promise.all(ks.filter(function (k) { return u.indexOf(k.url) < 0; }).map(function (k) { return c.delete(k); })); });
    }).then(function () { try { localStorage.setItem(BELGI, iz); } catch (e) {} return true; }, function (e) { try { console.warn("[Kuvi offlayn]", e); } catch (x) {} return false; });
  }
  window.KuviOfflayn = { javob: javob, hisob: hisob, tayyorla: tayyorla, tayyormi: tayyormi };
})();
