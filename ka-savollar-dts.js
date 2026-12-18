/*! Kuvonch Academy — DTS / Milliy sertifikat bo'shliqlari uchun qo'shimcha savollar (2026-12-17).
 *  t70 «Aniqmas integral asoslari» ga: aniq integral, Nyuton–Leybnits formulasi, egri chiziqli trapetsiya yuzasi.
 *  t94 «To'plamlar nazariyasi asoslari» ga: mulohazalar — inkor, konyunksiya, dizyunksiya, implikatsiya, ekvivalensiya, kvantorlar.
 *  Asl generatorlar saqlanadi (kaSavol.fn), yangi savollar ular bilan aralashib chiqadi. ka-savollar*.js dan keyin ulanadi. ES5.
 */
(function () {
  "use strict";
  var S = window.kaSavol; if (!S || !S.fn) return;
  function R(a, b) { return a + Math.floor(Math.random() * (b + 1 - a)); }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function uniq(a, ans) { var o = [], s = {}; s[ans] = 1; a.forEach(function (x) { x = String(x); if (!s[x]) { s[x] = 1; o.push(x); } }); return o; }
  function num(q, ans, w, steps) { ans = String(ans); return { q: q, a: ans, hint: "son", w: uniq(w, ans), steps: steps }; }

  /* ---------- aniq integral ---------- */
  function aniq(L) {
    var k = pick(L === 1 ? [0, 1, 6] : L === 2 ? [1, 2, 3, 6, 7] : [2, 3, 4, 5, 7]);
    if (k === 0) { var c = R(2, 9), a = R(0, 3), b = a + R(1, 5);
      return num("∫ₐᵇ " + c + " dx ni hisoblang, bu yerda a = " + a + ", b = " + b + ".", c * (b - a), [c * b, c * (b + a), b - a, c * (b - a) + c],
        ["∫ₐᵇ k dx = k·(b − a)", "= " + c + "·(" + b + " − " + a + ") = " + c * (b - a)]); }
    if (k === 1) { var b1 = 2 * R(1, 5);
      return num("∫₀^" + b1 + " x dx ni hisoblang.", b1 * b1 / 2, [b1 * b1, b1, b1 * b1 / 4, b1 * b1 / 2 + 1],
        ["Boshlang'ich funksiya: F(x) = x²/2", "F(" + b1 + ") − F(0) = " + (b1 * b1) + "/2 − 0 = " + b1 * b1 / 2]); }
    if (k === 2) { var b2 = 3 * R(1, 3);
      return num("∫₀^" + b2 + " x² dx ni hisoblang.", b2 * b2 * b2 / 3, [b2 * b2 * b2, b2 * b2, b2 * b2 * b2 / 2, b2 * b2 * b2 / 3 + 3],
        ["Boshlang'ich funksiya: F(x) = x³/3", "F(" + b2 + ") − F(0) = " + (b2 * b2 * b2) + "/3 = " + b2 * b2 * b2 / 3]); }
    if (k === 3) { var a3 = R(1, 4), b3 = a3 + R(1, 4);
      return num("∫ₐᵇ 2x dx ni hisoblang, bu yerda a = " + a3 + ", b = " + b3 + ".", b3 * b3 - a3 * a3, [b3 * b3 + a3 * a3, 2 * (b3 - a3), b3 * b3, (b3 - a3) * (b3 - a3)],
        ["F(x) = x²", "F(b) − F(a) = " + b3 * b3 + " − " + a3 * a3 + " = " + (b3 * b3 - a3 * a3)]); }
    if (k === 4) { var f = pick([["∫₀^π sin x dx", "2", ["0", "1", "−2", "π"], "F(x) = −cos x;  −cos π + cos 0 = 1 + 1 = 2"],
        ["∫₀^(π/2) cos x dx", "1", ["0", "2", "−1", "π/2"], "F(x) = sin x;  sin(π/2) − sin 0 = 1"],
        ["∫₁^e (1/x) dx", "1", ["e", "0", "e − 1", "2"], "F(x) = ln x;  ln e − ln 1 = 1 − 0 = 1"],
        ["∫₀¹ eˣ dx", "e − 1", ["e", "1", "e + 1", "0"], "F(x) = eˣ;  e¹ − e⁰ = e − 1"]]);
      return { q: f[0] + " ni hisoblang.", a: f[1], hint: "ifoda", type: "text", w: f[2], steps: ["Nyuton–Leybnits: ∫ₐᵇ f(x) dx = F(b) − F(a)", f[3]] }; }
    if (k === 5) { var b5 = 3 * R(1, 2);
      return num("y = x² parabola, Ox o'qi va x = " + b5 + " to'g'ri chiziq bilan chegaralangan shakl yuzasini toping.", b5 * b5 * b5 / 3, [b5 * b5 * b5, b5 * b5, b5 * b5 * b5 / 2, b5 * b5 * b5 / 6],
        ["S = ∫₀^" + b5 + " x² dx", "= " + b5 + "³/3 = " + b5 * b5 * b5 / 3]); }
    if (k === 6) return pick([
      { q: "Nyuton–Leybnits formulasi qaysi?", a: "∫ₐᵇ f(x) dx = F(b) − F(a)", type: "text", w: ["∫ₐᵇ f(x) dx = F(a) − F(b)", "∫ₐᵇ f(x) dx = F(b) + F(a)", "∫ₐᵇ f(x) dx = f(b) − f(a)"], steps: ["F — f ning boshlang'ich funksiyasi; yuqori chegaradagi qiymatdan quyi chegaradagisi ayriladi."] },
      { q: "∫ₐᵃ f(x) dx (chegaralari bir xil) nimaga teng?", a: "0", type: "text", w: ["f(a)", "F(a)", "1"], steps: ["F(a) − F(a) = 0"] },
      { q: "∫ᵇₐ f(x) dx ni ∫ₐᵇ f(x) dx orqali ifodalang (chegaralar almashtirilgan).", a: "−∫ₐᵇ f(x) dx", type: "text", w: ["∫ₐᵇ f(x) dx", "2∫ₐᵇ f(x) dx", "0"], steps: ["F(a) − F(b) = −(F(b) − F(a))"] }]);
    var a7 = R(1, 3), b7 = a7 + R(1, 3), c7 = R(1, 4);
    return num("∫ₐᵇ (2x + " + c7 + ") dx ni hisoblang, bu yerda a = " + a7 + ", b = " + b7 + ".", (b7 * b7 - a7 * a7) + c7 * (b7 - a7), [b7 * b7 - a7 * a7, (b7 * b7 - a7 * a7) + c7 * b7, 2 * (b7 - a7) + c7, (b7 * b7 + a7 * a7) + c7 * (b7 - a7)],
      ["F(x) = x² + " + c7 + "x", "F(" + b7 + ") − F(" + a7 + ") = " + (b7 * b7 + c7 * b7) + " − " + (a7 * a7 + c7 * a7) + " = " + ((b7 * b7 - a7 * a7) + c7 * (b7 - a7))]);
  }

  /* ---------- mulohazalar (matematik mantiq) ---------- */
  var RY = ["rost", "yolg'on"];
  function ry(v) { return v ? "rost" : "yolg'on"; }
  function tf(q, v, steps) { return { q: q, a: ry(v), type: "text", w: [ry(!v)], steps: steps }; }
  var FAKT = [["7 — tub son", true], ["9 — tub son", false], ["12 — juft son", true], ["15 — juft son", false], ["3 > 5", false], ["2² = 4", true],
    ["√16 = 4", true], ["10 soni 3 ga bo'linadi", false], ["Kvadratning barcha tomonlari teng", true], ["Uchburchak burchaklari yig'indisi 200°", false]];
  var AMAL = [
    ["A ∧ B (A va B)", function (a, b) { return a && b; }, "Konyunksiya faqat ikkalasi rost bo'lganda rost."],
    ["A ∨ B (A yoki B)", function (a, b) { return a || b; }, "Dizyunksiya kamida bittasi rost bo'lsa rost."],
    ["A → B (agar A bo'lsa, u holda B)", function (a, b) { return !a || b; }, "Implikatsiya faqat A rost, B yolg'on bo'lganda yolg'on."],
    ["A ↔ B (A faqat va faqat B bo'lganda)", function (a, b) { return a === b; }, "Ekvivalensiya A va B qiymatlari bir xil bo'lsa rost."]];
  function mantiq(L) {
    var k = pick(L === 1 ? [0, 1, 5] : L === 2 ? [1, 2, 3, 5] : [2, 3, 4, 5, 6]);
    if (k === 0) { var f0 = pick(FAKT);
      return tf("«" + f0[0] + "» mulohazasining inkori (¬A) rostmi yoki yolg'on?", !f0[1], ["A: «" + f0[0] + "» — " + ry(f0[1]), "Inkor qiymatni teskarisiga o'zgartiradi: ¬A — " + ry(!f0[1])]); }
    if (k === 1) { var a1 = Math.random() < .5, b1 = Math.random() < .5, m1 = pick(AMAL);
      return tf("A — " + ry(a1) + ", B — " + ry(b1) + ". " + m1[0] + " mulohazasi qanday qiymatga ega?", m1[1](a1, b1), [m1[2], "Javob: " + ry(m1[1](a1, b1))]); }
    if (k === 2) { var p = FAKT.slice().sort(function () { return Math.random() - .5; }), A = p[0], B = p[1], m2 = pick(AMAL);
      return tf("A: «" + A[0] + "», B: «" + B[0] + "». " + m2[0] + " rostmi yoki yolg'on?", m2[1](A[1], B[1]), ["A — " + ry(A[1]) + ", B — " + ry(B[1]), m2[2], "Javob: " + ry(m2[1](A[1], B[1]))]); }
    if (k === 3) { var a3 = Math.random() < .5, b3 = Math.random() < .5;
      return tf("A — " + ry(a3) + ", B — " + ry(b3) + ". ¬(A ∧ B) qanday qiymatga ega?", !(a3 && b3), ["Avval A ∧ B = " + ry(a3 && b3), "Keyin inkor: " + ry(!(a3 && b3))]); }
    if (k === 4) { var n = pick([2, 3]); var cnt = Math.pow(2, n);
      return num(n + " ta mulohazadan (A, B" + (n === 3 ? ", C" : "") + ") tuzilgan murakkab mulohazaning rostlik jadvalida nechta qator bo'ladi?", cnt, [n * 2, n, cnt * 2, n * n + 1], ["Har bir mulohaza 2 qiymat oladi: 2^" + n + " = " + cnt]); }
    if (k === 5) return pick([
      { q: "Quyidagilardan qaysi biri mulohaza EMAS?", a: "Bugun havo qanday?", type: "text", w: ["5 > 3", "2 + 2 = 5", "Toshkent — O'zbekiston poytaxti"], steps: ["Mulohaza — rost yoki yolg'onligini aytish mumkin bo'lgan darak gap. Savol gap mulohaza emas."] },
      { q: "A → B implikatsiya qachon yolg'on bo'ladi?", a: "A rost, B yolg'on bo'lganda", type: "text", w: ["A yolg'on, B rost bo'lganda", "ikkalasi yolg'on bo'lganda", "ikkalasi rost bo'lganda"], steps: ["Rost asosdan yolg'on xulosa chiqmaydi — faqat shu holda implikatsiya yolg'on."] },
      { q: "¬(A ∧ B) qaysi ifodaga teng (De Morgan qonuni)?", a: "¬A ∨ ¬B", type: "text", w: ["¬A ∧ ¬B", "A ∨ B", "¬A ∧ B"], steps: ["¬(A ∧ B) = ¬A ∨ ¬B;  ¬(A ∨ B) = ¬A ∧ ¬B"] },
      { q: "«∀x» belgisi qanday o'qiladi?", a: "«barcha x uchun»", type: "text", w: ["«shunday x mavjudki»", "«x ga teng emas»", "«x ga tegishli»"], steps: ["∀ — umumiylik kvantori, ∃ — mavjudlik kvantori."] }]);
    return pick([
      tf("«Barcha tub sonlar toq» mulohazasi rostmi?", false, ["2 — tub va juft son, shuning uchun mulohaza yolg'on (bitta qarshi misol yetarli)."]),
      tf("«Shunday natural son mavjudki, x² = 49» mulohazasi rostmi?", true, ["x = 7 da 7² = 49 — demak rost."]),
      tf("«Har qanday x haqiqiy son uchun x² ≥ 0» mulohazasi rostmi?", true, ["Kvadrat hech qachon manfiy bo'lmaydi — rost."]),
      tf("«Shunday haqiqiy x mavjudki, x² = −1» mulohazasi rostmi?", false, ["Haqiqiy sonning kvadrati manfiy bo'lmaydi — yolg'on."])]);
  }

  // asl generator bilan aralashtirish: har safar ~40% yangi savol
  function aralash(id, yangi, ulush) {
    var asl = S.fn(id); if (!asl) return;
    S.register(id, function (L) { return Math.random() < ulush ? yangi(L) : asl(L); });
  }
  aralash("t70", aniq, 0.45);
  aralash("t94", mantiq, 0.4);
})();
