/* Kuvonch Academy — NxN kub simulyatori (2×2 dan 49×49 gacha). Stikerlar: pozitsiya + normal, harakatlar — 90° aylantirish.
   Belgilar (WCA/SiGN): R, R', R2 · Rw (2 qatlam) · 3Rw (3 qatlam) · 2R (faqat 2-qatlam) · r = Rw · M, E, S (toq kublarda o'rta qatlam) · x, y, z */
(function (root) {
  "use strict";
  var AX = { R: [0, 1], L: [0, -1], U: [1, 1], D: [1, -1], F: [2, 1], B: [2, -1] };
  var FACE_ORDER = ["U", "R", "F", "D", "L", "B"];
  function Cube(N) {
    this.N = N; var st = [], idx = {}, n = N;
    FACE_ORDER.forEach(function (f) {
      var a = AX[f], ax = a[0], sg = a[1];
      for (var i = 0; i < n; i++) for (var j = 0; j < n; j++) {
        var p = [0, 0, 0], k = 0;
        for (var d = 0; d < 3; d++) { if (d === ax) p[d] = sg * n; else { p[d] = (k === 0 ? i : j) * 2 - (n - 1); k++; } }
        var nn = [0, 0, 0]; nn[ax] = sg;
        st.push({ p: p, n: nn, f: f });
      }
    });
    st.forEach(function (s, i) { idx[s.p.join(",")] = i; });
    this.ST = st; this.IDX = idx; this.cache = {}; this.s = this.solved();
  }
  Cube.prototype.solved = function () { var a = []; for (var i = 0; i < this.ST.length; i++) a.push(i); return a; };
  function rot(v, axis, q) { var x = v[0], y = v[1], z = v[2], c = [1, 0, -1, 0][(q % 4 + 4) % 4], s = [0, 1, 0, -1][(q % 4 + 4) % 4]; if (axis === 0) return [x, c * y - s * z, s * y + c * z]; if (axis === 1) return [c * x + s * z, y, -s * x + c * z]; return [c * x - s * y, s * x + c * y, z]; }
  // tok: {axis, sign(yuzaga qarab soat yo'nalishi), layers:[from,to] (1 = tashqi), q}
  Cube.prototype.tok = function (t) {
    var m = /^(\d+)?([RLUDFBrludfbMESxyz])(w)?(2|'|2')?$/.exec(t); if (!m) throw new Error("Noma'lum harakat: " + t);
    var N = this.N, num = m[1] ? +m[1] : null, b = m[2], w = !!m[3], q = m[4] === "'" ? -1 : m[4] ? 2 : 1, face, from, to;
    if ("xyz".indexOf(b) >= 0) { face = { x: "R", y: "U", z: "F" }[b]; from = 1; to = N; }
    else if ("MES".indexOf(b) >= 0) { if (N % 2 === 0) throw new Error(b + " faqat toq kubda"); face = { M: "L", E: "D", S: "F" }[b]; from = to = (N + 1) / 2; }
    else if (b === b.toLowerCase()) { face = b.toUpperCase(); from = 1; to = num || 2; if (num) { from = 1; to = num; } }
    else { face = b; if (w) { from = 1; to = num || 2; } else if (num) { from = to = num; } else { from = to = 1; } }
    if (to > N || from < 1) throw new Error("Bu kubda bunday qatlam yo'q: " + t);
    var a = AX[face]; return { ax: a[0], sg: a[1], from: from, to: to, q: q };
  };
  Cube.prototype.perm = function (t) {
    if (this.cache[t]) return this.cache[t];
    var d = this.tok(t), N = this.N, ST = this.ST, IDX = this.IDX, out = new Array(ST.length);
    // qatlam koordinatasi: tashqi qatlam = sg*(N-1), i-qatlam = sg*(N-1-2(i-1))
    var lo = Math.min(d.sg * (N - 1 - 2 * (d.from - 1)), d.sg * (N - 1 - 2 * (d.to - 1))), hi = Math.max(d.sg * (N - 1 - 2 * (d.from - 1)), d.sg * (N - 1 - 2 * (d.to - 1)));
    var full = d.from === 1 && d.to === N;
    for (var i = 0; i < ST.length; i++) {
      var p = ST[i].p, c = p[d.ax], inside = full || (c >= lo && c <= hi) || (d.from === 1 && c === d.sg * N);
      if (!full && d.from > 1 && Math.abs(c) === N) inside = false; // ichki qatlamda yuza stikerlari harakatlanmaydi
      if (inside && !full && Math.abs(c) === N && c !== d.sg * N) inside = false;
      if (inside) { var np = rot(p, d.ax, -d.sg * d.q); out[i] = IDX[np.join(",")]; } else out[i] = i;
    }
    return (this.cache[t] = out);
  };
  Cube.prototype.parse = function (alg) { return String(alg).replace(/[()\[\],]/g, " ").replace(/[’′`]/g, "'").trim().split(/\s+/).filter(Boolean); };
  Cube.prototype.invTok = function (t) { return /2'?$/.test(t) ? t.replace("'", "") : /'$/.test(t) ? t.slice(0, -1) : t + "'"; };
  Cube.prototype.inv = function (alg) { var self = this; return this.parse(alg).reverse().map(function (t) { return self.invTok(t); }); };
  Cube.prototype.apply = function (state, toks) { var self = this; toks.forEach(function (t) { var P = self.perm(t), n = new Array(state.length); for (var i = 0; i < state.length; i++) n[P[i]] = state[i]; state = n; }); return state; };
  Cube.prototype.move = function (alg) { this.s = this.apply(this.s, typeof alg === "string" ? this.parse(alg) : alg); return this; };
  Cube.prototype.color = function (i) { return this.ST[this.s[i]].f; };
  Cube.prototype.isSolved = function (s) { s = s || this.s; var ST = this.ST, n2 = this.N * this.N; for (var f = 0; f < 6; f++) { var c = ST[s[f * n2]].f; for (var k = 1; k < n2; k++) if (ST[s[f * n2 + k]].f !== c) return false; } return true; };
  Cube.prototype.scramble = function (len) {
    var N = this.N, faces = ["R", "L", "U", "D", "F", "B"], out = [], last = "", lastAx = -1, maxW = Math.floor(N / 2);
    len = len || (N === 2 ? 11 : N === 3 ? 20 : N === 4 ? 40 : N === 5 ? 60 : N === 6 ? 80 : N === 7 ? 100 : Math.min(400, 20 * N));
    while (out.length < len) {
      var f = faces[Math.floor(Math.random() * 6)], ax = AX[f][0];
      if (f === last) continue; if (ax === lastAx && Math.random() < 0.6) continue;
      var w = N > 3 ? Math.floor(Math.random() * maxW) + 1 : 1, t = w === 1 ? f : w === 2 ? f + "w" : w + f + "w";
      out.push(t + ["", "'", "2"][Math.floor(Math.random() * 3)]); last = f; lastAx = ax;
    }
    return out.join(" ");
  };
  root.NxN = Cube;
  if (typeof module !== "undefined") module.exports = Cube;
})(typeof window !== "undefined" ? window : this);
