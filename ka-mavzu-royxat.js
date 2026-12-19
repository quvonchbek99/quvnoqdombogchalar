/*!
 * Kuvonch Academy — matematika mavzulari 1–102: aniq nomlar, o'quvchi natijalari va formulalar ko'rinishi.
 * matematika.html (ka-mat-ixcham.js chizgan ro'yxat) va mashqlar.html da ishlaydi.
 * - Mavzu ID'lari (t1…t102) o'zgarmaydi: natijalar ("kt.last.<id>", ka-test.js yozadi) va havolalar shunga bog'langan. Faqat ko'rinadigan NOM aniqlashtiriladi.
 * - Boshqa tillarda asl nom qoladi (ka-til.js lug'ati shu matnlarga bog'langan).
 * API: kaMavzu102 = {T, nom(id), natija(id), formula()}. ES5.
 */
(function () {
  "use strict";
  if (window.kaMavzu102) return;
  function til() { try { var q = /[?&]til=(uz|ru|en|kk|ky)\b/.exec(location.search); return (q && q[1]) || localStorage.getItem("ka.til") || "uz"; } catch (e) { return "uz"; } }
  var UZ = til() === "uz";
  // [asl nom (tarjima kaliti), aniq nom (bo'lsa)] — 1 dan 102 gacha
  var T = [["Kvadrat funksiya va uning grafigi"], ["Kvadrat tengsizlik va uning yechimi"], ["Trigonometrik ayniyatlar"], ["Arifmetik va geometrik progressiya", "Progressiyalar: umumiy tushuncha"], ["Funksiya tushunchasi"],
    ["Funksiya xossalari"], ["Funksiya grafiklarini sodda almashtirish", "Funksiya grafigini almashtirish (siljitish, cho'zish)"], ["Chiziqli va kvadratik modellashtirish"], ["Loyiha ishi. Munosabatlar va funksiyalar", "Munosabatlar va funksiyalar (loyiha ishi)"],
    ["Sodda ratsional tenglamalar", "Sodda ratsional va chiziqli tenglamalar"], ["Sodda ratsional tenglamalar sistemasi", "Ratsional tenglamalar sistemasi"], ["Sodda ratsional tengsizliklar", "Ratsional tengsizliklar (intervallar usuli)"], ["Sodda ratsional tengsizliklar sistemasi", "Ratsional tengsizliklar sistemasi"],
    ["Ratsional tenglamalarga doir misollar yechish", "Ratsional tenglamalar: murakkabroq misollar"], ["Sodda irratsional tenglamalar"], ["Irratsional tenglamalarga doir misollar yechish", "Irratsional tenglamalar: murakkabroq misollar"], ["Sodda irratsional tenglamalar sistemasi", "Irratsional tenglamalar sistemasi"],
    ["Ratsional va irratsional ifodalarga doir misollar", "Ratsional va irratsional ifodalarni soddalashtirish"], ["Ko'rsatkichli funksiya"], ["Logarifmik funksiya"], ["Ko'rsatkichli va logarifmik ifodalarni soddalashtirish"], ["Sodda ko'rsatkichli tenglamalar"], ["Sodda logarifmik tenglamalar"],
    ["Ko'rsatkichli va logarifmik tenglamalar sistemasi"], ["Sodda ko'rsatkichli tengsizliklar"], ["Sodda logarifmik tengsizliklar"], ["Ko'rsatkichli modellashtirish", "Ko'rsatkichli modellashtirish (o'sish va kamayish)"], ["Ko'rsatkichli va logarifmik ifodalarga doir misollar", "Ko'rsatkichli va logarifmik ifodalar: aralash misollar"],
    ["Trigonometrik funksiyalar", "Trigonometrik funksiyalar va grafiklari"], ["Teskari trigonometrik funksiyalar"], ["Trigonometrik funksiyalarga doir misollar", "Trigonometrik funksiyalar: aralash misollar"], ["STEM topshiriq", "Trigonometrik modellashtirish (STEM topshiriq)"], ["sin x = a, cos x = a trigonometrik tenglamalar", "sin x = a va cos x = a tenglamalar"],
    ["tg x = a, ctg x = a trigonometrik tenglamalar", "tg x = a va ctg x = a tenglamalar"], ["Trigonometrik tenglamalarni yechish", "Trigonometrik tenglamalarni yechish usullari"], ["Eng sodda trigonometrik tengsizliklar"], ["Tasodifiy hodisalar"], ["Ehtimollikni hisoblashda kombinatorika formulalaridan foydalanish", "Ehtimollik va kombinatorika formulalari"], ["Teng ehtimolli hodisalar"],
    ["Planimetriyaning mantiqiy tuzilishi", "Planimetriya: ta'rif, aksioma, teorema va isbot"], ["Geometrik masalalar va ularni yechish usullari", "Geometrik masalalarni yechish usullari"], ["Stereometriyaning asosiy tushunchalari", "Stereometriya aksiomalari va tushunchalari"], ["Fazoda to'g'ri chiziqlar va tekisliklar", "Fazoda parallellik va perpendikulyarlik alomatlari"], ["Fazoviy geometrik shakllar. Ko'pyoqlar", "Ko'pyoqlar"], ["Ko'pyoqlarni tasvirlash va modelini yasash"],
    ["Fazoda to'g'ri chiziqlarning o'zaro joylashuvi", "Fazoda ikki to'g'ri chiziqning joylashuvi"], ["Ayqash to'g'ri chiziqlar"], ["Fazoda to'g'ri chiziqlar va tekisliklarning o'zaro joylashuvi", "Fazoda to'g'ri chiziq va tekislikning joylashuvi"], ["Fazoda tekisliklarning o'zaro joylashuvi", "Fazoda ikki tekislikning joylashuvi"], ["Fazoda parallel proyeksiyalash", "Parallel proyeksiyalash"],
    ["Qisqa ko'paytirish formulalari"], ["Ko'phadni ko'paytuvchilarga ajratish"], ["Modulli tenglamalar va tengsizliklar"], ["Arifmetik progressiya"], ["Geometrik progressiya"], ["Nisbat, proporsiya va foizli masalalar"], ["O'rta qiymatlar (arifmetik, geometrik, garmonik)"], ["Determinantlar va Kramer usuli"], ["Funksiyaning limiti asoslari", "Funksiyaning limiti"], ["Hosila va uning tatbiqlari (asosiy formulalar)", "Hosila va uning tatbiqlari"],
    ["Bo'linish belgilari, EKUB va EKUK"], ["Kvadrat ildiz va ratsional ko'rsatkichli daraja", "Sonlar, kvadrat ildiz va ratsional ko'rsatkichli daraja"], ["Vyet teoremasi", "Kvadrat tenglama va Vyet teoremasi"], ["Irratsional tenglamalar", "Irratsional tenglama va tengsizliklar"], ["Funksiyaning aniqlanish sohasi", "Funksiyaning aniqlanish sohasi, murakkab va teskari funksiya"], ["Gorner sxemasi va Bezu teoremasi"], ["Logarifm xossalari va sodda logarifmik tenglamalar", "Logarifm xossalari"], ["Asosiy trigonometrik ayniyatlar va keltirish formulalari", "Keltirish formulalari va asosiy ayniyatlar"], ["Sodda trigonometrik tenglamalar (sin x = a, cos x = a)", "sin x = a, cos x = a: umumiy yechim formulalari"], ["Aniqmas integral asoslari", "Aniqmas va aniq integral asoslari"],
    ["Uchburchak va uning xossalari"], ["To'rtburchaklar va ularning xossalari"], ["Aylana va doira"], ["Muntazam ko'pburchaklar"], ["Prizma va parallelepiped"], ["Piramida"], ["Silindr"], ["Konus"], ["Shar va sfera"], ["Ichki va tashqi chizilgan shakllar"], ["Jismlar kombinatsiyasi (shar, silindr, konus, prizma)", "Jismlar kombinatsiyasi"], ["Dekart koordinatalari (tekislikda)"], ["Vektorlar (tekislikda)"], ["Fazoda koordinatalar va vektorlar"], ["Sinuslar va kosinuslar teoremalari"], ["Shakllar o'xshashligi"], ["Fazoda burchak va masofalar"], ["Jismlarning kesimlari"],
    ["Faktorial"], ["Kombinatorikaning asosiy qoidalari", "Kombinatorika: qo'shish va ko'paytirish qoidalari"], ["O'rin almashtirish, o'rinlashtirish va guruhlash"], ["Ehtimollik: klassik ta'rif", "Ehtimollikning klassik ta'rifi"], ["Ehtimollik qoidalari", "Ehtimolliklarni qo'shish va ko'paytirish"], ["To'plamlar nazariyasi asoslari", "To'plamlar va mulohazalar asoslari"], ["Eyler–Venn doiralari va kiritish-chiqarish formulasi"], ["Nyuton binomi"],
    ["Fizika uchun matematika: formulalar bilan ishlash", "Formuladan noma'lumni topish (fizika misolida)"], ["O'lchov birliklari va shkala", "O'lchov birliklari va masshtab"], ["O'rtacha kvadratik chetlanish, tanlanma va xatolik chegarasi", "Standart chetlanish, tanlanma va xatolik chegarasi"], ["Diagrammalar: nuqtali, quti diagrammasi, gistogramma", "Diagrammalar: nuqtali, quti, doiraviy, ustunli, gistogramma"], ["Sochilma diagramma va eng yaxshi moslik chizig'i"], ["Kompleks sonlar"]];
  function nom(id) { var t = T[+String(id).slice(1) - 1]; return t ? (UZ && t[1]) || t[0] : ""; }
  function natija(id) { try { var r = JSON.parse(localStorage.getItem("kt.last." + id) || "null"); return r && r.pc >= 0 ? r : null; } catch (e) { return null; } }
  function rang(p) { return p >= 86 ? "a5" : p >= 71 ? "a4" : p >= 56 ? "a3" : "a2"; }
  function belgi(id) { var r = natija(id); return r ? '<i class="m1-p ' + rang(r.pc) + '" title="Oxirgi natija: ' + r.ok + " / " + r.n + '">' + r.pc + "%</i>" : ""; }
  function css() {
    if (document.getElementById("m1-css")) return; var s = document.createElement("style"); s.id = "m1-css";
    s.textContent = ".m1-sum{font-size:15px;color:#cfd3ff;margin:0 0 4px}.m1-sum b{color:#fff}.m1-p{font:800 12px/1 system-ui,sans-serif;padding:4px 7px;border-radius:999px;white-space:nowrap;color:#08131f;margin-left:auto}a.topic-chip.kml-chip{position:relative;overflow:visible!important;content-visibility:visible!important}a.topic-chip .m1-p{position:absolute;right:8px;top:-8px;z-index:2;box-shadow:0 2px 6px rgba(0,0,0,.35)}.m1-p.a5{background:#5ee6a0}.m1-p.a4{background:#9be15d}.m1-p.a3{background:#ffd479}.m1-p.a2{background:#ff9d9d}";
    document.head.appendChild(s);
  }
  /* ---------- mashqlar.html: aniq nomlar, natija belgilari, formulalar ---------- */
  function chiplar() {
    css();
    Array.prototype.forEach.call(document.querySelectorAll("a.topic-chip"), function (a) {
      var m = /(?:#|mavzu=)(t\d+)$/.exec(a.getAttribute("href") || ""); if (!m || !nom(m[1])) return;
      var s = a.querySelector(".tc-name"), o = a.querySelector(".m1-p"); if (o) o.parentNode.removeChild(o);
      if (UZ && s) s.textContent = m[1].slice(1) + ". " + nom(m[1]);
      a.insertAdjacentHTML("beforeend", belgi(m[1]));
    });
  }
  function sarlavha() {
    if (!UZ) return;
    T.forEach(function (t, i) {
      if (!t[1]) return; var h = document.querySelector("#t" + (i + 1) + ">h2"); if (!h) return;
      Array.prototype.forEach.call(h.childNodes, function (n) { if (n.nodeType === 3 && n.nodeValue.trim() === t[0]) n.nodeValue = " " + t[1]; });
    });
  }
  // «-» o'rniga haqiqiy minus va amal belgilari atrofida bo'sh joy: x²-9x+20=0 → x² − 9x + 20 = 0
  var OLD = "[\\d)\\]²³⁴ⁿ₀₁₂₃ₙxyzabcnkSP]", KEY = "(?=[\\d(√πx-z]|[a-zA-Z](?![a-zA-Z'ʻ]))";
  var R1 = new RegExp("(" + OLD + ")-" + KEY, "g"), R2 = new RegExp("(" + OLD + ")\\+" + KEY, "g"), R3 = /(^|[\s=(·,;:|])-(?=[\d√∞(πa-zSP])/g;
  function bezak(t) { return t.replace(R3, "$1−").replace(R1, "$1 − ").replace(R2, "$1 + ").replace(/ - (?=[\dA-Za-z(√])/g, " − ").replace(/([^\s=<>≤≥≠]) ?([=≤≥≠]) ?(?=[^\s=])/g, "$1 $2 "); }
  function matnlar(el, f) { var w = document.createTreeWalker(el, 4), a = [], n; while ((n = w.nextNode())) if (!(n.parentNode.closest && n.parentNode.closest(".katex,button,svg,input"))) a.push(n); a.forEach(f); }
  var yuk = 0; // formulalar fayli faqat mavzu ochilganda yuklanadi
  function yukla() { if (yuk) return; yuk = 1; var e = document.createElement("script"); e.src = "ka-mavzu-formula.js?v=20261217a"; e.onerror = function () { window.KA_MAVZU_FORMULA = {}; formula(); }; document.head.appendChild(e); }
  function formula() {
    if (!UZ) return; var D = window.KA_MAVZU_FORMULA || {};
    Array.prototype.forEach.call(document.querySelectorAll("section.topic:not(.collapsed) .formula:not([data-fm]),section.topic:not(.collapsed) .yechim:not([data-fm]),section.topic:not(.collapsed) .savol:not([data-fm])"), function (p) {
      if (p.classList.contains("formula") && !window.KA_MAVZU_FORMULA) { yukla(); return; }
      p.setAttribute("data-fm", "1"); var sec = p.closest("section.topic"), L = p.classList.contains("formula") && D[sec.id];
      if (L) {
        p.classList.add("fm-k"); matnlar(p, function (n) { n.nodeValue = n.nodeValue.replace(/[\u00a0 ]+/g, " "); });
        L.forEach(function (x) { matnlar(p, function (n) { var i = n.nodeValue.indexOf(x[0]); if (i < 0) return; var q = n.splitText(i); q.splitText(x[0].length); var s = document.createElement("span"); s.className = "fm"; s.setAttribute("role", "math"); s.setAttribute("aria-label", x[0]); s.innerHTML = x[1]; q.parentNode.replaceChild(s, q); }); });
      }
      matnlar(p, function (n) { var b = bezak(n.nodeValue); if (b !== n.nodeValue) n.nodeValue = b; });
    });
  }
  // uzun formula tor ekranda kesilib qolmasin: sig'guncha kichraytiriladi (62% gacha), undan uzuni yon tomonga suriladi
  function sigdir() {
    Array.prototype.forEach.call(document.querySelectorAll("section.topic:not(.collapsed) .mz-m"), function (m) {
      if (!m.clientWidth || m.__w === m.clientWidth) return; m.__w = m.clientWidth; m.style.fontSize = "";
      if (m.scrollWidth <= m.clientWidth + 1) { m.classList.remove("mz-sur"); return; }
      var b = parseFloat(getComputedStyle(m).fontSize), k = Math.max(.62, Math.floor(m.clientWidth / m.scrollWidth * 97) / 100); m.style.fontSize = (b * k).toFixed(2) + "px";
      m.classList.toggle("mz-sur", m.scrollWidth > m.clientWidth + 1);
    });
  }
  function mashqlar() {
    var tm = 0, main = document.querySelector("main"); if (!main || !main.querySelector("section.topic")) return;
    function ish() { tm = 0; formula(); sigdir(); } function keyin() { if (!tm) tm = setTimeout(ish, 60); }
    chiplar(); sarlavha(); keyin();
    if (window.MutationObserver) new MutationObserver(keyin).observe(main, { childList: true, subtree: true, attributes: true, attributeFilter: ["class"] });
    window.addEventListener("resize", keyin); window.addEventListener("load", keyin); if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { Array.prototype.forEach.call(document.querySelectorAll(".mz-m"), function (m) { m.__w = 0; }); keyin(); });
    document.addEventListener("ka:test-done", chiplar); window.addEventListener("pageshow", chiplar);
  }
  window.kaMavzu102 = { T: T, nom: nom, natija: natija, formula: formula, bezak: bezak };
  // DTS bo'limidagi havolalarda ham shu aniq nomlar
  function dtsNom() { if (UZ) Array.prototype.forEach.call(document.querySelectorAll(".kmi-links a"), function (a) { var m = /mavzu=(t\d+)$/.exec(a.getAttribute("href")); if (m && nom(m[1])) a.textContent = m[1].slice(1) + ". " + nom(m[1]); }); }
  // matematika.html: mavzular ro'yxati ustida umumiy natija
  function jami() {
    var m = document.getElementById("mavzular"), h = m && m.querySelector(".section-head"), n = 0, s = 0, kam = [], e;
    if (!h || !m.querySelector("a.topic-chip")) return;
    T.forEach(function (t, i) { var r = natija("t" + (i + 1)); if (r) { n++; s += r.pc; if (r.pc < 71) kam.push(i + 1); } });
    e = document.getElementById("m1-jami"); if (!e) { e = document.createElement("p"); e.id = "m1-jami"; e.className = "m1-sum"; h.appendChild(e); }
    e.innerHTML = n ? "Test ishlangan mavzular: <b>" + n + " / " + T.length + "</b>, o'rtacha natija <b>" + Math.round(s / n) + "%</b>." + (kam.length ? " Takrorlash kerak: " + kam.slice(0, 12).map(function (k) { return '<a style="color:#ffd479" href="mashqlar.html?mavzu=t' + k + '">' + k + "</a>"; }).join(", ") + "." : "") : "Testni ishlang: natijangiz mavzu yonida foizda chiqadi.";
  }
  function bosh() { mashqlar(); if (!document.querySelector("main section.topic")) { chiplar(); jami(); dtsNom(); window.addEventListener("pageshow", function () { chiplar(); jami(); }); } }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bosh); else bosh();
})();
