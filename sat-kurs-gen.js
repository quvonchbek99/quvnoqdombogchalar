/*!
 * Kuvonch Academy — SAT Math kursi: savol generatorlari.
 * Digital SAT Math tuzilishi (4 bo'lim, 19 ko'nikma), har ko'nikma 3 darajada:
 * 0 = Foundations, 1 = Medium, 2 = Advanced. Savollar original — har safar sonlar o'zgaradi.
 * API: window.SAT_KURS = { units:[...], skills:[...], gen(skillId, level) -> {q, type:"mc"|"spr", ch?, ans, sol[]} }
 */
(function () {
  "use strict";
  function ri(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function nz(a, b) { var x; do { x = ri(a, b); } while (x === 0); return x; }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = b; b = a % b; a = t; } return a || 1; }
  function fmt(n) { if (typeof n === "string") return n; var r = Math.round(n * 100) / 100; return (Object.is(r, -0) ? 0 : r).toString().replace("-", "−"); }
  function frac(p, q) { if (q < 0) { p = -p; q = -q; } var g = gcd(p, q); p /= g; q /= g; return q === 1 ? fmt(p) : (p < 0 ? "−" : "") + Math.abs(p) + "/" + q; }
  function sg(n) { return n < 0 ? " − " + fmt(-n) : " + " + fmt(n); }          // " + 3" / " − 3"
  function cx(a, v) { return a === 1 ? v : a === -1 ? "−" + v : fmt(a) + v; }     // 3x, x, −x
  function lin(a, b, v) { v = v || "x"; return b === 0 ? cx(a, v) : cx(a, v) + sg(b); }
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  // 4 ta variant: to'g'ri javob + distraktorlar (takrorlarsiz)
  function mc(q, ans, dis, sol) {
    ans = fmt(ans); var seen = {}, ch = [ans]; seen[ans] = 1;
    (dis || []).forEach(function (d) { d = fmt(d); if (!seen[d] && ch.length < 4) { seen[d] = 1; ch.push(d); } });
    var num = parseFloat(String(ans).replace("−", "-")), k = 1;
    if (ch.length < 4 && !(isFinite(num) && !/[^\d.−-]/.test(ans))) return null;
    while (ch.length < 4) { var d = fmt(num + (k % 2 ? k : -k) * (Math.abs(num) > 20 ? 5 : 1)); k++; if (!seen[d]) { seen[d] = 1; ch.push(d); } }
    return { q: q, type: "mc", ch: shuffle(ch), ans: ans, sol: sol };
  }
  function piQ(p, q) { var g = gcd(p, q); p /= g; q /= g; return (p === 1 ? "" : p) + "π" + (q === 1 ? "" : "/" + q); }
  function spr(q, ans, sol) { return { q: q, type: "spr", ans: fmt(ans), sol: sol }; }
  function mcT(q, ans, dis, sol) { var ch = [ans]; dis.forEach(function (d) { if (ch.indexOf(d) < 0 && ch.length < 4) ch.push(d); }); return ch.length < 4 ? null : { q: q, type: "mc", ch: shuffle(ch), ans: ans, sol: sol }; }
  var NAMES = ["Aziz", "Malika", "Jasur", "Dilnoza", "Timur", "Sevara", "Bekzod", "Nilufar", "Alex", "Maria"];

  var units = [
    { id: "alg", en: "Algebra", uz: "Algebra", w: "≈35%" },
    { id: "adv", en: "Advanced Math", uz: "Murakkab matematika", w: "≈35%" },
    { id: "psda", en: "Problem-Solving and Data Analysis", uz: "Masala yechish va ma'lumotlar tahlili", w: "≈15%" },
    { id: "geo", en: "Geometry and Trigonometry", uz: "Geometriya va trigonometriya", w: "≈15%" }
  ];

  var S = {};
  function sk(id, unit, en, uz, learn, gen) { S[id] = { id: id, unit: unit, en: en, uz: uz, learn: learn, gen: gen }; }

  /* ===================== ALGEBRA ===================== */
  sk("lin1", "alg", "Linear equations in one variable", "Bir noma'lumli chiziqli tenglamalar", [
    ["Undo operations in reverse order: first add/subtract, then multiply/divide both sides.", "Teskari tartibda: avval qo'shish/ayirish, keyin ko'paytirish/bo'lish."],
    ["Distribute and collect x-terms on one side: a(x + b) = cx + d.", "Qavsni oching, x larni bir tomonga yig'ing."],
    ["ax + b = cx + d has NO solution if a = c and b ≠ d, INFINITELY many if a = c and b = d.", "a = c, b ≠ d — yechim yo'q; a = c, b = d — cheksiz ko'p yechim."]
  ], function (l) {
    if (l === 0) { var a = nz(2, 9), x = ri(-9, 12), b = ri(-20, 20), c = a * x + b;
      return mc("If " + lin(a, b) + " = " + fmt(c) + ", what is the value of x?", x, [x + 1, -x, (c + b) / a, c - b],
        [(b < 0 ? "Add " + fmt(-b) + " to" : "Subtract " + fmt(b) + " from") + " both sides: " + cx(a, "x") + " = " + fmt(c - b) + ".", "Divide by " + a + ": x = " + fmt(x) + "."]); }
    if (l === 1) { var a2 = ri(2, 7), b2 = ri(-6, 6), c2 = ri(1, 9), x2 = ri(-8, 10), d2;
      if (a2 === c2) c2++; d2 = a2 * (x2 + b2) - c2 * x2;
      var m = Math.random() < .5;
      if (m) return spr(a2 + "(x" + sg(b2) + ") = " + lin(c2, d2) + "\n\nWhat value of x is the solution to the equation above?", x2,
        ["Distribute: " + lin(a2, a2 * b2) + " = " + lin(c2, d2) + ".", "Collect: " + cx(a2 - c2, "x") + " = " + fmt(d2 - a2 * b2) + ".", "x = " + fmt(x2) + "."]);
      return mc("If " + a2 + "(x" + sg(b2) + ") = " + lin(c2, d2) + ", what is the value of 2x?", 2 * x2, [x2, 2 * x2 + 2, -2 * x2],
        ["Distribute and collect: " + cx(a2 - c2, "x") + " = " + fmt(d2 - a2 * b2) + ", so x = " + fmt(x2) + ".", "2x = " + fmt(2 * x2) + "."]); }
    var p = ri(2, 9), q = ri(-12, 12), r = ri(1, 4), s = q + nz(-6, 6);
    if (Math.random() < .5) return mc(lin(p * r, q * r) + " = k·x + " + "(" + fmt(s * r) + ")\n\nIn the equation above, k is a constant. For what value of k does the equation have no solution?", p * r, [p, s * r, -p * r],
      ["No solution ⇔ the x-coefficients are equal but the constants differ.", "Constants " + fmt(q * r) + " and " + fmt(s * r) + " already differ, so k = " + fmt(p * r) + "."]);
    return mc(r + "(" + lin(p, q) + ") = " + lin(p * r, 0) + " + c\n\nFor what value of the constant c does the equation have infinitely many solutions?", q * r, [q, q + r, -q * r],
      ["Left side = " + lin(p * r, q * r) + ".", "Infinitely many solutions ⇔ both sides are identical, so c = " + fmt(q * r) + "."]);
  });

  sk("linfun", "alg", "Linear functions", "Chiziqli funksiyalar", [
    ["f(x) = mx + b: m is the rate of change (slope), b = f(0) is the starting value.", "m — o'zgarish tezligi, b — boshlang'ich qiymat."],
    ["In context, the slope means 'change in output per 1 unit of input'.", "Kontekstda m — kirish 1 ga oshganda chiqish qanchaga o'zgaradi."],
    ["Two values f(p) and f(r) give m = (f(r) − f(p)) / (r − p).", "Ikki qiymatdan m ni toping, keyin b ni."]
  ], function (l) {
    if (l === 0) { var m = nz(-6, 8), b = ri(-10, 15), k = ri(-5, 9);
      return mc("The function f is defined by f(x) = " + lin(m, b) + ". What is the value of f(" + fmt(k) + ")?", m * k + b, [m * k - b, m + k + b, m * (k + b)],
        ["f(" + fmt(k) + ") = " + fmt(m) + "·(" + fmt(k) + ")" + sg(b) + " = " + fmt(m * k + b) + "."]); }
    if (l === 1) { var fee = ri(3, 12) * 5, rate = ri(4, 15), who = pick(NAMES);
      if (Math.random() < .5) return mcT("A gym charges a one-time fee plus a monthly rate. The total cost, in dollars, for " + who + " after n months is given by C(n) = " + rate + "n + " + fee + ". What is the best interpretation of " + rate + " in this context?",
        "The cost increases by $" + rate + " each month.", ["The one-time fee is $" + rate + ".", "The total cost after one month is $" + rate + ".", "The cost increases by $" + fee + " each month."],
        ["In C(n) = mn + b, the slope m is the change in C for each increase of 1 in n.", "So " + rate + " is the added cost per month."]);
      var n = ri(4, 12); return spr("A phone plan costs $" + fee + " to start and $" + rate + " per month. The total cost, in dollars, after n months is a linear function of n. What is the total cost after " + n + " months?", fee + rate * n,
        ["C(n) = " + rate + "n + " + fee + ".", "C(" + n + ") = " + rate * n + " + " + fee + " = " + (fee + rate * n) + "."]); }
    var m2 = nz(-5, 7), b2 = ri(-12, 12), p = ri(-3, 3), r = p + ri(1, 5), t = ri(-6, 10);
    return mc("For the linear function f, f(" + fmt(p) + ") = " + fmt(m2 * p + b2) + " and f(" + fmt(r) + ") = " + fmt(m2 * r + b2) + ". What is the value of f(" + fmt(t) + ")?", m2 * t + b2, [m2 * t - b2, m2 + t, m2 * t + b2 + m2],
      ["Slope: m = (" + fmt(m2 * r + b2) + " − " + fmt(m2 * p + b2) + ")/(" + fmt(r) + " − " + fmt(p) + ") = " + fmt(m2) + ".", "b = f(" + fmt(p) + ") − m·" + fmt(p) + " = " + fmt(b2) + ".", "f(" + fmt(t) + ") = " + fmt(m2) + "·" + fmt(t) + sg(b2) + " = " + fmt(m2 * t + b2) + "."]);
  });

  sk("lin2", "alg", "Linear equations in two variables", "Ikki noma'lumli chiziqli tenglamalar", [
    ["Slope through (x₁, y₁) and (x₂, y₂): m = (y₂ − y₁)/(x₂ − x₁).", "Ikki nuqtadan og'ish."],
    ["Ax + By = C has slope −A/B and y-intercept C/B.", "Standart ko'rinishdan og'ish va kesishma."],
    ["Parallel lines: equal slopes. Perpendicular: slopes multiply to −1.", "Parallel — og'ishlar teng, perpendikulyar — ko'paytmasi −1."]
  ], function (l) {
    if (l === 0) { var x1 = ri(-6, 6), y1 = ri(-6, 6), dx = nz(-5, 5), m = nz(-4, 4), x2 = x1 + dx, y2 = y1 + m * dx;
      return mc("A line passes through the points (" + fmt(x1) + ", " + fmt(y1) + ") and (" + fmt(x2) + ", " + fmt(y2) + "). What is the slope of the line?", m, [-m, frac(dx, m * dx), m * dx],
        ["m = (" + fmt(y2) + " − " + fmt(y1) + ")/(" + fmt(x2) + " − " + fmt(x1) + ") = " + fmt(m * dx) + "/" + fmt(dx) + " = " + fmt(m) + "."]); }
    if (l === 1) { var A = nz(-6, 6), B = pick([2, 3, 4, 5, 6]), C = B * ri(-6, 6);
      if (Math.random() < .5) return mc("What is the slope of the line with equation " + cx(A, "x") + " + " + B + "y = " + fmt(C) + "?", frac(-A, B), [frac(A, B), frac(B, A), frac(-B, A)],
        ["Solve for y: y = (" + frac(-A, B) + ")x " + (C < 0 ? "− " + frac(-C, B) : "+ " + frac(C, B)) + ".", "Slope = " + frac(-A, B) + "."]);
      var a = ri(2, 6), b = ri(3, 9), n = ri(4, 12), k = ri(2, 10), T = a * n + b * k, it = pick([["notebooks", "pens"], ["apples", "melons"], ["tickets", "posters"]]);
      return spr("A store sells " + it[0] + " for $" + a + " each and " + it[1] + " for $" + b + " each. A customer spent exactly $" + T + " and bought " + n + " " + it[0] + ". How many " + it[1] + " did the customer buy?", k,
        [a + "·" + n + " + " + b + "y = " + T + ".", b + "y = " + (T - a * n) + ", so y = " + k + "."]); }
    var m3 = nz(-4, 4), px = ri(-5, 5), py = ri(-8, 8), perp = Math.random() < .5, ms = perp ? frac(-1, m3) : fmt(m3);
    var bnum = perp ? py * m3 + px : py - m3 * px, bden = perp ? m3 : 1;
    return mc("Line ℓ is " + (perp ? "perpendicular" : "parallel") + " to the line y = " + lin(m3, ri(-9, 9)) + " and passes through the point (" + fmt(px) + ", " + fmt(py) + "). What is the y-intercept of line ℓ?", frac(bnum, bden),
      [frac(perp ? py * m3 - px : py + m3 * px, bden), fmt(py), frac(-bnum, bden)],
      ["Slope of ℓ: " + ms + (perp ? " (negative reciprocal of " + fmt(m3) + ")." : " (same slope)."), "b = y − m·x = " + fmt(py) + " − (" + ms + ")·(" + fmt(px) + ") = " + frac(bnum, bden) + "."]);
  });

  sk("sys", "alg", "Systems of two linear equations in two variables", "Ikki noma'lumli chiziqli tenglamalar sistemasi", [
    ["Substitution: if one equation gives y = …, plug it into the other.", "O'rniga qo'yish usuli."],
    ["Elimination: add or subtract equations so one variable disappears. Often the question asks for x + y directly.", "Qo'shish usuli; ba'zan x + y ni to'g'ridan-to'g'ri topish mumkin."],
    ["No solution: same slope, different intercepts. Infinitely many: equations are multiples of each other.", "Yechim yo'q — parallel to'g'ri chiziqlar."]
  ], function (l) {
    var x = ri(-6, 8), y = ri(-6, 8);
    if (l === 0) { var m = nz(-4, 4), b = y - m * x, a = nz(1, 5), c = a * x + y; if (a + m === 0) a++;  c = a * x + y;
      return mc("y = " + lin(m, b) + "\n" + cx(a, "x") + " + y = " + fmt(c) + "\n\nIf (x, y) is the solution to the system above, what is the value of x?", x, [y, x + 1, -x],
        ["Substitute: " + cx(a, "x") + " + (" + lin(m, b) + ") = " + fmt(c) + ".", cx(a + m, "x") + " = " + fmt(c - b) + " → x = " + fmt(x) + "."].map(String)); }
    if (l === 1) { var a1 = ri(2, 5), b1 = ri(1, 4), a2 = ri(1, 4), b2 = ri(2, 5);
      if (a1 - a2 === b1 - b2 || a1 * b2 === a2 * b1) b2++;
      var s = a1 + a2 === b1 + b2;
      // (a1+a2)x + (b1+b2)y — x+y ni so'rash uchun koeffitsiyentlar teng bo'lsin
      a2 = ri(1, 4); b2 = a1 + a2 - b1; if (b2 <= 0 || a1 * b2 === a2 * b1) { a1 = 4; b1 = 1; a2 = 1; b2 = 4; }
      var k = a1 + a2;
      return spr(cx(a1, "x") + " + " + cx(b1, "y") + " = " + fmt(a1 * x + b1 * y) + "\n" + cx(a2, "x") + " + " + cx(b2, "y") + " = " + fmt(a2 * x + b2 * y) + "\n\nIf (x, y) satisfies the system above, what is the value of x + y?", x + y,
        ["Add the equations: " + k + "x + " + k + "y = " + fmt(k * (x + y)) + ".", "Divide by " + k + ": x + y = " + fmt(x + y) + "."]); }
    var A = ri(2, 6), B = pick([2, 3, 4, 5]), t = pick([2, 3, 4]), C = ri(1, 20);
    return mc(cx(A, "x") + " + " + cx(B, "y") + " = " + C + "\nkx + " + (B * t) + "y = " + (C * t + nz(1, 9)) + "\n\nIn the system above, k is a constant. For what value of k does the system have no solution?", A * t, [A, B * t, A + t],
      ["No solution ⇔ the lines are parallel: the coefficients of x and y are proportional, but not the constants.", "y-coefficient was multiplied by " + t + ", so k = " + A + "·" + t + " = " + (A * t) + "."]);
  });

  sk("ineq", "alg", "Linear inequalities in one or two variables", "Chiziqli tengsizliklar", [
    ["Solve like an equation, but flip the sign when multiplying or dividing by a negative number.", "Manfiy songa bo'lganda belgi teskari bo'ladi."],
    ["'At most' means ≤, 'at least' means ≥.", "«ko'pi bilan» — ≤, «kamida» — ≥."],
    ["To test a point in a system of inequalities, it must satisfy EVERY inequality.", "Nuqta har bir tengsizlikni qanoatlantirishi kerak."]
  ], function (l) {
    if (l === 0) { var a = nz(2, 6), b = ri(-10, 10), x0 = ri(-5, 8), c = a * x0 + b, good = x0 - ri(1, 4);
      return mc("Which of the following values of x satisfies the inequality " + lin(a, b) + " < " + fmt(c) + "?", good, [x0, x0 + 1, x0 + ri(2, 5)],
        [cx(a, "x") + " < " + fmt(c - b) + " → x < " + fmt(x0) + ".", "Only " + fmt(good) + " is less than " + fmt(x0) + "."]); }
    if (l === 1) { var budget = ri(8, 20) * 10, fixed = ri(2, 6) * 5, per = ri(3, 9), n = Math.floor((budget - fixed) / per);
      return spr("A delivery van can carry at most " + budget + " kilograms. The driver weighs " + fixed + " kilograms and each box weighs " + per + " kilograms. What is the maximum number of boxes the van can carry with the driver?", n,
        [fixed + " + " + per + "b ≤ " + budget + ".", "b ≤ " + frac(budget - fixed, per) + ", and b must be a whole number, so b = " + n + "."]); }
    var m = nz(-3, 3), b2 = ri(-4, 4), c2 = ri(-3, 3), px = ri(-4, 4), py = m * px + b2 + ri(1, 4);
    var ok = py > m * px + b2 && px + py > c2;
    if (!ok) { c2 = px + py - ri(1, 3); }
    var bad1 = [px, m * px + b2 - 1], bad2 = [c2 - py - 2, py], bad3 = [px + 1, m * (px + 1) + b2 - 2];
    function pt(p) { return "(" + fmt(p[0]) + ", " + fmt(p[1]) + ")"; }
    var bads = [bad1, bad2, bad3].filter(function (p) { return !(p[1] > m * p[0] + b2 && p[0] + p[1] > c2); }).map(pt);
    while (bads.length < 3) bads.push(pt([px - bads.length - 3, m * (px - bads.length - 3) + b2 - 3]));
    return mcT("y > " + lin(m, b2) + "\nx + y > " + fmt(c2) + "\n\nWhich point (x, y) is a solution to the system of inequalities above?", pt([px, py]), bads,
      ["Check " + pt([px, py]) + ": " + fmt(py) + " > " + fmt(m * px + b2) + " ✓ and " + fmt(px + py) + " > " + fmt(c2) + " ✓.", "Each other point fails at least one inequality."]);
  });

  /* ===================== ADVANCED MATH ===================== */
  sk("equiv", "adv", "Equivalent expressions", "Teng kuchli ifodalar", [
    ["(x + a)(x + b) = x² + (a + b)x + ab.", "Qavslarni ko'paytirish."],
    ["(a + b)² = a² + 2ab + b²,  a² − b² = (a − b)(a + b).", "Qisqa ko'paytirish formulalari."],
    ["xᵐ·xⁿ = xᵐ⁺ⁿ,  xᵐ/xⁿ = xᵐ⁻ⁿ,  (xᵐ)ⁿ = xᵐⁿ,  x^(1/n) = ⁿ√x.", "Daraja xossalari."]
  ], function (l) {
    if (l === 0) { var a = nz(-7, 7), b = nz(-7, 7);
      return mc("The expression (x" + sg(a) + ")(x" + sg(b) + ") is equivalent to x² + kx + " + "(" + fmt(a * b) + "), where k is a constant. What is the value of k?", a + b, [a * b, a - b, -(a + b)],
        ["(x" + sg(a) + ")(x" + sg(b) + ") = x² + (" + fmt(a) + " + " + fmt(b) + ")x + " + fmt(a * b) + ".", "k = " + fmt(a + b) + "."]); }
    if (l === 1) { var p = ri(2, 6), q = nz(-7, 7);
      return mc("Which expression is equivalent to (" + lin(p, q) + ")²?", p * p + "x²" + sg(2 * p * q) + "x" + sg(q * q),
        [p * p + "x²" + sg(q * q), p * p + "x²" + sg(p * q) + "x" + sg(q * q), p + "x²" + sg(2 * p * q) + "x" + sg(q * q)],
        ["(a + b)² = a² + 2ab + b² with a = " + cx(p, "x") + ", b = " + fmt(q) + ".", "= " + p * p + "x²" + sg(2 * p * q) + "x" + sg(q * q) + "."]); }
    var m = ri(2, 7), n = ri(2, 7), r = ri(1, 5);
    if (Math.random() < .5) return spr("For x > 0, the expression (x^" + m + " · x^" + n + ") / x^" + r + " is equivalent to x^k. What is the value of k?", m + n - r,
      ["Multiply: add exponents → x^" + (m + n) + ".", "Divide: subtract → x^" + (m + n - r) + ", k = " + (m + n - r) + "."]);
    var a2 = ri(2, 5), b2 = ri(2, 9);
    return mc("If " + a2 * a2 + "x² − " + b2 * b2 + " = (" + a2 + "x + " + b2 + ")(cx − " + b2 + ") for all x, where c is a constant, what is the value of c?", a2, [a2 * a2, -a2, b2],
      ["Difference of squares: (" + a2 + "x)² − " + b2 + "² = (" + a2 + "x + " + b2 + ")(" + a2 + "x − " + b2 + ").", "c = " + a2 + "."]);
  });

  sk("nonlin", "adv", "Nonlinear equations in one variable and systems of equations in two variables", "Nochiziqli tenglamalar va sistemalar", [
    ["Factor a quadratic or use x = (−b ± √(b² − 4ac)) / 2a.", "Ko'paytuvchilarga ajratish yoki diskriminant."],
    ["Sum of roots = −b/a, product = c/a (for ax² + bx + c = 0).", "Viyet teoremasi."],
    ["A line and a parabola meet exactly once when the discriminant of the combined equation is 0.", "Bitta umumiy nuqta — diskriminant 0."]
  ], function (l) {
    if (l === 0) { var k = ri(2, 12), c = ri(1, 9);
      return mc("If x² − " + c + " = " + (k * k - c) + " and x > 0, what is the value of x?", k, [k * k, -k, k + c],
        ["x² = " + (k * k) + ".", "x = √" + (k * k) + " = " + k + " (positive root)."]); }
    if (l === 1) { var r1 = nz(-8, 8), r2 = nz(-8, 8); if (r1 === r2) r2 = -r1 || 3;
      var B = -(r1 + r2), C = r1 * r2, big = Math.max(r1, r2);
      if (Math.random() < .5) return spr("x² " + (B < 0 ? "− " + fmt(-B) : "+ " + fmt(B)) + "x " + (C < 0 ? "− " + fmt(-C) : "+ " + fmt(C)) + " = 0\n\nWhat is the sum of the solutions to the equation above?", r1 + r2,
        ["Factor: (x" + sg(-r1) + ")(x" + sg(-r2) + ") = 0, solutions " + fmt(r1) + " and " + fmt(r2) + ".", "Sum = " + fmt(r1 + r2) + " (also −b/a)."]);
      return mc("What is the greater solution to x² " + (B < 0 ? "− " + fmt(-B) : "+ " + fmt(B)) + "x " + (C < 0 ? "− " + fmt(-C) : "+ " + fmt(C)) + " = 0?", big, [-big, Math.min(r1, r2), r1 + r2],
        ["Factor: (x" + sg(-r1) + ")(x" + sg(-r2) + ") = 0.", "Solutions: " + fmt(r1) + ", " + fmt(r2) + ". Greater: " + fmt(big) + "."]); }
    var b3 = 2 * nz(-4, 4), d = ri(1, 9);
    // y = x² + b3x + d, y = c  → x² + b3x + (d − c) = 0, D = 0 → c = d − b3²/4
    var cval = d - b3 * b3 / 4;
    return mc("y = x²" + sg(b3) + "x" + sg(d) + "\ny = c\n\nIn the system above, c is a constant. For what value of c does the system have exactly one real solution?", cval, [d, -cval, d + b3 * b3 / 4],
      ["Set equal: x²" + sg(b3) + "x + (" + fmt(d) + " − c) = 0.", "One solution ⇔ discriminant = 0: " + fmt(b3 * b3) + " − 4(" + fmt(d) + " − c) = 0.", "c = " + fmt(cval) + " (the vertex's y-value)."]);
  });

  sk("nlfun", "adv", "Nonlinear functions", "Nochiziqli funksiyalar", [
    ["Vertex form y = a(x − h)² + k: vertex (h, k); a > 0 opens up (minimum k).", "Parabola uchi (h; k)."],
    ["Exponential: f(t) = P(1 + r)ᵗ grows by r·100% each period; (1 − r)ᵗ decays.", "Ko'rsatkichli o'sish va kamayish."],
    ["For y = ax² + bx + c the vertex is at x = −b/(2a).", "Uchning abssissasi −b/(2a)."]
  ], function (l) {
    if (l === 0) { var a = nz(-4, 5), b = ri(-10, 10), k = ri(-5, 5);
      return mc("The function f is defined by f(x) = " + cx(a, "x²") + sg(b) + ". What is the value of f(" + fmt(k) + ")?", a * k * k + b, [a * k + b, -a * k * k + b, (a * k) * (a * k) + b],
        ["f(" + fmt(k) + ") = " + fmt(a) + "·(" + fmt(k) + ")²" + sg(b) + " = " + fmt(a * k * k) + sg(b) + " = " + fmt(a * k * k + b) + "."]); }
    if (l === 1) { if (Math.random() < .5) { var h = nz(-6, 6), kk = nz(-9, 9), aa = pick([1, 2, 3, -1, -2]);
        return mcT("The graph of y = " + (aa === 1 ? "" : aa === -1 ? "−" : aa) + "(x" + sg(-h) + ")²" + sg(kk) + " in the xy-plane has its vertex at which point?", "(" + fmt(h) + ", " + fmt(kk) + ")",
          ["(" + fmt(-h) + ", " + fmt(kk) + ")", "(" + fmt(h) + ", " + fmt(-kk) + ")", "(" + fmt(kk) + ", " + fmt(h) + ")"],
          ["Vertex form a(x − h)² + k has vertex (h, k).", "Here h = " + fmt(h) + " and k = " + fmt(kk) + "."]); }
      var P = ri(2, 9) * 100, t = ri(2, 3), rr = pick([10, 20, 50]), val = P * Math.pow(1 + rr / 100, t);
      return spr("A population of " + P + " bacteria increases by " + rr + "% every hour. What will the population be after " + t + " hours?", val,
        ["P(t) = " + P + "·(" + fmt(1 + rr / 100) + ")ᵗ.", "P(" + t + ") = " + P + "·" + (Math.round(Math.pow(1 + rr / 100, t) * 10000) / 10000) + " = " + fmt(val) + "."]); }
    var A = pick([1, 2, 3]), hh = nz(-5, 5), K = ri(-12, 12), B = -2 * A * hh, C = A * hh * hh + K;
    return mc("The function g is defined by g(x) = " + cx(A, "x²") + sg(B) + "x" + sg(C) + ". What is the minimum value of g?", K, [hh, C, -K],
      ["Vertex at x = −b/(2a) = " + fmt(-B) + "/" + (2 * A) + " = " + fmt(hh) + ".", "g(" + fmt(hh) + ") = " + fmt(K) + ", the minimum because a > 0."]);
  });

  /* ===================== PROBLEM SOLVING & DATA ===================== */
  sk("ratio", "psda", "Ratios, rates, proportional relationships, and units", "Nisbatlar, tezliklar, birliklar", [
    ["Unit rate = total ÷ number of units.", "Birlik narxi/tezlik."],
    ["Set up a proportion a/b = c/d and cross-multiply.", "Proporsiya tuzing."],
    ["Convert units by multiplying by fractions equal to 1 (e.g. 60 min / 1 h).", "Birliklarni 1 ga teng kasrlar bilan almashtiring."]
  ], function (l) {
    if (l === 0) { var n = ri(3, 12), price = ri(2, 15), tot = n * price, m = ri(2, 20);
      return mc("If " + n + " identical notebooks cost $" + tot + ", how much do " + m + " of these notebooks cost, in dollars?", m * price, [price, m * n, tot + m],
        ["One notebook: " + tot + " ÷ " + n + " = $" + price + ".", m + " notebooks: " + m + " × " + price + " = $" + (m * price) + "."]); }
    if (l === 1) { var sp = ri(3, 12) * 5, min = pick([12, 15, 20, 30, 36, 45]);
      return spr("A cyclist rides at a constant speed of " + sp + " kilometers per hour. How many kilometers does the cyclist ride in " + min + " minutes?", sp * min / 60,
        [min + " minutes = " + frac(min, 60) + " hour.", sp + " × " + frac(min, 60) + " = " + fmt(sp * min / 60) + " km."]); }
    var a = ri(2, 6), b = ri(2, 6), total = (a + b) * ri(3, 12), part = total * a / (a + b);
    if (Math.random() < .5) return mc("The ratio of boys to girls in a club is " + a + " : " + b + ". If there are " + total + " members in total, how many members are boys?", part, [total * b / (a + b), total / a, part + a],
      ["Total parts: " + a + " + " + b + " = " + (a + b) + ".", "Boys: " + total + " × " + a + "/" + (a + b) + " = " + fmt(part) + "."]);
    var dens = pick([2, 4, 5, 8]), vol = ri(3, 15);
    return mc("A metal has a density of " + dens + " grams per cubic centimeter. What is the mass, in kilograms, of a block of this metal with a volume of " + (vol * 100) + " cubic centimeters?", dens * vol / 10, [dens * vol * 100, dens * vol, dens * vol / 100],
      ["Mass = " + dens + " × " + (vol * 100) + " = " + (dens * vol * 100) + " g.", (dens * vol * 100) + " g = " + fmt(dens * vol / 10) + " kg."]);
  });

  sk("pct", "psda", "Percentages", "Foizlar", [
    ["p% of n = (p/100)·n.", "Sonning foizi."],
    ["Increase by p%: multiply by (1 + p/100). Decrease: multiply by (1 − p/100).", "Oshirish/kamaytirish ko'paytuvchisi."],
    ["Successive changes multiply: +20% then −20% is ×1.2×0.8 = ×0.96.", "Ketma-ket o'zgarishlar ko'paytiriladi."]
  ], function (l) {
    if (l === 0) { var p = pick([5, 10, 15, 20, 25, 30, 40, 60, 75]), n = ri(2, 20) * 20;
      return mc("What is " + p + "% of " + n + "?", p * n / 100, [n / p, p * n / 10, n - p],
        [p + "% of " + n + " = " + frac(p, 100) + " × " + n + " = " + fmt(p * n / 100) + "."]); }
    if (l === 1) { var price = ri(4, 30) * 10, d = pick([10, 15, 20, 25, 30, 40]);
      if (Math.random() < .5) return spr("A jacket originally priced at $" + price + " is on sale for " + d + "% off. What is the sale price, in dollars?", price * (1 - d / 100),
        ["Sale price = " + price + " × (1 − " + fmt(d / 100) + ") = " + price + " × " + fmt(1 - d / 100) + " = " + fmt(price * (1 - d / 100)) + "."]);
      var old = ri(4, 20) * 10, ch = pick([10, 20, 25, 40, 50]), nw = old * (1 + ch / 100);
      return mc("The number of students in a club increased from " + old + " to " + nw + ". By what percent did the number increase?", ch + "%", [(nw - old) + "%", Math.round((nw - old) / nw * 100) + "%", (ch * 2) + "%"],
        ["Increase: " + nw + " − " + old + " = " + (nw - old) + ".", "Percent: " + (nw - old) + "/" + old + " × 100 = " + ch + "%."]); }
    var up = pick([10, 20, 25, 50]), dn = pick([10, 20, 25, 40]), P0 = ri(2, 10) * 100, fin = P0 * (1 + up / 100) * (1 - dn / 100);
    if (Math.random() < .5) return mc("The price of an item was increased by " + up + "% and then the new price was decreased by " + dn + "%. The final price is what percent of the original price?", fmt(100 * (1 + up / 100) * (1 - dn / 100)) + "%",
      [(100 + up - dn) + "%", (100 - up + dn) + "%", fmt(100 * (1 - up / 100) * (1 + dn / 100)) + "%"],
      ["Multiply the factors: " + fmt(1 + up / 100) + " × " + fmt(1 - dn / 100) + " = " + fmt((1 + up / 100) * (1 - dn / 100)) + ".", "So the final price is " + fmt(100 * (1 + up / 100) * (1 - dn / 100)) + "% of the original."]);
    var sale = ri(3, 20) * 12, off = pick([20, 25, 40, 50]), orig = sale / (1 - off / 100);
    return spr("After a " + off + "% discount, a pair of shoes costs $" + fmt(sale) + ". What was the original price, in dollars?", orig,
      ["Sale = original × " + fmt(1 - off / 100) + ".", "Original = " + fmt(sale) + " ÷ " + fmt(1 - off / 100) + " = " + fmt(orig) + "."]);
  });

  sk("data1", "psda", "One-variable data: distributions and measures of center and spread", "Bir o'zgaruvchili ma'lumotlar", [
    ["Mean = sum ÷ count. Median = middle value of the ordered list.", "O'rtacha va mediana."],
    ["An outlier affects the mean much more than the median.", "Keskin qiymat o'rtachaga ko'proq ta'sir qiladi."],
    ["Missing value: total = mean × count, then subtract the known values.", "Yetishmagan qiymat: yig'indi = o'rtacha × soni."]
  ], function (l) {
    var n = l === 0 ? 5 : 6, a = []; for (var i = 0; i < n; i++) a.push(ri(2, 30));
    if (l === 0) { var sum = a.reduce(function (s, v) { return s + v; }, 0), fix = (5 - sum % 5) % 5; a[0] += fix; sum += fix;
      return mc("What is the mean of the data set " + a.join(", ") + "?", sum / 5, [a.slice().sort(function (x, y) { return x - y; })[2], sum, sum / 4],
        ["Sum = " + sum + ".", "Mean = " + sum + " ÷ 5 = " + fmt(sum / 5) + "."]); }
    if (l === 1) { var s = a.slice().sort(function (x, y) { return x - y; }), med = (s[2] + s[3]) / 2;
      if (Math.random() < .5) return spr("What is the median of the data set " + a.join(", ") + "?", med,
        ["Order: " + s.join(", ") + ".", "Even count: median = (" + s[2] + " + " + s[3] + ")/2 = " + fmt(med) + "."]);
      return mcT("A data set of " + n + " values has a mean of " + fmt(ri(20, 40)) + " and a median of " + fmt(ri(20, 40)) + ". If the greatest value is increased by 50, which statement must be true?", "The mean increases and the median stays the same.",
        ["The median increases and the mean stays the same.", "Both the mean and the median increase.", "Neither the mean nor the median changes."],
        ["The sum grows by 50, so the mean grows by 50/" + n + ".", "The greatest value stays at the top of the ordered list, so the middle values — and the median — do not change."]); }
    var m = ri(10, 25), k = 5, known = []; for (var j = 0; j < 4; j++) known.push(m + ri(-8, 8));
    var miss = m * k - known.reduce(function (s, v) { return s + v; }, 0);
    return spr("The mean of 5 numbers is " + m + ". Four of the numbers are " + known.join(", ") + ". What is the fifth number?", miss,
      ["Total = " + m + " × 5 = " + (m * 5) + ".", "Fifth = " + (m * 5) + " − (" + known.join(" + ") + ") = " + fmt(miss) + "."]);
  });

  sk("data2", "psda", "Two-variable data: models and scatterplots", "Ikki o'zgaruvchili ma'lumotlar: modellar", [
    ["A line of best fit y = mx + b predicts y for a given x.", "Eng yaxshi to'g'ri chiziq bilan bashorat."],
    ["The slope is the predicted change in y per 1-unit increase in x.", "Og'ish — x 1 ga oshganda y ning taxminiy o'zgarishi."],
    ["Linear: equal differences. Exponential: equal ratios over equal intervals.", "Chiziqli — teng farq, ko'rsatkichli — teng nisbat."]
  ], function (l) {
    var m = pick([1.5, 2, 2.5, 3, 4, 0.5]), b = ri(5, 40), x = ri(4, 20);
    if (l === 0) return mc("A scatterplot shows the hours studied, x, and test score, y, for a group of students. The line of best fit is y = " + fmt(m) + "x + " + b + ". What score does the line predict for a student who studied " + x + " hours?", m * x + b, [m * x, b, m + x + b],
      ["y = " + fmt(m) + "·" + x + " + " + b + " = " + fmt(m * x + b) + "."]);
    if (l === 1) return mcT("The line of best fit for the data in a scatterplot is y = " + fmt(m) + "x + " + b + ", where x is the number of months since a store opened and y is its weekly sales, in hundreds of dollars. Which is the best interpretation of " + fmt(m) + "?",
      "Each month, the predicted weekly sales increase by about $" + fmt(m * 100) + ".", ["The weekly sales when the store opened were $" + fmt(m * 100) + ".", "Each month, the predicted weekly sales increase by about $" + b * 100 + ".", "The store's sales doubled every " + fmt(m) + " months."],
      ["The slope is the predicted change in y for each 1-unit increase in x.", "y is in hundreds of dollars, so " + fmt(m) + " means about $" + fmt(m * 100) + " per month."]);
    var a0 = ri(2, 8) * 10, g = pick([2, 3]);
    return mcT("x: 0, 1, 2, 3\ny: " + [0, 1, 2, 3].map(function (t) { return a0 * Math.pow(g, t); }).join(", ") + "\n\nWhich equation models the relationship in the table?", "y = " + a0 + "(" + g + ")ˣ",
      ["y = " + (a0 * (g - 1)) + "x + " + a0, "y = " + g + "(" + a0 + ")ˣ", "y = " + a0 + "x^" + g],
      ["Each y is " + g + " times the previous one: equal ratios → exponential.", "Starting value (x = 0) is " + a0 + ", so y = " + a0 + "(" + g + ")ˣ."]);
  });

  sk("prob", "psda", "Probability and conditional probability", "Ehtimollik va shartli ehtimollik", [
    ["P(event) = favorable outcomes ÷ total outcomes.", "Ehtimollik = qulay ÷ jami."],
    ["Conditional: P(A given B) = (count in both A and B) ÷ (count in B). Only the B row/column is the total.", "Shartli ehtimollikda maxraj — faqat shart guruhi."],
    ["Read the two-way table carefully: 'given' tells you which total to use.", "«given» — qaysi jami ishlatilishini bildiradi."]
  ], function (l) {
    if (l === 0) { var r = ri(2, 9), b = ri(2, 9), g = ri(1, 9), t = r + b + g;
      return mc("A bag contains " + r + " red, " + b + " blue, and " + g + " green marbles. If one marble is chosen at random, what is the probability that it is blue?", frac(b, t), [frac(b, r + g), frac(r, t), frac(1, 3)],
        ["Total: " + t + " marbles.", "P(blue) = " + b + "/" + t + (gcd(b, t) > 1 ? " = " + frac(b, t) : "") + "."]); }
    var a = ri(5, 30), bb = ri(5, 30), c = ri(5, 30), d = ri(5, 30);
    var tbl = "            Plays sport | No sport\n  Grade 10:      " + a + "      |    " + bb + "\n  Grade 11:      " + c + "      |    " + d;
    if (l === 1) return mc(tbl + "\n\nThe table shows students surveyed at a school. If a student is chosen at random from Grade 11, what is the probability that the student plays a sport?", frac(c, c + d), [frac(c, a + bb + c + d), frac(c, a + c), frac(d, c + d)],
      ["Given Grade 11 → total is " + c + " + " + d + " = " + (c + d) + ".", "P = " + c + "/" + (c + d) + (gcd(c, c + d) > 1 ? " = " + frac(c, c + d) : "") + "."]);
    return mc(tbl + "\n\nA student who plays a sport is chosen at random. What is the probability that the student is in Grade 10?", frac(a, a + c), [frac(a, a + bb), frac(a, a + bb + c + d), frac(c, a + c)],
      ["Given 'plays a sport' → total is " + a + " + " + c + " = " + (a + c) + ".", "P(Grade 10) = " + a + "/" + (a + c) + (gcd(a, a + c) > 1 ? " = " + frac(a, a + c) : "") + "."]);
  });

  sk("infer", "psda", "Inference from sample statistics and margin of error", "Tanlanma bo'yicha xulosa va xatolik chegarasi", [
    ["A random sample's proportion estimates the population proportion: estimate = proportion × population.", "Tasodifiy tanlanma butun aholini taxmin qiladi."],
    ["Estimate ± margin of error gives a plausible interval for the true value.", "Taxmin ± xatolik — ishonchli oraliq."],
    ["Larger samples → smaller margin of error. Results apply only to the population that was sampled.", "Tanlanma katta — xatolik kichik."]
  ], function (l) {
    if (l === 0) { var n = pick([50, 80, 100, 200]), yes = ri(5, n / 2), N = pick([1000, 2000, 5000]);
      return mc("In a random sample of " + n + " students from a school of " + N + ", " + yes + " said they walk to school. Based on the sample, about how many students in the whole school walk to school?", yes / n * N, [yes, yes * 10, N - yes / n * N],
        ["Sample proportion: " + yes + "/" + n + ".", "Estimate: (" + yes + "/" + n + ") × " + N + " = " + fmt(yes / n * N) + "."]); }
    if (l === 1) { var est = ri(30, 70), moe = ri(2, 6);
      return mcT("A survey of a random sample estimates that " + est + "% of adults in a city own a bicycle, with a margin of error of " + moe + "%. Which is the most appropriate conclusion?",
        "It is plausible that between " + (est - moe) + "% and " + (est + moe) + "% of adults in the city own a bicycle.",
        ["Exactly " + est + "% of adults in the city own a bicycle.", "Between " + (est - moe) + "% and " + (est + moe) + "% of adults in the whole country own a bicycle.", "At most " + moe + "% of adults in the city own a bicycle."],
        ["The interval is estimate ± margin: " + (est - moe) + "% to " + (est + moe) + "%.", "It describes the sampled population (this city), and is a plausible range, not an exact value."]); }
    return mcT("Two researchers each take a random sample from the same population to estimate a mean. Researcher A uses 400 people; researcher B uses 100 people. Which is most likely true?",
      "Researcher A's estimate has a smaller margin of error.", ["Researcher B's estimate has a smaller margin of error.", "Both margins of error are equal.", "Researcher A's sample cannot be used to estimate the mean."],
      ["Larger random samples vary less from sample to sample.", "So the larger sample (A) gives a smaller margin of error."]);
  });

  sk("claims", "psda", "Evaluating statistical claims: observational studies and experiments", "Statistik da'volarni baholash", [
    ["Cause and effect needs an experiment with RANDOM ASSIGNMENT to groups.", "Sabab-oqibat — faqat tasodifiy taqsimlangan tajribada."],
    ["Generalizing to a population needs a RANDOM SAMPLE from that population.", "Umumlashtirish — tasodifiy tanlanma kerak."],
    ["Observational studies show association, not causation.", "Kuzatuv faqat bog'liqlikni ko'rsatadi."]
  ], function (l) {
    var t = pick([["a new study app", "test scores"], ["a vitamin supplement", "energy levels"], ["a fertilizer", "plant growth"]]);
    if (l === 0) return mcT("Which type of study is needed to conclude that " + t[0] + " CAUSES an increase in " + t[1] + "?", "An experiment with random assignment of subjects to treatment and control groups.",
      ["A survey asking people about " + t[1] + ".", "An observational study of people who already use " + t[0] + ".", "A study of one volunteer over many years."],
      ["Causation requires random assignment, which balances other factors between groups."]);
    if (l === 1) return mcT("Researchers randomly selected 300 students from a large city and found that students who sleep more tend to have higher grades. Which conclusion is best supported?",
      "In this city, students who sleep more tend to have higher grades.", ["Sleeping more causes higher grades.", "Students everywhere who sleep more get higher grades.", "Higher grades cause students to sleep more."],
      ["Random sampling allows generalizing to the city's students.", "No random assignment → association only, not causation."]);
    return mcT("Volunteers were randomly assigned to use " + t[0] + " or not, and those using it showed greater " + t[1] + ". Which conclusion is appropriate?",
      t[0].charAt(0).toUpperCase() + t[0].slice(1) + " likely causes greater " + t[1] + " for people similar to the volunteers.",
      [t[0].charAt(0).toUpperCase() + t[0].slice(1) + " causes greater " + t[1] + " for everyone in the country.", "No conclusion about cause can be made.", "The results apply to the whole population because the sample was large."],
      ["Random assignment → a cause-and-effect conclusion is allowed.", "Volunteers are not a random sample → generalize only to similar people."]);
  });

  /* ===================== GEOMETRY & TRIG ===================== */
  sk("area", "geo", "Area and volume", "Yuza va hajm", [
    ["Rectangle A = lw, triangle A = ½bh, circle A = πr².", "Yuza formulalari (testda ma'lumotnoma beriladi)."],
    ["Prism V = lwh, cylinder V = πr²h, cone V = ⅓πr²h, sphere V = ⁴⁄₃πr³.", "Hajm formulalari."],
    ["Scaling lengths by k multiplies area by k² and volume by k³.", "O'lchamlar k marta — yuza k², hajm k³ marta."]
  ], function (l) {
    if (l === 0) { var a = ri(2, 12), b = ri(2, 12), c = ri(2, 10);
      return mc("A rectangular box has a length of " + a + " cm, a width of " + b + " cm, and a height of " + c + " cm. What is the volume of the box, in cubic centimeters?", a * b * c, [a + b + c, 2 * (a * b + b * c + a * c), a * b],
        ["V = l·w·h = " + a + "·" + b + "·" + c + " = " + (a * b * c) + " cm³."]); }
    if (l === 1) { var r = ri(2, 9), h = ri(2, 12);
      return mc("A cylinder has a radius of " + r + " inches and a height of " + h + " inches. What is the volume of the cylinder, in cubic inches?", (r * r * h) + "π", [(2 * r * h) + "π", (r * h) + "π", (r * r * h * 2) + "π"],
        ["V = πr²h = π·" + r + "²·" + h + " = " + (r * r * h) + "π."]); }
    var k = ri(2, 4), V = ri(3, 20);
    return spr("A solid has a volume of " + V + " cubic units. Each linear dimension of the solid is multiplied by " + k + " to form a similar solid. What is the volume of the new solid, in cubic units?", V * k * k * k,
      ["Volume scales by k³ = " + k + "³ = " + (k * k * k) + ".", "New volume: " + V + " × " + (k * k * k) + " = " + (V * k * k * k) + "."]);
  });

  sk("lines", "geo", "Lines, angles, and triangles", "To'g'ri chiziqlar, burchaklar, uchburchaklar", [
    ["Angles in a triangle sum to 180°; angles on a straight line sum to 180°.", "Uchburchak burchaklari yig'indisi 180°."],
    ["Parallel lines cut by a transversal: alternate interior angles are equal; same-side interior angles sum to 180°.", "Parallel chiziqlar va kesuvchi."],
    ["Similar triangles have proportional sides: a/a′ = b/b′ = c/c′.", "O'xshash uchburchaklar tomonlari proporsional."]
  ], function (l) {
    if (l === 0) { var A = ri(25, 85), B = ri(25, 180 - A - 15);
      return mc("In triangle ABC, the measure of angle A is " + A + "° and the measure of angle B is " + B + "°. What is the measure of angle C, in degrees?", 180 - A - B, [180 - A, A + B, 90 - A],
        ["A + B + C = 180°.", "C = 180 − " + A + " − " + B + " = " + (180 - A - B) + "°."]); }
    if (l === 1) { var x = ri(30, 150); if (x === 90) x = 70;
      if (Math.random() < .5) return mc("Two parallel lines are cut by a transversal. One of the angles formed measures " + x + "°. What is the measure of a same-side interior angle paired with it, in degrees?", 180 - x, [x, 90 - x / 2, 360 - x],
        ["Same-side interior angles are supplementary.", "180 − " + x + " = " + (180 - x) + "°."]);
      var a1 = ri(25, 70), a2 = ri(25, 70);
      return spr("In a triangle, two interior angles measure " + a1 + "° and " + a2 + "°. What is the measure, in degrees, of the exterior angle at the third vertex?", a1 + a2,
        ["The exterior angle equals the sum of the two remote interior angles.", a1 + " + " + a2 + " = " + (a1 + a2) + "°."]); }
    var s1 = ri(3, 9), k = pick([1.5, 2, 2.5, 3]), s2 = ri(4, 12);
    return mc("Triangle PQR is similar to triangle XYZ, with P, Q, R corresponding to X, Y, Z. If PQ = " + s1 + ", XY = " + fmt(s1 * k) + ", and QR = " + s2 + ", what is the length of YZ?", s2 * k, [s2 + s1 * k - s1, s2 / k, s1 * k],
      ["Scale factor: XY/PQ = " + fmt(s1 * k) + "/" + s1 + " = " + fmt(k) + ".", "YZ = " + s2 + " × " + fmt(k) + " = " + fmt(s2 * k) + "."]);
  });

  sk("trig", "geo", "Right triangles and trigonometry", "To'g'ri burchakli uchburchak va trigonometriya", [
    ["Pythagorean theorem: a² + b² = c². Common triples: 3-4-5, 5-12-13, 8-15-17, 7-24-25.", "Pifagor teoremasi."],
    ["SOH-CAH-TOA: sin = opposite/hypotenuse, cos = adjacent/hypotenuse, tan = opposite/adjacent.", "Trigonometrik nisbatlar."],
    ["sin x° = cos(90 − x)°. Special triangles: 45-45-90 (1 : 1 : √2), 30-60-90 (1 : √3 : 2).", "Maxsus uchburchaklar."]
  ], function (l) {
    var T = pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29]]), k = l === 0 ? ri(1, 4) : 1;
    if (l === 0) return mc("A right triangle has legs of lengths " + T[0] * k + " and " + T[1] * k + ". What is the length of the hypotenuse?", T[2] * k, [T[0] * k + T[1] * k, T[2] * k + 1, T[1] * k + 1],
      ["c² = " + T[0] * k + "² + " + T[1] * k + "² = " + (T[2] * k) * (T[2] * k) + ".", "c = " + T[2] * k + "."]);
    if (l === 1) return mc("In right triangle ABC, angle C is the right angle, BC = " + T[0] + ", AC = " + T[1] + ", and AB = " + T[2] + ". What is sin A?", frac(T[0], T[2]), [frac(T[1], T[2]), frac(T[0], T[1]), frac(T[2], T[0])],
      ["The side opposite angle A is BC = " + T[0] + "; hypotenuse AB = " + T[2] + ".", "sin A = " + T[0] + "/" + T[2] + "."]);
    if (Math.random() < .5) { var x = ri(12, 78);
      return spr("In a right triangle, sin(" + x + "°) = cos(k°). If 0 < k < 90, what is the value of k?", 90 - x, ["sin x° = cos(90 − x)° for complementary angles.", "k = 90 − " + x + " = " + (90 - x) + "."]); }
    var hyp = 2 * ri(2, 9);
    return mc("In a 30°-60°-90° triangle, the hypotenuse has length " + hyp + ". What is the length of the side opposite the 60° angle?", (hyp / 2) + "√3", [hyp / 2, hyp + "√3", (hyp / 2) + "√2"],
      ["Sides are in ratio 1 : √3 : 2 (opposite 30°, 60°, 90°).", "Short leg = " + hyp / 2 + ", so the long leg = " + hyp / 2 + "√3."]);
  });

  sk("circ", "geo", "Circles", "Aylanalar", [
    ["Circumference C = 2πr, area A = πr².", "Aylana uzunligi va doira yuzi."],
    ["Arc length = (central angle / 360°)·2πr; sector area = (angle / 360°)·πr². 360° = 2π radians.", "Yoy uzunligi va sektor yuzi."],
    ["Circle equation (x − h)² + (y − k)² = r². Complete the square to find the center and radius.", "Aylana tenglamasi; to'la kvadrat ajratish."]
  ], function (l) {
    var r = ri(2, 12);
    if (l === 0) { if (Math.random() < .5) return mc("A circle has a radius of " + r + ". What is the area of the circle?", (r * r) + "π", [(2 * r) + "π", (r * r * 2) + "π", r + "π"], ["A = πr² = π·" + r + "² = " + (r * r) + "π."]);
      return mc("A circle has a diameter of " + 2 * r + ". What is the circumference of the circle?", (2 * r) + "π", [(r * r) + "π", r + "π", (4 * r) + "π"], ["C = πd = " + 2 * r + "π."]); }
    if (l === 1) { var ang = pick([30, 45, 60, 90, 120, 150, 180, 240, 270]), num = ang * 2 * r, g = gcd(num, 360);
      var arc = piQ(num, 360);
      return mc("In a circle with radius " + r + ", a central angle measures " + ang + "°. What is the length of the arc intercepted by the angle?", arc,
        [piQ(ang * r * r, 360), piQ(2 * r, 1), piQ(ang * r, 180 * 4)],
        ["Arc = (" + ang + "/360)·2π·" + r + ".", "= " + arc + "."]); }
    var h = nz(-6, 6), k = nz(-6, 6), F = h * h + k * k - r * r;
    return mc("x²" + sg(-2 * h) + "x + y²" + sg(-2 * k) + "y" + (F === 0 ? "" : sg(F)) + " = 0\n\nThe equation above defines a circle in the xy-plane. What is the radius of the circle?", r, [r * r, Math.abs(F) || r + 2, Math.abs(h) + Math.abs(k)],
      ["Complete the squares: (x" + sg(-h) + ")² + (y" + sg(-k) + ")² = " + fmt(h * h) + " + " + fmt(k * k) + sg(-F) + " = " + (r * r) + ".", "r = √" + (r * r) + " = " + r + "."]);
  });

  var order = ["lin1", "linfun", "lin2", "sys", "ineq", "equiv", "nonlin", "nlfun", "ratio", "pct", "data1", "data2", "prob", "infer", "claims", "area", "lines", "trig", "circ"];
  var skills = order.map(function (id) { return S[id]; });
  function gen(id, l) {
    for (var t = 0; t < 8; t++) {
      try { var q = S[id].gen(l); if (q && q.ans != null && !/NaN|undefined|Infinity/.test(q.q + q.ans + (q.ch || []).join())) { q.skill = id; q.level = l; return q; } } catch (e) {}
    }
    return null;
  }
  // Javobni tekshirish (SPR: kasr va o'nli kasrni teng deb qabul qiladi)
  function num(s) { s = String(s).replace(/−/g, "-").replace(/\s/g, "").replace(",", "."); var m = s.match(/^(-?\d+(?:\.\d+)?)\/(\d+(?:\.\d+)?)$/); if (m) return +m[1] / +m[2]; return s === "" ? NaN : +s; }
  function check(q, v) { if (q.type === "mc") return v === q.ans; var a = num(q.ans), b = num(v); return isFinite(a) && isFinite(b) ? Math.abs(a - b) < 0.006 : String(v).trim() === q.ans; }
  window.SAT_KURS = { units: units, skills: skills, byId: S, gen: gen, check: check, LV: ["Foundations", "Medium", "Advanced"] };
})();
