/*!
 * Kuvonch Academy — Metod o'yinlari (pedagogik metodlar asosidagi 9 ta o'yin)
 * Savollar: kitob-data (1–11-sinf darsliklari) mavzularining test generatorlari (kaSavol)
 * va qo'shimcha fanlar (Mantiq, Ingliz, Rus).
 * Mantiq qismi (window.KMO) DOM ga bog'liq emas — node da sinovdan o'tkaziladi.
 * ES5 — eski telefonlarda ham ishlaydi.
 */
(function (root) {
  "use strict";
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function R(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }

  /* ---------- savol manbai ---------- */
  // src = { ids:[...], level:1..3 }  ->  normallashtirilgan savol {q,a,w[>=3],steps[]}
  function makeSource(S, ids, level) {
    var pool = []; // boshqa savollarning javoblari (variant yetmasa)
    function raw() {
      for (var t = 0; t < 8; t++) {
        var id = pick(ids), q = null;
        try { q = S.get(id, level || 0); } catch (e) { q = null; }
        if (q && q.q && q.a !== undefined && q.a !== null && String(q.a) !== "") return q;
      }
      return null;
    }
    function norm(q) {
      var a = String(q.a), seen = {}, w = [];
      seen[a] = 1;
      (q.w || []).forEach(function (x) { x = String(x); if (x !== "" && !seen[x]) { seen[x] = 1; w.push(x); } });
      var n = parseFloat(a);
      if (w.length < 3 && /^-?\d+(\.\d+)?$/.test(a)) {
        var d = [1, -1, 2, -2, 10, -10, 3, 5];
        for (var i = 0; i < d.length && w.length < 3; i++) { var v = String(n + d[i]); if (!seen[v]) { seen[v] = 1; w.push(v); } }
      }
      for (var j = 0; j < pool.length && w.length < 3; j++) { if (!seen[pool[j]]) { seen[pool[j]] = 1; w.push(pool[j]); } }
      // hali ham kam bo'lsa — shu mavzudan boshqa savollarning javoblari
      for (var k = 0; k < 8 && w.length < 3; k++) { var o = raw(); if (o) { var oa = String(o.a); if (!seen[oa]) { seen[oa] = 1; w.push(oa); } } }
      pool.unshift(a); if (pool.length > 30) pool.pop();
      return { q: String(q.q), a: a, w: w, steps: (q.steps || []).map(String), hint: q.hint || "" };
    }
    return {
      next: function () { var q = raw(); return q ? norm(q) : null; },
      // bir-biridan farqli javobli n ta savol
      distinct: function (n) {
        var out = [], used = {};
        for (var t = 0; t < n * 12 && out.length < n; t++) {
          var q = this.next(); if (!q) break;
          if (used[q.a] || used["q:" + q.q]) continue;
          used[q.a] = 1; used["q:" + q.q] = 1; out.push(q);
        }
        return out;
      }
    };
  }

  /* ---------- o'yin raundlarini tuzuvchilar (sof funksiyalar) ---------- */
  var B = {
    // test varianti: 4 ta (to'g'ri + 3 noto'g'ri)
    mcq: function (q) { return { q: q.q, a: q.a, opts: shuffle([q.a].concat(shuffle(q.w).slice(0, 3))), steps: q.steps }; },
    // Ortiqchasini top: 3 ta to'g'ri, 1 ta noto'g'ri tasdiq
    ortiqcha: function (src) {
      var qs = src.distinct(4); if (qs.length < 4) return null;
      var bad = R(0, 3);
      var items = qs.map(function (q, i) { return { q: q.q, shown: i === bad ? pick(q.w) : q.a, ok: i !== bad, a: q.a }; });
      return { items: items, bad: bad };
    },
    // Juftini top (Charxpalak): n ta savol — n ta javob
    juft: function (src, n) {
      var qs = src.distinct(n || 4); if (qs.length < 2) return null;
      return { left: qs.map(function (q, i) { return { i: i, q: q.q }; }), right: shuffle(qs.map(function (q, i) { return { i: i, a: q.a }; })) };
    },
    // T-jadval: rost / yolg'on tasdiqlar
    tjadval: function (src, n) {
      var out = [];
      for (var t = 0; t < n * 4 && out.length < (n || 8); t++) {
        var q = src.next(); if (!q) break;
        var ok = Math.random() < 0.5 || !q.w.length;
        out.push({ q: q.q, shown: ok ? q.a : pick(q.w), ok: ok, a: q.a });
      }
      return out.length ? out : null;
    },
    // Xato detektivi: yechim + javob, to'g'ri yoki xato
    detektiv: function (src) {
      var q = src.next(); if (!q) return null;
      var ok = Math.random() < 0.45;
      return { q: q.q, steps: q.steps, shown: ok ? q.a : pick(q.w), ok: ok, a: q.a, opts: shuffle([q.a].concat(shuffle(q.w).slice(0, 3))) };
    }
  };

  /* ---------- Venn: son xossalari (sinfga qarab) ---------- */
  function isPrime(n) { if (n < 2) return false; for (var i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; }
  var PROPS = [
    { id: "juft", t: "Juft sonlar", f: function (n) { return n % 2 === 0; }, min: 1 },
    { id: "toq", t: "Toq sonlar", f: function (n) { return n % 2 !== 0; }, min: 1 },
    { id: "k3", t: "3 ga karrali", f: function (n) { return n % 3 === 0; }, min: 2 },
    { id: "k5", t: "5 ga karrali", f: function (n) { return n % 5 === 0; }, min: 2 },
    { id: "k4", t: "4 ga karrali", f: function (n) { return n % 4 === 0; }, min: 3 },
    { id: "k9", t: "9 ga karrali", f: function (n) { return n % 9 === 0; }, min: 5 },
    { id: "gt20", t: "20 dan katta", f: function (n) { return n > 20; }, min: 1 },
    { id: "ikki", t: "Ikki xonali", f: function (n) { return n >= 10 && n <= 99; }, min: 1 },
    { id: "tub", t: "Tub sonlar", f: isPrime, min: 5 },
    { id: "kv", t: "To'la kvadratlar", f: function (n) { var r = Math.round(Math.sqrt(n)); return r * r === n; }, min: 5 },
    { id: "rq7", t: "Raqamlari yig'indisi 7 dan katta", f: function (n) { var s = 0; String(n).split("").forEach(function (c) { s += +c; }); return s > 7; }, min: 3 }
  ];
  function vennRound(sinf) {
    sinf = sinf || 5;
    var max = sinf <= 2 ? 30 : sinf <= 4 ? 60 : 100;
    var ok = PROPS.filter(function (p) { return p.min <= sinf; });
    for (var t = 0; t < 40; t++) {
      var A = pick(ok), Bp = pick(ok);
      if (A.id === Bp.id || (A.id === "juft" && Bp.id === "toq") || (A.id === "toq" && Bp.id === "juft")) continue;
      var nums = [], seen = {}, zones = { A: 0, AB: 0, B: 0, N: 0 };
      for (var k = 0; k < 400 && nums.length < 10; k++) {
        var n = R(1, max); if (seen[n]) continue;
        var z = A.f(n) ? (Bp.f(n) ? "AB" : "A") : (Bp.f(n) ? "B" : "N");
        if (zones[z] >= 3) continue;
        seen[n] = 1; zones[z]++; nums.push({ n: n, z: z });
      }
      if (nums.length === 10 && zones.A && zones.AB && zones.B && zones.N) return { A: A.t, B: Bp.t, nums: shuffle(nums) };
    }
    return null;
  }

  /* ---------- Mozaika rasmlari ---------- */
  var PICS = [
    { e: "🦁", t: "Sher" }, { e: "🚀", t: "Raketa" }, { e: "🏰", t: "Qal'a" }, { e: "🐘", t: "Fil" }, { e: "🌋", t: "Vulqon" },
    { e: "🦋", t: "Kapalak" }, { e: "🚁", t: "Vertolyot" }, { e: "🐢", t: "Toshbaqa" }, { e: "🎻", t: "Skripka" }, { e: "🌍", t: "Yer shari" },
    { e: "🦉", t: "Boyo'g'li" }, { e: "🚂", t: "Poyezd" }, { e: "🐬", t: "Delfin" }, { e: "🏔️", t: "Tog'" }, { e: "🍉", t: "Tarvuz" }
  ];

  root.KMO = { makeSource: makeSource, B: B, vennRound: vennRound, PROPS: PROPS, PICS: PICS, shuffle: shuffle, R: R, pick: pick };
})(typeof window !== "undefined" ? window : this);
