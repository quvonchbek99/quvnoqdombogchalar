/* ================= Mexanizm: toifalar, savol generatorlari, viktorinaga ulash ================= */
function bayroq(iso) { if (!iso || iso.length !== 2) return "🏳️"; return String.fromCodePoint(127397 + iso.toUpperCase().charCodeAt(0), 127397 + iso.toUpperCase().charCodeAt(1)); }
var DAVLATLAR = C.map(function (c) { return [c[0], c[1], c[2], c[3], c[4], TIL_ISO[c[1]] || "", "BMT a’zosi"]; });
DAVLATLAR.forEach(function (d) { if (d[1] === "va" || d[1] === "ps") d[6] = "BMTda kuzatuvchi davlat"; });
DAVLATLAR = DAVLATLAR.concat(HUDUD);

function rnd(a) { return a[Math.floor(Math.random() * a.length)]; }
function shf(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
function low(s) { return String(s).toLowerCase(); }
// Chalg'ituvchilar: to'g'ri javobga teng yoki uni o'z ichiga olgan qiymatlar chiqmasin
function dis(right, pool, n) {
  var r = low(right), seen = {}, out = []; seen[r] = 1;
  shf(pool).forEach(function (v) { v = String(v); var l = low(v); if (out.length >= (n || 3) || seen[l] || !v) return; if (l.indexOf(r) > -1 || r.indexOf(l) > -1) return; seen[l] = 1; out.push(v); });
  return out;
}
function col(arr, i) { return arr.map(function (x) { return x[i]; }); }
// teskari savol (belgi → nom): chalg'ituvchilar shu belgiga ega bo'lmagan narsalardan olinadi — javob bir ma'noli bo'lsin
function rev(q, x, arr, nameI, attrI, izoh, extra) { return mk(q, x[nameI], arr.filter(function (r) { return low(r[attrI]) !== low(x[attrI]); }).map(function (r) { return r[nameI]; }), izoh, extra); }
function mk(q, a, pool, izoh, extra) { var w = dis(a, pool); if (w.length < 3) return null; var o = { q: q, a: String(a), w: w, e: izoh || "" }; for (var k in extra) o[k] = extra[k]; return o; }
// Eng katta qiymat (son) bo'yicha taqqoslash savoli
function eng(arr, nameI, valI, q, unit) {
  var c = shf(arr.filter(function (x) { return typeof x[valI] === "number" && x[valI] > 0; })).slice(0, 4);
  var vals = c.map(function (x) { return x[valI]; }); if (new Set(vals).size < 4) return null;
  var best = c.slice().sort(function (a, b) { return b[valI] - a[valI]; })[0];
  return { q: q, a: best[nameI], w: c.filter(function (x) { return x !== best; }).map(function (x) { return x[nameI]; }), e: c.map(function (x) { return x[nameI] + " — " + x[valI].toLocaleString("ru-RU").replace(/,/g, " ") + (unit || ""); }).join("; ") };
}
function uniqBy(arr, i) { var cnt = {}; arr.forEach(function (x) { cnt[low(x[i])] = (cnt[low(x[i])] || 0) + 1; }); return arr.filter(function (x) { return cnt[low(x[i])] === 1; }); }

var KAT = [
  { k: "davlat", n: "Davlatlar: bayroq, poytaxt, pul birligi", e: "🏳️", d: DAVLATLAR,
    card: function (x) { return [bayroq(x[1]) + " " + x[0], "Poytaxti: " + x[2], "Pul birligi: " + x[3], "Qit’a: " + x[4], x[5] ? "Davlat tili: " + x[5] : "", x[6] !== "BMT a’zosi" ? "Maqomi: " + x[6] : ""]; },
    gen: function () {
      var D = DAVLATLAR, x = rnd(D), t = Math.floor(Math.random() * 7);
      if (t === 0) return mk(bayroq(x[1]) + "\n\nBu qaysi davlat (hudud) bayrog‘i?", x[0], col(D, 0), "Poytaxti — " + x[2], { big: bayroq(x[1]), iso: x[1] });
      if (t === 1) return mk(x[0] + "ning poytaxti qaysi shahar?", x[2], col(D, 2), bayroq(x[1]) + " " + x[0] + " — " + x[2]);
      if (t === 2) return rev("Poytaxti " + x[2] + " bo‘lgan davlat qaysi?", x, D, 0, 2, bayroq(x[1]) + " " + x[0]);
      if (t === 3) return mk(x[0] + "ning pul birligi qanday ataladi?", x[3], col(D, 3), bayroq(x[1]) + " " + x[0] + " — " + x[3]);
      if (t === 4) { var u = rnd(uniqBy(D, 3)); return mk("Pul birligi «" + u[3] + "» bo‘lgan davlat qaysi?", u[0], col(D, 0), bayroq(u[1]) + " " + u[0]); }
      if (t === 5 && x[5]) return mk(x[0] + "ning davlat tili qaysi?", x[5], col(D, 5), bayroq(x[1]) + " " + x[0]);
      return mk(bayroq(x[1]) + " " + x[0] + " qaysi qit’ada joylashgan?", x[4], ["Osiyo", "Yevropa", "Afrika", "Shimoliy Amerika", "Janubiy Amerika", "Okeaniya"], "");
    } },
  { k: "til", n: "Dunyo tillari", e: "🗣️", d: TILLAR,
    card: function (x) { return [x[0] + " tili", "Til oilasi: " + x[1], "So‘zlashuvchilar: ≈" + (x[2] >= 1 ? x[2] + " mln" : Math.round(x[2] * 1000) + " ming"), "Hududi: " + x[3]]; },
    gen: function () {
      var T = TILLAR, x = rnd(T), t = Math.floor(Math.random() * 4);
      if (t === 0) return mk(x[0] + " tili qaysi til oilasiga (guruhiga) mansub?", x[1], col(T, 1), x[0] + " — " + x[1]);
      if (t === 1) return mk(x[0] + " tili asosan qayerda so‘zlashiladi?", x[3], col(T, 3), "");
      if (t === 2) return eng(T, 0, 2, "Qaysi tilda so‘zlashuvchilar eng ko‘p (ona tili + ikkinchi til)?", " mln");
      return rev("Quyidagi hududlarda so‘zlashiladigan til qaysi: " + x[3] + "?", x, T, 0, 3, "Til oilasi: " + x[1]);
    } },
  { k: "daryo", n: "Daryolar", e: "🏞️", d: DARYOLAR,
    card: function (x) { return [x[0], "Materik: " + x[1], "Davlatlar: " + x[2], "Uzunligi: ≈" + x[3] + " km", "Quyiladi: " + x[4]]; },
    gen: function () {
      var R = DARYOLAR, x = rnd(R), t = Math.floor(Math.random() * 4);
      if (t === 0) return mk(x[0] + " daryosi qayerga quyiladi?", x[4], col(R, 4), x[0] + " — " + x[3] + " km");
      if (t === 1) return mk(x[0] + " daryosi qaysi davlat(lar) hududidan oqib o‘tadi?", x[2], col(R, 2), "");
      if (t === 2) return eng(R, 0, 3, "Qaysi daryo eng uzun?", " km");
      return rev("Qaysi daryo bu davlatlar hududidan oqadi: " + x[2] + "?", x, R, 0, 2, "Quyiladi: " + x[4]);
    } },
  { k: "kol", n: "Ko‘llar", e: "💧", d: KOLLAR,
    card: function (x) { return [x[0], "Joyi: " + x[1], x[2]]; },
    gen: function () { var K = KOLLAR, x = rnd(K); return Math.random() < .5 ? rev("Qaysi ko‘l haqida gap ketmoqda: " + x[2] + "?", x, K, 0, 2, "Joyi: " + x[1]) : mk(x[0] + " qayerda joylashgan?", x[1], col(K, 1), x[2]); } },
  { k: "suv", n: "Okean, dengiz, bo‘g‘oz va kanallar", e: "🌊", d: SUVLAR,
    card: function (x) { return [x[0] + " (" + x[1] + ")", "Joyi: " + x[2], x[3]]; },
    gen: function () { var S = SUVLAR, x = rnd(S); return Math.random() < .5 ? rev("Ta’rif: " + x[3] + ". Bu nima?", x, S, 0, 3, x[2]) : mk(x[0] + " qayerda joylashgan?", x[2], col(S, 2), x[3]); } },
  { k: "tog", n: "Tog‘lar va cho‘qqilar", e: "⛰️", d: TOGLAR,
    card: function (x) { return [x[0], "Balandligi: " + x[1] + (typeof x[1] === "number" ? " m" : ""), "Tizma: " + x[2], "Davlat: " + x[3]]; },
    gen: function () {
      var T = TOGLAR, x = rnd(T), t = Math.floor(Math.random() * 3);
      if (t === 0) return eng(T, 0, 1, "Qaysi cho‘qqi eng baland?", " m");
      if (t === 1) return mk(x[0] + " qaysi davlat(lar)da joylashgan?", x[3], col(T, 3), x[0] + " — " + x[1] + (typeof x[1] === "number" ? " m" : ""));
      return mk(x[0] + " qaysi tog‘ tizmasiga mansub (yoki qanday tog‘)?", x[2], col(T, 2), "");
    } },
  { k: "chol", n: "Cho‘llar va sharsharalar", e: "🏜️", d: CHOLLAR.concat(SHARSHARALAR),
    card: function (x) { return [x[0], "Joyi: " + x[1], x[2]]; },
    gen: function () { var A = CHOLLAR.concat(SHARSHARALAR), x = rnd(A); return Math.random() < .5 ? rev("Qaysi biri haqida gap ketmoqda: " + x[2] + "?", x, A, 0, 2, "Joyi: " + x[1]) : mk(x[0] + " qayerda joylashgan?", x[1], col(A, 1), x[2]); } },
  { k: "daraxt", n: "Daraxtlar", e: "🌳", d: DARAXTLAR,
    card: function (x) { return [x[1] + " " + x[0], "Turi: " + x[2], "Vatani: " + x[3], x[4]]; },
    gen: function () { var T = DARAXTLAR, x = rnd(T), t = Math.floor(Math.random() * 3);
      if (t === 0) return rev("Qaysi daraxt haqida gap ketmoqda: " + x[4] + "?", x, T, 0, 4, x[1] + " " + x[0] + " — " + x[3]);
      if (t === 1) return mk(x[1] + " " + x[0] + "ning vatani (asosiy tarqalgan joyi) qayer?", x[3], col(T, 3), x[4]);
      return mk(x[0] + " qanday daraxt?", x[2], col(T, 2), x[4]); } },
  { k: "gul", n: "Gullar, ekinlar va ziravorlar", e: "🌸", d: GULLAR,
    card: function (x) { return [x[1] + " " + x[0], "Vatani: " + x[2], x[3]]; },
    gen: function () { var G = GULLAR, x = rnd(G); return Math.random() < .5 ? rev("Qaysi o‘simlik haqida gap ketmoqda: " + x[3] + "?", x, G, 0, 3, x[1] + " Vatani: " + x[2]) : mk(x[1] + " " + x[0] + "ning vatani qayer?", x[2], col(G, 2), x[3]); } },
  { k: "meva", n: "Mevalar va ularning vatani", e: "🍎", d: MEVALAR,
    card: function (x) { return [x[1] + " " + x[0], "Vatani: " + x[2]]; },
    gen: function () { var M = MEVALAR, x = rnd(M); return Math.random() < .7 ? mk(x[1] + " " + x[0] + "ning vatani qayer?", x[2], col(M, 2), "") : rev("Vatani «" + x[2] + "» bo‘lgan meva qaysi?", x, M, 0, 2, x[1]); } },
  { k: "sabzavot", n: "Sabzavot, poliz va dukkaklilar", e: "🥕", d: SABZAVOT,
    card: function (x) { return [x[1] + " " + x[0], "Vatani: " + x[2]]; },
    gen: function () { var M = SABZAVOT, x = rnd(M); return Math.random() < .7 ? mk(x[1] + " " + x[0] + "ning vatani qayer?", x[2], col(M, 2), "") : rev("Vatani «" + x[2] + "» bo‘lgan ekin qaysi?", x, M, 0, 2, x[1]); } },
  { k: "avto", n: "Avtomobil markalari va turlari", e: "🚗", d: AVTOLAR,
    card: function (x) { return [x[0], "Davlati: " + x[1], "Asos solingan: " + x[2] + "-yil", x[3]]; },
    extra: { t: "Avtomobil turlari", d: AVTO_TUR, card: function (x) { return ["🚙 " + x[0], x[1]]; } },
    gen: function () { var A = AVTOLAR, x = rnd(A), t = Math.floor(Math.random() * 4);
      if (t === 0) return mk(x[0] + " qaysi davlatning avtomobil markasi?", x[1], col(A, 1), x[3]);
      if (t === 1) return rev("Qaysi marka haqida gap ketmoqda: " + x[3] + "?", x, A, 0, 3, x[1] + ", " + x[2] + "-yil");
      if (t === 2) { var y = rnd(AVTO_TUR); return rev("Ta’rif: " + y[1] + ". Bu qanday avtomobil turi?", y, AVTO_TUR, 0, 1, ""); }
      var c4 = shf(A).slice(0, 4), ys = c4.map(function (r) { return r[2]; }); if (new Set(ys).size < 4) return mk(x[0] + " qaysi davlatniki?", x[1], col(A, 1), "");
      var old = c4.slice().sort(function (p, q) { return p[2] - q[2]; })[0];
      return { q: "Qaysi avtomobil markasi eng oldin asos solingan?", a: old[0], w: c4.filter(function (r) { return r !== old; }).map(function (r) { return r[0]; }), e: c4.map(function (r) { return r[0] + " — " + r[2]; }).join("; ") };
    } },
  { k: "kompaniya", n: "Mashhur kompaniyalar", e: "🏢", d: KOMPANIYALAR,
    card: function (x) { return [x[0], "Davlati: " + x[1], "Sohasi: " + x[2], "Asos solingan: " + x[3] + "-yil", "Asoschisi: " + x[4]]; },
    gen: function () { var K = KOMPANIYALAR, x = rnd(K), t = Math.floor(Math.random() * 4);
      if (t === 0) return mk(x[0] + " kompaniyasi qaysi davlatniki?", x[1], col(K, 1), x[2]);
      if (t === 1) return mk(x[0] + " qaysi soha bilan shug‘ullanadi?", x[2], col(K, 2), x[1] + ", " + x[3] + "-yil");
      if (t === 2) return rev("Asoschisi " + x[4] + " bo‘lgan kompaniya qaysi?", x, K, 0, 4, x[2]);
      return mk("Qaysi kompaniya haqida gap ketmoqda: " + x[2] + " (" + x[1] + ")?", x[0], col(K.filter(function (r) { return r[1] !== x[1]; }), 0), ""); } },
  { k: "olim", n: "Olimlar, allomalar va kashfiyotchilar", e: "🔬", d: OLIMLAR,
    card: function (x) { return [x[0], "Sohasi: " + x[1], x[2], "Vatani: " + x[3], "Davri: " + x[4]]; },
    gen: function () { var O = OLIMLAR, x = rnd(O), t = Math.floor(Math.random() * 4);
      if (t === 0) return rev("Kim: " + x[2] + "?", x, O, 0, 2, x[0] + " — " + x[3] + ", " + x[4]);
      if (t === 1) return mk(x[0] + " qaysi soha vakili?", x[1], col(O, 1), x[2]);
      if (t === 2) return mk(x[0] + "ning vatani qayer?", x[3], col(O, 3), x[2]);
      return mk(x[0] + " qaysi davrda yashagan?", x[4], col(O, 4), x[2]); } },
  { k: "urf", n: "Urf-odatlar va bayramlar", e: "🎎", d: URFLAR,
    card: function (x) { return [x[0], "Xalqi/davlati: " + x[1], x[2]]; },
    gen: function () { var U = URFLAR, x = rnd(U); return Math.random() < .6 ? rev("Qaysi urf-odat yoki bayram: " + x[2] + "?", x, U, 0, 2, x[1]) : mk("«" + x[0] + "» qaysi xalq (davlat)ning an’anasi?", x[1], col(U, 1), x[2]); } },
  { k: "obida", n: "Jahon obidalari", e: "🏛️", d: OBIDALAR,
    card: function (x) { return [x[0], "Joyi: " + x[1], x[2]]; },
    gen: function () { var B = OBIDALAR, x = rnd(B); return Math.random() < .5 ? mk(x[0] + " qayerda joylashgan?", x[1], col(B, 1), x[2]) : rev("Qaysi obida: " + x[2] + "?", x, B, 0, 2, x[1]); } }
];
function savol(k) {
  var K = k ? KAT.filter(function (c) { return c.k === k; })[0] : rnd(KAT);
  for (var i = 0; i < 20; i++) { var q = K.gen(); if (q && q.w && q.w.length >= 3) { q.kat = K.k; return q; } }
  return null;
}
window.UB = { KAT: KAT, savol: savol, bayroq: bayroq, jami: KAT.reduce(function (a, c) { return a + c.d.length + (c.extra ? c.extra.d.length : 0); }, 0) };

/* Viktorina va sinf o'yinlariga ulash (ub1 … ub16) */
var S = window.kaSavol;
if (S && S.register) KAT.forEach(function (c, i) {
  S.register("ub" + (i + 1), function () { var q = savol(c.k) || savol(c.k); return { q: q.q, a: q.a, w: q.w.slice(0, 3), steps: q.e ? ["💡 " + q.e] : [], lang: "uz" }; }, "Umumiy bilim · " + c.n);
});
