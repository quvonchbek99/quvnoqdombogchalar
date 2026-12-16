/*! Kuvonch Academy — «Pogorelov · Geometriya 7–11» chizmalari (pogorelov.html)
 * Hammasi koddan chiziladi (SVG), nuqtalar formula bilan hisoblanadi, darslikdan rasm olinmagan.
 * Fazoviy jismlar — ortogonal proyeksiya: ko'rinmas qirralar yoq normaliga qarab o'zi punktir bo'ladi. ES5. */
(function () {
  "use strict";
  var R = Math.PI / 180;
  function n(x) { return Math.round(x * 10) / 10; }
  function add(a, b) { return [a[0] + b[0], a[1] + b[1]]; }
  function sub(a, b) { return [a[0] - b[0], a[1] - b[1]]; }
  function mul(a, k) { return [a[0] * k, a[1] * k]; }
  function len(a) { return Math.sqrt(a[0] * a[0] + a[1] * a[1]); }
  function unit(a) { var l = len(a) || 1; return [a[0] / l, a[1] / l]; }
  function mid(a, b, k) { k = k === undefined ? 0.5 : k; return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]; }
  function foot(p, a, b) { var d = sub(b, a), v = sub(p, a), k = (d[0] * v[0] + d[1] * v[1]) / (d[0] * d[0] + d[1] * d[1]); return add(a, mul(d, k)); }
  function pol(c, r, deg) { return [c[0] + r * Math.cos(deg * R), c[1] - r * Math.sin(deg * R)]; }
  function meet(a, b, c, d) { var r = sub(b, a), s = sub(d, c), q = r[0] * s[1] - r[1] * s[0], e = sub(c, a); return add(a, mul(r, (e[0] * s[1] - e[1] * s[0]) / q)); }

  /* ---- chizish vositasi ---- */
  function Fig(w, h) { this.w = w; this.h = h; this.a = []; this.b = []; }
  Fig.prototype = {
    l: function (p, q, c) { this.a.push('<line x1="' + n(p[0]) + '" y1="' + n(p[1]) + '" x2="' + n(q[0]) + '" y2="' + n(q[1]) + '" class="' + (c || "s") + '"/>'); return this; },
    g: function (ps, c) { this.a.push('<polygon points="' + ps.map(function (p) { return n(p[0]) + "," + n(p[1]); }).join(" ") + '" class="' + (c || "s f") + '"/>'); return this; },
    pl: function (ps, c) { this.a.push('<polyline points="' + ps.map(function (p) { return n(p[0]) + "," + n(p[1]); }).join(" ") + '" class="' + (c || "s") + '"/>'); return this; },
    c: function (o, r, c) { this.a.push('<circle cx="' + n(o[0]) + '" cy="' + n(o[1]) + '" r="' + n(r) + '" class="' + (c || "s f") + '"/>'); return this; },
    path: function (d, c) { this.a.push('<path d="' + d + '" class="' + (c || "s") + '"/>'); return this; },
    dot: function () { for (var i = 0; i < arguments.length; i++) this.b.push('<circle cx="' + n(arguments[i][0]) + '" cy="' + n(arguments[i][1]) + '" r="3.4" class="dot"/>'); return this; },
    t: function (s, p, dx, dy, c) { this.b.push('<text x="' + n(p[0] + (dx || 0)) + '" y="' + n(p[1] + (dy || 0) + 5) + '" class="' + (c || "lb") + '">' + s + "</text>"); return this; },
    // nuqta nomi: markazdan (o) tashqariga suriladi
    nm: function (s, p, o, d) { var u = unit(sub(p, o)); return this.t(s, p, u[0] * (d || 15), u[1] * (d || 15)); },
    // burchak yoyi
    an: function (v, p, q, r, c) {
      var a = unit(sub(p, v)), b = unit(sub(q, v)), s = add(v, mul(a, r)), e = add(v, mul(b, r)), cr = a[0] * b[1] - a[1] * b[0];
      return this.path("M" + n(s[0]) + " " + n(s[1]) + "A" + r + " " + r + " 0 0 " + (cr > 0 ? 1 : 0) + " " + n(e[0]) + " " + n(e[1]), c || "an");
    },
    anf: function (v, p, q, r, c) {
      var a = unit(sub(p, v)), b = unit(sub(q, v)), s = add(v, mul(a, r)), e = add(v, mul(b, r)), cr = a[0] * b[1] - a[1] * b[0];
      return this.path("M" + n(v[0]) + " " + n(v[1]) + "L" + n(s[0]) + " " + n(s[1]) + "A" + r + " " + r + " 0 0 " + (cr > 0 ? 1 : 0) + " " + n(e[0]) + " " + n(e[1]) + "Z", c || "anf");
    },
    ra: function (v, p, q, r) { r = r || 11; var a = mul(unit(sub(p, v)), r), b = mul(unit(sub(q, v)), r); return this.pl([add(v, a), add(add(v, a), b), add(v, b)], "an"); },
    tk: function (p, q, k) { // teng kesma belgisi
      var u = unit(sub(q, p)), m = mid(p, q), N = [-u[1] * 6, u[0] * 6];
      for (var i = 0; i < (k || 1); i++) { var o = add(m, mul(u, (i - ((k || 1) - 1) / 2) * 5)); this.l(add(o, N), sub(o, N), "tk"); }
      return this;
    },
    ar: function (p, q, c) { // strelka
      var u = unit(sub(q, p)), N = [-u[1], u[0]], b = sub(q, mul(u, 11));
      this.l(p, b, c || "v"); this.a.push('<polygon points="' + [q, add(b, mul(N, 5)), sub(b, mul(N, 5))].map(function (z) { return n(z[0]) + "," + n(z[1]); }).join(" ") + '" class="' + (c || "v").split(" ").pop() + 'h"/>'); return this;
    },
    ext: function (p, q, e, c) { var u = mul(unit(sub(q, p)), e); return this.l(sub(p, u), add(q, u), c); },
    // gorizontal doiraning ellipsi: orqa yarmi punktir
    el: function (o, rx, ry, c, full) {
      c = c || "s"; var A = n(o[0] - rx) + " " + n(o[1]), B = n(o[0] + rx) + " " + n(o[1]), r = "A" + n(rx) + " " + n(ry) + " 0 0 ";
      this.path("M" + A + r + "0 " + B, c); return this.path("M" + A + r + "1 " + B, full ? c : c + " d");
    },
    ef: function (o, rx, ry, c) { this.a.push('<ellipse cx="' + n(o[0]) + '" cy="' + n(o[1]) + '" rx="' + n(rx) + '" ry="' + n(ry) + '" class="' + (c || "f") + '"/>'); return this; },
    out: function (alt) { return '<svg viewBox="0 0 ' + this.w + " " + this.h + '" role="img" aria-label="' + alt.replace(/<[^>]*>|"/g, "") + '">' + this.a.join("") + this.b.join("") + "</svg>"; }
  };

  /* ---- fazo ---- */
  // az — burilish, el — yuqoridan qarash burchagi; x o'ngga, y ichkariga, z yuqoriga
  function Cam(ox, oy, s, az, el) {
    var ca = Math.cos(az * R), sa = Math.sin(az * R), ce = Math.cos(el * R), se = Math.sin(el * R);
    var f = function (x, y, z) { if (x.length) { z = x[2]; y = x[1]; x = x[0]; } return [ox + s * (x * ca - y * sa), oy - s * (z * ce + (x * sa + y * ca) * se)]; };
    f.v = [-sa * ce, -ca * ce, se]; f.s = s; f.se = se; return f;
  }
  function v3(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
  function cr3(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function dt(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  // qavariq ko'pyoq: yoqlarini nuqtalaridan o'zi topadi
  function hull(V) {
    var F = {}, i, j, k, m, N = V.length;
    for (i = 0; i < N; i++) for (j = i + 1; j < N; j++) for (k = j + 1; k < N; k++) {
      var nn = cr3(v3(V[j], V[i]), v3(V[k], V[i])), L = Math.sqrt(dt(nn, nn)); if (L < 1e-9) continue;
      var pos = 0, neg = 0, on = [];
      for (m = 0; m < N; m++) { var q = dt(nn, v3(V[m], V[i])) / L; if (q > 1e-6) pos++; else if (q < -1e-6) neg++; else on.push(m); }
      if (pos && neg) continue;
      var key = on.join(","); if (!F[key]) F[key] = { on: on, n: pos ? [-nn[0], -nn[1], -nn[2]] : nn };
    }
    return Object.keys(F).map(function (k) { return F[k]; });
  }
  Fig.prototype.poly = function (cam, V, c, fill) {
    var F = hull(V), E = {}, me = this;
    F.forEach(function (f) { f.vis = dt(f.n, cam.v) > 1e-6; });
    for (var i = 0; i < F.length; i++) for (var j = i + 1; j < F.length; j++) {
      var com = F[i].on.filter(function (x) { return F[j].on.indexOf(x) > -1; });
      if (com.length === 2) E[com.join()] = [com, F[i].vis || F[j].vis];
    }
    if (fill !== false) F.forEach(function (f) { // ko'rinadigan yoqlarni bo'yash
      if (!f.vis) return; var P = f.on.map(function (x) { return cam(V[x]); }), o = mul(P.reduce(add, [0, 0]), 1 / P.length);
      P.sort(function (a, b) { return Math.atan2(a[1] - o[1], a[0] - o[0]) - Math.atan2(b[1] - o[1], b[0] - o[0]); }); me.g(P, "f2");
    });
    [false, true].forEach(function (vis) { Object.keys(E).forEach(function (k) { var e = E[k]; if (e[1] === vis) me.l(cam(V[e[0][0]]), cam(V[e[0][1]]), vis ? (c || "s") : "s d"); }); });
    return this;
  };
  function box(a, b, c) { return [[0, 0, 0], [a, 0, 0], [a, b, 0], [0, b, 0], [0, 0, c], [a, 0, c], [a, b, c], [0, b, c]]; }
  function ring(k, r, z, a0) { var o = []; for (var i = 0; i < k; i++) o.push([r * Math.cos((a0 || 0) * R + 2 * Math.PI * i / k), r * Math.sin((a0 || 0) * R + 2 * Math.PI * i / k), z]); return o; }
  Fig.prototype.plane = function (cam, P, nm, at) { this.g(P.map(function (p) { return cam(p); }), "pl"); if (nm) this.t(nm, cam(at || P[0]), 0, 0, "lb gk"); return this; };

  var C = {}, G = function (w, h) { return new Fig(w, h); };
  function put(id, cap, fn) { (C[id] = C[id] || []).push({ c: cap, f: fn }); }

  /* ==================== 7-sinf ==================== */
  put("p1", "Nuqta, to'g'ri chiziq, kesma va nur", function () {
    var f = G(340, 210);
    f.l([20, 40], [320, 40]).dot([90, 40], [230, 40]).t("A", [90, 40], 0, -16).t("B", [230, 40], 0, -16).t("a", [310, 40], 0, -14, "lb it");
    f.l([60, 105], [210, 105], "s k").dot([60, 105], [140, 105], [210, 105]).t("C", [60, 105], 0, -16).t("M", [140, 105], 0, -16).t("D", [210, 105], 0, -16).t("kesma CD = CM + MD", [275, 130], -40, 0, "sm");
    f.ar([60, 175], [300, 175], "v").dot([60, 175]).t("O", [60, 175], 0, -16).t("nur", [270, 175], 0, -16, "sm"); return f;
  });
  put("p1", "∠(ab) = ∠(ac) + ∠(cb)", function () {
    var f = G(300, 210), O = [50, 180], A = pol(O, 225, 0), B = pol(O, 180, 68), K = pol(O, 210, 30);
    f.anf(O, A, K, 46).anf(O, K, B, 36, "anf b").ar(O, A, "s").ar(O, B, "s").ar(O, K, "s").dot(O).t("O", O, -14, 8).t("a", A, -6, -15, "lb it").t("b", B, 16, 6, "lb it").t("c", K, -2, -16, "lb it"); return f;
  });
  put("p2", "Qo'shni burchaklar: α + β = 180°", function () {
    var f = G(320, 180), O = [150, 145], K = pol(O, 130, 55);
    f.anf(O, [300, 145], K, 34).anf(O, K, [10, 145], 26, "anf b").l([15, 145], [305, 145]).l(O, K).dot(O).t("O", O, 0, 18).t("α", pol(O, 50, 27), 0, 0, "lb gk").t("β", pol(O, 42, 118), 0, 0, "lb gk"); return f;
  });
  put("p2", "Vertikal burchaklar teng; qo'shnilari uchun α + β = 180°", function () {
    var f = G(320, 180), O = [160, 92], a = pol(O, 140, 17), b = pol(O, 140, 197), c = pol(O, 92, 128), d = pol(O, 92, 308);
    f.anf(O, a, c, 26, "anf b").anf(O, b, d, 26, "anf b").anf(O, c, b, 34).anf(O, d, a, 34).l(a, b).l(c, d).dot(O).t("α", pol(O, 50, 162), 0, 0, "lb gk").t("α", pol(O, 50, 342), 0, 0, "lb gk").t("β", pol(O, 42, 72), 0, 0, "lb gk").t("β", pol(O, 42, 252), 0, 0, "lb gk"); return f;
  });
  function tri(f, A, B, K, nm) { var o = mul(add(add(A, B), K), 1 / 3); f.g([A, B, K]); f.nm(nm[0], A, o).nm(nm[1], B, o).nm(nm[2], K, o); return f; }
  put("p3", "Birinchi alomat (TBT): ikki tomon va orasidagi burchak", function () {
    var f = G(360, 170);
    [[25, "ABC"], [208, "DEF"]].forEach(function (z) { var A = [z[0], 135], B = [z[0] + 125, 135], K = [z[0] + 42, 35]; f.anf(A, B, K, 24); tri(f, A, B, K, z[1]).tk(A, B, 1).tk(A, K, 2); }); return f;
  });
  put("p3", "BTB alomati (chapda) va TTT alomati (o'ngda)", function () {
    var f = G(360, 170), A = [25, 135], B = [150, 135], K = [70, 35]; f.anf(A, B, K, 22).anf(B, A, K, 22, "anf b"); tri(f, A, B, K, "ABC").tk(A, B, 1);
    A = [208, 135]; B = [333, 135]; K = [253, 35]; tri(f, A, B, K, "DEF").tk(A, B, 1).tk(A, K, 2).tk(K, B, 3); return f;
  });
  put("p3", "Teng yonli uchburchak: CD — mediana, balandlik va bissektrisa", function () {
    var f = G(260, 220), A = [50, 180], B = [210, 180], K = [130, 35], D = [130, 180];
    f.an(K, A, D, 30).an(K, D, B, 34); tri(f, A, B, K, "ABC").l(K, D, "s k").tk(A, K, 2).tk(B, K, 2).tk(A, D, 1).tk(D, B, 1).ra(D, B, K).anf(A, B, K, 22).anf(B, A, K, 22).t("D", D, 0, 17); return f;
  });
  put("p3", "Umumiy uchburchakda: CH — balandlik, CL — bissektrisa, CM — mediana", function () {
    var f = G(320, 210), A = [30, 170], B = [295, 170], K = [105, 35], H = foot(K, A, B), M = mid(A, B), a = len(sub(K, A)), b = len(sub(K, B)), L = mid(A, B, a / (a + b));
    tri(f, A, B, K, "ABC").l(K, H, "s k").l(K, L, "s k2").l(K, M, "s k3").ra(H, B, K).tk(A, M).tk(M, B).t("H", H, 0, 17).t("L", L, 0, 17).t("M", M, 0, 17); return f;
  });
  put("p4", "a ∥ b va c kesuvchi: 1 = 2 (ichki almashinuvchi), 1 + 3 = 180° (ichki bir tomonli)", function () {
    var f = G(320, 210), P = [185, 60], Q = [125, 150];
    f.anf(P, [20, 60], Q, 26).anf(Q, [300, 150], P, 26).anf(Q, [20, 150], P, 20, "anf b").l([20, 60], [300, 60]).l([20, 150], [300, 150]).ext(P, Q, 50).dot(P, Q).t("a", [292, 60], 0, -14, "lb it").t("b", [292, 150], 0, -14, "lb it").t("c", [214, 18], 14, 0, "lb it")
      .t("1", pol(P, 40, 208), 0, 0, "lb gk").t("2", pol(Q, 40, 28), 0, 0, "lb gk").t("3", pol(Q, 34, 118), 0, 0, "lb gk"); return f;
  });
  put("p4", "Burchaklar yig'indisi: C orqali AB ga parallel o'tkazamiz", function () {
    var f = G(320, 200), A = [40, 165], B = [280, 165], K = [125, 45];
    f.anf(A, B, K, 28).anf(K, [20, 45], A, 28).anf(B, A, K, 34, "anf b").anf(K, B, [300, 45], 34, "anf b").l([20, 45], [300, 45], "s d"); f.g([A, B, K]).t("A", A, -14, 6).t("B", B, 14, 6).t("C", K, 0, -16)
      .t("α", pol(A, 42, 27), 0, 0, "lb gk").t("α", pol(K, 42, 207), -2, 0, "lb gk").t("β", pol(B, 50, 161), 0, 0, "lb gk").t("β", pol(K, 50, -19), 2, 0, "lb gk").t("γ", K, -2, 28, "lb gk"); return f;
  });
  put("p4", "Tashqi burchak: ∠BCD = ∠A + ∠B", function () {
    var f = G(320, 190), A = [30, 150], K = [195, 150], B = [110, 35];
    f.anf(K, B, [310, 150], 30).anf(A, K, B, 26, "anf b").anf(B, A, K, 24, "anf b").l(K, [305, 150]); f.g([A, K, B]).t("A", A, -8, 17).t("C", K, 0, 18).t("B", B, 0, -15).t("D", [300, 150], 0, 18); return f;
  });
  put("p4", "∠A = 30°, ∠C = 90°: BC = AB : 2", function () {
    var f = G(300, 190), A = [25, 160], K = [235, 160], B = [235, 160 - 210 * Math.tan(30 * R)];
    f.anf(A, K, B, 44); f.g([A, K, B]).ra(K, A, B).t("A", A, -12, 4).t("C", K, 15, 4).t("B", B, 13, -8).t("30°", pol(A, 66, 13), 0, 0, "sm").t("c", mid(A, B), -8, -16, "lb it").t("c/2", mid(K, B), 24, 0, "lb it"); return f;
  });
  put("p5", "Radius, diametr, vatar va urinma", function () {
    var f = G(300, 240), O = [140, 120], r = 85, T = pol(O, r, 35), d = [Math.sin(35 * R), Math.cos(35 * R)];
    f.c(O, r).l(pol(O, r, 180), pol(O, r, 0)).l(O, T, "s k").l(pol(O, r, 215), pol(O, r, 300), "s k2").l(sub(T, mul(d, 80)), add(T, mul(d, 90)), "s k3").ra(T, O, add(T, d)).dot(O, T).t("O", O, 0, 17).t("R", mid(O, T), -8, -11, "lb it").t("D = 2R", mid(O, pol(O, r, 180)), 0, -12, "sm").t("vatar", mid(pol(O, r, 215), pol(O, r, 300)), 14, -13, "sm").t("T", T, 15, 0).t("urinma", add(T, mul(d, 78)), -6, 14, "sm"); return f;
  });
  function circum(A, B, K) { var m = mid(A, B), p = mid(A, K), d = sub(B, A), e = sub(K, A); return meet(m, add(m, [-d[1], d[0]]), p, add(p, [-e[1], e[0]])); }
  put("p5", "Tashqi chizilgan aylana: markaz — o'rta perpendikulyarlar kesishmasi", function () {
    var f = G(280, 250), A = [55, 185], B = [225, 185], K = [105, 40], O = circum(A, B, K);
    f.c(O, len(sub(O, A)), "s"); tri(f, A, B, K, "ABC"); [[A, B, 1], [B, K, 2], [A, K, 3]].forEach(function (z) { var m = mid(z[0], z[1]); f.l(O, add(m, mul(unit(sub(m, O)), 22)), "s k d").ra(m, O, z[0], 9); f.tk(z[0], m, z[2]); f.tk(m, z[1], z[2]); });
    f.dot(O).t("O", O, 16, 12); return f;
  });
  put("p5", "Ichki chizilgan aylana: markaz — bissektrisalar kesishmasi", function () {
    var f = G(290, 220), A = [25, 185], B = [265, 185], K = [95, 35], a = len(sub(B, K)), b = len(sub(A, K)), c = len(sub(A, B)), I = mul(add(add(mul(A, a), mul(B, b)), mul(K, c)), 1 / (a + b + c)), H = foot(I, A, B);
    tri(f, A, B, K, "ABC"); f.c(I, H[1] - I[1], "s k2").l(A, I, "s k d").l(B, I, "s k d").l(K, I, "s k d").l(I, H).ra(H, B, I, 9).dot(I).t("O", I, 12, -10).t("r", mid(I, H), 11, 0, "lb it"); return f;
  });
  put("p5", "Burchak bissektrisasini yasash: 1) AB yoyi; 2) A va B dan teng yoylar; 3) OC nur", function () {
    var f = G(300, 210), O = [35, 175], A = pol(O, 120, 0), B = pol(O, 120, 56), K = pol(O, 215, 28);
    f.l(O, [280, 175]).l(O, pol(O, 190, 56)).an(O, A, B, 120, "s k2"); var r = len(sub(K, A)), g = function (c) { var a = Math.atan2(c[1] - K[1], K[0] - c[0]) / R; return [pol(c, r, a - 14), pol(c, r, a + 14)]; };
    [A, B].forEach(function (c) { var e = g(c); f.an(c, e[0], e[1], n(r), "s k3"); }); f.ar(O, pol(O, 250, 28), "s k").dot(O, A, B, K).t("O", O, -13, 6).t("A", A, 4, 18).t("B", B, -10, -12).t("C", K, 8, 18); return f;
  });

  /* ==================== 8-sinf ==================== */
  put("p6", "Parallelogramm: diagonallar O nuqtada teng ikkiga bo'linadi", function () {
    var f = G(320, 190), A = [30, 155], B = [85, 35], K = [290, 35], D = [235, 155], O = mid(A, K);
    f.g([A, B, K, D]).l(A, K).l(B, D).tk(A, O, 1).tk(O, K, 1).tk(B, O, 2).tk(O, D, 2).dot(O).nm("A", A, O).nm("B", B, O).nm("C", K, O).nm("D", D, O).t("O", O, 0, 20); return f;
  });
  put("p6", "To'g'ri to'rtburchak, romb va kvadrat — parallelogrammning maxsus turlari", function () {
    var f = G(360, 150), a = [[15, 115], [15, 40], [120, 40], [120, 115]]; f.g(a).ra(a[0], a[1], a[3]).l(a[0], a[2], "s k").l(a[1], a[3], "s k").t("AC = BD", [67, 136], 0, 0, "sm");
    var o = [190, 77], b = [[145, 77], [190, 22], [235, 77], [190, 132]]; f.g(b).l(b[0], b[2], "s k").l(b[1], b[3], "s k").ra(o, b[2], b[1], 9).tk(b[0], b[1]).tk(b[1], b[2]).tk(b[2], b[3]).tk(b[3], b[0]);
    var c = [[262, 115], [262, 35], [342, 35], [342, 115]], m = [302, 75]; f.g(c).l(c[0], c[2], "s k").l(c[1], c[3], "s k").ra(m, c[2], c[1], 9).ra(c[0], c[1], c[3]).tk(c[0], c[1]).tk(c[1], c[2]).tk(c[2], c[3]).tk(c[3], c[0]); return f;
  });
  put("p6", "Fales teoremasi: OA₁ = A₁A₂ = A₂A₃ bo'lsa, OB₁ = B₁B₂ = B₂B₃", function () {
    var f = G(320, 210), O = [25, 180], i, P = [], Q = []; for (i = 1; i < 4; i++) { P.push(add(O, [78 * i, 0])); Q.push(pol(O, 62 * i, 48)); }
    f.ar(O, [300, 180], "s").ar(O, pol(O, 215, 48), "s"); for (i = 0; i < 3; i++) { f.l(P[i], Q[i], "s k").tk(i ? P[i - 1] : O, P[i], 1).tk(i ? Q[i - 1] : O, Q[i], 2).dot(P[i], Q[i]).t("A" + "₁₂₃"[i], P[i], 0, 18).t("B" + "₁₂₃"[i], Q[i], -16, -8); }
    f.dot(O).t("O", O, -10, 14); return f;
  });
  put("p6", "O'rta chiziqlar: MN = AC : 2 va KL = (AD + BC) : 2", function () {
    var f = G(360, 180), A = [20, 145], B = [60, 35], K = [155, 145], M = mid(A, B), N = mid(B, K);
    f.g([A, B, K]).l(M, N, "s k").tk(A, M).tk(M, B).tk(B, N, 2).tk(N, K, 2).t("A", A, -8, 15).t("B", B, 0, -15).t("C", K, 4, 16).t("M", M, -14, -4).t("N", N, 14, -6);
    A = [190, 145]; B = [225, 45]; var D = [345, 145]; K = [300, 45]; M = mid(A, B); N = mid(K, D); f.g([A, B, K, D]).l(M, N, "s k").tk(A, M).tk(M, B).tk(K, N, 2).tk(N, D, 2).t("A", A, -4, 16).t("B", B, -4, -15).t("C", K, 4, -15).t("D", D, 4, 16).t("K", M, -14, -4).t("L", N, 13, -6); return f;
  });
  put("p7", "cos A = b/c, sin A = a/c, tg A = a/b", function () {
    var f = G(320, 200), A = [30, 165], K = [270, 165], B = [270, 40];
    f.anf(A, K, B, 40); f.g([A, K, B]).ra(K, A, B).t("A", A, -13, 4).t("C", K, 15, 6).t("B", B, 14, -6).t("c", mid(A, B), -6, -15, "lb it").t("a", mid(K, B), 14, 0, "lb it").t("b", mid(A, K), 0, 17, "lb it"); return f;
  });
  put("p7", "Isbot chizmasi: CD ⊥ AB, AC² = AB · AD, BC² = AB · BD", function () {
    var f = G(320, 190), A = [25, 155], B = [295, 155], D = [122.2, 155], K = [122.2, 155 - Math.sqrt(97.2 * 172.8)];
    f.anf(A, B, K, 26); f.g([A, B, K]).l(K, D, "s k").ra(D, B, K).ra(K, A, B).t("A", A, -8, 16).t("B", B, 8, 16).t("C", K, 0, -14).t("D", D, 0, 17); return f;
  });
  put("p7", "Kvadratlar yuzlari: 9 + 16 = 25", function () {
    var f = G(300, 268), u = 22, K = [105, 168], A = [K[0], K[1] - 3 * u], B = [K[0] + 4 * u, K[1]], N = [3 * u, -4 * u];
    f.g([K, A, [A[0] - 3 * u, A[1]], [K[0] - 3 * u, K[1]]], "s f").g([K, B, [B[0], B[1] + 4 * u], [K[0], K[1] + 4 * u]], "s f3").g([A, B, add(B, N), add(A, N)], "s f4").g([K, A, B], "s").ra(K, A, B, 9)
      .t("9", [K[0] - 1.5 * u, K[1] - 1.5 * u]).t("16", [K[0] + 2 * u, K[1] + 2 * u]).t("25", add(mid(A, B), mul(N, 0.5))); return f;
  });
  put("p7", "AH — perpendikulyar, AB va AC — og'malar, HB va HC — proyeksiyalar", function () {
    var f = G(320, 190), A = [120, 30], H = [120, 150], B = [45, 150], K = [265, 150];
    f.l([15, 150], [305, 150]).l(A, H, "s k").l(A, B).l(A, K).l(H, K, "s k2").l(H, B, "s k2").ra(H, K, A).dot(A, H, B, K).t("A", A, 0, -15).t("H", H, 0, 18).t("B", B, 0, 18).t("C", K, 0, 18); return f;
  });
  function axes(f, O, u, x0, x1, y0, y1) { var i; for (i = Math.ceil(x0); i <= x1; i++) f.l([O[0] + i * u, O[1] - y0 * u], [O[0] + i * u, O[1] - y1 * u], "gr"); for (i = Math.ceil(y0); i <= y1; i++) f.l([O[0] + x0 * u, O[1] - i * u], [O[0] + x1 * u, O[1] - i * u], "gr");
    f.ar([O[0] + x0 * u, O[1]], [O[0] + x1 * u + 12, O[1]], "ax").ar([O[0], O[1] - y0 * u], [O[0], O[1] - y1 * u - 12], "ax").t("x", [O[0] + x1 * u + 10, O[1]], 0, 14, "lb it").t("y", [O[0], O[1] - y1 * u - 8], -13, 0, "lb it").t("O", O, -10, 12, "sm"); return function (x, y) { return [O[0] + x * u, O[1] - y * u]; }; }
  put("p8", "AB masofa: to'g'ri burchakli uchburchakdan, 4 va 3 → AB = 5; M — o'rta nuqta", function () {
    var f = G(300, 230), p = axes(f, [45, 190], 33, -0.6, 6.6, -0.6, 4.6), A = p(1, 1), B = p(5, 4), K = p(5, 1);
    f.l(A, K, "s d").l(K, B, "s d").ra(K, A, B).l(A, B, "s k").dot(A, B, mid(A, B)).t("A(1; 1)", A, 6, 17, "sm").t("B(5; 4)", B, 4, -14, "sm").t("M(3; 2,5)", mid(A, B), -40, -10, "sm").t("4", mid(A, K), 12, 13, "sm").t("3", mid(K, B), 12, 0, "sm"); return f;
  });
  put("p8", "Aylana (x − 3)² + (y − 2)² = 4: markaz (3; 2), R = 2", function () {
    var f = G(290, 220), p = axes(f, [40, 180], 33, -0.6, 6.4, -0.6, 4.6), O = p(3, 2); f.c(O, 66, "s f k").l(O, pol(O, 66, 40), "s").dot(O).t("(3; 2)", O, 0, 16, "sm").t("R", mid(O, pol(O, 66, 40)), -7, -10, "lb it"); return f;
  });
  put("p8", "y = 2x − 1 to'g'ri chiziq: k = tg α = 2", function () {
    var f = G(280, 240), p = axes(f, [80, 170], 33, -1.6, 4.6, -1.6, 4.2), O = p(0.5, 0); f.anf(O, p(3, 0), p(2, 3), 24).l(p(-0.2, -1.4), p(2.6, 4.2), "s k").l(p(1, 1), p(2, 1), "s d").l(p(2, 1), p(2, 3), "s d").dot(p(1, 1), p(2, 3)).t("α", pol(O, 38, 26), 2, 0, "lb gk").t("1", p(1.5, 1), 6, -10, "sm").t("2", p(2, 2), 12, 0, "sm"); return f;
  });
  put("p9", "O'q simmetriyasi (chapda) va markaziy simmetriya (o'ngda)", function () {
    var f = G(360, 180), A = [[25, 130], [75, 145], [60, 60]], m = function (p) { return [180 - p[0], p[1]]; }; f.l([90, 15], [90, 165], "s k d").t("g", [90, 20], 12, 0, "lb it").g(A).g(A.map(m), "s f3");
    f.l(A[2], m(A[2]), "s d").ra([90, 60], m(A[2]), [90, 20], 8).tk(A[2], [90, 60]).tk([90, 60], m(A[2])).t("X", A[2], 0, -14).t("X'", m(A[2]), 0, -14);
    var O = [280, 90], B = [[215, 60], [262, 30], [245, 85]], s = function (p) { return sub(mul(O, 2), p); }; f.g(B).g(B.map(s), "s f3").l(B[0], s(B[0]), "s d").l(B[1], s(B[1]), "s d").dot(O).t("O", O, 15, -10).t("X", B[1], 0, -14).t("X'", s(B[1]), 0, 16); return f;
  });
  put("p9", "Burish (chapda, 70°) va parallel ko'chirish (o'ngda)", function () {
    var f = G(360, 180), O = [35, 150], T = [[110, 0], [140, 18], [112, 32]]; var P = function (d) { return T.map(function (t) { return pol(O, t[0], t[1] + d); }); }, a = P(5), b = P(52);
    f.g(a).g(b, "s f3").l(O, a[0], "s d").l(O, b[0], "s d").an(O, a[0], b[0], 40).dot(O).t("O", O, -12, 8).t("X", a[0], 2, 16).t("X'", b[0], 14, 4).t("φ", pol(O, 54, 28), 0, 0, "lb gk");
    var c = [[205, 150], [255, 140], [222, 95]], v = [80, -55]; f.g(c).g(c.map(function (p) { return add(p, v); }), "s f3"); c.forEach(function (p) { f.ar(p, add(p, v), "v"); }); f.t("X", c[0], -4, 16).t("X'", add(c[0], v), -7, -14); return f;
  });
  put("p9", "Simmetriya o'qlari: to'g'ri to'rtburchak — 2, romb — 2, kvadrat — 4, teng tomonli uchburchak — 3", function () {
    var f = G(400, 120), o; o = [55, 60]; f.g([[15, 35], [95, 35], [95, 85], [15, 85]]).l([5, 60], [105, 60], "s k d").l([55, 20], [55, 100], "s k d");
    o = [155, 60]; f.g([[120, 60], [155, 15], [190, 60], [155, 105]]).l([112, 60], [198, 60], "s k d").l([155, 5], [155, 115], "s k d");
    o = [255, 60]; f.g([[225, 30], [285, 30], [285, 90], [225, 90]]); [0, 45, 90, 135].forEach(function (a) { f.l(pol(o, a % 90 ? 54 : 42, a), pol(o, a % 90 ? 54 : 42, a + 180), "s k d"); });
    o = [350, 68]; f.g([90, 210, 330].map(function (a) { return pol(o, 44, a); })); [90, 210, 330].forEach(function (a) { f.l(pol(o, 54, a), pol(o, 32, a + 180), "s k d"); }); return f;
  });
  put("p10", "Uchburchak qoidasi: AB + BC = AC", function () {
    var f = G(300, 180), A = [30, 140], B = [130, 40], K = [265, 110]; f.ar(A, B, "v").ar(B, K, "v2").ar(A, K, "v3").dot(A).t("A", A, -12, 8).t("B", B, 0, -15).t("C", K, 14, 4).t("a", mid(A, B), -14, -8, "lb it").t("b", mid(B, K), 8, -15, "lb it").t("a + b", mid(A, K), 10, 17, "lb it"); return f;
  });
  put("p10", "Parallelogramm qoidasi: yig'indi va ayirma — diagonallar", function () {
    var f = G(300, 190), O = [30, 155], A = [80, 45], B = [200, 155], S = [250, 45]; f.l(A, S, "s d").l(B, S, "s d").ar(O, A, "v").ar(O, B, "v2").ar(O, S, "v3").ar(B, A, "v4").dot(O).t("a", mid(O, A), -14, 0, "lb it").t("b", mid(O, B), 0, 16, "lb it").t("a + b", mid(O, S, 0.72), 4, -16, "lb it").t("a − b", mid(B, A, 0.28), 26, 2, "lb it"); return f;
  });
  put("p10", "Skalyar ko'paytma: a · b = |a| |b| cos φ", function () {
    var f = G(300, 180), O = [35, 150], A = pol(O, 160, 42), B = [265, 150], H = [A[0], 150]; f.anf(O, B, A, 34).ar(O, B, "v2").ar(O, A, "v").l(A, H, "s d").ra(H, O, A, 9).dot(O).t("a", mid(O, A), -10, -12, "lb it").t("b", B, -8, -14, "lb it").t("φ", pol(O, 50, 20), 0, 0, "lb gk").t("|a| cos φ", mid(O, H), 0, 17, "sm"); return f;
  });

  /* ==================== 9-sinf ==================== */
  put("p11", "Gomotetiya: markaz O, k = 2", function () {
    var f = G(320, 225), O = [25, 200], T = [[105, 165], [150, 185], [130, 120]], h = function (p) { return add(O, mul(sub(p, O), 2)); }; T.forEach(function (p) { f.l(O, h(p), "s d"); }); f.g(T.map(h), "s f3").g(T).dot(O).t("O", O, -10, 10).t("A", T[0], -6, -13).t("B", T[1], 4, 15).t("C", T[2], -8, -12).t("A'", h(T[0]), -10, -10).t("B'", h(T[1]), 12, 10).t("C'", h(T[2]), 0, -10); return f;
  });
  put("p11", "To'g'ri burchakdan balandlik: h² = a<sub>c</sub> · b<sub>c</sub>", function () {
    var f = G(320, 190), A = [25, 150], B = [295, 150], D = [198, 150], K = [198, 150 - Math.sqrt(173 * 97)];
    f.g([A, B, K]).l(K, D, "s k").ra(D, A, K).ra(K, A, B).t("A", A, -8, 16).t("B", B, 8, 16).t("C", K, 0, -14).t("h", mid(K, D), 11, 0, "lb it").t("b", mid(A, K), -8, -13, "lb it").t("a", mid(B, K), 12, -8, "lb it").t("b<tspan class='sb' dy='4'>c</tspan>", mid(A, D), 0, 17, "lb it").t("a<tspan class='sb' dy='4'>c</tspan>", mid(D, B), 0, 17, "lb it"); return f;
  });
  put("p11", "Ichki chizilgan burchak markaziy burchakning yarmi: ∠ABC = ½ ∠AOC", function () {
    var f = G(260, 240), O = [130, 115], r = 92, A = pol(O, r, 215), K = pol(O, r, 325), B = pol(O, r, 75); f.c(O, r).anf(O, A, K, 24).anf(B, A, K, 30, "anf b").l(O, A).l(O, K).l(B, A, "s k").l(B, K, "s k").dot(O, A, B, K).t("O", O, 0, -14).t("A", A, -14, 10).t("C", K, 14, 10).t("B", B, 4, -15).t("2β", O, 0, 38, "lb gk").t("β", pol(B, 44, 258), 0, 0, "lb gk"); return f;
  });
  put("p11", "Vatarlar: AS · BS = CS · DS.  Urinma: PT² = PA · PB", function () {
    var f = G(385, 200), O = [95, 100], r = 72, A = pol(O, r, 165), B = pol(O, r, -10), K = pol(O, r, 110), D = pol(O, r, -70), S = meet(A, B, K, D); f.c(O, r).l(A, B, "s k").l(K, D, "s k2").dot(A, B, K, D, S).t("A", A, -13, 0).t("B", B, 14, 4).t("C", K, 0, -14).t("D", D, 4, 16).t("S", S, 14, -11);
    var Q = [298, 100], P = [204, 178], T, d = len(sub(Q, P)), q = 62, al = Math.asin(q / d) / R, be = Math.atan2(P[1] - Q[1], Q[0] - P[0]) / R; T = pol(P, Math.sqrt(d * d - q * q), be + al); f.c(Q, q);
    var dir = be - 12, m = foot(Q, P, pol(P, 10, dir)), w = Math.sqrt(q * q - Math.pow(len(sub(Q, m)), 2)), u = unit(sub(m, P)), a = sub(m, mul(u, w)), b = add(m, mul(u, w)); f.l(P, b, "s k").l(P, add(T, mul(unit(sub(T, P)), 25)), "s k3").l(Q, T, "s d").ra(T, Q, P, 9).dot(P, T, a, b).t("P", P, -13, 4).t("T", T, -13, -8).t("A", a, 3, 17).t("B", b, 14, -2); return f;
  });
  put("p12", "Belgilash: a tomon A burchak qarshisida va hokazo", function () {
    var f = G(320, 210), A = [30, 170], B = [290, 170], K = [115, 40]; f.anf(A, B, K, 28).anf(B, A, K, 34, "anf b").anf(K, A, B, 22, "anf c3"); tri(f, A, B, K, "ABC").t("c", mid(A, B), 0, 16, "lb it").t("a", mid(B, K), 8, -14, "lb it").t("b", mid(A, K), -14, -6, "lb it"); return f;
  });
  put("p12", "Sinuslar teoremasi: a : sin A = 2R (BD — diametr, ∠D = ∠A)", function () {
    var f = G(260, 240), O = [130, 118], r = 92, B = pol(O, r, 205), K = pol(O, r, -25), A = pol(O, r, 110), D = pol(O, r, 25); f.c(O, r); f.l(B, K, "s k").l(A, B).l(A, K).l(B, D, "s d").l(D, K, "s d").ra(K, B, D, 9).an(A, B, K, 22).an(D, B, K, 22).dot(O, A, B, K, D).t("O", O, 0, -14).t("A", A, -4, -14).t("B", B, -14, 8).t("C", K, 14, 8).t("D", D, 14, -6).t("a", mid(B, K), 0, 15, "lb it"); return f;
  });
  put("p13", "Qavariq (chapda) va qavariq bo'lmagan (o'ngda) ko'pburchak", function () {
    var f = G(360, 170), a = [[35, 125], [20, 60], [80, 22], [150, 55], [135, 130]]; f.g(a).l(a[0], a[2], "s k d").l(a[2], a[4], "s k d").t("5 − 2 = 3 uchburchak", [85, 152], 0, 0, "sm"); f.g([[205, 130], [215, 35], [270, 85], [335, 30], [330, 130]], "s f3").ext([215, 35], [270, 85], 45, "s d").t("chiziq ikki tomonga ajratadi", [270, 152], 0, 0, "sm"); return f;
  });
  put("p13", "Muntazam oltiburchak: a₆ = R, r = R cos 30°", function () {
    var f = G(250, 240), O = [125, 120], r = 95, P = [0, 60, 120, 180, 240, 300].map(function (a) { return pol(O, r, a); }), M = mid(P[4], P[5]); f.c(O, r, "s").g(P).c(O, r * Math.cos(30 * R), "s k2").l(O, P[5], "s k").l(O, P[4], "s k").l(O, M, "s d").ra(M, P[5], O, 9).dot(O).t("O", O, 0, -13).t("R", mid(O, P[5]), 11, -7, "lb it").t("r", mid(O, M), -8, 8, "lb it").t("a", M, 18, -10, "lb it"); return f;
  });
  put("p13", "1 radian: yoy uzunligi radiusga teng", function () {
    var f = G(250, 220), O = [110, 115], r = 88, A = pol(O, r, 0), B = pol(O, r, 57.2958); f.c(O, r, "s").anf(O, A, B, 30).an(O, A, B, r, "s k th").l(O, A).l(O, B).dot(O, A, B).t("O", O, -12, 8).t("R", mid(O, A), 0, 15, "lb it").t("R", pol(O, r + 16, 28), 0, 0, "lb it").t("1 rad", pol(O, 56, 27), 0, 0, "sm"); return f;
  });
  put("p14", "Parallelogramm: S = a · h — uchburchakni ko'chirsak, to'g'ri to'rtburchak", function () {
    var f = G(330, 170), A = [25, 130], B = [80, 35], K = [245, 35], D = [190, 130]; f.g([A, B, K, D]).g([A, B, [80, 130]], "s f3").g([D, K, [245, 130]], "s f3 d").ar([60, 108], [222, 108], "v").l(B, [80, 130], "s k").ra([80, 130], D, B, 9).t("a", mid(A, D), 10, 16, "lb it").t("h", [80, 70], 12, 0, "lb it").t("ko'chiramiz", [150, 94], 0, 0, "sm"); return f;
  });
  put("p14", "Uchburchak va trapetsiya balandligi", function () {
    var f = G(360, 170), A = [20, 135], B = [155, 135], K = [62, 35], H = foot(K, A, B); f.g([A, B, K]).l(K, H, "s k").ra(H, B, K, 9).t("a", mid(A, B), 8, 16, "lb it").t("h", mid(K, H), 11, 5, "lb it");
    A = [190, 135]; B = [225, 35]; K = [300, 35]; var D = [345, 135]; H = foot(B, A, D); f.g([A, B, K, D]).l(B, H, "s k").ra(H, D, B, 9).t("a", mid(A, D), 10, 16, "lb it").t("b", mid(B, K), 0, -13, "lb it").t("h", mid(B, H), 11, 5, "lb it"); return f;
  });
  put("p14", "Sektor (chapda) va segment (o'ngda)", function () {
    var f = G(360, 180), O = [90, 92], r = 75, A = pol(O, r, 10), B = pol(O, r, 85); f.c(O, r, "s").anf(O, A, B, r, "f3").l(O, A).l(O, B).an(O, A, B, 20).dot(O).t("O", O, -10, 10).t("α", pol(O, 32, 46), 0, 0, "lb gk"); O = [270, 92]; A = pol(O, r, 20); B = pol(O, r, 130); f.c(O, r, "s").path("M" + n(A[0]) + " " + n(A[1]) + "A" + r + " " + r + " 0 0 0 " + n(B[0]) + " " + n(B[1]) + "Z", "s f3").l(O, A, "s d").l(O, B, "s d").dot(O, A, B).t("O", O, 0, 16); return f;
  });

  /* ==================== 10-sinf ==================== */
  put("p15", "Bir to'g'ri chiziqda yotmagan A, B, C nuqtalar α tekislikni aniqlaydi", function () {
    var f = G(330, 170); f.g([[20, 140], [90, 40], [310, 40], [240, 140]], "pl").l([95, 115], [235, 105], "s d").l([235, 105], [180, 60], "s d").l([180, 60], [95, 115], "s d").dot([95, 115], [235, 105], [180, 60], [60, 22]).t("A", [95, 115], -13, 0).t("B", [235, 105], 13, 6).t("C", [180, 60], 0, -13).t("D", [60, 22], 14, 0).t("α", [40, 133], 4, -4, "lb gk"); return f;
  });
  put("p15", "Ikki tekislik c to'g'ri chiziq bo'ylab kesishadi", function () {
    var f = G(320, 220), c = Cam(160, 125, 62, 22, 28), P = function (x, y, z) { return c(x, y, z); };
    f.g([P(-1.7, 0, 0), P(1.7, 0, 0), P(1.7, 1.5, 0), P(-1.7, 1.5, 0)], "pl").g([P(-1.7, 0, -1.1), P(1.7, 0, -1.1), P(1.7, 0, 0), P(-1.7, 0, 0)], "pl b").g([P(-1.7, 0, 0), P(1.7, 0, 0), P(1.7, 0, 1.3), P(-1.7, 0, 1.3)], "pl b").g([P(-1.7, -1.5, 0), P(1.7, -1.5, 0), P(1.7, 0, 0), P(-1.7, 0, 0)], "pl");
    f.l(P(-1.7, 0, 0), P(1.7, 0, 0), "s k").dot(P(0.2, 0, 0)).t("A", P(0.2, 0, 0), 4, -13).t("c", P(1.2, 0, 0), 0, -12, "lb it").t("α", P(-1.1, -1.2, 0), 0, 0, "lb gk").t("β", P(-1.4, 0, 1), 4, 0, "lb gk"); return f;
  });
  function cubeNm(f, c, a) { // kub uchlari nomi
    var V = box(a, a, a), o = c(a / 2, a / 2, a / 2); ["A", "B", "C", "D", "A₁", "B₁", "C₁", "D₁"].forEach(function (s, i) { f.nm(s, c(V[i]), o, 15); }); return V;
  }
  put("p16", "Kubda AB ∥ A₁B₁, AB va CC₁ esa ayqash", function () {
    var f = G(270, 250), c = Cam(78, 205, 122, 18, 20), V = box(1, 1, 1); f.poly(c, V); f.l(c(V[0]), c(V[1]), "s k th").l(c(V[4]), c(V[5]), "s k th").l(c(V[2]), c(V[6]), "s k2 d th"); cubeNm(f, c, 1); return f;
  });
  put("p16", "Parallel tekisliklarni uchinchisi parallel chiziqlar bo'ylab kesadi: a ∥ b", function () {
    var f = G(320, 240), c = Cam(150, 150, 58, 20, 24), P = function (x, y, z) { return c(x, y, z); };
    var pl = function (z) { f.g([P(-1.6, 0, z), P(1.6, 0, z), P(1.6, 1.4, z), P(-1.6, 1.4, z)], "pl"); }, pf = function (z) { f.g([P(-1.6, -1.2, z), P(1.6, -1.2, z), P(1.6, 0, z), P(-1.6, 0, z)], "pl"); };
    pl(0); pl(1.5); f.g([P(-1.1, 0, -0.6), P(1.1, 0, -0.6), P(1.1, 0, 2.1), P(-1.1, 0, 2.1)], "pl b"); pf(0); pf(1.5);
    f.l(P(-1.1, 0, 0), P(1.1, 0, 0), "s k").l(P(-1.1, 0, 1.5), P(1.1, 0, 1.5), "s k").t("a", P(0, 0, 1.5), 0, -12, "lb it").t("b", P(0, 0, 0), 0, -12, "lb it").t("α", P(1.42, -0.9, 1.5), -4, 0, "lb gk").t("β", P(1.42, -0.9, 0), -4, 0, "lb gk").t("γ", P(0.9, 0, 1.95), 0, 0, "lb gk"); return f;
  });
  put("p16", "Kesma va tekislik: △ACC₁ ∼ △ABB₁", function () {
    var f = G(320, 200), A = [60, 140], B1 = [240, 130], B = [225, 25], k = 0.6, K = mid(A, B, k), K1 = mid(A, B1, k); f.g([[15, 170], [80, 100], [305, 100], [240, 170]], "pl").l(A, B, "s").l(A, B1, "s d").l(B, B1, "s k").l(K, K1, "s k").dot(A, B, B1, K, K1).t("A", A, -13, 4).t("B", B, 14, -2).t("C", K, -8, -12).t("B₁", B1, 14, 10).t("C₁", K1, 6, 16).t("α", [34, 165], 4, -6, "lb gk"); return f;
  });
  put("p17", "Tekislikka perpendikulyar: a ⊥ b va a ⊥ c ⇒ a ⊥ α", function () {
    var f = G(310, 220), c = Cam(155, 150, 62, 15, 30), O = c(0, 0, 0), P = function (x, y, z) { return c(x, y, z || 0); }; f.g([P(-1.8, -1.2), P(1.8, -1.2), P(1.8, 1.3), P(-1.8, 1.3)], "pl").l(O, P(0, 0, -0.9), "s d").l(P(-1.5, 0), P(1.5, 0), "s k2").l(P(-0.8, -1), P(0.8, 1), "s k3").l(O, P(0, 0, 2), "s k");
    f.pl([P(0.22, 0), P(0.22, 0, 0.22), P(0, 0, 0.22)], "an").pl([P(-0.14, -0.175), P(-0.14, -0.175, 0.22), P(0, 0, 0.22)], "an").dot(O).t("a", P(0, 0, 1.9), 12, 0, "lb it").t("b", P(1.4, 0), 0, 14, "lb it").t("c", P(0.75, 0.94), 13, 6, "lb it").t("O", O, 12, 14).t("α", P(-1.55, -0.95), 4, 0, "lb gk"); return f;
  });
  put("p17", "Uch perpendikulyar: AB ⊥ α, c ⊥ BC ⇒ c ⊥ AC", function () {
    var f = G(330, 230), c = Cam(120, 150, 62, 18, 28), P = function (x, y, z) { return c(x, y, z || 0); }, A = P(0, 0, 1.8), B = P(0, 0), K = P(1.7, 0); f.g([P(-1.2, -1.2), P(2.4, -1.2), P(2.4, 1.3), P(-1.2, 1.3)], "pl").l(A, B, "s k").l(B, K, "s k2").l(A, K, "s").l(P(1.7, -1.1), P(1.7, 1.15), "s k3");
    f.pl([P(0.22, 0), P(0.22, 0, 0.22), P(0, 0, 0.22)], "an").pl([P(1.48, 0), P(1.48, 0.25), P(1.7, 0.25)], "an"); var e = 0.25 / Math.sqrt(1.7 * 1.7 + 1.8 * 1.8), q = [1.7 - 1.7 * e, 0, 1.8 * e]; f.pl([c(q), P(q[0], -0.25, q[2]), P(1.7, -0.25)], "an").dot(A, B, K).t("A", A, 0, -14).t("B", B, -13, 4).t("C", K, 15, 10).t("c", P(1.7, 1), 12, 2, "lb it").t("α", P(-0.95, -0.95), 4, 0, "lb gk").t("og'ma", mid(A, K), 26, -8, "sm").t("proyeksiya", mid(B, K), -8, 15, "sm"); return f;
  });
  put("p17", "β tekislik α ga tik a chiziqdan o'tadi ⇒ β ⊥ α", function () {
    var f = G(310, 230), c = Cam(155, 150, 60, 20, 26), P = function (x, y, z) { return c(x, y, z || 0); }; f.g([P(-1.8, 0), P(1.8, 0), P(1.8, 1.3), P(-1.8, 1.3)], "pl").g([P(-1.5, 0), P(1.5, 0), P(1.5, 0, 1.9), P(-1.5, 0, 1.9)], "pl b").g([P(-1.8, -1.3), P(1.8, -1.3), P(1.8, 0), P(-1.8, 0)], "pl"); f.l(P(-1.5, 0), P(1.5, 0), "s").l(P(0, 0), P(0, 0, 1.7), "s k").l(P(0, 0), P(0, -1.1), "s k2").pl([P(0, -0.25), P(0, -0.25, 0.22), P(0, 0, 0.22)], "an").pl([P(0.22, 0), P(0.22, 0, 0.22), P(0, 0, 0.22)], "an").dot(P(0, 0)).t("a", P(0, 0, 1.5), 12, 0, "lb it").t("α", P(-1.5, -1.05), 6, 0, "lb gk").t("β", P(-1.3, 0, 1.6), 4, 0, "lb gk"); return f;
  });
  put("p18", "Nuqtaning koordinatalari: A(3; 4; 2)", function () {
    var f = G(310, 250), u = 30, O = [120, 150], P = function (x, y, z) { return [O[0] + y * u - x * u * 0.55, O[1] - z * u + x * u * 0.5]; };
    f.ar(O, P(5.2, 0, 0), "ax").ar(O, P(0, 5.6, 0), "ax").ar(O, P(0, 0, 4), "ax"); var A = P(3, 4, 2); [[P(3, 0, 0), P(3, 4, 0)], [P(0, 4, 0), P(3, 4, 0)], [P(3, 4, 0), A], [O, P(3, 4, 0)], [P(0, 0, 2), P(0, 4, 2)], [P(0, 0, 2), P(3, 0, 2)], [P(0, 4, 2), A], [P(3, 0, 2), A], [P(0, 4, 0), P(0, 4, 2)], [P(3, 0, 0), P(3, 0, 2)]].forEach(function (e) { f.l(e[0], e[1], "s d"); });
    f.l(O, A, "s k").dot(A, P(3, 0, 0), P(0, 4, 0), P(0, 0, 2), O).t("A(3; 4; 2)", A, 6, -13, "sm").t("3", P(3, 0, 0), -13, -4, "sm").t("4", P(0, 4, 0), 9, 14, "sm").t("2", P(0, 0, 2), -12, 0, "sm").t("x", P(5.2, 0, 0), -12, -4, "lb it").t("y", P(0, 5.6, 0), 0, 15, "lb it").t("z", P(0, 0, 4), 13, 4, "lb it").t("O", O, -13, -8); return f;
  });
  put("p18", "Chiziq va tekislik orasidagi burchak φ — chiziq bilan proyeksiyasi orasida", function () {
    var f = G(320, 210), c = Cam(110, 150, 62, 15, 28), P = function (x, y, z) { return c(x, y, z || 0); }, A = P(1.9, 0, 1.6), O = P(0, 0), H = P(1.9, 0); f.g([P(-1, -1.1), P(2.7, -1.1), P(2.7, 1.2), P(-1, 1.2)], "pl").anf(O, H, A, 36).l(O, A, "s k").l(O, H, "s k2").l(A, H, "s d").pl([P(1.68, 0), P(1.68, 0, 0.22), P(1.9, 0, 0.22)], "an").dot(O, A, H).t("O", O, -13, 4).t("A", A, 13, -4).t("A₁", H, 15, 8).t("φ", mid(mid(O, A, 0.42), mid(O, H, 0.42)), 0, 0, "lb gk").t("α", P(-0.75, -0.85), 4, 0, "lb gk"); return f;
  });
  put("p18", "Tekislik va uning normal vektori n(a; b; c)", function () {
    var f = G(310, 200), c = Cam(150, 130, 62, 15, 28), P = function (x, y, z) { return c(x, y, z || 0); }; f.g([P(-1.8, -1.2), P(1.8, -1.2), P(1.8, 1.2), P(-1.8, 1.2)], "pl").ar(P(0, 0), P(0, 0, 1.7), "v3").ar(P(0, 0), P(1.3, 0.4), "v").pl([P(0.21, 0.065), P(0.21, 0.065, 0.2), P(0, 0, 0.2)], "an").dot(P(0, 0), P(1.3, 0.4)).t("n", P(0, 0, 1.6), 14, 0, "lb it").t("M₀", P(0, 0), -14, 10).t("M", P(1.3, 0.4), 14, 4).t("α", P(-1.5, -0.95), 4, 0, "lb gk"); return f;
  });

  /* ==================== 11-sinf ==================== */
  put("p19", "Ikki yoqli burchak va uning chiziqli burchagi φ", function () {
    var f = G(310, 230), c = Cam(160, 140, 62, 28, 26), P = function (x, y, z) { return c(x, y, z || 0); }, s = Math.sin(60 * R), k = Math.cos(60 * R), O = P(0, 0), A = P(0, -1.5), B = P(0, 1.5 * k, 1.5 * s);
    f.g([P(-1.5, 0), P(1.5, 0), P(1.5, 1.9 * k, 1.9 * s), P(-1.5, 1.9 * k, 1.9 * s)], "pl b").g([P(-1.5, 0), P(1.5, 0), P(1.5, -1.9), P(-1.5, -1.9)], "pl").anf(O, A, B, 24).l(P(-1.5, 0), P(1.5, 0), "s").l(O, A, "s k").l(O, B, "s k").pl([P(0.24, 0), P(0.24, 0.24 * k, 0.24 * s), P(0, 0.24 * k, 0.24 * s)], "an").dot(O).t("φ", O, 34, 12, "lb gk").t("O", O, -14, -4).t("qirra", P(-1.1, 0), -4, -14, "sm").t("α", P(-1.1, -1.6), 4, 0, "lb gk").t("β", P(-1.25, 1.6 * k, 1.6 * s), 2, 2, "lb gk"); return f;
  });
  put("p19", "To'g'ri (uchburchakli) va og'ma (to'rtburchakli) prizma", function () {
    var f = G(350, 230), c = Cam(90, 190, 62, 12, 20), b = ring(3, 1.05, 0, 100); f.poly(c, b.concat(b.map(function (p) { return [p[0], p[1], 2.1]; }))); var a = c(b[1][0], b[1][1], 1.05); f.t("H", a, -13, 0, "lb it");
    var d = Cam(220, 185, 62, 14, 22), q = [[0, 0, 0], [1.3, 0, 0], [1.3, 1, 0], [0, 1, 0]], sh = [0.5, 0, 1.9], t = q.map(function (p) { return [p[0] + sh[0], p[1], 1.9]; }), h = [0.5, 0, 0]; f.poly(d, q.concat(t)).l(d(t[0]), d(h), "s k").pl([d(0.68, 0, 0), d(0.68, 0, 0.18), d(0.5, 0, 0.18)], "an").t("H", mid(d(t[0]), d(h)), 12, 0, "lb it"); return f;
  });
  put("p19", "To'g'ri burchakli parallelepiped: d² = a² + b² + c²", function () {
    var f = G(310, 220), c = Cam(35, 175, 62, 14, 22), a = 3, b = 1.7, h = 1.6, V = box(a, b, h); f.poly(c, V).l(c(V[0]), c(V[2]), "s k2 d").l(c(V[0]), c(V[6]), "s k").t("a", mid(c(V[0]), c(V[1])), 0, 15, "lb it").t("b", mid(c(V[5]), c(V[6])), 11, -8, "lb it").t("c", mid(c(V[1]), c(V[5])), 12, 0, "lb it").t("d", mid(c(V[0]), c(V[6])), -4, -13, "lb it"); return f;
  });
  put("p19", "Muntazam piramida: SO — balandlik H, SK — apofema l", function () {
    var f = G(290, 240), c = Cam(140, 180, 78, 38, 20), q = [[-1, -1, 0], [1, -1, 0], [1, 1, 0], [-1, 1, 0]], S = [0, 0, 2.1]; f.poly(c, q.concat([S])).l(c(q[0]), c(q[2]), "s d").l(c(q[1]), c(q[3]), "s d").l(c(S), c(0, 0, 0), "s k d").l(c(S), c(0, -1, 0), "s k2").l(c(0, 0, 0), c(0, -1, 0), "s d").pl([c(0, -0.16, 0), c(0, -0.16, 0.16), c(0, 0, 0.16)], "an").dot(c(0, 0, 0), c(0, -1, 0)); var o = c(0, 0, 0);
    ["A", "B", "C", "D"].forEach(function (s, i) { f.nm(s, c(q[i]), o); }); f.t("S", c(S), 0, -14).t("O", o, -13, 0).t("K", c(0, -1, 0), 6, 16).t("H", c(0, 0, 0.8), -12, 0, "lb it").t("l", c(0, -0.5, 1.05), 10, -2, "lb it"); return f;
  });
  put("p19", "Kesik piramida: parallel kesim o'xshash piramidani ajratadi", function () {
    var f = G(290, 240), c = Cam(140, 185, 78, 24, 18), q = [[-1, -1, 0], [1, -1, 0], [1, 1, 0], [-1, 1, 0]], k = 0.5, t = q.map(function (p) { return [p[0] * k, p[1] * k, 1.05]; }), S = c(0, 0, 2.1); t.forEach(function (p) { f.l(c(p), S, "s d"); }); f.poly(c, q.concat(t)).g([t[0], t[1], t[2], t[3]].map(function (p) { return c(p); }), "s f3").l(c(0, -0.5, 1.05), c(0, -1, 0), "s k2").t("S", S, 0, -14).t("l", c(0, -0.75, 0.5), 10, 0, "lb it").t("Q₁", c(0, 0, 1.05), 0, 0, "sm").t("Q₂", c(-0.3, 0, 0), 0, 0, "sm"); return f;
  });
  put("p19", "Besh muntazam ko'pyoq: tetraedr, kub, oktaedr, dodekaedr, ikosaedr", function () {
    var f = G(420, 250), F = (1 + Math.sqrt(5)) / 2, i, sg = [-1, 1], D = [], I = [];
    sg.forEach(function (a) { sg.forEach(function (b) { sg.forEach(function (c) { D.push([a, b, c]); }); D.push([0, a / F, b * F], [a / F, b * F, 0], [a * F, 0, b / F]); I.push([0, a, b * F], [a, b * F, 0], [a * F, 0, b]); }); });
    var T = [[0, 0, 1.15]].concat(ring(3, 1.0842, -0.3833, 20));
    [[T, 70, 70, 46, 10, 18, "Tetraedr"], [box(1, 1, 1).map(function (p) { return [p[0] - 0.5, p[1] - 0.5, p[2] - 0.5]; }), 210, 62, 66, 25, 22, "Kub"], [[[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]], 350, 62, 52, 20, 18, "Oktaedr"], [D, 130, 180, 29, 14, 12, "Dodekaedr"], [I, 290, 180, 28, 12, 14, "Ikosaedr"]].forEach(function (z) { f.poly(Cam(z[1], z[2], z[3], z[4], z[5]), z[0]).t(z[6], [z[1], z[2] < 100 ? 119 : 240], 0, 0, "sm"); }); return f;
  });
  // aylanish jismlari: elev 20° — ry = rx · sin20°
  var K = 0.32;
  put("p20", "Silindr: o'q kesimi — tomonlari 2R va H to'g'ri to'rtburchak", function () {
    var f = G(240, 240), r = 75, t = [120, 45], b = [120, 190]; f.g([[45, 45], [195, 45], [195, 190], [45, 190]], "f3").el(b, r, r * K).el(t, r, r * K, "s", 1).l([45, 45], [45, 190]).l([195, 45], [195, 190]).l(t, b, "s k d").l([45, 190], [195, 190], "s d").l([45, 45], [195, 45], "s d").dot(t, b).t("H", [120, 118], 13, 0, "lb it").t("R", [160, 190], 0, -11, "lb it").t("O", b, -12, -10).t("O₁", t, -14, -9); return f;
  });
  put("p20", "Konus: H — balandlik, l — yasovchi, R — asos radiusi", function () {
    var f = G(240, 240), r = 80, S = [120, 30], b = [120, 185]; f.g([[40, 185], S, [200, 185]], "f3").el(b, r, r * K).l(S, [40, 185]).l(S, [200, 185]).l(S, b, "s k d").l(b, [200, 185], "s k2 d").ra(b, [200, 185], S, 10).dot(S, b).t("S", S, 0, -14).t("O", b, -12, 8).t("H", mid(S, b), -13, 6, "lb it").t("R", mid(b, [200, 185]), 0, 14, "lb it").t("l", mid(S, [200, 185]), 13, -6, "lb it"); return f;
  });
  put("p20", "Kesik konus: l² = H² + (R − r)²", function () {
    var f = G(250, 210), R1 = 88, r = 44, t = [125, 45], b = [125, 165]; f.g([[37, 165], [81, 45], [169, 45], [213, 165]], "f3").el(b, R1, R1 * K).el(t, r, r * K, "s", 1).l([81, 45], [37, 165]).l([169, 45], [213, 165]).l(t, b, "s k d").l(t, [169, 45], "s k2").l(b, [213, 165], "s k2 d").l([169, 45], [169, 165], "s d").ra([169, 165], [213, 165], [169, 45], 8).dot(t, b).t("H", [125, 105], -13, 0, "lb it").t("r", [147, 45], 0, -24, "lb it").t("R", [147, 165], 0, 14, "lb it").t("l", [193, 105], 12, -4, "lb it"); return f;
  });
  put("p20", "Shar kesimi — doira: r² = R² − d²", function () {
    var f = G(250, 240), O = [125, 125], r = 92, d = 48, q = Math.sqrt(r * r - d * d), E = [125, 125 - d]; f.c(O, r, "s f").el(O, r, r * K).ef(E, q, q * K, "f3").el(E, q, q * K, "s k").l(O, E, "s k d").l(O, [125 + q, E[1]], "s").l(E, [125 + q, E[1]], "s k2 d").ra(E, [125 + q, E[1]], O, 8).dot(O, E).t("O", O, -12, 10).t("O'", E, -12, -6).t("d", mid(O, E), -10, 0, "lb it").t("r", mid(E, [125 + q, E[1]]), 0, -11, "lb it").t("R", mid(O, [125 + q, E[1]]), 8, 12, "lb it"); return f;
  });
  put("p21", "To'g'ri burchakli parallelepiped: V = abc (4 · 3 · 2 = 24 birlik kub)", function () {
    var f = G(300, 220), c = Cam(72, 178, 46, 20, 26), V = box(4, 3, 2), i; f.poly(c, V); for (i = 1; i < 4; i++) f.l(c(i, 0, 0), c(i, 0, 2), "gr2").l(c(i, 0, 2), c(i, 3, 2), "gr2"); f.l(c(0, 0, 1), c(4, 0, 1), "gr2").l(c(4, 0, 1), c(4, 3, 1), "gr2"); for (i = 1; i < 3; i++) f.l(c(4, i, 0), c(4, i, 2), "gr2").l(c(0, i, 2), c(4, i, 2), "gr2"); f.t("4", c(2, 0, 0), 0, 16).t("3", c(4, 1.5, 0), 12, 12).t("2", c(0, 0, 1), -12, 0); return f;
  });
  put("p21", "Uchburchakli prizma uchta tengdosh piramidaga ajraladi", function () {
    var f = G(400, 220), b = ring(3, 1, 0, 75), t = b.map(function (p) { return [p[0], p[1], 2]; }), A = b[0], B = b[1], D = b[2], A1 = t[0], B1 = t[1], D1 = t[2]; [[[A, B, D, B1], 65], [[A, A1, D1, B1], 200], [[A, D, D1, B1], 335]].forEach(function (z, i) { f.poly(Cam(z[1], 175, 58, 15, 18), z[0]).t(["I", "II", "III"][i], [z[1], 208], 0, 0, "sm"); }); return f;
  });
  put("p21", "Piramida prizmaning uchdan biri: V = S · H : 3", function () {
    var f = G(270, 240), c = Cam(45, 195, 118, 18, 22), V = box(1.1, 1.1, 1.05), S = [0.55, 0.55, 1.05]; f.poly(c, [V[0], V[1], V[2], V[3], S], "s k"); V.forEach(function (v, i) { if (i < 4) f.l(c(v), c(V[i + 4]), i === 2 ? "s d" : "s"); }); f.g([V[4], V[5], V[6], V[7]].map(function (p) { return c(p); }), "s").l(c(S), c(0.55, 0.55, 0), "s k2 d").dot(c(S), c(0.55, 0.55, 0)).t("H", c(0.55, 0.55, 0.45), 12, 0, "lb it").t("S", c(S), 0, -12); return f;
  });
  put("p22", "Silindr, shar va konus (R, H = 2R): hajmlar 3 : 2 : 1", function () {
    var f = G(400, 190), r = 52, y = 150, t = y - 2 * r; f.el([70, y], r, r * K).el([70, t], r, r * K, "s", 1).l([70 - r, t], [70 - r, y]).l([70 + r, t], [70 + r, y]).t("2πR³", [70, 100], 0, 0, "lb");
    f.c([200, y - r], r, "s f").el([200, y - r], r, r * K).t("4πR³/3", [200, y - r - 26]); f.el([330, y], r, r * K).l([330 - r, y], [330, t]).l([330 + r, y], [330, t]).t("2πR³/3", [330, 118]); return f;
  });
  put("p22", "Konus yoyilmasi — sektor: radiusi l, yoyi 2πR", function () {
    var f = G(335, 190), S = [55, 30], b = [55, 145], r = 36; f.el(b, r, r * K).l(S, [19, 145]).l(S, [91, 145], "s k").t("l", [73, 87], 11, -5, "lb it").l(b, [91, 145], "s k2 d").t("R", [73, 145], 0, 22, "lb it"); var L = len(sub(S, [19, 145])), O = [220, 30], a = 360 * r / L, A = pol(O, L, 270 - a / 2), B = pol(O, L, 270 + a / 2); f.anf(O, A, B, n(L), "f3"); f.l(O, A, "s k").l(O, B, "s k").an(O, A, B, n(L), "s k2").dot(O).t("l", mid(O, B), 13, -4, "lb it").t("2πR", [220, 30 + L], 0, -14, "lb it"); return f;
  });
  put("p22", "Shar segmenti: V = πH²(R − H/3), sferik qismi 2πRH", function () {
    var f = G(250, 240), O = [125, 125], r = 92, d = 40, q = Math.sqrt(r * r - d * d), y = 125 - d; f.c(O, r, "s").path("M" + n(125 - q) + " " + y + "A" + r + " " + r + " 0 0 1 " + n(125 + q) + " " + y + "A" + n(q) + " " + n(q * K) + " 0 0 1 " + n(125 - q) + " " + y + "Z", "f3").el([125, y], q, q * K, "s k").l([125, 33], [125, y], "s k2 d").l(O, [125, y], "s d").l(O, [125 + q, y], "s").dot(O, [125, y], [125, 33]).t("H", [125, 60], 13, 0, "lb it").t("O", O, -12, 8).t("R", mid(O, [125 + q, y]), 6, 13, "lb it"); return f;
  });

  // tashqariga
  window.POG_CHIZMA = {
    n: function (id) { return (C[id] || []).length; },
    ids: C,
    html: function (id) {
      return (C[id] || []).map(function (z) { var s; try { s = z.f().out(z.c); } catch (e) { s = ""; if (window.console) console.error(id, e); } return s ? '<figure class="fig">' + s + "<figcaption>" + z.c.replace(/ ([=:]) (\S+)$/, "\u00a0$1\u00a0$2") + "</figcaption></figure>" : ""; }).join("");
    },
    // hikoya boshidagi geometrik gerb (portret emas)
    gerb: function () {
      var f = G(260, 260), O = [130, 130], i, o = [], I = []; for (i = 0; i < 12; i++) f.l(pol(O, 122, i * 30), pol(O, 114, i * 30), "s"); f.c(O, 122, "s").c(O, 106, "s k2");
      var F = (1 + Math.sqrt(5)) / 2; [-1, 1].forEach(function (a) { [-1, 1].forEach(function (b) { I.push([0, a, b * F], [a, b * F, 0], [a * F, 0, b]); }); }); f.poly(Cam(130, 130, 53, 12, 14), I, "s k"); return f.out("Qavariq ko'pyoq va aylanalardan iborat geometrik belgi");
    }
  };
})();
