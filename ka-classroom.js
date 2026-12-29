/*! Kuvonch Academy — «Classroom'ga yuborish» tugmasi (ka-classroom.js)
 *  O'qituvchi dars yoki o'yinni Google Classroom'ga topshiriq/material qilib yuboradi.
 *  Faqat Google'ning ochiq ulashish havolasi ishlatiladi: https://classroom.google.com/share?url=…
 *  Tashqi skript, kalit yoki ruxsat yo'q; o'quvchi ma'lumoti Classroom'ga yuborilmaydi.
 *  Tugma sahifa oxiriga, oddiy oqimga qo'shiladi (o'yin tugmalarini to'smaydi).
 *  To'liq ro'yxat: classroom.html. ES5 — eski telefonlarda ham ishlaydi. */
(function () {
  "use strict";
  if (window.kaClassroom) return;
  var SAYT = "https://kuvonch.uz";
  // Havolada faqat mavzuni tanlaydigan parametrlar qoladi — xona kodi, ism kabi narsalar chiqib ketmasin
  var PARAM = ["f", "fan", "mavzu", "sinf", "oyin", "o", "m", "k", "toifa", "mode"];
  // Tugma chiqmaydigan sahifalar: to'lov, huquqiy, kirish, o'qituvchi/xizmat sahifalari
  var YOQ = /^\/(index(_1)?|404|classroom|donat|premium|shartlar|[\w-]*maxfiylik|ariza|aloqa|haqida|havolalar|homiylar|ustoz|ustoz-rejimi|uyga-vazifa|xona|skaner|tekshir|nishonlar|reels|vs|yangi-yil|ai-[\w-]+|claude-academy|baza|google\w+)$/;
  var PAPKA = /^\/((english|rus-tili|avtotest|avtotestonline)\/)?[\w-]*$/;

  function yol(p) { return p.replace(/\.html$/, ""); }
  function havola(path, search) {
    var out = [];
    String(search || "").replace(/^\?/, "").split("&").forEach(function (x) {
      if (x && PARAM.indexOf(x.split("=")[0]) > -1) out.push(x);
    });
    return SAYT + path + (out.length ? "?" + out.join("&") : "");
  }
  function ulash(url, nom) {
    return "https://classroom.google.com/share?url=" + encodeURIComponent(url) + (nom ? "&title=" + encodeURIComponent(nom) : "");
  }
  function sarlavha() { return (document.title || "").replace(/\s*[—|·-]\s*Kuvonch Academy.*$/i, "").trim().slice(0, 120); }
  function mumkin(path) { var p = yol(path); return p !== "/" && PAPKA.test(p) && !YOQ.test(p); }

  window.kaClassroom = { havola: havola, ulash: ulash, mumkin: mumkin };

  function qosh() {
    try {
      if (document.getElementById("kaClassroom") || !mumkin(location.pathname)) return;
      if (window.top !== window.self || /[?&](embed|mini)=/.test(location.search)) return;
      // To'liq ekranli o'yinlarda (aylantirilmaydigan sahifa) joylashuvni buzmaymiz — ular classroom.html da bor
      var b = getComputedStyle(document.body), h = getComputedStyle(document.documentElement);
      if (/hidden|clip/.test(b.overflowY + h.overflowY) || b.position === "fixed") return;
      if (/grid/.test(b.display) || (/flex/.test(b.display) && !/^column/.test(b.flexDirection))) return;
      var st = document.createElement("style");
      st.textContent = "#kaClassroom{clear:both;box-sizing:border-box;width:100%;text-align:center;padding:26px 16px 18px;font:14px/1.5 system-ui,-apple-system,'Segoe UI',Roboto,Arial,sans-serif}" +
        "#kaClassroom a{display:inline-flex;align-items:center;min-height:44px;padding:0 18px;border-radius:12px;background:#137333;color:#fff;font-weight:700;text-decoration:none}" +
        "#kaClassroom a:focus-visible{outline:3px solid #ffd479;outline-offset:2px}" +
        "#kaClassroom a+a{background:none;color:inherit;text-decoration:underline;font-weight:600;padding:0 12px}" +
        "@media print{#kaClassroom{display:none!important}}";
      document.head.appendChild(st);
      var d = document.createElement("div"); d.id = "kaClassroom";
      var a = document.createElement("a"); a.target = "_blank"; a.rel = "noopener"; a.textContent = "Classroom'ga yuborish";
      function yangila() { a.href = ulash(havola(location.pathname, location.search), sarlavha()); }
      yangila(); a.addEventListener("click", yangila); // mavzu almashgan bo'lsa — joriy manzil
      var r = document.createElement("a"); r.href = "/classroom.html"; r.textContent = "Barcha fan va o'yinlar";
      d.appendChild(a); d.appendChild(r);
      var f = document.querySelector("body > footer");
      document.body.insertBefore(d, f || null);
    } catch (e) {}
  }
  if (document.readyState === "complete") qosh(); else window.addEventListener("load", qosh);
})();
