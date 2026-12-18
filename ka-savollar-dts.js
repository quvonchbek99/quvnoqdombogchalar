/*! Kuvonch Academy — DTS / Milliy sertifikat bo'shliqlari uchun qo'shimcha savollar (2026-12-17).
 *  t70 «Aniqmas integral asoslari» ga: aniq integral, Nyuton–Leybnits formulasi, egri chiziqli trapetsiya yuzasi.
 *  t94 «To'plamlar nazariyasi asoslari» ga: mulohazalar — inkor, konyunksiya, dizyunksiya, implikatsiya, ekvivalensiya, kvantorlar.
 *  t10 chiziqli tenglama/tengsizlik, t62 kasr va standart shakl, t63 diskriminant, t64 irratsional tengsizlik, t65 murakkab/teskari funksiya, t100 doiraviy/ustunli diagramma.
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

  /* ========== 2026-12-19: qolgan DTS bo'shliqlari (t10, t62, t63, t64, t65, t100) ========== */
  function m(n) { return n < 0 ? "−" + (-n) : String(n); }
  function sh(n) { return n < 0 ? " − " + (-n) : " + " + n; }
  function txt(q, a, w, steps) { return { q: q, a: a, hint: "ifoda", type: "text", w: uniq(w, a), steps: steps }; }
  function ekub(a, b) { while (b) { var t = b; b = a % b; a = t; } return a; }
  function kasr(a, b) { var g = ekub(Math.abs(a), b); a /= g; b /= g; return b === 1 ? String(a) : a + "/" + b; }
  var USTKI = { "-": "⁻", 0: "⁰", 1: "¹", 2: "²", 3: "³", 4: "⁴", 5: "⁵", 6: "⁶", 7: "⁷", 8: "⁸", 9: "⁹" };
  function ust(n) { return String(n).split("").map(function (c) { return USTKI[c]; }).join(""); }

  /* ---------- t64: irratsional tengsizliklar ---------- */
  function irrTeng(L) {
    var k = pick(L === 1 ? [0, 1] : L === 2 ? [1, 2, 3, 4, 5] : [3, 4, 5, 6, 7]);
    var a = R(2, 6), b = R(1, 9), c = R(1, 6), s = a * a;
    if (k === 0) return txt("√x > " + a + " tengsizlikni yeching.", "(" + s + "; +∞)", ["[0; " + s + ")", "(" + a + "; +∞)", "(−∞; " + s + ")"], ["Ikkala tomon manfiy emas — kvadratga oshiramiz: x > " + s]);
    if (k === 1) return txt("√x < " + a + " tengsizlikni yeching.", "[0; " + s + ")", ["(−∞; " + s + ")", "(" + s + "; +∞)", "[0; " + a + ")"], ["Aniqlanish sohasi: x ≥ 0", "Kvadratga oshiramiz: x < " + s, "Kesishma: [0; " + s + ")"]);
    if (k === 2) return txt("√(x − " + b + ") < " + a + " tengsizlikni yeching.", "[" + b + "; " + (b + s) + ")", ["(−∞; " + (b + s) + ")", "(" + (b + s) + "; +∞)", "[0; " + (b + s) + ")"], ["Aniqlanish sohasi: x ≥ " + b, "x − " + b + " < " + s + " → x < " + (b + s), "Kesishma: [" + b + "; " + (b + s) + ")"]);
    if (k === 3) return txt("√(x − " + b + ") ≥ " + a + " tengsizlikni yeching.", "[" + (b + s) + "; +∞)", ["[" + b + "; +∞)", "[" + b + "; " + (b + s) + "]", "(−∞; " + (b + s) + "]"], ["Kvadratga oshiramiz: x − " + b + " ≥ " + s, "x ≥ " + (b + s) + " (bu yerda x ≥ " + b + " o'zi bajariladi)"]);
    if (k === 4) return Math.random() < .5 ?
      txt("√(x − " + b + ") > −" + c + " tengsizlikni yeching.", "[" + b + "; +∞)", ["yechimi yo'q", "(−∞; +∞)", "(" + (b + c * c) + "; +∞)"], ["Ildiz har doim ≥ 0, ya'ni −" + c + " dan katta", "Faqat aniqlanish sohasi qoladi: x ≥ " + b]) :
      txt("√(x − " + b + ") < −" + c + " tengsizlikni yeching.", "yechimi yo'q", ["[" + b + "; +∞)", "(−∞; " + (b + c * c) + ")", "[" + b + "; " + (b + c * c) + ")"], ["Ildiz manfiy bo'lmaydi, shuning uchun −" + c + " dan kichik bo'la olmaydi"]);
    if (k === 5) return num("√(x − " + b + ") < " + a + " tengsizlikning nechta butun yechimi bor?", s, [s + 1, s - 1, a, b + s], ["Yechim: [" + b + "; " + (b + s) + ")", "Butun sonlar: " + b + " dan " + (b + s - 1) + " gacha — " + s + " ta"]);
    var n = R(2, 6), q = n * (n - 1);
    if (k === 6) return txt("√(x + " + q + ") < x tengsizlikni yeching.", "(" + n + "; +∞)", ["(−∞; " + m(1 - n) + ") ∪ (" + n + "; +∞)", "[−" + q + "; " + n + ")", "(0; " + n + ")"], ["Shartlar: x + " + q + " ≥ 0, x > 0, x + " + q + " < x²", "x² − x − " + q + " > 0 → x < " + m(1 - n) + " yoki x > " + n, "x > 0 bilan kesishma: (" + n + "; +∞)"]);
    return txt("√(x + " + q + ") > x tengsizlikni yeching.", "[−" + q + "; " + n + ")", ["(" + m(1 - n) + "; " + n + ")", "(" + n + "; +∞)", "[0; " + n + ")"], ["1-hol: x < 0 va x ≥ −" + q + " — har doim o'rinli", "2-hol: x ≥ 0 va x² − x − " + q + " < 0 → 0 ≤ x < " + n, "Birlashma: [−" + q + "; " + n + ")"]);
  }

  /* ---------- t63: kvadrat tenglama va diskriminant ---------- */
  function kv(a, b, c) { return (a === 1 ? "" : a) + "x²" + (b ? (b < 0 ? " − " : " + ") + (Math.abs(b) === 1 ? "" : Math.abs(b)) + "x" : "") + (c ? sh(c) : "") + " = 0"; }
  function diskr(L) {
    var k = pick(L === 1 ? [0, 1] : L === 2 ? [0, 1, 2] : [1, 2, 3]), a, b, c, D;
    if (k === 0) { a = R(1, 3); b = R(1, 7) * pick([1, -1]); c = R(1, 6) * pick([1, -1]); D = b * b - 4 * a * c;
      return num(kv(a, b, c) + " tenglamaning diskriminantini toping.", D, [b * b + 4 * a * c, b * b - a * c, 4 * a * c - b * b, D + 4], ["D = b² − 4ac", "= " + b * b + " − 4·" + a + "·(" + m(c) + ") = " + m(D)]); }
    if (k === 1) { var t = R(0, 2);
      if (t === 0) { var r = R(1, 6) * pick([1, -1]); a = 1; b = -2 * r; c = r * r; }
      else if (t === 1) { a = R(1, 3); b = R(1, 6) * pick([1, -1]); c = -R(1, 6); }
      else { a = R(1, 3); b = R(1, 3) * pick([1, -1]); c = R(3, 7); }
      D = b * b - 4 * a * c; var j = D > 0 ? "2 ta" : D === 0 ? "1 ta" : "haqiqiy ildizi yo'q";
      return txt(kv(a, b, c) + " tenglamaning nechta haqiqiy ildizi bor?", j, ["2 ta", "1 ta", "haqiqiy ildizi yo'q"], ["D = " + m(D), "D > 0 — 2 ta, D = 0 — 1 ta, D < 0 — haqiqiy ildiz yo'q"]); }
    if (k === 2) { a = R(2, 3); var p = R(1, 5), q = -R(1, 5); b = -a * (p + q); c = a * p * q; D = b * b - 4 * a * c;
      return num(kv(a, b, c) + " tenglamaning katta ildizini toping.", p, [q, -q === p ? p + 1 : -q, -p, p + 2], ["D = " + D + ", √D = " + Math.sqrt(D), "x = (−b ± √D) / 2a", "x₁ = " + p + ", x₂ = " + m(q)]); }
    var e = R(2, 6);
    return num("x² + " + 2 * e + "x + c = 0 tenglama c ning qanday qiymatida yagona ildizga ega?", e * e, [2 * e, e, 4 * e * e, -e * e], ["Yagona ildiz: D = 0", 4 * e * e + " − 4c = 0 → c = " + e * e]);
  }

  /* ---------- t10: chiziqli tenglama va tengsizlik ---------- */
  function chiziqli(L) {
    var k = pick(L === 1 ? [0, 1] : L === 2 ? [0, 1, 2, 3] : [0, 2, 3]);
    if (k === 0) { var x = R(1, 8) * pick([1, -1]), c = R(1, 4), a = c + R(1, 5), b = R(1, 9), d = a * x + b - c * x;
      return num(a + "x + " + b + " = " + (c === 1 ? "" : c) + "x" + (d ? sh(d) : "") + " tenglamani yeching.", x, [-x, x + 1, x - 1, x + 2], ["x li hadlarni chapga: " + (a - c === 1 ? "" : a - c) + "x = " + m(d - b), "x = " + m(x)]); }
    if (k === 1 || k === 2) { var t = R(1, 7) * pick([1, -1]), n = R(2, 6), e = R(1, 9), man = k === 2, kat = Math.random() < .5, o = (man ? -n : n) * t + e;
      var bel = kat !== man ? ">" : "<", tes = bel === ">" ? "<" : ">";
      return txt((man ? "−" : "") + n + "x + " + e + (kat ? " > " : " < ") + m(o) + " tengsizlikni yeching.", "x " + bel + " " + m(t), ["x " + tes + " " + m(t), "x " + bel + " " + m(-t), "x " + tes + " " + m(-t)],
        [(man ? "−" : "") + n + "x " + (kat ? ">" : "<") + " " + m(o - e), man ? "Manfiy songa bo'lganda tengsizlik belgisi almashadi: x " + bel + " " + m(t) : "x " + bel + " " + m(t)]); }
    var z = R(2, 9), y = R(2, 9);
    return Math.random() < .5 ?
      txt(z + "x + " + y + " = " + z + "x + " + (y + R(1, 5)) + " tenglamaning nechta yechimi bor?", "yechimi yo'q", ["1 ta", "cheksiz ko'p", "2 ta"], ["x li hadlar yo'qoladi va noto'g'ri tenglik qoladi"]) :
      txt(z + "(x + " + y + ") = " + z + "x + " + z * y + " tenglamaning nechta yechimi bor?", "cheksiz ko'p", ["yechimi yo'q", "1 ta", "2 ta"], ["Qavsni ochsak, ikki tomon bir xil — ayniyat"]);
  }

  /* ---------- t65: murakkab va teskari funksiya ---------- */
  function murTes(L) {
    var k = pick(L === 1 ? [0, 2, 4] : L === 2 ? [0, 1, 2, 3, 4] : [1, 3, 4, 5]), a = R(2, 5), b = R(1, 7), n = R(1, 4);
    if (k === 0) return num("f(x) = " + a + "x + " + b + ", g(x) = x². f(g(" + n + ")) ni toping.", a * n * n + b, [(a * n + b) * (a * n + b), a * n + b, n * n, a * n * n], ["g(" + n + ") = " + n * n, "f(" + n * n + ") = " + a + "·" + n * n + " + " + b + " = " + (a * n * n + b)]);
    if (k === 1) return num("f(x) = " + a + "x + " + b + ", g(x) = x². g(f(" + n + ")) ni toping.", (a * n + b) * (a * n + b), [a * n * n + b, a * n + b, a * a * n * n + b * b, (a * n + b) * 2], ["f(" + n + ") = " + (a * n + b), "g(" + (a * n + b) + ") = " + (a * n + b) + "² = " + (a * n + b) * (a * n + b)]);
    if (k === 2) return num("f(x) = " + a + "x + " + b + " bo'lsa, f⁻¹(" + (a * n + b) + ") ni toping.", n, [a * (a * n + b) + b, a * n + b, n + 1, n + 2], ["f⁻¹(c) — f(x) = c tenglamaning yechimi", a + "x + " + b + " = " + (a * n + b) + " → x = " + n]);
    if (k === 3) return txt("y = " + a + "x + " + b + " funksiyaga teskari funksiyani toping.", "y = (x − " + b + ")/" + a, ["y = (x + " + b + ")/" + a, "y = " + a + "x − " + b, "y = 1/(" + a + "x + " + b + ")"], ["x ni ifodalaymiz: x = (y − " + b + ")/" + a, "x va y o'rnini almashtiramiz"]);
    if (k === 5) { var c = R(2, 4), d = R(1, 5);
      return txt("f(x) = " + a + "x + " + b + ", g(x) = " + c + "x + " + d + ". f(g(x)) ni toping.", a * c + "x + " + (a * d + b), [a * c + "x + " + (c * b + d + (c * b + d === a * d + b ? 1 : 0)), (a + c) + "x + " + (b + d), a * c + "x + " + b * d, a * c + "x + " + (b + d), a * c + "x + " + (a * d + b + 2)].slice(0, 5), ["f(g(x)) = " + a + "(" + c + "x + " + d + ") + " + b, "= " + a * c + "x + " + (a * d + b)]); }
    return pick([
      txt("O'zaro teskari funksiyalarning grafiklari nimaga nisbatan simmetrik?", "y = x to'g'ri chiziqqa", ["Ox o'qiga", "Oy o'qiga", "koordinatalar boshiga"], ["(a; b) nuqta teskari funksiyada (b; a) ga o'tadi"]),
      txt("Qaysi funksiya (−∞; +∞) oraliqda teskari funksiyaga ega?", "y = x³", ["y = x²", "y = |x|", "y = cos x"], ["Teskari funksiya bo'lishi uchun har bir y faqat bitta x ga mos kelishi kerak — y = x³ qat'iy o'suvchi"]),
      txt("y = 2ˣ funksiyaga teskari funksiya qaysi?", "y = log₂ x", ["y = x²", "y = −2ˣ", "y = 1/2ˣ"], ["x = 2ʸ → y = log₂ x"])]);
  }

  /* ---------- t62: kasrlar, irratsional sonlar, standart shakl ---------- */
  function sonlar(L) {
    var k = pick(L === 1 ? [0, 1, 3] : L === 2 ? [0, 1, 2, 3, 4] : [1, 2, 4, 5]), a, b;
    if (k === 0) return txt("Qaysi son irratsional?", "√" + pick([2, 3, 5, 6, 7, 10, 11]), ["√" + pick([4, 9, 16, 25]), "0.(" + R(1, 8) + ")", pick(["2/7", "−3/5", "5/9"])], ["Irratsional son — cheksiz davriy bo'lmagan o'nli kasr, uni m/n ko'rinishida yozib bo'lmaydi", "To'liq kvadrat ildizi, davriy va oddiy kasrlar — ratsional"]);
    if (k === 1 || k === 2) { a = R(11, 98); if (a % 10 === 0) a++; var n = k === 1 ? R(3, 7) : -R(2, 5), M = Math.floor(a / 10) + "." + a % 10;
      var y = n > 0 ? a + Array(n).join("0") : "0." + Array(-n).join("0") + a;
      return txt(y + " sonini standart shaklda yozing.", M + "·10" + ust(n), [M + "·10" + ust(-n), M + "·10" + ust(n > 0 ? n - 1 : n + 1), M + "·10" + ust(n > 0 ? n + 1 : n - 1)], ["Standart shakl: a·10ⁿ, 1 ≤ a < 10", "Vergul " + Math.abs(n) + " xona suriladi → n = " + m(n)]); }
    if (k === 3) { b = pick([[1, 4, "0.25"], [3, 4, "0.75"], [2, 5, "0.4"], [3, 5, "0.6"], [1, 8, "0.125"], [3, 8, "0.375"], [7, 20, "0.35"], [9, 25, "0.36"]]);
      return txt(b[2] + " ni qisqarmas oddiy kasr ko'rinishida yozing.", b[0] + "/" + b[1], [b[0] + "/" + (b[1] + 1), (b[0] + 1) + "/" + b[1], b[1] + "/" + b[0]], ["O'nli kasrni 10, 100 yoki 1000 maxrajli kasr qilib, qisqartiramiz: " + b[0] + "/" + b[1]]); }
    if (k === 4) { a = R(1, 8);
      return txt("0.(" + a + ") davriy kasrni oddiy kasrga aylantiring.", kasr(a, 9), [kasr(a, 10), kasr(a, 99), kasr(a + 1, 9), kasr(a, 90)], ["x = 0.(" + a + "), 10x = " + a + ".(" + a + ")", "9x = " + a + " → x = " + kasr(a, 9)]); }
    var p = R(1, 4), q = p + R(1, 3), r = R(1, 4), s = r + R(1, 4);
    return txt(p + "/" + q + " + " + r + "/" + s + " ni hisoblang.", kasr(p * s + r * q, q * s), [kasr(p + r, q + s), kasr(p * r, q * s), kasr(p * s + r * q + 1, q * s)], ["Umumiy maxraj: " + q * s, p * s + "/" + q * s + " + " + r * q + "/" + q * s + " = " + kasr(p * s + r * q, q * s)]);
  }

  /* ---------- t100: doiraviy va ustunli diagramma ---------- */
  function diagr(L) {
    var k = pick(L === 1 ? [0, 3] : L === 2 ? [0, 1, 3, 4] : [1, 2, 4, 5]), p = 5 * R(1, 12), g = p * 18 / 5;
    if (k === 0) return num("Doiraviy diagrammada " + p + "% ga mos sektorning markaziy burchagi necha gradus?", g, [p, g * 2, 360 - g, g + 18], ["100% — 360°, 1% — 3,6°", p + " · 3,6 = " + g + "°"]);
    if (k === 1) return num("Doiraviy diagrammada sektor burchagi " + g + "°. U butunning necha foizi?", p, [g, p + 5, 100 - p, p * 2], [g + " / 360 · 100% = " + p + "%"]);
    if (k === 2) { var N = pick([120, 180, 240, 360]), u = pick([30, 45, 60, 90, 120]);
      return num("Maktabda " + N + " o'quvchi bor. Doiraviy diagrammada sport to'garagi " + u + "° li sektor bilan ko'rsatilgan. To'garakda nechta o'quvchi bor?", N * u / 360, [u, N * u / 180, N - u, N * u / 360 + 5], [N + " · " + u + "/360 = " + N * u / 360]); }
    var d = [R(4, 20), R(4, 20), R(4, 20), R(4, 20)], j = d[0] + d[1] + d[2] + d[3];
    if (j % 4) { d[3] += 4 - j % 4; j += 4 - j % 4; }
    var H = "Ustunli diagramma ustunlari: dushanba — " + d[0] + ", seshanba — " + d[1] + ", chorshanba — " + d[2] + ", payshanba — " + d[3] + " ta kitob. ", mx = Math.max.apply(0, d), mn = Math.min.apply(0, d);
    if (k === 3) return num(H + "Jami nechta kitob?", j, [j - d[0], j + 4, j - 2, j + 10], [d.join(" + ") + " = " + j]);
    if (k === 4) return num(H + "Kuniga o'rtacha nechta kitob?", j / 4, [j / 4 + 1, j / 4 - 1, j / 2, j / 4 + 2], ["(" + d.join(" + ") + ") / 4 = " + j / 4]);
    return num(H + "Eng baland va eng past ustunlar farqi qancha?", mx - mn, [mx, mn, mx + mn, mx - mn + 2], [mx + " − " + mn + " = " + (mx - mn)]);
  }
  aralash("t64", irrTeng, 0.45);
  aralash("t63", diskr, 0.45);
  aralash("t10", chiziqli, 0.3);
  aralash("t65", murTes, 0.4);
  aralash("t62", sonlar, 0.45);
  aralash("t100", diagr, 0.45);
})();
