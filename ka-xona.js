/*! Kuvonch Academy — ustoz va maktab sahifalari uchun umumiy qism (ka-xona.js)
 *  Fan va bo'limlar ro'yxati, havola, kirish kodi va QR oynasi. Admin panel (ustoz.html) va xona.html ishlatadi. */
(function () {
  "use strict";
  var FAN = [{ k: "matematika", nom: "Matematika", i: "📐", u: "matematika.html" }].concat((window.KA_FANLAR ? window.KA_FANLAR.L : []).map(function (s) { return { k: s.k, nom: s.nom, i: s.i, u: "fan.html?f=" + s.k }; }));
  [["ingliz", "Ingliz tili", "🇬🇧", "english/"], ["rus", "Rus tili", "🇷🇺", "rustili/"]].forEach(function (x) { if (!FAN.some(function (f) { return f.k === x[0]; })) FAN.push({ k: x[0], nom: x[1], i: x[2], u: "fan.html?f=" + x[0] }); });
  var BOLIM = [
    { k: "viktorina", nom: "Viktorina", i: "⚡", u: "viktorina.html" }, { k: "oyinlar", nom: "O'yinlar", i: "🎮", u: "oyinlar.html" },
    { k: "sinf", nom: "Sinf o'yinlari", i: "🎯", u: "sinf-oyinlari.html" }, { k: "kuvi", nom: "Kuvi AI ustoz", i: "🤖", u: "ai-ustoz.html" },
    { k: "sertifikat", nom: "Milliy sertifikat va SAT", i: "🎓", u: "sertifikat.html" }, { k: "vazifa", nom: "Uyga vazifa", i: "📚", u: "uyga-vazifa.html" },
    { k: "kartalar", nom: "Kuvonch kartalar", i: "🃏", u: "kartalar.html" }, { k: "chempionat", nom: "Chempionat", i: "🏆", u: "chempionat.html" }];
  function link(x) { return "https://kuvonch.uz/xona.html?x=" + x.id + (x.kod ? "#k=" + x.kod : ""); }
  function kod() { var A = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789", r = new Uint8Array(8), s = ""; crypto.getRandomValues(r); for (var i = 0; i < 8; i++) s += A[r[i] % 32]; return s; }
  var KR = { а: "a", б: "b", в: "v", г: "g", д: "d", е: "e", ё: "yo", ж: "j", з: "z", и: "i", й: "y", к: "k", л: "l", м: "m", н: "n", о: "o", п: "p", р: "r", с: "s", т: "t", у: "u", ф: "f", х: "x", ц: "ts", ч: "ch", ш: "sh", щ: "sh", ъ: "", ь: "", ы: "i", э: "e", ю: "yu", я: "ya", ў: "o", қ: "q", ғ: "g", ҳ: "h" };
  // ustoz yozgan matndan fanlarni topish: «Matematika va fizika o'qituvchisi» → ["matematika","fizika"]
  function fanTop(t) {
    t = " " + String(t || "").toLowerCase().replace(/[ʻʼ‘’`]/g, "'").replace(/[а-яёўқғҳ]/g, function (c) { return KR[c]; }) + " ";
    var Q = { matematika: /matem|algebra|geometriya/, ingliz: /ingliz|english/, rus: /rus tili|russk/, ona: /ona tili/, tarix: /tarix/, sport: /jismoniy|sport/, informatika: /informat|\bit\b|kompyuter/, sanat: /tasviriy/, chizma: /chizma/ };
    return FAN.filter(function (f) { return Q[f.k] ? Q[f.k].test(t) : t.indexOf(f.nom.toLowerCase()) > -1; }).map(function (f) { return f.k; });
  }
  function slug(s) { return String(s).toLowerCase().replace(/[а-яёўқғҳ]/g, function (c) { return KR[c]; }).replace(/[ʻʼ‘’`']/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 40).replace(/-+$/, ""); }
  function load() { return window.qrcode ? Promise.resolve() : new Promise(function (ok, bad) { var s = document.createElement("script"); s.src = "vendor/qrcode-1.4.4.min.js"; s.onload = ok; s.onerror = bad; document.head.appendChild(s); }); }
  function png(x) { // chop etish uchun: oq fon, qora QR, tagida nomi
    var q = window.qrcode(0, "M"); q.addData(link(x)); q.make();
    var n = q.getModuleCount(), c = Math.floor(800 / n), S = 1000, o = Math.floor((S - n * c) / 2), cv = document.createElement("canvas"), g = cv.getContext("2d");
    cv.width = S; cv.height = 1140; g.fillStyle = "#fff"; g.fillRect(0, 0, S, 1140); g.fillStyle = "#000";
    for (var r = 0; r < n; r++) for (var k = 0; k < n; k++) if (q.isDark(r, k)) g.fillRect(o + k * c, o + r * c, c, c);
    g.textAlign = "center"; var fs = 48; do { g.font = "bold " + fs + "px sans-serif"; fs -= 2; } while (g.measureText(x.nom).width > 920 && fs > 16);
    g.fillText(x.nom, S / 2, 1000); g.font = "34px sans-serif"; g.fillText("kuvonch.uz  ·  kod: " + x.kod, S / 2, 1070);
    return cv.toDataURL("image/png");
  }
  function qr(x) {
    load().then(function () {
      var d = document.createElement("dialog"), src = png(x); d.style.cssText = "border:0;border-radius:16px;padding:18px;max-width:360px;width:92vw;background:#fff;color:#111;text-align:center;font:15px/1.5 system-ui,sans-serif";
      var im = document.createElement("img"); im.src = src; im.alt = "QR kod: " + x.nom; im.style.width = "100%"; d.appendChild(im);
      var p = document.createElement("p"); p.textContent = link(x); p.style.cssText = "word-break:break-all;font-size:13px;margin:6px 0 12px"; d.appendChild(p);
      function b(t, f) { var e = document.createElement("button"); e.type = "button"; e.textContent = t; e.style.cssText = "margin:4px;padding:10px 14px;border-radius:10px;border:1px solid #bbb;background:#f4f4f6;color:#111;font:600 14px system-ui;cursor:pointer"; e.onclick = function () { f(e); }; d.appendChild(e); }
      b("📋 Havolani nusxalash", function (e) { navigator.clipboard.writeText(link(x)).then(function () { e.textContent = "Nusxalandi ✓"; }, function () {}); });
      b("⬇️ QR rasm", function () { var a = document.createElement("a"); a.href = src; a.download = "qr-" + x.id + ".png"; a.click(); });
      b("Yopish", function () { d.close(); }); d.onclose = function () { d.remove(); };
      document.body.appendChild(d); d.showModal();
    }, function () { window.prompt("Havola:", link(x)); });
  }
  window.KA_XONA = { FAN: FAN, BOLIM: BOLIM, link: link, kod: kod, slug: slug, fanTop: fanTop, qr: qr };
})();
