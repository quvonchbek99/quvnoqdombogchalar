// Kub simulyatori: 54 ta stiker, har biri pozitsiya + normal bilan. Harakatlar — 3D aylantirish orqali.
(function(){"use strict";
var FACES = { U: [0, 1, 0], D: [0, -1, 0], R: [1, 0, 0], L: [-1, 0, 0], F: [0, 0, 1], B: [0, 0, -1] };
var ORDER = ["U", "R", "F", "D", "L", "B"];
var ST = []; // {p:[x,y,z], n:[x,y,z], f:face}
ORDER.forEach(function (f) {
  var n = FACES[f];
  for (var a = -1; a <= 1; a++) for (var b = -1; b <= 1; b++) {
    var p = [0, 0, 0], k = 0;
    for (var ax = 0; ax < 3; ax++) { if (n[ax] !== 0) p[ax] = n[ax]; else { p[ax] = k === 0 ? a : b; k++; } }
    ST.push({ p: p, n: n.slice(), f: f });
  }
});
function key(p, n) { return p.join(",") + "|" + n.join(","); }
var IDX = {}; ST.forEach(function (s, i) { IDX[key(s.p, s.n)] = i; });
function rot(v, axis, q) { // q chorak burilish, o'ng qo'l qoidasi bo'yicha musbat
  var x = v[0], y = v[1], z = v[2], c = [1, 0, -1, 0][(q % 4 + 4) % 4], s = [0, 1, 0, -1][(q % 4 + 4) % 4];
  if (axis === 0) return [x, c * y - s * z, s * y + c * z];
  if (axis === 1) return [c * x + s * z, y, -s * x + c * z];
  return [c * x - s * y, s * x + c * y, z];
}
// [o'q, ishora (soat yo'nalishi = -1 * ishora), qatlam sharti]
var DEF = {
  R: [0, -1, function (p) { return p[0] === 1; }], L: [0, 1, function (p) { return p[0] === -1; }], M: [0, 1, function (p) { return p[0] === 0; }],
  U: [1, -1, function (p) { return p[1] === 1; }], D: [1, 1, function (p) { return p[1] === -1; }], E: [1, 1, function (p) { return p[1] === 0; }],
  F: [2, -1, function (p) { return p[2] === 1; }], B: [2, 1, function (p) { return p[2] === -1; }], S: [2, -1, function (p) { return p[2] === 0; }],
  r: [0, -1, function (p) { return p[0] >= 0; }], l: [0, 1, function (p) { return p[0] <= 0; }], u: [1, -1, function (p) { return p[1] >= 0; }],
  d: [1, 1, function (p) { return p[1] <= 0; }], f: [2, -1, function (p) { return p[2] >= 0; }], b: [2, 1, function (p) { return p[2] <= 0; }],
  x: [0, -1, function () { return true; }], y: [1, -1, function () { return true; }], z: [2, -1, function () { return true; }]
};
var PERM = {};
function perm(tok) {
  if (PERM[tok]) return PERM[tok];
  var m = /^([RLUDFBMESrludfbxyz])(2|'|2')?$/.exec(tok); if (!m) throw new Error("Noma'lum harakat: " + tok);
  var d = DEF[m[1]], q = m[2] === "'" ? -1 : m[2] ? 2 : 1, out = new Array(54);
  for (var i = 0; i < 54; i++) {
    var s = ST[i];
    if (d[2](s.p)) { var np = rot(s.p, d[0], d[1] * q), nn = rot(s.n, d[0], d[1] * q); out[i] = IDX[key(np, nn)]; } else out[i] = i;
  }
  return (PERM[tok] = out);
}
function parse(alg) { return alg.replace(/[()\[\]]/g, " ").replace(/’/g, "'").trim().split(/\s+/).filter(Boolean); }
function inv(alg) { return parse(alg).reverse().map(function (t) { return /2/.test(t) ? t.replace("'", "") : /'/.test(t) ? t.replace("'", "") : t + "'"; }); }
function apply(state, toks) { // state[i] = joy i dagi stiker ma'lumoti
  toks.forEach(function (t) { var P = perm(t), n = new Array(54); for (var i = 0; i < 54; i++) n[P[i]] = state[i]; state = n; });
  return state;
}
function solvedIds() { var a = []; for (var i = 0; i < 54; i++) a.push(i); return a; }
function colors(ids) { return ids.map(function (i) { return ST[i].f; }); }
// 24 ta butun kub aylanishi
var ROTS = (function () {
  var base = ["", "x", "x2", "x'", "z", "z'"], out = [];
  base.forEach(function (b) { ["", "y", "y2", "y'"].forEach(function (c) { out.push(parse(b + " " + c)); }); });
  return out;
})();
function normalize(ids) { // markazlar joyiga qaytsin
  for (var r = 0; r < ROTS.length; r++) {
    var s = apply(ids, ROTS[r]), ok = true;
    for (var i = 0; i < 54; i++) { var p = ST[i].p; if (Math.abs(p[0]) + Math.abs(p[1]) + Math.abs(p[2]) === 1 && ST[s[i]].f !== ST[i].f) { ok = false; break; } }
    if (ok) return s;
  }
  throw new Error("normalize");
}
function cubie(i) { return ST[i].p.join(","); }
window.KubSim = { ST: ST, parse: parse, inv: inv, apply: apply, solvedIds: solvedIds, colors: colors, normalize: normalize, cubie: cubie, perm: perm };
})();
