var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });

// tools/daraja/muhit.js
var g = globalThis;
g.window = g;
g.self = g.self || g;
g.document = g.document || { documentElement: { lang: "uz" }, head: { appendChild() {
} }, createElement: /* @__PURE__ */ __name(() => ({}), "createElement"), addEventListener() {
}, querySelector: /* @__PURE__ */ __name(() => null, "querySelector"), currentScript: null };
g.localStorage = g.localStorage || { getItem: /* @__PURE__ */ __name(() => null, "getItem"), setItem() {
} };
g.location = g.location || { search: "", hash: "", pathname: "/" };

// ka-savollar.js
(function() {
  "use strict";
  if (window.kaSavol) return;
  function R2(a, b) {
    return a + Math.floor(Math.random() * (b - a + 1));
  }
  __name(R2, "R");
  function RNZ(a, b) {
    var v;
    do {
      v = R2(a, b);
    } while (v === 0);
    return v;
  }
  __name(RNZ, "RNZ");
  function pick(a) {
    return a[Math.floor(Math.random() * a.length)];
  }
  __name(pick, "pick");
  function shuffle(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i];
      a[i] = a[j];
      a[j] = t;
    }
    return a;
  }
  __name(shuffle, "shuffle");
  function gcd2(a, b) {
    a = Math.abs(a);
    b = Math.abs(b);
    while (b) {
      var t = b;
      b = a % b;
      a = t;
    }
    return a;
  }
  __name(gcd2, "gcd");
  function fr(n, d) {
    if (d < 0) {
      n = -n;
      d = -d;
    }
    var g2 = gcd2(n, d) || 1;
    n /= g2;
    d /= g2;
    return d === 1 ? String(n) : n + "/" + d;
  }
  __name(fr, "fr");
  function ms(n) {
    return n < 0 ? "\u2212" + -n : String(n);
  }
  __name(ms, "ms");
  function par(n) {
    return n < 0 ? "(" + ms(n) + ")" : String(n);
  }
  __name(par, "par");
  function poly(cs, v) {
    v = v || "x";
    var deg = cs.length - 1, out = "";
    cs.forEach(function(c, i) {
      var p = deg - i;
      if (c === 0) return;
      var sign = c < 0 ? out ? " \u2212 " : "\u2212" : out ? " + " : "";
      var ac = Math.abs(c), coef = ac === 1 && p > 0 ? "" : String(ac);
      out += sign + (p === 0 ? String(ac) : coef + v + (p === 1 ? "" : p === 2 ? "\xB2" : p === 3 ? "\xB3" : "^" + p));
    });
    return out || "0";
  }
  __name(poly, "poly");
  function nearW(a, n, spread) {
    var out = [], t = 0;
    spread = Math.max(1, Math.round(spread || Math.max(2, Math.round(Math.abs(a) * 0.4) + 2)));
    while (out.length < n && t++ < 300) {
      var d = RNZ(-spread, spread), w = a + d;
      if (out.indexOf(w) < 0 && w !== a) out.push(w);
    }
    return out;
  }
  __name(nearW, "nearW");
  function pairW(x, y, n) {
    var out = [], t = 0;
    while (out.length < n && t++ < 300) {
      var s = pick([[y, x], [x, -y], [-x, y], [x + RNZ(-3, 3), y], [x, y + RNZ(-4, 4)], [-x, -y]]);
      var str = "(" + ms(s[0]) + "; " + ms(s[1]) + ")";
      if (s[0] === x && s[1] === y) continue;
      if (out.indexOf(str) < 0) out.push(str);
    }
    return out;
  }
  __name(pairW, "pairW");
  var H = { R: R2, RNZ, pick, shuffle, gcd: gcd2, fr, ms, par, poly, nearW, pairW };
  function t1(L) {
    var kinds = L === 1 ? [0, 1, 2, 3, 4, 5] : L === 2 ? [0, 2, 3, 6, 7, 8, 9, 10] : [1, 8, 9, 10, 11, 12, 13];
    var k = pick(kinds);
    var a, b, c, x0, y0, x1, x2, D;
    if (k === 0) {
      a = pick([1, 1, 2, -1, -2]);
      x0 = RNZ(-6, 6);
      y0 = R2(-9, 9);
      b = -2 * a * x0;
      c = a * x0 * x0 + y0;
      return {
        q: "y = " + poly([a, b, c]) + " parabola uchining <b>abssissasini</b> (x\u2080) toping.",
        a: x0,
        hint: "son",
        w: nearW(x0, 6, 4),
        kind: "uch-x",
        steps: ["x\u2080 = \u2212b/(2a)", "x\u2080 = \u2212(" + ms(b) + ")/(2\xB7" + ms(a) + ") = " + x0]
      };
    }
    if (k === 1) {
      a = pick([1, 2, -1, -2, 3, -3]);
      x0 = RNZ(-6, 6);
      y0 = R2(-12, 12);
      b = -2 * a * x0;
      c = a * x0 * x0 + y0;
      return {
        q: "y = " + poly([a, b, c]) + " parabola uchining koordinatalarini toping.",
        a: "(" + ms(x0) + "; " + ms(y0) + ")",
        hint: "(x\u2080; y\u2080)",
        w: pairW(x0, y0, 6),
        kind: "uch",
        type: "text",
        steps: ["x\u2080 = \u2212b/(2a) = \u2212(" + ms(b) + ")/(2\xB7" + ms(a) + ") = " + x0, "y\u2080 = f(" + ms(x0) + ") = " + y0, "Uchi: (" + ms(x0) + "; " + ms(y0) + ")"]
      };
    }
    if (k === 2) {
      a = RNZ(-5, 5);
      b = RNZ(-8, 8);
      c = R2(-9, 9);
      var up = a > 0;
      return {
        q: "y = " + poly([a, b, c]) + " parabolaning shoxlari qayerga qaragan?",
        a: up ? "yuqoriga" : "pastga",
        hint: "yuqoriga / pastga",
        w: [up ? "pastga" : "yuqoriga", "o'ngga", "chapga"],
        type: "text",
        kind: "shox",
        steps: ["Yo'nalish faqat a ning ishorasiga bog'liq", "a = " + ms(a) + (up ? " > 0 \u2192 yuqoriga" : " < 0 \u2192 pastga")]
      };
    }
    if (k === 3) {
      a = pick([1, 1, 2, -1, -2]);
      b = RNZ(-8, 8);
      c = RNZ(-12, 12);
      return {
        q: "y = " + poly([a, b, c]) + " parabola Oy o'qini qaysi nuqtada kesadi?",
        a: "(0; " + ms(c) + ")",
        hint: "(0; y)",
        w: pairW(0, c, 6),
        type: "text",
        kind: "oy",
        steps: ["Oy o'qida x = 0", "y = f(0) = " + ms(c), "Nuqta: (0; " + ms(c) + ")"]
      };
    }
    if (k === 4) {
      a = pick([1, 2, -1, 3]);
      b = RNZ(-6, 6);
      c = R2(-8, 8);
      var xq = RNZ(-4, 4), val = a * xq * xq + b * xq + c;
      return {
        q: "f(x) = " + poly([a, b, c]) + " bo'lsa, f(" + ms(xq) + ") ni toping.",
        a: val,
        hint: "son",
        w: nearW(val, 6),
        kind: "qiymat",
        steps: ["f(" + ms(xq) + ") = " + ms(a) + "\xB7" + par(xq) + "\xB2 + " + ms(b) + "\xB7" + par(xq) + " + " + ms(c), "= " + val]
      };
    }
    if (k === 5) {
      a = pick([1, 2, -1, -2]);
      x0 = RNZ(-6, 6);
      b = -2 * a * x0;
      c = R2(-9, 9);
      return {
        q: "y = " + poly([a, b, c]) + " parabolaning simmetriya o'qi tenglamasini toping.",
        a: "x = " + ms(x0),
        hint: "x = son",
        w: nearW(x0, 6, 4).map(function(v) {
          return "x = " + ms(v);
        }),
        type: "text",
        kind: "simm",
        steps: ["Simmetriya o'qi: x = \u2212b/(2a)", "x = \u2212(" + ms(b) + ")/(2\xB7" + ms(a) + ") = " + x0]
      };
    }
    if (k === 6) {
      a = pick([1, 1, -1]);
      x1 = RNZ(-7, 7);
      x2 = RNZ(-7, 7);
      if (x1 === x2) x2 = x1 + pick([1, 2, 3]);
      b = -a * (x1 + x2);
      c = a * x1 * x2;
      var srt = [x1, x2].sort(function(p, q) {
        return p - q;
      });
      return {
        q: "y = " + poly([a, b, c]) + " funksiyaning nollarini (x o'qi bilan kesishish nuqtalarini) toping.",
        a: ms(srt[0]) + "; " + ms(srt[1]),
        hint: "x\u2081; x\u2082",
        type: "text",
        kind: "nol",
        w: shuffle([ms(srt[0]) + "; " + ms(srt[1] + 1), ms(srt[0] - 1) + "; " + ms(srt[1]), ms(-srt[0]) + "; " + ms(-srt[1]), ms(srt[0]) + "; " + ms(srt[1] + 2), ms(srt[0] + 1) + "; " + ms(srt[1] - 1), "nollari yo'q"]).slice(0, 5),
        steps: ["y = 0: " + poly([a, b, c]) + " = 0", "D = " + par(b) + "\xB2 \u2212 4\xB7" + par(a) + "\xB7" + par(c) + " = " + ms(b * b - 4 * a * c), "x\u2081 = " + ms(srt[0]) + ", x\u2082 = " + ms(srt[1])]
      };
    }
    if (k === 7) {
      a = pick([1, 2, -1]);
      b = RNZ(-8, 8);
      c = RNZ(-8, 8);
      D = b * b - 4 * a * c;
      var cnt = D > 0 ? 2 : D === 0 ? 1 : 0;
      return {
        q: "y = " + poly([a, b, c]) + " parabola x o'qini nechta nuqtada kesadi?",
        a: cnt,
        hint: "son",
        w: [0, 1, 2, 3].filter(function(v) {
          return v !== cnt;
        }),
        kind: "ildiz-soni",
        steps: ["D = b\xB2 \u2212 4ac = " + b * b + " \u2212 4\xB7" + ms(a) + "\xB7" + ms(c) + " = " + D, D > 0 ? "D > 0 \u2192 2 nuqta" : D === 0 ? "D = 0 \u2192 1 nuqta" : "D < 0 \u2192 kesmaydi (0)"]
      };
    }
    if (k === 8) {
      a = pick([1, 2, -1, -2, 3]);
      x0 = RNZ(-5, 5);
      y0 = R2(-10, 10);
      b = -2 * a * x0;
      c = a * x0 * x0 + y0;
      var mn = a > 0;
      return {
        q: "y = " + poly([a, b, c]) + " funksiyaning eng " + (mn ? "kichik" : "katta") + " qiymatini toping.",
        a: y0,
        hint: "son",
        w: nearW(y0, 6),
        kind: "ekstremum",
        steps: [
          "a = " + ms(a) + (mn ? " > 0 \u2192 uchida eng kichik qiymat" : " < 0 \u2192 uchida eng katta qiymat"),
          "x\u2080 = \u2212b/(2a) = " + x0,
          "y\u2080 = f(" + ms(x0) + ") = " + y0
        ]
      };
    }
    if (k === 9) {
      a = pick([1, 2, -1, -3]);
      var m = RNZ(-5, 5), n = R2(-9, 9);
      return {
        q: "y = " + (a === 1 ? "" : a === -1 ? "\u2212" : ms(a)) + "(x " + (m > 0 ? "\u2212 " + m : "+ " + -m) + ")\xB2" + (n > 0 ? " + " + n : n < 0 ? " \u2212 " + -n : "") + " parabolaning uchini toping.",
        a: "(" + ms(m) + "; " + ms(n) + ")",
        hint: "(x\u2080; y\u2080)",
        w: pairW(m, n, 6),
        type: "text",
        kind: "kanonik",
        steps: ["y = a(x \u2212 m)\xB2 + n ko'rinishida uchi (m; n)", "Uchi: (" + ms(m) + "; " + ms(n) + ")"]
      };
    }
    if (k === 10) {
      a = pick([1, 2, -1, -2]);
      x0 = RNZ(-5, 5);
      b = -2 * a * x0;
      c = R2(-9, 9);
      var osh = a > 0 ? "[" + ms(x0) + "; +\u221E)" : "(\u2212\u221E; " + ms(x0) + "]";
      return {
        q: "y = " + poly([a, b, c]) + " funksiya qaysi oraliqda <b>o'suvchi</b>?",
        a: osh,
        hint: "oraliq",
        type: "text",
        kind: "monoton",
        w: [a > 0 ? "(\u2212\u221E; " + ms(x0) + "]" : "[" + ms(x0) + "; +\u221E)", "(\u2212\u221E; +\u221E)", "[" + ms(-x0) + "; +\u221E)", "(\u2212\u221E; " + ms(-x0) + "]"],
        steps: ["x\u2080 = \u2212b/(2a) = " + x0, a > 0 ? "a > 0 \u2192 uchidan o'ngda o'sadi" : "a < 0 \u2192 uchidan chapda o'sadi", "Javob: " + osh]
      };
    }
    if (k === 11) {
      a = pick([1, 2, -1, -2]);
      x0 = RNZ(-5, 5);
      y0 = R2(-9, 9);
      b = -2 * a * x0;
      c = a * x0 * x0 + y0;
      var E = a > 0 ? "[" + ms(y0) + "; +\u221E)" : "(\u2212\u221E; " + ms(y0) + "]";
      return {
        q: "y = " + poly([a, b, c]) + " funksiyaning qiymatlar sohasini (E(y)) toping.",
        a: E,
        hint: "oraliq",
        type: "text",
        kind: "soha",
        w: [a > 0 ? "(\u2212\u221E; " + ms(y0) + "]" : "[" + ms(y0) + "; +\u221E)", "(\u2212\u221E; +\u221E)", "[" + ms(x0) + "; +\u221E)", "(\u2212\u221E; " + ms(-y0) + "]"],
        steps: ["Uchi: (" + x0 + "; " + y0 + ")", a > 0 ? "Shoxlari yuqoriga \u2192 y \u2265 " + y0 : "Shoxlari pastga \u2192 y \u2264 " + y0, "E(y) = " + E]
      };
    }
    if (k === 12) {
      x1 = RNZ(-6, 6);
      x2 = RNZ(-6, 6);
      if (x1 === x2) x2 = x1 + 2;
      b = -(x1 + x2);
      c = x1 * x2;
      return {
        q: "Nollari x\u2081 = " + ms(x1) + " va x\u2082 = " + ms(x2) + " bo'lgan y = x\xB2 + bx + c funksiyada b va c ni toping.",
        a: "b = " + ms(b) + ", c = " + ms(c),
        hint: "b, c",
        type: "text",
        kind: "tuzish",
        w: shuffle([[-b, c], [b, -c], [-b, -c], [x1, x2], [b + 1, c], [b, c + 1], [b - 1, c]].filter(function(v) {
          return v[0] !== b || v[1] !== c;
        }).map(function(v) {
          return "b = " + ms(v[0]) + ", c = " + ms(v[1]);
        })).slice(0, 5),
        steps: [
          "Vyet: x\u2081 + x\u2082 = \u2212b \u2192 b = \u2212(" + ms(x1) + " + " + ms(x2) + ") = " + ms(b),
          "x\u2081\xB7x\u2082 = c \u2192 c = " + ms(x1) + "\xB7" + ms(x2) + " = " + ms(c)
        ]
      };
    }
    a = pick([1, -1, 2, -2]);
    x0 = RNZ(-4, 4);
    y0 = R2(-8, 8);
    b = -2 * a * x0;
    c = a * x0 * x0 + y0;
    var kk = y0 + pick([-3, -1, 0, 0, 2, 5]);
    var n2 = kk === y0 ? 1 : a > 0 && kk > y0 || a < 0 && kk < y0 ? 2 : 0;
    return {
      q: "y = " + poly([a, b, c]) + " bo'lsa, f(x) = " + ms(kk) + " tenglamasi nechta ildizga ega?",
      a: n2,
      hint: "son",
      w: [0, 1, 2, 3].filter(function(v) {
        return v !== n2;
      }),
      kind: "kesish",
      steps: [
        "Uchi: (" + x0 + "; " + y0 + "), a = " + ms(a) + (a > 0 ? " (shoxlar yuqoriga)" : " (shoxlar pastga)"),
        "y = " + ms(kk) + " gorizontal to'g'ri chiziq uch qiymati " + ms(y0) + " bilan solishtiriladi",
        n2 === 1 ? "To'g'ri chiziq uchidan o'tadi \u2192 1 ildiz" : n2 === 2 ? "To'g'ri chiziq parabolani 2 joyda kesadi \u2192 2 ildiz" : "Kesishmaydi \u2192 ildiz yo'q (0)"
      ]
    };
  }
  __name(t1, "t1");
  var REG = { t1 };
  var TITLES = { t1: "Kvadrat funksiya va uning grafigi" };
  function eqKey(v) {
    var s = String(v).replace(/<[^>]+>/g, "").replace(/[−–—]/g, "-").replace(/\s+/g, "").replace(/,(?=\d{1,2}(\D|$))/g, ".").toLowerCase();
    var num2 = /* @__PURE__ */ __name(function(t) {
      var m = /^(-?\d+(?:\.\d+)?)(?:\/(-?\d+(?:\.\d+)?))?$/.exec(t);
      if (!m) return null;
      var d = m[2] != null ? +m[2] : 1;
      if (!d) return null;
      return String(Math.round(+m[1] / d * 1e9) / 1e9);
    }, "num");
    var n = num2(s);
    if (n != null) return "n:" + n;
    if (/^[-\d.\/;]+$/.test(s) && s.indexOf(";") > -1) {
      var parts = s.split(";").map(function(t) {
        return num2(t);
      });
      if (parts.every(function(t) {
        return t != null;
      })) return "l:" + parts.sort().join(";");
    }
    return "s:" + s;
  }
  __name(eqKey, "eqKey");
  function tidy(v) {
    if (typeof v !== "string") return v;
    return v.replace(/(^|[^\d.,\/])1(π|√)/g, "$1$2").replace(/\+ [−-](?=\s?\d|\s?[a-z(√])/g, "\u2212 ").replace(/([^\w(]|^)[−-] [−-](?=\s?\d)/g, "$1+ ").replace(/(^|[\s(=+−\-·:;])1(?=[xyzab](?![a-zA-Z']))/g, "$1").replace(/([a-z])¹(?![⁰¹²³⁴⁵⁶⁷⁸⁹])/g, "$1").replace(/·\s?[−-](\d+(?:[.,]\d+)?)/g, "\xB7(\u2212$1)");
  }
  __name(tidy, "tidy");
  function clean(p) {
    p.q = tidy(p.q);
    if (typeof p.a === "string") p.a = tidy(p.a);
    if (Array.isArray(p.w)) p.w = p.w.map(tidy);
    if (Array.isArray(p.steps)) p.steps = p.steps.map(tidy);
    else if (typeof p.steps === "string") p.steps = [tidy(p.steps)];
    var A = String(p.a), AK = eqKey(A), seen = {}, out = [];
    seen[AK] = 1;
    (p.w || []).forEach(function(w) {
      var s = typeof w === "number" && isFinite(w) && Math.round(w) !== w ? String(Math.round(w * 100) / 100) : String(w);
      s = s.replace(/\d+\.\d{4,}/g, function(x) {
        return String(+(+x).toPrecision(3));
      });
      var k = eqKey(s);
      if (s === A || s === "" || s === "NaN" || s === "undefined" || seen[k]) return;
      seen[k] = 1;
      out.push(s);
    });
    if (out.length < 3) {
      var base = parseFloat(A);
      if (!isNaN(base) && /^-?\d+(\.\d+)?$/.test(A)) {
        nearW(base, 6).forEach(function(v) {
          if (base > 0 && v <= 0) return;
          v = Math.round(v * 1e4) / 1e4;
          var s = String(v), k = eqKey(s);
          if (out.length >= 5 || s === A || seen[k]) return;
          seen[k] = 1;
          out.push(s);
        });
      }
    }
    p.w = out;
    return p;
  }
  __name(clean, "clean");
  var TRL = {}, TRL_BASE = (function() {
    try {
      var sc = document.currentScript || document.querySelector('script[src*="ka-savollar.js"]');
      return sc && sc.src ? sc.src.replace(/[^\/]*$/, "") : "";
    } catch (e) {
      return "";
    }
  })();
  function curLang() {
    try {
      var f = document.documentElement.getAttribute("data-til-force");
      if (f) return f;
      if (window.kaTil && kaTil.get) return kaTil.get();
      var m = /[?&]til=(uz|ru|en|kk|ky)\b/.exec(location.search);
      return m && m[1] || localStorage.getItem("ka.til") || "uz";
    } catch (e) {
      return "uz";
    }
  }
  __name(curLang, "curLang");
  function normTpl(q) {
    return String(q).replace(/\d+/g, "#").replace(/\s+/g, " ").trim();
  }
  __name(normTpl, "normTpl");
  function addJs(src) {
    return new Promise(function(ok) {
      var s = document.createElement("script");
      s.src = src;
      s.onload = ok;
      s.onerror = ok;
      document.head.appendChild(s);
    });
  }
  __name(addJs, "addJs");
  function loadLang(l) {
    if (!l || l === "uz" || TRL[l]) return Promise.resolve();
    var extra = l === "en" && !window.KA_SAVOL_EN ? addJs(TRL_BASE + "ka-savol-en-qadam.js?v=20261030c") : null;
    return Promise.all([addJs(TRL_BASE + "ka-savol-tr-" + l + ".js"), extra]).then(function() {
      TRL[l] = window.KA_SAVOL_TR && window.KA_SAVOL_TR[l] || {};
    });
  }
  __name(loadLang, "loadLang");
  function forcedEn() {
    try {
      return document.documentElement.getAttribute("data-til-force") === "en";
    } catch (e) {
      return false;
    }
  }
  __name(forcedEn, "forcedEn");
  function localize(p, Lf) {
    var L = typeof Lf === "string" ? Lf : curLang();
    if (!p || L === "uz" || !TRL[L] || !p.topic || p.lang === L) return p;
    var tpl = (TRL[L][p.topic] || {})[normTpl(p.q)], nq = null;
    if (tpl) {
      var nums = String(p.q).match(/\d+/g) || [], k = 0;
      if ((tpl.match(/#/g) || []).length === nums.length) nq = tpl.replace(/#/g, function() {
        return nums[k++];
      });
    }
    if (nq == null && L === "en" && window.KA_SAVOL_EN && KA_SAVOL_EN.question) nq = KA_SAVOL_EN.question(p.q);
    if (nq == null) return p;
    p.q_uz = p.q;
    p.q = nq;
    p.lang = L;
    if (L === "en" && window.KA_SAVOL_EN) {
      if (p.steps) {
        p.steps_uz = p.steps;
        p.steps = KA_SAVOL_EN.steps(Array.isArray(p.steps) ? p.steps : [p.steps]);
      }
      if (typeof p.a === "string" && KA_SAVOL_EN.hasUz(p.a)) {
        var a2 = KA_SAVOL_EN.step(p.a);
        if (KA_SAVOL_EN.hasUz(a2)) p.lang = "uz-a";
        else p.a = a2;
      }
      if (p.w) p.w = p.w.map(function(w) {
        return typeof w === "string" && KA_SAVOL_EN.hasUz(w) ? KA_SAVOL_EN.step(w) : w;
      });
      if (p.w && p.w.some(function(w) {
        return KA_SAVOL_EN.hasUz(w);
      })) p.lang = "uz-a";
    }
    return p;
  }
  __name(localize, "localize");
  function get(id, level) {
    var f = REG[id];
    if (!f) return null;
    var L = level ? level : pick([1, 2, 3]);
    var p = clean(f(L));
    p.level = L;
    p.topic = id;
    return localize(p);
  }
  __name(get, "get");
  var GROUPS = {
    t3: ["t68", "t31", "t29"],
    t29: ["t31", "t68", "t3"],
    t30: ["t33", "t69", "t29"],
    t31: ["t3", "t68", "t29"],
    t33: ["t69", "t34", "t35"],
    t34: ["t33", "t69", "t35"],
    t35: ["t33", "t69", "t36"],
    t36: ["t33", "t35", "t69"],
    t68: ["t3", "t31", "t29"],
    t69: ["t33", "t34", "t35"],
    t19: ["t22", "t25", "t21", "a6"],
    t20: ["t23", "t26", "t67"],
    t21: ["t28", "t67", "a6"],
    t22: ["t19", "t25", "t24"],
    t23: ["t20", "t26", "t67"],
    t24: ["t22", "t23", "t28"],
    t25: ["t22", "t19", "t26"],
    t26: ["t23", "t20", "t25"],
    t27: ["t19", "t22", "t56"],
    t28: ["t21", "t67", "t20"],
    t67: ["t20", "t23", "t21"],
    t7: ["t1", "t6", "t5"],
    t16: ["t62", "t64", "t15"],
    t37: ["t39", "t38"],
    t38: ["t37", "t39"],
    t41: ["t40", "t44"],
    t42: ["t43", "t46", "t49"],
    t43: ["t42", "t48", "t46"],
    t45: ["t44", "t42"],
    t46: ["t47", "t43", "t42"],
    t47: ["t46", "t43", "t48"],
    t48: ["t43", "t49", "t46"],
    t49: ["t48", "t43", "t42"],
    t50: ["t45", "t42", "t44"],
    t53: ["t2", "t12", "a8"],
    t56: ["a5", "t57"],
    t57: ["t56", "a5"],
    t60: ["t70", "t59"],
    t62: ["a6", "t16", "t18"],
    t65: ["t20", "t15", "t6"],
    t70: ["t60", "t59"],
    a6: ["t19", "t62", "a3"],
    a7: ["a3", "a4"]
  };
  function pack(id, level, n) {
    var f = REG[id];
    if (!f) return [];
    var out = [], seen = {};
    function lvlFor() {
      return level ? level : out.length * 3 < n ? 1 : out.length * 3 < 2 * n ? 2 : 3;
    }
    __name(lvlFor, "lvlFor");
    var onlyEn = !!((forcedEn() || /^sat/.test(id)) && TRL.en);
    function tryAdd(fn, src, L2) {
      var p2 = clean(fn(L2));
      if (onlyEn) {
        p2.topic = p2.topic || src;
        localize(p2, "en");
        if (p2.lang !== "en") return false;
      }
      if (seen[p2.q]) return false;
      seen[p2.q] = 1;
      p2.level = L2;
      p2.topic = p2.topic || src;
      out.push(p2);
      return true;
    }
    __name(tryAdd, "tryAdd");
    var t = 0;
    while (out.length < n && t++ < n * 30) tryAdd(f, id, lvlFor());
    var grp = (GROUPS[id] || []).filter(function(g2) {
      return REG[g2];
    });
    for (var gi = 0; gi < grp.length && out.length < n; gi++) {
      var gf = REG[grp[gi]], t2 = 0;
      while (out.length < n && t2++ < n * 20) tryAdd(gf, grp[gi], lvlFor());
    }
    var t3 = 0;
    while (out.length < n && t3++ < n * (onlyEn ? 40 : 10)) {
      var L = lvlFor(), p = clean(f(L));
      p.level = L;
      p.topic = p.topic || id;
      if (onlyEn) {
        localize(p, "en");
        if (p.lang !== "en") continue;
      }
      out.push(p);
    }
    out.forEach(function(p2) {
      p2.cx = cx(p2);
    });
    out.sort(function(a, b) {
      return a.level - b.level || a.cx - b.cx;
    });
    out.forEach(function(p2) {
      localize(p2, onlyEn ? "en" : null);
    });
    return out;
  }
  __name(pack, "pack");
  function cx(p) {
    var q = String(p && p.q || "").replace(/<[^>]+>/g, " "), s = 0;
    (q.match(/\d+(?:[.,]\d+)?/g) || []).forEach(function(n) {
      s += Math.log(1 + Math.abs(parseFloat(n.replace(",", ".")) || 0)) / Math.LN10 + 0.4;
    });
    s += (q.match(/[+\-−×·*/÷^√∛∫∑πₙ²³⁴]|sin|cos|tg|ctg|log|lg|ln|lim|arc/g) || []).length * 0.7;
    s += (q.match(/[()\[\]{}|]/g) || []).length * 0.25;
    s += q.length / 60;
    s += (p && p.steps ? p.steps.length || 1 : 0) * 0.5;
    return Math.round(s * 100) / 100;
  }
  __name(cx, "cx");
  function num(v) {
    var t = String(v == null ? "" : v).replace(/<[^>]+>/g, "").replace(/[−–—]/g, "-").replace(/\s+/g, "").replace(",", ".");
    var m = /^(-?\d+(?:\.\d+)?)\/(\d+(?:\.\d+)?)$/.exec(t);
    if (m && +m[2]) return +m[1] / +m[2];
    return /^-?\d+(\.\d+)?%?$/.test(t) ? parseFloat(t) : NaN;
  }
  __name(num, "num");
  function near(a, b) {
    return Math.abs(a - b) < 1e-9 * Math.max(1, Math.abs(a), Math.abs(b));
  }
  __name(near, "near");
  var WHY = {
    uz: {
      sign: "Ishora xatosi: siz tanlagan javob to'g'ri javobning qarama-qarshi ishoralisi. Minus ishorani qayerda yo'qotganingizni qadamlardan toping.",
      ten: "Xona (vergul) xatosi: javob 10 marta {k}. Vergul yoki nollarni sanashda adashilgan.",
      two: "2 marta farq: javob 2 marta {k}. \xAB2 ga bo'lish\xBB yoki \xAB2 ga ko'paytirish\xBB qadami tushib qolgan (masalan, 2a, \xBD, ikki tomon).",
      sq: "Kvadrat va ildiz chalkashgan: siz {k}.",
      sqA: "to'g'ri javobning kvadratini oldingiz",
      sqB: "to'g'ri javobning ildizini oldingiz",
      one: "1 ga farq: oxirgi hisoblashda yoki o'nlikdan o'tkazishda adashilgan. Har bir amalni qayta tekshiring.",
      close: "Javob juda yaqin (farqi {d}) \u2014 yo'l to'g'ri, lekin oxirgi hisoblash qadamida xato bor.",
      rev: "Raqamlar o'rni almashgan: {g} emas, {a}.",
      bigger: "katta",
      smaller: "kichik",
      gen: "To'g'ri javobdan {d} ga farq qiladi. Yechim qadamlarini o'z ishlashingiz bilan birma-bir solishtiring \u2014 qaysi amalda farq paydo bo'lganini toping.",
      txt: "Bu javob shartga mos kelmaydi. Yechim qadamlarini solishtiring: qaysi bosqichda yo'l ajralganini toping.",
      none: "Javob berilmadi \u2014 vaqt tugadi. To'g'ri javob: {a}."
    },
    en: {
      sign: "Sign error: your answer is the opposite of the correct one. Find where the minus sign was lost in the steps.",
      ten: "Place-value error: your answer is 10 times {k}. A decimal point or a zero was miscounted.",
      two: "Off by a factor of 2: your answer is 2 times {k}. A \u201Cdivide by 2\u201D or \u201Cmultiply by 2\u201D step was skipped.",
      sq: "Square and square root mixed up: you {k}.",
      sqA: "squared the correct answer",
      sqB: "took the square root of the correct answer",
      one: "Off by 1: a slip in the last calculation or in carrying. Re-check each operation.",
      close: "Very close (difference {d}) \u2014 the method is right, but the last calculation step is wrong.",
      rev: "Digits reversed: not {g}, but {a}.",
      bigger: "too large",
      smaller: "too small",
      gen: "It differs from the correct answer by {d}. Compare your work with the solution steps one by one to find the step where it went wrong.",
      txt: "This answer does not satisfy the condition. Compare the steps to see where your work went off track.",
      none: "No answer \u2014 time ran out. The correct answer is {a}."
    }
  };
  function why(p, got, lang) {
    var L = WHY[lang] || WHY[/^sat/.test(p && p.topic || "") ? "en" : curLang() === "en" ? "en" : "uz"];
    var A = String(p && p.a != null ? p.a : ""), G = got == null ? "" : String(got);
    function f(t, o) {
      return t.replace(/\{(\w)\}/g, function(_, k) {
        return o[k];
      });
    }
    __name(f, "f");
    if (!G || /^—/.test(G)) return f(L.none, { a: A });
    var a = num(A), g2 = num(G), r;
    if (isNaN(a) || isNaN(g2)) return f(L.txt, { g: G, a: A });
    var d = Math.round(Math.abs(a - g2) * 1e3) / 1e3;
    if (a !== 0 && near(g2, -a)) return L.sign;
    if (a !== 0 && g2 !== 0) {
      r = g2 / a;
      if (near(r, 10) || near(r, 100) || near(r, 0.1) || near(r, 0.01)) return f(L.ten, { k: r > 1 ? L.bigger : L.smaller });
      if (near(r, 2) || near(r, 0.5) || near(r, -2) || near(r, -0.5)) return f(L.two, { k: Math.abs(r) > 1 ? L.bigger : L.smaller });
      if (Math.abs(a) > 1 && (near(g2, a * a) || near(g2 * g2, a))) return f(L.sq, { k: near(g2, a * a) ? L.sqA : L.sqB });
    }
    var sa = String(Math.abs(a)), sg = String(Math.abs(g2));
    if (sa.length > 1 && sa.split("").reverse().join("") === sg) return f(L.rev, { g: G, a: A });
    if (near(d, 1) && Math.abs(a) >= 3) return L.one;
    if (Math.abs(a) >= 20 && d / Math.abs(a) <= 0.06) return f(L.close, { d });
    return f(L.gen, { g: G, a: A, d });
  }
  __name(why, "why");
  function sig(id, limit) {
    var f = REG[id];
    if (!f) return 0;
    var seen = {}, c = 0;
    for (var i = 0; i < (limit || 400); i++) {
      var q = f(i % 3 + 1).q;
      if (!seen[q]) {
        seen[q] = 1;
        c++;
      }
    }
    return c;
  }
  __name(sig, "sig");
  window.addEventListener("ka-til", function(e) {
    var l = e && e.detail;
    loadLang(l).then(function() {
      try {
        window.dispatchEvent(new CustomEvent("ka-savol-lang", { detail: l }));
      } catch (x) {
      }
    });
  });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function() {
    loadLang(curLang());
  });
  else loadLang(curLang());
  window.kaSavol = {
    H,
    has: /* @__PURE__ */ __name(function(id) {
      return !!REG[id];
    }, "has"),
    fn: /* @__PURE__ */ __name(function(id) {
      return REG[id] || null;
    }, "fn"),
    // asl generator (boshqa fayllar uni kengaytirishi uchun)
    title: /* @__PURE__ */ __name(function(id) {
      return TITLES[id] || id;
    }, "title"),
    ids: /* @__PURE__ */ __name(function() {
      return Object.keys(REG);
    }, "ids"),
    register: /* @__PURE__ */ __name(function(id, fn, title) {
      REG[id] = fn;
      if (title) TITLES[id] = title;
    }, "register"),
    registerAll: /* @__PURE__ */ __name(function(obj, titles) {
      for (var k in obj) REG[k] = obj[k];
      if (titles) for (var t in titles) TITLES[t] = titles[t];
    }, "registerAll"),
    get,
    pack,
    cx,
    why,
    setLang: loadLang,
    lang: curLang,
    ready: /* @__PURE__ */ __name(function() {
      return loadLang(curLang());
    }, "ready"),
    sig
  };
})();

// ka-savollar-2.js
(function() {
  "use strict";
  var S = window.kaSavol;
  if (!S) return;
  var H = S.H, R2 = H.R, RNZ = H.RNZ, pick = H.pick, shuffle = H.shuffle, gcd2 = H.gcd, fr = H.fr, ms = H.ms, par = H.par, poly = H.poly, nearW = H.nearW;
  function iv(a, b) {
    return "(" + ms(a) + "; " + ms(b) + ")";
  }
  __name(iv, "iv");
  function wIv(a, b) {
    return ["[" + ms(a) + "; " + ms(b) + "]", "(\u2212\u221E; " + ms(a) + ")\u222A(" + ms(b) + "; +\u221E)", "(" + ms(a - 1) + "; " + ms(b) + ")", "(" + ms(a) + "; " + ms(b + 1) + ")", "(\u2212\u221E; " + ms(b) + ")"];
  }
  __name(wIv, "wIv");
  function wTxt(right, list) {
    return list.filter(function(x) {
      return x !== right;
    });
  }
  __name(wTxt, "wTxt");
  var G = {};
  G.t2 = function(L) {
    var x1 = RNZ(-6, 6), x2 = RNZ(-6, 6);
    if (x1 === x2) x2 = x1 + 2;
    if (x1 > x2) {
      var t = x1;
      x1 = x2;
      x2 = t;
    }
    var a = L === 1 ? 1 : pick([1, 1, -1]);
    var b = -a * (x1 + x2), c = a * x1 * x2;
    var k = pick(L === 1 ? [0, 0, 1] : [0, 1, 2, 3]);
    var expr = poly([a, b, c]);
    if (k === 0) {
      var ans = a > 0 ? "(\u2212\u221E; " + ms(x1) + ")\u222A(" + ms(x2) + "; +\u221E)" : iv(x1, x2);
      return {
        q: expr + " > 0 tengsizlikni yeching.",
        a: ans,
        hint: "oraliq",
        type: "text",
        w: wTxt(ans, [iv(x1, x2), "(\u2212\u221E; " + ms(x1) + ")\u222A(" + ms(x2) + "; +\u221E)", "[" + ms(x1) + "; " + ms(x2) + "]", "(\u2212\u221E; +\u221E)", "yechimi yo'q"]),
        steps: ["Ildizlar: x\u2081 = " + ms(x1) + ", x\u2082 = " + ms(x2), "a = " + ms(a) + (a > 0 ? " > 0 \u2192 ildizlardan tashqarida musbat" : " < 0 \u2192 ildizlar orasida musbat"), "Javob: " + ans]
      };
    }
    if (k === 1) {
      var ans2 = a > 0 ? iv(x1, x2) : "(\u2212\u221E; " + ms(x1) + ")\u222A(" + ms(x2) + "; +\u221E)";
      return {
        q: expr + " < 0 tengsizlikni yeching.",
        a: ans2,
        hint: "oraliq",
        type: "text",
        w: wTxt(ans2, [iv(x1, x2), "(\u2212\u221E; " + ms(x1) + ")\u222A(" + ms(x2) + "; +\u221E)", "[" + ms(x1) + "; " + ms(x2) + "]", "(\u2212\u221E; +\u221E)", "yechimi yo'q"]),
        steps: ["Ildizlar: x\u2081 = " + ms(x1) + ", x\u2082 = " + ms(x2), "a = " + ms(a) + (a > 0 ? " > 0 \u2192 ildizlar orasida manfiy" : " < 0 \u2192 ildizlardan tashqarida manfiy"), "Javob: " + ans2]
      };
    }
    if (k === 2) {
      a = 1;
      b = -(x1 + x2);
      c = x1 * x2;
      var cnt = Math.max(0, x2 - x1 - 1);
      return {
        q: poly([a, b, c]) + " < 0 tengsizlik nechta butun yechimga ega?",
        a: cnt,
        hint: "son",
        w: nearW(cnt, 5, 3).filter(function(v) {
          return v >= 0;
        }),
        steps: ["Yechim: " + iv(x1, x2), "Orasidagi butun sonlar: " + (x2 - x1 - 1 > 0 ? x1 + 1 + " \u2026 " + (x2 - 1) : "yo'q"), "Javob: " + cnt + " ta"]
      };
    }
    var xq = RNZ(-8, 8), val = a * xq * xq + b * xq + c;
    var sg = val > 0 ? "musbat" : val < 0 ? "nolga teng emas \u2014 manfiy" : "nolga teng";
    sg = val > 0 ? "musbat" : val < 0 ? "manfiy" : "nol";
    return {
      q: "f(x) = " + expr + " bo'lsa, f(" + ms(xq) + ") qiymati musbat, manfiy yoki nolmi?",
      a: sg,
      hint: "musbat / manfiy / nol",
      type: "text",
      w: wTxt(sg, ["musbat", "manfiy", "nol"]),
      steps: ["f(" + ms(xq) + ") = " + val, "Javob: " + sg]
    };
  };
  G.t3 = function(L) {
    var tri = pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [7, 24, 25], [9, 12, 15], [20, 21, 29]]);
    var k = pick(L === 1 ? [0, 1, 4] : L === 2 ? [0, 1, 2, 3, 4] : [2, 3, 5, 6]);
    var s = tri[0], cs = tri[1], h = tri[2];
    if (k === 0) return {
      q: "sin \u03B1 = " + fr(s, h) + " va \u03B1 \u2014 birinchi chorak burchagi. cos \u03B1 ni toping.",
      a: fr(cs, h),
      hint: "kasr",
      type: "text",
      w: [fr(s, h), fr(h, cs), fr(cs, s), "\u2212" + fr(cs, h), fr(s, cs)],
      steps: ["sin\xB2\u03B1 + cos\xB2\u03B1 = 1", "cos\xB2\u03B1 = 1 \u2212 (" + fr(s, h) + ")\xB2 = " + fr(cs * cs, h * h), "cos \u03B1 = " + fr(cs, h) + " (1-chorakda musbat)"]
    };
    if (k === 1) return {
      q: "cos \u03B1 = " + fr(cs, h) + ", \u03B1 \u2208 (0\xB0; 90\xB0). sin \u03B1 ni toping.",
      a: fr(s, h),
      hint: "kasr",
      type: "text",
      w: [fr(cs, h), fr(h, s), fr(s, cs), "\u2212" + fr(s, h), fr(cs, s)],
      steps: ["sin\xB2\u03B1 = 1 \u2212 cos\xB2\u03B1 = " + fr(s * s, h * h), "sin \u03B1 = " + fr(s, h)]
    };
    if (k === 2) return {
      q: "sin \u03B1 = " + fr(s, h) + ", \u03B1 \u2014 1-chorak. tg \u03B1 ni toping.",
      a: fr(s, cs),
      hint: "kasr",
      type: "text",
      w: [fr(cs, s), fr(s, h), fr(cs, h), "\u2212" + fr(s, cs), fr(h, cs)],
      steps: ["cos \u03B1 = " + fr(cs, h), "tg \u03B1 = sin \u03B1 / cos \u03B1 = " + fr(s, h) + " : " + fr(cs, h) + " = " + fr(s, cs)]
    };
    if (k === 3) return {
      q: "tg \u03B1 = " + fr(s, cs) + " bo'lsa, ctg \u03B1 ni toping.",
      a: fr(cs, s),
      hint: "kasr",
      type: "text",
      w: [fr(s, cs), "\u2212" + fr(cs, s), fr(s, h), fr(cs, h), "1"],
      steps: ["tg \u03B1 \xB7 ctg \u03B1 = 1", "ctg \u03B1 = 1 / tg \u03B1 = " + fr(cs, s)]
    };
    if (k === 4) {
      var ang = pick([[0, "0", "1", "0"], [30, "1/2", "\u221A3/2", "\u221A3/3"], [45, "\u221A2/2", "\u221A2/2", "1"], [60, "\u221A3/2", "1/2", "\u221A3"], [90, "1", "0", "aniqlanmagan"]]);
      var fn = pick(["sin", "cos", "tg"]), idx = fn === "sin" ? 1 : fn === "cos" ? 2 : 3;
      return {
        q: fn + " " + ang[0] + "\xB0 ni hisoblang.",
        a: ang[idx],
        hint: "qiymat",
        type: "text",
        w: wTxt(ang[idx], ["0", "1/2", "\u221A2/2", "\u221A3/2", "1", "\u221A3"]).slice(0, 4),
        steps: ["Jadval qiymati: " + fn + " " + ang[0] + "\xB0 = " + ang[idx]]
      };
    }
    if (k === 5) {
      var n = R2(2, 9);
      return {
        q: "Soddalashtiring: " + n + "\xB7(sin\xB2\u03B1 + cos\xB2\u03B1) + " + n + " = ?",
        a: 2 * n,
        hint: "son",
        w: nearW(2 * n, 5),
        steps: ["sin\xB2\u03B1 + cos\xB2\u03B1 = 1", n + "\xB71 + " + n + " = " + 2 * n]
      };
    }
    var m = R2(2, 9);
    return {
      q: "Soddalashtiring: (1 \u2212 cos\xB2\u03B1)\xB7" + m + " + " + m + "\xB7cos\xB2\u03B1 = ?",
      a: m,
      hint: "son",
      w: nearW(m, 5),
      steps: [m + "(1 \u2212 cos\xB2\u03B1) + " + m + "cos\xB2\u03B1 = " + m + "(1 \u2212 cos\xB2\u03B1 + cos\xB2\u03B1) = " + m + "\xB71 = " + m]
    };
  };
  G.t4 = function(L) {
    var k = pick(L === 1 ? [0, 1, 4] : L === 2 ? [0, 1, 2, 4, 5] : [2, 3, 5, 6]);
    var a1 = RNZ(-9, 12), d = RNZ(-6, 7), n = R2(5, L === 3 ? 30 : 14);
    if (k === 0) {
      var an = a1 + (n - 1) * d;
      return {
        q: "Arifmetik progressiyada a\u2081 = " + ms(a1) + ", d = " + ms(d) + ". a" + n + " ni toping.",
        a: an,
        hint: "son",
        w: nearW(an, 5, Math.abs(d) + 3),
        steps: ["a\u2099 = a\u2081 + (n \u2212 1)d", "a" + n + " = " + ms(a1) + " + " + (n - 1) + "\xB7" + par(d) + " = " + an]
      };
    }
    if (k === 1) {
      var sn = n * (2 * a1 + (n - 1) * d) / 2;
      return {
        q: "Arifmetik progressiyada a\u2081 = " + ms(a1) + ", d = " + ms(d) + ". S" + n + " ni toping.",
        a: sn,
        hint: "son",
        w: nearW(sn, 5, Math.abs(d) * n / 2 + 4),
        steps: ["S\u2099 = n(2a\u2081 + (n\u22121)d)/2", "S" + n + " = " + n + "(2\xB7" + ms(a1) + " + " + (n - 1) + "\xB7" + par(d) + ")/2 = " + sn]
      };
    }
    if (k === 2) {
      var i1 = R2(2, 6), i2 = i1 + R2(2, 7), v1 = a1 + (i1 - 1) * d, v2 = a1 + (i2 - 1) * d;
      return {
        q: "Arifmetik progressiyada a" + i1 + " = " + ms(v1) + ", a" + i2 + " = " + ms(v2) + ". d ni toping.",
        a: d,
        hint: "son",
        w: nearW(d, 5, 4),
        steps: ["a" + i2 + " \u2212 a" + i1 + " = (" + i2 + " \u2212 " + i1 + ")d", ms(v2) + " \u2212 " + ms(v1) + " = " + (i2 - i1) + "d", "d = " + d]
      };
    }
    if (k === 3) {
      var p = RNZ(-9, 9), q2 = RNZ(-9, 9), mid = (p + q2) / 2;
      if (mid !== Math.round(mid) || q2 === p) {
        q2 = p + 2 * RNZ(-5, 5);
        mid = (p + q2) / 2;
      }
      return {
        q: ms(p) + " va " + ms(q2) + " sonlari orasidagi arifmetik o'rtani toping.",
        a: mid,
        hint: "son",
        w: nearW(mid, 5, 4),
        steps: ["Arifmetik o'rta = (a + b)/2", "(" + ms(p) + " + " + ms(q2) + ")/2 = " + mid]
      };
    }
    var b1 = pick([1, 2, 3, -2, 5, -1]), qq = pick([2, 3, -2, -3]), m = R2(4, L === 3 ? 9 : 6);
    if (k === 4) {
      var bn = b1 * Math.pow(qq, m - 1);
      return {
        q: "Geometrik progressiyada b\u2081 = " + ms(b1) + ", q = " + ms(qq) + ". b" + m + " ni toping.",
        a: bn,
        hint: "son",
        w: nearW(bn, 5, Math.max(4, Math.abs(bn) / 2)),
        steps: ["b\u2099 = b\u2081\xB7q\u207F\u207B\xB9", "b" + m + " = " + ms(b1) + "\xB7" + par(qq) + "^" + (m - 1) + " = " + bn]
      };
    }
    if (k === 5) {
      var sm = b1 * (Math.pow(qq, m) - 1) / (qq - 1);
      return {
        q: "Geometrik progressiyada b\u2081 = " + ms(b1) + ", q = " + ms(qq) + ". S" + m + " ni toping.",
        a: sm,
        hint: "son",
        w: nearW(sm, 5, Math.max(5, Math.abs(sm) / 3)),
        steps: ["S\u2099 = b\u2081(q\u207F \u2212 1)/(q \u2212 1)", "S" + m + " = " + ms(b1) + "(" + par(qq) + "^" + m + " \u2212 1)/(" + ms(qq) + " \u2212 1) = " + sm]
      };
    }
    var den = pick([2, 3, 4, 5]), b0 = (den - 1) * R2(1, 6), inf = b0 * den / (den - 1);
    return {
      q: "Cheksiz kamayuvchi geometrik progressiyada b\u2081 = " + b0 + ", q = 1/" + den + ". Yig'indisini toping.",
      a: inf,
      hint: "son",
      w: nearW(inf, 5, Math.max(3, Math.round(inf / 3))).concat([b0 * (den - 1) / den, b0 * 2]),
      steps: ["S = b\u2081/(1 \u2212 q)", "1 \u2212 1/" + den + " = " + fr(den - 1, den), "S = " + b0 + " : (" + fr(den - 1, den) + ") = " + b0 + "\xB7" + den + "/" + (den - 1) + " = " + inf]
    };
  };
  G.t5 = function(L) {
    var k = pick(L === 1 ? [0, 1, 2] : L === 2 ? [0, 1, 2, 3] : [3, 4, 5]);
    var a = RNZ(-5, 5), b = RNZ(-9, 9), x = RNZ(-6, 6);
    if (k === 0) {
      var v = a * x + b;
      return {
        q: "f(x) = " + poly([a, b]) + " bo'lsa, f(" + ms(x) + ") ni toping.",
        a: v,
        hint: "son",
        w: nearW(v, 5),
        steps: ["f(" + ms(x) + ") = " + ms(a) + "\xB7" + par(x) + " + " + ms(b) + " = " + v]
      };
    }
    if (k === 1) {
      var y = RNZ(-12, 12), xx = (y - b) / a;
      if (xx !== Math.round(xx)) {
        y = a * R2(-6, 6) + b;
        xx = (y - b) / a;
      }
      return {
        q: "f(x) = " + poly([a, b]) + " bo'lsa, f(x) = " + ms(y) + " bo'ladigan x ni toping.",
        a: xx,
        hint: "son",
        w: nearW(xx, 5),
        steps: [ms(a) + "x + " + ms(b) + " = " + ms(y), ms(a) + "x = " + (y - b), "x = " + xx]
      };
    }
    if (k === 2) {
      var c = RNZ(-8, 8);
      return {
        q: "f(x) = " + ms(c) + "/x funksiyaning aniqlanish sohasiga qaysi son kirmaydi?",
        a: 0,
        hint: "son",
        w: [c, -c, 1, -1, 2],
        steps: ["Maxraj nolga teng bo'lmasligi kerak: x \u2260 0", "Javob: 0"]
      };
    }
    if (k === 3) {
      var p = R2(1, 9);
      return {
        q: "f(x) = \u221A(x " + (p > 0 ? "\u2212 " + p : "+ " + -p) + ") funksiyaning aniqlanish sohasini toping.",
        a: "[" + p + "; +\u221E)",
        hint: "oraliq",
        type: "text",
        w: ["(" + p + "; +\u221E)", "(\u2212\u221E; " + p + "]", "[" + -p + "; +\u221E)", "(\u2212\u221E; +\u221E)"],
        steps: ["Ildiz ostida manfiy bo'lmasligi kerak: x \u2212 " + p + " \u2265 0", "x \u2265 " + p, "D(f) = [" + p + "; +\u221E)"]
      };
    }
    if (k === 4) {
      var m = RNZ(-4, 4), n = RNZ(-6, 6), xg = RNZ(-4, 4);
      var inner = m * xg + n, out = 2 * inner + 1;
      return {
        q: "g(x) = " + poly([m, n]) + ", f(t) = 2t + 1 bo'lsa, f(g(" + ms(xg) + ")) ni toping.",
        a: out,
        hint: "son",
        w: nearW(out, 5),
        steps: ["g(" + ms(xg) + ") = " + inner, "f(" + ms(inner) + ") = 2\xB7" + par(inner) + " + 1 = " + out]
      };
    }
    var set = shuffle([[1, 2], [2, 4], [3, 6], [4, 8]]).slice(0, 3);
    var isF = Math.random() < 0.5;
    var pairs = isF ? set : set.concat([[set[0][0], set[0][1] + 3]]);
    return {
      q: "{" + pairs.map(function(p2) {
        return "(" + p2[0] + "; " + p2[1] + ")";
      }).join(", ") + "} munosabat funksiya bo'ladimi?",
      a: isF ? "ha" : "yo'q",
      hint: "ha / yo'q",
      type: "text",
      w: [isF ? "yo'q" : "ha"],
      steps: [isF ? "Har bir x faqat bitta y ga mos \u2192 funksiya" : "Bitta x ikki xil y ga mos kelgan \u2192 funksiya emas"]
    };
  };
  G.t6 = function(L) {
    var k = pick(L === 1 ? [0, 1, 2] : L === 2 ? [0, 1, 2, 3] : [3, 4]);
    if (k === 0) {
      var deg = pick([2, 4]), c = RNZ(-9, 9), a = RNZ(-4, 4);
      var even = Math.random() < 0.5;
      var txt = even ? "y = " + ms(a) + "x" + (deg === 2 ? "\xB2" : "\u2074") + " + " + ms(c) : "y = " + ms(a) + "x\xB3 " + (c > 0 ? "+ " + c : "\u2212 " + -c) + "x";
      var ans = even ? "juft" : "toq";
      return {
        q: txt + " funksiya juftmi yoki toqmi?",
        a: ans,
        hint: "juft / toq",
        type: "text",
        w: [even ? "toq" : "juft", "juft ham, toq ham emas"],
        steps: even ? ["Faqat juft darajalar va o'zgarmas bor \u2192 f(\u2212x) = f(x) \u2192 juft"] : ["Faqat toq darajalar bor \u2192 f(\u2212x) = \u2212f(x) \u2192 toq"]
      };
    }
    if (k === 1) {
      var a2 = RNZ(-6, 6), b2 = RNZ(-12, 12), zx = -b2 / a2;
      if (zx !== Math.round(zx)) {
        b2 = -a2 * RNZ(-6, 6);
        zx = -b2 / a2;
      }
      return {
        q: "y = " + poly([a2, b2]) + " funksiyaning nolini toping.",
        a: zx,
        hint: "son",
        w: nearW(zx, 5),
        steps: [ms(a2) + "x + " + ms(b2) + " = 0", "x = " + ms(-b2) + "/" + ms(a2) + " = " + zx]
      };
    }
    if (k === 2) {
      var a3 = RNZ(-7, 7), b3 = RNZ(-9, 9);
      var ans3 = a3 > 0 ? "o'suvchi" : "kamayuvchi";
      return {
        q: "y = " + poly([a3, b3]) + " funksiya o'suvchimi yoki kamayuvchimi?",
        a: ans3,
        hint: "o'suvchi / kamayuvchi",
        type: "text",
        w: [a3 > 0 ? "kamayuvchi" : "o'suvchi", "o'zgarmas"],
        steps: ["Chiziqli funksiyada yo'nalish k ning ishorasiga bog'liq", "k = " + ms(a3) + (a3 > 0 ? " > 0 \u2192 o'suvchi" : " < 0 \u2192 kamayuvchi")]
      };
    }
    if (k === 3) {
      var p = R2(1, 8), q = R2(p + 1, 12);
      return {
        q: "y = 1/(x \u2212 " + p + ") funksiyaning aniqlanish sohasini toping.",
        a: "x \u2260 " + p,
        hint: "x \u2260 son",
        type: "text",
        w: ["x \u2260 " + -p, "x > " + p, "x \u2265 " + p, "x \u2260 0"],
        steps: ["Maxraj nolga teng bo'lmaydi: x \u2212 " + p + " \u2260 0", "x \u2260 " + p]
      };
    }
    var a4 = pick([1, 2, -1, -2]), x0 = RNZ(-5, 5), y0 = R2(-8, 8);
    var b4 = -2 * a4 * x0, c4 = a4 * x0 * x0 + y0;
    return {
      q: "y = " + poly([a4, b4, c4]) + " funksiyaning eng " + (a4 > 0 ? "kichik" : "katta") + " qiymatini toping.",
      a: y0,
      hint: "son",
      w: nearW(y0, 5),
      steps: ["x\u2080 = \u2212b/(2a) = " + x0, "y\u2080 = " + y0]
    };
  };
  G.t7 = function(L) {
    var k = pick(L === 1 ? [0, 1] : L === 2 ? [0, 1, 2] : [2, 3]);
    var p = RNZ(-6, 6), q = RNZ(-6, 6);
    if (k === 0) {
      var dir = p > 0 ? "o'ngga " + p : "chapga " + -p;
      return {
        q: "y = x\xB2 grafigi y = (x " + (p > 0 ? "\u2212 " + p : "+ " + -p) + ")\xB2 grafigiga qanday siljitilgan?",
        a: dir,
        hint: "yo'nalish va birlik",
        type: "text",
        w: [p > 0 ? "chapga " + p : "o'ngga " + -p, "yuqoriga " + Math.abs(p), "pastga " + Math.abs(p)],
        steps: ["y = f(x \u2212 a) grafik o'ngga a ga siljiydi (a > 0)", "Javob: " + dir]
      };
    }
    if (k === 1) {
      var dir2 = q > 0 ? "yuqoriga " + q : "pastga " + -q;
      return {
        q: "y = x\xB2 grafigi y = x\xB2 " + (q > 0 ? "+ " + q : "\u2212 " + -q) + " grafigiga qanday siljitilgan?",
        a: dir2,
        hint: "yo'nalish va birlik",
        type: "text",
        w: [q > 0 ? "pastga " + q : "yuqoriga " + -q, "o'ngga " + Math.abs(q), "chapga " + Math.abs(q)],
        steps: ["y = f(x) + b grafik yuqoriga b ga siljiydi (b > 0)", "Javob: " + dir2]
      };
    }
    if (k === 2) return {
      q: "y = (x " + (p > 0 ? "\u2212 " + p : "+ " + -p) + ")\xB2 " + (q >= 0 ? "+ " + q : "\u2212 " + -q) + " parabolaning uchini toping.",
      a: "(" + ms(p) + "; " + ms(q) + ")",
      hint: "(x\u2080; y\u2080)",
      type: "text",
      w: H.pairW(p, q, 5),
      steps: ["y = (x \u2212 m)\xB2 + n \u2192 uchi (m; n)", "Uchi: (" + ms(p) + "; " + ms(q) + ")"]
    };
    var kk = pick([-1, 2, -2, 3]);
    var d = kk === -1 ? "Ox o'qiga nisbatan simmetrik akslanadi" : kk > 0 ? "Oy bo'yicha " + kk + " marta cho'ziladi" : "akslanadi va " + -kk + " marta cho'ziladi";
    return {
      q: "y = x\xB2 grafigidan y = " + ms(kk) + "x\xB2 grafigi qanday hosil bo'ladi?",
      a: d,
      hint: "tavsif",
      type: "text",
      w: wTxt(d, ["Ox o'qiga nisbatan simmetrik akslanadi", "Oy bo'yicha 2 marta cho'ziladi", "o'ngga siljiydi", "pastga siljiydi"]).slice(0, 3),
      steps: ["y = a\xB7f(x): |a| > 1 \u2014 cho'ziladi, a < 0 \u2014 Ox ga nisbatan akslanadi", "a = " + ms(kk) + " \u2192 " + d]
    };
  };
  G.t8 = function(L) {
    var k = pick(L === 1 ? [0, 1] : L === 2 ? [0, 1, 2] : [2, 3]);
    if (k === 0) {
      var base = R2(3, 15) * 1e3, perKm = R2(1, 9) * 100, km = R2(3, 20), tot = base + perKm * km;
      return {
        q: "Taksi " + base + " so'm asosiy haq va har km uchun " + perKm + " so'm oladi. " + km + " km yo'l uchun qancha to'lanadi?",
        a: tot,
        hint: "so'm",
        w: [tot + perKm, tot - perKm, tot + 2 * perKm, base * km + perKm, perKm * km, tot - base + perKm].filter(function(v) {
          return v > 0 && v !== tot;
        }),
        steps: ["y = " + base + " + " + perKm + "x", "y = " + base + " + " + perKm + "\xB7" + km + " = " + tot + " so'm"]
      };
    }
    if (k === 1) {
      var st = R2(20, 80), rate = R2(2, 9), dys = R2(3, 12), end = st + rate * dys;
      return {
        q: "Suv havzasida " + st + " m\xB3 suv bor, har kuni " + rate + " m\xB3 qo'shiladi. " + dys + " kundan keyin qancha suv bo'ladi?",
        a: end,
        hint: "m\xB3",
        w: nearW(end, 5, rate * 2),
        steps: ["V(t) = " + st + " + " + rate + "t", "V(" + dys + ") = " + st + " + " + rate + "\xB7" + dys + " = " + end + " m\xB3"]
      };
    }
    if (k === 2) {
      var per = R2(10, 30) * 2, half = per / 2, s = half / 2, area = s * s;
      return {
        q: "Perimetri " + per + " m bo'lgan to'rtburchakning eng katta yuzi qanday (m\xB2)?",
        a: area,
        hint: "m\xB2",
        w: nearW(area, 5, Math.round(area / 4)),
        steps: ["a + b = " + half, "Yuz eng katta bo'lishi uchun a = b = " + s, "S = " + s + "\xB2 = " + area + " m\xB2"]
      };
    }
    var v0 = R2(10, 40), g2 = 10, tmax = v0 / g2, hmax = v0 * v0 / (2 * g2);
    return {
      q: "Jism " + v0 + " m/s tezlik bilan tik yuqoriga otildi (g = 10 m/s\xB2). Eng yuqori nuqtaga qancha vaqtda chiqadi (s)?",
      a: tmax,
      hint: "sekund",
      w: nearW(tmax, 5, 2).concat([hmax]).filter(function(x) {
        return x !== tmax;
      }),
      steps: ["h(t) = " + v0 + "t \u2212 5t\xB2", "t = \u2212b/(2a) = " + v0 + "/(2\xB75) = " + tmax + " s"]
    };
  };
  G.t9 = function(L) {
    var xs = shuffle([-3, -2, -1, 0, 1, 2, 3, 4]).slice(0, 4);
    var k = pick(L === 1 ? [0, 1] : [0, 1, 2]);
    var a = RNZ(-4, 4), b = RNZ(-6, 6);
    var ys = xs.map(function(x) {
      return a * x + b;
    });
    if (k === 0) return {
      q: "D = {" + xs.map(ms).join("; ") + "} va f(x) = " + poly([a, b]) + ". Qiymatlar to'plamining eng katta elementini toping.",
      a: Math.max.apply(null, ys),
      hint: "son",
      w: nearW(Math.max.apply(null, ys), 5, 5),
      steps: ["Qiymatlar: " + ys.map(ms).join("; "), "Eng kattasi: " + Math.max.apply(null, ys)]
    };
    if (k === 1) return {
      q: "f(x) = " + poly([a, b]) + " va D = {" + xs.map(ms).join("; ") + "}. Qiymatlar to'plamining eng kichik elementini toping.",
      a: Math.min.apply(null, ys),
      hint: "son",
      w: nearW(Math.min.apply(null, ys), 5, 5),
      steps: ["Qiymatlar: " + ys.map(ms).join("; "), "Eng kichigi: " + Math.min.apply(null, ys)]
    };
    var n = R2(3, 6), m = pick([2, 3, 4].filter(function(v) {
      return v !== n;
    }));
    return {
      q: n + " elementli A to'plamdan " + m + " elementli B to'plamga nechta har xil funksiya tuzish mumkin?",
      a: Math.pow(m, n),
      hint: "son",
      w: [Math.pow(n, m), n * m, n + m, Math.pow(m, n) + m],
      steps: ["Har bir x uchun " + m + " xil tanlov", m + "^" + n + " = " + Math.pow(m, n)]
    };
  };
  G.t10 = function(L) {
    var k = pick(L === 1 ? [0] : L === 2 ? [0, 1] : [1, 2]);
    var x = RNZ(-8, 8);
    if (k === 0) {
      var c = RNZ(-6, 6), d = RNZ(-9, 9);
      if (x === -d / c) x += 1;
      var num = RNZ(-5, 5), val = num * x / (c * x + d);
      var A = num * x, B = c * x + d;
      return {
        q: "(" + poly([num, 0]) + ")/(" + poly([c, d]) + ") = " + fr(A, B) + " tenglamani yeching.",
        a: x,
        hint: "son",
        w: nearW(x, 5),
        steps: (function() {
          var gA = gcd2(A, B) || 1, An = A / gA, Bn = B / gA;
          if (Bn < 0) {
            An = -An;
            Bn = -Bn;
          }
          return ["Krest ko'paytirish: " + (Bn === 1 ? poly([num, 0]) : ms(num) + "x\xB7" + Bn) + " = " + (An === 1 ? "" : An === -1 ? "\u2212" : ms(An)) + "(" + poly([c, d]) + ")", "x = " + ms(x)];
        })()
      };
    }
    if (k === 1) {
      var p = RNZ(-7, 7), q = RNZ(-7, 7);
      if (p === q) q = p + 2;
      var a2 = RNZ(-8, 8);
      if (x === p) x = p + 2;
      var rhs = a2 / (x - p);
      var g2 = gcd2(a2, x - p) || 1;
      return {
        q: fr(a2, 1) + "/(x " + (p > 0 ? "\u2212 " + p : "+ " + -p) + ") = " + fr(a2 / g2, (x - p) / g2) + " tenglamani yeching.",
        a: x,
        hint: "son",
        w: nearW(x, 5),
        steps: (function() {
          var Nn = a2 / g2, Dn = (x - p) / g2;
          if (Dn < 0) {
            Nn = -Nn;
            Dn = -Dn;
          }
          return ["Krest ko'paytirish: " + ms(a2) + (Dn === 1 ? "" : "\xB7" + Dn) + " = " + (Nn === 1 ? "" : Nn === -1 ? "\u2212" : ms(Nn)) + "(x " + (p > 0 ? "\u2212 " + p : "+ " + -p) + ")", "x = " + ms(x)];
        })()
      };
    }
    var p2 = RNZ(-6, 6);
    return {
      q: "1/(x " + (p2 > 0 ? "\u2212 " + p2 : "+ " + -p2) + ") = 1/(x " + (p2 > 0 ? "\u2212 " + p2 : "+ " + -p2) + ") tenglama uchun x qanday qiymat <b>qabul qila olmaydi</b>?",
      a: p2,
      hint: "son",
      w: nearW(p2, 5),
      steps: ["Maxraj nolga teng bo'lmaydi: x " + (p2 > 0 ? "\u2212 " + p2 : "+ " + -p2) + " \u2260 0", "x \u2260 " + ms(p2)]
    };
  };
  G.t11 = function(L) {
    var x = RNZ(-7, 7), y = RNZ(-7, 7);
    var a = RNZ(-4, 4), b = RNZ(-4, 4), c = RNZ(-4, 4), d = RNZ(-4, 4);
    if (a * d - b * c === 0) {
      d = d + (d === 0 ? 1 : d > 0 ? 1 : -1);
      if (a * d - b * c === 0) d += 1;
    }
    var e = a * x + b * y, f = c * x + d * y;
    var k = pick(L === 1 ? [0, 0, 1] : L === 2 ? [0, 1, 2] : [0, 2]);
    var sys = poly([a, 0]) + " " + (b > 0 ? "+ " + (b === 1 ? "" : b) : "\u2212 " + (b === -1 ? "" : -b)) + "y = " + ms(e) + " ; " + poly([c, 0]) + " " + (d > 0 ? "+ " + (d === 1 ? "" : d) : "\u2212 " + (d === -1 ? "" : -d)) + "y = " + ms(f);
    if (k === 0) return {
      q: "Sistemani yeching: " + sys,
      a: "(" + ms(x) + "; " + ms(y) + ")",
      hint: "(x; y)",
      type: "text",
      w: H.pairW(x, y, 5),
      steps: ["Qo'shish usuli bilan yoki o'rniga qo'yib yechamiz", "x = " + ms(x) + ", y = " + ms(y), "Javob: (" + ms(x) + "; " + ms(y) + ")"]
    };
    if (k === 1) return {
      q: "Sistemada x ni toping: " + sys,
      a: x,
      hint: "son",
      w: nearW(x, 5),
      steps: ["Determinant usuli: \u0394 = " + (a * d - b * c), "x = " + ms(x)]
    };
    return {
      q: "Sistemada x + y ni toping: " + sys,
      a: x + y,
      hint: "son",
      w: nearW(x + y, 5),
      steps: ["x = " + ms(x) + ", y = " + ms(y), "x + y = " + (x + y)]
    };
  };
  G.t12 = function(L) {
    var p = RNZ(-6, 6), q;
    do {
      q = RNZ(-6, 6);
    } while (q === p);
    if (p > q) {
      var t = p;
      p = q;
      q = t;
    }
    var pos = Math.random() < 0.5;
    var ans = pos ? "(\u2212\u221E; " + ms(p) + ")\u222A(" + ms(q) + "; +\u221E)" : iv(p, q);
    return {
      q: "(x " + (p > 0 ? "\u2212 " + p : "+ " + -p) + ")/(x " + (q > 0 ? "\u2212 " + q : "+ " + -q) + ") " + (pos ? ">" : "<") + " 0 tengsizlikni yeching.",
      a: ans,
      hint: "oraliq",
      type: "text",
      w: wTxt(ans, [iv(p, q), "(\u2212\u221E; " + ms(p) + ")\u222A(" + ms(q) + "; +\u221E)", "[" + ms(p) + "; " + ms(q) + "]", "(\u2212\u221E; +\u221E)"]),
      steps: [
        "Nollar: x = " + ms(p) + " (surat), x = " + ms(q) + " (maxraj, kirmaydi)",
        "Oraliqlarda ishora: " + (pos ? "tashqarida musbat" : "orasida manfiy"),
        "Javob: " + ans
      ]
    };
  };
  G.t13 = function(L) {
    var a = RNZ(-8, 4), b = a + R2(2, 9);
    var ans = "[" + ms(a) + "; " + ms(b) + "]";
    var k = pick([0, 1]);
    if (k === 0) return {
      q: "Sistemani yeching: x \u2265 " + ms(a) + " ; x \u2264 " + ms(b),
      a: ans,
      hint: "oraliq",
      type: "text",
      w: [iv(a, b), "(\u2212\u221E; " + ms(a) + "]\u222A[" + ms(b) + "; +\u221E)", "[" + ms(b) + "; " + ms(a) + "]", "(\u2212\u221E; +\u221E)"],
      steps: ["Ikki shart birgalikda bajarilishi kerak", "Kesishma: " + ans]
    };
    var cnt = b - a + 1;
    return {
      q: "x \u2265 " + ms(a) + " va x \u2264 " + ms(b) + " sistemasi nechta butun yechimga ega?",
      a: cnt,
      hint: "son",
      w: nearW(cnt, 5, 3).filter(function(v) {
        return v > 0;
      }),
      steps: ["Yechim: " + ans, "Butun sonlar: " + ms(a) + " \u2026 " + ms(b), "Soni: " + ms(b) + " \u2212 " + ms(a) + " + 1 = " + cnt]
    };
  };
  G.t14 = function(L) {
    var k = pick(L === 1 ? [0] : [0, 1, 2]);
    var x1 = RNZ(-7, 7), x2 = RNZ(-7, 7);
    if (x1 === x2) x2 = x1 + 1;
    if (k === 0) {
      var b = -(x1 + x2), c = x1 * x2;
      var srt = [x1, x2].sort(function(a, b3) {
        return a - b3;
      });
      return {
        q: poly([1, b, c]) + " = 0 tenglamani yeching.",
        a: ms(srt[0]) + "; " + ms(srt[1]),
        hint: "x\u2081; x\u2082",
        type: "text",
        w: [ms(-srt[0]) + "; " + ms(-srt[1]), ms(srt[0]) + "; " + ms(srt[1] + 1), ms(srt[0] - 1) + "; " + ms(srt[1]), ms(b) + "; " + ms(c)],
        steps: ["Vyet: x\u2081 + x\u2082 = " + ms(-b) + ", x\u2081\xB7x\u2082 = " + ms(c), "x\u2081 = " + ms(srt[0]) + ", x\u2082 = " + ms(srt[1])]
      };
    }
    if (k === 1) {
      var a2 = RNZ(-6, 6), b2 = RNZ(-9, 9), x = RNZ(-6, 6);
      var rhs = a2 * x + b2;
      return {
        q: poly([a2, b2]) + " = " + ms(rhs) + " tenglamani yeching.",
        a: x,
        hint: "son",
        w: nearW(x, 5),
        steps: [ms(a2) + "x = " + ms(rhs) + " \u2212 " + ms(b2) + " = " + (rhs - b2), "x = " + ms(x)]
      };
    }
    var p = RNZ(-6, 6), n = R2(2, 9), xx = p + n;
    return {
      q: "x/(x " + (p > 0 ? "\u2212 " + p : "+ " + -p) + ") = " + fr(xx, n) + " tenglamani yeching.",
      a: xx,
      hint: "son",
      w: nearW(xx, 5),
      steps: (function() {
        var g2 = gcd2(xx, n) || 1, Xn = xx / g2, Nn = n / g2;
        if (Nn < 0) {
          Xn = -Xn;
          Nn = -Nn;
        }
        return ["Krest ko'paytirish: " + (Nn === 1 ? "" : Nn) + "x = " + (Xn === 1 ? "" : Xn === -1 ? "\u2212" : ms(Xn)) + "(x " + (p > 0 ? "\u2212 " + p : "+ " + -p) + ")", "x = " + ms(xx) + " (maxraj \u2260 0 shart bajariladi)"];
      })()
    };
  };
  G.t15 = function(L) {
    var k = pick(L === 1 ? [0] : L === 2 ? [0, 1] : [1, 2]);
    var c = R2(2, L === 3 ? 12 : 8);
    if (k === 0) {
      var a = pick([1, 1, 2, 3]), b = RNZ(-9, 9), x = (c * c - b) / a;
      if (x !== Math.round(x)) {
        b = c * c - a * R2(1, 9);
        x = (c * c - b) / a;
      }
      return {
        q: "\u221A(" + poly([a, b]) + ") = " + c + " tenglamani yeching.",
        a: x,
        hint: "son",
        w: nearW(x, 5),
        steps: ["Ikki tomonni kvadratga ko'taramiz: " + poly([a, b]) + " = " + c * c, ms(a) + "x = " + (c * c - b), "x = " + ms(x)]
      };
    }
    if (k === 1) {
      var p = R2(1, 9), x2 = R2(p + 1, p + 12);
      var rad = x2 - p;
      var root = Math.round(Math.sqrt(rad));
      if (root * root !== rad) {
        root = R2(2, 6);
        x2 = p + root * root;
      }
      return {
        q: "\u221A(x \u2212 " + p + ") = " + root + " tenglamani yeching.",
        a: p + root * root,
        hint: "son",
        w: nearW(p + root * root, 5),
        steps: ["x \u2212 " + p + " = " + root + "\xB2 = " + root * root, "x = " + (p + root * root)]
      };
    }
    var r = R2(2, 7), s = R2(1, 9), xv = r * r + s;
    return {
      q: "\u221A(x \u2212 " + s + ") + " + r + " = " + 2 * r + " tenglamani yeching.",
      a: xv,
      hint: "son",
      w: nearW(xv, 5),
      steps: ["\u221A(x \u2212 " + s + ") = " + 2 * r + " \u2212 " + r + " = " + r, "x \u2212 " + s + " = " + r * r, "x = " + xv]
    };
  };
  G.t16 = function(L) {
    var k = pick([0, 1, 2]);
    if (k === 0) {
      var n = pick([4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144, 169, 196, 225]);
      return {
        q: "\u221A" + n + " ni hisoblang.",
        a: Math.sqrt(n),
        hint: "son",
        w: nearW(Math.sqrt(n), 5, 4),
        steps: [Math.sqrt(n) + "\xB2 = " + n + " \u2192 \u221A" + n + " = " + Math.sqrt(n)]
      };
    }
    if (k === 1) {
      var a = pick([2, 3, 5, 6, 7, 8, 10]), b = pick([2, 3, 5, 6, 7, 8, 10]);
      var pr = a * b, rt = Math.sqrt(pr);
      if (rt === Math.round(rt)) return {
        q: "\u221A" + a + " \xB7 \u221A" + b + " ni hisoblang.",
        a: rt,
        hint: "son",
        w: nearW(rt, 5, 3),
        steps: ["\u221Aa\xB7\u221Ab = \u221A(ab) = \u221A" + pr, "= " + rt]
      };
      return {
        q: "\u221A" + a + " \xB7 \u221A" + b + " ifodasini bitta ildiz ostida yozing.",
        a: "\u221A" + pr,
        hint: "\u221Ason",
        type: "text",
        w: ["\u221A" + (a + b), "\u221A" + (pr + 1), String(pr), "\u221A" + pr * 2],
        steps: ["\u221Aa\xB7\u221Ab = \u221A(ab)", "\u221A" + a + "\xB7\u221A" + b + " = \u221A" + pr]
      };
    }
    var m = pick([2, 3, 5, 7]), k2 = R2(2, 9);
    return {
      q: "(" + k2 + "\u221A" + m + ")\xB2 ni hisoblang.",
      a: k2 * k2 * m,
      hint: "son",
      w: nearW(k2 * k2 * m, 5, Math.max(4, k2 * m)),
      steps: ["(k\u221Am)\xB2 = k\xB2\xB7m", "= " + k2 * k2 + "\xB7" + m + " = " + k2 * k2 * m]
    };
  };
  G.t17 = function(L) {
    var u = R2(1, 8), v = R2(1, 8);
    var k = pick([0, 1]);
    if (k === 0) return {
      q: "Sistemani yeching: \u221Ax + \u221Ay = " + (u + v) + " ; \u221Ax \u2212 \u221Ay = " + (u - v) + "  (x, y \u2265 0). x ni toping.",
      a: u * u,
      hint: "son",
      w: nearW(u * u, 5, Math.max(4, u * 2)),
      steps: ["\u221Ax = (" + (u + v) + (u < v ? " \u2212 " + (v - u) : " + " + (u - v)) + ")/2 = " + u, "x = " + u + "\xB2 = " + u * u]
    };
    return {
      q: "Sistemani yeching: \u221Ax + \u221Ay = " + (u + v) + " ; \u221Ax \xB7 \u221Ay = " + u * v + "  (x \u2264 y). y ni toping.",
      a: Math.max(u, v) * Math.max(u, v),
      hint: "son",
      w: nearW(Math.max(u, v) * Math.max(u, v), 5, 6),
      steps: [
        "\u221Ax va \u221Ay \u2014 t\xB2 \u2212 " + (u + v) + "t + " + u * v + " = 0 tenglamaning ildizlari",
        "\u221Ax = " + Math.min(u, v) + ", \u221Ay = " + Math.max(u, v),
        "y = " + Math.max(u, v) + "\xB2 = " + Math.max(u, v) * Math.max(u, v)
      ]
    };
  };
  G.t18 = function(L) {
    var k = pick(L === 1 ? [0, 1] : [0, 1, 2, 3]);
    if (k === 0) {
      var a = R2(2, 12), b = R2(2, 12), g2 = gcd2(a, b);
      if (a === b) b = a + R2(1, 5);
      var kq = pick([2, 3, 4, 5, 6]), gg = gcd2(a, b) * kq;
      return {
        q: a * kq + "/" + b * kq + " kasrni qisqartiring.",
        a: fr(a, b),
        hint: "kasr",
        type: "text",
        w: [fr(b, a), fr(a + 1, b), fr(a, b + 1), a * kq / gcd2(a * kq, 2 * b * kq) * 2 === a * kq ? fr(a * kq, b * kq * 2) : fr(a * kq + 1, b * kq)],
        steps: ["Surat va maxrajning EKUBi: EKUB(" + a * kq + "; " + b * kq + ") = " + gg, a * kq + "/" + b * kq + " = " + a * kq / gg + "/" + b * kq / gg]
      };
    }
    if (k === 1) {
      var n = pick([8, 12, 18, 20, 27, 32, 45, 50, 72, 75, 98]);
      var out = 1, inn = n;
      for (var i = 2; i * i <= inn; i++) while (inn % (i * i) === 0) {
        out *= i;
        inn /= i * i;
      }
      return {
        q: "\u221A" + n + " ni ildizdan chiqarib soddalashtiring.",
        a: (out === 1 ? "" : out) + "\u221A" + inn,
        hint: "k\u221Am",
        type: "text",
        w: [out * out + "\u221A" + inn, out + 1 + "\u221A" + inn, out + "\u221A" + (inn + 1), String(out * inn), inn + "\u221A" + out],
        steps: ["\u221A" + n + " = \u221A(" + out * out + "\xB7" + inn + ")", "= " + out + "\u221A" + inn]
      };
    }
    if (k === 2) {
      var p = R2(2, 9), q = R2(2, 9);
      return {
        q: "(" + p + " + \u221A" + q + ")(" + p + " \u2212 \u221A" + q + ") ni hisoblang.",
        a: p * p - q,
        hint: "son",
        w: nearW(p * p - q, 5, 6),
        steps: ["(a + b)(a \u2212 b) = a\xB2 \u2212 b\xB2", "= " + p + "\xB2 \u2212 " + q + " = " + (p * p - q)]
      };
    }
    var x = R2(2, 9), y = R2(2, 9);
    if (y === x) y = x + R2(1, 4);
    return {
      q: "x = " + x + ", y = " + y + " bo'lsa, (x\xB2 \u2212 y\xB2)/(x \u2212 y) ni hisoblang.",
      a: x + y,
      hint: "son",
      w: nearW(x + y, 5, 5),
      steps: ["(x\xB2 \u2212 y\xB2)/(x \u2212 y) = x + y", "= " + x + " + " + y + " = " + (x + y)]
    };
  };
  S.registerAll(G, {
    t2: "Kvadrat tengsizlik va uning yechimi",
    t3: "Trigonometrik ayniyatlar",
    t4: "Arifmetik va geometrik progressiya",
    t5: "Funksiya tushunchasi",
    t6: "Funksiya xossalari",
    t7: "Funksiya grafiklarini sodda almashtirish",
    t8: "Chiziqli va kvadratik modellashtirish",
    t9: "Munosabatlar va funksiyalar",
    t10: "Sodda ratsional tenglamalar",
    t11: "Sodda ratsional tenglamalar sistemasi",
    t12: "Sodda ratsional tengsizliklar",
    t13: "Sodda ratsional tengsizliklar sistemasi",
    t14: "Ratsional tenglamalarga doir misollar",
    t15: "Sodda irratsional tenglamalar",
    t16: "Irratsional tenglamalarga doir misollar",
    t17: "Sodda irratsional tenglamalar sistemasi",
    t18: "Ratsional va irratsional ifodalar"
  });
})();

// ka-savollar-3.js
(function() {
  "use strict";
  var S = window.kaSavol;
  if (!S) return;
  var H = S.H, R2 = H.R, RNZ = H.RNZ, pick = H.pick, shuffle = H.shuffle, fr = H.fr, ms = H.ms, par = H.par, poly = H.poly, nearW = H.nearW;
  function wT(right, list) {
    return list.filter(function(x) {
      return x !== right;
    });
  }
  __name(wT, "wT");
  var SUP = { "0": "\u2070", "1": "\xB9", "2": "\xB2", "3": "\xB3", "4": "\u2074", "5": "\u2075", "6": "\u2076", "7": "\u2077", "8": "\u2078", "9": "\u2079", "-": "\u207B", "\u2212": "\u207B", "+": "\u207A", "x": "\u02E3", "y": "\u02B8", "n": "\u207F", "(": "\u207D", ")": "\u207E", "=": "\u207C" };
  function sup(n) {
    return String(n).split("").map(function(c) {
      return SUP[c] || c;
    }).join("");
  }
  __name(sup, "sup");
  var G = {};
  G.t19 = function(L) {
    var k = pick(L === 1 ? [0, 1, 2] : L === 2 ? [0, 1, 2, 3] : [3, 4, 5]);
    var a = pick([2, 3, 5, 10]), n = R2(2, L === 3 ? 7 : 5);
    if (k === 0) return {
      q: a + sup(n) + " ni hisoblang.",
      a: Math.pow(a, n),
      hint: "son",
      w: [Math.pow(a, n - 1), Math.pow(a, n + 1), a * n, Math.pow(a, n) + a],
      steps: [a + " ni " + n + " marta o'ziga ko'paytiramiz", "= " + Math.pow(a, n)]
    };
    if (k === 1) return {
      q: "y = " + a + sup("x") + " funksiya Oy o'qini qaysi nuqtada kesadi?",
      a: "(0; 1)",
      hint: "(x; y)",
      type: "text",
      w: ["(0; " + a + ")", "(1; " + a + ")", "(0; 0)", "(1; 0)"],
      steps: ["x = 0: y = " + a + "\u2070 = 1", "Nuqta: (0; 1)"]
    };
    if (k === 2) {
      var b = pick([2, 3, 5, 10, 0.5]);
      var inc = b > 1;
      return {
        q: "y = " + (b === 0.5 ? "(1/2)" : b) + sup("x") + " funksiya o'suvchimi yoki kamayuvchimi?",
        a: inc ? "o'suvchi" : "kamayuvchi",
        hint: "o'suvchi / kamayuvchi",
        type: "text",
        w: [inc ? "kamayuvchi" : "o'suvchi", "o'zgarmas"],
        steps: ["Asos 1 dan katta bo'lsa o'suvchi, 0 < a < 1 bo'lsa kamayuvchi", (b === 0.5 ? "1/2 < 1" : b + " > 1") + " \u2192 " + (inc ? "o'suvchi" : "kamayuvchi")]
      };
    }
    if (k === 3) {
      var m = R2(2, 5), p = R2(2, 5);
      return {
        q: a + sup(m) + " \xB7 " + a + sup(p) + " ni " + a + " asosli bitta daraja ko'rinishida yozing.",
        a: a + "^" + (m + p),
        hint: "a^n",
        type: "text",
        w: [a + "^" + m * p, a + "^" + (p - m), a + "^" + (m + p + 1), a * a + "^" + (m + p)],
        steps: ["a\u1D50\xB7a\u207F = a\u1D50\u207A\u207F", "= " + a + "^" + (m + p)]
      };
    }
    if (k === 4) return {
      q: "y = " + a + sup("x") + " funksiyaning qiymatlar sohasini toping.",
      a: "(0; +\u221E)",
      hint: "oraliq",
      type: "text",
      w: ["[0; +\u221E)", "(\u2212\u221E; +\u221E)", "(1; +\u221E)", "(\u2212\u221E; 0)"],
      steps: ["Ko'rsatkichli funksiya hamma vaqt musbat, nolga teng bo'lmaydi", "E(y) = (0; +\u221E)"]
    };
    var nn = R2(1, 4);
    return {
      q: a + sup("\u2212" + nn) + " ni kasr ko'rinishida yozing.",
      a: "1/" + Math.pow(a, nn),
      hint: "kasr",
      type: "text",
      w: ["\u22121/" + Math.pow(a, nn), "1/" + a * nn, String(-Math.pow(a, nn)), "1/" + Math.pow(a, nn + 1)],
      steps: ["a\u207B\u207F = 1/a\u207F", "= 1/" + a + sup(nn) + " = 1/" + Math.pow(a, nn)]
    };
  };
  G.t20 = function(L) {
    var a = pick([2, 3, 5, 10]), n = R2(1, L === 3 ? 6 : 4);
    var k = pick(L === 1 ? [0, 1] : L === 2 ? [0, 1, 2, 3] : [2, 3, 4]);
    if (k === 0) return {
      q: "log" + sub(a) + " " + Math.pow(a, n) + " ni hisoblang.",
      a: n,
      hint: "son",
      w: nearW(n, 5, 3).concat([Math.pow(a, n)]),
      steps: [a + sup(n) + " = " + Math.pow(a, n), "log" + sub(a) + " " + Math.pow(a, n) + " = " + n]
    };
    if (k === 1) return {
      q: "log" + sub(a) + " 1 ni hisoblang.",
      a: 0,
      hint: "son",
      w: [1, a, -1, 10],
      steps: ["a\u2070 = 1 \u2192 log" + sub(a) + " 1 = 0"]
    };
    if (k === 2) return {
      q: "y = log" + sub(a) + " x funksiyaning aniqlanish sohasini toping.",
      a: "(0; +\u221E)",
      hint: "oraliq",
      type: "text",
      w: ["[0; +\u221E)", "(\u2212\u221E; +\u221E)", "(1; +\u221E)", "(\u2212\u221E; 0)"],
      steps: ["Logarifm ostidagi ifoda musbat bo'lishi kerak: x > 0", "D(y) = (0; +\u221E)"]
    };
    if (k === 3) {
      var p = R2(1, 9);
      return {
        q: "y = log" + sub(a) + " (x \u2212 " + p + ") funksiyaning aniqlanish sohasini toping.",
        a: "(" + p + "; +\u221E)",
        hint: "oraliq",
        type: "text",
        w: ["[" + p + "; +\u221E)", "(\u2212\u221E; " + p + ")", "(" + -p + "; +\u221E)", "(0; +\u221E)"],
        steps: ["x \u2212 " + p + " > 0", "x > " + p, "D(y) = (" + p + "; +\u221E)"]
      };
    }
    return {
      q: "log" + sub(a) + " " + a + " ni hisoblang.",
      a: 1,
      hint: "son",
      w: [0, a, -1, 2],
      steps: ["a\xB9 = a \u2192 log" + sub(a) + " " + a + " = 1"]
    };
  };
  function sub(n) {
    var SB = { "0": "\u2080", "1": "\u2081", "2": "\u2082", "3": "\u2083", "4": "\u2084", "5": "\u2085", "6": "\u2086", "7": "\u2087", "8": "\u2088", "9": "\u2089" };
    return String(n).split("").map(function(c) {
      return SB[c] || c;
    }).join("");
  }
  __name(sub, "sub");
  G.t21 = function(L) {
    var a = pick([2, 3, 5, 10]);
    var k = pick(L === 1 ? [0, 1] : L === 2 ? [0, 1, 2] : [2, 3, 4]);
    var m = R2(2, 6), p = R2(2, 6);
    if (k === 0) return {
      q: "log" + sub(a) + " " + Math.pow(a, m) + " + log" + sub(a) + " " + Math.pow(a, p) + " ni hisoblang.",
      a: m + p,
      hint: "son",
      w: nearW(m + p, 5, 3).concat([m * p]),
      steps: ["log x + log y = log(xy)", "= " + m + " + " + p + " = " + (m + p)]
    };
    if (k === 1) return {
      q: "log" + sub(a) + " " + Math.pow(a, m + p) + " \u2212 log" + sub(a) + " " + Math.pow(a, p) + " ni hisoblang.",
      a: m,
      hint: "son",
      w: nearW(m, 5, 3).concat([m + p]),
      steps: ["log x \u2212 log y = log(x/y)", "= " + (m + p) + " \u2212 " + p + " = " + m]
    };
    if (k === 2) {
      var mm = Math.max(m, p) + 1, pp = Math.min(m, p);
      if (pp >= mm) pp = mm - 1;
      return {
        q: a + sup(mm) + " : " + a + sup(pp) + " ni daraja ko'rinishida yozing.",
        a: a + "^" + (mm - pp),
        hint: "a^n",
        type: "text",
        w: [a + "^" + (mm + pp), a + "^" + mm * pp, a + "^" + (mm - pp + 1), a + "^" + (pp - mm)],
        steps: ["a\u1D50 : a\u207F = a\u1D50\u207B\u207F", "= " + a + "^(" + mm + " \u2212 " + pp + ") = " + a + "^" + (mm - pp)]
      };
    }
    if (k === 3) return {
      q: "(" + a + sup(m) + ")" + sup(p) + " ni bitta daraja ko'rinishida yozing.",
      a: a + "^" + m * p,
      hint: "a^n",
      type: "text",
      w: [a + "^" + (m + p), a + "^" + (m * p + 1), a * a + "^" + m * p, a + "^" + Math.abs(m - p)],
      steps: ["(a\u1D50)\u207F = a\u1D50\u207F", "= " + a + "^" + m * p]
    };
    var c = R2(2, 5);
    return {
      q: c + "\xB7log" + sub(a) + " " + a + sup(m) + " ni hisoblang.",
      a: c * m,
      hint: "son",
      w: nearW(c * m, 5, 4),
      steps: ["log" + sub(a) + " " + a + sup(m) + " = " + m, c + "\xB7" + m + " = " + c * m]
    };
  };
  G.t22 = function(L) {
    var a = pick([2, 3, 5, 10]);
    var k = pick(L === 1 ? [0] : L === 2 ? [0, 1] : [1, 2]);
    var x = R2(1, L === 3 ? 6 : 4);
    if (k === 0) return {
      q: a + sup("x") + " = " + Math.pow(a, x) + " tenglamani yeching.",
      a: x,
      hint: "son",
      w: nearW(x, 5, 3).concat([Math.pow(a, x)]),
      steps: [Math.pow(a, x) + " = " + a + sup(x), "Asoslar teng \u2192 x = " + x]
    };
    if (k === 1) {
      var b = RNZ(-4, 4), c = R2(1, 4), rhs = Math.pow(a, c);
      return {
        q: a + sup("x" + (b >= 0 ? "+" + b : String(b))) + " = " + rhs + " tenglamani yeching.",
        a: c - b,
        hint: "son",
        w: nearW(c - b, 5, 3),
        steps: [rhs + " = " + a + sup(c), "x " + (b >= 0 ? "+ " + b : "\u2212 " + -b) + " = " + c, "x = " + (c - b)]
      };
    }
    var m = pick([2, 3]), c2 = R2(1, 3);
    return {
      q: a + sup(m + "x") + " = " + Math.pow(a, m * c2) + " tenglamani yeching.",
      a: c2,
      hint: "son",
      w: nearW(c2, 5, 3).concat([m * c2]),
      steps: [Math.pow(a, m * c2) + " = " + a + sup(m * c2), m + "x = " + m * c2, "x = " + c2]
    };
  };
  G.t23 = function(L) {
    var a = pick([2, 3, 5, 10]), n = R2(1, L === 3 ? 5 : 3);
    var k = pick(L === 1 ? [0] : L === 2 ? [0, 1] : [1, 2]);
    if (k === 0) return {
      q: "log" + sub(a) + " x = " + n + " tenglamani yeching.",
      a: Math.pow(a, n),
      hint: "son",
      w: nearW(Math.pow(a, n), 5, Math.max(3, Math.pow(a, n) / 2)).concat([a * n]),
      steps: ["x = " + a + sup(n), "x = " + Math.pow(a, n)]
    };
    if (k === 1) {
      var b = RNZ(-6, 6), x = Math.pow(a, n) - b;
      return {
        q: "log" + sub(a) + " (x " + (b >= 0 ? "+ " + b : "\u2212 " + -b) + ") = " + n + " tenglamani yeching.",
        a: x,
        hint: "son",
        w: nearW(x, 5, 4),
        steps: ["x " + (b >= 0 ? "+ " + b : "\u2212 " + -b) + " = " + a + sup(n) + " = " + Math.pow(a, n), "x = " + x]
      };
    }
    var c = pick([2, 3]), xv = Math.pow(a, n);
    return {
      q: "log" + sub(a) + " x = " + n + " bo'lsa, " + c + "\xB7log" + sub(a) + " x ni toping.",
      a: c * n,
      hint: "son",
      w: nearW(c * n, 5, 3).concat([xv]),
      steps: [c + "\xB7" + n + " = " + c * n]
    };
  };
  G.t24 = function(L) {
    var a = pick([2, 3, 5]), m = R2(1, 4), n = R2(1, 4);
    var k = pick([0, 1]);
    if (k === 0) return {
      q: "Sistemani yeching: " + a + sup("x") + " = " + Math.pow(a, m) + " ; " + a + sup("y") + " = " + Math.pow(a, n) + ". x + y ni toping.",
      a: m + n,
      hint: "son",
      w: nearW(m + n, 5, 3).concat([m * n]),
      steps: ["x = " + m + ", y = " + n, "x + y = " + (m + n)]
    };
    return {
      q: "Sistemani yeching: log" + sub(a) + " x = " + m + " ; log" + sub(a) + " y = " + n + ". x\xB7y ni toping.",
      a: Math.pow(a, m + n),
      hint: "son",
      w: [Math.pow(a, m) + Math.pow(a, n), Math.pow(a, m * n), Math.pow(a, m + n + 1), m + n],
      steps: ["x = " + a + sup(m) + " = " + Math.pow(a, m) + ", y = " + a + sup(n) + " = " + Math.pow(a, n), "x\xB7y = " + a + sup(m + n) + " = " + Math.pow(a, m + n)]
    };
  };
  G.t25 = function(L) {
    var a = pick([2, 3, 5, 10]), n = R2(1, 4), gt = Math.random() < 0.5;
    var k = pick(L === 1 ? [0] : [0, 1]);
    if (k === 0) {
      var ans = gt ? "(" + n + "; +\u221E)" : "(\u2212\u221E; " + n + ")";
      return {
        q: a + sup("x") + " " + (gt ? ">" : "<") + " " + Math.pow(a, n) + " tengsizlikni yeching.",
        a: ans,
        hint: "oraliq",
        type: "text",
        w: wT(ans, ["(" + n + "; +\u221E)", "(\u2212\u221E; " + n + ")", "[" + n + "; +\u221E)", "(0; " + n + ")"]),
        steps: [Math.pow(a, n) + " = " + a + sup(n), "Asos " + a + " > 1 \u2192 ishora saqlanadi", "x " + (gt ? ">" : "<") + " " + n, "Javob: " + ans]
      };
    }
    var ans2 = gt ? "(\u2212\u221E; " + n + ")" : "(" + n + "; +\u221E)";
    return {
      q: "(1/" + a + ")" + sup("x") + " " + (gt ? ">" : "<") + " (1/" + a + ")" + sup(n) + " tengsizlikni yeching.",
      a: ans2,
      hint: "oraliq",
      type: "text",
      w: wT(ans2, ["(" + n + "; +\u221E)", "(\u2212\u221E; " + n + ")", "[" + n + "; +\u221E)", "(0; +\u221E)"]),
      steps: ["Asos 0 < 1/" + a + " < 1 \u2192 tengsizlik ishorasi almashadi", "x " + (gt ? "<" : ">") + " " + n, "Javob: " + ans2]
    };
  };
  G.t26 = function(L) {
    var a = pick([2, 3, 5, 10]), n = R2(1, 3), gt = Math.random() < 0.5;
    var v = Math.pow(a, n);
    var ans = gt ? "(" + v + "; +\u221E)" : "(0; " + v + ")";
    return {
      q: "log" + sub(a) + " x " + (gt ? ">" : "<") + " " + n + " tengsizlikni yeching.",
      a: ans,
      hint: "oraliq",
      type: "text",
      w: wT(ans, ["(" + v + "; +\u221E)", "(0; " + v + ")", "(\u2212\u221E; " + v + ")", "[" + v + "; +\u221E)"]),
      steps: ["ODZ: x > 0", n + " = log" + sub(a) + " " + v, "Asos " + a + " > 1 \u2192 x " + (gt ? ">" : "<") + " " + v, "Javob: " + ans]
    };
  };
  G.t27 = function(L) {
    var k = pick(L === 1 ? [0, 1] : [0, 1, 2]);
    if (k === 0) {
      var st = pick([100, 200, 500, 1e3]), t = R2(2, 6), end = st * Math.pow(2, t);
      return {
        q: "Bakteriya soni har soatda 2 marta ko'payadi. Boshida " + st + " ta bo'lsa, " + t + " soatdan keyin nechta bo'ladi?",
        a: end,
        hint: "son",
        w: [st * 2 * t, st * Math.pow(2, t - 1), st * Math.pow(2, t + 1), st + 2 * t],
        steps: ["N(t) = " + st + "\xB72\u1D57", "N(" + t + ") = " + st + "\xB72" + sup(t) + " = " + end]
      };
    }
    if (k === 1) {
      var m0 = pick([80, 160, 320, 640]), hl = R2(2, 5), per = R2(1, 3), left = m0 / Math.pow(2, per);
      return {
        q: "Radioaktiv moddaning yarim yemirilish davri " + hl + " yil. " + m0 + " g moddadan " + hl * per + " yildan keyin qancha qoladi (g)?",
        a: left,
        hint: "gramm",
        w: [m0 / 2, m0 / Math.pow(2, per + 1), m0 - per * 10, m0 / (2 * per)].filter(function(x) {
          return x !== left;
        }),
        steps: [hl * per + " yil = " + per + " ta yarim yemirilish davri", m0 + " : 2" + sup(per) + " = " + left + " g"]
      };
    }
    var cap = pick([1e3, 2e3, 5e3]), rate = pick([10, 20, 50]), yr = R2(2, 3);
    var fin = Math.round(cap * Math.pow(1 + rate / 100, yr));
    return {
      q: cap + " so'm yiliga " + rate + "% ustama bilan qo'yildi. " + yr + " yildan keyin qancha bo'ladi (so'm)?",
      a: fin,
      hint: "so'm",
      w: [cap + cap * rate * yr / 100, Math.round(cap * (1 + rate / 100)), Math.round(cap * Math.pow(1 + rate / 100, yr + 1)), cap * yr].filter(function(x) {
        return x !== fin;
      }),
      steps: ["S = " + cap + "\xB7(1 + " + rate + "/100)" + sup(yr), "= " + fin + " so'm"]
    };
  };
  G.t28 = function(L) {
    var a = pick([2, 3, 5, 10]), n = R2(1, 5);
    var k = pick([0, 1, 2, 3]);
    if (k === 0) return {
      q: a + "^(log" + sub(a) + " " + Math.pow(a, n) + ") ni hisoblang.",
      a: Math.pow(a, n),
      hint: "son",
      w: [n, Math.pow(a, n - 1), Math.pow(a, n + 1), a * n],
      steps: ["a^(log" + sub("a") + " x) = x", "= " + Math.pow(a, n)]
    };
    if (k === 1) return {
      q: "log" + sub(a) + " (" + a + sup(n) + " \xB7 " + a + ") ni hisoblang.",
      a: n + 1,
      hint: "son",
      w: nearW(n + 1, 5, 3),
      steps: [a + sup(n) + "\xB7" + a + " = " + a + sup(n + 1), "log" + sub(a) + " " + a + sup(n + 1) + " = " + (n + 1)]
    };
    if (k === 2) {
      var m = R2(2, 6);
      return {
        q: "log" + sub(a) + " \u221A(" + a + sup(2 * m) + ") ni hisoblang.",
        a: m,
        hint: "son",
        w: nearW(m, 5, 3).concat([2 * m]),
        steps: ["\u221A(" + a + sup(2 * m) + ") = " + a + sup(m), "log" + sub(a) + " " + a + sup(m) + " = " + m]
      };
    }
    return {
      q: "log" + sub(a) + " (1/" + a + sup(n) + ") ni hisoblang.",
      a: -n,
      hint: "son",
      w: nearW(-n, 5, 3),
      steps: ["1/" + a + sup(n) + " = " + a + sup("\u2212" + n), "log" + sub(a) + " " + a + sup("\u2212" + n) + " = \u2212" + n]
    };
  };
  var TBL = [
    { d: 0, s: "0", c: "1", t: "0" },
    { d: 30, s: "1/2", c: "\u221A3/2", t: "\u221A3/3" },
    { d: 45, s: "\u221A2/2", c: "\u221A2/2", t: "1" },
    { d: 60, s: "\u221A3/2", c: "1/2", t: "\u221A3" },
    { d: 90, s: "1", c: "0", t: "aniqlanmagan" },
    { d: 180, s: "0", c: "\u22121", t: "0" },
    { d: 270, s: "\u22121", c: "0", t: "aniqlanmagan" },
    { d: 360, s: "0", c: "1", t: "0" }
  ];
  var VALS = ["0", "1/2", "\u221A2/2", "\u221A3/2", "1", "\u22121", "\u22121/2", "\u221A3", "\u221A3/3"];
  G.t29 = function(L) {
    var k = pick(L === 1 ? [0, 1] : L === 2 ? [0, 1, 2, 3] : [2, 3, 4, 5]);
    if (k === 0) {
      var r = pick(TBL.slice(0, 5)), fn = pick(["sin", "cos"]);
      var v = fn === "sin" ? r.s : r.c;
      return {
        q: fn + " " + r.d + "\xB0 ni hisoblang.",
        a: v,
        hint: "qiymat",
        type: "text",
        w: wT(v, VALS).slice(0, 4),
        steps: ["Jadval qiymati: " + fn + " " + r.d + "\xB0 = " + v]
      };
    }
    if (k === 1) {
      var fn2 = pick(["sin", "cos", "tg"]);
      var per = fn2 === "tg" ? "180\xB0" : "360\xB0";
      return {
        q: "y = " + fn2 + " x funksiyaning asosiy davri nechaga teng?",
        a: per,
        hint: "gradus",
        type: "text",
        w: wT(per, ["360\xB0", "180\xB0", "90\xB0", "720\xB0"]),
        steps: ["sin va cos davri 360\xB0, tg va ctg davri 180\xB0", "Javob: " + per]
      };
    }
    if (k === 2) {
      var q2 = R2(1, 4), fn3 = pick(["sin", "cos", "tg"]);
      var sgn = { 1: { sin: "+", cos: "+", tg: "+" }, 2: { sin: "+", cos: "\u2212", tg: "\u2212" }, 3: { sin: "\u2212", cos: "\u2212", tg: "+" }, 4: { sin: "\u2212", cos: "+", tg: "\u2212" } }[q2][fn3];
      var ans = sgn === "+" ? "musbat" : "manfiy";
      return {
        q: q2 + "-chorakda " + fn3 + " \u03B1 ning ishorasi qanday?",
        a: ans,
        hint: "musbat / manfiy",
        type: "text",
        w: [ans === "musbat" ? "manfiy" : "musbat", "nol"],
        steps: ["Choraklar bo'yicha ishoralar jadvali", q2 + "-chorak, " + fn3 + " \u2192 " + ans]
      };
    }
    if (k === 3) {
      var A = R2(2, 7);
      return {
        q: "y = " + A + "\xB7sin x funksiyaning eng katta qiymatini toping.",
        a: A,
        hint: "son",
        w: nearW(A, 5, 3).concat([-A, 1]),
        steps: ["sin x \u2264 1", "y \u2264 " + A + "\xB71 = " + A]
      };
    }
    if (k === 4) {
      var w2 = pick([2, 3, 4]);
      return {
        q: "y = sin " + w2 + "x funksiyaning davrini toping (gradusda).",
        a: 360 / w2 + "\xB0",
        hint: "gradus",
        type: "text",
        w: wT(360 / w2 + "\xB0", ["360\xB0", "180\xB0", "120\xB0", "90\xB0", "720\xB0"]).slice(0, 4),
        steps: ["T = 360\xB0/k", "T = 360\xB0/" + w2 + " = " + 360 / w2 + "\xB0"]
      };
    }
    var A2 = R2(2, 6), B = R2(1, 5);
    return {
      q: "y = " + A2 + "\xB7cos x + " + B + " funksiyaning eng kichik qiymatini toping.",
      a: B - A2,
      hint: "son",
      w: nearW(B - A2, 5, 3).concat([B + A2]),
      steps: ["cos x \u2265 \u22121", "y \u2265 " + A2 + "\xB7(\u22121) + " + B + " = " + (B - A2)]
    };
  };
  G.t30 = function(L) {
    var k = pick(L === 1 ? [0, 1] : [0, 1, 2, 3]);
    var ar = [["0", 0], ["1/2", 30], ["\u221A2/2", 45], ["\u221A3/2", 60], ["1", 90]];
    var r = pick(ar);
    if (k === 0) return {
      q: "arcsin " + r[0] + " ni gradusda toping.",
      a: r[1] + "\xB0",
      hint: "gradus",
      type: "text",
      w: wT(r[1] + "\xB0", ["0\xB0", "30\xB0", "45\xB0", "60\xB0", "90\xB0"]).slice(0, 4),
      steps: ["sin " + r[1] + "\xB0 = " + r[0], "arcsin " + r[0] + " = " + r[1] + "\xB0"]
    };
    if (k === 1) {
      var ac = 90 - r[1];
      return {
        q: "arccos " + r[0] + " ni gradusda toping.",
        a: ac + "\xB0",
        hint: "gradus",
        type: "text",
        w: wT(ac + "\xB0", ["0\xB0", "30\xB0", "45\xB0", "60\xB0", "90\xB0", "180\xB0"]).slice(0, 4),
        steps: ["cos " + ac + "\xB0 = " + r[0], "arccos " + r[0] + " = " + ac + "\xB0"]
      };
    }
    if (k === 2) {
      var at = pick([["0", 0], ["\u221A3/3", 30], ["1", 45], ["\u221A3", 60]]);
      return {
        q: "arctg " + at[0] + " ni gradusda toping.",
        a: at[1] + "\xB0",
        hint: "gradus",
        type: "text",
        w: wT(at[1] + "\xB0", ["0\xB0", "30\xB0", "45\xB0", "60\xB0", "90\xB0"]).slice(0, 4),
        steps: ["tg " + at[1] + "\xB0 = " + at[0], "arctg " + at[0] + " = " + at[1] + "\xB0"]
      };
    }
    return {
      q: "arcsin x + arccos x ni hisoblang (gradusda).",
      a: "90\xB0",
      hint: "gradus",
      type: "text",
      w: ["180\xB0", "45\xB0", "360\xB0", "0\xB0"],
      steps: ["arcsin x + arccos x = 90\xB0 (\u03C0/2) \u2014 ayniyat"]
    };
  };
  G.t31 = function(L) {
    var k = pick([0, 1, 2, 3]);
    if (k === 0) {
      var n = R2(2, 9);
      return {
        q: "Soddalashtiring: sin\xB230\xB0 + cos\xB230\xB0 + " + n + " = ?",
        a: n + 1,
        hint: "son",
        w: nearW(n + 1, 5, 3),
        steps: ["sin\xB2\u03B1 + cos\xB2\u03B1 = 1", "1 + " + n + " = " + (n + 1)]
      };
    }
    if (k === 1) return {
      q: "sin 150\xB0 ni hisoblang.",
      a: "1/2",
      hint: "qiymat",
      type: "text",
      w: ["\u22121/2", "\u221A3/2", "\u221A2/2", "1"],
      steps: ["sin 150\xB0 = sin(180\xB0 \u2212 30\xB0) = sin 30\xB0", "= 1/2"]
    };
    if (k === 2) return {
      q: "cos 120\xB0 ni hisoblang.",
      a: "\u22121/2",
      hint: "qiymat",
      type: "text",
      w: ["1/2", "\u2212\u221A3/2", "\u221A3/2", "0"],
      steps: ["cos 120\xB0 = \u2212cos(180\xB0 \u2212 120\xB0) = \u2212cos 60\xB0", "= \u22121/2"]
    };
    var m = R2(2, 6);
    return {
      q: "tg 45\xB0 \xB7 " + m + " ni hisoblang.",
      a: m,
      hint: "son",
      w: nearW(m, 5, 3),
      steps: ["tg 45\xB0 = 1", "1\xB7" + m + " = " + m]
    };
  };
  G.t32 = function(L) {
    var k = pick(L === 1 ? [0, 1] : [0, 1, 2, 3]);
    if (k === 0) {
      var h = R2(3, 20), ang = pick([30, 60]);
      return {
        q: ang + "\xB0 burchak ostida ko'rinadigan " + h + " m balandlikdagi minoragacha masofa qanday ifoda bilan hisoblanadi?",
        a: h + "/tg " + ang + "\xB0",
        hint: "ifoda",
        type: "text",
        w: [h + "\xB7tg " + ang + "\xB0", h + "/sin " + ang + "\xB0", h + "\xB7sin " + ang + "\xB0", h + "/cos " + ang + "\xB0"],
        steps: ["tg(burchak) = balandlik / masofa", "masofa = " + h + "/tg " + ang + "\xB0"]
      };
    }
    if (k === 1) {
      var v = R2(40, 120), t = R2(2, 6);
      return {
        q: "Avtomobil " + v + " km/soat tezlik bilan " + t + " soat yurdi. Qancha yo'l bosdi (km)?",
        a: v * t,
        hint: "km",
        w: nearW(v * t, 5, Math.max(3, Math.round(v / 2))).filter(function(x) {
          return x > 0;
        }),
        steps: ["S = v\xB7t = " + v + "\xB7" + t + " = " + v * t + " km"]
      };
    }
    if (k === 2) {
      var a = R2(2, 12), b = R2(2, 12), c = R2(2, 12), vol = a * b * c;
      return {
        q: a + "\xD7" + b + "\xD7" + c + " cm o'lchamli to'g'ri burchakli parallelepipedning hajmini toping (cm\xB3).",
        a: vol,
        hint: "cm\xB3",
        w: nearW(vol, 5, Math.round(vol / 4)).concat([2 * (a * b + b * c + a * c)]),
        steps: ["V = abc = " + a + "\xB7" + b + "\xB7" + c + " = " + vol + " cm\xB3"]
      };
    }
    var m = R2(20, 200), p = pick([5, 10, 20, 25]);
    return {
      q: m + " kg mahsulotning " + p + "% i nuqsonli. Nuqsonsiz mahsulot qancha (kg)?",
      a: m * (100 - p) / 100,
      hint: "kg",
      w: [m * p / 100, m - p, m * (100 - p) / 100 + 1, m].filter(function(x) {
        return x !== m * (100 - p) / 100;
      }),
      steps: ["Nuqsonsiz ulush: " + (100 - p) + "%", m + "\xB7" + (100 - p) + "/100 = " + m * (100 - p) / 100 + " kg"]
    };
  };
  G.t33 = function(L) {
    var k = pick(L === 1 ? [0, 1] : L === 2 ? [0, 1, 2] : [2, 3]);
    var pairs = [["0", 0], ["1/2", 30], ["\u221A2/2", 45], ["\u221A3/2", 60], ["1", 90]];
    var r = pick(pairs);
    if (k === 0) return {
      q: "sin x = " + r[0] + " tenglamaning [0\xB0; 90\xB0] oraliqdagi yechimini toping.",
      a: r[1] + "\xB0",
      hint: "gradus",
      type: "text",
      w: wT(r[1] + "\xB0", ["0\xB0", "30\xB0", "45\xB0", "60\xB0", "90\xB0"]).slice(0, 4),
      steps: ["sin " + r[1] + "\xB0 = " + r[0], "Javob: x = " + r[1] + "\xB0"]
    };
    if (k === 1) {
      var ac = 90 - r[1];
      return {
        q: "cos x = " + r[0] + " tenglamaning [0\xB0; 90\xB0] oraliqdagi yechimini toping.",
        a: ac + "\xB0",
        hint: "gradus",
        type: "text",
        w: wT(ac + "\xB0", ["0\xB0", "30\xB0", "45\xB0", "60\xB0", "90\xB0"]).slice(0, 4),
        steps: ["cos " + ac + "\xB0 = " + r[0], "Javob: x = " + ac + "\xB0"]
      };
    }
    if (k === 2) {
      var big = pick([2, 3, 5, -2, -4]);
      return {
        q: "sin x = " + ms(big) + " tenglama yechimga egami?",
        a: "yo'q",
        hint: "ha / yo'q",
        type: "text",
        w: ["ha"],
        steps: ["\u22121 \u2264 sin x \u2264 1", ms(big) + " bu oraliqqa kirmaydi \u2192 yechimi yo'q"]
      };
    }
    var a2 = pick([["0", 2], ["1", 1], ["\u22121", 1], ["1/2", 2], ["\u221A2/2", 2]]);
    return {
      q: "sin x = " + a2[0] + " tenglama [0\xB0; 360\xB0) oraliqda nechta yechimga ega?",
      a: a2[1],
      hint: "son",
      w: [0, 1, 2, 3, 4].filter(function(v) {
        return v !== a2[1];
      }).slice(0, 4),
      steps: ["Birlik aylanada y = " + a2[0] + " chizig'i bilan kesishish nuqtalari sanaladi", "Javob: " + a2[1] + " ta"]
    };
  };
  G.t34 = function(L) {
    var r = pick([["0", 0], ["\u221A3/3", 30], ["1", 45], ["\u221A3", 60]]);
    var k = pick(L === 1 ? [0] : [0, 1, 2]);
    if (k === 0) return {
      q: "tg x = " + r[0] + " tenglamaning [0\xB0; 90\xB0) oraliqdagi yechimini toping.",
      a: r[1] + "\xB0",
      hint: "gradus",
      type: "text",
      w: wT(r[1] + "\xB0", ["0\xB0", "30\xB0", "45\xB0", "60\xB0", "90\xB0"]).slice(0, 4),
      steps: ["tg " + r[1] + "\xB0 = " + r[0], "x = " + r[1] + "\xB0"]
    };
    if (k === 1) {
      var c = pick([["\u221A3", 30], ["1", 45], ["\u221A3/3", 60]]);
      return {
        q: "ctg x = " + c[0] + " tenglamaning (0\xB0; 90\xB0) oraliqdagi yechimini toping.",
        a: c[1] + "\xB0",
        hint: "gradus",
        type: "text",
        w: wT(c[1] + "\xB0", ["0\xB0", "30\xB0", "45\xB0", "60\xB0", "90\xB0"]).slice(0, 4),
        steps: ["ctg " + c[1] + "\xB0 = " + c[0], "x = " + c[1] + "\xB0"]
      };
    }
    return {
      q: "tg x = " + r[0] + " tenglamaning umumiy yechimi qanday yoziladi?",
      a: "x = " + r[1] + "\xB0 + 180\xB0n",
      hint: "umumiy yechim",
      type: "text",
      w: ["x = " + r[1] + "\xB0 + 360\xB0n", "x = \xB1" + r[1] + "\xB0 + 360\xB0n", "x = " + r[1] + "\xB0 + 90\xB0n", "x = " + (90 - r[1]) + "\xB0 + 180\xB0n"],
      steps: ["tg davri 180\xB0", "x = arctg a + 180\xB0n = " + r[1] + "\xB0 + 180\xB0n"]
    };
  };
  G.t35 = function(L) {
    var k = pick(L === 1 ? [0] : [0, 1, 2]);
    if (k === 0) {
      var n = R2(2, 6), r = pick([["1/2", 30], ["\u221A2/2", 45], ["\u221A3/2", 60]]);
      return {
        q: n + "\xB7sin x = " + n + "\xB7" + r[0] + " tenglamaning [0\xB0; 90\xB0] dagi yechimini toping.",
        a: r[1] + "\xB0",
        hint: "gradus",
        type: "text",
        w: wT(r[1] + "\xB0", ["0\xB0", "30\xB0", "45\xB0", "60\xB0", "90\xB0"]).slice(0, 4),
        steps: ["Ikki tomonni " + n + " ga bo'lamiz: sin x = " + r[0], "x = " + r[1] + "\xB0"]
      };
    }
    if (k === 1) return {
      q: "sin x \xB7 cos x = 0 tenglama [0\xB0; 180\xB0] oraliqda nechta yechimga ega?",
      a: 3,
      hint: "son",
      w: [1, 2, 4, 5],
      steps: ["sin x = 0 \u2192 x = 0\xB0; 180\xB0", "cos x = 0 \u2192 x = 90\xB0", "Jami 3 ta yechim"]
    };
    var c = pick([2, 3, 4]);
    return {
      q: "cos\xB2x = 1 \u2212 sin\xB2x ayniyatidan foydalanib sin x = " + (c === 2 ? "1" : "0") + " bo'lganda cos x ni toping.",
      a: c === 2 ? "0" : "\xB11",
      hint: "qiymat",
      type: "text",
      w: c === 2 ? ["1", "\u22121", "\xB11"] : ["0", "1", "\u22121"],
      steps: ["cos\xB2x = 1 \u2212 sin\xB2x", c === 2 ? "sin x = 1 \u2192 cos\xB2x = 0 \u2192 cos x = 0" : "sin x = 0 \u2192 cos\xB2x = 1 \u2192 cos x = \xB11"]
    };
  };
  G.t36 = function(L) {
    var k = pick(L === 1 ? [0, 1] : [0, 1, 2]);
    if (k === 0) return {
      q: "sin x > 1 tengsizlik yechimga egami?",
      a: "yo'q",
      hint: "ha / yo'q",
      type: "text",
      w: ["ha"],
      steps: ["sin x ning eng katta qiymati 1", "1 dan katta bo'lishi mumkin emas \u2192 yechimi yo'q"]
    };
    if (k === 1) return {
      q: "sin x > 0 tengsizlikning [0\xB0; 360\xB0) dagi yechimini toping.",
      a: "(0\xB0; 180\xB0)",
      hint: "oraliq",
      type: "text",
      w: ["(180\xB0; 360\xB0)", "(0\xB0; 90\xB0)", "(90\xB0; 270\xB0)", "[0\xB0; 180\xB0]"],
      steps: ["sin x yuqori yarim aylanada musbat", "Javob: (0\xB0; 180\xB0)"]
    };
    return {
      q: "cos x > 0 tengsizlikning [0\xB0; 360\xB0) dagi yechimini toping.",
      a: "[0\xB0; 90\xB0)\u222A(270\xB0; 360\xB0)",
      hint: "oraliq",
      type: "text",
      w: ["(0\xB0; 180\xB0)", "(90\xB0; 270\xB0)", "(180\xB0; 360\xB0)", "(0\xB0; 90\xB0)"],
      steps: ["cos x o'ng yarim aylanada musbat", "Javob: [0\xB0; 90\xB0)\u222A(270\xB0; 360\xB0)"]
    };
  };
  S.registerAll(G, {
    t19: "Ko'rsatkichli funksiya",
    t20: "Logarifmik funksiya",
    t21: "Ko'rsatkichli va logarifmik ifodalarni soddalashtirish",
    t22: "Sodda ko'rsatkichli tenglamalar",
    t23: "Sodda logarifmik tenglamalar",
    t24: "Ko'rsatkichli va logarifmik tenglamalar sistemasi",
    t25: "Sodda ko'rsatkichli tengsizliklar",
    t26: "Sodda logarifmik tengsizliklar",
    t27: "Ko'rsatkichli modellashtirish",
    t28: "Ko'rsatkichli va logarifmik ifodalarga doir misollar",
    t29: "Trigonometrik funksiyalar",
    t30: "Teskari trigonometrik funksiyalar",
    t31: "Trigonometrik funksiyalarga doir misollar",
    t32: "STEM topshiriq",
    t33: "sin x = a, cos x = a trigonometrik tenglamalar",
    t34: "tg x = a, ctg x = a trigonometrik tenglamalar",
    t35: "Trigonometrik tenglamalarni yechish",
    t36: "Eng sodda trigonometrik tengsizliklar"
  });
})();

// ka-savollar-4.js
(function() {
  "use strict";
  var S = window.kaSavol;
  if (!S) return;
  var H = S.H, R2 = H.R, RNZ = H.RNZ, pick = H.pick, shuffle = H.shuffle, gcd2 = H.gcd, fr = H.fr, ms = H.ms, nearW = H.nearW;
  function wT(right, list) {
    return list.filter(function(x) {
      return x !== right;
    });
  }
  __name(wT, "wT");
  function fact(n) {
    var r = 1;
    for (var i = 2; i <= n; i++) r *= i;
    return r;
  }
  __name(fact, "fact");
  function C2(n, k) {
    return Math.round(fact(n) / (fact(k) * fact(n - k)));
  }
  __name(C2, "C");
  function A(n, k) {
    return Math.round(fact(n) / fact(n - k));
  }
  __name(A, "A");
  var G = {};
  G.t37 = function(L) {
    var k = pick(L === 1 ? [0, 1, 2] : L === 2 ? [0, 1, 2, 3, 4] : [3, 4, 5, 6]);
    if (k === 0) {
      var tgt = R2(1, 6);
      return {
        q: "Kubik (zar) tashlanadi. " + tgt + " raqami chiqish ehtimolini toping.",
        a: "1/6",
        hint: "kasr",
        type: "text",
        w: ["1/2", "1/3", "6", "5/6"],
        steps: ["Teng imkonli hodisalar soni n = 6", "Qulay hollar m = 1", "P = 1/6"]
      };
    }
    if (k === 1) return {
      q: 'Tanga tashlanadi. "Gerb" tushish ehtimolini toping.',
      a: "1/2",
      hint: "kasr",
      type: "text",
      w: ["1/4", "1", "1/3", "2"],
      steps: ["n = 2 (gerb yoki raqam), m = 1", "P = 1/2"]
    };
    if (k === 2) {
      var w2 = R2(2, 9), b = R2(2, 9), tot = w2 + b;
      return {
        q: "Qutida " + w2 + " oq va " + b + " qora shar bor. Tasodifiy olingan shar oq bo'lish ehtimolini toping.",
        a: fr(w2, tot),
        hint: "kasr",
        type: "text",
        w: [fr(b, tot), fr(tot, w2), fr(w2, b), "1/2"],
        steps: ["Jami sharlar: " + tot, "Qulay hollar: " + w2, "P = " + fr(w2, tot)]
      };
    }
    if (k === 3) {
      var even = Math.random() < 0.5;
      return {
        q: "Kubik tashlanadi. " + (even ? "Juft" : "Toq") + " raqam chiqish ehtimolini toping.",
        a: "1/2",
        hint: "kasr",
        type: "text",
        w: ["1/3", "1/6", "2/3", "1/4"],
        steps: [(even ? "Juft: 2, 4, 6" : "Toq: 1, 3, 5") + " \u2192 m = 3", "P = 3/6 = 1/2"]
      };
    }
    if (k === 4) {
      var lim = R2(2, 5);
      var m = 6 - lim, fav = [];
      for (var d = lim + 1; d <= 6; d++) fav.push(d);
      return {
        q: "Kubik tashlanadi. " + lim + " dan katta raqam chiqish ehtimolini toping.",
        a: fr(m, 6),
        hint: "kasr",
        type: "text",
        w: [fr(lim, 6), fr(m + 1, 6), fr(m, 5), fr(m - 1 || 5, 6), "1/6", "5/6"],
        steps: ["Qulay raqamlar: " + fav.join(", ") + " \u2192 m = " + m, "P = " + m + "/6 = " + fr(m, 6)]
      };
    }
    if (k === 5) {
      var p1 = R2(1, 9), tot2 = 10;
      return {
        q: "Hodisaning ehtimoli " + fr(p1, tot2) + " bo'lsa, qarama-qarshi hodisa ehtimolini toping.",
        a: fr(tot2 - p1, tot2),
        hint: "kasr",
        type: "text",
        w: [fr(p1, tot2), fr(tot2, p1), "1", "0"],
        steps: ["P(\u0100) = 1 \u2212 P(A)", "= 1 \u2212 " + fr(p1, tot2) + " = " + fr(tot2 - p1, tot2)]
      };
    }
    return {
      q: `Ikki tanga tashlanadi. Ikkitasi ham "gerb" bo'lish ehtimolini toping.`,
      a: "1/4",
      hint: "kasr",
      type: "text",
      w: ["1/2", "1/3", "3/4", "1/8"],
      steps: ["Barcha hollar: GG, GR, RG, RR \u2192 n = 4", "Qulay: GG \u2192 m = 1", "P = 1/4"]
    };
  };
  G.t38 = function(L) {
    var k = pick(L === 1 ? [0, 1] : L === 2 ? [0, 1, 2, 3] : [2, 3, 4, 5]);
    var n = R2(4, L === 3 ? 9 : 7), m = R2(2, Math.min(4, n - 1));
    if (k === 0) {
      var f = R2(3, 7);
      return {
        q: f + "! ni hisoblang.",
        a: fact(f),
        hint: "son",
        w: [fact(f - 1), fact(f + 1), f * f, fact(f) + f],
        steps: [Array.from({ length: f }, function(_, i) {
          return i + 1;
        }).join("\xB7") + " = " + fact(f)]
      };
    }
    if (k === 1) return {
      q: "C(" + n + "; " + m + ") \u2014 " + n + " elementdan " + m + " tasini tanlash usullari sonini toping.",
      a: C2(n, m),
      hint: "son",
      w: [A(n, m), C2(n, m + 1) || C2(n, m) + 2, n * m, C2(n, m) + n].filter(function(x) {
        return x !== C2(n, m);
      }),
      steps: ["C(n;k) = n!/(k!(n\u2212k)!)", "C(" + n + ";" + m + ") = " + C2(n, m)]
    };
    if (k === 2) return {
      q: n + " elementdan " + m + " tasini tartib bilan tanlash usullari soni (A(" + n + "; " + m + ")) nechaga teng?",
      a: A(n, m),
      hint: "son",
      w: [C2(n, m), A(n, m) + n, n * m, fact(m)].filter(function(x) {
        return x !== A(n, m);
      }),
      steps: ["A(n;k) = n!/(n\u2212k)!", "= " + A(n, m)]
    };
    if (k === 3) {
      var p = R2(3, 6);
      return {
        q: p + " ta turli kitobni javonga nechta usulda terish mumkin?",
        a: fact(p),
        hint: "son",
        w: [fact(p - 1), p * p, fact(p) + p, C2(p, 2)],
        steps: ["O'rin almashtirishlar soni = " + p + "! = " + fact(p)]
      };
    }
    if (k === 4) {
      var g2 = R2(3, 6), bb = R2(3, 6), take = 2;
      var totC = C2(g2 + bb, take), favC = C2(g2, take);
      return {
        q: "Qutida " + g2 + " ta qizil va " + bb + " ta ko'k shar bor. Tasodifiy 2 ta olinganda ikkisi ham qizil bo'lish ehtimolini toping.",
        a: fr(favC, totC),
        hint: "kasr",
        type: "text",
        w: [fr(C2(bb, 2), totC), fr(g2, g2 + bb), fr(favC, totC + 1), "1/2", fr(g2 * g2, (g2 + bb) * (g2 + bb)), fr(favC + 1, totC), fr(g2 - 1, g2 + bb)],
        steps: ["Jami: C(" + (g2 + bb) + ";2) = " + totC, "Qulay: C(" + g2 + ";2) = " + favC, "P = " + fr(favC, totC)]
      };
    }
    var dg = R2(3, 5);
    return {
      q: "1, 2, 3, 4, 5 raqamlaridan (takrorlanmaydi) nechta " + dg + " xonali son tuzish mumkin?",
      a: A(5, dg),
      hint: "son",
      w: [C2(5, dg), Math.pow(5, dg), fact(dg), A(5, dg) + 5],
      steps: ["A(5;" + dg + ") = 5!/(5\u2212" + dg + ")! = " + A(5, dg)]
    };
  };
  G.t39 = function(L) {
    var k = pick(L === 1 ? [0, 1] : [0, 1, 2, 3]);
    if (k === 0) {
      var n = pick([10, 20, 25, 50, 100]), m = R2(1, n - 1);
      return {
        q: n + " ta bilet ichida " + m + " tasi omadli. Tasodifiy olingan bilet omadli bo'lish ehtimolini toping.",
        a: fr(m, n),
        hint: "kasr",
        type: "text",
        w: [fr(n - m, n), fr(n, m), fr(m, n - m), "1/2"],
        steps: ["P = m/n = " + m + "/" + n + " = " + fr(m, n)]
      };
    }
    if (k === 1) {
      var s = R2(2, 12);
      var cnt = 0;
      for (var i = 1; i <= 6; i++) for (var j = 1; j <= 6; j++) if (i + j === s) cnt++;
      return {
        q: "Ikki kubik tashlanadi. Raqamlar yig'indisi " + s + " bo'lish ehtimolini toping.",
        a: cnt ? fr(cnt, 36) : "0",
        hint: "kasr",
        type: "text",
        w: [fr(cnt + 1, 36), fr(cnt, 12), "1/6", "1/36"].filter(function(x) {
          return x !== (cnt ? fr(cnt, 36) : "0");
        }),
        steps: ["Barcha hollar: 6\xB76 = 36", "Yig'indisi " + s + " bo'ladigan hollar: " + cnt + " ta", "P = " + (cnt ? fr(cnt, 36) : "0")]
      };
    }
    if (k === 2) {
      var total = pick([30, 40, 50, 60]), girls = R2(10, total - 10);
      return {
        q: "Guruhda " + total + " o'quvchi, shundan " + girls + " tasi qiz. Tasodifiy tanlangan o'quvchi o'g'il bola bo'lish ehtimolini toping.",
        a: fr(total - girls, total),
        hint: "kasr",
        type: "text",
        w: [fr(girls, total), fr(total, girls), fr(total - girls, girls), "1/2"],
        steps: ["O'g'il bolalar: " + (total - girls), "P = " + (total - girls) + "/" + total + " = " + fr(total - girls, total)]
      };
    }
    var d = R2(1, 9);
    return {
      q: "1 dan 100 gacha sonlardan biri tanlandi. U " + (d < 5 ? 10 : 5) + " ga bo'linish ehtimolini toping.",
      a: fr(100 / (d < 5 ? 10 : 5), 100),
      hint: "kasr",
      type: "text",
      w: ["1/100", "1/2", "1/3", fr(100 / (d < 5 ? 10 : 5) + 1, 100)],
      steps: [(d < 5 ? "10" : "5") + " ga bo'linuvchilar soni: " + 100 / (d < 5 ? 10 : 5), "P = " + fr(100 / (d < 5 ? 10 : 5), 100)]
    };
  };
  G.t40 = function(L) {
    var k = pick(L === 1 ? [0, 1, 2] : [1, 2, 3, 4]);
    if (k === 0) return {
      q: "Uchburchak ichki burchaklari yig'indisi nechaga teng?",
      a: "180\xB0",
      hint: "gradus",
      type: "text",
      w: ["90\xB0", "360\xB0", "270\xB0", "540\xB0"],
      steps: ["Uchburchak burchaklari yig'indisi haqidagi teorema: 180\xB0"]
    };
    if (k === 1) {
      var n = R2(3, 12);
      return {
        q: n + " burchakli ko'pburchak ichki burchaklari yig'indisini toping (gradus).",
        a: (n - 2) * 180,
        hint: "gradus",
        w: [(n - 1) * 180, n * 180, (n - 2) * 90, 360],
        steps: ["(n \u2212 2)\xB7180\xB0", "(" + n + " \u2212 2)\xB7180\xB0 = " + (n - 2) * 180 + "\xB0"]
      };
    }
    if (k === 2) {
      var a = R2(20, 120), b = R2(20, 150 - a > 20 ? 150 - a : 30);
      var c = 180 - a - b;
      if (c <= 0) {
        a = 60;
        b = 50;
        c = 70;
      }
      return {
        q: "Uchburchakning ikki burchagi " + a + "\xB0 va " + b + "\xB0. Uchinchi burchagini toping.",
        a: c + "\xB0",
        hint: "gradus",
        type: "text",
        w: [c + 10 + "\xB0", c - 10 + "\xB0", 180 - c + "\xB0", a + b + "\xB0"],
        steps: ["180\xB0 \u2212 " + a + "\xB0 \u2212 " + b + "\xB0 = " + c + "\xB0"]
      };
    }
    if (k === 3) {
      var st = pick([
        ["Aksioma", "isbotsiz qabul qilinadigan tasdiq"],
        ["Teorema", "isbotlanadigan tasdiq"],
        ["Xulosa (natija)", "teoremadan bevosita kelib chiqadigan tasdiq"],
        ["Ta'rif", "tushunchaning mazmunini ochib beruvchi bayon"]
      ]);
      return {
        q: st[0] + " nima?",
        a: st[1],
        hint: "ta'rif",
        type: "text",
        w: wT(st[1], ["isbotsiz qabul qilinadigan tasdiq", "isbotlanadigan tasdiq", "teoremadan bevosita kelib chiqadigan tasdiq", "tushunchaning mazmunini ochib beruvchi bayon"]).slice(0, 3),
        steps: [st[0] + " \u2014 " + st[1]]
      };
    }
    var ang = R2(10, 80);
    return {
      q: ang + "\xB0 burchakka qo'shni burchakni toping.",
      a: 180 - ang + "\xB0",
      hint: "gradus",
      type: "text",
      w: [90 - ang + "\xB0", 360 - ang + "\xB0", ang + "\xB0", 180 + ang + "\xB0"],
      steps: ["Qo'shni burchaklar yig'indisi 180\xB0", "180\xB0 \u2212 " + ang + "\xB0 = " + (180 - ang) + "\xB0"]
    };
  };
  function kpi(k) {
    return (k === 1 ? "" : k) + "\u03C0";
  }
  __name(kpi, "kpi");
  G.t41 = function(L) {
    var k = pick(L === 1 ? [0, 1, 2] : L === 2 ? [0, 1, 2, 3] : [3, 4, 5]);
    if (k === 0) {
      var a = R2(2, 15), b = R2(2, 15);
      return {
        q: "To'g'ri to'rtburchakning tomonlari " + a + " va " + b + ". Yuzini toping.",
        a: a * b,
        hint: "yuz",
        w: [2 * (a + b), a + b, a * b + a, a * b - b].filter(function(x) {
          return x !== a * b;
        }),
        steps: ["S = a\xB7b = " + a + "\xB7" + b + " = " + a * b]
      };
    }
    if (k === 1) {
      var base = R2(2, 16), h = 2 * R2(1, 9);
      return {
        q: "Uchburchakning asosi " + base + ", balandligi " + h + ". Yuzini toping.",
        a: base * h / 2,
        hint: "yuz",
        w: [base * h, base + h, base * h / 2 + base, base * h / 2 - 2].filter(function(x) {
          return x !== base * h / 2;
        }),
        steps: ["S = (a\xB7h)/2 = (" + base + "\xB7" + h + ")/2 = " + base * h / 2]
      };
    }
    if (k === 2) {
      var tri = pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [7, 24, 25]]);
      return {
        q: "To'g'ri burchakli uchburchakning katetlari " + tri[0] + " va " + tri[1] + ". Gipotenuzani toping.",
        a: tri[2],
        hint: "son",
        w: [tri[0] + tri[1], tri[2] + 1, tri[2] - 1, tri[1] - tri[0]],
        steps: ["c\xB2 = a\xB2 + b\xB2 = " + tri[0] * tri[0] + " + " + tri[1] * tri[1] + " = " + tri[2] * tri[2], "c = " + tri[2]]
      };
    }
    if (k === 3) {
      var r = R2(1, 12);
      return {
        q: "Radiusi " + r + " bo'lgan aylananing uzunligini \u03C0 orqali yozing.",
        a: kpi(2 * r),
        hint: "k\xB7\u03C0",
        type: "text",
        w: [kpi(r * r), kpi(r), kpi(4 * r), kpi(r * 2 + 1)],
        steps: ["C = 2\u03C0r = 2\u03C0\xB7" + r + " = " + kpi(2 * r)]
      };
    }
    if (k === 4) {
      var r2 = R2(1, 12);
      return {
        q: "Radiusi " + r2 + " bo'lgan doiraning yuzini \u03C0 orqali yozing.",
        a: kpi(r2 * r2),
        hint: "k\xB7\u03C0",
        type: "text",
        w: [kpi(2 * r2), kpi(r2 * r2 + 1), kpi(4 * r2), kpi(r2 * r2 + 2 * r2), kpi(r2 + 1)],
        steps: ["S = \u03C0r\xB2 = \u03C0\xB7" + r2 + "\xB2 = " + kpi(r2 * r2)]
      };
    }
    var s = R2(2, 15);
    return {
      q: "Tomoni " + s + " bo'lgan kvadratning diagonalini ildiz ko'rinishida yozing.",
      a: s + "\u221A2",
      hint: "k\u221A2",
      type: "text",
      w: [s + "\u221A3", 2 * s + "\u221A2", s * s + "\u221A2", s + "\u221A2/2"],
      steps: ["d = a\u221A2 = " + s + "\u221A2"]
    };
  };
  G.t42 = function(L) {
    var k = pick(L === 1 ? [0, 1, 2] : [1, 2, 3, 4]);
    if (k === 0) return {
      q: "Bir to'g'ri chiziqda yotmaydigan uch nuqta orqali nechta tekislik o'tadi?",
      a: 1,
      hint: "son",
      w: [0, 2, 3, "cheksiz ko'p"],
      steps: ["Stereometriya aksiomasi: bir to'g'ri chiziqda yotmaydigan uch nuqta orqali faqat bitta tekislik o'tadi"]
    };
    if (k === 1) return {
      q: "Ikki har xil nuqta orqali nechta to'g'ri chiziq o'tadi?",
      a: 1,
      hint: "son",
      w: [0, 2, 3, "cheksiz ko'p"],
      steps: ["Ikki nuqta orqali faqat bitta to'g'ri chiziq o'tadi"]
    };
    if (k === 2) return {
      q: "Bitta to'g'ri chiziq orqali nechta tekislik o'tishi mumkin?",
      a: "cheksiz ko'p",
      hint: "son/so'z",
      type: "text",
      w: ["1", "2", "3", "0"],
      steps: ["To'g'ri chiziq atrofida tekisliklar cheksiz ko'p holatda joylashadi"]
    };
    if (k === 3) return {
      q: "To'g'ri chiziq va unda yotmaydigan nuqta orqali nechta tekislik o'tadi?",
      a: 1,
      hint: "son",
      w: [0, 2, 3, "cheksiz ko'p"],
      steps: ["To'g'ri chiziq va undan tashqaridagi nuqta orqali faqat bitta tekislik o'tadi"]
    };
    return {
      q: "Ikki tekislik kesishsa, kesishma nimadan iborat bo'ladi?",
      a: "to'g'ri chiziq",
      hint: "shakl",
      type: "text",
      w: ["nuqta", "tekislik", "kesma", "aylana"],
      steps: ["Aksioma: ikki tekislikning umumiy nuqtasi bo'lsa, ular to'g'ri chiziq bo'yicha kesishadi"]
    };
  };
  G.t43 = function(L) {
    var k = pick([0, 1, 2, 3]);
    if (k === 0) return {
      q: "Fazoda ikki to'g'ri chiziq nechta xil holatda joylashishi mumkin?",
      a: 3,
      hint: "son",
      w: [1, 2, 4, 5],
      steps: ["Kesishuvchi, parallel, ayqash \u2014 3 xil holat"]
    };
    if (k === 1) return {
      q: "To'g'ri chiziq va tekislik nechta xil holatda joylashishi mumkin?",
      a: 3,
      hint: "son",
      w: [1, 2, 4, 5],
      steps: ["Tekislikda yotadi, parallel, bitta nuqtada kesishadi \u2014 3 xil holat"]
    };
    if (k === 2) return {
      q: "To'g'ri chiziq tekislikka parallel bo'lishi uchun nima yetarli?",
      a: "tekislikdagi biror to'g'ri chiziqqa parallel bo'lishi",
      hint: "shart",
      type: "text",
      w: ["tekislikka tegib o'tishi", "tekislikda yotishi", "tekislikka perpendikulyar bo'lishi"],
      steps: ["Parallellik belgisi: to'g'ri chiziq tekislikdagi biror to'g'ri chiziqqa parallel va tekislikda yotmasa, u tekislikka parallel"]
    };
    return {
      q: "To'g'ri chiziq tekislikni kessa, umumiy nuqtalari soni nechta?",
      a: 1,
      hint: "son",
      w: [0, 2, "cheksiz ko'p", 3],
      steps: ["Kesishgan holatda faqat bitta umumiy nuqta bo'ladi"]
    };
  };
  G.t44 = function(L) {
    var k = pick(L === 1 ? [0, 1, 2] : L === 2 ? [0, 1, 2, 3] : [3, 4, 5]);
    if (k === 0) {
      var a = R2(2, 12), b = R2(2, 12), c = R2(2, 12);
      return {
        q: a + "\xD7" + b + "\xD7" + c + " o'lchamli parallelepiped hajmini toping.",
        a: a * b * c,
        hint: "hajm",
        w: [2 * (a * b + b * c + a * c), a + b + c, a * b, a * b * c + a],
        steps: ["V = abc = " + a * b * c]
      };
    }
    if (k === 1) {
      var s = R2(2, 10);
      return {
        q: "Qirrasi " + s + " bo'lgan kubning hajmini toping.",
        a: s * s * s,
        hint: "hajm",
        w: [6 * s * s, s * s, 12 * s, s * s * s + s],
        steps: ["V = a\xB3 = " + s + "\xB3 = " + s * s * s]
      };
    }
    if (k === 2) {
      var s2 = R2(2, 10);
      return {
        q: "Qirrasi " + s2 + " bo'lgan kubning to'liq sirtini toping.",
        a: 6 * s2 * s2,
        hint: "yuz",
        w: [s2 * s2 * s2, 4 * s2 * s2, s2 * s2, 12 * s2],
        steps: ["S = 6a\xB2 = 6\xB7" + s2 * s2 + " = " + 6 * s2 * s2]
      };
    }
    if (k === 3) {
      var n = R2(3, 8);
      return {
        q: n + " burchakli prizmaning qirralari sonini toping.",
        a: 3 * n,
        hint: "son",
        w: [2 * n, n + 2, 4 * n, 3 * n + 1],
        steps: ["Prizmada: " + 2 * n + " ta asos qirrasi + " + n + " ta yon qirra", "Jami: " + 3 * n]
      };
    }
    if (k === 4) {
      var n2 = R2(3, 8);
      return {
        q: n2 + " burchakli piramidaning yoqlari sonini toping.",
        a: n2 + 1,
        hint: "son",
        w: [n2, 2 * n2, n2 + 2, 3 * n2],
        steps: [n2 + " ta yon yoq + 1 ta asos = " + (n2 + 1)]
      };
    }
    var nn = R2(3, 10), tp = pick([0, 1, 2]), pv = tp === 0 ? [2 * nn, 3 * nn, nn + " burchakli prizma"] : tp === 1 ? [nn + 1, 2 * nn, nn + " burchakli piramida"] : pick([[4, 6, "tetraedr"], [8, 12, "kub"], [6, 12, "oktaedr"], [20, 30, "dodekaedr"], [12, 30, "ikosaedr"]]);
    var V = pv[0], E = pv[1], Fc = 2 - V + E;
    return {
      q: "Ko'pyoqda uchlari " + V + " ta, qirralari " + E + " ta. Eyler formulasi bo'yicha yoqlari sonini toping.",
      a: Fc,
      hint: "son",
      w: nearW(Fc, 4, 3).filter(function(x) {
        return x > 0;
      }),
      steps: ["U \u2212 Q + Y = 2 \u2192 Y = 2 \u2212 U + Q", "Y = 2 \u2212 " + V + " + " + E + " = " + Fc, "(Masalan: " + pv[2] + ")"]
    };
  };
  G.t45 = function(L) {
    var k = pick([0, 1, 2, 3]);
    if (k === 0) return {
      q: "Kubning yoyilmasi nechta kvadratdan iborat?",
      a: 6,
      hint: "son",
      w: [4, 5, 8, 12],
      steps: ["Kubda 6 ta yoq bor \u2192 yoyilmasida 6 ta kvadrat"]
    };
    if (k === 1) return {
      q: "To'g'ri to'rtburchakli parallelepipedda nechta uch (vertex) bor?",
      a: 8,
      hint: "son",
      w: [6, 12, 4, 10],
      steps: ["Parallelepipedda 8 ta uch, 12 ta qirra, 6 ta yoq"]
    };
    if (k === 2) return {
      q: "Tetraedrda nechta yoq bor?",
      a: 4,
      hint: "son",
      w: [3, 5, 6, 8],
      steps: ["Tetraedr \u2014 4 ta uchburchak yoqdan iborat piramida"]
    };
    var n = R2(3, 7);
    return {
      q: n + " burchakli prizmada nechta uch bor?",
      a: 2 * n,
      hint: "son",
      w: [n, 3 * n, n + 2, 2 * n + 2],
      steps: ["Ikki asosda " + n + " + " + n + " = " + 2 * n + " ta uch"]
    };
  };
  G.t46 = function(L) {
    var k = pick([0, 1, 2]);
    if (k === 0) return {
      q: "Bir tekislikda yotuvchi va umumiy nuqtasi bo'lmagan to'g'ri chiziqlar qanday nomlanadi?",
      a: "parallel",
      hint: "nom",
      type: "text",
      w: ["ayqash", "kesishuvchi", "perpendikulyar"],
      steps: ["Bir tekislikda yotib kesishmasa \u2014 parallel to'g'ri chiziqlar"]
    };
    if (k === 1) return {
      q: "Bir tekislikda yotmaydigan to'g'ri chiziqlar qanday nomlanadi?",
      a: "ayqash",
      hint: "nom",
      type: "text",
      w: ["parallel", "kesishuvchi", "ustma-ust"],
      steps: ["Hech qanday umumiy tekislikda yotmasa \u2014 ayqash to'g'ri chiziqlar"]
    };
    return {
      q: "Ikki to'g'ri chiziqning bitta umumiy nuqtasi bo'lsa, ular qanday joylashgan?",
      a: "kesishuvchi",
      hint: "nom",
      type: "text",
      w: ["parallel", "ayqash", "ustma-ust"],
      steps: ["Bitta umumiy nuqta \u2192 kesishuvchi to'g'ri chiziqlar"]
    };
  };
  G.t47 = function(L) {
    var k = pick([0, 1, 2]);
    if (k === 0) return {
      q: "Ayqash to'g'ri chiziqlar bir tekislikda yotadimi?",
      a: "yo'q",
      hint: "ha / yo'q",
      type: "text",
      w: ["ha"],
      steps: ["Ayqash to'g'ri chiziqlar ta'rifi: ular hech qanday bitta tekislikda yotmaydi"]
    };
    if (k === 1) return {
      q: "Kubda bitta qirra bilan ayqash bo'lgan qirralar soni nechta?",
      a: 4,
      hint: "son",
      w: [2, 3, 6, 8],
      steps: ["Tanlangan qirra bilan: 1 ta parallel juftlik emas, 4 ta kesishuvchi, 4 ta ayqash", "Javob: 4"]
    };
    return {
      q: "Ayqash to'g'ri chiziqlar orasidagi burchak qanday topiladi?",
      a: "biriga parallel to'g'ri chiziq o'tkazib, kesishuvchi burchak o'lchanadi",
      hint: "usul",
      type: "text",
      w: ["ularning uzunliklari taqqoslanadi", "tekislik bilan burchak o'lchanadi", "0\xB0 deb olinadi"],
      steps: ["Bitta nuqtadan ikkisiga parallel to'g'ri chiziqlar o'tkaziladi va ular orasidagi burchak olinadi"]
    };
  };
  G.t48 = function(L) {
    var k = pick([0, 1, 2]);
    if (k === 0) return {
      q: "To'g'ri chiziq tekislikka parallel bo'lsa, ularning umumiy nuqtalari soni nechta?",
      a: 0,
      hint: "son",
      w: [1, 2, "cheksiz ko'p", 3],
      steps: ["Parallel bo'lsa umumiy nuqta bo'lmaydi \u2192 0"]
    };
    if (k === 1) return {
      q: "To'g'ri chiziq tekislikda yotsa, umumiy nuqtalari soni nechta?",
      a: "cheksiz ko'p",
      hint: "son/so'z",
      type: "text",
      w: ["0", "1", "2", "3"],
      steps: ["To'g'ri chiziqning barcha nuqtalari tekislikka tegishli bo'ladi"]
    };
    return {
      q: "To'g'ri chiziq tekislikka perpendikulyar bo'lishi uchun nima kerak?",
      a: "tekislikdagi kesishuvchi ikki to'g'ri chiziqqa perpendikulyar bo'lishi",
      hint: "shart",
      type: "text",
      w: ["tekislikdagi bitta to'g'ri chiziqqa perpendikulyar bo'lishi", "tekislikka parallel bo'lishi", "tekislikda yotishi"],
      steps: ["Perpendikulyarlik belgisi: kesishuvchi ikki to'g'ri chiziqqa perpendikulyar bo'lsa, tekislikka perpendikulyar"]
    };
  };
  G.t49 = function(L) {
    var k = pick([0, 1, 2]);
    if (k === 0) return {
      q: "Fazoda ikki tekislik nechta xil holatda joylashishi mumkin?",
      a: 2,
      hint: "son",
      w: [1, 3, 4, 5],
      steps: ["Parallel yoki to'g'ri chiziq bo'yicha kesishadi \u2014 2 xil holat"]
    };
    if (k === 1) return {
      q: "Parallel tekisliklarning umumiy nuqtalari soni nechta?",
      a: 0,
      hint: "son",
      w: [1, 2, "cheksiz ko'p", 3],
      steps: ["Parallel tekisliklar kesishmaydi \u2192 0"]
    };
    return {
      q: "Uchinchi tekislik ikki parallel tekislikni kessa, kesishma chiziqlari qanday bo'ladi?",
      a: "parallel",
      hint: "nom",
      type: "text",
      w: ["ayqash", "kesishuvchi", "perpendikulyar"],
      steps: ["Teorema: parallel tekisliklarni kesuvchi tekislik ulardan parallel chiziqlar ajratadi"]
    };
  };
  G.t50 = function(L) {
    var k = pick([0, 1, 2, 3]);
    if (k === 0) return {
      q: "Parallel proyeksiyalashda to'g'ri chiziqning proyeksiyasi nima bo'ladi (proyeksiyalash yo'nalishiga parallel bo'lmasa)?",
      a: "to'g'ri chiziq",
      hint: "shakl",
      type: "text",
      w: ["nuqta", "aylana", "kesma", "egri chiziq"],
      steps: ["Parallel proyeksiyalash to'g'ri chiziqni to'g'ri chiziqqa o'tkazadi"]
    };
    if (k === 1) return {
      q: "Parallel proyeksiyalashda parallel kesmalarning nisbati saqlanadimi?",
      a: "ha",
      hint: "ha / yo'q",
      type: "text",
      w: ["yo'q"],
      steps: ["Parallel proyeksiyalash kesmalar nisbatini saqlaydi"]
    };
    if (k === 2) return {
      q: "Parallel proyeksiyalashda burchak kattaligi har doim saqlanadimi?",
      a: "yo'q",
      hint: "ha / yo'q",
      type: "text",
      w: ["ha"],
      steps: ["Burchaklar o'zgarishi mumkin \u2014 faqat parallellik va nisbatlar saqlanadi"]
    };
    return {
      q: "Kub tasvirida ko'rinmas qirralar qanday chiziq bilan ko'rsatiladi?",
      a: "punktir (uzuq) chiziq",
      hint: "chiziq turi",
      type: "text",
      w: ["qalin to'liq chiziq", "qizil chiziq", "ikki qatorli chiziq"],
      steps: ["Chizmada ko'rinmas qirralar punktir chiziq bilan tasvirlanadi"]
    };
  };
  S.registerAll(G, {
    t37: "Tasodifiy hodisalar",
    t38: "Ehtimollikda kombinatorika formulalari",
    t39: "Teng ehtimolli hodisalar",
    t40: "Planimetriyaning mantiqiy tuzilishi",
    t41: "Geometrik masalalar va yechish usullari",
    t42: "Stereometriyaning asosiy tushunchalari",
    t43: "Fazoda to'g'ri chiziqlar va tekisliklar",
    t44: "Fazoviy geometrik shakllar. Ko'pyoqlar",
    t45: "Ko'pyoqlarni tasvirlash va modeli",
    t46: "Fazoda to'g'ri chiziqlarning o'zaro joylashuvi",
    t47: "Ayqash to'g'ri chiziqlar",
    t48: "Fazoda to'g'ri chiziq va tekisliklarning joylashuvi",
    t49: "Fazoda tekisliklarning o'zaro joylashuvi",
    t50: "Fazoda parallel proyeksiyalash"
  });
})();

// ka-savollar-5.js
(function() {
  "use strict";
  var S = window.kaSavol;
  if (!S) return;
  var H = S.H, R2 = H.R, RNZ = H.RNZ, pick = H.pick, shuffle = H.shuffle, gcd2 = H.gcd, fr = H.fr, ms = H.ms, par = H.par, poly = H.poly, nearW = H.nearW;
  function lcm(a, b) {
    return Math.abs(a * b) / gcd2(a, b);
  }
  __name(lcm, "lcm");
  function wT(right, list) {
    return list.filter(function(x) {
      return x !== right;
    });
  }
  __name(wT, "wT");
  var SUP = { "0": "\u2070", "1": "\xB9", "2": "\xB2", "3": "\xB3", "4": "\u2074", "5": "\u2075", "6": "\u2076", "7": "\u2077", "8": "\u2078", "9": "\u2079", "-": "\u207B", "\u2212": "\u207B", "+": "\u207A", "x": "\u02E3", "y": "\u02B8", "n": "\u207F", "(": "\u207D", ")": "\u207E", "=": "\u207C" };
  function sup(n) {
    return String(n).split("").map(function(c) {
      return SUP[c] || c;
    }).join("");
  }
  __name(sup, "sup");
  function sub(n) {
    var SB = { "0": "\u2080", "1": "\u2081", "2": "\u2082", "3": "\u2083", "4": "\u2084", "5": "\u2085", "6": "\u2086", "7": "\u2087", "8": "\u2088", "9": "\u2089" };
    return String(n).split("").map(function(c) {
      return SB[c] || c;
    }).join("");
  }
  __name(sub, "sub");
  function roman(n) {
    var v = [1e3, 900, 500, 400, 100, 90, 50, 40, 10, 9, 5, 4, 1], s = ["M", "CM", "D", "CD", "C", "XC", "L", "XL", "X", "IX", "V", "IV", "I"], r = "";
    for (var i = 0; i < v.length; i++) while (n >= v[i]) {
      r += s[i];
      n -= v[i];
    }
    return r;
  }
  __name(roman, "roman");
  var G = {};
  G.a1 = function(L) {
    var hi = L === 1 ? 50 : L === 2 ? 500 : 1e5;
    var a = R2(2, hi), b = R2(2, hi);
    if (L === 3 && Math.random() < 0.4) {
      var c = R2(2, 999);
      return { q: a + " + " + b + " + " + c + " = ?", a: a + b + c, hint: "son", w: nearW(a + b + c, 5, 12), steps: [a + " + " + b + " = " + (a + b), a + b + " + " + c + " = " + (a + b + c)] };
    }
    return {
      q: a + " + " + b + " = ?",
      a: a + b,
      hint: "son",
      w: nearW(a + b, 5, Math.max(3, Math.round((a + b) / 12))),
      steps: ["Xonalar bo'yicha qo'shamiz", a + " + " + b + " = " + (a + b)]
    };
  };
  G.a2 = function(L) {
    var hi = L === 1 ? 50 : L === 2 ? 500 : 1e5;
    var a = R2(10, hi), b = R2(2, a);
    if (L === 3 && Math.random() < 0.3) {
      var n = R2(2, 99), m = R2(2, 99), res = -n - -m;
      return {
        q: ms(-n) + " \u2212 " + par(-m) + " = ?",
        a: res,
        hint: "son",
        w: nearW(res, 5, 12),
        steps: ["Manfiy sonni ayirish \u2014 qo'shish bilan bir xil: " + ms(-n) + " + " + m, "= " + res]
      };
    }
    return {
      q: a + " \u2212 " + b + " = ?",
      a: a - b,
      hint: "son",
      w: nearW(a - b, 5, Math.max(3, Math.round((a - b) / 12 + 2))),
      steps: ["Xonalar bo'yicha ayiramiz", a + " \u2212 " + b + " = " + (a - b)]
    };
  };
  G.a3 = function(L) {
    var a = L === 1 ? R2(2, 9) : L === 2 ? R2(11, 99) : R2(101, 999);
    var b = L === 1 ? R2(2, 9) : L === 2 ? R2(2, 19) : R2(11, 99);
    return {
      q: a + " \xD7 " + b + " = ?",
      a: a * b,
      hint: "son",
      w: nearW(a * b, 5, Math.max(4, Math.round(a * b / 10))),
      steps: [a + " \xD7 " + b + " = " + a * b]
    };
  };
  G.a4 = function(L) {
    var b = L === 1 ? R2(2, 9) : L === 2 ? R2(2, 12) : R2(11, 40);
    var c = L === 1 ? R2(2, 9) : L === 2 ? R2(5, 40) : R2(10, 99);
    return {
      q: b * c + " : " + b + " = ?",
      a: c,
      hint: "son",
      w: nearW(c, 5, Math.max(3, Math.round(c / 5))),
      steps: [b * c + " : " + b + " = " + c + "  (tekshirish: " + b + "\xB7" + c + " = " + b * c + ")"]
    };
  };
  G.a5 = function(L) {
    var k = pick(L === 1 ? [0] : L === 2 ? [0, 1] : [1, 2, 3]);
    var p = pick(L === 1 ? [10, 20, 25, 50] : [5, 10, 15, 20, 25, 30, 40, 60, 75]);
    var N = pick([20, 40, 60, 80, 100, 120, 200, 240, 300, 400, 500, 800]);
    var v = N * p / 100;
    if (v !== Math.round(v)) {
      N = 100;
      v = p;
    }
    if (k === 0) return {
      q: N + " ning " + p + "% ini toping.",
      a: v,
      hint: "son",
      w: nearW(v, 5, Math.max(3, Math.round(v / 2))),
      steps: [N + " \xB7 " + p + " / 100 = " + v]
    };
    if (k === 1) return {
      q: v + " soni " + N + " ning necha foizini tashkil etadi?",
      a: p,
      hint: "foiz",
      w: nearW(p, 5, 8),
      steps: [v + " / " + N + " \xB7 100% = " + p + "%"]
    };
    if (k === 2) return {
      q: "Narx " + N + " so'm edi, " + p + "% ga oshdi. Yangi narxni toping.",
      a: N + v,
      hint: "so'm",
      w: nearW(N + v, 5, Math.max(5, v)),
      steps: ["Oshish: " + v, N + " + " + v + " = " + (N + v)]
    };
    return {
      q: "Narx " + N + " so'm edi, " + p + "% ga arzonlashdi. Yangi narxni toping.",
      a: N - v,
      hint: "so'm",
      w: nearW(N - v, 5, Math.max(5, v)),
      steps: ["Chegirma: " + v, N + " \u2212 " + v + " = " + (N - v)]
    };
  };
  G.a6 = function(L) {
    var k = pick(L === 1 ? [0] : L === 2 ? [0, 1] : [1, 2, 3]);
    var b = L === 1 ? pick([2, 3, 4, 5, 10]) : pick([2, 3, 4, 5, 6, 7, 10]);
    var n = L === 1 ? R2(2, 3) : L === 2 ? R2(2, 4) : R2(2, b === 2 ? 10 : 5);
    if (k === 0) return {
      q: b + sup(n) + " ni hisoblang.",
      a: Math.pow(b, n),
      hint: "son",
      w: [b * n, Math.pow(b, n - 1), Math.pow(b, n + 1), Math.pow(b, n) + b],
      steps: [b + " ni " + n + " marta ko'paytiramiz = " + Math.pow(b, n)]
    };
    if (k === 1) {
      var m = R2(2, 5), p = R2(2, 5);
      return {
        q: b + sup(m) + " \xB7 " + b + sup(p) + " ni bitta daraja ko'rinishida yozing.",
        a: b + "^" + (m + p),
        hint: "a^n",
        type: "text",
        w: [b + "^" + m * p, b * b + "^" + (m + p), b + "^" + Math.abs(m - p), b + "^" + (m + p + 1)],
        steps: ["a\u1D50\xB7a\u207F = a\u1D50\u207A\u207F = " + b + "^" + (m + p)]
      };
    }
    if (k === 2) {
      var n2 = R2(1, 4);
      return {
        q: b + sup("\u2212" + n2) + " ni kasr ko'rinishida yozing.",
        a: "1/" + Math.pow(b, n2),
        hint: "kasr",
        type: "text",
        w: ["\u22121/" + Math.pow(b, n2), String(-Math.pow(b, n2)), "1/" + b * n2, "1/" + Math.pow(b, n2 + 1)],
        steps: ["a\u207B\u207F = 1/a\u207F = 1/" + Math.pow(b, n2)]
      };
    }
    return { q: b + sup(0) + " ni hisoblang.", a: 1, hint: "son", w: [0, b, -1, 10], steps: ["Noldan farqli sonning nolinchi darajasi 1 ga teng"] };
  };
  G.a7 = function(L) {
    var a = L === 1 ? R2(2, 5) : R2(2, 12), b = L === 1 ? R2(2, 5) : R2(2, 12);
    if (L === 3 && Math.random() < 0.5) {
      var c = a * b;
      return { q: c + " : " + a + " = ? (karra jadvali)", a: b, hint: "son", w: nearW(b, 5, 4), steps: [a + " \xD7 " + b + " = " + c + " \u2192 " + c + " : " + a + " = " + b] };
    }
    return { q: a + " \xD7 " + b + " = ?", a: a * b, hint: "son", w: nearW(a * b, 5, Math.max(a, b) + 3), steps: [a + " \xD7 " + b + " = " + a * b] };
  };
  G.a8 = function(L) {
    var k = pick(L === 1 ? [0, 1, 2] : L === 2 ? [0, 1, 2, 3, 4] : [3, 4, 5, 6]);
    if (k === 0) {
      var n = R2(100, 9999), p = R2(0, 2), XN = ["birlar", "o'nlar", "yuzlar", "minglar"];
      var d = Math.floor(n / Math.pow(10, p)) % 10;
      return {
        q: n + " sonining " + XN[p] + " xonasidagi raqamni toping.",
        a: d,
        hint: "raqam",
        w: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].filter(function(x) {
          return x !== d;
        }).slice(0, 4),
        steps: [n + " \u2192 " + XN[p] + " xonasida " + d]
      };
    }
    if (k === 1) {
      var n2 = R2(-99, 99) || 5;
      return {
        q: "|" + ms(n2) + "| ni hisoblang.",
        a: Math.abs(n2),
        hint: "son",
        w: [n2, -Math.abs(n2), Math.abs(n2) + 1, 0].filter(function(x) {
          return x !== Math.abs(n2);
        }),
        steps: ["Modul \u2014 sonning noldan masofasi: " + Math.abs(n2)]
      };
    }
    if (k === 2) {
      var n3 = R2(1e3, 99999), m = pick([10, 100, 1e3]), nm = { 10: "o'nlar", 100: "yuzlar", 1e3: "minglar" }[m];
      return {
        q: n3 + " sonini " + nm + " xonasigacha yaxlitlang.",
        a: Math.round(n3 / m) * m,
        hint: "son",
        w: [Math.floor(n3 / m) * m, Math.ceil(n3 / m) * m, Math.round(n3 / m) * m + m, Math.round(n3 / m) * m - m, Math.round(n3 / (m * 10)) * m * 10, Math.round(n3 / m) * m + 2 * m].filter(function(x) {
          return x !== Math.round(n3 / m) * m && x > 0;
        }),
        steps: ["Keyingi raqam 5 dan kichik bo'lsa pastga, aks holda yuqoriga", n3 + " \u2248 " + Math.round(n3 / m) * m]
      };
    }
    if (k === 3) {
      var n4 = R2(1, 49);
      return {
        q: "Rim raqamidagi " + roman(n4) + " sonini arab raqamida yozing.",
        a: n4,
        hint: "son",
        w: nearW(n4, 5, 6),
        steps: [roman(n4) + " = " + n4]
      };
    }
    if (k === 4) {
      var n5 = R2(1e3, 99999), s = String(n5).split("").reduce(function(x, y) {
        return x + +y;
      }, 0);
      return {
        q: n5 + " sonining raqamlari yig'indisini toping.",
        a: s,
        hint: "son",
        w: nearW(s, 5, 5),
        steps: [String(n5).split("").join(" + ") + " = " + s]
      };
    }
    if (k === 5) {
      var dg = R2(2, 6), small = Math.random() < 0.5, ans = small ? Math.pow(10, dg - 1) : Math.pow(10, dg) - 1;
      return {
        q: "Eng " + (small ? "kichik" : "katta") + " " + dg + " xonali natural sonni toping.",
        a: ans,
        hint: "son",
        w: [small ? Math.pow(10, dg) - 1 : Math.pow(10, dg - 1), ans + 1, ans - 1, Math.pow(10, dg)].filter(function(x) {
          return x !== ans;
        }),
        steps: [small ? "1 va " + (dg - 1) + " ta nol" : dg + " ta 9 raqami", "Javob: " + ans]
      };
    }
    var a3 = R2(10, 90), b3 = a3 + R2(5, 30);
    return {
      q: a3 + " va " + b3 + " orasida (ular kirmaydi) nechta natural son bor?",
      a: b3 - a3 - 1,
      hint: "son",
      w: nearW(b3 - a3 - 1, 5, 3),
      steps: [b3 + " \u2212 " + a3 + " \u2212 1 = " + (b3 - a3 - 1)]
    };
  };
  G.t51 = function(L) {
    var k = pick(L === 1 ? [0, 1] : L === 2 ? [0, 1, 2, 3] : [2, 3, 4]);
    var a = R2(1, L === 3 ? 9 : 5), b = R2(1, L === 3 ? 9 : 9);
    if (k === 0) return {
      q: "(" + (a === 1 ? "" : a) + "x + " + b + ")\xB2 ni yoyib yozing.",
      a: poly([a * a, 2 * a * b, b * b]),
      hint: "ko'phad",
      type: "text",
      w: [poly([a * a, a * b, b * b]), poly([a * a, 2 * a * b, b]), poly([a, 2 * a * b, b * b]), poly([a * a, -2 * a * b, b * b])],
      steps: ["(p + q)\xB2 = p\xB2 + 2pq + q\xB2", "= " + poly([a * a, 2 * a * b, b * b])]
    };
    if (k === 1) return {
      q: "(" + (a === 1 ? "" : a) + "x \u2212 " + b + ")\xB2 ni yoyib yozing.",
      a: poly([a * a, -2 * a * b, b * b]),
      hint: "ko'phad",
      type: "text",
      w: [poly([a * a, 2 * a * b, b * b]), poly([a * a, -a * b, b * b]), poly([a * a, -2 * a * b, -b * b]), poly([a, -2 * a * b, b * b])],
      steps: ["(p \u2212 q)\xB2 = p\xB2 \u2212 2pq + q\xB2", "= " + poly([a * a, -2 * a * b, b * b])]
    };
    if (k === 2) return {
      q: "(" + (a === 1 ? "" : a) + "x \u2212 " + b + ")(" + (a === 1 ? "" : a) + "x + " + b + ") ni yoyib yozing.",
      a: poly([a * a, 0, -b * b]),
      hint: "ko'phad",
      type: "text",
      w: [poly([a * a, 0, b * b]), poly([a * a, 2 * a * b, -b * b]), poly([a, 0, -b * b]), poly([a * a, -2 * a * b, b * b])],
      steps: ["(p \u2212 q)(p + q) = p\xB2 \u2212 q\xB2", "= " + poly([a * a, 0, -b * b])]
    };
    if (k === 3) {
      var n = R2(11, 29);
      return {
        q: n + "\xB2 ni qisqa ko'paytirish formulasi bilan hisoblang.",
        a: n * n,
        hint: "son",
        w: nearW(n * n, 5, Math.round(n * 1.5)),
        steps: [n + "\xB2 = (" + (n - n % 10) + " + " + n % 10 + ")\xB2 = " + Math.pow(n - n % 10, 2) + " + 2\xB7" + (n - n % 10) + "\xB7" + n % 10 + " + " + Math.pow(n % 10, 2), "= " + n * n]
      };
    }
    var p = R2(2, 15), q = R2(1, p - 1);
    return {
      q: p + "\xB2 \u2212 " + q + "\xB2 ni hisoblang.",
      a: p * p - q * q,
      hint: "son",
      w: nearW(p * p - q * q, 5, Math.max(4, p + q)),
      steps: ["a\xB2 \u2212 b\xB2 = (a \u2212 b)(a + b) = " + (p - q) + "\xB7" + (p + q), "= " + (p * p - q * q)]
    };
  };
  G.t52 = function(L) {
    var k = pick(L === 1 ? [0, 1] : [0, 1, 2]);
    var x1 = RNZ(-8, 8), x2;
    do {
      x2 = RNZ(-8, 8);
    } while (x2 === x1);
    if (k === 0) {
      var b = -(x1 + x2), c = x1 * x2;
      var f = "(x " + (x1 > 0 ? "\u2212 " + x1 : "+ " + -x1) + ")(x " + (x2 > 0 ? "\u2212 " + x2 : "+ " + -x2) + ")";
      return {
        q: poly([1, b, c]) + " ni ko'paytuvchilarga ajratish uchun ildizlari qanday?",
        a: ms(Math.min(x1, x2)) + "; " + ms(Math.max(x1, x2)),
        hint: "x\u2081; x\u2082",
        type: "text",
        w: [ms(-x1) + "; " + ms(-x2), ms(b) + "; " + ms(c), ms(x1) + "; " + ms(x2 + 1), ms(x1 - 1) + "; " + ms(x2)],
        steps: ["Vyet: x\u2081 + x\u2082 = " + ms(-b) + ", x\u2081x\u2082 = " + ms(c), "Ko'paytuvchilar: " + f]
      };
    }
    if (k === 1) {
      var n = R2(2, 9), m = R2(2, 9);
      return {
        q: poly([n * m, n * m * 2, 0]).replace(/x²/, "x\xB2") + " ifodadan umumiy ko'paytuvchini ajratganda qavs tashqarisida nima qoladi?",
        a: n * m + "x",
        hint: "ifoda",
        type: "text",
        w: [String(n * m), n * m * 2 + "x", "x", n * m + "x\xB2"],
        steps: [poly([n * m, n * m * 2, 0]) + " = " + n * m + "x(x + 2)", "Umumiy ko'paytuvchi: " + n * m + "x"]
      };
    }
    var a = R2(2, 9);
    return {
      q: "x\xB2 \u2212 " + a * a + " ni ko'paytuvchilarga ajratganda qanday ko'rinish olinadi?",
      a: "(x \u2212 " + a + ")(x + " + a + ")",
      hint: "ko'paytma",
      type: "text",
      w: ["(x \u2212 " + a + ")\xB2", "(x + " + a + ")\xB2", "(x \u2212 " + a * a + ")(x + 1)", "x(x \u2212 " + a * a + ")"],
      steps: ["a\xB2 \u2212 b\xB2 = (a \u2212 b)(a + b)", "x\xB2 \u2212 " + a * a + " = (x \u2212 " + a + ")(x + " + a + ")"]
    };
  };
  G.t53 = function(L) {
    var k = pick(L === 1 ? [0, 1] : L === 2 ? [0, 1, 2] : [2, 3]);
    var c = R2(1, 12), b = RNZ(-9, 9);
    if (k === 0) return {
      q: "|x| = " + c + " tenglamani yeching.",
      a: ms(-c) + "; " + ms(c),
      hint: "x\u2081; x\u2082",
      type: "text",
      w: [String(c), ms(-c), "0; " + c, ms(-c) + "; " + ms(c + 1)],
      steps: ["|x| = a (a > 0) \u2192 x = \xB1a", "x = " + ms(-c) + " yoki x = " + c]
    };
    if (k === 1) return {
      q: "|x " + (b >= 0 ? "+ " + b : "\u2212 " + -b) + "| = " + c + " tenglamani yeching.",
      a: ms(Math.min(-c - b, c - b)) + "; " + ms(Math.max(-c - b, c - b)),
      hint: "x\u2081; x\u2082",
      type: "text",
      w: [ms(c - b), ms(-c - b), ms(c + b) + "; " + ms(-c + b), ms(-c - b) + "; " + ms(c - b + 1)],
      steps: ["x " + (b >= 0 ? "+ " + b : "\u2212 " + -b) + " = \xB1" + c, "x = " + ms(c - b) + " yoki x = " + ms(-c - b)]
    };
    if (k === 2) return {
      q: "|x| < " + c + " tengsizlikni yeching.",
      a: "(" + ms(-c) + "; " + c + ")",
      hint: "oraliq",
      type: "text",
      w: ["[" + ms(-c) + "; " + c + "]", "(\u2212\u221E; " + ms(-c) + ")\u222A(" + c + "; +\u221E)", "(0; " + c + ")", "(" + ms(-c) + "; 0)"],
      steps: ["|x| < a \u2192 \u2212a < x < a", "Javob: (" + ms(-c) + "; " + c + ")"]
    };
    return {
      q: "|x| > " + c + " tengsizlikni yeching.",
      a: "(\u2212\u221E; " + ms(-c) + ")\u222A(" + c + "; +\u221E)",
      hint: "oraliq",
      type: "text",
      w: ["(" + ms(-c) + "; " + c + ")", "[" + ms(-c) + "; " + c + "]", "(" + c + "; +\u221E)", "(\u2212\u221E; " + ms(-c) + ")"],
      steps: ["|x| > a \u2192 x &lt; \u2212a yoki x &gt; a", "Javob: (\u2212\u221E; " + ms(-c) + ")\u222A(" + c + "; +\u221E)"]
    };
  };
  G.t54 = function(L) {
    var a1 = RNZ(-12, 15), d = RNZ(-7, 8), n = R2(5, L === 3 ? 40 : 15);
    var k = pick(L === 1 ? [0, 1] : L === 2 ? [0, 1, 2] : [2, 3, 4]);
    if (k === 0) {
      var an = a1 + (n - 1) * d;
      return {
        q: "a\u2081 = " + ms(a1) + ", d = " + ms(d) + ". a" + n + " ni toping.",
        a: an,
        hint: "son",
        w: nearW(an, 5, Math.abs(d) + 4),
        steps: ["a\u2099 = a\u2081 + (n \u2212 1)d = " + ms(a1) + " + " + (n - 1) + "\xB7" + par(d), "= " + an]
      };
    }
    if (k === 1) {
      var sn = n * (2 * a1 + (n - 1) * d) / 2;
      return {
        q: "a\u2081 = " + ms(a1) + ", d = " + ms(d) + ". S" + n + " ni toping.",
        a: sn,
        hint: "son",
        w: nearW(sn, 5, Math.max(6, Math.abs(sn) / 4)),
        steps: ["S\u2099 = n(2a\u2081 + (n\u22121)d)/2", "= " + sn]
      };
    }
    if (k === 2) {
      var i1 = R2(2, 8), i2 = i1 + R2(2, 9), v1 = a1 + (i1 - 1) * d, v2 = a1 + (i2 - 1) * d;
      return {
        q: "a" + i1 + " = " + ms(v1) + ", a" + i2 + " = " + ms(v2) + ". d ni toping.",
        a: d,
        hint: "son",
        w: nearW(d, 5, 4),
        steps: ["d = (a" + i2 + " \u2212 a" + i1 + ")/(" + i2 + " \u2212 " + i1 + ") = " + (v2 - v1) + "/" + (i2 - i1), "= " + d]
      };
    }
    if (k === 3) {
      var an2 = a1 + (n - 1) * d, sn2 = n * (a1 + an2) / 2;
      return {
        q: "a\u2081 = " + ms(a1) + ", a" + n + " = " + ms(an2) + ". S" + n + " ni toping.",
        a: sn2,
        hint: "son",
        w: nearW(sn2, 5, Math.max(6, Math.abs(sn2) / 4)),
        steps: ["S\u2099 = n(a\u2081 + a\u2099)/2 = " + n + "(" + ms(a1) + " + " + ms(an2) + ")/2", "= " + sn2]
      };
    }
    var i = R2(2, 15), prev = a1 + (i - 2) * d, next = a1 + i * d;
    return {
      q: "Arifmetik progressiyada a" + (i - 1) + " = " + ms(prev) + ", a" + (i + 1) + " = " + ms(next) + ". a" + i + " ni toping.",
      a: (prev + next) / 2,
      hint: "son",
      w: nearW((prev + next) / 2, 5, 5),
      steps: ["a\u2099 = (a\u2099\u208B\u2081 + a\u2099\u208A\u2081)/2", "= (" + ms(prev) + " + " + ms(next) + ")/2 = " + (prev + next) / 2]
    };
  };
  G.t55 = function(L) {
    var b1 = pick([1, 2, 3, -2, 5, -1, 4]), q = pick([2, 3, -2, -3]), n = R2(4, L === 3 ? 9 : 6);
    var k = pick(L === 1 ? [0, 1] : L === 2 ? [0, 1, 2] : [2, 3, 4]);
    if (k === 0) {
      var bn = b1 * Math.pow(q, n - 1);
      return {
        q: "b\u2081 = " + ms(b1) + ", q = " + ms(q) + ". b" + n + " ni toping.",
        a: bn,
        hint: "son",
        w: nearW(bn, 5, Math.max(4, Math.abs(bn) / 2)),
        steps: ["b\u2099 = b\u2081q\u207F\u207B\xB9 = " + ms(b1) + "\xB7" + par(q) + sup(n - 1), "= " + bn]
      };
    }
    if (k === 1) {
      var sn = b1 * (Math.pow(q, n) - 1) / (q - 1);
      return {
        q: "b\u2081 = " + ms(b1) + ", q = " + ms(q) + ". S" + n + " ni toping.",
        a: sn,
        hint: "son",
        w: nearW(sn, 5, Math.max(5, Math.abs(sn) / 3)),
        steps: ["S\u2099 = b\u2081(q\u207F \u2212 1)/(q \u2212 1)", "= " + sn]
      };
    }
    if (k === 2) {
      var i = R2(2, 7), v1 = b1 * Math.pow(q, i - 1), v2 = b1 * Math.pow(q, i);
      return {
        q: "b" + i + " = " + ms(v1) + ", b" + (i + 1) + " = " + ms(v2) + ". q ni toping.",
        a: q,
        hint: "son",
        w: nearW(q, 5, 3),
        steps: ["q = b" + (i + 1) + " / b" + i + " = " + ms(v2) + " : " + ms(v1), "= " + ms(q)]
      };
    }
    if (k === 3) {
      var den = pick([2, 3, 4, 5, 10]), b0 = (den - 1) * R2(1, 8), inf = b0 * den / (den - 1);
      return {
        q: "Cheksiz kamayuvchi progressiyada b\u2081 = " + b0 + ", q = 1/" + den + ". Yig'indisini toping.",
        a: inf,
        hint: "son",
        w: nearW(inf, 5, Math.max(3, Math.round(inf / 3))).concat([b0 * 2]).filter(function(v) {
          return v > 0 && v !== inf;
        }),
        steps: ["S = b\u2081/(1 \u2212 q) = " + b0 + "/(1 \u2212 1/" + den + ")", "= " + b0 + " : " + (den - 1) + "/" + den + " = " + b0 + "\xB7" + den + "/" + (den - 1), "= " + inf]
      };
    }
    var m = R2(1, 6), g1 = Math.pow(2, m), g3 = Math.pow(2, m + 2);
    return {
      q: "Geometrik progressiyada b\u2081 = " + g1 + ", b\u2083 = " + g3 + " (q > 0). b\u2082 ni toping.",
      a: Math.pow(2, m + 1),
      hint: "son",
      w: nearW(Math.pow(2, m + 1), 5, Math.max(3, Math.pow(2, m))),
      steps: ["b\u2082\xB2 = b\u2081\xB7b\u2083 = " + g1 * g3, "b\u2082 = \u221A" + g1 * g3 + " = " + Math.pow(2, m + 1)]
    };
  };
  G.t56 = function(L) {
    var k = pick(L === 1 ? [0, 1] : L === 2 ? [0, 1, 2] : [2, 3]);
    if (k === 0) {
      var a = R2(2, 12), b = R2(2, 12), c = R2(2, 12), x = b * c / a;
      if (x !== Math.round(x)) {
        a = 2;
        b = 6;
        c = 10;
        x = 30;
      }
      return {
        q: a + " : " + b + " = " + c + " : x proporsiyadan x ni toping.",
        a: x,
        hint: "son",
        w: nearW(x, 5, Math.max(3, Math.round(x / 3))),
        steps: ["a\xB7x = b\xB7c \u2192 x = " + b + "\xB7" + c + "/" + a, "= " + x]
      };
    }
    if (k === 1) {
      var tot = pick([60, 90, 120, 150, 180, 240]), r1 = R2(1, 5), r2 = R2(1, 5);
      var part = tot * r1 / (r1 + r2);
      if (part !== Math.round(part)) {
        tot = 120;
        r1 = 1;
        r2 = 2;
        part = 40;
      }
      return {
        q: tot + " soni " + r1 + " : " + r2 + " nisbatda bo'lindi. Birinchi qismni toping.",
        a: part,
        hint: "son",
        w: nearW(part, 5, Math.max(4, Math.round(part / 3))),
        steps: ["Jami ulush: " + (r1 + r2), tot + " : " + (r1 + r2) + " \xB7 " + r1 + " = " + part]
      };
    }
    if (k === 2) {
      var N = pick([200, 400, 500, 800, 1e3]), p = pick([5, 10, 15, 20, 25]);
      return {
        q: N + " so'm tovar " + p + "% chegirma bilan sotildi. Yangi narxni toping.",
        a: N - N * p / 100,
        hint: "so'm",
        w: nearW(N - N * p / 100, 5, Math.max(10, N * p / 100)),
        steps: ["Chegirma: " + N * p / 100, "Yangi narx: " + (N - N * p / 100)]
      };
    }
    var old = pick([200, 400, 500, 800]), pp = pick([10, 20, 25, 50]);
    var nw = old * (100 + pp) / 100;
    return {
      q: "Narx " + old + " dan " + nw + " ga oshdi. Necha foizga oshgan?",
      a: pp,
      hint: "foiz",
      w: nearW(pp, 5, 12),
      steps: ["Oshish: " + (nw - old), nw - old + "/" + old + "\xB7100% = " + pp + "%"]
    };
  };
  G.t57 = function(L) {
    var k = pick(L === 1 ? [0] : L === 2 ? [0, 1] : [1, 2, 3]);
    if (k === 0) {
      var xs = Array.from({ length: R2(3, 6) }, function() {
        return R2(1, 40);
      });
      var s = xs.reduce(function(a2, b2) {
        return a2 + b2;
      }, 0);
      while (s % xs.length !== 0) {
        xs[0]++;
        s++;
      }
      return {
        q: xs.join("; ") + " sonlarining arifmetik o'rtasini toping.",
        a: s / xs.length,
        hint: "son",
        w: nearW(s / xs.length, 5, 6),
        steps: ["Yig'indi: " + s, s + " : " + xs.length + " = " + s / xs.length]
      };
    }
    if (k === 1) {
      var g2 = pick([2, 3, 4, 5, 6, 8, 10, 12]), m = pick([2, 3, 4]);
      var a = g2 / m > 0 ? g2 * m : g2, b = g2 / m;
      a = g2 * m;
      b = Math.round(g2 / m) === g2 / m ? g2 / m : g2;
      var gm = Math.sqrt(a * b);
      if (gm !== Math.round(gm)) {
        a = 4;
        b = 9;
        gm = 6;
      }
      return {
        q: a + " va " + b + " sonlarining geometrik o'rtasini toping.",
        a: gm,
        hint: "son",
        w: nearW(gm, 5, 4).concat([(a + b) / 2]).filter(function(x) {
          return x !== gm && x > 0;
        }),
        steps: ["\u221A(a\xB7b) = \u221A" + a * b, "= " + gm]
      };
    }
    if (k === 2) {
      var hp = pick([[3, 6], [2, 6], [4, 12], [6, 12], [10, 15], [12, 24], [6, 3], [15, 10], [5, 20], [12, 4]]), p = hp[0], q = hp[1];
      var hm2 = 2 * p * q / (p + q);
      return {
        q: p + " va " + q + " sonlarining garmonik o'rtasini toping.",
        a: hm2,
        hint: "son",
        w: nearW(hm2, 5, 3).concat([(p + q) / 2]).filter(function(x) {
          return x !== hm2 && x > 0;
        }),
        steps: ["2ab/(a+b) = 2\xB7" + p + "\xB7" + q + "/(" + p + " + " + q + ")", "= " + hm2]
      };
    }
    return {
      q: "Ikki musbat son uchun arifmetik, geometrik va garmonik o'rtalar qanday tartibda joylashadi?",
      a: "garmonik \u2264 geometrik \u2264 arifmetik",
      hint: "tartib",
      type: "text",
      w: ["arifmetik \u2264 geometrik \u2264 garmonik", "geometrik \u2264 garmonik \u2264 arifmetik", "hammasi teng"],
      steps: ["Klassik tengsizlik: H \u2264 G \u2264 A (tenglik faqat sonlar teng bo'lganda)"]
    };
  };
  G.t58 = function(L) {
    var a = RNZ(-6, 6), b = RNZ(-6, 6), c = RNZ(-6, 6), d = RNZ(-6, 6);
    var det = a * d - b * c;
    var k = pick(L === 1 ? [0] : L === 2 ? [0, 1] : [1, 2]);
    if (k === 0) return {
      q: "Determinantni hisoblang: | " + ms(a) + " " + ms(b) + " ; " + ms(c) + " " + ms(d) + " |",
      a: det,
      hint: "son",
      w: nearW(det, 5, Math.max(4, Math.abs(det) / 2)).concat([a * d + b * c]),
      steps: ["\u0394 = ad \u2212 bc = " + ms(a) + "\xB7" + ms(d) + " \u2212 " + ms(b) + "\xB7" + ms(c), "= " + det]
    };
    if (k === 1) {
      var gd = 0;
      while ((det === 0 || d === 0 || b === 0) && gd++ < 50) {
        a = RNZ(-6, 6);
        b = RNZ(-6, 6);
        c = RNZ(-6, 6);
        d = RNZ(-6, 6);
        det = a * d - b * c;
      }
      var x = RNZ(-5, 5), y = RNZ(-5, 5), e = a * x + b * y, f = c * x + d * y;
      return {
        q: "Kramer usuli bilan yeching: " + ms(a) + "x + " + ms(b) + "y = " + ms(e) + " ; " + ms(c) + "x + " + ms(d) + "y = " + ms(f) + ". x ni toping.",
        a: x,
        hint: "son",
        w: nearW(x, 5, 4).concat([y]).filter(function(v) {
          return v !== x;
        }),
        steps: ["\u0394 = " + det, "\u0394x = " + ms(e) + "\xB7" + ms(d) + " \u2212 " + ms(b) + "\xB7" + ms(f) + " = " + (e * d - b * f), "x = \u0394x/\u0394 = " + x]
      };
    }
    return {
      q: "Chiziqli sistemada \u0394 = 0 va \u0394x \u2260 0 bo'lsa, sistema qanday bo'ladi?",
      a: "yechimga ega emas",
      hint: "xulosa",
      type: "text",
      w: ["yagona yechimga ega", "cheksiz ko'p yechimga ega", "x = 0 yechimga ega"],
      steps: ["\u0394 = 0, \u0394x \u2260 0 \u2192 birgalikda emas (yechimi yo'q)"]
    };
  };
  G.t59 = function(L) {
    var k = pick(L === 1 ? [0, 1] : L === 2 ? [0, 1, 2] : [2, 3, 4]);
    var a = RNZ(-5, 5), b = RNZ(-9, 9), x0 = RNZ(-4, 4);
    if (k === 0) return {
      q: "lim(x\u2192" + ms(x0) + ") (" + poly([a, b]) + ") ni hisoblang.",
      a: a * x0 + b,
      hint: "son",
      w: nearW(a * x0 + b, 5, 5),
      steps: ["Ko'phad uzluksiz \u2192 x\u2080 ni o'rniga qo'yamiz", "= " + ms(a) + "\xB7" + par(x0) + " + " + ms(b) + " = " + (a * x0 + b)]
    };
    if (k === 1) {
      var c = R2(2, 9);
      return {
        q: "lim(x\u2192\u221E) " + c + "/x ni hisoblang.",
        a: 0,
        hint: "son",
        w: [c, 1, "\u221E", -c],
        steps: ["x cheksiz oshganda " + c + "/x nolga intiladi", "Javob: 0"]
      };
    }
    if (k === 2) {
      var m = R2(2, 9), n = R2(2, 9);
      return {
        q: "lim(x\u2192\u221E) (" + m + "x + 1)/(" + n + "x + 3) ni hisoblang.",
        a: fr(m, n),
        hint: "kasr",
        type: "text",
        w: [fr(n, m), "0", "1", "\u221E"],
        steps: ["Surat va maxrajni x ga bo'lamiz", "= " + m + "/" + n + " = " + fr(m, n)]
      };
    }
    if (k === 3) {
      var r = RNZ(-6, 6);
      return {
        q: "lim(x\u2192" + ms(r) + ") (x\xB2 \u2212 " + r * r + ")/(x " + (r > 0 ? "\u2212 " + r : "+ " + -r) + ") ni hisoblang.",
        a: 2 * r,
        hint: "son",
        w: nearW(2 * r, 5, 4).concat([0]),
        steps: ["(x\xB2 \u2212 " + r * r + ")/(x \u2212 " + ms(r) + ") = x + " + ms(r), "x \u2192 " + ms(r) + " \u2192 " + ms(r) + " + " + ms(r) + " = " + 2 * r]
      };
    }
    return {
      q: "lim(x\u21920) (sin x)/x ni hisoblang.",
      a: 1,
      hint: "son",
      w: [0, "\u221E", -1, 2],
      steps: ["Asosiy trigonometrik limit: lim(x\u21920) sin x / x = 1"]
    };
  };
  G.t60 = function(L) {
    var k = pick(L === 1 ? [0, 1, 2] : L === 2 ? [0, 1, 2, 3] : [3, 4, 5]);
    var n = R2(2, L === 3 ? 8 : 5), c = R2(2, 9);
    if (k === 0) return {
      q: "y = x" + sup(n) + " funksiyaning hosilasini toping.",
      a: n === 2 ? "2x" : n + "x" + sup(n - 1),
      hint: "ifoda",
      type: "text",
      w: [n + 1 + "x" + sup(n), n + "x" + sup(n), "x" + sup(n - 1), n - 1 + "x" + sup(n - 1)],
      steps: ["(x\u207F)' = n\xB7x\u207F\u207B\xB9", "= " + n + "x" + sup(n - 1)]
    };
    if (k === 1) return {
      q: "y = " + c + "x funksiyaning hosilasini toping.",
      a: c,
      hint: "son",
      w: nearW(c, 5, 3).concat([0, 1]).filter(function(x) {
        return x !== c;
      }),
      steps: ["(kx)' = k", "= " + c]
    };
    if (k === 2) return {
      q: "y = " + c + " (o'zgarmas) funksiyaning hosilasini toping.",
      a: 0,
      hint: "son",
      w: [c, 1, -c, 2],
      steps: ["O'zgarmasning hosilasi nolga teng"]
    };
    if (k === 3) {
      var a = R2(2, 7), b = R2(2, 9);
      return {
        q: "y = " + a + "x\xB2 + " + b + "x funksiyaning hosilasini toping.",
        a: 2 * a + "x + " + b,
        hint: "ifoda",
        type: "text",
        w: [a + "x + " + b, 2 * a + "x", 2 * a + "x + " + (b + 1), a + "x\xB2 + " + b],
        steps: ["(ax\xB2)' = 2ax, (bx)' = b", "y' = " + 2 * a + "x + " + b]
      };
    }
    if (k === 4) {
      var a2 = R2(1, 6), b2 = R2(1, 9), x0 = R2(1, 5);
      var dv = 2 * a2 * x0 + b2;
      return {
        q: "y = " + a2 + "x\xB2 + " + b2 + "x bo'lsa, y'(" + x0 + ") ni toping.",
        a: dv,
        hint: "son",
        w: nearW(dv, 5, 5),
        steps: ["y' = " + 2 * a2 + "x + " + b2, "y'(" + x0 + ") = " + 2 * a2 + "\xB7" + x0 + " + " + b2 + " = " + dv]
      };
    }
    var fn = pick([["sin x", "cos x"], ["cos x", "\u2212sin x"], ["e\u02E3", "e\u02E3"], ["ln x", "1/x"]]);
    return {
      q: "y = " + fn[0] + " funksiyaning hosilasini toping.",
      a: fn[1],
      hint: "ifoda",
      type: "text",
      w: wT(fn[1], ["cos x", "\u2212sin x", "sin x", "e\u02E3", "1/x"]).slice(0, 4),
      steps: ["Jadval: (" + fn[0] + ")' = " + fn[1]]
    };
  };
  G.t61 = function(L) {
    var k = pick(L === 1 ? [0, 1, 2] : L === 2 ? [0, 1, 2, 3] : [3, 4, 5]);
    if (k === 0) {
      var g2 = pick([2, 3, 4, 5, 6, 7, 8, 9, 12]), a = g2 * R2(2, 8), b = g2 * R2(2, 9);
      while (gcd2(a / g2, b / g2) !== 1 || a === b) {
        a = g2 * R2(2, 8);
        b = g2 * R2(2, 9);
      }
      return {
        q: "EKUB(" + a + "; " + b + ") ni toping.",
        a: g2,
        hint: "son",
        w: nearW(g2, 5, 4).concat([a, b, lcm(a, b)]).filter(function(x) {
          return x !== g2;
        }).slice(0, 4),
        steps: [a + " = " + g2 + "\xB7" + a / g2 + ", " + b + " = " + g2 + "\xB7" + b / g2, "Umumiy eng katta bo'luvchi: " + g2]
      };
    }
    if (k === 1) {
      var a2 = R2(2, 15), b2 = R2(2, 15);
      if (a2 === b2) b2++;
      return {
        q: "EKUK(" + a2 + "; " + b2 + ") ni toping.",
        a: lcm(a2, b2),
        hint: "son",
        w: [a2 * b2, gcd2(a2, b2), lcm(a2, b2) * 2, Math.max(a2, b2)].filter(function(x) {
          return x !== lcm(a2, b2);
        }),
        steps: ["EKUK = a\xB7b/EKUB = " + a2 + "\xB7" + b2 + "/" + gcd2(a2, b2), "= " + lcm(a2, b2)]
      };
    }
    if (k === 2) {
      var d = pick([2, 3, 5, 9, 10]), n = R2(100, 9999);
      var ok = n % d === 0;
      return {
        q: n + " soni " + d + " ga bo'linadimi?",
        a: ok ? "ha" : "yo'q",
        hint: "ha / yo'q",
        type: "text",
        w: [ok ? "yo'q" : "ha"],
        steps: [
          d === 2 ? "Oxirgi raqam juftmi?" : d === 5 ? "Oxirgi raqam 0 yoki 5 mi?" : d === 10 ? "Oxirgi raqam 0 mi?" : "Raqamlari yig'indisi " + d + " ga bo'linadimi?",
          n + " : " + d + " \u2192 " + (ok ? "bo'linadi" : "bo'linmaydi (qoldiq " + n % d + ")")
        ]
      };
    }
    if (k === 3) {
      var n2 = R2(10, 300), d2 = pick([3, 7, 11, 13]);
      return {
        q: n2 + " ni " + d2 + " ga bo'lganda qoldiqni toping.",
        a: n2 % d2,
        hint: "son",
        w: [0, 1, 2, 3, 4, 5, 6].filter(function(x) {
          return x !== n2 % d2;
        }).slice(0, 4),
        steps: [n2 + " = " + d2 + "\xB7" + Math.floor(n2 / d2) + " + " + n2 % d2, "Qoldiq: " + n2 % d2]
      };
    }
    if (k === 4) {
      var p = pick([12, 18, 20, 24, 28, 30, 36, 40, 45, 48, 50, 60, 72]);
      var ds = [];
      for (var i = 1; i <= p; i++) if (p % i === 0) ds.push(i);
      return {
        q: p + " sonining nechta natural bo'luvchisi bor?",
        a: ds.length,
        hint: "son",
        w: nearW(ds.length, 5, 3).filter(function(x) {
          return x > 0;
        }),
        steps: ["Bo'luvchilar: " + ds.join(", "), "Soni: " + ds.length]
      };
    }
    var n3 = pick([12, 18, 20, 24, 36, 40, 45, 48, 50, 60, 72, 84, 90, 100]);
    var fs = [], t = n3;
    for (var j = 2; j * j <= t; j++) while (t % j === 0) {
      fs.push(j);
      t /= j;
    }
    if (t > 1) fs.push(t);
    return {
      q: n3 + " ni tub ko'paytuvchilarga ajratganda nechta ko'paytuvchi bo'ladi (takrorlar bilan)?",
      a: fs.length,
      hint: "son",
      w: nearW(fs.length, 5, 2).filter(function(x) {
        return x > 0;
      }),
      steps: [n3 + " = " + fs.join("\xB7"), "Soni: " + fs.length]
    };
  };
  G.t62 = function(L) {
    var k = pick(L === 1 ? [0, 1] : L === 2 ? [0, 1, 2] : [2, 3, 4]);
    if (k === 0) {
      var n = pick([4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144, 169, 196, 225, 256, 289, 324, 400]);
      return {
        q: "\u221A" + n + " ni hisoblang.",
        a: Math.sqrt(n),
        hint: "son",
        w: nearW(Math.sqrt(n), 5, 4),
        steps: [Math.sqrt(n) + "\xB2 = " + n + " \u2192 \u221A" + n + " = " + Math.sqrt(n)]
      };
    }
    if (k === 1) {
      var m = pick([8, 12, 18, 20, 27, 32, 45, 50, 72, 75, 98, 128]);
      var out = 1, inn = m;
      for (var i = 2; i * i <= inn; i++) while (inn % (i * i) === 0) {
        out *= i;
        inn /= i * i;
      }
      return {
        q: "\u221A" + m + " ni soddalashtiring.",
        a: out + "\u221A" + inn,
        hint: "k\u221Am",
        type: "text",
        w: [out * out + "\u221A" + inn, out + 1 + "\u221A" + inn, out + "\u221A" + (inn + 1), String(out * inn), inn + "\u221A" + out],
        steps: ["\u221A" + m + " = \u221A(" + out * out + "\xB7" + inn + ") = " + out + "\u221A" + inn]
      };
    }
    if (k === 2) {
      var b = pick([4, 8, 9, 16, 27, 25, 32, 64, 81, 125]);
      var tbl = { 4: ["1/2", 2], 9: ["1/2", 3], 16: ["1/2", 4], 25: ["1/2", 5], 81: ["1/2", 9], 8: ["1/3", 2], 27: ["1/3", 3], 64: ["1/3", 4], 125: ["1/3", 5], 32: ["1/5", 2] };
      var e = tbl[b];
      return {
        q: b + sup("") + "^(" + e[0] + ") ni hisoblang.",
        a: e[1],
        hint: "son",
        w: nearW(e[1], 5, 3).concat([b / 2]).filter(function(x) {
          return x !== e[1];
        }),
        steps: ["a^(1/n) = \u207F\u221Aa", "= " + e[1]]
      };
    }
    if (k === 3) {
      var p = R2(2, 8), q = R2(2, 8);
      return {
        q: "\u221A" + p * p + " \xB7 \u221A" + q * q + " ni hisoblang.",
        a: p * q,
        hint: "son",
        w: nearW(p * q, 5, Math.max(4, p + q)),
        steps: ["= " + p + "\xB7" + q + " = " + p * q]
      };
    }
    var r = R2(2, 9), s = R2(2, 6);
    return {
      q: "(" + s + "\u221A" + r + ")\xB2 ni hisoblang.",
      a: s * s * r,
      hint: "son",
      w: nearW(s * s * r, 5, Math.max(4, s * r)),
      steps: ["(k\u221Am)\xB2 = k\xB2m = " + s * s + "\xB7" + r + " = " + s * s * r]
    };
  };
  G.t63 = function(L) {
    var x1 = RNZ(-9, 9), x2;
    do {
      x2 = RNZ(-9, 9);
    } while (x2 === x1);
    var b = -(x1 + x2), c = x1 * x2;
    var k = pick(L === 1 ? [0, 1] : L === 2 ? [0, 1, 2] : [2, 3, 4]);
    if (k === 0) return {
      q: poly([1, b, c]) + " = 0 tenglamada ildizlar yig'indisini toping.",
      a: x1 + x2,
      hint: "son",
      w: nearW(x1 + x2, 5, 4).concat([c, -c]).filter(function(v) {
        return v !== x1 + x2;
      }),
      steps: ["x\u2081 + x\u2082 = \u2212b = " + ms(-b), "= " + (x1 + x2)]
    };
    if (k === 1) return {
      q: poly([1, b, c]) + " = 0 tenglamada ildizlar ko'paytmasini toping.",
      a: c,
      hint: "son",
      w: nearW(c, 5, 5).concat([x1 + x2]).filter(function(v) {
        return v !== c;
      }),
      steps: ["x\u2081\xB7x\u2082 = c = " + ms(c)]
    };
    if (k === 2) {
      var srt = [x1, x2].sort(function(a, b2) {
        return a - b2;
      });
      return {
        q: poly([1, b, c]) + " = 0 tenglamani Vyet teoremasi yordamida yeching.",
        a: ms(srt[0]) + "; " + ms(srt[1]),
        hint: "x\u2081; x\u2082",
        type: "text",
        w: [ms(-srt[0]) + "; " + ms(-srt[1]), ms(b) + "; " + ms(c), ms(srt[0]) + "; " + ms(srt[1] + 1), ms(srt[0] - 1) + "; " + ms(srt[1])],
        steps: ["Yig'indi " + ms(-b) + ", ko'paytma " + ms(c), "x\u2081 = " + ms(srt[0]) + ", x\u2082 = " + ms(srt[1])]
      };
    }
    if (k === 3) return {
      q: "Ildizlari yig'indisi " + (x1 + x2) + " va ko'paytmasi " + c + " bo'lgan kvadrat tenglamani tuzing.",
      a: poly([1, b, c]) + " = 0",
      hint: "tenglama",
      type: "text",
      w: [poly([1, -b, c]) + " = 0", poly([1, b, -c]) + " = 0", poly([1, -b, -c]) + " = 0", poly([1, x1, x2]) + " = 0"],
      steps: ["x\xB2 \u2212 (x\u2081+x\u2082)x + x\u2081x\u2082 = 0", "x\xB2 \u2212 " + ms(x1 + x2) + "x + " + ms(c) + " = 0 \u2192 " + poly([1, b, c]) + " = 0"]
    };
    return {
      q: poly([1, b, c]) + " = 0 tenglamada 1/x\u2081 + 1/x\u2082 ni toping.",
      a: fr(x1 + x2, c),
      hint: "kasr",
      type: "text",
      w: (x1 + x2 !== 0 ? [fr(c, x1 + x2)] : ["1", "\u22121"]).concat([fr(-(x1 + x2), c), String(x1 + x2), String(c), fr(x1 + x2 + 1, c)]),
      steps: ["1/x\u2081 + 1/x\u2082 = (x\u2081 + x\u2082)/(x\u2081x\u2082)", "= " + (x1 + x2) + "/" + c + " = " + fr(x1 + x2, c)]
    };
  };
  G.t64 = function(L) {
    var k = pick(L === 1 ? [0] : L === 2 ? [0, 1] : [1, 2]);
    var c = R2(2, L === 3 ? 10 : 7), p = RNZ(-9, 9);
    if (k === 0) {
      var x = c * c - p;
      return {
        q: "\u221A(x " + (p >= 0 ? "+ " + p : "\u2212 " + -p) + ") = " + c + " tenglamani yeching.",
        a: x,
        hint: "son",
        w: nearW(x, 5, 6),
        steps: ["Kvadratga ko'taramiz: x " + (p >= 0 ? "+ " + p : "\u2212 " + -p) + " = " + c * c, "x = " + x]
      };
    }
    if (k === 1) {
      var a = pick([2, 3, 4]), b = RNZ(-8, 8), x2 = (c * c - b) / a;
      if (x2 !== Math.round(x2)) {
        b = c * c - a * R2(1, 8);
        x2 = (c * c - b) / a;
      }
      return {
        q: "\u221A(" + poly([a, b]) + ") = " + c + " tenglamani yeching.",
        a: x2,
        hint: "son",
        w: nearW(x2, 5, 5),
        steps: [poly([a, b]) + " = " + c * c, a + "x = " + (c * c - b), "x = " + x2]
      };
    }
    var r = R2(2, 6), s = R2(1, 9), xv = r * r + s;
    return {
      q: "\u221A(x \u2212 " + s + ") = " + r + " tenglamaning ildizini toping va ODZ ni tekshiring.",
      a: xv,
      hint: "son",
      w: nearW(xv, 5, 6),
      steps: ["ODZ: x \u2265 " + s, "x \u2212 " + s + " = " + r * r + " \u2192 x = " + xv, xv + " \u2265 " + s + " \u2192 ildiz to'g'ri"]
    };
  };
  G.t65 = function(L) {
    var k = pick(L === 1 ? [0, 1] : L === 2 ? [0, 1, 2] : [2, 3, 4]);
    var p = R2(1, 12);
    if (k === 0) return {
      q: "y = 1/(x \u2212 " + p + ") funksiyaning aniqlanish sohasini toping.",
      a: "x \u2260 " + p,
      hint: "shart",
      type: "text",
      w: ["x \u2260 " + -p, "x > " + p, "x \u2265 " + p, "x \u2260 0"],
      steps: ["Maxraj \u2260 0 \u2192 x \u2212 " + p + " \u2260 0", "x \u2260 " + p]
    };
    if (k === 1) return {
      q: "y = \u221A(x \u2212 " + p + ") funksiyaning aniqlanish sohasini toping.",
      a: "[" + p + "; +\u221E)",
      hint: "oraliq",
      type: "text",
      w: ["(" + p + "; +\u221E)", "(\u2212\u221E; " + p + "]", "[" + -p + "; +\u221E)", "(\u2212\u221E; +\u221E)"],
      steps: ["x \u2212 " + p + " \u2265 0", "x \u2265 " + p]
    };
    if (k === 2) return {
      q: "y = \u221A(" + p + " \u2212 x) funksiyaning aniqlanish sohasini toping.",
      a: "(\u2212\u221E; " + p + "]",
      hint: "oraliq",
      type: "text",
      w: ["[" + p + "; +\u221E)", "(\u2212\u221E; " + p + ")", "(\u2212\u221E; " + -p + "]", "(" + p + "; +\u221E)"],
      steps: [p + " \u2212 x \u2265 0", "x \u2264 " + p]
    };
    if (k === 3) return {
      q: "y = log\u2082(x \u2212 " + p + ") funksiyaning aniqlanish sohasini toping.",
      a: "(" + p + "; +\u221E)",
      hint: "oraliq",
      type: "text",
      w: ["[" + p + "; +\u221E)", "(\u2212\u221E; " + p + ")", "(0; +\u221E)", "(" + -p + "; +\u221E)"],
      steps: ["Logarifm ostidagi ifoda > 0", "x \u2212 " + p + " > 0 \u2192 x > " + p]
    };
    return {
      q: "y = 1/\u221A(x \u2212 " + p + ") funksiyaning aniqlanish sohasini toping.",
      a: "(" + p + "; +\u221E)",
      hint: "oraliq",
      type: "text",
      w: ["[" + p + "; +\u221E)", "(\u2212\u221E; " + p + "]", "(0; +\u221E)", "x \u2260 " + p],
      steps: ["Ildiz ostida > 0 (maxrajda ham turgani uchun nolga teng bo'lmaydi)", "x > " + p]
    };
  };
  G.t66 = function(L) {
    var a = pick([1, 1, 2]), b = RNZ(-6, 6), c = RNZ(-9, 9), d = RNZ(-9, 9);
    var r = RNZ(-4, 4);
    var val = a * r * r * r + b * r * r + c * r + d;
    var k = pick(L === 1 ? [0] : L === 2 ? [0, 1] : [1, 2]);
    if (k === 0) return {
      q: "P(x) = " + poly([a, b, c, d]) + " ko'phadni (x " + (r > 0 ? "\u2212 " + r : "+ " + -r) + ") ga bo'lgandagi qoldiqni toping.",
      a: val,
      hint: "son",
      w: nearW(val, 5, Math.max(5, Math.abs(val) / 2)),
      steps: ["Bezu teoremasi: qoldiq = P(" + ms(r) + ")", "P(" + ms(r) + ") = " + val]
    };
    if (k === 1) {
      var yes = Math.random() < 0.5, d2 = d - val + (yes ? 0 : RNZ(-5, 5));
      var rem = val + (d2 - d);
      return {
        q: "P(x) = " + poly([a, b, c, d2]) + " ko'phad (x " + (r > 0 ? "\u2212 " + r : "+ " + -r) + ") ga qoldiqsiz bo'linadimi?",
        a: yes ? "ha" : "yo'q",
        hint: "ha / yo'q",
        type: "text",
        w: [yes ? "yo'q" : "ha"],
        steps: ["Bezu teoremasi: qoldiq = P(" + ms(r) + ")", "P(" + ms(r) + ") = " + ms(rem) + (yes ? " \u2192 qoldiqsiz bo'linadi" : " \u2260 0 \u2192 qoldiqsiz bo'linmaydi")]
      };
    }
    return {
      q: "Gorner sxemasi nima uchun ishlatiladi?",
      a: "ko'phadni (x \u2212 a) ga bo'lish va qiymatini hisoblash",
      hint: "maqsad",
      type: "text",
      w: ["kvadrat tenglamani yechish", "logarifm hisoblash", "matritsani aylantirish"],
      steps: ["Gorner sxemasi \u2014 ko'phadni chiziqli ikkihadga bo'lishning tez usuli; qoldiq P(a) ga teng"]
    };
  };
  G.t67 = function(L) {
    var a = pick([2, 3, 5, 10]), m = R2(1, 5), n = R2(1, 5);
    var k = pick(L === 1 ? [0, 1] : L === 2 ? [0, 1, 2, 3] : [3, 4, 5]);
    if (k === 0) return {
      q: "log" + sub(a) + " " + Math.pow(a, m) + " ni hisoblang.",
      a: m,
      hint: "son",
      w: nearW(m, 5, 3).concat([Math.pow(a, m)]),
      steps: [a + sup(m) + " = " + Math.pow(a, m) + " \u2192 javob " + m]
    };
    if (k === 1) return {
      q: "log" + sub(a) + " (" + Math.pow(a, m) + " \xB7 " + Math.pow(a, n) + ") ni hisoblang.",
      a: m + n,
      hint: "son",
      w: nearW(m + n, 5, 3).concat([m * n]),
      steps: ["log(xy) = log x + log y", "= " + m + " + " + n + " = " + (m + n)]
    };
    if (k === 2) return {
      q: "log" + sub(a) + " (" + Math.pow(a, m + n) + " / " + Math.pow(a, n) + ") ni hisoblang.",
      a: m,
      hint: "son",
      w: nearW(m, 5, 3).concat([m + n]),
      steps: ["log(x/y) = log x \u2212 log y", "= " + (m + n) + " \u2212 " + n + " = " + m]
    };
    if (k === 3) {
      var c = R2(2, 5);
      return {
        q: "log" + sub(a) + " " + Math.pow(a, m) + sup(c) + " ni hisoblang.",
        a: m * c,
        hint: "son",
        w: nearW(m * c, 5, 4).concat([m + c]),
        steps: ["log(x\u1D9C) = c\xB7log x", "= " + c + "\xB7" + m + " = " + m * c]
      };
    }
    if (k === 4) {
      var x = Math.pow(a, m);
      return {
        q: "log" + sub(a) + " x = " + m + " bo'lsa, x ni toping.",
        a: x,
        hint: "son",
        w: nearW(x, 5, Math.max(3, x / 2)).concat([a * m]),
        steps: ["x = " + a + sup(m) + " = " + x]
      };
    }
    return {
      q: "log" + sub(a) + " x = " + m + " tenglamada ODZ qanday?",
      a: "x > 0",
      hint: "shart",
      type: "text",
      w: ["x \u2265 0", "x \u2260 0", "x > 1", "barcha x"],
      steps: ["Logarifm ostidagi ifoda musbat bo'lishi shart: x > 0"]
    };
  };
  G.t68 = function(L) {
    var k = pick(L === 1 ? [0, 1] : L === 2 ? [0, 1, 2, 3] : [2, 3, 4]);
    if (k === 0) {
      var n = R2(2, 9);
      return {
        q: "Soddalashtiring: " + n + "(sin\xB2\u03B1 + cos\xB2\u03B1) = ?",
        a: n,
        hint: "son",
        w: nearW(n, 5, 3),
        steps: ["sin\xB2\u03B1 + cos\xB2\u03B1 = 1", "= " + n]
      };
    }
    if (k === 1) {
      var f = pick([["sin(180\xB0 \u2212 \u03B1)", "sin \u03B1"], ["cos(180\xB0 \u2212 \u03B1)", "\u2212cos \u03B1"], ["sin(90\xB0 \u2212 \u03B1)", "cos \u03B1"], ["cos(90\xB0 \u2212 \u03B1)", "sin \u03B1"], ["tg(180\xB0 + \u03B1)", "tg \u03B1"]]);
      return {
        q: f[0] + " ni soddalashtiring.",
        a: f[1],
        hint: "ifoda",
        type: "text",
        w: wT(f[1], ["sin \u03B1", "cos \u03B1", "\u2212sin \u03B1", "\u2212cos \u03B1", "tg \u03B1"]).slice(0, 4),
        steps: ["Keltirish formulasi: " + f[0] + " = " + f[1]]
      };
    }
    if (k === 2) return {
      q: "sin 2\u03B1 formulasini yozing.",
      a: "2 sin \u03B1 cos \u03B1",
      hint: "formula",
      type: "text",
      w: ["sin\xB2\u03B1 \u2212 cos\xB2\u03B1", "2 cos\xB2\u03B1 \u2212 1", "sin \u03B1 + cos \u03B1", "1 \u2212 2sin\xB2\u03B1"],
      steps: ["Ikkilangan burchak: sin 2\u03B1 = 2 sin \u03B1 cos \u03B1"]
    };
    if (k === 3) return {
      q: "cos 2\u03B1 ni sin \u03B1 orqali yozing.",
      a: "1 \u2212 2sin\xB2\u03B1",
      hint: "formula",
      type: "text",
      w: ["2sin\xB2\u03B1 \u2212 1", "2 sin \u03B1 cos \u03B1", "1 \u2212 sin\xB2\u03B1", "sin\xB2\u03B1 \u2212 1"],
      steps: ["cos 2\u03B1 = 1 \u2212 2sin\xB2\u03B1"]
    };
    var val = pick([["sin 120\xB0", "\u221A3/2"], ["cos 150\xB0", "\u2212\u221A3/2"], ["sin 135\xB0", "\u221A2/2"], ["cos 135\xB0", "\u2212\u221A2/2"], ["sin 210\xB0", "\u22121/2"]]);
    return {
      q: val[0] + " ni hisoblang.",
      a: val[1],
      hint: "qiymat",
      type: "text",
      w: wT(val[1], ["\u221A3/2", "\u2212\u221A3/2", "\u221A2/2", "\u2212\u221A2/2", "1/2", "\u22121/2"]).slice(0, 4),
      steps: ["Keltirish formulasi va chorak ishorasi orqali: " + val[0] + " = " + val[1]]
    };
  };
  G.t69 = function(L) {
    var pr = pick([["0", 0], ["1/2", 30], ["\u221A2/2", 45], ["\u221A3/2", 60], ["1", 90]]);
    var k = pick(L === 1 ? [0, 1] : L === 2 ? [0, 1, 2] : [2, 3]);
    if (k === 0) return {
      q: "sin x = " + pr[0] + " tenglamaning [0\xB0; 90\xB0] dagi yechimini toping.",
      a: pr[1] + "\xB0",
      hint: "gradus",
      type: "text",
      w: wT(pr[1] + "\xB0", ["0\xB0", "30\xB0", "45\xB0", "60\xB0", "90\xB0"]).slice(0, 4),
      steps: ["sin " + pr[1] + "\xB0 = " + pr[0]]
    };
    if (k === 1) {
      var ac = 90 - pr[1];
      return {
        q: "cos x = " + pr[0] + " tenglamaning [0\xB0; 90\xB0] dagi yechimini toping.",
        a: ac + "\xB0",
        hint: "gradus",
        type: "text",
        w: wT(ac + "\xB0", ["0\xB0", "30\xB0", "45\xB0", "60\xB0", "90\xB0"]).slice(0, 4),
        steps: ["cos " + ac + "\xB0 = " + pr[0]]
      };
    }
    if (k === 2) return {
      q: "sin x = " + pr[0] + " tenglamaning umumiy yechimini yozing.",
      a: "x = (\u22121)\u207F\xB7" + pr[1] + "\xB0 + 180\xB0n",
      hint: "umumiy yechim",
      type: "text",
      w: ["x = \xB1" + pr[1] + "\xB0 + 360\xB0n", "x = " + pr[1] + "\xB0 + 180\xB0n", "x = " + pr[1] + "\xB0 + 360\xB0n", "x = \xB1" + pr[1] + "\xB0 + 180\xB0n"],
      steps: ["sin x = a \u2192 x = (\u22121)\u207F\xB7arcsin a + 180\xB0n"]
    };
    return {
      q: "cos x = " + pr[0] + " tenglamaning umumiy yechimini yozing.",
      a: "x = \xB1" + (90 - pr[1]) + "\xB0 + 360\xB0n",
      hint: "umumiy yechim",
      type: "text",
      w: ["x = (\u22121)\u207F\xB7" + (90 - pr[1]) + "\xB0 + 180\xB0n", "x = " + (90 - pr[1]) + "\xB0 + 180\xB0n", "x = " + (90 - pr[1]) + "\xB0 + 360\xB0n", "x = \xB1" + (90 - pr[1]) + "\xB0 + 180\xB0n"],
      steps: ["cos x = a \u2192 x = \xB1arccos a + 360\xB0n"]
    };
  };
  G.t70 = function(L) {
    var k = pick(L === 1 ? [0, 1] : L === 2 ? [0, 1, 2] : [2, 3, 4]);
    var n = R2(2, L === 3 ? 7 : 4), c = R2(2, 9);
    if (k === 0) return {
      q: "\u222Bx" + sup(n) + " dx ni toping.",
      a: "x" + sup(n + 1) + "/" + (n + 1) + " + C",
      hint: "ifoda",
      type: "text",
      w: ["x" + sup(n - 1) + "/" + n + " + C", n + "x" + sup(n - 1) + " + C", "x" + sup(n + 1) + " + C", n + 1 + "x" + sup(n) + " + C"],
      steps: ["\u222Bx\u207F dx = x\u207F\u207A\xB9/(n+1) + C", "= x" + sup(n + 1) + "/" + (n + 1) + " + C"]
    };
    if (k === 1) return {
      q: "\u222B" + c + " dx ni toping.",
      a: c + "x + C",
      hint: "ifoda",
      type: "text",
      w: [c + " + C", "x + C", c / 2 + "x\xB2 + C", c + "x\xB2 + C"],
      steps: ["\u222Bk dx = kx + C", "= " + c + "x + C"]
    };
    if (k === 2) {
      var f = pick([["sin x", "\u2212cos x + C"], ["cos x", "sin x + C"], ["e\u02E3", "e\u02E3 + C"], ["1/x", "ln|x| + C"]]);
      return {
        q: "\u222B" + f[0] + " dx ni toping.",
        a: f[1],
        hint: "ifoda",
        type: "text",
        w: wT(f[1], ["cos x + C", "\u2212cos x + C", "sin x + C", "e\u02E3 + C", "ln|x| + C"]).slice(0, 4),
        steps: ["Jadval integral: \u222B" + f[0] + " dx = " + f[1]]
      };
    }
    if (k === 3) return {
      q: "\u222Bx dx ni toping.",
      a: "x\xB2/2 + C",
      hint: "ifoda",
      type: "text",
      w: ["x\xB2 + C", "2x + C", "x\xB2/3 + C", "1 + C"],
      steps: ["\u222Bx dx = x\xB2/2 + C"]
    };
    var a2 = R2(2, 6), b2 = R2(2, 9);
    return {
      q: "\u222B(" + a2 + "x + " + b2 + ") dx ni toping.",
      a: (a2 / 2 === Math.round(a2 / 2) ? a2 / 2 + "x\xB2" : a2 + "x\xB2/2") + " + " + b2 + "x + C",
      hint: "ifoda",
      type: "text",
      w: [a2 + "x\xB2 + " + b2 + "x + C", a2 / 2 + "x\xB2 + " + b2 + " + C", a2 + "x + " + b2 + "x + C", a2 + b2 + "x + C"],
      steps: ["\u222Bax dx = ax\xB2/2, \u222Bb dx = bx", "= " + (a2 / 2 === Math.round(a2 / 2) ? a2 / 2 + "x\xB2" : a2 + "x\xB2/2") + " + " + b2 + "x + C"]
    };
  };
  S.registerAll(G, {
    a1: "Qo'shish amali",
    a2: "Ayirish amali",
    a3: "Ko'paytirish amali",
    a4: "Bo'lish amali",
    a5: "Foizlar bilan amallar",
    a6: "Darajaga ko'tarish amali",
    a7: "Ko'paytirish (karra) jadvali",
    a8: "Sonlar",
    t51: "Qisqa ko'paytirish formulalari",
    t52: "Ko'phadni ko'paytuvchilarga ajratish",
    t53: "Modulli tenglamalar va tengsizliklar",
    t54: "Arifmetik progressiya",
    t55: "Geometrik progressiya",
    t56: "Nisbat, proporsiya va foizli masalalar",
    t57: "O'rta qiymatlar",
    t58: "Determinantlar va Kramer usuli",
    t59: "Funksiyaning limiti asoslari",
    t60: "Hosila va uning tatbiqlari",
    t61: "Bo'linish belgilari, EKUB va EKUK",
    t62: "Kvadrat ildiz va ratsional ko'rsatkichli daraja",
    t63: "Vyet teoremasi",
    t64: "Irratsional tenglamalar",
    t65: "Funksiyaning aniqlanish sohasi",
    t66: "Gorner sxemasi va Bezu teoremasi",
    t67: "Logarifm xossalari",
    t68: "Asosiy trigonometrik ayniyatlar va keltirish formulalari",
    t69: "Sodda trigonometrik tenglamalar",
    t70: "Aniqmas integral asoslari"
  });
})();

// ka-savollar-6.js
(function() {
  "use strict";
  var S = window.kaSavol;
  if (!S) return;
  var H = S.H, R2 = H.R, pick = H.pick, ms = H.ms, nearW = H.nearW;
  function wT(r, l) {
    return l.filter(function(x) {
      return x !== r;
    });
  }
  __name(wT, "wT");
  function realPoly() {
    var n = R2(3, 10), t = pick(["prizma", "piramida", "plato"]);
    if (t === "prizma") return [2 * n, 3 * n, n + 2, n + " burchakli prizma"];
    if (t === "piramida") return [n + 1, 2 * n, n + 1, n + " burchakli piramida"];
    return pick([[4, 6, 4, "tetraedr"], [8, 12, 6, "kub"], [6, 12, 8, "oktaedr"], [20, 30, 12, "dodekaedr"], [12, 30, 20, "ikosaedr"]]);
  }
  __name(realPoly, "realPoly");
  function deg(v) {
    return (v < 0 ? "\u2212" + -v : String(v)) + "\xB0";
  }
  __name(deg, "deg");
  function wD(a, list, n) {
    var flip = a.charAt(0) === "\u2212" ? a.slice(1) : a === "0\xB0" ? "" : "\u2212" + a;
    var rest = H.shuffle(list.filter(function(x) {
      return x !== a && x !== flip;
    }));
    return (list.indexOf(flip) > -1 ? [flip] : []).concat(rest).slice(0, n);
  }
  __name(wD, "wD");
  var ST = [
    ["Bir to'g'ri chiziqda yotmaydigan uch nuqta orqali nechta tekislik o'tadi?", "1", ["0", "2", "3", "cheksiz ko'p"], ["Stereometriya aksiomasi: faqat bitta tekislik"]],
    ["To'g'ri chiziq va unda yotmaydigan nuqta orqali nechta tekislik o'tadi?", "1", ["0", "2", "3", "cheksiz ko'p"], ["Bitta tekislik o'tadi"]],
    ["Kesishuvchi ikki to'g'ri chiziq orqali nechta tekislik o'tadi?", "1", ["0", "2", "cheksiz ko'p", "3"], ["Kesishuvchi chiziqlar yagona tekislikni aniqlaydi"]],
    ["Parallel ikki to'g'ri chiziq orqali nechta tekislik o'tadi?", "1", ["0", "2", "cheksiz ko'p", "3"], ["Parallel chiziqlar ham yagona tekislikni aniqlaydi"]],
    ["Bitta to'g'ri chiziq orqali nechta tekislik o'tishi mumkin?", "cheksiz ko'p", ["1", "2", "3", "0"], ["To'g'ri chiziq atrofida tekisliklar cheksiz ko'p"]],
    ["Ikki tekislik kesishsa, kesishmasi nima bo'ladi?", "to'g'ri chiziq", ["nuqta", "kesma", "tekislik", "aylana"], ["Aksioma: kesishma \u2014 to'g'ri chiziq"]],
    ["Fazoda ikki to'g'ri chiziq nechta xil holatda joylashadi?", "3", ["1", "2", "4", "5"], ["Kesishuvchi, parallel, ayqash"]],
    ["Fazoda ikki tekislik nechta xil holatda joylashadi?", "2", ["1", "3", "4", "5"], ["Parallel yoki kesishuvchi"]],
    ["To'g'ri chiziq va tekislik nechta xil holatda joylashadi?", "3", ["1", "2", "4", "5"], ["Tekislikda yotadi, parallel, kesishadi"]],
    ["Bir tekislikda yotmaydigan to'g'ri chiziqlar qanday nomlanadi?", "ayqash", ["parallel", "kesishuvchi", "ustma-ust"], ["Ta'rif bo'yicha \u2014 ayqash to'g'ri chiziqlar"]],
    ["Ayqash to'g'ri chiziqlarning umumiy nuqtasi bormi?", "yo'q", ["ha"], ["Ayqash chiziqlar kesishmaydi va parallel ham emas"]],
    ["Parallel to'g'ri chiziqlar bir tekislikda yotadimi?", "ha", ["yo'q"], ["Parallellik ta'rifi bir tekislikda bo'lishni talab qiladi"]],
    ["To'g'ri chiziq tekislikka parallel bo'lsa, umumiy nuqtalari soni nechta?", "0", ["1", "2", "cheksiz ko'p", "3"], ["Parallel \u2014 umumiy nuqta yo'q"]],
    ["To'g'ri chiziq tekislikda yotsa, umumiy nuqtalari soni nechta?", "cheksiz ko'p", ["0", "1", "2", "3"], ["Barcha nuqtalari tekislikka tegishli"]],
    ["To'g'ri chiziq tekislikni kessa, umumiy nuqtalari soni nechta?", "1", ["0", "2", "3", "cheksiz ko'p"], ["Faqat bitta kesishish nuqtasi"]],
    ["Parallel tekisliklarning umumiy nuqtalari soni nechta?", "0", ["1", "2", "cheksiz ko'p", "3"], ["Parallel tekisliklar kesishmaydi"]],
    ["Uchinchi tekislik ikki parallel tekislikni kessa, kesishma chiziqlari qanday bo'ladi?", "parallel", ["ayqash", "kesishuvchi", "perpendikulyar"], ["Teorema: kesishma chiziqlari parallel"]],
    ["To'g'ri chiziq tekislikka parallel bo'lishi uchun yetarli shart nima?", "tekislikda yotmasdan, tekislikdagi biror to'g'ri chiziqqa parallel bo'lishi", ["tekislik bilan bitta umumiy nuqtasi bo'lishi", "tekislikda yotishi", "tekislikka perpendikulyar bo'lishi"], ["Parallellik belgisi"]],
    ["To'g'ri chiziq tekislikka perpendikulyar bo'lishi uchun nima kerak?", "tekislikdagi kesishuvchi ikki to'g'ri chiziqqa perpendikulyar bo'lishi", ["bitta chiziqqa perpendikulyar bo'lishi", "tekislikka parallel bo'lishi", "tekislikda yotishi"], ["Perpendikulyarlik belgisi"]],
    ["Ikki tekislik parallel bo'lishi uchun yetarli shart nima?", "birining kesishuvchi ikki chizig'i ikkinchisiga parallel bo'lishi", ["bitta chizig'i parallel bo'lishi", "umumiy nuqtasi bo'lishi", "perpendikulyar bo'lishi"], ["Tekisliklar parallelligi belgisi"]],
    ["Ayqash to'g'ri chiziqlar orasidagi burchak qanday topiladi?", "biriga parallel chiziq o'tkazib, kesishuvchi burchak o'lchanadi", ["uzunliklari taqqoslanadi", "har doim 90\xB0 olinadi", "0\xB0 deb olinadi"], ["Bitta nuqtadan ikkisiga parallel chiziqlar o'tkaziladi"]],
    ["Kubda bitta qirra bilan ayqash bo'lgan qirralar soni nechta?", "4", ["2", "3", "6", "8"], ["4 ta kesishuvchi, 3 ta parallel, 4 ta ayqash"]],
    ["Kubda nechta qirra bor?", "12", ["6", "8", "16", "24"], ["Kubda 8 uch, 12 qirra, 6 yoq"]],
    ["Kubda nechta yoq bor?", "6", ["4", "8", "12", "10"], ["Kub \u2014 6 ta kvadrat yoq"]],
    ["Kubda nechta uch (vertex) bor?", "8", ["6", "12", "4", "10"], ["Kubda 8 ta uch"]],
    ["Tetraedrda nechta yoq bor?", "4", ["3", "5", "6", "8"], ["4 ta uchburchak yoq"]],
    ["Tetraedrda nechta qirra bor?", "6", ["4", "5", "8", "12"], ["Tetraedrda 6 qirra"]],
    ["Eyler formulasi qanday yoziladi (U \u2014 uch, Q \u2014 qirra, Y \u2014 yoq)?", "U \u2212 Q + Y = 2", ["U + Q + Y = 2", "U \u2212 Q \u2212 Y = 2", "U + Q \u2212 Y = 0"], ["Ko'pyoqlar uchun Eyler formulasi"]],
    ["Parallel proyeksiyalashda to'g'ri chiziqning proyeksiyasi nima bo'ladi (chiziq proyeksiyalash yo'nalishiga parallel bo'lmasa)?", "to'g'ri chiziq", ["aylana", "egri chiziq", "kesma", "nur"], ["Proyeksiyalash yo'nalishiga parallel bo'lmagan to'g'ri chiziq to'g'ri chiziqqa o'tadi", "Yo'nalishga parallel bo'lsa \u2014 nuqtaga o'tadi"]],
    ["Parallel proyeksiyalashda parallel kesmalarning nisbati saqlanadimi?", "ha", ["yo'q"], ["Nisbatlar saqlanadi"]],
    ["Parallel proyeksiyalashda burchak kattaligi har doim saqlanadimi?", "yo'q", ["ha"], ["Burchaklar o'zgarishi mumkin"]],
    ["Chizmada ko'rinmas qirralar qanday chiziq bilan ko'rsatiladi?", "punktir (uzuq) chiziq", ["qalin to'liq chiziq", "qizil chiziq", "ikki qatorli chiziq"], ["Ko'rinmas qirralar punktir bilan"]],
    ["Perpendikulyar va og'ma bir nuqtadan tushirilgan bo'lsa, qaysi biri qisqa?", "perpendikulyar", ["og'ma", "ikkisi teng", "aniqlanmaydi"], ["Perpendikulyar \u2014 eng qisqa masofa"]],
    ["Nuqtadan tekislikkacha masofa nima bilan o'lchanadi?", "perpendikulyar uzunligi", ["og'ma uzunligi", "proyeksiya uzunligi", "qirra uzunligi"], ["Masofa \u2014 perpendikulyar kesma uzunligi"]],
    ["Uch perpendikulyar teoremasi nima haqida?", "tekislikdagi chiziqqa og'ma va uning proyeksiyasi perpendikulyarligi haqida", ["uchburchak yuzi haqida", "parallel tekisliklar haqida", "prizma hajmi haqida"], ["Uch perpendikulyar teoremasi"]],
    ["Ikki yoqli burchak nima bilan o'lchanadi?", "chiziqli burchagi bilan", ["qirra uzunligi bilan", "yoq yuzi bilan", "hajmi bilan"], ["Qirraga perpendikulyar kesimdagi burchak"]],
    ["To'g'ri prizmaning yon qirralari asosga qanday joylashgan?", "perpendikulyar", ["parallel", "og'ma", "ayqash"], ["To'g'ri prizmada yon qirra asosga perpendikulyar"]],
    ["Muntazam piramidaning asosi qanday ko'pburchak bo'ladi?", "muntazam ko'pburchak", ["ixtiyoriy uchburchak", "trapetsiya", "ixtiyoriy to'rtburchak"], ["Muntazam piramida ta'rifi"]],
    ["Silindrning yon sirti yoyilmasi qanday shakl bo'ladi?", "to'g'ri to'rtburchak", ["uchburchak", "doira", "sektor"], ["Silindr yon sirti yoyilganda to'g'ri to'rtburchak: tomonlari 2\u03C0r va h"]],
    ["Konusning yon sirti yoyilmasi qanday shakl bo'ladi?", "doira sektori", ["to'rtburchak", "uchburchak", "to'liq doira"], ["Konus yon sirti \u2014 sektor"]],
    ["Sharning har qanday kesimi qanday shakl bo'ladi?", "doira", ["ellips", "to'rtburchak", "uchburchak"], ["Shar tekislik bilan doira bo'yicha kesiladi"]],
    ["Fazoda uchta tekislik ko'pi bilan nechta to'g'ri chiziq bo'yicha kesishadi?", "3", ["1", "2", "4", "6"], ["Har juft tekislik bitta chiziq beradi: 3 juft \u2192 3 chiziq"]]
  ];
  function stNum(L) {
    var k = pick(L === 1 ? [0, 1, 2] : [0, 1, 2, 3, 4, 5]);
    var n = R2(3, L === 3 ? 12 : 8);
    if (k === 0) return {
      q: n + " burchakli prizmada nechta qirra bor?",
      a: 3 * n,
      hint: "son",
      w: [2 * n, 4 * n, n + 2, 3 * n + 2],
      steps: [2 * n + " ta asos qirrasi + " + n + " ta yon qirra = " + 3 * n]
    };
    if (k === 1) return {
      q: n + " burchakli prizmada nechta uch bor?",
      a: 2 * n,
      hint: "son",
      w: [n, 3 * n, n + 2, 2 * n + 2],
      steps: ["Ikki asosda " + n + " + " + n + " = " + 2 * n]
    };
    if (k === 2) return {
      q: n + " burchakli piramidada nechta yoq bor?",
      a: n + 1,
      hint: "son",
      w: [n, 2 * n, n + 2, 3 * n],
      steps: [n + " ta yon yoq + 1 ta asos = " + (n + 1)]
    };
    if (k === 3) return {
      q: n + " burchakli piramidada nechta qirra bor?",
      a: 2 * n,
      hint: "son",
      w: [n, 3 * n, n + 1, 2 * n + 1],
      steps: [n + " ta asos qirrasi + " + n + " ta yon qirra = " + 2 * n]
    };
    if (k === 4) {
      var pv = realPoly(), U = pv[0], Q = pv[1], Y = pv[2];
      return {
        q: "Ko'pyoqda " + U + " uch va " + Q + " qirra bor. Eyler formulasi bo'yicha yoqlar sonini toping.",
        a: Y,
        hint: "son",
        w: nearW(Y, 4, 3).filter(function(x) {
          return x > 0;
        }),
        steps: ["U \u2212 Q + Y = 2 \u2192 Y = 2 \u2212 " + U + " + " + Q + " = " + Y, "(Masalan: " + pv[3] + ")"]
      };
    }
    var s = R2(2, 12);
    return {
      q: "Qirrasi " + s + " bo'lgan kubning to'liq sirtini toping.",
      a: 6 * s * s,
      hint: "yuz",
      w: [s * s * s, 4 * s * s, s * s, 12 * s],
      steps: ["S = 6a\xB2 = 6\xB7" + s * s + " = " + 6 * s * s]
    };
  }
  __name(stNum, "stNum");
  function stereo(L) {
    if (Math.random() < 0.45) return stNum(L);
    var it = pick(ST);
    return { q: it[0], a: it[1], hint: "javob", type: "text", w: it[2].slice(0, 4), steps: it[3] };
  }
  __name(stereo, "stereo");
  ["t42", "t43", "t46", "t47", "t48", "t49", "t50", "t45"].forEach(function(id) {
    var own = null;
    S.register(id, function(L) {
      return stereo(L);
    });
  });
  var SIN = [["0", 0], ["1/2", 30], ["\u221A2/2", 45], ["\u221A3/2", 60], ["1", 90], ["\u22121/2", -30], ["\u2212\u221A2/2", -45], ["\u2212\u221A3/2", -60], ["\u22121", -90]];
  var COS = [["1", 0], ["\u221A3/2", 30], ["\u221A2/2", 45], ["1/2", 60], ["0", 90], ["\u22121/2", 120], ["\u2212\u221A2/2", 135], ["\u2212\u221A3/2", 150], ["\u22121", 180]];
  var TG = [["0", 0], ["\u221A3/3", 30], ["1", 45], ["\u221A3", 60], ["\u2212\u221A3/3", -30], ["\u22121", -45], ["\u2212\u221A3", -60]];
  function trigEq(L) {
    var k = pick(L === 1 ? [0, 1, 2] : L === 2 ? [0, 1, 2, 3, 4, 5] : [3, 4, 5, 6, 7, 8]);
    if (k === 0) {
      var r = pick(SIN.slice(0, 5));
      return {
        q: "sin x = " + r[0] + " tenglamaning [0\xB0; 90\xB0] dagi yechimini toping.",
        a: deg(r[1]),
        hint: "gradus",
        type: "text",
        w: wD(deg(r[1]), ["0\xB0", "30\xB0", "45\xB0", "60\xB0", "90\xB0"], 4),
        steps: ["sin " + r[1] + "\xB0 = " + r[0]]
      };
    }
    if (k === 1) {
      var c = pick(COS.slice(0, 5));
      return {
        q: "cos x = " + c[0] + " tenglamaning [0\xB0; 90\xB0] dagi yechimini toping.",
        a: deg(c[1]),
        hint: "gradus",
        type: "text",
        w: wD(deg(c[1]), ["0\xB0", "30\xB0", "45\xB0", "60\xB0", "90\xB0"], 4),
        steps: ["cos " + c[1] + "\xB0 = " + c[0]]
      };
    }
    if (k === 2) {
      var t = pick(TG.slice(0, 4));
      return {
        q: "tg x = " + t[0] + " tenglamaning [0\xB0; 90\xB0) dagi yechimini toping.",
        a: deg(t[1]),
        hint: "gradus",
        type: "text",
        w: wD(deg(t[1]), ["0\xB0", "30\xB0", "45\xB0", "60\xB0"], 3),
        steps: ["tg " + t[1] + "\xB0 = " + t[0]]
      };
    }
    if (k === 3) {
      var c2 = pick(COS);
      return {
        q: "cos x = " + c2[0] + " tenglamaning [0\xB0; 180\xB0] dagi yechimini toping.",
        a: deg(c2[1]),
        hint: "gradus",
        type: "text",
        w: wD(deg(c2[1]), ["0\xB0", "30\xB0", "45\xB0", "60\xB0", "90\xB0", "120\xB0", "135\xB0", "150\xB0", "180\xB0"].concat(c2[1] > 90 ? [deg(180 - c2[1])] : c2[1] > 0 && c2[1] < 90 ? [deg(180 - c2[1])] : []), 4),
        steps: ["arccos " + c2[0] + " = " + c2[1] + "\xB0"]
      };
    }
    if (k === 4) {
      var s2 = pick(SIN);
      return {
        q: "sin x = " + s2[0] + " tenglamaning [\u221290\xB0; 90\xB0] dagi yechimini toping.",
        a: deg(s2[1]),
        hint: "gradus",
        type: "text",
        w: wD(deg(s2[1]), ["0\xB0", "30\xB0", "45\xB0", "60\xB0", "90\xB0", "\u221230\xB0", "\u221245\xB0", "\u221260\xB0", "\u221290\xB0"], 4),
        steps: ["arcsin " + s2[0] + " = " + deg(s2[1])]
      };
    }
    if (k === 5) {
      var big = pick([2, 3, 5, -2, -4, 7]);
      var fn = pick(["sin", "cos"]);
      return {
        q: fn + " x = " + ms(big) + " tenglama yechimga egami?",
        a: "yo'q",
        hint: "ha / yo'q",
        type: "text",
        w: ["ha"],
        steps: ["\u22121 \u2264 " + fn + " x \u2264 1", ms(big) + " bu oraliqda emas \u2192 yechimi yo'q"]
      };
    }
    if (k === 6) {
      var cnt = pick([["sin x = 0", 2, "0\xB0; 180\xB0"], ["cos x = 0", 2, "90\xB0; 270\xB0"], ["sin x = 1", 1, "90\xB0"], ["cos x = 1", 1, "0\xB0"], ["sin x = \u22121", 1, "270\xB0"], ["sin x = 1/2", 2, "30\xB0; 150\xB0"], ["cos x = 1/2", 2, "60\xB0; 300\xB0"], ["tg x = 1", 2, "45\xB0; 225\xB0"]]);
      return {
        q: cnt[0] + " tenglama [0\xB0; 360\xB0) oraliqda nechta yechimga ega?",
        a: cnt[1],
        hint: "son",
        w: [0, 1, 2, 3, 4].filter(function(v) {
          return v !== cnt[1];
        }).slice(0, 4),
        steps: ["Yechimlar: " + cnt[2], "Soni: " + cnt[1]]
      };
    }
    if (k === 7) {
      var g2 = pick(SIN.slice(0, 5));
      if (g2[1] === 0) return {
        q: "sin x = 0 tenglamaning umumiy yechimini yozing.",
        a: "x = 180\xB0n",
        hint: "umumiy yechim",
        type: "text",
        w: ["x = 360\xB0n", "x = 90\xB0 + 180\xB0n", "x = 90\xB0n", "x = 90\xB0 + 360\xB0n"],
        steps: ["sin x = 0 \u2014 xususiy hol", "Sinus 0\xB0 va 180\xB0 da nolga teng \u2192 x = 180\xB0n"]
      };
      if (g2[1] === 90) return {
        q: "sin x = 1 tenglamaning umumiy yechimini yozing.",
        a: "x = 90\xB0 + 360\xB0n",
        hint: "umumiy yechim",
        type: "text",
        w: ["x = 90\xB0 + 180\xB0n", "x = 180\xB0n", "x = \u221290\xB0 + 360\xB0n", "x = 360\xB0n"],
        steps: ["sin x = 1 \u2014 xususiy hol", "Sinus faqat 90\xB0 da 1 ga teng, davri 360\xB0 \u2192 x = 90\xB0 + 360\xB0n"]
      };
      return {
        q: "sin x = " + g2[0] + " tenglamaning umumiy yechimini yozing.",
        a: "x = (\u22121)\u207F\xB7" + g2[1] + "\xB0 + 180\xB0n",
        hint: "umumiy yechim",
        type: "text",
        w: ["x = \xB1" + g2[1] + "\xB0 + 360\xB0n", "x = " + g2[1] + "\xB0 + 180\xB0n", "x = " + g2[1] + "\xB0 + 360\xB0n", "x = \xB1" + g2[1] + "\xB0 + 180\xB0n"],
        steps: ["sin x = a \u2192 x = (\u22121)\u207F arcsin a + 180\xB0n", "arcsin " + g2[0] + " = " + g2[1] + "\xB0"]
      };
    }
    var g22 = pick(COS.slice(0, 5));
    if (g22[1] === 0) return {
      q: "cos x = 1 tenglamaning umumiy yechimini yozing.",
      a: "x = 360\xB0n",
      hint: "umumiy yechim",
      type: "text",
      w: ["x = 180\xB0n", "x = 90\xB0 + 360\xB0n", "x = 180\xB0 + 360\xB0n", "x = 90\xB0n"],
      steps: ["cos x = 1 \u2014 xususiy hol", "Kosinus faqat 0\xB0 da 1 ga teng, davri 360\xB0 \u2192 x = 360\xB0n"]
    };
    if (g22[1] === 90) return {
      q: "cos x = 0 tenglamaning umumiy yechimini yozing.",
      a: "x = 90\xB0 + 180\xB0n",
      hint: "umumiy yechim",
      type: "text",
      w: ["x = 90\xB0 + 360\xB0n", "x = 180\xB0n", "x = 360\xB0n", "x = 45\xB0 + 90\xB0n"],
      steps: ["cos x = 0 \u2014 xususiy hol", "Kosinus 90\xB0 va 270\xB0 da nolga teng \u2192 x = 90\xB0 + 180\xB0n"]
    };
    return {
      q: "cos x = " + g22[0] + " tenglamaning umumiy yechimini yozing.",
      a: "x = \xB1" + g22[1] + "\xB0 + 360\xB0n",
      hint: "umumiy yechim",
      type: "text",
      w: ["x = (\u22121)\u207F\xB7" + g22[1] + "\xB0 + 180\xB0n", "x = " + g22[1] + "\xB0 + 180\xB0n", "x = " + g22[1] + "\xB0 + 360\xB0n", "x = \xB1" + g22[1] + "\xB0 + 180\xB0n"],
      steps: ["cos x = a \u2192 x = \xB1arccos a + 360\xB0n", "arccos " + g22[0] + " = " + g22[1] + "\xB0"]
    };
  }
  __name(trigEq, "trigEq");
  function tgEq(L) {
    var k = pick(L === 1 ? [0, 1] : [0, 1, 2, 3]);
    var t = pick(TG);
    if (k === 0) return {
      q: "tg x = " + t[0] + " tenglamaning (\u221290\xB0; 90\xB0) dagi yechimini toping.",
      a: deg(t[1]),
      hint: "gradus",
      type: "text",
      w: wD(deg(t[1]), ["0\xB0", "30\xB0", "45\xB0", "60\xB0", "\u221230\xB0", "\u221245\xB0", "\u221260\xB0"], 4),
      steps: ["arctg " + t[0] + " = " + deg(t[1])]
    };
    if (k === 1) {
      var c = pick([["\u221A3", 30], ["1", 45], ["\u221A3/3", 60], ["0", 90]]);
      return {
        q: "ctg x = " + c[0] + " tenglamaning (0\xB0; 90\xB0] dagi yechimini toping.",
        a: c[1] + "\xB0",
        hint: "gradus",
        type: "text",
        w: wT(c[1] + "\xB0", ["0\xB0", "30\xB0", "45\xB0", "60\xB0", "90\xB0"]).slice(0, 4),
        steps: ["ctg " + c[1] + "\xB0 = " + c[0]]
      };
    }
    if (k === 2 && t[1] === 0) return {
      q: "tg x = 0 tenglamaning umumiy yechimini yozing.",
      a: "x = 180\xB0n",
      hint: "umumiy yechim",
      type: "text",
      w: ["x = 360\xB0n", "x = 90\xB0 + 180\xB0n", "x = 90\xB0n", "x = 45\xB0 + 180\xB0n"],
      steps: ["arctg 0 = 0\xB0", "tg davri 180\xB0 \u2192 x = 180\xB0n"]
    };
    if (k === 2) return {
      q: "tg x = " + t[0] + " tenglamaning umumiy yechimini yozing.",
      a: "x = " + deg(t[1]) + " + 180\xB0n",
      hint: "umumiy yechim",
      type: "text",
      w: ["x = " + deg(t[1]) + " + 360\xB0n", "x = \xB1" + Math.abs(t[1]) + "\xB0 + 360\xB0n", "x = " + deg(-t[1]) + " + 180\xB0n", "x = " + deg(t[1]) + " + 90\xB0n"],
      steps: ["arctg " + t[0] + " = " + deg(t[1]), "tg davri 180\xB0 \u2192 x = arctg a + 180\xB0n = " + deg(t[1]) + " + 180\xB0n"]
    };
    return {
      q: "tg x funksiya qaysi nuqtalarda aniqlanmagan?",
      a: "x = 90\xB0 + 180\xB0n",
      hint: "shart",
      type: "text",
      w: ["x = 180\xB0n", "x = 90\xB0n", "x = 360\xB0n", "hamma joyda aniqlangan"],
      steps: ["cos x = 0 bo'lgan nuqtalarda tg aniqlanmagan: x = 90\xB0 + 180\xB0n"]
    };
  }
  __name(tgEq, "tgEq");
  function trigIneq(L) {
    var k = pick([0, 1, 2, 3, 4]);
    if (k === 0) return {
      q: "sin x > 0 tengsizlikning [0\xB0; 360\xB0) dagi yechimini toping.",
      a: "(0\xB0; 180\xB0)",
      hint: "oraliq",
      type: "text",
      w: ["(180\xB0; 360\xB0)", "(0\xB0; 90\xB0)", "(90\xB0; 270\xB0)", "[0\xB0; 180\xB0]"],
      steps: ["Yuqori yarim aylanada sin musbat"]
    };
    if (k === 1) return {
      q: "sin x < 0 tengsizlikning [0\xB0; 360\xB0) dagi yechimini toping.",
      a: "(180\xB0; 360\xB0)",
      hint: "oraliq",
      type: "text",
      w: ["(0\xB0; 180\xB0)", "(90\xB0; 270\xB0)", "(270\xB0; 360\xB0)", "[180\xB0; 360\xB0]"],
      steps: ["Pastki yarim aylanada sin manfiy"]
    };
    if (k === 2) return {
      q: "cos x > 0 tengsizlikning [0\xB0; 360\xB0) dagi yechimini toping.",
      a: "[0\xB0; 90\xB0)\u222A(270\xB0; 360\xB0)",
      hint: "oraliq",
      type: "text",
      w: ["(0\xB0; 180\xB0)", "(90\xB0; 270\xB0)", "(180\xB0; 360\xB0)", "(0\xB0; 90\xB0)"],
      steps: ["O'ng yarim aylanada cos musbat"]
    };
    if (k === 3) return {
      q: "cos x < 0 tengsizlikning [0\xB0; 360\xB0) dagi yechimini toping.",
      a: "(90\xB0; 270\xB0)",
      hint: "oraliq",
      type: "text",
      w: ["(0\xB0; 180\xB0)", "(180\xB0; 360\xB0)", "[0\xB0; 90\xB0)", "(270\xB0; 360\xB0)"],
      steps: ["Chap yarim aylanada cos manfiy"]
    };
    var f = pick([["sin x > 1", "yo'q"], ["sin x \u2265 \u22121", "ha"], ["cos x < \u22121", "yo'q"], ["cos x \u2264 1", "ha"], ["sin x > 2", "yo'q"]]);
    return {
      q: f[0] + " tengsizlik yechimga egami?",
      a: f[1],
      hint: "ha / yo'q",
      type: "text",
      w: [f[1] === "ha" ? "yo'q" : "ha"],
      steps: ["\u22121 \u2264 sin x, cos x \u2264 1 ekanini tekshiramiz", "Javob: " + f[1]]
    };
  }
  __name(trigIneq, "trigIneq");
  S.register("t33", trigEq);
  S.register("t69", trigEq);
  S.register("t34", tgEq);
  S.register("t35", function(L) {
    return Math.random() < 0.6 ? trigEq(L) : tgEq(L);
  });
  S.register("t36", trigIneq);
})();

// ka-savollar-7.js
(function() {
  "use strict";
  var S = window.kaSavol;
  if (!S) return;
  var H = S.H, R2 = H.R, pick = H.pick, shuffle = H.shuffle, nearW = H.nearW;
  var G = {};
  function uniq(a) {
    var s = {}, o = [];
    a.forEach(function(x) {
      x = String(x);
      if (!s[x]) {
        s[x] = 1;
        o.push(x);
      }
    });
    return o;
  }
  __name(uniq, "uniq");
  function numQ(q, a, steps, extra) {
    var ws = nearW(a, 4, Math.max(2, Math.round(Math.abs(a) * 0.25))).filter(function(x) {
      return x > 0 && x !== a;
    });
    return { q, a, hint: "son", w: (extra || []).concat(ws).filter(function(x) {
      return x !== a && x > 0;
    }).slice(0, 5), steps };
  }
  __name(numQ, "numQ");
  function txtQ(q, a, w, steps, hint) {
    return { q, a, hint: hint || "javob", type: "text", w: uniq(w).filter(function(x) {
      return x !== String(a);
    }).slice(0, 4), steps };
  }
  __name(txtQ, "txtQ");
  function bank(list) {
    var it = pick(list);
    return txtQ(it[0], it[1], it[2], it[3]);
  }
  __name(bank, "bank");
  function pi(k) {
    k = +k;
    return (k === 1 ? "" : k) + "\u03C0";
  }
  __name(pi, "pi");
  function piQ(q, k, steps, extra) {
    var w = (extra || []).concat([k + 1, k - 1, 2 * k, k * 2 + 1, Math.max(1, Math.round(k / 2)), k + 2, 4 * k, k + 3]).filter(function(x) {
      return x > 0 && x !== k;
    });
    return txtQ(q, pi(k), uniq(w).map(pi), steps, "\u03C0 ko'paytmasi");
  }
  __name(piQ, "piQ");
  function rootQ(q, k, r, steps, extra) {
    var w = (extra || []).concat([k + 1, k - 1, 2 * k, k * 2 + 2, k + 2]).filter(function(x) {
      return x > 0 && x !== k;
    });
    var f = /* @__PURE__ */ __name(function(x) {
      x = +x;
      return (x === 1 ? "" : x) + "\u221A" + r;
    }, "f");
    return txtQ(q, f(k), uniq(w).map(f), steps, "ildizli ifoda");
  }
  __name(rootQ, "rootQ");
  var TRI = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29], [9, 40, 41]];
  var TRI_S = TRI.slice(0, 4);
  function lv(L, a, b, c) {
    return L === 1 ? a : L === 2 ? b : c;
  }
  __name(lv, "lv");
  var T71 = [
    ["Uchburchak ichki burchaklarining yig'indisi nechaga teng?", "180\xB0", ["90\xB0", "360\xB0", "270\xB0"], ["Har qanday uchburchakda ichki burchaklar yig'indisi 180\xB0"]],
    ["Teng tomonli uchburchakning har bir burchagi necha gradus?", "60\xB0", ["45\xB0", "90\xB0", "30\xB0"], ["180\xB0 : 3 = 60\xB0"]],
    ["Uchburchakning tashqi burchagi nimaga teng?", "o'ziga qo'shni bo'lmagan ikki ichki burchak yig'indisiga", ["qo'shni ichki burchakka", "uchala ichki burchak yig'indisiga", "180\xB0 ga"], ["Tashqi burchak teoremasi"]],
    ["Uchburchakda katta tomon qarshisida qanday burchak yotadi?", "katta burchak", ["kichik burchak", "to'g'ri burchak", "teng burchak"], ["Katta tomon qarshisida katta burchak yotadi"]],
    ["Uchburchak tengsizligi qanday yoziladi (a, b, c \u2014 tomonlar)?", "a < b + c", ["a > b + c", "a = b + c", "a + b + c = 180"], ["Har bir tomon qolgan ikki tomon yig'indisidan kichik"]],
    ["To'g'ri burchakli uchburchakda gipotenuza qaysi tomon?", "to'g'ri burchak qarshisidagi tomon", ["eng qisqa tomon", "katetlardan biri", "balandlik"], ["Gipotenuza \u2014 to'g'ri burchak qarshisida, eng uzun tomon"]],
    ["Teng yonli uchburchakda qaysi burchaklar teng?", "asosidagi burchaklar", ["uchidagi burchak va asosidagi biri", "hamma burchaklar", "tashqi burchaklar"], ["Teng yonli uchburchakda asosdagi burchaklar teng"]],
    ["Uchburchakning medianalari qanday nisbatda kesishadi?", "uchdan hisoblaganda 2 : 1", ["1 : 1", "3 : 1", "1 : 2 (uchdan)"], ["Medianalar kesishish nuqtasida uchdan hisoblab 2:1 nisbatda bo'linadi"]],
    ["Uchburchakning o'rta chizig'i nimaga teng?", "parallel tomonning yarmiga", ["parallel tomonga", "ikki tomon yig'indisiga", "balandlikka"], ["O'rta chiziq uchinchi tomonga parallel va uning yarmiga teng"]],
    ["Bissektrisalar kesishgan nuqta qaysi aylananing markazi?", "ichki chizilgan aylana", ["tashqi chizilgan aylana", "o'rta chiziq", "hech qaysi"], ["Bissektrisalar \u2014 ichki chizilgan aylana markazida kesishadi"]],
    ["O'rta perpendikulyarlar kesishgan nuqta qaysi aylananing markazi?", "tashqi chizilgan aylana", ["ichki chizilgan aylana", "mediana", "hech qaysi"], ["Tomonlarning o'rta perpendikulyarlari tashqi aylana markazida kesishadi"]],
    ["To'g'ri burchakli uchburchakda tashqi chizilgan aylana markazi qayerda?", "gipotenuzaning o'rtasida", ["to'g'ri burchak uchida", "katetning o'rtasida", "uchburchak tashqarisida"], ["Gipotenuza \u2014 tashqi aylananing diametri"]]
  ];
  G.t71 = function(L) {
    var k = pick(lv(L, [0, 1, 2, 3, 4, 12], [0, 1, 2, 3, 5, 6, 7, 8, 12], [3, 5, 6, 7, 8, 9, 10, 11, 12]));
    if (k === 0) {
      var a = R2(30, 80), b = R2(30, 70);
      return numQ("Uchburchakning ikki burchagi " + a + "\xB0 va " + b + "\xB0. Uchinchi burchagini toping (gradusda).", 180 - a - b, ["180\xB0 \u2212 (" + a + "\xB0 + " + b + "\xB0) = " + (180 - a - b) + "\xB0"]);
    }
    if (k === 1) {
      var x = R2(30, 70), y = R2(30, 80);
      return numQ("Uchburchakning ichki burchaklari " + x + "\xB0 va " + y + "\xB0. Uchinchi burchagiga qo'shni tashqi burchakni toping.", x + y, ["Tashqi burchak = ikki ichki burchak yig'indisi", x + "\xB0 + " + y + "\xB0 = " + (x + y) + "\xB0"]);
    }
    if (k === 2) {
      var ap = pick([20, 30, 40, 50, 80, 100, 120]);
      return numQ("Teng yonli uchburchakning uchidagi burchagi " + ap + "\xB0. Asosidagi burchagini toping.", (180 - ap) / 2, ["(180\xB0 \u2212 " + ap + "\xB0) : 2 = " + (180 - ap) / 2 + "\xB0"]);
    }
    if (k === 3) {
      var t = pick(lv(L, TRI_S, TRI_S, TRI)), m = R2(1, L === 3 ? 3 : 2), hyp = Math.random() < 0.5;
      var a1 = t[0] * m, b1 = t[1] * m, c1 = t[2] * m;
      return hyp ? numQ("To'g'ri burchakli uchburchakning katetlari " + a1 + " va " + b1 + ". Gipotenuzasini toping.", c1, ["c\xB2 = " + a1 + "\xB2 + " + b1 + "\xB2 = " + (a1 * a1 + b1 * b1), "c = " + c1]) : numQ("To'g'ri burchakli uchburchakning gipotenuzasi " + c1 + ", bir kateti " + a1 + ". Ikkinchi katetini toping.", b1, ["b\xB2 = " + c1 + "\xB2 \u2212 " + a1 + "\xB2 = " + b1 * b1, "b = " + b1]);
    }
    if (k === 4) {
      var c = R2(2, 12) * 2;
      return numQ("To'g'ri burchakli uchburchakning bir o'tkir burchagi 30\xB0, gipotenuzasi " + c + ". 30\xB0 qarshisidagi katetni toping.", c / 2, ["30\xB0 qarshisidagi katet gipotenuzaning yarmiga teng", c + " : 2 = " + c / 2]);
    }
    if (k === 5) {
      var base = R2(3, 14) * 2, h = R2(2, 12);
      return numQ("Uchburchakning asosi " + base + ", unga tushirilgan balandligi " + h + ". Yuzini toping.", base * h / 2, ["S = (1/2)\xB7a\xB7h = (1/2)\xB7" + base + "\xB7" + h + " = " + base * h / 2]);
    }
    if (k === 6) {
      var tr = pick([[13, 14, 15, 84], [5, 5, 6, 12], [6, 25, 29, 60], [9, 10, 17, 36], [10, 13, 13, 60], [8, 15, 17, 60], [7, 15, 20, 42]]);
      var p = (tr[0] + tr[1] + tr[2]) / 2;
      return numQ(
        "Tomonlari " + tr[0] + ", " + tr[1] + ", " + tr[2] + " bo'lgan uchburchakning yuzini Geron formulasi bilan toping.",
        tr[3],
        ["p = " + p, "S = \u221A(p(p\u2212a)(p\u2212b)(p\u2212c)) = \u221A(" + p + "\xB7" + (p - tr[0]) + "\xB7" + (p - tr[1]) + "\xB7" + (p - tr[2]) + ")", "S = " + tr[3]]
      );
    }
    if (k === 7) {
      var bs = R2(3, 20) * 2;
      return numQ("Uchburchakning tomoni " + bs + ". Shu tomonga parallel o'rta chizig'ini toping.", bs / 2, ["O'rta chiziq = tomonning yarmi", bs + " : 2 = " + bs / 2]);
    }
    if (k === 8) {
      var tt = pick([[3, 4, 5, 1], [5, 12, 13, 2], [8, 15, 17, 3], [6, 8, 10, 2], [9, 12, 15, 3]]);
      return numQ(
        "Katetlari " + tt[0] + " va " + tt[1] + " bo'lgan to'g'ri burchakli uchburchakka ichki chizilgan aylana radiusini toping.",
        tt[3],
        ["Gipotenuza = " + tt[2], "r = (a + b \u2212 c)/2 = (" + tt[0] + " + " + tt[1] + " \u2212 " + tt[2] + ")/2 = " + tt[3]]
      );
    }
    if (k === 9) {
      var cc = R2(3, 14) * 2;
      return numQ("To'g'ri burchakli uchburchakning gipotenuzasi " + cc + ". Gipotenuzaga tushirilgan medianani toping.", cc / 2, ["Mediana gipotenuzaning yarmiga teng", cc + " : 2 = " + cc / 2]);
    }
    if (k === 10) {
      var a2 = pick([2, 4, 6, 8, 10]);
      return rootQ("Tomoni " + a2 + " bo'lgan teng tomonli uchburchakning yuzini toping.", a2 * a2 / 4, 3, ["S = a\xB2\u221A3/4 = " + a2 * a2 + "\u221A3/4 = " + a2 * a2 / 4 + "\u221A3"]);
    }
    if (k === 11) {
      var A = R2(3, 9), B = R2(3, 9), C2 = A + B + pick([-1, 1, 0, 2, -2]), ok = C2 < A + B && C2 > Math.abs(A - B) && C2 > 0;
      return txtQ(
        "Tomonlari " + A + ", " + B + " va " + C2 + " bo'lgan uchburchak mavjudmi?",
        ok ? "ha" : "yo'q",
        [ok ? "yo'q" : "ha", "aniqlab bo'lmaydi"],
        ["Har bir tomon qolgan ikkitasining yig'indisidan kichik bo'lishi kerak", "Eng katta tomon: " + Math.max(A, B, C2) + ", qolganlar yig'indisi: " + (A + B + C2 - Math.max(A, B, C2))],
        "ha / yo'q"
      );
    }
    return bank(T71);
  };
  var T72 = [
    ["Parallelogrammning diagonallari qanday xossaga ega?", "kesishish nuqtasida teng ikkiga bo'linadi", ["o'zaro teng", "o'zaro perpendikulyar", "burchaklarni teng ikkiga bo'ladi"], ["Parallelogramm diagonallari kesishish nuqtasida teng ikkiga bo'linadi"]],
    ["Parallelogrammning qo'shni burchaklari yig'indisi nechaga teng?", "180\xB0", ["90\xB0", "360\xB0", "270\xB0"], ["Qo'shni burchaklar yig'indisi 180\xB0"]],
    ["Qaysi to'rtburchakning diagonallari teng?", "to'g'ri to'rtburchak", ["romb", "ixtiyoriy parallelogramm", "ixtiyoriy trapetsiya"], ["To'g'ri to'rtburchak va kvadrat diagonallari teng"]],
    ["Rombning diagonallari qanday joylashgan?", "o'zaro perpendikulyar", ["o'zaro parallel", "har doim teng", "bir to'g'ri chiziqda"], ["Romb diagonallari perpendikulyar va burchaklarni teng ikkiga bo'ladi"]],
    ["Kvadrat rombmi?", "ha, barcha tomonlari teng", ["yo'q", "faqat diagonallari teng bo'lsa", "faqat 90\xB0 bo'lsa"], ["Kvadrat \u2014 burchaklari to'g'ri romb"]],
    ["Kvadrat to'g'ri to'rtburchakmi?", "ha, burchaklari 90\xB0", ["yo'q", "faqat tomoni 1 bo'lsa", "faqat diagonali teng bo'lsa"], ["Kvadrat \u2014 tomonlari teng to'g'ri to'rtburchak"]],
    ["Trapetsiyaning o'rta chizig'i nimaga teng?", "asoslari yig'indisining yarmiga", ["asoslari ayirmasiga", "asoslari ko'paytmasiga", "balandligiga"], ["m = (a + b)/2"]],
    ["Trapetsiya yuzi formulasi qaysi?", "S = (a + b)/2 \xB7 h", ["S = a \xB7 h", "S = (a \xB7 b)/2", "S = a + b + h"], ["O'rta chiziq \xD7 balandlik"]],
    ["Teng yonli trapetsiyada nima teng bo'ladi?", "yon tomonlari va diagonallari", ["asoslari", "faqat balandligi", "hech narsa"], ["Teng yonli trapetsiyada diagonallar teng va asosdagi burchaklar teng"]],
    ["Trapetsiyaga aylana ichki chizilishi uchun qanday shart kerak?", "asoslar yig'indisi yon tomonlar yig'indisiga teng", ["asoslari teng", "diagonallari teng", "balandligi asosdan katta"], ["To'rtburchakka aylana ichki chizilsa, qarama-qarshi tomonlar yig'indilari teng", "Trapetsiyada: a + b = c + d (asoslar yig'indisi = yon tomonlar yig'indisi)"]],
    ["Rombning yuzi diagonallar orqali qanday topiladi?", "S = d\u2081\xB7d\u2082 / 2", ["S = d\u2081 + d\u2082", "S = d\u2081\xB7d\u2082", "S = (d\u2081 + d\u2082)/2"], ["Yuz diagonallar ko'paytmasining yarmi"]]
  ];
  G.t72 = function(L) {
    var k = pick(lv(L, [0, 1, 2, 3, 4, 12], [0, 2, 3, 4, 5, 6, 7, 8, 12], [4, 5, 6, 7, 8, 9, 10, 11, 12]));
    if (k === 0) {
      var al = pick([50, 60, 70, 75, 110, 120]);
      return numQ("Parallelogrammning bir burchagi " + al + "\xB0. Unga qo'shni burchagini toping.", 180 - al, ["Qo'shni burchaklar yig'indisi 180\xB0", "180\xB0 \u2212 " + al + "\xB0 = " + (180 - al) + "\xB0"]);
    }
    if (k === 1) {
      var a = R2(3, 15), b = R2(2, 14);
      return numQ("Parallelogrammning qo'shni tomonlari " + a + " va " + b + ". Perimetrini toping.", 2 * (a + b), ["P = 2(a + b) = 2\xB7" + (a + b) + " = " + 2 * (a + b)]);
    }
    if (k === 2) {
      var d = R2(3, 20) * 2;
      return numQ("Parallelogrammning diagonali " + d + ". Diagonallar kesishish nuqtasidan shu diagonalning uchigacha masofa necha?", d / 2, ["Diagonallar kesishish nuqtasida teng ikkiga bo'linadi", d + " : 2 = " + d / 2]);
    }
    if (k === 3) {
      var base = R2(3, 15), h = R2(2, 12);
      return numQ("Parallelogrammning asosi " + base + ", shu asosga tushirilgan balandligi " + h + ". Yuzini toping.", base * h, ["S = a\xB7h = " + base + "\xB7" + h + " = " + base * h]);
    }
    if (k === 4) {
      var t = pick(TRI_S), m = R2(1, 3), x = t[0] * m, y = t[1] * m;
      return Math.random() < 0.5 ? numQ("To'g'ri to'rtburchakning tomonlari " + x + " va " + y + ". Diagonalini toping.", t[2] * m, ["d\xB2 = " + x + "\xB2 + " + y + "\xB2 = " + (x * x + y * y), "d = " + t[2] * m]) : numQ("To'g'ri to'rtburchakning tomonlari " + x + " va " + y + ". Yuzini toping.", x * y, ["S = a\xB7b = " + x + "\xB7" + y + " = " + x * y]);
    }
    if (k === 5) {
      var s = R2(2, 12);
      var q = pick([0, 1, 2]);
      if (q === 0) return rootQ("Tomoni " + s + " bo'lgan kvadratning diagonalini toping.", s, 2, ["d = a\u221A2 = " + s + "\u221A2"]);
      if (q === 1) return numQ("Kvadratning perimetri " + 4 * s + ". Tomonini toping.", s, ["P = 4a \u2192 a = " + 4 * s + " : 4 = " + s]);
      return numQ("Kvadratning yuzi " + s * s + ". Perimetrini toping.", 4 * s, ["a = \u221A" + s * s + " = " + s, "P = 4a = " + 4 * s]);
    }
    if (k === 6) {
      var r = pick([[6, 8, 5], [10, 24, 13], [16, 12, 10], [24, 10, 13], [12, 16, 10], [18, 24, 15]]);
      return numQ("Rombning diagonallari " + r[0] + " va " + r[1] + ". Tomonini toping.", r[2], ["Diagonallar perpendikulyar va teng ikkiga bo'linadi", "a\xB2 = (" + r[0] / 2 + ")\xB2 + (" + r[1] / 2 + ")\xB2 = " + r[2] * r[2], "a = " + r[2]]);
    }
    if (k === 7) {
      var d1 = R2(3, 12) * 2, d2 = R2(2, 10) * 2;
      return numQ("Rombning diagonallari " + d1 + " va " + d2 + ". Yuzini toping.", d1 * d2 / 2, ["S = d\u2081\xB7d\u2082/2 = " + d1 + "\xB7" + d2 + "/2 = " + d1 * d2 / 2]);
    }
    if (k === 8) {
      var tt = pick([[10, 6], [14, 8], [20, 12], [16, 10], [18, 6]]);
      return numQ("Trapetsiyaning asoslari " + tt[0] + " va " + tt[1] + ". O'rta chizig'ini toping.", (tt[0] + tt[1]) / 2, ["m = (a + b)/2 = (" + tt[0] + " + " + tt[1] + ")/2 = " + (tt[0] + tt[1]) / 2]);
    }
    if (k === 9) {
      var a9 = pick([8, 10, 12, 14]), b9 = pick([4, 6, 2]), h9 = R2(2, 9) * 2;
      return numQ("Trapetsiyaning asoslari " + a9 + " va " + b9 + ", balandligi " + h9 + ". Yuzini toping.", (a9 + b9) * h9 / 2, ["S = (a + b)/2 \xB7 h = " + (a9 + b9) / 2 + "\xB7" + h9 + " = " + (a9 + b9) * h9 / 2]);
    }
    if (k === 10) {
      var c = pick([[5, 3, 4, 6], [13, 5, 12, 10], [10, 6, 8, 12], [17, 8, 15, 16]]);
      var bb = R2(4, 10), aa = bb + c[3];
      return numQ(
        "Teng yonli trapetsiyaning asoslari " + aa + " va " + bb + ", yon tomoni " + c[0] + ". Balandligini toping.",
        c[2],
        ["Asosdagi proyeksiya = (" + aa + " \u2212 " + bb + ")/2 = " + c[1], "h\xB2 = " + c[0] + "\xB2 \u2212 " + c[1] + "\xB2 = " + c[2] * c[2], "h = " + c[2]]
      );
    }
    if (k === 11) {
      var a11 = R2(4, 10), c11 = R2(5, 12), b11 = R2(3, 9), d11 = a11 + c11 - b11;
      var ok = d11 > 0;
      return ok ? numQ(
        "To'rtburchakka aylana ichki chizilgan. Ketma-ket tomonlari " + a11 + ", " + b11 + ", " + c11 + " bo'lsa, to'rtinchi tomonini toping.",
        d11,
        ["Qarama-qarshi tomonlar yig'indisi teng: " + a11 + " + " + c11 + " = " + b11 + " + x", "x = " + d11]
      ) : bank(T72);
    }
    return bank(T72);
  };
  var T73 = [
    ["Aylananing eng katta vatari qaysi?", "diametr", ["radius", "urinma", "yoy"], ["Markazdan o'tuvchi vatar \u2014 diametr, u eng katta vatar"]],
    ["Diametr radiusdan necha marta katta?", "2 marta", ["3 marta", "\u03C0 marta", "bir xil"], ["d = 2r"]],
    ["Urinma urinish nuqtasiga o'tkazilgan radiusga nisbatan qanday?", "perpendikulyar", ["parallel", "teng", "kesishmaydi"], ["Urinma radiusga perpendikulyar"]],
    ["Markaziy burchak nimaga teng?", "o'ziga tiralgan yoy gradusiga", ["yoyning yarmiga", "yoyning ikki barobariga", "180\xB0 ga"], ["Markaziy burchak = yoyi"]],
    ["Ichki chizilgan burchak nimaga teng?", "o'ziga tiralgan yoyning yarmiga", ["yoyning o'ziga", "180\xB0 ga", "yoyning ikki barobariga"], ["Ichki chizilgan burchak = yoyning yarmi"]],
    ["Diametrga tiralgan ichki chizilgan burchak necha gradus?", "90\xB0", ["45\xB0", "180\xB0", "60\xB0"], ["Yarim aylanaga tiralgan burchak to'g'ri"]],
    ["Bir yoyga tiralgan ichki chizilgan burchaklar qanday?", "o'zaro teng", ["yig'indisi 180\xB0", "ikki barobar farq qiladi", "har xil"], ["Teng yoyga tiralgan burchaklar teng"]],
    ["Bir nuqtadan aylanaga o'tkazilgan ikki urinma kesmasi qanday?", "o'zaro teng", ["perpendikulyar", "parallel", "ikki barobar farq qiladi"], ["Urinma kesmalari teng"]],
    ["Aylana uzunligi formulasi qaysi?", "C = 2\u03C0r", ["C = \u03C0r\xB2", "C = \u03C0r", "C = 4\u03C0r\xB2"], ["C = 2\u03C0r = \u03C0d"]],
    ["Doira yuzi formulasi qaysi?", "S = \u03C0r\xB2", ["S = 2\u03C0r", "S = \u03C0r", "S = \u03C0d\xB2"], ["S = \u03C0r\xB2"]],
    ["Aylana markazidan vatargacha tushirilgan perpendikulyar vatarni qanday bo'ladi?", "teng ikkiga bo'ladi", ["uchga bo'ladi", "bo'lmaydi", "bir yoyga aylantiradi"], ["Markazdan vatarga perpendikulyar uni teng ikkiga bo'ladi"]]
  ];
  G.t73 = function(L) {
    var k = pick(lv(L, [0, 1, 2, 3, 4, 12], [0, 1, 2, 3, 4, 5, 6, 12], [4, 5, 6, 7, 8, 9, 10, 11, 12]));
    if (k === 0) {
      var r = R2(2, 12);
      return piQ("Radiusi " + r + " bo'lgan aylananing uzunligini toping (\u03C0 ko'paytmasi).", 2 * r, ["C = 2\u03C0r = 2\u03C0\xB7" + r + " = " + 2 * r + "\u03C0"]);
    }
    if (k === 1) {
      var r1 = R2(2, 12);
      return piQ("Radiusi " + r1 + " bo'lgan doiraning yuzini toping (\u03C0 ko'paytmasi).", r1 * r1, ["S = \u03C0r\xB2 = \u03C0\xB7" + r1 + "\xB2 = " + r1 * r1 + "\u03C0"]);
    }
    if (k === 2) {
      var d = R2(2, 15) * 2;
      return numQ("Aylananing diametri " + d + ". Radiusini toping.", d / 2, ["r = d : 2 = " + d / 2]);
    }
    if (k === 3) {
      var c = R2(2, 9);
      return numQ("Aylana uzunligi " + 2 * c + "\u03C0. Radiusini toping.", c, ["C = 2\u03C0r \u2192 r = " + 2 * c + "\u03C0 : 2\u03C0 = " + c]);
    }
    if (k === 4) {
      var arc = pick([40, 50, 60, 70, 80, 100, 110, 120, 140]);
      return Math.random() < 0.5 ? numQ("Markaziy burchak " + arc + "\xB0. Shu yoyga tiralgan ichki chizilgan burchakni toping.", arc / 2, ["Ichki chizilgan burchak markaziy burchakning yarmi", arc + "\xB0 : 2 = " + arc / 2 + "\xB0"]) : numQ("Ichki chizilgan burchak " + arc / 2 + "\xB0. Shu yoyga tiralgan markaziy burchakni toping.", arc, ["Markaziy burchak = 2 \xB7 ichki chizilgan burchak", 2 * (arc / 2) + "\xB0"]);
    }
    if (k === 5) {
      var t = pick([[3, 5, 4], [5, 13, 12], [8, 17, 15], [6, 10, 8], [12, 13, 5], [15, 17, 8]]);
      return numQ(
        "Aylana radiusi " + t[0] + ". Markazdan " + t[1] + " masofadagi nuqtadan urinma o'tkazildi. Urinma kesmasi uzunligini toping.",
        t[2],
        ["Urinma radiusga perpendikulyar \u2192 to'g'ri burchakli uchburchak", "l\xB2 = " + t[1] + "\xB2 \u2212 " + t[0] + "\xB2 = " + t[2] * t[2], "l = " + t[2]]
      );
    }
    if (k === 6) {
      var v = pick([[5, 3, 8], [13, 5, 24], [10, 6, 16], [5, 4, 6], [17, 8, 30], [25, 7, 48]]);
      return numQ(
        "Aylana radiusi " + v[0] + ". Markazdan " + v[1] + " masofadagi vatar uzunligini toping.",
        v[2],
        ["Yarim vatar\xB2 = " + v[0] + "\xB2 \u2212 " + v[1] + "\xB2 = " + v[2] / 2 * (v[2] / 2), "Yarim vatar = " + v[2] / 2, "Vatar = " + v[2]]
      );
    }
    if (k === 7) {
      var p = pick([2, 3, 4, 6]), q = pick([4, 6, 8, 9, 10]), rr = pick([2, 3, 4, 6]);
      var prod = p * q;
      if (prod % rr !== 0 || prod / rr === p) return bank(T73);
      return numQ(
        "Aylananing ikki vatari kesishdi. Birining bo'laklari " + p + " va " + q + ", ikkinchisining bir bo'lagi " + rr + ". Ikkinchi bo'lagini toping.",
        prod / rr,
        ["AE\xB7EB = CE\xB7ED", p + "\xB7" + q + " = " + rr + "\xB7x", "x = " + prod / rr]
      );
    }
    if (k === 8) {
      var o = pick([[60, 3], [120, 3], [90, 2], [30, 6], [180, 1]]);
      var rad = o[1] * R2(1, 4);
      return piQ(
        "Radiusi " + rad + " bo'lgan doira sektorining burchagi " + o[0] + "\xB0. Sektor yoyining uzunligini toping (\u03C0 ko'paytmasi).",
        rad * o[0] / 180,
        ["l = \u03C0r\u03B1/180 = \u03C0\xB7" + rad + "\xB7" + o[0] + "/180 = " + rad * o[0] / 180 + "\u03C0"]
      );
    }
    if (k === 9) {
      var o2 = pick([[90, 2, 4], [180, 2, 2], [60, 6, 6], [120, 3, 3]]);
      var r9 = o2[1] * R2(1, 3);
      var area = r9 * r9 * o2[0] / 360;
      return piQ(
        "Radiusi " + r9 + " bo'lgan doira sektorining burchagi " + o2[0] + "\xB0. Sektor yuzini toping (\u03C0 ko'paytmasi).",
        area,
        ["S = \u03C0r\xB2\u03B1/360 = \u03C0\xB7" + r9 * r9 + "\xB7" + o2[0] + "/360 = " + area + "\u03C0"]
      );
    }
    if (k === 10) {
      var ang = pick([20, 25, 30, 35, 40, 55]);
      return numQ(
        "AB \u2014 aylana diametri, C nuqta aylanada yotadi. ABC uchburchakda \u2220A = " + ang + "\xB0. \u2220B ni toping.",
        90 - ang,
        ["Diametrga tiralgan ichki burchak \u2220C = 90\xB0", "\u2220B = 180\xB0 \u2212 90\xB0 \u2212 " + ang + "\xB0 = " + (90 - ang) + "\xB0"]
      );
    }
    if (k === 11) {
      var ra = R2(2, 9);
      return piQ("Diametri " + 2 * ra + " bo'lgan doiraning yuzini toping (\u03C0 ko'paytmasi).", ra * ra, ["r = " + ra, "S = \u03C0r\xB2 = " + ra * ra + "\u03C0"]);
    }
    return bank(T73);
  };
  var T74 = [
    ["Muntazam ko'pburchak deb qanday ko'pburchakka aytiladi?", "barcha tomonlari va burchaklari teng", ["faqat tomonlari teng", "faqat burchaklari teng", "diagonallari teng"], ["Tomonlari ham, burchaklari ham teng"]],
    ["Muntazam oltiburchakning tomoni tashqi aylana radiusiga qanday?", "teng", ["ikki barobar katta", "yarmiga teng", "\u221A2 marta katta"], ["Oltiburchak: a = R"]],
    ["Qaysi muntazam ko'pburchak tekislikni to'ldirib yopishtirib qoplay oladi?", "uchburchak, to'rtburchak, oltiburchak", ["beshburchak", "sakkizburchak", "yettiburchak"], ["Burchagi 360\xB0 ning bo'luvchisi bo'lishi kerak"]],
    ["Muntazam ko'pburchakka ichki chizilgan aylana markazi qayerda?", "tashqi aylana markazi bilan bir nuqtada", ["uchlaridan birida", "tomon o'rtasida", "hech qayerda"], ["Ikkala aylananing markazi bir xil"]],
    ["Muntazam ko'pburchakning apofemasi nima?", "ichki chizilgan aylana radiusi", ["tashqi aylana radiusi", "tomonining yarmi", "diagonali"], ["Markazdan tomonga tushirilgan perpendikulyar"]],
    ["Muntazam ko'pburchak yuzi formulasi qaysi?", "S = (1/2)\xB7P\xB7r", ["S = P\xB7r", "S = P + r", "S = (1/2)\xB7P\xB7R\xB2"], ["Perimetr \xD7 apofema / 2"]],
    ["Muntazam uchburchak ichki burchagi necha gradus?", "60\xB0", ["90\xB0", "45\xB0", "120\xB0"], ["(3\u22122)\xB7180\xB0/3 = 60\xB0"]],
    ["Muntazam oltiburchak ichki burchagi necha gradus?", "120\xB0", ["60\xB0", "90\xB0", "135\xB0"], ["(6\u22122)\xB7180\xB0/6 = 120\xB0"]]
  ];
  var NG = [[3, 60], [4, 90], [5, 108], [6, 120], [8, 135], [9, 140], [10, 144], [12, 150], [15, 156], [18, 160], [20, 162], [24, 165], [30, 168], [36, 170]];
  G.t74 = function(L) {
    var k = pick(lv(L, [0, 1, 2, 3, 4, 12], [0, 1, 2, 3, 4, 5, 6, 12], [3, 4, 5, 6, 7, 8, 9, 10, 11, 12]));
    if (k === 0) {
      var n = R2(5, 14);
      return numQ(n + " burchakli ko'pburchak ichki burchaklarining yig'indisini toping.", (n - 2) * 180, ["(n \u2212 2)\xB7180\xB0 = " + (n - 2) + "\xB7180\xB0 = " + (n - 2) * 180 + "\xB0"]);
    }
    if (k === 1) {
      var p = pick(NG.slice(0, lv(L, 4, 8, 14)));
      return numQ("Muntazam " + p[0] + " burchakning ichki burchagini toping (gradusda).", p[1], ["(n \u2212 2)\xB7180\xB0/n = " + (p[0] - 2) * 180 + "\xB0/" + p[0] + " = " + p[1] + "\xB0"]);
    }
    if (k === 2) {
      var q = pick([3, 4, 5, 6, 8, 9, 10, 12, 15, 18, 20, 24, 30, 36]);
      return numQ("Muntazam " + q + " burchakning tashqi burchagini toping (gradusda).", 360 / q, ["Tashqi burchak = 360\xB0/n = 360\xB0/" + q + " = " + 360 / q + "\xB0"]);
    }
    if (k === 3) {
      var n2 = R2(5, 15);
      return numQ(n2 + " burchakli qavariq ko'pburchakning diagonallari sonini toping.", n2 * (n2 - 3) / 2, ["n(n \u2212 3)/2 = " + n2 + "\xB7" + (n2 - 3) + "/2 = " + n2 * (n2 - 3) / 2]);
    }
    if (k === 4) {
      var ang = pick(NG.slice(0, 10));
      return numQ("Muntazam ko'pburchakning ichki burchagi " + ang[1] + "\xB0. U necha burchakli?", ang[0], ["Tashqi burchak = 180\xB0 \u2212 " + ang[1] + "\xB0 = " + (180 - ang[1]) + "\xB0", "n = 360\xB0/" + (180 - ang[1]) + "\xB0 = " + ang[0]]);
    }
    if (k === 5) {
      var a = R2(2, 14);
      return numQ("Tomoni " + a + " bo'lgan muntazam oltiburchakka tashqi chizilgan aylana radiusini toping.", a, ["Muntazam oltiburchakda R = a = " + a]);
    }
    if (k === 6) {
      var a6 = R2(2, 10) * 2;
      return rootQ("Tomoni " + a6 + " bo'lgan muntazam oltiburchakning yuzini toping.", 3 * a6 * a6 / 2, 3, ["S = 3\u221A3\xB7a\xB2/2 = 3\u221A3\xB7" + a6 * a6 + "/2 = " + 3 * a6 * a6 / 2 + "\u221A3"]);
    }
    if (k === 7) {
      var a7 = R2(2, 12);
      return numQ("Tomoni " + a7 + " bo'lgan kvadratga ichki chizilgan aylana radiusini toping.", a7 / 2 === Math.floor(a7 / 2) ? a7 / 2 : a7, ["r = a/2 = " + a7 + "/2"]).a % 1 === 0 ? numQ("Tomoni " + (a7 % 2 ? a7 + 1 : a7) + " bo'lgan kvadratga ichki chizilgan aylana radiusini toping.", (a7 % 2 ? a7 + 1 : a7) / 2, ["r = a/2"]) : bank(T74);
    }
    if (k === 8) {
      var r = R2(2, 9), P2 = 2 * R2(Math.ceil(Math.PI * r) + 1, Math.ceil(Math.PI * r) + 12);
      return numQ("Radiusi " + r + " bo'lgan aylanaga tashqi chizilgan ko'pburchakning perimetri " + P2 + ". Yuzini toping.", P2 * r / 2, ["Tashqi chizilgan ko'pburchak uchun S = p\xB7r (p \u2014 yarim perimetr)", "S = (1/2)\xB7" + P2 + "\xB7" + r + " = " + P2 * r / 2]);
    }
    if (k === 9) {
      var m = R2(5, 12), s = R2(2, 10);
      return numQ("Muntazam " + m + " burchakning tomoni " + s + ". Perimetrini toping.", m * s, ["P = n\xB7a = " + m + "\xB7" + s + " = " + m * s]);
    }
    if (k === 10) {
      var a10 = pick([6, 12, 18, 24, 30]);
      return rootQ("Tomoni " + a10 + " bo'lgan muntazam uchburchakka ichki chizilgan aylana radiusini toping (r = a\u221A3/6).", a10 / 6, 3, ["r = a\u221A3/6 = " + a10 + "\u221A3/6 = " + a10 / 6 + "\u221A3"]);
    }
    if (k === 11) {
      var ng = pick([4, 6, 8, 12]), r2 = 360 / ng;
      return numQ("Muntazam " + ng + " burchakning markaziy burchagi (qo'shni ikki uchi markaz bilan tutashganda) necha gradus?", r2, ["360\xB0/n = 360\xB0/" + ng + " = " + r2 + "\xB0"]);
    }
    return bank(T74);
  };
  var T75 = [
    ["Prizmaning asoslari qanday bo'ladi?", "teng va parallel ko'pburchaklar", ["faqat parallel", "faqat teng", "har xil ko'pburchaklar"], ["Prizmaning ikki asosi teng va parallel tekisliklarda yotadi"]],
    ["Prizmaning yon yoqlari qanday shakl?", "parallelogramm", ["uchburchak", "trapetsiya", "doira"], ["Yon yoqlar parallelogrammlar"]],
    ["To'g'ri prizmaning yon qirralari asosga nisbatan qanday?", "perpendikulyar", ["parallel", "ayqash", "og'ma"], ["To'g'ri prizmada yon qirra balandlikka teng"]],
    ["Muntazam prizma deb qanday prizmaga aytiladi?", "to'g'ri prizma, asosi muntazam ko'pburchak", ["asosi ixtiyoriy to'g'ri prizma", "og'ma prizma", "asosi doira prizma"], ["To'g'ri va asosi muntazam ko'pburchak"]],
    ["Prizma hajmi formulasi qaysi?", "V = S_asos \xB7 H", ["V = S_asos \xB7 H / 3", "V = P_asos \xB7 H", "V = 2S_asos"], ["Asos yuzi \xD7 balandlik"]],
    ["To'g'ri prizmaning yon sirti formulasi qaysi?", "S_yon = P_asos \xB7 H", ["S_yon = S_asos \xB7 H", "S_yon = 2P_asos", "S_yon = P_asos / H"], ["Asos perimetri \xD7 balandlik"]],
    ["To'g'ri burchakli parallelepiped diagonali formulasi qaysi?", "d\xB2 = a\xB2 + b\xB2 + c\xB2", ["d = a + b + c", "d\xB2 = a\xB2 + b\xB2", "d = abc"], ["Uch o'lcham kvadratlari yig'indisining ildizi"]],
    ["Parallelepipedning diagonallari qanday kesishadi?", "bir nuqtada teng ikkiga bo'linadi", ["kesishmaydi", "perpendikulyar", "uchdan bir nisbatda"], ["To'rt diagonal bir nuqtada kesishib teng ikkiga bo'linadi"]],
    ["Kubning barcha yoqlari qanday shakl?", "teng kvadratlar", ["teng uchburchaklar", "trapetsiyalar", "teng beshburchaklar"], ["Kub \u2014 6 ta teng kvadratdan iborat"]],
    ["Parallelepipedda nechta yoq bor?", "6", ["4", "8", "12"], ["6 yoq, 8 uch, 12 qirra"]]
  ];
  var BOX = [[1, 2, 2, 3], [2, 3, 6, 7], [2, 4, 4, 6], [3, 4, 12, 13], [4, 4, 7, 9], [1, 4, 8, 9], [6, 6, 7, 11], [2, 10, 11, 15]];
  G.t75 = function(L) {
    var k = pick(lv(L, [0, 1, 2, 3, 4, 12], [0, 1, 2, 3, 4, 5, 6, 7, 12], [4, 5, 6, 7, 8, 9, 10, 11, 12]));
    if (k === 0) {
      var n = R2(3, 12);
      return numQ(n + " burchakli prizmada nechta yoq bor?", n + 2, [n + " ta yon yoq + 2 ta asos = " + (n + 2)]);
    }
    if (k === 1) {
      var n1 = R2(3, 12);
      return numQ(n1 + " burchakli prizmada nechta uch bor?", 2 * n1, ["Har asosda " + n1 + " ta uch: 2\xB7" + n1 + " = " + 2 * n1]);
    }
    if (k === 2) {
      var a = R2(2, 9), b = R2(2, 9), h = R2(3, 12);
      return numQ("To'g'ri prizmaning asosi tomonlari " + a + " va " + b + " bo'lgan to'g'ri to'rtburchak, balandligi " + h + ". Hajmini toping.", a * b * h, ["V = S_asos\xB7H = " + a * b + "\xB7" + h + " = " + a * b * h]);
    }
    if (k === 3) {
      var a3 = R2(2, 9), h3 = R2(3, 10);
      return numQ("Asosi tomoni " + a3 + " bo'lgan kvadrat, balandligi " + h3 + " to'g'ri prizmaning yon sirtini toping.", 4 * a3 * h3, ["P_asos = 4\xB7" + a3 + " = " + 4 * a3, "S_yon = P\xB7H = " + 4 * a3 + "\xB7" + h3 + " = " + 4 * a3 * h3]);
    }
    if (k === 4) {
      var t = pick(BOX), m = R2(1, 2);
      return numQ(
        "To'g'ri burchakli parallelepipedning o'lchamlari " + t[0] * m + ", " + t[1] * m + ", " + t[2] * m + ". Diagonalini toping.",
        t[3] * m,
        ["d\xB2 = " + t[0] * m + "\xB2 + " + t[1] * m + "\xB2 + " + t[2] * m + "\xB2 = " + t[3] * m * (t[3] * m), "d = " + t[3] * m]
      );
    }
    if (k === 5) {
      var a5 = R2(2, 8), b5 = R2(2, 8), c5 = R2(2, 8);
      return numQ("To'g'ri burchakli parallelepipedning o'lchamlari " + a5 + ", " + b5 + ", " + c5 + ". To'la sirtini toping.", 2 * (a5 * b5 + b5 * c5 + a5 * c5), ["S = 2(ab + bc + ac) = 2(" + a5 * b5 + " + " + b5 * c5 + " + " + a5 * c5 + ") = " + 2 * (a5 * b5 + b5 * c5 + a5 * c5)]);
    }
    if (k === 6) {
      var s = R2(2, 10);
      return numQ("Qirrasi " + s + " bo'lgan kubning hajmini toping.", s * s * s, ["V = a\xB3 = " + s + "\xB3 = " + s * s * s]);
    }
    if (k === 7) {
      var s7 = R2(2, 10);
      return numQ("Qirrasi " + s7 + " bo'lgan kubning to'la sirtini toping.", 6 * s7 * s7, ["S = 6a\xB2 = 6\xB7" + s7 * s7 + " = " + 6 * s7 * s7]);
    }
    if (k === 8) {
      var cb = pick([[8, 2], [27, 3], [64, 4], [125, 5], [216, 6], [343, 7], [512, 8], [729, 9]]);
      return numQ("Kubning hajmi " + cb[0] + ". Qirrasini toping.", cb[1], ["a\xB3 = " + cb[0] + " \u2192 a = " + cb[1]]);
    }
    if (k === 9) {
      var sf = pick([[54, 3], [96, 4], [150, 5], [216, 6], [294, 7], [384, 8]]);
      return numQ("Kubning to'la sirti " + sf[0] + ". Qirrasini toping.", sf[1], ["6a\xB2 = " + sf[0] + " \u2192 a\xB2 = " + sf[0] / 6, "a = " + sf[1]]);
    }
    if (k === 10) {
      var s10 = R2(2, 10);
      return rootQ("Qirrasi " + s10 + " bo'lgan kubning fazoviy diagonalini toping.", s10, 3, ["d = a\u221A3 = " + s10 + "\u221A3"]);
    }
    if (k === 11) {
      var s11 = R2(2, 10);
      return rootQ("Qirrasi " + s11 + " bo'lgan kubning yog'idagi diagonalini toping.", s11, 2, ["Yoq \u2014 kvadrat: d = a\u221A2 = " + s11 + "\u221A2"]);
    }
    return bank(T75);
  };
  var T76 = [
    ["Piramidaning yon yoqlari qanday shakl?", "uchburchak", ["to'g'ri to'rtburchak", "parallelogramm", "trapetsiya"], ["Yon yoqlar umumiy uchga ega uchburchaklar"]],
    ["Piramida hajmi formulasi qaysi?", "V = (1/3)\xB7S_asos\xB7H", ["V = S_asos\xB7H", "V = (1/2)\xB7S_asos\xB7H", "V = (1/3)\xB7P_asos\xB7H"], ["Asos yuzi \xD7 balandlik / 3"]],
    ["Muntazam piramidaning balandligi asosning qaysi nuqtasiga tushadi?", "asos markaziga", ["uchlaridan biriga", "tomon o'rtasiga", "ixtiyoriy nuqtaga"], ["Balandlik asosga chizilgan aylana markaziga tushadi"]],
    ["Muntazam piramidaning yon qirralari qanday?", "o'zaro teng", ["har xil", "parallel", "perpendikulyar"], ["Muntazam piramidada yon qirralar teng"]],
    ["Muntazam piramida yon yoqlari qanday uchburchak?", "teng yonli", ["to'g'ri burchakli", "turli tomonli", "teng tomonli (doim)"], ["Yon yoqlar teng yonli uchburchaklar"]],
    ["Piramidaning apofemasi nima?", "muntazam piramida yon yog'ining uchidan asosiga tushirilgan balandligi", ["yon qirra", "piramida balandligi", "asos diagonali"], ["Apofema \u2014 yon yoq balandligi"]],
    ["Muntazam piramida yon sirti formulasi qaysi?", "S_yon = (1/2)\xB7P_asos\xB7l", ["S_yon = P_asos\xB7l", "S_yon = (1/3)\xB7P_asos\xB7l", "S_yon = S_asos\xB7l"], ["Perimetr \xD7 apofema / 2"]],
    ["Tetraedr deb qanday piramidaga aytiladi?", "asosi uchburchak bo'lgan piramida", ["asosi to'rtburchak", "ikki asosli", "asosi doira"], ["4 yoqli piramida"]],
    ["Muntazam tetraedrning barcha yoqlari qanday?", "teng tomonli uchburchak", ["to'g'ri burchakli uchburchak", "teng yonli lekin teng tomonli emas", "kvadrat"], ["Barcha qirralari teng"]],
    ["Kesik piramidaning asoslari qanday joylashgan?", "parallel tekisliklarda", ["bir tekislikda", "perpendikulyar", "ayqash"], ["Asosga parallel kesim hosil qiladi"]]
  ];
  G.t76 = function(L) {
    var k = pick(lv(L, [0, 1, 2, 3, 4, 12], [0, 1, 2, 3, 4, 5, 6, 7, 12], [3, 4, 5, 6, 7, 8, 9, 10, 11, 12]));
    if (k === 0) {
      var n = R2(3, 12);
      return numQ(n + " burchakli piramidada nechta qirra bor?", 2 * n, [n + " ta asos qirrasi + " + n + " ta yon qirra = " + 2 * n]);
    }
    if (k === 1) {
      var n1 = R2(3, 12);
      return numQ(n1 + " burchakli piramidada nechta yoq bor?", n1 + 1, [n1 + " ta yon yoq + 1 ta asos = " + (n1 + 1)]);
    }
    if (k === 2) {
      var n2 = R2(3, 12);
      return numQ(n2 + " burchakli piramidada nechta uch bor?", n2 + 1, [n2 + " ta asos uchi + 1 ta cho'qqi = " + (n2 + 1)]);
    }
    if (k === 3) {
      var a = pick([3, 6, 9, 12]), h = R2(2, 9);
      return numQ("Asosi tomoni " + a + " bo'lgan kvadrat, balandligi " + h + " bo'lgan piramidaning hajmini toping.", a * a * h / 3, ["V = (1/3)\xB7S\xB7H = (1/3)\xB7" + a * a + "\xB7" + h + " = " + a * a * h / 3]);
    }
    if (k === 4) {
      var t = pick([[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17], [9, 12, 15]]);
      var a4 = 2 * t[0];
      return numQ(
        "Muntazam to'rtburchakli piramidaning asosi tomoni " + a4 + ", balandligi " + t[1] + ". Apofemasini toping.",
        t[2],
        ["Asos markazidan tomonigacha masofa = " + a4 + "/2 = " + t[0], "l\xB2 = H\xB2 + r\xB2 = " + t[1] + "\xB2 + " + t[0] + "\xB2 = " + t[2] * t[2], "l = " + t[2]]
      );
    }
    if (k === 5) {
      var t5 = pick([[3, 4, 5], [5, 12, 13], [6, 8, 10]]), a5 = 2 * t5[0];
      return numQ(
        "Muntazam to'rtburchakli piramidaning asosi tomoni " + a5 + ", apofemasi " + t5[2] + ". Yon sirtini toping.",
        2 * a5 * t5[2],
        ["P_asos = 4\xB7" + a5 + " = " + 4 * a5, "S_yon = (1/2)\xB7P\xB7l = (1/2)\xB7" + 4 * a5 + "\xB7" + t5[2] + " = " + 2 * a5 * t5[2]]
      );
    }
    if (k === 6) {
      var t6 = pick([[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17]]), a6 = 2 * t6[0];
      return numQ(
        "Muntazam to'rtburchakli piramidaning asosi tomoni " + a6 + ", balandligi " + t6[1] + ". To'la sirtini toping.",
        a6 * a6 + 2 * a6 * t6[2],
        ["Apofema l = " + t6[2], "S_yon = (1/2)\xB74\xB7" + a6 + "\xB7" + t6[2] + " = " + 2 * a6 * t6[2], "S_asos = " + a6 * a6, "S = " + (a6 * a6 + 2 * a6 * t6[2])]
      );
    }
    if (k === 7) {
      var a7 = pick([3, 6, 9]), h7 = R2(2, 8);
      return numQ("Muntazam to'rtburchakli piramidaning hajmi: asos tomoni " + a7 + ", balandligi " + h7 * 3 + ". Hajmini toping.", a7 * a7 * h7, ["V = (1/3)\xB7" + a7 * a7 + "\xB7" + h7 * 3 + " = " + a7 * a7 * h7]);
    }
    if (k === 8) {
      var s8 = R2(2, 12);
      return txtQ(
        "Muntazam tetraedrning qirrasi " + s8 + ". Uning to'la sirtida nechta teng tomonli uchburchak bor va ularning har birining tomoni nechaga teng?",
        "4 ta, tomoni " + s8,
        ["3 ta, tomoni " + s8, "4 ta, tomoni " + (s8 % 2 ? s8 * 2 : s8 / 2), "6 ta, tomoni " + s8, "8 ta, tomoni " + s8],
        ["Muntazam tetraedr \u2014 4 ta teng tomonli uchburchak yoqdan iborat", "Har bir yoqning tomoni tetraedr qirrasiga teng: " + s8]
      );
    }
    if (k === 9) {
      var a9 = pick([4, 6, 8]), hh = pick([3, 6]);
      var b9 = a9 - 2, A1 = a9 * a9, B1 = b9 * b9, vol = hh * (A1 + a9 * b9 + B1) / 3;
      return numQ(
        "Kesik piramidaning asoslari kvadrat: tomonlari " + a9 + " va " + b9 + ", balandligi " + hh + ". Hajmini toping (V = h/3\xB7(S\u2081 + S\u2082 + \u221A(S\u2081S\u2082))).",
        vol,
        ["S\u2081 = " + A1 + ", S\u2082 = " + B1 + ", \u221A(S\u2081S\u2082) = " + a9 * b9, "V = " + hh + "/3\xB7(" + A1 + " + " + B1 + " + " + a9 * b9 + ") = " + vol]
      );
    }
    if (k === 10) {
      var n10 = R2(3, 10);
      return numQ(n10 + " burchakli kesik piramidada nechta yoq bor?", n10 + 2, [n10 + " ta yon yoq (trapetsiya) + 2 ta asos = " + (n10 + 2)]);
    }
    if (k === 11) {
      var vv = pick([[24, 6, 12], [36, 9, 12], [48, 12, 12]]);
      return numQ("Piramida hajmi " + vv[0] + ", balandligi " + vv[1] + ". Asos yuzini toping.", vv[0] * 3 / vv[1], ["V = (1/3)\xB7S\xB7H \u2192 S = 3V/H = " + vv[0] * 3 + "/" + vv[1] + " = " + vv[0] * 3 / vv[1]]);
    }
    return bank(T76);
  };
  var T77 = [
    ["Silindrning asoslari qanday shakl?", "teng doiralar", ["ellipslar", "kvadratlar", "har xil doiralar"], ["Ikki asos \u2014 teng parallel doiralar"]],
    ["Silindrning o'q kesimi qanday shakl?", "to'g'ri to'rtburchak", ["doira", "uchburchak", "trapetsiya"], ["O'q kesimi 2r \xD7 H to'g'ri to'rtburchak"]],
    ["Asosga parallel kesim silindrda qanday shakl beradi?", "asosga teng doira", ["kichikroq doira", "ellips", "to'g'ri to'rtburchak"], ["Parallel kesim asosga teng doira"]],
    ["Silindrning yon sirti yoyilmasi qanday shakl?", "to'g'ri to'rtburchak", ["doira", "sektor", "uchburchak"], ["Tomonlari 2\u03C0r va H"]],
    ["Teng tomonli silindr deb nimaga aytiladi?", "o'q kesimi kvadrat bo'lgan silindr", ["balandligi radiusga teng silindr", "asosi kvadrat silindr", "yasovchisi og'ma silindr"], ["H = 2r"]],
    ["Silindr yon sirti formulasi qaysi?", "S_yon = 2\u03C0rH", ["S_yon = \u03C0r\xB2H", "S_yon = \u03C0rH", "S_yon = 2\u03C0r\xB2"], ["Aylana uzunligi \xD7 balandlik"]],
    ["Silindr hajmi formulasi qaysi?", "V = \u03C0r\xB2H", ["V = 2\u03C0rH", "V = (1/3)\u03C0r\xB2H", "V = \u03C0rH"], ["Asos yuzi \xD7 balandlik"]],
    ["Silindr to'la sirti formulasi qaysi?", "S = 2\u03C0r(r + H)", ["S = 2\u03C0rH", "S = \u03C0r(r + H)", "S = 2\u03C0r\xB2H"], ["Yon sirt + 2 asos"]]
  ];
  G.t77 = function(L) {
    var k = pick(lv(L, [0, 1, 2, 3, 4, 10], [0, 1, 2, 3, 4, 5, 6, 10], [3, 4, 5, 6, 7, 8, 9, 10]));
    var r = R2(2, 9), h = R2(2, 12);
    if (k === 0) return piQ("Silindrning radiusi " + r + ", balandligi " + h + ". Yon sirtini toping (\u03C0 ko'paytmasi).", 2 * r * h, ["S_yon = 2\u03C0rH = 2\u03C0\xB7" + r + "\xB7" + h + " = " + 2 * r * h + "\u03C0"]);
    if (k === 1) return piQ("Silindrning radiusi " + r + ", balandligi " + h + ". Hajmini toping (\u03C0 ko'paytmasi).", r * r * h, ["V = \u03C0r\xB2H = \u03C0\xB7" + r * r + "\xB7" + h + " = " + r * r * h + "\u03C0"]);
    if (k === 2) return piQ("Silindrning radiusi " + r + ", balandligi " + h + ". To'la sirtini toping (\u03C0 ko'paytmasi).", 2 * r * (r + h), ["S = 2\u03C0r(r + H) = 2\u03C0\xB7" + r + "\xB7" + (r + h) + " = " + 2 * r * (r + h) + "\u03C0"]);
    if (k === 3) return numQ("Silindrning radiusi " + r + ", balandligi " + h + ". O'q kesimining yuzini toping.", 2 * r * h, ["O'q kesimi \u2014 to'g'ri to'rtburchak 2r \xD7 H", "S = " + 2 * r + "\xB7" + h + " = " + 2 * r * h]);
    if (k === 4) return numQ("Teng tomonli silindrning (o'q kesimi kvadrat) radiusi " + r + ". Balandligini toping.", 2 * r, ["O'q kesimi kvadrat \u2192 H = 2r = " + 2 * r]);
    if (k === 5) {
      var t = pick([[6, 8, 10], [8, 6, 10], [10, 24, 26], [12, 16, 20]]);
      return numQ("Silindr asosining diametri " + t[0] + ", balandligi " + t[1] + ". O'q kesimining diagonalini toping.", t[2], ["d\xB2 = " + t[0] + "\xB2 + " + t[1] + "\xB2 = " + t[2] * t[2], "d = " + t[2]]);
    }
    if (k === 6) {
      var c = R2(2, 9);
      return numQ("Silindr asosining aylana uzunligi " + 2 * c + "\u03C0, balandligi 5. Asosining radiusini toping.", c, ["C = 2\u03C0r \u2192 r = " + c]);
    }
    if (k === 7) return piQ("Silindr yon sirtining yoyilmasi to'g'ri to'rtburchak: bir tomoni " + h + ", ikkinchisi asos aylanasi uzunligi (r = " + r + "). To'rtburchak yuzini toping (\u03C0 ko'paytmasi).", 2 * r * h, ["Tomonlar: 2\u03C0\xB7" + r + " va " + h, "Yuz = " + 2 * r * h + "\u03C0"]);
    if (k === 8) {
      var vv = r * r * h;
      return numQ("Silindr hajmi " + vv + "\u03C0, radiusi " + r + ". Balandligini toping.", h, ["V = \u03C0r\xB2H \u2192 H = " + vv + "\u03C0/(\u03C0\xB7" + r * r + ") = " + h]);
    }
    if (k === 9) return piQ("Silindrning radiusi " + r + ", balandligi " + h + ". Faqat bitta asosining yuzini toping (\u03C0 ko'paytmasi).", r * r, ["S_asos = \u03C0r\xB2 = " + r * r + "\u03C0"]);
    return bank(T77);
  };
  var T78 = [
    ["Konusning o'q kesimi qanday shakl?", "teng yonli uchburchak", ["to'g'ri to'rtburchak", "doira", "teng tomonli uchburchak (doim)"], ["Yon tomonlari \u2014 yasovchilar"]],
    ["Konusning yasovchisi, radiusi va balandligi orasidagi bog'lanish qaysi?", "l\xB2 = r\xB2 + H\xB2", ["l = r + H", "l\xB2 = r\xB2 \u2212 H\xB2", "H\xB2 = r + l"], ["Pifagor teoremasi"]],
    ["Konus yon sirti yoyilmasi qanday shakl?", "doira sektori", ["to'g'ri to'rtburchak", "to'liq doira", "uchburchak"], ["Sektor radiusi = yasovchi l"]],
    ["Konus hajmi formulasi qaysi?", "V = (1/3)\u03C0r\xB2H", ["V = \u03C0r\xB2H", "V = (1/2)\u03C0r\xB2H", "V = (1/3)\u03C0rH"], ["Silindr hajmining uchdan biri"]],
    ["Konus yon sirti formulasi qaysi?", "S_yon = \u03C0rl", ["S_yon = 2\u03C0rl", "S_yon = \u03C0r\xB2", "S_yon = \u03C0rH"], ["\u03C0 \xD7 radius \xD7 yasovchi"]],
    ["Konus to'la sirti formulasi qaysi?", "S = \u03C0r(r + l)", ["S = \u03C0rl", "S = \u03C0r\xB2l", "S = 2\u03C0r(r + l)"], ["Yon sirt + asos"]],
    ["Asosga parallel kesim konusda qanday shakl beradi?", "kichik doira", ["ellips", "uchburchak", "asosga teng doira"], ["Kesim \u2014 asosdan kichik doira"]],
    ["Konusning barcha yasovchilari qanday?", "o'zaro teng", ["har xil", "parallel", "perpendikulyar"], ["To'g'ri doiraviy konusda yasovchilar teng"]]
  ];
  G.t78 = function(L) {
    var k = pick(lv(L, [0, 1, 2, 3, 9], [0, 1, 2, 3, 4, 5, 9], [2, 3, 4, 5, 6, 7, 8, 9]));
    var t = pick([[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13], [9, 12, 15], [12, 9, 15], [15, 8, 17], [8, 15, 17]]);
    var r = t[0], h = t[1], l = t[2];
    if (k === 0) return numQ("Konusning radiusi " + r + ", balandligi " + h + ". Yasovchisini toping.", l, ["l\xB2 = r\xB2 + H\xB2 = " + r * r + " + " + h * h + " = " + l * l, "l = " + l]);
    if (k === 1) return piQ("Konusning radiusi " + r + ", yasovchisi " + l + ". Yon sirtini toping (\u03C0 ko'paytmasi).", r * l, ["S_yon = \u03C0rl = \u03C0\xB7" + r + "\xB7" + l + " = " + r * l + "\u03C0"]);
    if (k === 2) return piQ("Konusning radiusi " + r + ", yasovchisi " + l + ". To'la sirtini toping (\u03C0 ko'paytmasi).", r * (r + l), ["S = \u03C0r(r + l) = \u03C0\xB7" + r + "\xB7" + (r + l) + " = " + r * (r + l) + "\u03C0"]);
    if (k === 3) {
      if (r * r * h % 3) return bank(T78);
      return piQ("Konusning radiusi " + r + ", balandligi " + h + ". Hajmini toping (\u03C0 ko'paytmasi).", r * r * h / 3, ["V = (1/3)\u03C0r\xB2H = (1/3)\u03C0\xB7" + r * r + "\xB7" + h + " = " + r * r * h / 3 + "\u03C0"]);
    }
    if (k === 4) return numQ("Konusning radiusi " + r + ", balandligi " + h + ". O'q kesimining yuzini toping.", r * h, ["O'q kesimi \u2014 asosi 2r = " + 2 * r + ", balandligi " + h + " bo'lgan uchburchak", "S = (1/2)\xB7" + 2 * r + "\xB7" + h + " = " + r * h]);
    if (k === 5) {
      var tt = pick([[3, 5, 216], [4, 5, 288], [6, 10, 216], [9, 15, 216], [12, 15, 288], [8, 10, 288]]);
      return numQ(
        "Konusning asosi radiusi " + tt[0] + ", yasovchisi " + tt[1] + ". Yon sirti yoyilmasidagi sektorning markaziy burchagini toping (gradusda).",
        tt[2],
        ["\u03B1 = 360\xB0\xB7r/l = 360\xB0\xB7" + tt[0] + "/" + tt[1] + " = " + tt[2] + "\xB0"]
      );
    }
    if (k === 6) {
      var rr = R2(2, 9);
      return numQ("Konus o'q kesimi teng tomonli uchburchak, asosi radiusi " + rr + ". Yasovchisini toping.", 2 * rr, ["Teng tomonli: yasovchi = asos diametri = 2r = " + 2 * rr]);
    }
    if (k === 7) {
      var h7 = pick([3, 6, 9]), r7 = R2(2, 6);
      return numQ("Konusning balandligi " + h7 + ", asos radiusi " + r7 + ". Hajmi nechta \u03C0 ga teng?", r7 * r7 * h7 / 3, ["V = (1/3)\u03C0r\xB2H = (1/3)\xB7" + r7 * r7 + "\xB7" + h7 + "\xB7\u03C0 = " + r7 * r7 * h7 / 3 + "\u03C0"]);
    }
    if (k === 8) {
      var R1 = pick([6, 8, 10]), r1 = pick([2, 3, 4]), hh = pick([3, 6]);
      var vol = hh * (R1 * R1 + R1 * r1 + r1 * r1) / 3;
      return piQ(
        "Kesik konusning asoslari radiuslari " + R1 + " va " + r1 + ", balandligi " + hh + ". Hajmini toping (\u03C0 ko'paytmasi). V = (\u03C0h/3)(R\xB2 + Rr + r\xB2)",
        vol,
        ["V = \u03C0\xB7" + hh + "/3\xB7(" + R1 * R1 + " + " + R1 * r1 + " + " + r1 * r1 + ") = " + vol + "\u03C0"]
      );
    }
    return bank(T78);
  };
  var T79 = [
    ["Sfera nima?", "fazoda markazdan bir xil uzoqlikdagi nuqtalar to'plami", ["fazodagi doira", "ichi to'la shar", "ikki aylana"], ["Sfera \u2014 shar sirti"]],
    ["Sharning har qanday tekislik bilan kesimi qanday shakl?", "doira", ["ellips", "to'g'ri to'rtburchak", "uchburchak"], ["Kesim doira bo'ladi"]],
    ["Sharning eng katta kesimi qaysi?", "markazdan o'tuvchi kesim (katta doira)", ["sirtga yaqin kesim", "markazdan uzoq kesim", "hammasi teng"], ["Markazdan o'tgan tekislik \u2014 katta doira"]],
    ["Shar va tekislik urinadi, agar markazdan tekislikkacha masofa d nimaga teng?", "d = R", ["d < R", "d > R", "d = 0"], ["d = R \u2014 urinish"]],
    ["Shar va tekislik kesishmaydi, agar:", "d > R", ["d < R", "d = R", "d = 0"], ["Masofa radiusdan katta"]],
    ["Urinma tekislik urinish nuqtasiga o'tkazilgan radiusga qanday?", "perpendikulyar", ["parallel", "teng", "og'ma"], ["Urinma tekislik radiusga perpendikulyar"]],
    ["Shar sirti (sfera yuzi) formulasi qaysi?", "S = 4\u03C0R\xB2", ["S = \u03C0R\xB2", "S = (4/3)\u03C0R\xB3", "S = 2\u03C0R\xB2"], ["Katta doira yuzining 4 barobari"]],
    ["Shar hajmi formulasi qaysi?", "V = (4/3)\u03C0R\xB3", ["V = 4\u03C0R\xB2", "V = \u03C0R\xB3", "V = (1/3)\u03C0R\xB3"], ["V = (4/3)\u03C0R\xB3"]]
  ];
  G.t79 = function(L) {
    var k = pick(lv(L, [0, 1, 2, 3, 8], [0, 1, 2, 3, 4, 5, 8], [3, 4, 5, 6, 7, 8]));
    var r = R2(2, 9);
    if (k === 0) return piQ("Sharning radiusi " + r + ". Sirtining yuzini toping (\u03C0 ko'paytmasi).", 4 * r * r, ["S = 4\u03C0R\xB2 = 4\u03C0\xB7" + r * r + " = " + 4 * r * r + "\u03C0"]);
    if (k === 1) {
      var rr = pick([3, 6, 9, 12]);
      return piQ("Sharning radiusi " + rr + ". Hajmini toping (\u03C0 ko'paytmasi).", 4 * rr * rr * rr / 3, ["V = (4/3)\u03C0R\xB3 = (4/3)\u03C0\xB7" + rr * rr * rr + " = " + 4 * rr * rr * rr / 3 + "\u03C0"]);
    }
    if (k === 2) {
      var d = R2(2, 9) * 2;
      return numQ("Sharning diametri " + d + ". Radiusini toping.", d / 2, ["R = d : 2 = " + d / 2]);
    }
    if (k === 3) {
      var t = pick([[5, 3, 4], [13, 5, 12], [10, 6, 8], [17, 8, 15], [25, 7, 24], [25, 15, 20]]);
      return numQ("Sharning radiusi " + t[0] + ". Markazdan " + t[1] + " masofadagi tekislik bilan kesimi \u2014 doira. Uning radiusini toping.", t[2], ["r\xB2 = R\xB2 \u2212 d\xB2 = " + t[0] * t[0] + " \u2212 " + t[1] * t[1] + " = " + t[2] * t[2], "r = " + t[2]]);
    }
    if (k === 4) {
      var Rr = R2(3, 10), dd = pick([Rr - 1, Rr, Rr + 1, Rr + 3]);
      var res = dd < Rr ? "doira bo'yicha kesadi" : dd === Rr ? "urinadi" : "kesishmaydi";
      return txtQ(
        "Sharning radiusi " + Rr + ". Markazdan tekislikkacha masofa " + dd + ". Tekislik shar bilan qanday joylashgan?",
        res,
        ["doira bo'yicha kesadi", "urinadi", "kesishmaydi"].filter(function(x) {
          return x !== res;
        }),
        ["d bilan R ni solishtiramiz: d = " + dd + ", R = " + Rr, "d < R \u2014 kesadi, d = R \u2014 urinadi, d > R \u2014 kesishmaydi"]
      );
    }
    if (k === 5) {
      var a = R2(2, 9) * 2;
      return numQ("Kubning qirrasi " + a + ". Unga ichki chizilgan sharning radiusini toping.", a / 2, ["Ichki chizilgan shar radiusi R = a/2 = " + a / 2]);
    }
    if (k === 6) {
      var rc = R2(2, 9);
      return numQ("Sharga tashqi chizilgan silindrning (o'q kesimi kvadrat) balandligi nechaga teng, agar shar radiusi " + rc + " bo'lsa?", 2 * rc, ["Silindr balandligi = shar diametri = 2R = " + 2 * rc]);
    }
    if (k === 7) {
      var rs = pick([3, 6, 9]);
      return numQ("Sharning sirt yuzi " + 4 * rs * rs + "\u03C0. Radiusini toping.", rs, ["4\u03C0R\xB2 = " + 4 * rs * rs + "\u03C0 \u2192 R\xB2 = " + rs * rs, "R = " + rs]);
    }
    if (k === 8) {
      var rb = R2(2, 8);
      return numQ("Sharni markazidan kesganda kesimning radiusi shar radiusiga teng. Shar radiusi " + rb + " bo'lsa, katta doiraning diametri nechaga teng?", 2 * rb, ["Katta doira radiusi = R = " + rb, "Diametr = " + 2 * rb]);
    }
    return bank(T79);
  };
  S.registerAll(G, {
    t71: "Uchburchak va uning xossalari",
    t72: "To'rtburchaklar va ularning xossalari",
    t73: "Aylana va doira",
    t74: "Muntazam ko'pburchaklar",
    t75: "Prizma va parallelepiped",
    t76: "Piramida",
    t77: "Silindr",
    t78: "Konus",
    t79: "Shar va sfera"
  });
})();

// ka-savollar-8.js
(function() {
  "use strict";
  var S = window.kaSavol;
  if (!S) return;
  var H = S.H, R2 = H.R, pick = H.pick, nearW = H.nearW, G = {};
  function uniq(a) {
    var s = {}, o = [];
    a.forEach(function(x) {
      x = String(x);
      if (!s[x]) {
        s[x] = 1;
        o.push(x);
      }
    });
    return o;
  }
  __name(uniq, "uniq");
  function numQ(q, a, steps) {
    var ws = nearW(a, 6, Math.max(2, Math.round(Math.abs(a) * 0.25))).filter(function(x) {
      return x !== a && (a <= 0 || x > 0);
    });
    return { q, a, hint: "son", w: ws.slice(0, 5), steps };
  }
  __name(numQ, "numQ");
  function txtQ(q, a, w, steps, hint) {
    return { q, a, hint: hint || "javob", type: "text", w: uniq(w).filter(function(x) {
      return x !== String(a);
    }).slice(0, 4), steps };
  }
  __name(txtQ, "txtQ");
  function bank(l) {
    var it = pick(l);
    return txtQ(it[0], it[1], it[2], it[3]);
  }
  __name(bank, "bank");
  function lv(L, a, b, c) {
    return L === 1 ? a : L === 2 ? b : c;
  }
  __name(lv, "lv");
  function rootQ(q, k, r, steps) {
    var f = /* @__PURE__ */ __name(function(x) {
      return (x === 1 ? "" : x) + "\u221A" + r;
    }, "f");
    var w = [k + 1, k - 1, 2 * k, k + 2, k * 2 + 1].filter(function(x) {
      return x > 0 && x !== k;
    });
    return txtQ(q, f(k), w.map(f), steps, "ildizli ifoda");
  }
  __name(rootQ, "rootQ");
  function pt(x, y) {
    return "(" + x + "; " + y + ")";
  }
  __name(pt, "pt");
  function pt3(x, y, z) {
    return "(" + x + "; " + y + "; " + z + ")";
  }
  __name(pt3, "pt3");
  function ptQ(q, x, y, steps) {
    var w = [pt(x + 1, y), pt(x, y + 1), pt(-x, y), pt(x, -y), pt(y, x)];
    return txtQ(q, pt(x, y), w, steps, "nuqta");
  }
  __name(ptQ, "ptQ");
  function pt3Q(q, x, y, z, steps) {
    var w = [pt3(x + 1, y, z), pt3(x, y + 1, z), pt3(x, y, z + 1), pt3(-x, y, z), pt3(y, x, z)];
    return txtQ(q, pt3(x, y, z), w, steps, "nuqta");
  }
  __name(pt3Q, "pt3Q");
  var T80 = [
    ["Qaysi to'rtburchakka tashqi aylana chizish mumkin?", "qarama-qarshi burchaklari yig'indisi 180\xB0 bo'lganiga", ["diagonallari perpendikulyar bo'lganiga", "faqat romb", "faqat trapetsiya"], ["Aylana ichiga chizilgan to'rtburchakda qarama-qarshi burchaklar yig'indisi 180\xB0"]],
    ["Qaysi to'rtburchakka ichki aylana chizish mumkin?", "qarama-qarshi tomonlari yig'indisi teng bo'lganiga", ["qarama-qarshi burchaklari yig'indisi 180\xB0 bo'lganiga", "diagonallari teng bo'lganiga", "faqat parallelogramm"], ["Tashqi to'rtburchakda a + c = b + d"]],
    ["Parallelogrammga qachon tashqi aylana chizish mumkin?", "to'g'ri to'rtburchak bo'lganda", ["romb bo'lganda", "har doim", "hech qachon"], ["Qarama-qarshi burchaklar teng va yig'indisi 180\xB0 \u2192 har biri 90\xB0"]],
    ["Parallelogrammga qachon ichki aylana chizish mumkin?", "romb bo'lganda", ["to'g'ri to'rtburchak bo'lganda", "har doim", "hech qachon"], ["a + a = b + b \u2192 a = b"]],
    ["Uchburchakka tashqi chizilgan aylana markazi qayerda?", "o'rta perpendikulyarlar kesishgan nuqtada", ["bissektrisalar kesishgan nuqtada", "medianalar kesishgan nuqtada", "balandliklar kesishgan nuqtada"], ["Tomonlarning o'rta perpendikulyarlari"]],
    ["Uchburchakka ichki chizilgan aylana markazi qayerda?", "bissektrisalar kesishgan nuqtada", ["o'rta perpendikulyarlar kesishgan nuqtada", "medianalar kesishgan nuqtada", "balandliklar kesishgan nuqtada"], ["Tomonlardan teng uzoqlikdagi nuqta"]],
    ["Tomoni a bo'lgan kvadrat ichki va tashqi aylanalarining radiuslari nisbati R : r?", "\u221A2 : 1", ["2 : 1", "1 : 2", "\u221A3 : 1"], ["R = a\u221A2/2, r = a/2"]],
    ["Muntazam uchburchakda R : r nisbati qanday?", "2 : 1", ["3 : 1", "\u221A2 : 1", "1 : 1"], ["R = a\u221A3/3, r = a\u221A3/6"]]
  ];
  G.t80 = function(L) {
    var k = pick(lv(L, [0, 1, 2, 3, 10], [0, 1, 2, 3, 4, 5, 6, 10], [3, 4, 5, 6, 7, 8, 9, 10]));
    if (k === 0) {
      var t = pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [6, 8, 10]]);
      return numQ("Katetlari " + t[0] + " va " + t[1] + " bo'lgan to'g'ri burchakli uchburchakka tashqi chizilgan aylana radiusini toping.", t[2] / 2, ["Gipotenuza = " + t[2] + " \u2014 aylana diametri", "R = " + t[2] + "/2 = " + t[2] / 2]);
    }
    if (k === 1) {
      var t1 = pick([[3, 4, 5, 1], [5, 12, 13, 2], [8, 15, 17, 3], [6, 8, 10, 2]]);
      return numQ("Katetlari " + t1[0] + " va " + t1[1] + " bo'lgan to'g'ri burchakli uchburchakka ichki chizilgan aylana radiusini toping.", t1[3], ["r = (a + b \u2212 c)/2 = (" + t1[0] + " + " + t1[1] + " \u2212 " + t1[2] + ")/2 = " + t1[3]]);
    }
    if (k === 2) {
      var a = R2(2, 10) * 2;
      return numQ("Tomoni " + a + " bo'lgan kvadratga ichki chizilgan aylana radiusini toping.", a / 2, ["r = a/2 = " + a / 2]);
    }
    if (k === 3) {
      var s = R2(2, 9);
      return rootQ("Tomoni " + s + " bo'lgan kvadratga tashqi chizilgan aylana radiusi R = a\u221A2/2. Diagonalini toping.", s, 2, ["d = a\u221A2 = " + s + "\u221A2"]);
    }
    if (k === 4) {
      var A = R2(3, 9), B = R2(4, 10), C2 = R2(3, 9), D = A + C2 - B;
      if (D <= 0) return bank(T80);
      return numQ("To'rtburchakka aylana ichki chizilgan. Ketma-ket tomonlari " + A + ", " + B + ", " + C2 + " bo'lsa, to'rtinchi tomonini toping.", D, [A + " + " + C2 + " = " + B + " + x", "x = " + D]);
    }
    if (k === 5) {
      var ang = pick([70, 80, 95, 100, 110, 65]);
      return numQ("Aylanaga ichki chizilgan to'rtburchakning bir burchagi " + ang + "\xB0. Qarama-qarshi burchagini toping.", 180 - ang, ["Yig'indi 180\xB0", "180\xB0 \u2212 " + ang + "\xB0 = " + (180 - ang) + "\xB0"]);
    }
    if (k === 6) {
      var m = R2(2, 9);
      return numQ("Teng yonli trapetsiya aylanaga ichki chizilgan va o'rta chizig'i " + m + ". Ichki aylana ham mavjud, yon tomoni nechaga teng?", m, ["Ichki aylana: asoslar yig'indisi = yon tomonlar yig'indisi", "2m = 2c \u2192 c = m = " + m]);
    }
    if (k === 7) {
      var a7 = pick([6, 12, 18, 24]);
      return rootQ("Tomoni " + a7 + " bo'lgan teng tomonli uchburchakka tashqi chizilgan aylana radiusini toping.", a7 / 3, 3, ["R = a\u221A3/3 = " + a7 + "\u221A3/3 = " + a7 / 3 + "\u221A3"]);
    }
    if (k === 8) {
      var r8 = R2(2, 9);
      return numQ("Radiusi " + r8 + " bo'lgan aylanaga tashqi chizilgan kvadratning tomonini toping.", 2 * r8, ["a = 2r = " + 2 * r8]);
    }
    if (k === 9) {
      var R9 = R2(2, 9);
      return numQ("Radiusi " + R9 + " bo'lgan aylanaga ichki chizilgan kvadratning yuzini toping.", 2 * R9 * R9, ["d = 2R = " + 2 * R9, "S = d\xB2/2 = " + 4 * R9 * R9 + "/2 = " + 2 * R9 * R9]);
    }
    if (k === 10) {
      var tr = pick([[3, 4, 5, 1], [6, 8, 10, 2], [5, 12, 13, 2], [9, 12, 15, 3], [8, 15, 17, 3], [13, 14, 15, 4], [12, 16, 20, 4], [7, 24, 25, 3]]), p = (tr[0] + tr[1] + tr[2]) / 2, r = tr[3];
      return numQ("Uchburchakning tomonlari " + tr[0] + ", " + tr[1] + ", " + tr[2] + " (perimetri " + 2 * p + "), unga ichki chizilgan aylana radiusi r = " + r + ". Uchburchak yuzini toping (S = p\xB7r).", p * r, ["Yarim perimetr p = " + 2 * p + "/2 = " + p, "S = p\xB7r = " + p + "\xB7" + r + " = " + p * r]);
    }
    return bank(T80);
  };
  var T81 = [
    ["Kubga ichki chizilgan sharning radiusi qirraga qanday?", "r = a/2", ["r = a", "r = a\u221A3/2", "r = a\u221A2/2"], ["Shar kubning yoqlariga urinadi"]],
    ["Kubga tashqi chizilgan sharning radiusi qirraga qanday?", "R = a\u221A3/2", ["R = a/2", "R = a\u221A2/2", "R = a"], ["Shar diametri kubning fazoviy diagonali"]],
    ["Sharga tashqi chizilgan silindrning o'q kesimi qanday shakl?", "kvadrat", ["to'g'ri to'rtburchak (kvadrat emas)", "doira", "uchburchak"], ["H = 2R"]],
    ["Konusga ichki chizilgan sharning markazi qayerda?", "konus balandligida", ["asosda", "uchda", "konus tashqarisida"], ["O'q kesimida ichki aylana markazi"]],
    ["Piramidaga tashqi shar chizish uchun asos qanday bo'lishi kerak?", "asosiga tashqi aylana chizish mumkin bo'lishi kerak", ["asos kvadrat bo'lishi kerak", "asos uchburchak emas", "shart yo'q"], ["Asos atrofida aylana bo'lishi shart"]],
    ["Prizmaga tashqi shar chizish uchun u qanday bo'lishi kerak?", "to'g'ri prizma, asosiga aylana chizish mumkin", ["istalgan prizma", "og'ma prizma", "asosi trapetsiya, og'ma"], ["To'g'ri prizma va asosi aylanaga chizilgan ko'pburchak"]]
  ];
  G.t81 = function(L) {
    var k = pick(lv(L, [0, 1, 2, 3, 9], [0, 1, 2, 3, 4, 5, 9], [3, 4, 5, 6, 7, 8, 9]));
    if (k === 0) {
      var a = R2(2, 10) * 2;
      return numQ("Qirrasi " + a + " bo'lgan kubga ichki chizilgan sharning radiusini toping.", a / 2, ["r = a/2 = " + a / 2]);
    }
    if (k === 1) {
      var a1 = R2(2, 9) * 2;
      return rootQ("Qirrasi " + a1 + " bo'lgan kubga tashqi chizilgan sharning radiusini toping.", a1 / 2, 3, ["R = a\u221A3/2 = " + a1 / 2 + "\u221A3"]);
    }
    if (k === 2) {
      var r = R2(2, 9);
      return numQ("Radiusi " + r + " bo'lgan sharga tashqi chizilgan silindrning balandligini toping.", 2 * r, ["H = 2R = " + 2 * r]);
    }
    if (k === 3) {
      var r3 = R2(2, 9);
      return numQ("Radiusi " + r3 + " bo'lgan sharga tashqi chizilgan kubning qirrasini toping.", 2 * r3, ["a = 2r = " + 2 * r3]);
    }
    if (k === 4) {
      var r4 = R2(2, 9), h = R2(2, 10);
      return numQ("Sharga tashqi chizilgan silindr: shar radiusi " + r4 + ". Silindr asosining radiusi nechaga teng?", r4, ["Silindr asosi radiusi = R = " + r4]);
    }
    if (k === 5) {
      var a5 = R2(2, 9);
      return numQ("Qirrasi " + 2 * a5 + " bo'lgan kubga ichki chizilgan sharning radiusini toping.", a5, ["Ichki chizilgan shar kub yoqlariga urinadi \u2192 diametri = qirra", "R = a/2 = " + 2 * a5 + "/2 = " + a5]);
    }
    if (k === 6) {
      var t = pick([[3, 4, 5], [5, 12, 13], [6, 8, 10]]);
      return numQ("Konus o'q kesimi uchburchakka ichki aylana: asos radiusi " + t[0] + ", balandligi " + t[1] + ". Yasovchisini toping.", t[2], ["l\xB2 = " + t[0] + "\xB2 + " + t[1] + "\xB2 = " + t[2] * t[2], "l = " + t[2]]);
    }
    if (k === 7) {
      var t7 = pick([[3, 4, 5], [6, 8, 10], [9, 12, 15], [12, 9, 15], [12, 16, 20], [15, 20, 25], [8, 15, 17]]), S7 = t7[0] * t7[1], p7 = t7[0] + t7[2];
      return numQ("Konus: asos radiusi " + t7[0] + ", balandligi " + t7[1] + ", yasovchisi " + t7[2] + ". O'q kesimidagi uchburchakka ichki chizilgan aylana radiusi r = S/p ni toping (shu konusga ichki chizilgan shar radiusi).", S7 / p7, ["O'q kesimi: asosi " + 2 * t7[0] + ", yon tomonlari " + t7[2] + ", balandligi " + t7[1], "S = \xBD\xB7" + 2 * t7[0] + "\xB7" + t7[1] + " = " + S7, "p = (" + t7[2] + " + " + t7[2] + " + " + 2 * t7[0] + ")/2 = " + p7, "r = S/p = " + S7 + "/" + p7 + " = " + S7 / p7]);
    }
    if (k === 8) {
      var s = R2(2, 6);
      return rootQ("Muntazam tetraedr qirrasi " + 3 * s + ". Balandligini toping (H = a\u221A6/3).", s, 6, ["H = " + 3 * s + "\u221A6/3 = " + s + "\u221A6"]);
    }
    if (k === 9) {
      var d = R2(2, 9) * 2;
      return numQ("Sharning diametri " + d + ". Unga ichki chizilgan kubning fazoviy diagonali necha?", d, ["Kub fazoviy diagonali = shar diametri = " + d]);
    }
    return bank(T81);
  };
  var T82 = [
    ["(x; y) nuqtaning x o'qiga nisbatan simmetrik nuqtasi?", "(x; \u2212y)", ["(\u2212x; y)", "(\u2212x; \u2212y)", "(y; x)"], ["Absissa saqlanadi, ordinata ishorasi o'zgaradi"]],
    ["(x; y) nuqtaning y o'qiga nisbatan simmetrik nuqtasi?", "(\u2212x; y)", ["(x; \u2212y)", "(\u2212x; \u2212y)", "(y; x)"], ["Ordinata saqlanadi"]],
    ["(x; y) nuqtaning koordinata boshiga nisbatan simmetrik nuqtasi?", "(\u2212x; \u2212y)", ["(x; \u2212y)", "(\u2212x; y)", "(y; x)"], ["Ikkala ishora o'zgaradi"]],
    ["Qaysi chorakda absissa manfiy, ordinata musbat?", "II chorak", ["I chorak", "III chorak", "IV chorak"], ["x < 0, y > 0"]],
    ["Qaysi chorakda ikkala koordinata manfiy?", "III chorak", ["I chorak", "II chorak", "IV chorak"], ["x < 0, y < 0"]],
    ["Ox o'qida yotuvchi nuqtaning ordinatasi nimaga teng?", "0", ["1", "\u22121", "absissasiga"], ["y = 0"]]
  ];
  G.t82 = function(L) {
    var k = pick(lv(L, [0, 1, 2, 3, 10], [0, 1, 2, 3, 4, 5, 10], [3, 4, 5, 6, 7, 8, 9, 10]));
    var x1 = R2(-6, 6), y1 = R2(-6, 6), x2 = R2(-6, 6), y2 = R2(-6, 6);
    if (k === 0) {
      if (x1 === x2 && y1 === y2) x2++;
      var d2 = (x2 - x1) * (x2 - x1) + (y2 - y1) * (y2 - y1);
      var t = pick([[0, 3, 4, 5], [0, 5, 12, 13], [0, 6, 8, 10]]);
      return numQ("A(" + x1 + "; " + y1 + ") va B(" + (x1 + t[1]) + "; " + (y1 + t[2]) + ") nuqtalar orasidagi masofani toping.", t[3], ["d\xB2 = " + t[1] + "\xB2 + " + t[2] + "\xB2 = " + t[3] * t[3], "d = " + t[3]]);
    }
    if (k === 1) {
      var a = R2(-6, 6), b = R2(-6, 6), c = R2(-6, 6), d = R2(-6, 6);
      return ptQ("A(" + 2 * a + "; " + 2 * b + ") va B(" + 2 * c + "; " + 2 * d + ") kesma o'rtasining koordinatalarini toping.", a + c, b + d, ["x = (" + 2 * a + " + " + 2 * c + ")/2 = " + (a + c), "y = (" + 2 * b + " + " + 2 * d + ")/2 = " + (b + d)]);
    }
    if (k === 2) {
      return ptQ("(" + x1 + "; " + y1 + ") nuqtaning Ox o'qiga nisbatan simmetrik nuqtasini toping.", x1, -y1, ["Ordinata ishorasi o'zgaradi"]);
    }
    if (k === 3) {
      return ptQ("(" + x1 + "; " + y1 + ") nuqtaning koordinata boshiga nisbatan simmetrik nuqtasini toping.", -x1, -y1, ["Ikkala koordinata ishorasi o'zgaradi"]);
    }
    if (k === 4) {
      var t4 = pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17]]);
      return numQ("Koordinata boshidan (" + t4[0] + "; " + t4[1] + ") nuqtagacha masofani toping.", t4[2], ["d = \u221A(" + t4[0] + "\xB2 + " + t4[1] + "\xB2) = \u221A" + t4[2] * t4[2] + " = " + t4[2]]);
    }
    if (k === 5) {
      var m = R2(1, 6), n = R2(1, 6);
      return numQ("To'g'ri to'rtburchak uchlari (0; 0), (" + m + "; 0), (" + m + "; " + n + "), (0; " + n + "). Yuzini toping.", m * n, ["S = " + m + "\xB7" + n + " = " + m * n]);
    }
    if (k === 6) {
      var b = R2(2, 9), h = R2(2, 8);
      return numQ("Uchburchak uchlari (0; 0), (" + b + "; 0), (" + R2(0, b) + "; " + h + "). Yuzini toping (asos Ox da).", b * h / 2, ["S = \xBD\xB7" + b + "\xB7" + h + " = " + b * h / 2]);
    }
    if (k === 7) {
      var kk = R2(1, 4), bb = R2(-5, 5), xx = R2(1, 5);
      return numQ("y = " + (kk === 1 ? "" : kk) + "x " + (bb < 0 ? "\u2212 " + -bb : "+ " + bb) + " to'g'ri chiziqda x = " + xx + " bo'lganda y ni toping.", kk * xx + bb, ["y = " + (kk === 1 ? "" : kk + "\xB7") + xx + " " + (bb < 0 ? "\u2212 " + -bb : "+ " + bb) + " = " + (kk * xx + bb)]);
    }
    if (k === 8) {
      var r = R2(2, 8);
      return numQ("Markazi (0; 0), radiusi " + r + " bo'lgan aylana tenglamasi x\xB2 + y\xB2 = r\xB2. r\xB2 ni toping.", r * r, ["r\xB2 = " + r + "\xB2 = " + r * r]);
    }
    if (k === 9) {
      var a9 = R2(1, 5), b9 = R2(1, 5), r9 = R2(2, 6);
      return numQ("(x \u2212 " + a9 + ")\xB2 + (y \u2212 " + b9 + ")\xB2 = " + r9 * r9 + " aylananing radiusini toping.", r9, ["r\xB2 = " + r9 * r9 + " \u2192 r = " + r9]);
    }
    if (k === 10) {
      var kq = R2(1, 5), m0 = R2(-4, 4);
      return numQ("y = " + kq + "x " + (m0 < 0 ? "\u2212 " + -m0 : "+ " + m0) + " to'g'ri chiziqning Oy o'qi bilan kesishish nuqtasi ordinatasini toping.", m0, ["x = 0 da y = " + m0]);
    }
    return bank(T82);
  };
  var T83 = [
    ["Vektor nima?", "yo'nalishli kesma", ["faqat uzunlik", "faqat yo'nalish", "nuqta"], ["Uzunligi va yo'nalishi bor"]],
    ["Ikki vektor kollinear bo'lsa, ular qanday?", "bir to'g'ri chiziqda yoki parallel", ["perpendikulyar", "teng uzunlikli", "har doim teng"], ["a = k\xB7b"]],
    ["Perpendikulyar vektorlarning skalyar ko'paytmasi nimaga teng?", "0", ["1", "\u22121", "ularning uzunliklari ko'paytmasiga"], ["cos 90\xB0 = 0"]],
    ["a\xB7b = |a||b|cos \u03C6 da \u03C6 nima?", "vektorlar orasidagi burchak", ["a ning burchagi", "b ning burchagi", "yig'indi burchagi"], ["Skalyar ko'paytma ta'rifi"]]
  ];
  G.t83 = function(L) {
    var k = pick(lv(L, [0, 1, 2, 3, 9], [0, 1, 2, 3, 4, 5, 9], [3, 4, 5, 6, 7, 8, 9]));
    var ax = R2(-5, 5), ay = R2(-5, 5), bx = R2(-5, 5), by = R2(-5, 5);
    if (k === 0) return ptQ("a(" + ax + "; " + ay + ") va b(" + bx + "; " + by + ") vektorlar yig'indisini toping.", ax + bx, ay + by, ["Mos koordinatalar qo'shiladi"]);
    if (k === 1) return ptQ("a(" + ax + "; " + ay + ") va b(" + bx + "; " + by + ") vektorlar ayirmasi a \u2212 b ni toping.", ax - bx, ay - by, ["Mos koordinatalar ayriladi"]);
    if (k === 2) {
      var c = R2(2, 5);
      return ptQ(c + "\xB7a vektor, a(" + ax + "; " + ay + "). Koordinatalarini toping.", c * ax, c * ay, ["Har koordinata " + c + " ga ko'paytiriladi"]);
    }
    if (k === 3) {
      var A = [R2(-5, 5), R2(-5, 5)], B = [R2(-5, 5), R2(-5, 5)];
      return ptQ("A(" + A[0] + "; " + A[1] + "), B(" + B[0] + "; " + B[1] + "). AB vektor koordinatalarini toping.", B[0] - A[0], B[1] - A[1], ["AB = B \u2212 A"]);
    }
    if (k === 4) {
      var t = pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17]]);
      return numQ("a(" + t[0] + "; " + t[1] + ") vektor uzunligini toping.", t[2], ["|a| = \u221A(" + t[0] + "\xB2 + " + t[1] + "\xB2) = " + t[2]]);
    }
    if (k === 5) return numQ("a(" + ax + "; " + ay + ") va b(" + bx + "; " + by + ") vektorlarning skalyar ko'paytmasini toping.", ax * bx + ay * by, ["a\xB7b = " + ax + "\xB7" + bx + " + " + ay + "\xB7" + by + " = " + (ax * bx + ay * by)]);
    if (k === 6) {
      var p = R2(1, 6), q = R2(1, 6);
      return numQ("a(" + p + "; " + q + ") va b(" + -q + "; " + p + ") vektorlar orasidagi burchak necha gradus?", 90, ["a\xB7b = " + -p * q + " + " + p * q + " = 0", "Demak, burchak 90\xB0"]);
    }
    if (k === 7) {
      var c7 = R2(2, 4), y7 = R2(2, 5);
      return numQ("a(x; " + 2 * y7 + ") va b(3; " + 3 * y7 + ") kollinear. x ni toping.", 2, ["x/3 = " + 2 * y7 + "/" + 3 * y7 + " = 2/3", "x = 2"]);
    }
    if (k === 8) {
      var u = R2(1, 7);
      return numQ("a(" + u + "; " + (u + 1) + ") va b(" + (u + 1) + "; " + -u + ") ning skalyar ko'paytmasi nimaga teng?", 0, ["a\xB7b = " + u * (u + 1) + " \u2212 " + u * (u + 1) + " = 0"]);
    }
    if (k === 9) {
      var A9 = [R2(-5, 5), R2(-5, 5)], B9 = [R2(-5, 5), R2(-5, 5)];
      if (A9[0] === B9[0] && A9[1] === B9[1]) B9[0] += 3;
      return numQ("A(" + A9[0] + "; " + A9[1] + ") va B(" + B9[0] + "; " + B9[1] + ") bo'lsa, |AB|\xB2 ni toping.", Math.pow(B9[0] - A9[0], 2) + Math.pow(B9[1] - A9[1], 2), ["AB(" + (B9[0] - A9[0]) + "; " + (B9[1] - A9[1]) + ")", "|AB|\xB2 = " + (Math.pow(B9[0] - A9[0], 2) + Math.pow(B9[1] - A9[1], 2))]);
    }
    return bank(T83);
  };
  var T84 = [
    ["Fazoda nuqta nechta koordinatali?", "3 ta (x; y; z)", ["2 ta", "4 ta", "1 ta"], ["Absissa, ordinata, applikata"]],
    ["Koordinata tekisliklari soni nechta?", "3 ta (Oxy, Oxz, Oyz)", ["2 ta", "4 ta", "6 ta"], ["Uch juft o'q \u2014 uch tekislik"]],
    ["Oxy tekisligida yotuvchi nuqtaning applikatasi?", "0", ["1", "x ga teng", "y ga teng"], ["z = 0"]],
    ["(x; y; z) nuqtaning Oxy tekisligiga nisbatan simmetrik nuqtasi?", "(x; y; \u2212z)", ["(\u2212x; y; z)", "(x; \u2212y; z)", "(\u2212x; \u2212y; \u2212z)"], ["Applikata ishorasi o'zgaradi"]]
  ];
  G.t84 = function(L) {
    var k = pick(lv(L, [0, 1, 2, 3, 9], [0, 1, 2, 3, 4, 5, 9], [3, 4, 5, 6, 7, 8, 9]));
    var a = [R2(-4, 4), R2(-4, 4), R2(-4, 4)], b = [R2(-4, 4), R2(-4, 4), R2(-4, 4)];
    if (k === 0) return pt3Q("A(" + a.join("; ") + ") va B(" + b.join("; ") + "). AB vektor koordinatalarini toping.", b[0] - a[0], b[1] - a[1], b[2] - a[2], ["AB = B \u2212 A"]);
    if (k === 1) return pt3Q("a(" + a.join("; ") + ") va b(" + b.join("; ") + ") vektorlar yig'indisini toping.", a[0] + b[0], a[1] + b[1], a[2] + b[2], ["Mos koordinatalar qo'shiladi"]);
    if (k === 2) {
      var A = [R2(-3, 3) * 2, R2(-3, 3) * 2, R2(-3, 3) * 2], B = [R2(-3, 3) * 2, R2(-3, 3) * 2, R2(-3, 3) * 2];
      return pt3Q("A(" + A.join("; ") + ") va B(" + B.join("; ") + ") kesma o'rtasini toping.", (A[0] + B[0]) / 2, (A[1] + B[1]) / 2, (A[2] + B[2]) / 2, ["Har koordinataning o'rta arifmetigi"]);
    }
    if (k === 3) return pt3Q("(" + a.join("; ") + ") nuqtaning Oxy tekisligiga nisbatan simmetrik nuqtasini toping.", a[0], a[1], -a[2], ["z ishorasi o'zgaradi"]);
    if (k === 4) {
      var t = pick([[1, 2, 2, 3], [2, 3, 6, 7], [2, 4, 4, 6], [3, 4, 12, 13], [2, 10, 11, 15], [4, 4, 7, 9]]);
      return numQ("a(" + t[0] + "; " + t[1] + "; " + t[2] + ") vektor uzunligini toping.", t[3], ["|a| = \u221A(" + t[0] * t[0] + " + " + t[1] * t[1] + " + " + t[2] * t[2] + ") = " + t[3]]);
    }
    if (k === 5) return numQ("a(" + a.join("; ") + ") va b(" + b.join("; ") + ") skalyar ko'paytmasini toping.", a[0] * b[0] + a[1] * b[1] + a[2] * b[2], ["a\xB7b = " + a[0] * b[0] + " + " + a[1] * b[1] + " + " + a[2] * b[2] + " = " + (a[0] * b[0] + a[1] * b[1] + a[2] * b[2])]);
    if (k === 6) {
      var t6 = pick([[1, 2, 2, 3], [2, 3, 6, 7], [2, 4, 4, 6], [3, 4, 12, 13]]);
      var P2 = [R2(-3, 3), R2(-3, 3), R2(-3, 3)];
      return numQ("A(" + P2.join("; ") + ") va B(" + (P2[0] + t6[0]) + "; " + (P2[1] + t6[1]) + "; " + (P2[2] + t6[2]) + ") nuqtalar orasidagi masofani toping.", t6[3], ["AB(" + t6[0] + "; " + t6[1] + "; " + t6[2] + ")", "d = " + t6[3]]);
    }
    if (k === 7) {
      var p = R2(1, 5), q = R2(1, 5);
      return numQ("a(" + p + "; " + q + "; 0) va b(" + -q + "; " + p + "; 7) vektorlar orasidagi burchakni toping (gradusda).", 90, ["a\xB7b = " + -p * q + " + " + p * q + " + 0 = 0", "Burchak 90\xB0"]);
    }
    if (k === 8) {
      var m = R2(2, 6);
      return numQ("a(1; 2; 3) va b(2; 4; m) kollinear. m ni toping.", 6, ["b = 2a \u2192 m = 6"]);
    }
    if (k === 9) {
      var x = R2(1, 6), y = R2(1, 6), z = R2(1, 6);
      return numQ("Qirralari " + x + ", " + y + ", " + z + " bo'lgan to'g'ri burchakli parallelepipedning bir uchi koordinata boshida, qirralari o'qlar bo'ylab. Qarama-qarshi uchining koordinatalari yig'indisini toping.", x + y + z, ["Uch: (" + x + "; " + y + "; " + z + ")", "Yig'indi: " + (x + y + z)]);
    }
    return bank(T84);
  };
  S.registerAll(G, { t80: "Ichki va tashqi chizilgan shakllar", t81: "Jismlar kombinatsiyasi (ichki/tashqi shar, silindr, konus)", t82: "Dekart koordinatalari (tekislikda)", t83: "Vektorlar (tekislikda)", t84: "Fazoda koordinatalar va vektorlar" });
})();

// ka-savollar-9.js
(function() {
  "use strict";
  var S = window.kaSavol;
  if (!S) return;
  var H = S.H, R2 = H.R, pick = H.pick, nearW = H.nearW, G = {};
  function uniq(a) {
    var s = {}, o = [];
    a.forEach(function(x) {
      x = String(x);
      if (!s[x]) {
        s[x] = 1;
        o.push(x);
      }
    });
    return o;
  }
  __name(uniq, "uniq");
  function numQ(q, a, steps) {
    var ws = nearW(a, 4, Math.max(2, Math.round(Math.abs(a) * 0.25))).filter(function(x) {
      return x !== a && x > 0;
    });
    return { q, a, hint: "son", w: ws.slice(0, 5), steps };
  }
  __name(numQ, "numQ");
  function txtQ(q, a, w, steps) {
    return { q, a, hint: "javob", type: "text", w: uniq(w).filter(function(x) {
      return x !== String(a);
    }).slice(0, 4), steps };
  }
  __name(txtQ, "txtQ");
  function bank(l) {
    var it = pick(l);
    return txtQ(it[0], it[1], it[2], it[3]);
  }
  __name(bank, "bank");
  function lv(L, a, b, c) {
    return L === 1 ? a : L === 2 ? b : c;
  }
  __name(lv, "lv");
  function rootQ(q, k, r, steps) {
    var f = /* @__PURE__ */ __name(function(x) {
      return (x === 1 ? "" : x) + "\u221A" + r;
    }, "f");
    var w = [k + 1, k - 1, 2 * k, k + 2].filter(function(x) {
      return x > 0 && x !== k;
    });
    return txtQ(q, f(k), w.map(f), steps);
  }
  __name(rootQ, "rootQ");
  var T85 = [
    ["Sinuslar teoremasi qaysi?", "a/sinA = b/sinB = c/sinC = 2R", ["a\xB2 = b\xB2 + c\xB2", "a = b\xB7c\xB7sinA", "a/sinA = b\xB7sinB"], ["Tomon / qarshisidagi burchak sinusi = 2R"]],
    ["Kosinuslar teoremasi qaysi?", "a\xB2 = b\xB2 + c\xB2 \u2212 2bc\xB7cosA", ["a\xB2 = b\xB2 + c\xB2", "a = b + c \u2212 2bc\xB7cosA", "a\xB2 = b\xB2 \u2212 c\xB2 + 2bc\xB7cosA"], ["Pifagor teoremasining umumlashmasi"]],
    ["A = 90\xB0 bo'lsa kosinuslar teoremasi nimaga aylanadi?", "Pifagor teoremasiga", ["sinuslar teoremasiga", "a = b + c", "a\xB2 = 2bc"], ["cos90\xB0 = 0"]],
    ["Uchburchak yuzi S = \xBD\xB7b\xB7c\xB7sinA da A nima?", "b va c tomonlar orasidagi burchak", ["a tomon qarshisidagi tashqi burchak", "b qarshisidagi burchak", "c qarshisidagi burchak"], ["Ikki tomon va ular orasidagi burchak"]]
  ];
  G.t85 = function(L) {
    var k = pick(lv(L, [0, 1, 2, 3, 8], [0, 1, 2, 3, 4, 5, 8], [3, 4, 5, 6, 7, 8]));
    if (k === 0) {
      var t = pick([[30, 2], [150, 2]]);
      var R1 = R2(2, 9);
      return numQ("Uchburchakda a = " + R1 + ", A = 30\xB0. Tashqi chizilgan aylana radiusini toping (a/sinA = 2R).", R1, ["sin30\xB0 = 1/2", "2R = " + R1 + " : 1/2 = " + 2 * R1, "R = " + R1]);
    }
    if (k === 1) {
      var b = R2(2, 9) * 2;
      return numQ("Uchburchakda b = " + b + ", B = 30\xB0, A = 90\xB0. a ni toping (sinuslar teoremasi).", 2 * b, ["a/sin90\xB0 = b/sin30\xB0", "a = " + b + " / (1/2) = " + 2 * b]);
    }
    if (k === 2) {
      var t2 = pick([[3, 4], [6, 8], [5, 12]]);
      var c2 = Math.sqrt(t2[0] * t2[0] + t2[1] * t2[1]);
      return numQ("Uchburchakda b = " + t2[0] + ", c = " + t2[1] + ", A = 90\xB0. a ni toping (kosinuslar teoremasi).", c2, ["a\xB2 = b\xB2 + c\xB2 \u2212 2bc\xB7cos90\xB0 = " + (t2[0] * t2[0] + t2[1] * t2[1]), "a = " + c2]);
    }
    if (k === 3) {
      var b3 = R2(2, 8) * 2, c3 = R2(2, 9);
      return numQ("Uchburchakda b = " + b3 + ", c = " + c3 + ", A = 30\xB0. Yuzini toping (S = \xBDbc\xB7sinA).", b3 * c3 / 4, ["S = \xBD\xB7" + b3 + "\xB7" + c3 + "\xB7\xBD = " + b3 * c3 / 4]);
    }
    if (k === 4) {
      var b4 = R2(2, 8), c4 = b4 + R2(1, 5);
      return numQ("Uchburchakda b = " + b4 + ", c = " + c4 + ", A = 60\xB0. a\xB2 ni toping.", b4 * b4 + c4 * c4 - b4 * c4, ["a\xB2 = b\xB2 + c\xB2 \u2212 2bc\xB7cos60\xB0 = " + b4 * b4 + " + " + c4 * c4 + " \u2212 " + b4 * c4]);
    }
    if (k === 5) {
      var b5 = R2(2, 9) * 2;
      return rootQ("Uchburchakda b = c = " + b5 + ", A = 120\xB0. a ni toping (kosinuslar teoremasi).", b5, 3, ["a\xB2 = 2b\xB2 \u2212 2b\xB2\xB7(\u2212\xBD) = 3b\xB2", "a = b\u221A3 = " + b5 + "\u221A3"]);
    }
    if (k === 6) {
      var a6 = R2(2, 6) * 2;
      return rootQ("Uchburchakda a = " + a6 + ", A = 45\xB0, B = 60\xB0. b ni toping. (b = a\xB7sinB/sinA)", a6 / 2 * 1, 6, ["b = " + a6 + "\xB7(\u221A3/2)/(\u221A2/2) = " + a6 + "\u221A3/\u221A2 = " + a6 / 2 + "\u221A6"]);
    }
    if (k === 7) {
      var a7 = R2(2, 8);
      return numQ("Uchburchakda A = 30\xB0, B = 45\xB0. C burchakni toping (gradusda).", 105, ["C = 180\xB0 \u2212 30\xB0 \u2212 45\xB0 = 105\xB0"]);
    }
    if (k === 8) {
      var s = R2(1, 4) * 3;
      return numQ("Uchburchakning burchaklari 30\xB0, 60\xB0, 90\xB0, kichik katet " + s + ". Gipotenuzasini toping.", 2 * s, ["30\xB0 qarshisidagi katet \u2014 gipotenuzaning yarmi", "c = 2\xB7" + s + " = " + 2 * s]);
    }
    return bank(T85);
  };
  var T86 = [
    ["Uchburchaklar o'xshash bo'lsa, tomonlari qanday?", "proporsional", ["teng", "perpendikulyar", "parallel"], ["Nisbat o'xshashlik koeffitsiyenti k"]],
    ["O'xshash shakllar yuzlari nisbati k bo'lsa, yuzlar nisbati?", "k\xB2", ["k", "k\xB3", "2k"], ["Yuz chiziqli o'lchamning kvadrati"]],
    ["O'xshash jismlar hajmlari nisbati k bo'lsa?", "k\xB3", ["k", "k\xB2", "3k"], ["Hajm kub bo'yicha"]],
    ["Uchburchak o'xshashlikning 1-alomati?", "ikki burchagi mos teng", ["bitta tomoni teng", "bitta burchagi teng", "perimetri teng"], ["Ikki burchak teng bo'lsa uchinchisi ham teng"]]
  ];
  G.t86 = function(L) {
    var k = pick(lv(L, [0, 1, 2, 3, 9], [0, 1, 2, 3, 4, 5, 9], [3, 4, 5, 6, 7, 8, 9]));
    var kk = R2(2, 5), a = R2(2, 8);
    if (k === 0) return numQ("Uchburchaklar o'xshash, k = " + kk + ". Birining tomoni " + a + ". Ikkinchisining mos tomoni?", a * kk, ["Tomon = " + a + "\xB7" + kk + " = " + a * kk]);
    if (k === 1) {
      var S1 = R2(2, 9);
      return numQ("O'xshash uchburchaklarning o'xshashlik koeffitsiyenti " + kk + ". Kichigining yuzi " + S1 + ". Kattasining yuzi?", S1 * kk * kk, ["k\xB2 = " + kk * kk, S1 + "\xB7" + kk * kk + " = " + S1 * kk * kk]);
    }
    if (k === 2) {
      var V1 = R2(1, 5);
      return numQ("O'xshash jismlar koeffitsiyenti " + kk + ". Kichigining hajmi " + V1 + ". Kattasining hajmi?", V1 * kk * kk * kk, ["k\xB3 = " + kk * kk * kk, V1 + "\xB7" + kk * kk * kk + " = " + V1 * kk * kk * kk]);
    }
    if (k === 3) {
      var p = R2(2, 6), q = R2(2, 6), r = R2(3, 8), t = R2(2, 4);
      return numQ("O'xshash uchburchaklar: birining perimetri " + (p + q + r) + ", k = " + t + ". Ikkinchisining perimetri?", (p + q + r) * t, ["Perimetrlar nisbati = k", "P = " + (p + q + r) + "\xB7" + t + " = " + (p + q + r) * t]);
    }
    if (k === 4) {
      var A = R2(2, 6), B = R2(2, 6), C2 = A * R2(2, 4);
      return numQ("ABC ~ A\u2081B\u2081C\u2081. AB = " + A + ", A\u2081B\u2081 = " + C2 + ", BC = " + B + ". B\u2081C\u2081 ni toping.", B * C2 / A, ["k = " + C2 + "/" + A + " = " + C2 / A, "B\u2081C\u2081 = " + B + "\xB7" + C2 / A + " = " + B * C2 / A]);
    }
    if (k === 5) {
      var s = R2(2, 6), k2 = pick([2, 3]);
      return numQ("Uchburchakning asosiga parallel kesuvchi to'g'ri chiziq o'xshash uchburchak hosil qiladi. Uchdan balandlik " + s + ", to'liq balandlik " + s * k2 + ". Yuzlar nisbati (katta : kichik)?", k2 * k2, ["k = " + k2, "Yuzlar nisbati k\xB2 = " + k2 * k2]);
    }
    if (k === 6) {
      var h = R2(2, 6), m = pick([2, 3, 4]);
      return numQ("Soya masalasi: " + h + " m balandlik soyasi " + m + " m. Shu vaqtda ustun soyasi " + m * 5 + " m bo'lsa, ustun balandligi?", h * 5, ["k = " + m * 5 + "/" + m + " = 5", "Balandlik = " + h + "\xB75 = " + h * 5]);
    }
    if (k === 7) {
      var kk3 = pick([2, 3]);
      var r = R2(2, 5);
      return numQ("Ikki shar radiuslari " + r + " va " + r * kk3 + ". Sirt yuzlari nisbati (katta : kichik)?", kk3 * kk3, ["k = " + kk3, "S nisbat = k\xB2 = " + kk3 * kk3]);
    }
    if (k === 8) {
      var m8 = pick([2, 3, 4]);
      return numQ("Uchburchakning o'xshashlik koeffitsiyenti " + m8 + ". Kattasining balandligi kichigidan " + m8 + " marta katta. Kichigining balandligi 3 bo'lsa, kattasiniki?", 3 * m8, ["h = 3\xB7" + m8 + " = " + 3 * m8]);
    }
    if (k === 9) {
      var kq = R2(2, 4);
      return numQ("O'xshash ko'pburchaklar yuzlari nisbati " + kq * kq + ". Mos tomonlari nisbatini toping.", kq, ["k\xB2 = " + kq * kq + " \u2192 k = " + kq]);
    }
    return bank(T86);
  };
  var T87 = [
    ["Ikki tekislik orasidagi burchak qanday topiladi?", "ularning kesishish chizig'iga perpendikulyar to'g'ri chiziqlar orasidagi burchak", ["normal vektorlar yig'indisi", "kesishish chizig'i uzunligi", "hech qanday"], ["Chiziqli burchak"]],
    ["Uch perpendikulyar haqidagi teoremaga ko'ra, og'ma proyeksiyasiga perpendikulyar chiziq?", "og'maga ham perpendikulyar", ["og'maga parallel", "hech narsa", "og'maga teng"], ["Teorema"]],
    ["Nuqtadan tekislikkacha masofa nima?", "nuqtadan tekislikka tushirilgan perpendikulyar uzunligi", ["eng uzun og'ma", "proyeksiya uzunligi", "og'ma uzunligi"], ["Perpendikulyar eng qisqa"]],
    ["Chiziq va tekislik orasidagi burchak?", "chiziq va uning tekislikdagi proyeksiyasi orasidagi burchak", ["chiziq va normal orasidagi", "90\xB0 ga teng doim", "chiziq va izi"], ["Proyeksiya bilan burchak"]]
  ];
  G.t87 = function(L) {
    var k = pick(lv(L, [0, 1, 2, 3, 8], [0, 1, 2, 3, 4, 5, 8], [3, 4, 5, 6, 7, 8]));
    var t = pick([[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17]]);
    if (k === 0) return numQ("Tekislikka tushirilgan perpendikulyar " + t[0] + ", og'maning proyeksiyasi " + t[1] + ". Og'maning uzunligini toping.", t[2], ["l\xB2 = " + t[0] + "\xB2 + " + t[1] + "\xB2 = " + t[2] * t[2], "l = " + t[2]]);
    if (k === 1) return numQ("Nuqtadan tekislikkacha og'ma " + t[2] + ", proyeksiyasi " + t[0] + ". Nuqtadan tekislikkacha masofa?", t[1], ["h\xB2 = " + t[2] + "\xB2 \u2212 " + t[0] + "\xB2 = " + t[1] * t[1], "h = " + t[1]]);
    if (k === 2) {
      var a = R2(2, 9);
      return rootQ("Kub qirrasi " + a + ". Yoq diagonalini toping.", a, 2, ["d = a\u221A2 = " + a + "\u221A2"]);
    }
    if (k === 3) {
      var a3 = R2(2, 9);
      return rootQ("Kub qirrasi " + a3 + ". Fazoviy diagonalini toping.", a3, 3, ["d = a\u221A3 = " + a3 + "\u221A3"]);
    }
    if (k === 4) {
      var a4 = R2(2, 6);
      return numQ("Qirrasi " + a4 + " bo'lgan kubda diagonal kesim yuzining \u221A2 oldidagi koeffitsientini toping.", a4 * a4, ["S = a\xB7a\u221A2 = " + a4 * a4 + "\u221A2"]);
    }
    if (k === 5) {
      var a5 = R2(2, 8);
      return numQ("Qirrasi " + a5 + " bo'lgan kubda qarama-qarshi ikki yoq orasidagi masofa nechaga teng?", a5, ["Parallel yoqlar orasidagi masofa = qirra"]);
    }
    if (k === 6) {
      var h6 = R2(2, 9);
      return numQ("Burchak 45\xB0 li og'ma tekislik bilan, nuqtadan tekislikka masofa " + h6 + ". Proyeksiya uzunligini toping.", h6, ["45\xB0 da proyeksiya = masofa = " + h6]);
    }
    if (k === 7) {
      var x = R2(2, 8);
      return numQ("Tekislikka tushirilgan og'ma tekislik bilan 30\xB0 burchak hosil qiladi, masofa " + x + ". Og'ma uzunligini toping.", 2 * x, ["sin30\xB0 = h/l \u2192 l = h : \xBD = " + 2 * x]);
    }
    if (k === 8) return { q: "Ikki yoqli burchak 90\xB0 bo'lsa, tekisliklar qanday joylashgan?", a: "perpendikulyar", hint: "javob", type: "text", w: ["parallel", "ustma-ust tushadi", "kesishmaydi"], steps: ["Ikki yoqli burchak 90\xB0 \u2192 tekisliklar perpendikulyar"] };
    return bank(T87);
  };
  var T88 = [
    ["Silindrni o'q orqali kesganda kesim shakli?", "to'g'ri to'rtburchak", ["doira", "ellips", "uchburchak"], ["2r \xD7 H"]],
    ["Konusni o'q orqali kesganda kesim shakli?", "teng yonli uchburchak", ["to'g'ri to'rtburchak", "doira", "trapetsiya"], ["Asosi 2r, yon tomonlari yasovchi"]],
    ["Sharni istalgan tekislik kesganda kesim shakli?", "doira", ["ellips", "kvadrat", "uchburchak"], ["Hamma kesimlar doira"]],
    ["Kubni diagonal tekislik kesganda kesim shakli?", "to'g'ri to'rtburchak", ["kvadrat", "uchburchak", "doira"], ["a va a\u221A2 tomonli"]]
  ];
  G.t88 = function(L) {
    var k = pick(lv(L, [0, 1, 2, 3, 8], [0, 1, 2, 3, 4, 5, 8], [3, 4, 5, 6, 7, 8]));
    var r = R2(2, 8), h = R2(2, 10);
    if (k === 0) return numQ("Silindr r = " + r + ", H = " + h + ". O'q kesimi yuzi?", 2 * r * h, ["S = 2r\xB7H = " + 2 * r * h]);
    if (k === 1) {
      var t = pick([[3, 4], [6, 8], [5, 12]]);
      return numQ("Konus r = " + t[0] + ", H = " + t[1] + ". O'q kesimi yuzi?", t[0] * t[1], ["S = \xBD\xB72r\xB7H = " + t[0] * t[1]]);
    }
    if (k === 2) {
      var t2 = pick([[5, 3, 4], [13, 5, 12], [10, 6, 8], [17, 8, 15]]);
      return numQ("Shar radiusi " + t2[0] + ", markazdan kesimgacha masofa " + t2[1] + ". Kesim doirasining radiusi?", t2[2], ["r\xB2 = R\xB2 \u2212 d\xB2 = " + t2[2] * t2[2], "r = " + t2[2]]);
    }
    if (k === 3) {
      var a = R2(2, 8);
      return rootQ("Kub qirrasi " + a + ". Diagonal kesimi yuzini toping.", a * a, 2, ["S = a\xB7a\u221A2 = " + a * a + "\u221A2"]);
    }
    if (k === 4) {
      var rr = R2(2, 8);
      return numQ("Shar radiusi " + rr + ". Eng katta kesim (katta doira) radiusi?", rr, ["Katta doira radiusi = R"]);
    }
    if (k === 5) {
      var a5 = R2(2, 6) * 2;
      return numQ("Kubni yoqqa parallel tekislik kesganda kesim yoqqa teng kvadrat bo'ladi. Qirrasi " + a5 + " bo'lsa, kesim yuzi?", a5 * a5, ["S = " + a5 + "\xB2 = " + a5 * a5]);
    }
    if (k === 6) {
      var hh = pick([4, 6, 8]), rr6 = pick([3, 6]);
      return numQ("Konus balandligining yarmida asosga parallel kesim o'tkazildi. Asos radiusi " + rr6 * 2 + ". Kesim radiusi?", rr6, ["k = 1/2", "r = " + rr6 * 2 + "/2 = " + rr6]);
    }
    if (k === 7) {
      var r7 = R2(2, 6), h7 = R2(2, 6);
      return numQ("Silindrni asosga parallel kesganda kesim asosga teng doira. r = " + r7 + " bo'lsa, kesim doirasining diametri?", 2 * r7, ["d = 2r = " + 2 * r7]);
    }
    if (k === 8) {
      var a8 = R2(2, 8);
      return numQ("Piramidani asosiga parallel tekislik kesganda kesim asosga o'xshash. Kesim balandlikning yarmida, asosi kvadrat tomoni " + 2 * a8 + ". Kesim kvadrat tomoni?", a8, ["k = \xBD", "tomon = " + a8]);
    }
    return bank(T88);
  };
  S.registerAll(G, { t85: "Sinuslar va kosinuslar teoremalari", t86: "Shakllar o'xshashligi", t87: "Fazoda burchak va masofalar", t88: "Jismlarning kesimlari" });
})();

// ka-savollar-10.js
(function() {
  "use strict";
  var S = window.kaSavol;
  if (!S) return;
  var H = S.H, R2 = H.R, pick = H.pick, nearW = H.nearW, G = {};
  function uniq(a) {
    var s = {}, o = [];
    a.forEach(function(x) {
      x = String(x);
      if (!s[x]) {
        s[x] = 1;
        o.push(x);
      }
    });
    return o;
  }
  __name(uniq, "uniq");
  function numQ(q, a, steps) {
    var ws = nearW(a, 4, Math.max(2, Math.round(Math.abs(a) * 0.25))).filter(function(x) {
      return x !== a && x >= 0;
    });
    return { q, a, hint: "son", w: ws.slice(0, 5), steps };
  }
  __name(numQ, "numQ");
  function txtQ(q, a, w, steps, hint) {
    return { q, a, hint: hint || "javob", type: "text", w: uniq(w).filter(function(x) {
      return x !== String(a);
    }).slice(0, 4), steps };
  }
  __name(txtQ, "txtQ");
  function bank(l) {
    var it = pick(l);
    return txtQ(it[0], it[1], it[2], it[3]);
  }
  __name(bank, "bank");
  function lv(L, a, b, c) {
    return L === 1 ? a : L === 2 ? b : c;
  }
  __name(lv, "lv");
  function gcd2(a, b) {
    return b ? gcd2(b, a % b) : a;
  }
  __name(gcd2, "gcd");
  function fact(n) {
    var r = 1;
    for (var i = 2; i <= n; i++) r *= i;
    return r;
  }
  __name(fact, "fact");
  function C2(n, k) {
    return fact(n) / (fact(k) * fact(n - k));
  }
  __name(C2, "C");
  function A(n, k) {
    return fact(n) / fact(n - k);
  }
  __name(A, "A");
  function fr(p, q) {
    var g2 = gcd2(p, q);
    p /= g2;
    q /= g2;
    return q === 1 ? String(p) : p + "/" + q;
  }
  __name(fr, "fr");
  function frQ(q, p, d, steps) {
    var a = fr(p, d);
    var w = [fr(d - p, d), fr(p + 1, d), fr(p, d + 1), fr(p * 2, d * 3 + 1), fr(d, p + d)].filter(function(x) {
      return x !== a;
    });
    return txtQ(q, a, w, steps, "kasr");
  }
  __name(frQ, "frQ");
  var T89 = [
    ["0! nimaga teng?", "1", ["0", "10", "aniqlanmagan"], ["Kelishuv: 0! = 1"]],
    ["n! qanday aniqlanadi?", "1\xB72\xB73\xB7\u2026\xB7n", ["n\xB7n", "n + (n\u22121)", "2\u207F"], ["n! = 1\xB72\xB7\u2026\xB7n"]],
    ["(n+1)! = ?", "(n+1)\xB7n!", ["n!+1", "n\xB7(n+1)", "2\xB7n!"], ["Keyingi son ko'paytiriladi"]]
  ];
  G.t89 = function(L) {
    var k = pick(lv(L, [0, 1, 2, 7], [0, 1, 2, 3, 4, 7], [3, 4, 5, 6, 7]));
    if (k === 0) {
      var n = R2(3, 7);
      return numQ(n + "! ni hisoblang.", fact(n), [Array.apply(null, Array(n)).map(function(_, i) {
        return i + 1;
      }).join("\xB7") + " = " + fact(n)]);
    }
    if (k === 1) {
      var n1 = R2(5, 9), m = R2(2, 4);
      return numQ(n1 + "!/" + (n1 - m) + "! ni hisoblang.", A(n1, m), ["Yuqoridan " + m + " ta ko'paytuvchi qoladi", "= " + A(n1, m)]);
    }
    if (k === 2) {
      var n2 = R2(5, 9);
      return numQ(n2 + 1 + "!/" + n2 + "! ni hisoblang.", n2 + 1, ["(n+1)!/n! = n+1 = " + (n2 + 1)]);
    }
    if (k === 3) {
      var a = R2(3, 6);
      return numQ("n!/(n\u22122)! = " + a * (a - 1) + " bo'lsa, n ni toping.", a, ["n(n\u22121) = " + a * (a - 1), "n = " + a]);
    }
    if (k === 4) {
      var n4 = R2(4, 8);
      return numQ(n4 + "! \u2212 " + (n4 - 1) + "! ni hisoblang.", fact(n4) - fact(n4 - 1), [fact(n4) + " \u2212 " + fact(n4 - 1) + " = " + (fact(n4) - fact(n4 - 1))]);
    }
    if (k === 5) {
      var n5 = R2(5, 9);
      return numQ(fact(n5) + " = n! bo'lsa, n ni toping.", n5, ["1\xB72\xB7\u2026\xB7" + n5 + " = " + fact(n5)]);
    }
    if (k === 6) {
      var n6 = R2(3, 6);
      return numQ("(" + n6 + "! + " + (n6 + 1) + "!)/" + n6 + "! ni hisoblang.", 1 + n6 + 1, ["1 + (" + (n6 + 1) + ") = " + (n6 + 2)]);
    }
    if (k === 7) {
      var n7 = R2(4, 8);
      return numQ(n7 + " ta turli element uchun o'rin almashtirishlar sonini toping.", fact(n7), ["P = n! = " + fact(n7)]);
    }
    return bank(T89);
  };
  var T90 = [
    ["Ko'paytirish qoidasi qachon ishlatiladi?", "ketma-ket bajariladigan mustaqil tanlovlarda", ["faqat bitta tanlovda", "hech qachon", "faqat o'rin almashtirishda"], ["m\xB7n usul"]],
    ["Qo'shish qoidasi qachon ishlatiladi?", "bir-birini inkor etuvchi variantlarda (yoki-yoki)", ["ketma-ket tanlovlarda", "faqat guruhlashda", "hech qachon"], ["m + n usul"]]
  ];
  G.t90 = function(L) {
    var k = pick(lv(L, [0, 1, 2, 7], [0, 1, 2, 3, 4, 7], [3, 4, 5, 6, 7]));
    if (k === 0) {
      var a = R2(2, 6), b = R2(2, 6);
      return numQ("Kiyim: " + a + " xil ko'ylak va " + b + " xil shim. Nechta turli to'plam tuzish mumkin?", a * b, [a + "\xB7" + b + " = " + a * b]);
    }
    if (k === 1) {
      var a1 = R2(3, 8), b1 = R2(3, 8);
      return numQ("Do'konda " + a1 + " xil qalam yoki " + b1 + " xil ruchka bor. Bitta narsani necha usulda tanlash mumkin?", a1 + b1, ["Qo'shish qoidasi: " + a1 + " + " + b1 + " = " + (a1 + b1)]);
    }
    if (k === 2) {
      var a2 = R2(2, 5), b2 = R2(2, 5), c = R2(2, 4);
      return numQ("A dan B ga " + a2 + " yo'l, B dan C ga " + b2 + " yo'l, C dan D ga " + c + " yo'l. A dan D ga necha usulda borish mumkin?", a2 * b2 * c, [a2 + "\xB7" + b2 + "\xB7" + c + " = " + a2 * b2 * c]);
    }
    if (k === 3) return numQ("Raqamlari takrorlanmaydigan uch xonali sonlar 1, 2, 3, 4, 5 raqamlaridan nechta tuzish mumkin?", 60, ["5\xB74\xB73 = 60"]);
    if (k === 4) return numQ("0, 1, 2, 3, 4 raqamlaridan raqamlari takrorlanmaydigan nechta uch xonali son tuzish mumkin?", 48, ["Birinchi raqam 0 bo'lmaydi: 4\xB74\xB73 = 48"]);
    if (k === 5) {
      var n = R2(3, 6);
      return numQ(n + " xonali sonlar (raqamlar takrorlanishi mumkin, 0 bo'lishi mumkin, birinchisi 0 emas) nechta?", 9 * Math.pow(10, n - 1), ["9\xB710^" + (n - 1) + " = " + 9 * Math.pow(10, n - 1)]);
    }
    if (k === 6) {
      var n6 = R2(3, 5);
      return numQ(n6 + " ta savolning har biriga 'ha' yoki 'yo'q' deb javob berish usullari soni?", Math.pow(2, n6), ["2^" + n6 + " = " + Math.pow(2, n6)]);
    }
    if (k === 7) {
      var a7 = R2(2, 6), b7 = R2(2, 6);
      return numQ("Menyuda " + a7 + " xil birinchi taom, " + b7 + " xil ikkinchi taom. Tushlikni necha usulda tanlash mumkin?", a7 * b7, [a7 + "\xB7" + b7 + " = " + a7 * b7]);
    }
    return bank(T90);
  };
  var T91 = [
    ["O'rin almashtirishlar soni formulasi?", "P\u2099 = n!", ["P\u2099 = n\u207F", "P\u2099 = n\xB2", "P\u2099 = n/2"], ["n ta element"]],
    ["O'rinlashtirishlar soni formulasi?", "A\u2099\u1D4F = n!/(n\u2212k)!", ["n!/k!", "n!/(k!(n\u2212k)!)", "n\u1D4F/k!"], ["Tartib muhim"]],
    ["Guruhlashlar soni formulasi?", "C\u2099\u1D4F = n!/(k!(n\u2212k)!)", ["n!/(n\u2212k)!", "n!/k!", "n\u1D4F"], ["Tartib muhim emas"]],
    ["Guruhlashda tartib muhimmi?", "yo'q", ["ha", "faqat k = 2 da", "faqat n juft bo'lsa"], ["Faqat tarkib muhim"]]
  ];
  G.t91 = function(L) {
    var k = pick(lv(L, [0, 1, 2, 3, 10], [0, 1, 2, 3, 4, 5, 10], [4, 5, 6, 7, 8, 9, 10]));
    if (k === 0) {
      var n = R2(3, 7);
      return numQ(n + " ta turli kitobni javonga necha usulda joylashtirish mumkin?", fact(n), ["P\u2099 = " + n + "! = " + fact(n)]);
    }
    if (k === 1) {
      var n1 = R2(5, 9), m = R2(2, 3);
      return numQ("A(" + n1 + "," + m + ") = ?", A(n1, m), [n1 + "!/" + (n1 - m) + "! = " + A(n1, m)]);
    }
    if (k === 2) {
      var n2 = R2(5, 10), m2 = R2(2, 3);
      return numQ("C(" + n2 + "," + m2 + ") = ?", C2(n2, m2), [n2 + "!/(" + m2 + "!\xB7" + (n2 - m2) + "!) = " + C2(n2, m2)]);
    }
    if (k === 3) {
      var n3 = R2(6, 12);
      return numQ(n3 + " kishidan 2 kishilik komissiyani necha usulda tanlash mumkin?", C2(n3, 2), ["C(" + n3 + ",2) = " + C2(n3, 2)]);
    }
    if (k === 4) {
      var n4 = R2(6, 10);
      return numQ(n4 + " o'quvchidan sardor, o'rinbosar va kotibni (turli shaxslar) necha usulda tanlash mumkin?", A(n4, 3), ["Tartib muhim: A(" + n4 + ",3) = " + A(n4, 3)]);
    }
    if (k === 5) {
      var n5 = R2(7, 12), m5 = R2(3, 4);
      return numQ(n5 + " ta turli (har xil) olmadan " + m5 + " tasini tanlash usullari soni?", C2(n5, m5), ["C(" + n5 + "," + m5 + ") = " + C2(n5, m5)]);
    }
    if (k === 6) {
      var m6 = R2(3, 6), w6 = R2(3, 6);
      return numQ(m6 + " yigit va " + w6 + " qizdan 1 yigit va 1 qizdan iborat juftni necha usulda tanlash mumkin?", m6 * w6, [m6 + "\xB7" + w6 + " = " + m6 * w6]);
    }
    if (k === 7) {
      var m7 = R2(4, 7), w7 = R2(3, 5);
      return numQ(m7 + " yigit va " + w7 + " qizdan 2 yigit va 1 qizdan iborat guruhni necha usulda tanlash mumkin?", C2(m7, 2) * w7, ["C(" + m7 + ",2)\xB7" + w7 + " = " + C2(m7, 2) + "\xB7" + w7 + " = " + C2(m7, 2) * w7]);
    }
    if (k === 8) return numQ("'KITOB' so'zining (5 ta turli harf) harflarini o'rin almashtirib, nechta turli so'z hosil qilish mumkin?", 120, ["5! = 120"]);
    if (k === 9) {
      var n9 = R2(4, 7);
      return numQ("Aylana stol atrofida " + n9 + " kishini necha usulda o'tqazish mumkin (aylanma siljishlar bir xil sanaladi)?", fact(n9 - 1), ["(n\u22121)! = " + fact(n9 - 1)]);
    }
    if (k === 10) {
      var n10 = R2(5, 9);
      return numQ("C(" + n10 + ",1) + C(" + n10 + "," + (n10 - 1) + ") ni toping.", 2 * n10, [n10 + " + " + n10 + " = " + 2 * n10]);
    }
    return bank(T91);
  };
  var T92 = [
    ["Klassik ehtimollik formulasi?", "P = m/n (qulay holatlar / barcha holatlar)", ["P = n/m", "P = m\xB7n", "P = m + n"], ["Teng imkoniyatli natijalar"]],
    ["Ehtimollik qanday oraliqda bo'ladi?", "0 dan 1 gacha", ["\u22121 dan 1 gacha", "1 dan 100 gacha", "faqat 1/2"], ["0 \u2264 P \u2264 1"]],
    ["Muqarrar hodisaning ehtimolligi?", "1", ["0", "1/2", "aniqlanmagan"], ["Albatta ro'y beradi"]],
    ["Mumkin bo'lmagan hodisaning ehtimolligi?", "0", ["1", "1/2", "\u22121"], ["Hech qachon bo'lmaydi"]]
  ];
  G.t92 = function(L) {
    var k = pick(lv(L, [0, 1, 2, 3, 10], [0, 1, 2, 3, 4, 5, 10], [4, 5, 6, 7, 8, 9, 10]));
    if (k === 0) {
      var n = pick([6]), m = pick([1, 2, 3]);
      return frQ("O'yin kubigi tashlandi. Juft ochko tushish ehtimolligi?", 3, 6, ["Juft: 2, 4, 6 \u2014 3 ta", "3/6 = 1/2"]);
    }
    if (k === 1) {
      var t = R2(3, 9), q = R2(3, 9);
      return frQ("Qutida " + t + " ta oq va " + q + " ta qora shar bor. Tasodifiy olingan shar oq bo'lish ehtimolligi?", t, t + q, ["P = " + t + "/" + (t + q)]);
    }
    if (k === 2) {
      var d = pick([20, 25, 30, 36, 40]);
      var m = R2(1, d - 1);
      return frQ(d + " ta bilet ichida " + m + " tasi yutuqli. Bitta bilet olinganda yutish ehtimolligi?", m, d, ["P = " + m + "/" + d]);
    }
    if (k === 3) return frQ("Ikki tanga tashlandi. Ikkalasida ham gerb tushish ehtimolligi?", 1, 4, ["Barcha holatlar: GG, GR, RG, RR \u2014 4 ta", "P = 1/4"]);
    if (k === 4) return frQ("Ikki o'yin kubigi tashlandi. Ochkolar yig'indisi 7 bo'lish ehtimolligi?", 6, 36, ["Qulay: 6 ta", "P = 6/36 = 1/6"]);
    if (k === 5) return frQ("Ikki o'yin kubigi tashlandi. Ochkolar yig'indisi 12 bo'lish ehtimolligi?", 1, 36, ["Faqat (6; 6)"]);
    if (k === 6) {
      var n6 = R2(5, 9);
      return frQ("1 dan " + n6 * 4 + " gacha sonlardan tasodifiy biri tanlandi. 4 ga karrali bo'lish ehtimolligi?", n6, n6 * 4, ["Qulay: " + n6 + " ta", "P = " + n6 + "/" + n6 * 4]);
    }
    if (k === 7) return frQ("36 varaqli kartadan (4 ta tuz bor) tasodifiy karta olindi. Tuz bo'lish ehtimolligi?", 4, 36, ["P = 4/36 = 1/9"]);
    if (k === 8) return frQ("Uch tanga tashlandi. Aynan 2 ta gerb tushish ehtimolligi?", 3, 8, ["Qulay: GGR, GRG, RGG", "Barcha: 2\xB3 = 8"]);
    if (k === 9) {
      var a = R2(3, 8), b = R2(2, 6);
      return frQ("Qutida " + a + " qizil, " + b + " yashil shar. Qizil bo'lmaslik ehtimolligi?", b, a + b, ["1 \u2212 " + a + "/" + (a + b) + " = " + b + "/" + (a + b)]);
    }
    if (k === 10) {
      var d10 = R2(5, 15);
      return frQ(d10 + " ta o'quvchi ichida bittasi sardor bo'ladi. Aniq bir o'quvchi sardor bo'lish ehtimolligi?", 1, d10, ["P = 1/" + d10]);
    }
    return bank(T92);
  };
  var T93 = [
    ["Qarama-qarshi hodisa ehtimolligi?", "P(\u0100) = 1 \u2212 P(A)", ["P(A) \u2212 1", "1 + P(A)", "P(A)\xB2"], ["Yig'indi 1"]],
    ["Bog'liq bo'lmagan hodisalar uchun P(A va B)?", "P(A)\xB7P(B)", ["P(A) + P(B)", "P(A) \u2212 P(B)", "P(A)/P(B)"], ["Ko'paytirish qoidasi"]],
    ["Birgalikda bo'lmagan hodisalar uchun P(A yoki B)?", "P(A) + P(B)", ["P(A)\xB7P(B)", "P(A) \u2212 P(B)", "1 \u2212 P(A)"], ["Qo'shish qoidasi"]],
    ["Umumiy holda P(A \u222A B) = ?", "P(A) + P(B) \u2212 P(A \u2229 B)", ["P(A) + P(B)", "P(A)\xB7P(B)", "P(A) \u2212 P(B)"], ["Kesishma ikki marta sanaladi"]]
  ];
  G.t93 = function(L) {
    var k = pick(lv(L, [0, 1, 2, 3, 8], [0, 1, 2, 3, 4, 5, 8], [4, 5, 6, 7, 8, 9]));
    if (k === 0) {
      var d = pick([10, 20, 25, 50]), m = R2(1, d - 1);
      return frQ("Hodisa ehtimolligi " + fr(m, d) + " bo'lsa, unga qarama-qarshi hodisa ehtimolligi?", d - m, d, ["1 \u2212 " + fr(m, d)]);
    }
    if (k === 1) {
      var a = pick([2, 3, 4, 5]), b = pick([2, 3, 4, 5]);
      return frQ("Ikkita bog'liq bo'lmagan hodisa ehtimolliklari 1/" + a + " va 1/" + b + ". Ikkalasi ham ro'y berish ehtimolligi?", 1, a * b, ["1/" + a + " \xB7 1/" + b + " = 1/" + a * b]);
    }
    if (k === 2) {
      var d2 = pick([10, 12, 20]);
      var p = R2(1, 3), q = R2(1, 3);
      return frQ("Birgalikda bo'lmagan hodisalar ehtimolliklari " + p + "/" + d2 + " va " + q + "/" + d2 + ". Ulardan biri ro'y berish ehtimolligi?", p + q, d2, ["Qo'shamiz: " + (p + q) + "/" + d2]);
    }
    if (k === 3) return frQ("Tanga ketma-ket 3 marta tashlandi. Hammasida gerb tushish ehtimolligi?", 1, 8, ["(1/2)\xB3 = 1/8"]);
    if (k === 4) {
      var a4 = R2(2, 5), b4 = R2(a4 + 1, 8);
      return frQ("Birinchi o'q mo'ljalga tegish ehtimolligi " + a4 + "/10, ikkinchisiniki " + b4 + "/10. Ikkalasi ham tegish ehtimolligi?", a4 * b4, 100, ["(" + a4 + "/10)\xB7(" + b4 + "/10) = " + a4 * b4 + "/100"]);
    }
    if (k === 5) return frQ("Qutida 3 oq, 2 qora shar. Ketma-ket (qaytarmasdan) ikkita oq shar olish ehtimolligi?", 3, 10, ["3/5 \xB7 2/4 = 6/20 = 3/10"]);
    if (k === 6) return frQ("Qutida 4 oq, 2 qora shar. Ketma-ket qaytarmasdan ikkita qora shar olish ehtimolligi?", 1, 15, ["2/6 \xB7 1/5 = 2/30 = 1/15"]);
    if (k === 7) return frQ("A va B hodisalar: P(A) = 1/2, P(B) = 1/3, P(A\u2229B) = 1/6. P(A\u222AB) ni toping.", 2, 3, ["1/2 + 1/3 \u2212 1/6 = 3/6 + 2/6 \u2212 1/6 = 4/6 = 2/3"]);
    if (k === 8) {
      var n = R2(2, 4);
      return frQ("Tanga " + n + " marta tashlanganda kamida bir marta gerb tushish ehtimolligi? (1 \u2212 (1/2)^" + n + ")", Math.pow(2, n) - 1, Math.pow(2, n), ["1 \u2212 1/" + Math.pow(2, n) + " = " + fr(Math.pow(2, n) - 1, Math.pow(2, n))]);
    }
    if (k === 9) return frQ("Ikki o'yin kubigida kamida bittasida 6 tushish ehtimolligi?", 11, 36, ["1 \u2212 (5/6)\xB2 = 1 \u2212 25/36 = 11/36"]);
    return bank(T93);
  };
  var T94 = [
    ["To'plam elementi belgisi?", "\u2208", ["\u2282", "\u222A", "\u2205"], ["a \u2208 A \u2014 a element A ga tegishli"]],
    ["A \u2282 B nimani bildiradi?", "A ning har bir elementi B ga ham tegishli", ["A va B teng emas", "A va B kesishmaydi", "B ning bitta elementi A da"], ["A \u2014 B ning qismi"]],
    ["Bo'sh to'plam belgisi?", "\u2205", ["0", "{0}", "\u2208"], ["Elementi yo'q to'plam"]],
    ["A \u2229 B nima?", "A va B ning umumiy elementlari", ["barcha elementlari", "A ning B dan farqi", "faqat B ning elementlari"], ["Kesishma"]],
    ["A \u222A B nima?", "A yoki B ga tegishli barcha elementlar", ["umumiy elementlar", "A ning B dan farqi", "B ning to'ldiruvchisi"], ["Birlashma"]]
  ];
  function setStr(a) {
    return "{" + a.join(", ") + "}";
  }
  __name(setStr, "setStr");
  G.t94 = function(L) {
    var k = pick(lv(L, [0, 1, 2, 3, 4, 9], [0, 1, 2, 3, 4, 5, 6, 9], [4, 5, 6, 7, 8, 9]));
    var a = [], b = [];
    var pool = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
    pool.sort(function() {
      return Math.random() - 0.5;
    });
    a = pool.slice(0, 5).sort(function(x2, y2) {
      return x2 - y2;
    });
    b = pool.slice(3, 8).sort(function(x2, y2) {
      return x2 - y2;
    });
    var inter = a.filter(function(x2) {
      return b.indexOf(x2) >= 0;
    });
    var uni = a.concat(b.filter(function(x2) {
      return a.indexOf(x2) < 0;
    })).sort(function(x2, y2) {
      return x2 - y2;
    });
    var diff = a.filter(function(x2) {
      return b.indexOf(x2) < 0;
    });
    if (k === 0) return numQ("A = " + setStr(a) + " va B = " + setStr(b) + ". A \u2229 B nechta elementdan iborat?", inter.length, ["Umumiy: " + setStr(inter)]);
    if (k === 1) return numQ("A = " + setStr(a) + " va B = " + setStr(b) + ". A \u222A B nechta elementdan iborat?", uni.length, ["Birlashma: " + setStr(uni)]);
    if (k === 2) return numQ("A = " + setStr(a) + " va B = " + setStr(b) + ". A \\ B nechta elementdan iborat?", diff.length, ["A ning B da yo'q elementlari: " + setStr(diff)]);
    if (k === 3) {
      var n = R2(2, 6);
      return numQ(n + " elementli to'plamning nechta qism to'plami bor?", Math.pow(2, n), ["2^" + n + " = " + Math.pow(2, n)]);
    }
    if (k === 4) {
      var n4 = R2(3, 6);
      return numQ(n4 + " elementli to'plamning nechta xos qism to'plami (o'zidan boshqa) bor?", Math.pow(2, n4) - 1, ["2^" + n4 + " \u2212 1 = " + (Math.pow(2, n4) - 1)]);
    }
    if (k === 5) {
      var n5 = R2(4, 8), m5 = R2(2, 3);
      return numQ(n5 + " elementli to'plamning " + m5 + " elementli qism to'plamlari soni?", C2(n5, m5), ["C(" + n5 + "," + m5 + ") = " + C2(n5, m5)]);
    }
    if (k === 6) {
      var x = R2(2, 6), y = R2(2, 6);
      return numQ("A to'plamda " + x + " ta, B to'plamda " + y + " ta element bor, ular kesishmaydi. A \u222A B da nechta element?", x + y, [x + " + " + y + " = " + (x + y)]);
    }
    if (k === 7) {
      var n7 = R2(2, 5);
      return numQ("A \xD7 B dekart ko'paytmasi: |A| = " + n7 + ", |B| = " + (n7 + 1) + ". Nechta juft bor?", n7 * (n7 + 1), [n7 + "\xB7" + (n7 + 1) + " = " + n7 * (n7 + 1)]);
    }
    if (k === 8) {
      var n8 = R2(10, 20);
      return numQ("1 dan " + n8 + " gacha natural sonlar to'plamidan juft sonlar nechta?", Math.floor(n8 / 2), ["[" + n8 + "/2] = " + Math.floor(n8 / 2)]);
    }
    if (k === 9) return bank(T94);
    return bank(T94);
  };
  var T95 = [
    ["Inkluziya\u2013eksklyuziya formulasi ikki to'plam uchun?", "|A \u222A B| = |A| + |B| \u2212 |A \u2229 B|", ["|A| + |B|", "|A|\xB7|B|", "|A| \u2212 |B|"], ["Kesishma ikki marta sanaladi"]]
  ];
  G.t95 = function(L) {
    var k = pick(lv(L, [0, 1, 2], [0, 1, 2, 3, 4], [3, 4, 5, 6]));
    if (k === 0) {
      var a = R2(10, 25), b = R2(10, 25), c = R2(2, 8);
      return numQ("Sinfda " + a + " kishi matematikani, " + b + " kishi fizikani yaxshi ko'radi, " + c + " kishi ikkalasini. Kamida bittasini yaxshi ko'radiganlar soni?", a + b - c, [a + " + " + b + " \u2212 " + c + " = " + (a + b - c)]);
    }
    if (k === 1) {
      var n = R2(25, 40), a1 = R2(10, 20), b1 = R2(10, 20), c1 = R2(3, 8);
      if (a1 + b1 - c1 > n) return bank(T95);
      return numQ("Sinfda " + n + " o'quvchi: " + a1 + " tasi ingliz, " + b1 + " tasi rus tilini o'rganadi, " + c1 + " tasi ikkalasini. Hech qaysi tilni o'rganmaydiganlar soni?", n - (a1 + b1 - c1), ["Kamida bittasi: " + (a1 + b1 - c1), n + " \u2212 " + (a1 + b1 - c1) + " = " + (n - (a1 + b1 - c1))]);
    }
    if (k === 2) {
      var a2 = R2(12, 30), b2 = R2(12, 30), u = R2(a2 + b2 - 10, a2 + b2 - 3);
      if (u < Math.max(a2, b2)) return bank(T95);
      return numQ("|A| = " + a2 + ", |B| = " + b2 + ", |A \u222A B| = " + u + ". |A \u2229 B| ni toping.", a2 + b2 - u, [a2 + " + " + b2 + " \u2212 " + u + " = " + (a2 + b2 - u)]);
    }
    if (k === 3) {
      var n3 = pick([60, 100, 120]);
      var d = pick([[2, 3], [3, 5], [2, 5]]);
      var cnt = Math.floor(n3 / d[0]) + Math.floor(n3 / d[1]) - Math.floor(n3 / (d[0] * d[1]));
      return numQ("1 dan " + n3 + " gacha sonlardan nechtasi " + d[0] + " ga yoki " + d[1] + " ga bo'linadi?", cnt, [Math.floor(n3 / d[0]) + " + " + Math.floor(n3 / d[1]) + " \u2212 " + Math.floor(n3 / (d[0] * d[1])) + " = " + cnt]);
    }
    if (k === 4) {
      var n4 = pick([60, 100, 120]);
      var d4 = pick([[2, 3], [3, 5], [2, 5]]);
      var cnt4 = n4 - (Math.floor(n4 / d4[0]) + Math.floor(n4 / d4[1]) - Math.floor(n4 / (d4[0] * d4[1])));
      return numQ("1 dan " + n4 + " gacha sonlardan nechtasi " + d4[0] + " ga ham, " + d4[1] + " ga ham bo'linmaydi?", cnt4, [n4 + " \u2212 (yoki-yoki bo'linadiganlar)"]);
    }
    if (k === 5) {
      var abc = R2(1, 2), ab = abc + R2(1, 3), bc = abc + R2(1, 2), ac = abc + R2(1, 2), a5 = ab + ac - abc + R2(3, 9), b5 = ab + bc - abc + R2(3, 8), c5 = bc + ac - abc + R2(2, 6);
      return numQ("Uch to'plam: |A| = " + a5 + ", |B| = " + b5 + ", |C| = " + c5 + ", |A\u2229B| = " + ab + ", |B\u2229C| = " + bc + ", |A\u2229C| = " + ac + ", |A\u2229B\u2229C| = " + abc + ". |A\u222AB\u222AC| ni toping.", a5 + b5 + c5 - ab - bc - ac + abc, ["\u03A3 \u2212 ikkitalik kesishmalar + uchtalik kesishma", "= " + (a5 + b5 + c5 - ab - bc - ac + abc)]);
    }
    if (k === 6) {
      var n6 = R2(20, 30), a6 = R2(10, 18);
      return numQ("Sinfda " + n6 + " o'quvchi, " + a6 + " tasi futbolni yaxshi ko'radi. Futbolni yoqtirmaydiganlar soni?", n6 - a6, [n6 + " \u2212 " + a6 + " = " + (n6 - a6)]);
    }
    return bank(T95);
  };
  var T96 = [
    ["(a + b)\u207F yoyilmasida nechta had bor?", "n + 1", ["n", "n \u2212 1", "2n"], ["Darajalar a \u207F dan b\u207F gacha"]],
    ["Nyuton binomining umumiy hadi?", "C\u2099\u1D4F\xB7a\u207F\u207B\u1D4F\xB7b\u1D4F", ["C\u2099\u1D4F\xB7a\u1D4F\xB7b\u1D4F", "A\u2099\u1D4F\xB7a\u1D4F", "n!\xB7a\u1D4F\xB7b\u1D4F"], ["T(k+1)"]],
    ["Binomial koeffitsiyentlar yig'indisi \u03A3 C\u2099\u1D4F = ?", "2\u207F", ["n\xB2", "n!", "2n"], ["(1+1)\u207F = 2\u207F"]]
  ];
  G.t96 = function(L) {
    var k = pick(lv(L, [0, 1, 2, 3], [0, 1, 2, 3, 4, 5], [3, 4, 5, 6, 7]));
    if (k === 0) {
      var n = R2(4, 12);
      return numQ("(a + b)^" + n + " yoyilmasida nechta had bor?", n + 1, ["n + 1 = " + (n + 1)]);
    }
    if (k === 1) {
      var n1 = R2(3, 8);
      return numQ("(a + b)^" + n1 + " yoyilmasi koeffitsiyentlari yig'indisi?", Math.pow(2, n1), ["a = b = 1: 2^" + n1 + " = " + Math.pow(2, n1)]);
    }
    if (k === 2) {
      var n2 = R2(4, 8), m = R2(1, 3);
      return numQ("(a + b)^" + n2 + " yoyilmasida a^" + (n2 - m) + "\xB7b^" + m + " hadning koeffitsiyenti?", C2(n2, m), ["C(" + n2 + "," + m + ") = " + C2(n2, m)]);
    }
    if (k === 3) {
      var n3 = R2(4, 8);
      return numQ("(x + 1)^" + n3 + " yoyilmasida x\xB2 oldidagi koeffitsiyent?", C2(n3, 2), ["C(" + n3 + ",2) = " + C2(n3, 2)]);
    }
    if (k === 4) {
      var n4 = R2(3, 6);
      return numQ("(2 + x)^" + n4 + " yoyilmasida x\xB2 oldidagi koeffitsiyent?", C2(n4, 2) * Math.pow(2, n4 - 2), ["C(" + n4 + ",2)\xB72^" + (n4 - 2) + " = " + C2(n4, 2) * Math.pow(2, n4 - 2)]);
    }
    if (k === 5) {
      var n5 = R2(4, 9);
      return numQ("C(" + n5 + ",0) + C(" + n5 + ",1) + \u2026 + C(" + n5 + "," + n5 + ") yig'indisini toping.", Math.pow(2, n5), ["2^" + n5 + " = " + Math.pow(2, n5)]);
    }
    if (k === 6) {
      var n6 = R2(5, 10);
      return numQ("(a + b)^" + n6 + " yoyilmasidagi eng katta binomial koeffitsiyent nechaga teng?", C2(n6, Math.floor(n6 / 2)), ["C(" + n6 + "," + Math.floor(n6 / 2) + ") = " + C2(n6, Math.floor(n6 / 2))]);
    }
    if (k === 7) {
      var n7 = R2(3, 6);
      return numQ("(x \u2212 1)^" + n7 + " yoyilmasida barcha koeffitsiyentlar yig'indisi (x = 1 qo'yiladi) nechaga teng?", 0, ["(1 \u2212 1)^" + n7 + " = 0"]);
    }
    return bank(T96);
  };
  S.registerAll(G, { t89: "Faktorial", t90: "Kombinatorikaning asosiy qoidalari", t91: "O'rin almashtirish, o'rinlashtirish va guruhlash", t92: "Ehtimollik: klassik ta'rif", t93: "Ehtimollik qoidalari", t94: "To'plamlar nazariyasi asoslari", t95: "Eyler\u2013Venn doiralari va kiritish-chiqarish formulasi", t96: "Nyuton binomi" });
})();

// ka-savollar-11.js
(function() {
  "use strict";
  var S = window.kaSavol;
  if (!S) return;
  var H = S.H, R2 = H.R, pick = H.pick, nearW = H.nearW, G = {};
  function uniq(a) {
    var s = {}, o = [];
    a.forEach(function(x) {
      x = String(x);
      if (!s[x]) {
        s[x] = 1;
        o.push(x);
      }
    });
    return o;
  }
  __name(uniq, "uniq");
  function numQ(q, a, steps, hint) {
    var ws = nearW(a, 4, Math.max(2, Math.round(Math.abs(a) * 0.25))).filter(function(x) {
      return x !== a && x >= 0;
    });
    return { q, a, hint: hint || "son", w: ws.slice(0, 5), steps };
  }
  __name(numQ, "numQ");
  function txtQ(q, a, w, steps, hint) {
    return { q, a, hint: hint || "javob", type: "text", w: uniq(w).filter(function(x) {
      return x !== String(a);
    }).slice(0, 4), steps };
  }
  __name(txtQ, "txtQ");
  function bank(l) {
    var it = pick(l);
    return txtQ(it[0], it[1], it[2], it[3]);
  }
  __name(bank, "bank");
  function lv(L, a, b, c) {
    return L === 1 ? a : L === 2 ? b : c;
  }
  __name(lv, "lv");
  function m2(x) {
    return Math.round(x * 100) / 100;
  }
  __name(m2, "m2");
  var T97 = [
    ["Tezlik formulasi?", "v = s/t", ["v = s\xB7t", "v = t/s", "v = s + t"], ["Yo'l / vaqt"]],
    ["Nyutonning II qonuni?", "F = m\xB7a", ["F = m/a", "F = m + a", "F = a/m"], ["Kuch = massa \xD7 tezlanish"]],
    ["Om qonuni?", "I = U/R", ["I = U\xB7R", "I = R/U", "U = I/R"], ["Tok kuchi = kuchlanish / qarshilik"]],
    ["Zichlik formulasi?", "\u03C1 = m/V", ["\u03C1 = m\xB7V", "\u03C1 = V/m", "\u03C1 = m + V"], ["Massa / hajm"]],
    ["Mexanik ish formulasi?", "A = F\xB7s", ["A = F/s", "A = s/F", "A = F + s"], ["Kuch \xD7 yo'l"]],
    ["Quvvat formulasi?", "P = A/t", ["P = A\xB7t", "P = t/A", "P = A + t"], ["Ish / vaqt"]],
    ["Bosim formulasi?", "p = F/S", ["p = F\xB7S", "p = S/F", "p = F + S"], ["Kuch / yuza"]],
    ["Kinetik energiya formulasi?", "E = mv\xB2/2", ["E = mv/2", "E = m\xB2v/2", "E = mv\xB2"], ["Massa \xD7 tezlik kvadrati / 2"]]
  ];
  G.t97 = function(L) {
    var k = pick(lv(L, [0, 1, 2, 3, 10], [1, 2, 3, 4, 5, 6, 7, 10], [5, 6, 7, 8, 9, 11, 12]));
    if (k === 0) {
      var t = R2(2, 8), v = R2(5, 30), s = v * t;
      return numQ("Avtomobil " + s + " m yo'lni " + t + " s da bosib o'tdi. Tezligi (m/s)?", v, ["v = s/t = " + s + "/" + t + " = " + v + " m/s"]);
    }
    if (k === 1) {
      var m = R2(2, 20), a = R2(1, 5);
      return numQ("Massasi " + m + " kg bo'lgan jismga " + a + " m/s\xB2 tezlanish berish uchun kuch (N)?", m * a, ["F = m\xB7a = " + m + "\xB7" + a + " = " + m * a + " N"]);
    }
    if (k === 2) {
      var I = R2(1, 6), Rr = pick([2, 3, 4, 5, 10, 12]);
      return numQ("Qarshiligi " + Rr + " \u03A9 o'tkazgichdan " + I + " A tok o'tmoqda. Kuchlanish (V)?", I * Rr, ["U = I\xB7R = " + I + "\xB7" + Rr + " = " + I * Rr + " V"]);
    }
    if (k === 3) {
      var V = R2(2, 10), rho = pick([1, 2, 5, 7, 8, 10]);
      return numQ("Hajmi " + V + " m\xB3, zichligi " + rho + " kg/m\xB3 bo'lgan jism massasi (kg)?", V * rho, ["m = \u03C1\xB7V = " + rho + "\xB7" + V + " = " + V * rho + " kg"]);
    }
    if (k === 4) {
      var F2 = R2(5, 40), sd = R2(2, 15);
      return numQ(F2 + " N kuch jismni " + sd + " m ga siljitdi. Bajarilgan ish (J)?", F2 * sd, ["A = F\xB7s = " + F2 + "\xB7" + sd + " = " + F2 * sd + " J"]);
    }
    if (k === 5) {
      var P2 = R2(5, 50), t2 = R2(2, 10);
      return numQ("Quvvati " + P2 + " W bo'lgan dvigatel " + t2 + " s da qancha ish bajaradi (J)?", P2 * t2, ["A = P\xB7t = " + P2 + "\xB7" + t2 + " = " + P2 * t2 + " J"]);
    }
    if (k === 6) {
      var S2 = pick([2, 4, 5, 10]), p = R2(10, 60);
      return numQ("Yuzasi " + S2 + " m\xB2 bo'lgan yuzaga " + p + " Pa bosim ta'sir qilmoqda. Kuch (N)?", p * S2, ["F = p\xB7S = " + p + "\xB7" + S2 + " = " + p * S2 + " N"]);
    }
    if (k === 7) {
      var m3 = R2(1, 10);
      return numQ("Massasi " + m3 + " kg jismning og'irligi (N)? g = 10 m/s\xB2", m3 * 10, ["P = m\xB7g = " + m3 + "\xB710 = " + m3 * 10 + " N"]);
    }
    if (k === 8) {
      var m4 = R2(1, 6), v4 = pick([2, 4, 6, 10]);
      return numQ("Massasi " + m4 + " kg, tezligi " + v4 + " m/s bo'lgan jismning kinetik energiyasi (J)?", m4 * v4 * v4 / 2, ["E = mv\xB2/2 = " + m4 + "\xB7" + v4 + "\xB2/2 = " + m4 * v4 * v4 / 2 + " J"]);
    }
    if (k === 9) {
      var c = pick([1, 2, 4]), m5 = R2(1, 5), dt = R2(5, 20);
      return numQ("c = " + c + " kJ/(kg\xB7\xB0C), m = " + m5 + " kg, \u0394t = " + dt + " \xB0C. Issiqlik miqdori (kJ)?", c * m5 * dt, ["Q = c\xB7m\xB7\u0394t = " + c + "\xB7" + m5 + "\xB7" + dt + " = " + c * m5 * dt + " kJ"]);
    }
    if (k === 10) {
      var s6 = R2(2, 5) * R2(10, 30), v6 = pick([2, 4, 5, 10]);
      while (s6 % v6) s6 = v6 * R2(5, 20);
      return numQ("Tezligi " + v6 + " m/s bo'lgan velosipedchi " + s6 + " m ni necha sekundda bosib o'tadi?", s6 / v6, ["t = s/v = " + s6 + "/" + v6 + " = " + s6 / v6 + " s"]);
    }
    if (k === 11) {
      var F7 = R2(10, 50), a7 = pick([2, 5, 10]);
      while (F7 % a7) F7 = a7 * R2(2, 10);
      return numQ("F = " + F7 + " N kuch jismga " + a7 + " m/s\xB2 tezlanish berdi. Jism massasi (kg)?", F7 / a7, ["m = F/a = " + F7 + "/" + a7 + " = " + F7 / a7 + " kg"]);
    }
    if (k === 12) {
      var U = pick([12, 24, 36, 48, 60, 120, 220]), I2 = pick([2, 3, 4, 5, 6, 10]);
      while (U % I2) I2 = pick([2, 3, 4, 5, 6, 10]);
      return numQ("Kuchlanish " + U + " V, tok kuchi " + I2 + " A. Qarshilik (\u03A9)?", U / I2, ["R = U/I = " + U + "/" + I2 + " = " + U / I2 + " \u03A9"]);
    }
    return bank(T97);
  };
  var T98 = [
    ["1 km necha metr?", "1000", ["100", "10000", "10"], ["kilo = 1000"]],
    ["1 soat necha sekund?", "3600", ["60", "600", "360"], ["60\xB760 = 3600"]],
    ["1 m\xB2 necha sm\xB2?", "10000", ["100", "1000", "10"], ["100\xB7100 = 10 000"]],
    ["1 litr necha sm\xB3?", "1000", ["100", "10", "10000"], ["1 l = 1 dm\xB3 = 1000 sm\xB3"]],
    ["36 km/soat necha m/s?", "10", ["36", "3,6", "100"], ["36 000 m / 3600 s = 10 m/s"]],
    ["1 tonna necha kg?", "1000", ["100", "10000", "10"], ["1 t = 1000 kg"]]
  ];
  G.t98 = function(L) {
    var k = pick(lv(L, [0, 1, 2, 8], [2, 3, 4, 5, 8, 9], [4, 5, 6, 7, 9, 10]));
    if (k === 0) {
      var km = R2(2, 30);
      return numQ(km + " km necha metr?", km * 1e3, [km + "\xB71000 = " + km * 1e3 + " m"]);
    }
    if (k === 1) {
      var h = R2(2, 6);
      return numQ(h + " soat necha sekund?", h * 3600, [h + "\xB73600 = " + h * 3600 + " s"]);
    }
    if (k === 2) {
      var v = pick([18, 36, 54, 72, 90, 108]);
      return numQ(v + " km/soat necha m/s?", v / 3.6, [v + "\xB71000/3600 = " + v + "/3,6 = " + v / 3.6 + " m/s"]);
    }
    if (k === 3) {
      var ms = pick([5, 10, 15, 20, 25, 30]);
      return numQ(ms + " m/s necha km/soat?", ms * 3.6, [ms + "\xB73,6 = " + ms * 3.6 + " km/soat"]);
    }
    if (k === 4) {
      var a = R2(2, 9), b = R2(2, 9);
      return numQ(a + " m \xD7 " + b + " m xonaning yuzi necha sm\xB2?", a * b * 1e4, [a * b + " m\xB2 \xB7 10 000 = " + a * b * 1e4 + " sm\xB2"]);
    }
    if (k === 5) {
      var g2 = pick([250, 500, 750, 1500, 2500, 3500]);
      return numQ(g2 + " g necha kg? (kasr bilan)", m2(g2 / 1e3), [g2 + "/1000 = " + g2 / 1e3 + " kg"], "kasr");
    }
    if (k === 6) {
      var sc = pick([100, 1e3, 5e3, 1e4, 25e3]), cm = R2(2, 12);
      return numQ("Masshtab 1:" + sc + ". Xaritada " + cm + " sm \u2014 haqiqatda necha metr?", cm * sc / 100, [cm + "\xB7" + sc + " sm = " + cm * sc + " sm = " + cm * sc / 100 + " m"]);
    }
    if (k === 7) {
      var tr = R2(80, 200), iz = R2(1, 10);
      return numQ("Haqiqiy qiymat " + tr + ", o'lchangan " + (tr + iz) + ". Nisbiy xatolik (%)? (yaxlitlang)", Math.round(iz / tr * 100), [iz + "/" + tr + "\xB7100% \u2248 " + Math.round(iz / tr * 100) + "%"]);
    }
    if (k === 8) {
      var mm = pick([500, 1500, 2500, 4e3]);
      return numQ(mm + " mm necha metr? (kasr bilan)", m2(mm / 1e3), [mm + "/1000 = " + mm / 1e3 + " m"], "kasr");
    }
    if (k === 9) {
      var d = R2(2, 9), l = R2(2, 9);
      return numQ("Hajmi " + d + " dm \xD7 " + l + " dm \xD7 10 dm bo'lgan idishga necha litr suv sig'adi?", d * l * 10, ["1 dm\xB3 = 1 l \u2192 " + d + "\xB7" + l + "\xB710 = " + d * l * 10 + " l"]);
    }
    if (k === 10) {
      var kWh = R2(2, 9);
      return numQ(kWh + " kWh necha kJ?", kWh * 3600, [kWh + "\xB73600 = " + kWh * 3600 + " kJ (1 kWh = 3600 kJ)"]);
    }
    return bank(T98);
  };
  S.registerAll(G, { t97: "Fizika uchun matematika: formulalar bilan ishlash", t98: "O'lchov birliklari va shkala" });
})();

// ka-savollar-12.js
(function() {
  "use strict";
  var S = window.kaSavol;
  if (!S) return;
  var H = S.H, R2 = H.R, pick = H.pick, shuffle = H.shuffle, nearW = H.nearW, G = {};
  function uniq(a) {
    var s = {}, o = [];
    a.forEach(function(x) {
      x = String(x);
      if (!s[x]) {
        s[x] = 1;
        o.push(x);
      }
    });
    return o;
  }
  __name(uniq, "uniq");
  function numQ(q, a, steps, hint, w) {
    var ws = (w || nearW(a, 4, Math.max(1, Math.round(Math.abs(a) * 0.25) || 1))).filter(function(x) {
      return x !== a && x >= 0;
    });
    return { q, a, hint: hint || "son", w: ws.slice(0, 5), steps };
  }
  __name(numQ, "numQ");
  function txtQ(q, a, w, steps, hint) {
    return { q, a, hint: hint || "javob", type: "text", w: uniq(w).filter(function(x) {
      return x !== String(a);
    }).slice(0, 4), steps };
  }
  __name(txtQ, "txtQ");
  function lv(L, a, b, c) {
    return L === 1 ? a : L === 2 ? b : c;
  }
  __name(lv, "lv");
  function sum(a) {
    return a.reduce(function(x, y) {
      return x + y;
    }, 0);
  }
  __name(sum, "sum");
  function mean(a) {
    return sum(a) / a.length;
  }
  __name(mean, "mean");
  function sd(a) {
    var m = mean(a);
    return Math.sqrt(mean(a.map(function(x) {
      return (x - m) * (x - m);
    })));
  }
  __name(sd, "sd");
  function median(a) {
    var b = a.slice().sort(function(x, y) {
      return x - y;
    }), n = b.length;
    return n % 2 ? b[(n - 1) / 2] : (b[n / 2 - 1] + b[n / 2]) / 2;
  }
  __name(median, "median");
  function fmtSet(a) {
    return "{" + a.join("; ") + "}";
  }
  __name(fmtSet, "fmtSet");
  var NOMLAR = ["o'quvchilar", "talabalar", "ishchilar", "mijozlar", "haydovchilar", "o'qituvchilar", "sportchilar", "sayyohlar"];
  var OBJ = ["kitob", "telefon", "daraxt", "mashina", "uy", "o'quvchi", "stol"];
  G.t99 = function(L) {
    var k = pick(lv(L, [0, 1, 2], [1, 3, 4, 5], [4, 6, 7]));
    if (k === 0) {
      var c = R2(10, 40), A = [c - 1, c, c, c, c + 1], B = [c - 9, c - 4, c, c + 3, c + 10];
      var swap = R2(0, 1), X = swap ? B : A, Y = swap ? A : B, ans = swap ? "A" : "B";
      return txtQ(
        "A = " + fmtSet(X) + " va B = " + fmtSet(Y) + " to'plamlarining o'rta qiymati teng. Qaysi to'plamning standart og'ishi katta?",
        ans,
        ["A", "B", "Teng", "Aniqlab bo'lmaydi"],
        ["Standart og'ish \u2014 qiymatlar o'rtachadan qanchalik tarqoqligi. " + (swap ? "A" : "B") + " to'plamda qiymatlar o'rtachadan uzoqroq \u2192 og'ish katta."],
        "A/B"
      );
    }
    if (k === 1) {
      var N = pick([800, 1200, 1500, 2e3, 2400, 3e3]), n = pick([50, 100, 150, 200]), p = pick([20, 25, 30, 35, 40, 45, 60]);
      var est = N * p / 100;
      return numQ(
        "Shahardagi " + N + " nafar " + pick(NOMLAR) + "dan tasodifiy " + n + " nafari so'rovda qatnashdi; ularning " + p + '% i "ha" dedi. Butun guruhda taxminan nechta kishi "ha" deydi?',
        est,
        ["Tasodifiy tanlanma natijasi butun guruhga ko'chiriladi: " + N + " \xB7 " + p + "% = " + est]
      );
    }
    if (k === 2) {
      var opts = [
        ["Maktabning barcha o'quvchilari ro'yxatidan tasodifiy 100 tasini tanlash", 1],
        ["Faqat sport to'garagidagi o'quvchilarni so'rash", 0],
        ["Ertalab birinchi kelgan 100 o'quvchini so'rash", 0],
        ["Ixtiyoriy javob beradiganlarni internetda so'rash", 0]
      ];
      return txtQ(
        "Maktab o'quvchilarining o'rtacha uyqu vaqtini aniqlash uchun qaysi tanlanma usuli natijani butun maktabga ko'chirishga imkon beradi?",
        opts[0][0],
        opts.slice(1).map(function(o) {
          return o[0];
        }),
        ["Faqat tasodifiy tanlanma (hamma o'quvchida teng imkoniyat) butun maktab haqida xulosa qilishga asos beradi. Qolganlari \u2014 noxolis (biased) tanlanma."]
      );
    }
    if (k === 3) {
      var pc = R2(30, 70), me = pick([2, 3, 4, 5]);
      var lo = pc - me, hi = pc + me;
      return txtQ(
        "So'rov natijasi: " + pc + "% \xB1 " + me + "% (xatolik chegarasi). Haqiqiy foiz qaysi oraliqda bo'lishi kutiladi?",
        lo + "% \u2013 " + hi + "%",
        [pc - 2 * me + "% \u2013 " + (pc + 2 * me) + "%", pc + "% \u2013 " + (pc + me) + "%", pc - me + "% \u2013 " + pc + "%"],
        ["Oraliq = natija \u2213 xatolik chegarasi: " + pc + " \u2212 " + me + " = " + lo + ", " + pc + " + " + me + " = " + hi],
        "oraliq"
      );
    }
    if (k === 4) {
      var n1 = pick([50, 100, 200]), n2 = n1 * pick([4, 9, 16]);
      return txtQ(
        "Ikki so'rov o'tkazildi: birinchisida " + n1 + " kishi, ikkinchisida " + n2 + " kishi (ikkalasi ham tasodifiy). Qaysi so'rovning xatolik chegarasi kichikroq?",
        "Ikkinchi (" + n2 + " kishi)",
        ["Birinchi (" + n1 + " kishi)", "Teng", "Aniqlab bo'lmaydi"],
        ["Tanlanma qancha katta bo'lsa, xatolik chegarasi shuncha kichik bo'ladi (\u2248 1/\u221An)."]
      );
    }
    if (k === 5) {
      var m0 = R2(20, 60), d = pick([1, 2, 3, 5]), set = shuffle([m0 - d, m0 - d, m0 + d, m0 + d]);
      return numQ(
        fmtSet(set) + " to'plamning standart og'ishini toping.",
        d,
        ["O'rtacha = " + m0 + ". Har qiymat o'rtachadan " + d + " ga farq qiladi \u2192 og'ishlar kvadrati " + d * d + ", o'rtachasi " + d * d + ", ildizi " + d + "."],
        "son",
        [d + 1, d + 2, 2 * d, d * d].filter(function(x) {
          return x !== d;
        })
      );
    }
    if (k === 6) {
      var base = R2(10, 50), add = pick([5, 10, 20]);
      var setA = [base, base + 2, base + 4, base + 6, base + 8], setB = setA.map(function(x) {
        return x + add;
      });
      return txtQ(
        "B to'plam A to'plamning har bir qiymatiga " + add + " qo'shib hosil qilingan: A = " + fmtSet(setA) + ", B = " + fmtSet(setB) + ". Qaysi tasdiq to'g'ri?",
        "O'rtachalar " + add + " ga farq qiladi, standart og'ishlar teng",
        ["O'rtachalar teng, standart og'ishlar " + add + " ga farq qiladi", "Ikkalasi ham " + add + " ga farq qiladi", "Ikkalasi ham teng"],
        ["Hamma qiymatga bir xil son qo'shilsa, o'rtacha shu songa siljiydi, tarqoqlik (standart og'ish) o'zgarmaydi."]
      );
    }
    var tot = pick([2e3, 5e3, 1e4]), pr = R2(20, 60), m = pick([2, 3, 4]);
    var lo2 = tot * (pr - m) / 100, hi2 = tot * (pr + m) / 100;
    return txtQ(
      tot + " kishilik shaharda tasodifiy so'rov: " + pr + "% \xB1 " + m + "% kishi velosiped haydaydi. Velosiped haydaydiganlar soni qaysi oraliqda bo'lishi kutiladi?",
      lo2 + " \u2013 " + hi2,
      [tot * pr / 100 + " \u2013 " + hi2, tot * (pr - 2 * m) / 100 + " \u2013 " + tot * (pr + 2 * m) / 100, lo2 + " \u2013 " + tot * pr / 100],
      ["Foiz oralig'i " + (pr - m) + "%\u2013" + (pr + m) + "%. " + tot + " ning " + (pr - m) + "% = " + lo2 + ", " + (pr + m) + "% = " + hi2],
      "oraliq"
    );
  };
  function dotPlot() {
    var vals = [], desc = [], start = R2(1, 5);
    for (var v = start; v < start + 5; v++) {
      var c = R2(0, 5);
      if (c) {
        desc.push(v + " \u2192 " + c + " ta");
        for (var j = 0; j < c; j++) vals.push(v);
      }
    }
    if (vals.length < 3) return dotPlot();
    return { vals, desc: desc.join(", ") };
  }
  __name(dotPlot, "dotPlot");
  G.t100 = function(L) {
    var k = pick(lv(L, [0, 1, 2], [2, 3, 4, 5], [5, 6, 7]));
    if (k === 0) {
      var d = dotPlot();
      return numQ("Nuqtali diagrammada qiymatlar: " + d.desc + ". Ma'lumotlar nechta?", d.vals.length, ["Nuqtalar sonini qo'shamiz: " + d.vals.length]);
    }
    if (k === 1) {
      var d1 = dotPlot(), cnt = {};
      d1.vals.forEach(function(v) {
        cnt[v] = (cnt[v] || 0) + 1;
      });
      var best = Object.keys(cnt).sort(function(a, b) {
        return cnt[b] - cnt[a];
      });
      if (cnt[best[0]] === cnt[best[1]]) return G.t100(L);
      return numQ("Nuqtali diagrammada qiymatlar: " + d1.desc + ". Moda (eng ko'p uchraydigan qiymat)?", +best[0], ["Eng ko'p nuqta " + best[0] + " ustida (" + cnt[best[0]] + " ta)."]);
    }
    if (k === 2) {
      var d2 = dotPlot(), med = median(d2.vals);
      if (med !== Math.floor(med)) return G.t100(L);
      return numQ("Nuqtali diagrammada qiymatlar: " + d2.desc + ". Mediana?", med, ["Jami " + d2.vals.length + " ta qiymat, tartiblab o'rtadagisini olamiz: " + med]);
    }
    var mn = R2(2, 10), q1 = mn + R2(2, 6), me = q1 + R2(2, 6), q3 = me + R2(2, 6), mx = q3 + R2(2, 8);
    var box = "Quti diagrammasi: eng kichik = " + mn + ", Q1 = " + q1 + ", mediana = " + me + ", Q3 = " + q3 + ", eng katta = " + mx + ". ";
    if (k === 3) return numQ(box + "Kvartillararo kenglik (IQR)?", q3 - q1, ["IQR = Q3 \u2212 Q1 = " + q3 + " \u2212 " + q1 + " = " + (q3 - q1)]);
    if (k === 4) return numQ(box + "Kenglik (range)?", mx - mn, ["Kenglik = eng katta \u2212 eng kichik = " + mx + " \u2212 " + mn + " = " + (mx - mn)]);
    if (k === 5) {
      var c5 = pick([["Q1 dan Q3 gacha", 50], ["medianadan kattasi", 50], ["Q3 dan kattasi", 25], ["Q1 dan kichigi", 25], ["eng kichikdan medianagacha", 50]]);
      return numQ(box + "Ma'lumotlarning necha foizi " + c5[0] + " oraliqda?", c5[1], ["Quti diagrammasi ma'lumotni 4 ta 25% lik bo'lakka bo'ladi: " + c5[0] + " \u2192 " + c5[1] + "%"], "foiz", [25, 50, 75, 100].filter(function(x) {
        return x !== c5[1];
      }));
    }
    var w = pick([5, 10, 20]), st = pick([0, 10, 20]), cs = [R2(2, 8), R2(3, 10), R2(2, 9), R2(1, 7)], tot = sum(cs);
    var lab = cs.map(function(c, i2) {
      return st + i2 * w + "\u2013" + (st + (i2 + 1) * w) + ": " + c + " ta";
    }).join(", ");
    if (k === 6) {
      var acc = 0, idx = 0, half = (tot + 1) / 2;
      for (var i = 0; i < cs.length; i++) {
        acc += cs[i];
        if (acc >= half) {
          idx = i;
          break;
        }
      }
      return txtQ("Gistogramma oraliqlari va chastotalar: " + lab + ". Mediana qaysi oraliqda?", st + idx * w + "\u2013" + (st + (idx + 1) * w), cs.map(function(c, i2) {
        return st + i2 * w + "\u2013" + (st + (i2 + 1) * w);
      }), ["Jami " + tot + " ta. O'rtadagi (" + Math.ceil(half) + "-) qiymat yig'ib borilganda " + (st + idx * w) + "\u2013" + (st + (idx + 1) * w) + " oraliqqa tushadi."], "oraliq");
    }
    var j = R2(0, 3), pcnt = Math.round(cs[j] / tot * 100);
    return numQ("Gistogramma: " + lab + ". Ma'lumotlarning necha foizi " + (st + j * w) + "\u2013" + (st + (j + 1) * w) + " oraliqda? (butun songacha yaxlitlang)", pcnt, [cs[j] + " / " + tot + " \xB7 100% \u2248 " + pcnt + "%"], "foiz");
  };
  var XN = ["soat", "kun", "yil", "kg", "km"], YN = ["ball", "so'm (ming)", "daraja", "dona", "sm"];
  G.t101 = function(L) {
    var k = pick(lv(L, [0, 1], [1, 2, 3], [3, 4, 5]));
    var m = pick([2, 3, 4, 5, -2, -3, 1.5, 0.5]), b = R2(5, 40), xu = pick(XN), yu = pick(YN);
    var eq = "y = " + String(m).replace("-", "\u2212") + "x + " + b;
    if (k === 0) {
      var x0 = R2(2, 12), y0 = m * x0 + b;
      return numQ("Sochilma diagrammaga eng yaxshi moslik chizig'i " + eq + " o'tkazilgan (x \u2014 " + xu + ", y \u2014 " + yu + "). x = " + x0 + " bo'lganda y ning bashorat qiymati?", y0, [m + "\xB7" + x0 + " + " + b + " = " + y0]);
    }
    if (k === 1) return txtQ(
      "Moslik chizig'i " + eq + " (x \u2014 " + xu + ", y \u2014 " + yu + "). Qiyalik " + m + " nimani bildiradi?",
      "x har 1 " + xu + " oshganda y o'rtacha " + Math.abs(m) + " " + yu + " ga " + (m > 0 ? "oshadi" : "kamayadi"),
      ["x = 0 bo'lganda y = " + m, "y har 1 " + yu + " oshganda x " + Math.abs(m) + " ga oshadi", "x = " + m + " bo'lganda y = " + b],
      ["Qiyalik = y ning x bo'yicha o'zgarish tezligi: \u0394y/\u0394x = " + m + "."]
    );
    if (k === 2) return numQ("Moslik chizig'i " + eq + ". y-kesishma (x = 0 bo'lgandagi bashorat) nechaga teng?", b, ["x = 0 \u2192 y = " + b]);
    if (k === 3) {
      var x1 = R2(2, 10), pr = m * x1 + b, res = pick([-6, -4, -3, 3, 4, 6]), act = pr + res;
      return numQ("Moslik chizig'i " + eq + ". Diagrammadagi nuqta (" + x1 + "; " + act + "). Haqiqiy qiymat bashoratdan qanchaga farq qiladi (qoldiq = haqiqiy \u2212 bashorat)?", res, ["Bashorat: " + m + "\xB7" + x1 + " + " + b + " = " + pr + "; qoldiq = " + act + " \u2212 " + pr + " = " + res], "son", [-res, res + 1, res - 1, 0]);
    }
    if (k === 4) {
      var x2 = R2(2, 10), pr2 = m * x2 + b, up = R2(0, 1), act2 = pr2 + (up ? R2(2, 6) : -R2(2, 6));
      return txtQ("Moslik chizig'i " + eq + ". (" + x2 + "; " + act2 + ") nuqta chiziqqa nisbatan qayerda?", up ? "Chiziqdan yuqorida" : "Chiziqdan pastda", ["Chiziqdan pastda", "Chiziqdan yuqorida", "Chiziq ustida"], ["Bashorat " + pr2 + ", haqiqiy " + act2 + " \u2192 " + (up ? "yuqorida" : "pastda")]);
    }
    var xa = R2(1, 5), xb = xa + pick([2, 4, 5]), mm = pick([2, 3, 4]), bb = R2(3, 20), ya = mm * xa + bb, yb = mm * xb + bb;
    return numQ("Eng yaxshi moslik chizig'i (" + xa + "; " + ya + ") va (" + xb + "; " + yb + ") nuqtalardan o'tadi. Chiziqning y-kesishmasi?", bb, ["Qiyalik = (" + yb + " \u2212 " + ya + ")/(" + xb + " \u2212 " + xa + ") = " + mm + "; b = " + ya + " \u2212 " + mm + "\xB7" + xa + " = " + bb]);
  };
  function cx(a, b) {
    return (a === 0 && b !== 0 ? "" : a) + (b === 0 ? "" : (b > 0 ? a === 0 ? "" : " + " : a === 0 ? "\u2212" : " \u2212 ") + (Math.abs(b) === 1 ? "" : Math.abs(b)) + "i");
  }
  __name(cx, "cx");
  G.t102 = function(L) {
    var k = pick(lv(L, [0, 1], [1, 2, 3], [3, 4, 5]));
    if (k === 0) {
      var n = pick([3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 15, 21]), r = ["1", "i", "\u22121", "\u2212i"][n % 4];
      return txtQ("i^" + n + " nechaga teng? (i \u2014 mavhum birlik)", r, ["1", "i", "\u22121", "\u2212i"], ["i\xB2 = \u22121, i\xB3 = \u2212i, i\u2074 = 1; daraja 4 ga bo'linganda qoldiq " + n % 4 + " \u2192 " + r]);
    }
    var a = R2(1, 7), b = R2(1, 7), c = R2(1, 7), d = R2(1, 7);
    if (k === 1) return txtQ("(" + cx(a, b) + ") + (" + cx(c, -d) + ") ni hisoblang.", cx(a + c, b - d), [cx(a + c, b + d), cx(a - c, b - d), cx(a + c, -(b - d))], ["Haqiqiy qismlar: " + a + " + " + c + " = " + (a + c) + "; mavhum: " + b + " \u2212 " + d + " = " + (b - d)]);
    if (k === 2) return numQ("(" + cx(a, b) + ")(" + cx(c, d) + ") ko'paytmasining haqiqiy qismi?", a * c - b * d, ["(a+bi)(c+di) = (ac \u2212 bd) + (ad + bc)i; ac \u2212 bd = " + a * c + " \u2212 " + b * d + " = " + (a * c - b * d)], "son", [a * c + b * d, a * d + b * c, a * c]);
    if (k === 3) return numQ("(" + cx(a, b) + ")(" + cx(c, d) + ") ko'paytmasining mavhum qismi (i oldidagi koeffitsiyent)?", a * d + b * c, ["ad + bc = " + a * d + " + " + b * c + " = " + (a * d + b * c)], "son", [a * c - b * d, a * d - b * c, b * d]);
    if (k === 4) {
      var t = pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17]]);
      return numQ("|" + cx(t[0], pick([1, -1]) * t[1]) + "| ni toping.", t[2], ["|a + bi| = \u221A(a\xB2 + b\xB2) = \u221A(" + t[0] * t[0] + " + " + t[1] * t[1] + ") = " + t[2]]);
    }
    return txtQ("(" + cx(a, b) + ")(" + cx(a, -b) + ") ni hisoblang.", String(a * a + b * b), [String(a * a - b * b), cx(a * a, 2 * a * b), cx(a * a - b * b, 2 * a * b)], ["Qo'shma sonlar ko'paytmasi: a\xB2 + b\xB2 = " + a * a + " + " + b * b + " = " + (a * a + b * b)]);
  };
  S.registerAll(G, {
    t99: "O'rtacha kvadratik chetlanish, tanlanma va xatolik chegarasi",
    t100: "Diagrammalar: nuqtali, quti diagrammasi, gistogramma",
    t101: "Sochilma diagramma va eng yaxshi moslik chizig'i",
    t102: "Kompleks sonlar"
  });
})();

// ka-sinf-modullar.js
(function() {
  "use strict";
  var S = window.kaSavol;
  if (!S) return;
  var H = S.H, R2 = H.R, pick = H.pick, shuffle = H.shuffle, nearW = H.nearW, G = {}, T = {};
  function uniq(a) {
    var s = {}, o = [];
    a.forEach(function(x) {
      x = String(x);
      if (!s[x]) {
        s[x] = 1;
        o.push(x);
      }
    });
    return o;
  }
  __name(uniq, "uniq");
  function numQ(q, a, steps, w) {
    var ws = (w || nearW(a, 5, Math.max(1, Math.round(Math.abs(a) * 0.3) || 1))).filter(function(x) {
      return x !== a && x >= 0;
    });
    return { q, a, hint: "son", w: ws.slice(0, 5), steps };
  }
  __name(numQ, "numQ");
  function txtQ(q, a, w, steps) {
    return { q, a: String(a), hint: "javob", type: "text", w: uniq(w).filter(function(x) {
      return x !== String(a);
    }).slice(0, 4), steps };
  }
  __name(txtQ, "txtQ");
  function lv(L, a, b, c) {
    return L === 1 ? a : L === 2 ? b : c;
  }
  __name(lv, "lv");
  function gcd2(a, b) {
    a = Math.abs(a);
    b = Math.abs(b);
    while (b) {
      var t = a % b;
      a = b;
      b = t;
    }
    return a;
  }
  __name(gcd2, "gcd");
  function fr(n, d) {
    var g2 = gcd2(n, d) || 1;
    n /= g2;
    d /= g2;
    return d === 1 ? String(n) : n + "/" + d;
  }
  __name(fr, "fr");
  function sign(n) {
    return n < 0 ? "(" + n + ")" : String(n);
  }
  __name(sign, "sign");
  var SHAPES = [["uchburchak", 3], ["to'rtburchak", 4], ["beshburchak", 5], ["oltiburchak", 6]];
  var NARSA = ["olma", "daftar", "qalam", "kitob", "koptok", "shar", "konfet", "gul"];
  var ISM = ["Ali", "Vali", "Zuhra", "Malika", "Bobur", "Dilnoza", "Sardor", "Nilufar"];
  G.s1m1 = function(L) {
    var mx = lv(L, 10, 20, 20), k2 = R2(0, 2);
    if (k2 === 0) {
      var a = R2(1, mx - 1);
      return numQ(a + " dan keyin qaysi son keladi?", a + 1, [a + " dan keyingi son \u2014 " + (a + 1)]);
    }
    if (k2 === 1) {
      var b = R2(2, mx);
      return numQ(b + " dan oldin qaysi son keladi?", b - 1, [b + " dan oldingi son \u2014 " + (b - 1)]);
    }
    var x = R2(1, mx), y = R2(1, mx);
    while (y === x) y = R2(1, mx);
    return txtQ("Qaysi son katta: " + x + " yoki " + y + "?", Math.max(x, y), [String(Math.min(x, y)), "Teng"], [Math.max(x, y) + " > " + Math.min(x, y)]);
  };
  G.s1m2 = function(L) {
    var mx = lv(L, 5, 10, 10), a = R2(1, mx), b = R2(1, mx - a + 1 > 0 ? mx - a + 1 : 1);
    if (a + b > mx) b = Math.max(1, mx - a);
    if (R2(0, 1)) return numQ(a + " + " + b + " = ?", a + b, [a + " + " + b + " = " + (a + b)]);
    var s = a + b;
    return numQ(s + " \u2212 " + a + " = ?", b, [s + " \u2212 " + a + " = " + b]);
  };
  G.s1m3 = function(L) {
    var a = R2(lv(L, 5, 7, 9), 9), b = R2(11 - a, 9);
    if (R2(0, 1)) return numQ(a + " + " + b + " = ?", a + b, [a + " + " + (10 - a) + " = 10, keyin 10 + " + (b - (10 - a)) + " = " + (a + b)]);
    var s = a + b;
    return numQ(s + " \u2212 " + b + " = ?", a, [s + " \u2212 " + (s - 10) + " = 10, keyin 10 \u2212 " + (b - (s - 10)) + " = " + a]);
  };
  G.s1m4 = function(L) {
    if (R2(0, 1)) {
      var sh = pick(SHAPES);
      return numQ(sh[0] + "ning nechta tomoni bor?", sh[1], [sh[0] + "da " + sh[1] + " ta tomon va " + sh[1] + " ta uchi bor"], [sh[1] - 1, sh[1] + 1, sh[1] + 2]);
    }
    var n = pick(NARSA), a = R2(2, lv(L, 5, 8, 9)), b = R2(1, lv(L, 4, 8, 9)), who = pick(ISM);
    if (R2(0, 1)) return numQ(who + "da " + a + " ta " + n + " bor edi. Unga yana " + b + " ta " + n + " berishdi. " + who + "da nechta " + n + " bo'ldi?", a + b, [a + " + " + b + " = " + (a + b)]);
    return numQ(who + "da " + (a + b) + " ta " + n + " bor edi. U " + b + " tasini do'stiga berdi. Nechta " + n + " qoldi?", a, [a + b + " \u2212 " + b + " = " + a]);
  };
  G.s2m1 = function(L) {
    var a = R2(lv(L, 10, 20, 30), lv(L, 50, 70, 90)), b = R2(lv(L, 1, 10, 15), Math.min(lv(L, 20, 40, 60), 99 - a));
    if (R2(0, 1)) return numQ(a + " + " + b + " = ?", a + b, ["O'nliklar: " + Math.floor(a / 10) * 10 + " + " + Math.floor(b / 10) * 10 + ", birliklar: " + a % 10 + " + " + b % 10, a + " + " + b + " = " + (a + b)]);
    var s = a + b;
    return numQ(s + " \u2212 " + b + " = ?", a, [s + " \u2212 " + b + " = " + a]);
  };
  G.s2m2 = function(L) {
    var a = R2(2, lv(L, 3, 5, 9)), b = R2(2, lv(L, 5, 9, 9));
    if (R2(0, 2)) return numQ(a + " \xB7 " + b + " = ?", a * b, [a + " ni " + b + " marta qo'shamiz: " + a * b]);
    return numQ(a * b + " : " + a + " = ?", b, [a + " \xB7 " + b + " = " + a * b + ", demak " + a * b + " : " + a + " = " + b]);
  };
  G.s2m3 = function(L) {
    var k2 = R2(0, 2);
    if (k2 === 0) {
      var m = R2(1, lv(L, 3, 6, 9));
      return numQ(m + " m necha sm?", m * 100, ["1 m = 100 sm, " + m + " m = " + m * 100 + " sm"]);
    }
    if (k2 === 1) {
      var d = R2(1, 9);
      return numQ(d + " dm necha sm?", d * 10, ["1 dm = 10 sm"]);
    }
    var h = R2(1, lv(L, 2, 3, 5));
    return numQ(h + " soat necha daqiqa?", h * 60, ["1 soat = 60 daqiqa, " + h + " \xB7 60 = " + h * 60]);
  };
  G.s2m4 = function(L) {
    var n = pick(NARSA), p = R2(2, lv(L, 5, 9, 12)), q = R2(2, lv(L, 4, 6, 9));
    if (R2(0, 1)) return numQ("Bitta " + n + " " + p + " ming so'm turadi. " + q + " ta " + n + " necha ming so'm turadi?", p * q, [p + " \xB7 " + q + " = " + p * q]);
    var who = pick(ISM);
    return numQ(who + "da " + p + " ta " + n + " bor. Ukasida undan " + q + " marta ko'p. Ukasida nechta " + n + " bor?", p * q, ['"' + q + ` marta ko'p" \u2014 ko'paytiramiz: ` + p + " \xB7 " + q + " = " + p * q]);
  };
  G.s3m1 = function(L) {
    var a = R2(lv(L, 2, 3, 6), 9), b = R2(lv(L, 2, 4, 6), 9), k2 = R2(0, 2);
    if (k2 === 0) return numQ(a + " \xB7 " + b + " = ?", a * b, [a + " \xB7 " + b + " = " + a * b]);
    if (k2 === 1) return numQ(a * b + " : " + b + " = ?", a, [a + " \xB7 " + b + " = " + a * b]);
    return numQ(a * b + " : " + a + " + " + b + " = ?", 2 * b, ["Avval bo'lamiz: " + a * b + " : " + a + " = " + b, b + " + " + b + " = " + 2 * b]);
  };
  G.s3m2 = function(L) {
    var a = R2(lv(L, 100, 200, 350), lv(L, 400, 600, 800)), b = R2(lv(L, 10, 50, 120), Math.min(lv(L, 100, 300, 500), 999 - a));
    if (R2(0, 1)) return numQ(a + " + " + b + " = ?", a + b, ["Ustun usulida qo'shamiz: " + (a + b)]);
    return numQ(a + b + " \u2212 " + b + " = ?", a, ["Ustun usulida ayiramiz: " + a]);
  };
  G.s3m3 = function(L) {
    var a = R2(lv(L, 11, 15, 23), lv(L, 25, 48, 99)), b = R2(2, lv(L, 4, 6, 9));
    if (R2(0, 1)) return numQ(a + " \xB7 " + b + " = ?", a * b, [Math.floor(a / 10) * 10 + " \xB7 " + b + " = " + Math.floor(a / 10) * 10 * b + ", " + a % 10 + " \xB7 " + b + " = " + a % 10 * b, "Yig'indi: " + a * b]);
    return numQ(a * b + " : " + b + " = ?", a, [a + " \xB7 " + b + " = " + a * b + ", demak javob " + a]);
  };
  G.s3m4 = function(L) {
    var k2 = R2(0, 2);
    if (k2 === 0) {
      var s = R2(2, lv(L, 9, 15, 25));
      return numQ("Tomoni " + s + " sm bo'lgan kvadratning perimetrini toping (sm).", 4 * s, ["P = 4 \xB7 a = 4 \xB7 " + s + " = " + 4 * s]);
    }
    if (k2 === 1) {
      var a = R2(2, lv(L, 8, 15, 30)), b = R2(1, a - 1);
      return numQ("Tomonlari " + a + " sm va " + b + " sm bo'lgan to'g'ri to'rtburchakning perimetri necha sm?", 2 * (a + b), ["P = 2 \xB7 (a + b) = 2 \xB7 (" + a + " + " + b + ") = " + 2 * (a + b)]);
    }
    var p = R2(3, lv(L, 6, 9, 12)), q = R2(2, 9), r = R2(1, p * q - 1);
    return numQ(p + " ta qutida " + q + " tadan olma bor edi. " + r + " tasi sotildi. Nechta olma qoldi?", p * q - r, [p + " \xB7 " + q + " = " + p * q, p * q + " \u2212 " + r + " = " + (p * q - r)]);
  };
  G.s4m1 = function(L) {
    var n = R2(lv(L, 1e3, 1e4, 1e5), lv(L, 9999, 99999, 999999)), k2 = R2(0, 2), d = String(n);
    if (k2 === 0) {
      var p = pick([["birlik", 0], ["o'nlik", 1], ["yuzlik", 2], ["minglik", 3]]);
      return numQ(n + " sonida " + p[0] + "lar xonasida qaysi raqam turibdi?", +d[d.length - 1 - p[1]], ["O'ngdan " + (p[1] + 1) + "-raqam"], [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].filter(function(x) {
        return x !== +d[d.length - 1 - p[1]];
      }).slice(0, 4));
    }
    if (k2 === 1) {
      var r = pick([10, 100, 1e3]);
      return numQ(n + " sonini " + r + " gacha yaxlitlang.", Math.round(n / r) * r, ["Keyingi raqamga qaraymiz: " + Math.round(n / r) * r]);
    }
    var m = R2(1, 9);
    return numQ(n + " + " + m * 1e3 + " = ?", n + m * 1e3, ["Mingliklarga " + m + " qo'shamiz"]);
  };
  G.s4m2 = function(L) {
    var a = R2(lv(L, 12, 24, 120), lv(L, 50, 99, 999)), b = R2(lv(L, 2, 3, 12), lv(L, 9, 12, 25));
    if (R2(0, 1)) return numQ(a + " \xB7 " + b + " = ?", a * b, ["Ustun usulida: " + a * b]);
    return numQ(a * b + " : " + b + " = ?", a, ["Burchakli bo'lish: " + a]);
  };
  G.s4m3 = function(L) {
    var v = pick(lv(L, [40, 50, 60], [45, 60, 70, 80], [55, 65, 72, 90])), t = R2(2, lv(L, 4, 6, 9)), k2 = R2(0, 2);
    if (k2 === 0) return numQ("Avtomobil " + v + " km/soat tezlik bilan " + t + " soat yurdi. U qancha masofa bosib o'tdi (km)?", v * t, ["S = v \xB7 t = " + v + " \xB7 " + t + " = " + v * t]);
    if (k2 === 1) return numQ("Poyezd " + v * t + " km masofani " + t + " soatda bosib o'tdi. Uning tezligi qancha (km/soat)?", v, ["v = S : t = " + v * t + " : " + t + " = " + v]);
    return numQ("Velosipedchi " + v + " km/soat tezlik bilan " + v * t + " km yo'l bosdi. U necha soat yurdi?", t, ["t = S : v = " + v * t + " : " + v + " = " + t]);
  };
  G.s4m4 = function(L) {
    if (R2(0, 1)) {
      var a = R2(2, lv(L, 9, 15, 30)), b = R2(2, lv(L, 9, 12, 25));
      return numQ("Tomonlari " + a + " sm va " + b + " sm bo'lgan to'g'ri to'rtburchakning yuzini toping (sm\xB2).", a * b, ["S = a \xB7 b = " + a + " \xB7 " + b + " = " + a * b]);
    }
    var d = pick(lv(L, [2, 4, 5], [3, 4, 6, 8], [5, 6, 7, 8, 9])), n = R2(1, d - 1), w = d * R2(2, lv(L, 5, 9, 12));
    return numQ(w + " ning " + n + "/" + d + " qismini toping.", w / d * n, [w + " : " + d + " = " + w / d + " (bir ulush)", w / d + " \xB7 " + n + " = " + w / d * n]);
  };
  G.s5m1 = function(L) {
    var k2 = R2(0, 2);
    if (k2 === 0) {
      var d = pick([2, 3, 5, 9, 10]), ok = d * R2(12, Math.floor(999 / d)), bad = [], g2 = 0;
      while (bad.length < 4 && g2++ < 60) {
        var m = R2(100, 999);
        if (m % d && bad.indexOf(m) < 0) bad.push(m);
      }
      return numQ("Qaysi son " + d + " ga qoldiqsiz bo'linadi?", ok, [d === 2 ? "Oxirgi raqami juft son 2 ga bo'linadi" : d === 3 || d === 9 ? "Raqamlar yig'indisi " + d + " ga bo'linsa, son ham bo'linadi" : "Oxirgi raqami " + (d === 5 ? "0 yoki 5" : "0") + " bo'lgan son " + d + " ga bo'linadi", ok + " : " + d + " = " + ok / d], bad);
    }
    if (k2 === 1) {
      var a = R2(2, lv(L, 6, 9, 12)) * R2(2, 4), b = R2(2, lv(L, 6, 9, 12)) * R2(2, 4);
      return numQ("EKUB(" + a + "; " + b + ") ni toping.", gcd2(a, b), ["Umumiy bo'luvchilarning eng kattasi \u2014 " + gcd2(a, b)]);
    }
    var x = R2(2, lv(L, 6, 9, 12)), y = R2(2, lv(L, 6, 9, 12));
    return numQ("EKUK(" + x + "; " + y + ") ni toping.", x * y / gcd2(x, y), ["EKUK = a\xB7b : EKUB = " + x * y + " : " + gcd2(x, y) + " = " + x * y / gcd2(x, y)]);
  };
  G.s5m2 = function(L) {
    var d = pick(lv(L, [2, 4, 5, 10], [3, 6, 8, 12], [7, 9, 12, 15])), a = R2(1, d - 1), b = R2(1, d - 1), k2 = R2(0, 2);
    if (k2 === 0) return txtQ(a + "/" + d + " + " + b + "/" + d + " = ?", fr(a + b, d), [fr(a + b, d + 1), fr(Math.abs(a - b) || 1, d), a + b + "/" + 2 * d], ["Maxrajlar bir xil \u2014 suratlarni qo'shamiz: " + (a + b) + "/" + d + (gcd2(a + b, d) > 1 ? " = " + fr(a + b, d) : "")]);
    if (k2 === 1) {
      var d2 = d * R2(2, 3), a2 = a * (d2 / d);
      return txtQ(a2 + "/" + d2 + " kasrni qisqartiring.", fr(a2, d2), [a2 + "/" + d, a + "/" + d2, fr(a2 + 1, d2)], ["Surat va maxrajni " + gcd2(a2, d2) + " ga bo'lamiz"]);
    }
    var w = R2(2, lv(L, 3, 5, 9));
    return txtQ(w * d + a + "/" + d + " noto'g'ri kasrni aralash son ko'rinishida yozing.", w + " " + fr(a, d), [w + 1 + " " + fr(a, d), w + " " + a + "/" + (d + 1), w - 1 + " " + fr(a, d)], [w * d + a + " : " + d + " = " + w + " (qoldiq " + a + ")"]);
  };
  G.s5m3 = function(L) {
    var a = R2(10, lv(L, 99, 999, 9999)) / 10, b = R2(10, lv(L, 99, 999, 999)) / 10, k2 = R2(0, 2);
    if (k2 === 0) return numQ(a + " + " + b + " = ?", Math.round((a + b) * 10) / 10, ["Vergulni vergul ostiga yozib qo'shamiz"]);
    if (k2 === 1) {
      var m = pick([10, 100, 1e3]);
      return numQ(a + " \xB7 " + m + " = ?", Math.round(a * m * 10) / 10, ["Vergulni o'ngga " + (String(m).length - 1) + " xona suramiz"]);
    }
    var c = R2(2, 9), e = R2(1, 9);
    return numQ(c + e / 10 + " \xB7 " + c + " = ?", Math.round((c + e / 10) * c * 100) / 100, [c + " \xB7 " + c + " = " + c * c + ", " + e / 10 + " \xB7 " + c + " = " + e * c / 10]);
  };
  G.s5m4 = function(L) {
    var p = pick(lv(L, [10, 25, 50], [5, 20, 30, 75], [12, 15, 35, 60])), n = R2(1, lv(L, 5, 9, 20)) * 100, k2 = R2(0, 1);
    if (k2 === 0) return numQ(n + " ning " + p + "% ini toping.", n * p / 100, [n + " \xB7 " + p + " : 100 = " + n * p / 100]);
    return numQ("Tovar " + n + " ming so'm turardi, narxi " + p + "% arzonlashtirildi. Yangi narxi necha ming so'm?", n - n * p / 100, [p + "% = " + n * p / 100 + " ming", n + " \u2212 " + n * p / 100 + " = " + (n - n * p / 100)]);
  };
  G.s5m5 = function(L) {
    var k2 = R2(0, 1), a = R2(lv(L, 20, 15, 11), lv(L, 70, 85, 89));
    if (k2 === 0) return numQ("Burchak " + a + "\xB0. Unga qo'shni burchak necha gradus?", 180 - a, ["Qo'shni burchaklar yig'indisi 180\xB0: 180 \u2212 " + a + " = " + (180 - a)]);
    var b = R2(20, 120 - a);
    return numQ("Uchburchakning ikki burchagi " + a + "\xB0 va " + b + "\xB0. Uchinchi burchagi necha gradus?", 180 - a - b, ["Burchaklar yig'indisi 180\xB0: 180 \u2212 " + a + " \u2212 " + b + " = " + (180 - a - b)]);
  };
  G.s6m1 = function(L) {
    var a = R2(2, lv(L, 6, 9, 12)), b = R2(2, lv(L, 6, 9, 12)), k2 = R2(2, lv(L, 5, 9, 15)), q = R2(0, 1);
    if (q === 0) return numQ("Proporsiyadagi noma'lumni toping: " + a + " : " + b + " = x : " + b * k2, a * k2, ["x = " + a + " \xB7 " + b * k2 + " : " + b + " = " + a * k2]);
    var t = R2(3, lv(L, 10, 20, 50)), s = a * t;
    return numQ("Ikki son nisbati " + a + " : " + b + " kabi, yig'indisi " + (a + b) * t + ". Kichik sonni toping.", Math.min(a, b) * t, ["Bir ulush: " + (a + b) * t + " : " + (a + b) + " = " + t, Math.min(a, b) + " \xB7 " + t + " = " + Math.min(a, b) * t]);
  };
  G.s6m2 = function(L) {
    var a = R2(-lv(L, 9, 20, 50), lv(L, 9, 20, 50)), b = R2(-lv(L, 9, 20, 50), lv(L, 9, 20, 50)), k2 = R2(0, 2);
    if (k2 === 0) return numQ(sign(a) + " + " + sign(b) + " = ?", a + b, ["Ishoralarni hisobga olib qo'shamiz: " + (a + b)], nearW(a + b, 5, 3).filter(function(x) {
      return x !== a + b;
    }));
    if (k2 === 1) return numQ(sign(a) + " \u2212 " + sign(b) + " = ?", a - b, [a + " \u2212 (" + b + ") = " + a + " + " + -b + " = " + (a - b)], nearW(a - b, 5, 3).filter(function(x) {
      return x !== a - b;
    }));
    var c = R2(2, 9) * pick([1, -1]), d = R2(2, 9) * pick([1, -1]);
    return numQ(sign(c) + " \xB7 " + sign(d) + " = ?", c * d, ["Ishoralar " + (c * d > 0 ? "bir xil \u2014 natija musbat" : "har xil \u2014 natija manfiy") + ": " + c * d], [-c * d, c * d + 1, -(c * d) - 1, c * d - 2].filter(function(x) {
      return x !== c * d;
    }));
  };
  G.s6m3 = function(L) {
    var k2 = R2(0, 1), a = R2(1, 5), b = pick([2, 3, 4, 6]), c = R2(1, 5), d = pick([2, 3, 5, 8]);
    if (k2 === 0) return txtQ(a + "/" + b + " \xB7 " + c + "/" + d + " = ?", fr(a * c, b * d), [fr(a * d, b * c), fr(a + c, b + d), fr(a * c, b + d), fr(a * c + 1, b * d), fr(a * c, b * d + 1)], ["Surat\xB7surat, maxraj\xB7maxraj: " + a * c + "/" + b * d + (gcd2(a * c, b * d) > 1 ? " = " + fr(a * c, b * d) : "")]);
    var m = b * d / gcd2(b, d);
    return txtQ(a + "/" + b + " + " + c + "/" + d + " = ?", fr(a * (m / b) + c * (m / d), m), [fr(a + c, b + d), fr(a * (m / b) + c * (m / d), m + 1), fr(a * (m / b) - c * (m / d) || 1, m)], ["Umumiy maxraj " + m + ": " + a * (m / b) + "/" + m + " + " + c * (m / d) + "/" + m]);
  };
  G.s6m4 = function(L) {
    var a = R2(2, lv(L, 5, 9, 12)), x = R2(-lv(L, 0, 5, 10), lv(L, 9, 12, 20)), b = R2(-lv(L, 9, 20, 30), lv(L, 9, 20, 30)), k2 = R2(0, 1);
    if (k2 === 0) return numQ("Tenglamani yeching: " + a + "x " + (b < 0 ? "\u2212 " + -b : "+ " + b) + " = " + (a * x + b), x, [a + "x = " + (a * x + b) + " \u2212 " + sign(b) + " = " + a * x, "x = " + a * x + " : " + a + " = " + x], nearW(x, 5, 3).filter(function(v) {
      return v !== x;
    }));
    var c = R2(1, a - 1);
    return numQ("Tenglamani yeching: " + a + "x " + (b < 0 ? "\u2212 " + -b : "+ " + b) + " = " + c + "x + " + ((a - c) * x + b), x, [a - c + "x = " + (a - c) * x, "x = " + x], nearW(x, 5, 3).filter(function(v) {
      return v !== x;
    }));
  };
  G.s6m5 = function(L) {
    var x = R2(-9, 9) || 3, y = R2(-9, 9) || -4, ch = ["I", "II", "III", "IV"], q = x > 0 && y > 0 ? "I" : x < 0 && y > 0 ? "II" : x < 0 && y < 0 ? "III" : "IV";
    if (R2(0, 1)) return txtQ("A(" + x + "; " + y + ") nuqta qaysi chorakda joylashgan?", q, ch, ["x " + (x > 0 ? "> 0" : "< 0") + ", y " + (y > 0 ? "> 0" : "< 0") + " \u2192 " + q + " chorak"]);
    var x2 = x + pick([3, 4, 5, 6]) * pick([1, -1]);
    return numQ("A(" + x + "; " + y + ") va B(" + x2 + "; " + y + ") nuqtalar orasidagi masofani toping.", Math.abs(x2 - x), ["Ordinatalar teng, masofa = |" + x2 + " \u2212 " + sign(x) + "| = " + Math.abs(x2 - x)]);
  };
  G.s7m1 = function(L) {
    var a = R2(2, lv(L, 5, 7, 9)), m = R2(2, lv(L, 4, 6, 9)), n = R2(1, lv(L, 3, 5, 8)), k2 = R2(0, 2);
    if (k2 === 0) return txtQ("Soddalashtiring: a^" + m + " \xB7 a^" + n, "a^" + (m + n), ["a^" + m * n, "a^" + Math.abs(m - n), "2a^" + (m + n)], ["Asoslar bir xil \u2014 ko'rsatkichlar qo'shiladi: a^" + (m + n)]);
    if (k2 === 1) return txtQ("Soddalashtiring: (a^" + m + ")^" + n, "a^" + m * n, ["a^" + (m + n), "a^" + Math.abs(m - n), "a^" + m + "^" + n], ["Darajani darajaga oshirganda ko'rsatkichlar ko'paytiriladi: a^" + m * n]);
    var p = R2(1, lv(L, 3, 4, 5));
    return numQ(a + "^" + p + " = ?", Math.pow(a, p), [a + " ni " + p + " marta ko'paytiramiz: " + Math.pow(a, p)]);
  };
  G.s7m2 = function(L) {
    var a = R2(1, lv(L, 3, 5, 9)), b = R2(1, lv(L, 5, 9, 12)), k2 = R2(0, 2);
    if (k2 === 0) return txtQ("Qavsni oching: (x + " + b + ")\xB2", "x\xB2 + " + 2 * b + "x + " + b * b, ["x\xB2 + " + b * b, "x\xB2 + " + b + "x + " + b * b, "x\xB2 + " + 2 * b + "x + " + 2 * b], ["(a + b)\xB2 = a\xB2 + 2ab + b\xB2"]);
    if (k2 === 1) return txtQ("Ko'paytuvchilarga ajrating: x\xB2 \u2212 " + b * b, "(x \u2212 " + b + ")(x + " + b + ")", ["(x \u2212 " + b + ")\xB2", "(x + " + b + ")\xB2", "(x \u2212 " + b * b + ")(x + 1)"], ["a\xB2 \u2212 b\xB2 = (a \u2212 b)(a + b)"]);
    return txtQ("Soddalashtiring: " + a + "x + " + b + " + " + (a + 1) + "x \u2212 " + (b > 1 ? b - 1 : 1), 2 * a + 1 + "x + " + (b - (b > 1 ? b - 1 : 1)), [2 * a + 1 + "x + " + b, 2 * a + "x + 1", 2 * a + 1 + "x \u2212 1"], ["O'xshash hadlarni jamlaymiz"]);
  };
  G.s7m3 = function(L) {
    var x = R2(-lv(L, 3, 5, 9), lv(L, 5, 9, 12)) || 2, y = R2(-lv(L, 3, 5, 9), lv(L, 5, 9, 12)) || -1, a = R2(1, lv(L, 1, 3, 5)), b = R2(1, lv(L, 2, 4, 6));
    if (x === y) y += 1;
    var e1 = x + y, e2 = a * x - b * y;
    return txtQ("Sistemani yeching: { x + y = " + e1 + "; " + (a === 1 ? "" : a) + "x \u2212 " + (b === 1 ? "" : b) + "y = " + e2 + " }. (x; y) = ?", "(" + x + "; " + y + ")", ["(" + y + "; " + x + ")", "(" + (x + 1) + "; " + (y - 1) + ")", "(" + -x + "; " + -y + ")"], ["Birinchidan x = " + e1 + " \u2212 y, ikkinchiga qo'yamiz", "y = " + y + ", x = " + x]);
  };
  G.s7m4 = function(L) {
    var k2 = R2(0, 1), a = R2(20, 80);
    if (k2 === 0) {
      var b = R2(20, 150 - a);
      return numQ("Uchburchakning burchaklari " + a + "\xB0, " + b + "\xB0 va x. x ni toping.", 180 - a - b, ["x = 180 \u2212 " + a + " \u2212 " + b + " = " + (180 - a - b)]);
    }
    var t = pick([["ichki almashinuvchi", true], ["mos", true], ["bir tomonli ichki", false]]);
    return numQ("Ikki parallel to'g'ri chiziq kesuvchi bilan kesilgan. Burchaklardan biri " + a + "\xB0. Unga " + t[0] + " burchak necha gradus?", t[1] ? a : 180 - a, [t[1] ? "Bunday burchaklar teng: " + a + "\xB0" : "Bir tomonli ichki burchaklar yig'indisi 180\xB0: " + (180 - a) + "\xB0"]);
  };
  G.s8m1 = function(L) {
    var a = R2(2, lv(L, 9, 12, 20)), k2 = R2(0, 2);
    if (k2 === 0) return numQ("\u221A" + a * a + " = ?", a, [a + "\xB2 = " + a * a]);
    if (k2 === 1) {
      var b = pick([2, 3, 5]);
      return txtQ("\u221A" + a * a * b + " ni soddalashtiring.", a + "\u221A" + b, [b + "\u221A" + a, "\u221A" + a * b, a * b + "\u221A" + a], ["\u221A(" + a * a + " \xB7 " + b + ") = " + a + "\u221A" + b]);
    }
    var c = R2(2, 9);
    return numQ("\u221A" + c * c * 4 + " \xB7 \u221A9 \u2212 " + c + " = ?", 2 * c * 3 - c, ["\u221A" + c * c * 4 + " = " + 2 * c + ", \u221A9 = 3", 2 * c + " \xB7 3 \u2212 " + c + " = " + (6 * c - c)]);
  };
  G.s8m2 = function(L) {
    var x1 = R2(-lv(L, 5, 9, 12), lv(L, 5, 9, 12)), x2 = R2(-lv(L, 5, 9, 12), lv(L, 5, 9, 12));
    if (x1 === x2) x2 += 2;
    var p = -(x1 + x2), q = x1 * x2, k2 = R2(0, 1);
    var eq = "x\xB2 " + (p === 0 ? "" : (p < 0 ? "\u2212 " + (-p === 1 ? "" : -p) : "+ " + (p === 1 ? "" : p)) + "x ") + (q < 0 ? "\u2212 " + -q : "+ " + q) + " = 0";
    if (k2 === 0) return txtQ("Tenglamani yeching: " + eq, Math.min(x1, x2) + "; " + Math.max(x1, x2), [-x1 + "; " + -x2, x1 + "; " + (x2 + 1), String(x1)], ["Vyet teoremasi: x\u2081 + x\u2082 = " + -p + ", x\u2081 \xB7 x\u2082 = " + q, "Ildizlar: " + Math.min(x1, x2) + " va " + Math.max(x1, x2)]);
    return numQ(eq + " tenglama ildizlarining yig'indisini toping.", x1 + x2, ["Vyet: x\u2081 + x\u2082 = \u2212b/a = " + (x1 + x2)], nearW(x1 + x2, 5, 3).filter(function(v) {
      return v !== x1 + x2;
    }));
  };
  G.s8m3 = function(L) {
    var t = pick(lv(L, [[3, 4, 5], [6, 8, 10]], [[5, 12, 13], [8, 15, 17], [9, 12, 15]], [[7, 24, 25], [20, 21, 29], [12, 35, 37]])), k2 = R2(0, 2);
    if (k2 === 0) return numQ("To'g'ri burchakli uchburchakning katetlari " + t[0] + " va " + t[1] + ". Gipotenuzani toping.", t[2], ["c\xB2 = " + t[0] + "\xB2 + " + t[1] + "\xB2 = " + (t[0] * t[0] + t[1] * t[1]) + ", c = " + t[2]]);
    if (k2 === 1) return numQ("Gipotenuza " + t[2] + ", bir katet " + t[0] + ". Ikkinchi katetni toping.", t[1], ["b\xB2 = " + t[2] + "\xB2 \u2212 " + t[0] + "\xB2 = " + (t[2] * t[2] - t[0] * t[0]) + ", b = " + t[1]]);
    var d = R2(3, lv(L, 8, 12, 20)), e = R2(3, lv(L, 8, 12, 20));
    return numQ("Rombning diagonallari " + 2 * d + " va " + 2 * e + ". Yuzini toping.", 2 * d * e, ["S = d\u2081 \xB7 d\u2082 / 2 = " + 2 * d + " \xB7 " + 2 * e + " / 2 = " + 2 * d * e]);
  };
  G.s8m4 = function(L) {
    var a = R2(2, lv(L, 5, 9, 12)), b = R2(1, lv(L, 5, 9, 12)), k2 = R2(0, 1);
    if (k2 === 0) return txtQ("Kasrni qisqartiring: (x\xB2 \u2212 " + b * b + ") / (x \u2212 " + b + ")", "x + " + b, ["x \u2212 " + b, "x\xB2 + " + b, "1/(x + " + b + ")"], ["Surat: (x \u2212 " + b + ")(x + " + b + "), qisqargach x + " + b]);
    return txtQ("Kasrning aniqlanish sohasini toping: " + a + " / (x \u2212 " + b + ")", "x \u2260 " + b, ["x \u2260 " + a, "x \u2260 0", "x \u2260 \u2212" + b], ["Maxraj nolga teng bo'lmasligi kerak: x \u2212 " + b + " \u2260 0"]);
  };
  G.s9m1 = function(L) {
    var a = R2(-lv(L, 3, 6, 9), lv(L, 3, 6, 9)) || 2, c = R2(-9, 9) || -3, k2 = R2(0, 1);
    if (k2 === 0) return txtQ("y = (x \u2212 " + sign(a) + ")\xB2 + " + sign(c) + " parabolaning uchini toping.", "(" + a + "; " + c + ")", ["(" + -a + "; " + c + ")", "(" + c + "; " + a + ")", "(" + a + "; " + -c + ")"], ["y = (x \u2212 m)\xB2 + n ko'rinishida uchi (m; n)"]);
    var x1 = R2(-5, 2), x2 = x1 + R2(2, 6);
    return txtQ("Tengsizlikni yeching: (x \u2212 " + sign(x1) + ")(x \u2212 " + sign(x2) + ") < 0", "(" + x1 + "; " + x2 + ")", ["(\u2212\u221E; " + x1 + ") \u222A (" + x2 + "; +\u221E)", "[" + x1 + "; " + x2 + "]", "(" + x2 + "; +\u221E)"], ["Ildizlar " + x1 + " va " + x2 + ", parabola tarmoqlari yuqoriga \u2014 ildizlar orasida manfiy"]);
  };
  G.s9m2 = function(L) {
    var a1 = R2(-lv(L, 5, 10, 20), lv(L, 10, 20, 30)), d = R2(-lv(L, 0, 5, 9), lv(L, 9, 9, 12)) || 3, n = R2(lv(L, 5, 8, 10), lv(L, 10, 20, 30)), k2 = R2(0, 1);
    if (k2 === 0) return numQ("Arifmetik progressiyada a\u2081 = " + a1 + ", d = " + d + ". a" + n + " ni toping.", a1 + (n - 1) * d, ["a\u2099 = a\u2081 + (n \u2212 1)d = " + a1 + " + " + (n - 1) + " \xB7 " + sign(d) + " = " + (a1 + (n - 1) * d)], nearW(a1 + (n - 1) * d, 5, 4).filter(function(v) {
      return v !== a1 + (n - 1) * d;
    }));
    var b1 = R2(1, 5), q = pick([2, 3]), m = R2(3, lv(L, 4, 5, 6));
    return numQ("Geometrik progressiyada b\u2081 = " + b1 + ", q = " + q + ". b" + m + " ni toping.", b1 * Math.pow(q, m - 1), ["b\u2099 = b\u2081 \xB7 q^(n\u22121) = " + b1 + " \xB7 " + q + "^" + (m - 1) + " = " + b1 * Math.pow(q, m - 1)]);
  };
  G.s9m3 = function(L) {
    var tab = [["sin 30\xB0", "1/2"], ["cos 60\xB0", "1/2"], ["sin 90\xB0", "1"], ["cos 0\xB0", "1"], ["tg 45\xB0", "1"], ["sin 45\xB0", "\u221A2/2"], ["cos 45\xB0", "\u221A2/2"], ["sin 60\xB0", "\u221A3/2"], ["cos 30\xB0", "\u221A3/2"], ["tg 60\xB0", "\u221A3"], ["tg 30\xB0", "\u221A3/3"], ["cos 90\xB0", "0"]];
    var t = pick(tab.slice(0, lv(L, 5, 9, 12)));
    if (R2(0, 1)) return txtQ(t[0] + " = ?", t[1], ["1/2", "\u221A3/2", "\u221A2/2", "1", "0", "\u221A3"], ["Jadval qiymati: " + t[0] + " = " + t[1]]);
    var p = pick([[3, 4, 5], [6, 8, 10], [5, 12, 13]]);
    return txtQ("To'g'ri burchakli uchburchakda katetlar " + p[0] + " va " + p[1] + ", gipotenuza " + p[2] + ". Kichik o'tkir burchakning sinusi nimaga teng?", fr(p[0], p[2]), [fr(p[1], p[2]), fr(p[0], p[1]), fr(p[1], p[0])], ["sin = qarshi katet / gipotenuza = " + p[0] + "/" + p[2]]);
  };
  G.s9m4 = function(L) {
    var r = R2(2, lv(L, 7, 10, 15)), k2 = R2(0, 2);
    if (k2 === 0) return txtQ("Radiusi " + r + " bo'lgan aylananing uzunligini toping.", 2 * r + "\u03C0", [r + "\u03C0", r * r + "\u03C0", 4 * r + "\u03C0"], ["C = 2\u03C0r = 2 \xB7 \u03C0 \xB7 " + r + " = " + 2 * r + "\u03C0"]);
    if (k2 === 1) return txtQ("Radiusi " + r + " bo'lgan doiraning yuzini toping.", r * r + "\u03C0", [2 * r + "\u03C0", r + "\u03C0", 2 * r * r + "\u03C0"], ["S = \u03C0r\xB2 = \u03C0 \xB7 " + r + "\xB2 = " + r * r + "\u03C0"]);
    var kk = R2(2, 4), s = R2(2, 9);
    return numQ("Ikki o'xshash uchburchakning o'xshashlik koeffitsiyenti " + kk + ". Kichigining yuzi " + s + " bo'lsa, kattasining yuzi qancha?", s * kk * kk, ["Yuzalar nisbati k\xB2 = " + kk * kk, s + " \xB7 " + kk * kk + " = " + s * kk * kk]);
  };
  G.s9m5 = function(L) {
    var n = R2(lv(L, 6, 10, 20), lv(L, 10, 20, 40)), m = R2(1, n - 1);
    if (R2(0, 1)) return txtQ("Qutida " + m + " ta qizil va " + (n - m) + " ta ko'k shar bor. Tavakkaliga olingan shar qizil bo'lish ehtimoli qancha?", fr(m, n), [fr(n - m, n), fr(m, n - m), fr(1, n)], ["P = qulay / barcha = " + m + "/" + n + (gcd2(m, n) > 1 ? " = " + fr(m, n) : "")]);
    var e = pick([["juft son", 3, "2, 4, 6"], ["3 dan katta son", 3, "4, 5, 6"], ["tub son", 3, "2, 3, 5"], ["6 ga bo'linuvchi son", 1, "6"], ["5 dan kichik son", 4, "1, 2, 3, 4"]]);
    return txtQ("O'yin kubigi tashlanganda " + e[0] + " tushish ehtimoli qancha?", fr(e[1], 6), [fr(e[1] + 1, 6), fr(e[1], 5), "1/6", "1/2"], ["Qulay hollar: " + e[2] + " (" + e[1] + " ta), hammasi 6 ta: " + fr(e[1], 6)]);
  };
  var MODULLAR = {
    1: { bosqich: "Boshlang'ich", mod: [
      { id: "s1m1", nom: "1 dan 20 gacha sonlar", qisqa: "Sonlarni sanash va taqqoslash (katta, kichik, teng), oldingi va keyingi sonni topish. Son o'qi \u2014 sonlar tartib bilan joylashgan to'g'ri chiziq." },
      { id: "s1m2", nom: "10 ichida qo'shish va ayirish", qisqa: "Qo'shish \u2014 birlashtirish (+), ayirish \u2014 olib qo'yish (\u2212). Qo'shishda: qo'shiluvchilar va yig'indi; ayirishda: kamayuvchi, ayriluvchi va ayirma." },
      { id: "s1m3", nom: "20 ichida o'nlikdan o'tib qo'shish va ayirish", qisqa: "Avval 10 gacha to'ldiramiz, keyin qolganini qo'shamiz: 8 + 5 = 8 + 2 + 3 = 13. Ayirishda avval 10 gacha ayiramiz, keyin qolganini ayiramiz: 13 \u2212 5 = 13 \u2212 3 \u2212 2 = 8." },
      { id: "s1m4", nom: "Shakllar va sodda masalalar", qisqa: "Uchburchak, to'rtburchak, doira; shaklning tomonlari va uchlari. Bir amalli matnli masalalar: \xABbo'ldi\xBB \u2014 qo'shamiz, \xABqoldi\xBB \u2014 ayiramiz." }
    ] },
    2: { bosqich: "Boshlang'ich", mod: [
      { id: "s2m1", nom: "100 ichida qo'shish va ayirish", qisqa: "Ikki xonali sonlarni o'nliklar va birliklar bo'yicha qo'shish va ayirish, ustun usuli, o'nlikdan o'tish. Tekshirish: ayirmaga ayriluvchini qo'shsak, kamayuvchi hosil bo'ladi." },
      { id: "s2m2", nom: "Ko'paytirish va bo'lish jadvali (2\u20135)", qisqa: "Ko'paytirish \u2014 bir xil qo'shiluvchilar yig'indisi: 3 \xB7 4 = 3 + 3 + 3 + 3. Bo'lish \u2014 ko'paytirishga teskari amal." },
      { id: "s2m3", nom: "Uzunlik, vaqt, massa birliklari", qisqa: "1 m = 10 dm = 100 sm, 1 soat = 60 daqiqa, 1 kg = 1000 g. Bir birlikdan boshqa birlikka o'tish." },
      { id: "s2m4", nom: `Matnli masalalar: narx, "marta ko'p"`, qisqa: "\xAB3 marta ko'p\xBB \u2014 ko'paytiramiz, \xAB3 marta kam\xBB \u2014 bo'lamiz. Narx \xB7 miqdor = qiymat." }
    ] },
    3: { bosqich: "Boshlang'ich", mod: [
      { id: "s3m1", nom: "Ko'paytirish va bo'lish jadvali (to'liq)", qisqa: "2 dan 9 gacha sonlarga ko'paytirish va bo'lish jadvali. Amallar tartibi: avval qavs ichidagi amallar, keyin ko'paytirish va bo'lish, so'ng qo'shish va ayirish." },
      { id: "s3m2", nom: "1000 ichida qo'shish va ayirish", qisqa: "Uch xonali sonlar: yuzliklar, o'nliklar, birliklar. Ustun usulida qo'shish va ayirish, keyingi xonaga o'tish." },
      { id: "s3m3", nom: "Jadvaldan tashqari ko'paytirish va bo'lish", qisqa: "Ikki xonali sonni bir xonali songa ko'paytirish: o'nliklar va birliklarni alohida ko'paytirib, natijalarni qo'shamiz. Qoldiqli bo'lish." },
      { id: "s3m4", nom: "Perimetr va ikki amalli masalalar", qisqa: "Perimetr \u2014 barcha tomonlar uzunliklarining yig'indisi. Kvadratning perimetri P = 4a, to'g'ri to'rtburchakniki P = 2(a + b)." }
    ] },
    4: { bosqich: "Boshlang'ich", mod: [
      { id: "s4m1", nom: "Ko'p xonali sonlar", qisqa: "Minglar va millionlar sinfi; xona birliklari; sonlarni yaxlitlash va taqqoslash." },
      { id: "s4m2", nom: "Ustun ko'paytirish va burchakli bo'lish", qisqa: "Ko'p xonali sonni ikki xonali songa ustun usulida ko'paytirish, burchakli bo'lish, natijani teskari amal bilan tekshirish." },
      { id: "s4m3", nom: "Tezlik, vaqt, masofa", qisqa: "S = v \xB7 t, v = S : t, t = S : v. Qarama-qarshi yo'nalishda va bir tomonga harakatga doir masalalar." },
      { id: "s4m4", nom: "Yuza va ulushlar (kasr tushunchasi)", qisqa: "To'g'ri to'rtburchakning yuzi S = a \xB7 b (sm\xB2, m\xB2). Sonning qismini topish: avval maxrajga bo'lamiz, keyin suratga ko'paytiramiz." }
    ] },
    5: { bosqich: "Tayanch o'rta", mod: [
      { id: "s5m1", nom: "Natural sonlar va bo'linish", qisqa: "2, 3, 5, 9, 10 ga bo'linish belgilari; tub va murakkab sonlar; EKUB va EKUK." },
      { id: "s5m2", nom: "Oddiy kasrlar", qisqa: "Surat va maxraj, to'g'ri va noto'g'ri kasrlar, aralash son, kasrlarni qisqartirish, bir xil maxrajli kasrlar ustida amallar." },
      { id: "s5m3", nom: "O'nli kasrlar", qisqa: "O'nli kasrlarni o'qish va yozish, taqqoslash, qo'shish va ayirish, 10, 100, 1000 ga hamda natural songa ko'paytirish." },
      { id: "s5m4", nom: "Foizlar", qisqa: "1% \u2014 sonning yuzdan bir qismi. Sonning foizini topish, foiziga ko'ra sonni topish, narxning arzonlashishi va qimmatlashishi." },
      { id: "s5m5", nom: "Burchaklar va uchburchak", qisqa: "Burchak turlari, burchakni transportir bilan o'lchash, qo'shni va vertikal burchaklar, uchburchak burchaklari yig'indisi 180\xB0." }
    ] },
    6: { bosqich: "Tayanch o'rta", mod: [
      { id: "s6m1", nom: "Nisbat va proporsiya", qisqa: "a : b nisbat, proporsiyaning asosiy xossasi (a : b = c : d bo'lsa, a \xB7 d = b \xB7 c), to'g'ri va teskari proporsional miqdorlar, masshtab." },
      { id: "s6m2", nom: "Butun sonlar", qisqa: "Musbat va manfiy sonlar, sonning moduli, son o'qi, turli ishorali sonlarni qo'shish, ayirish, ko'paytirish va bo'lish." },
      { id: "s6m3", nom: "Ratsional sonlar ustida amallar", qisqa: "Turli maxrajli kasrlarni qo'shish va ayirish (umumiy maxrajga keltirib), kasrlarni ko'paytirish va bo'lish (bo'luvchiga teskari kasrga ko'paytirib)." },
      { id: "s6m4", nom: "Chiziqli tenglamalar", qisqa: "Hadlarni qarama-qarshi ishora bilan tenglamaning boshqa qismiga o'tkazish, o'xshash hadlarni ixchamlash, ax = b (a \u2260 0) dan x = b/a." },
      { id: "s6m5", nom: "Koordinata tekisligi", qisqa: "Abssissa va ordinata, koordinata choraklari, nuqtalarni belgilash, koordinatalar bo'yicha masofa." }
    ] },
    7: { bosqich: "Tayanch o'rta", mod: [
      { id: "s7m1", nom: "Natural ko'rsatkichli daraja", qisqa: "a\u1D50 \xB7 a\u207F = a\u1D50\u207A\u207F, a\u1D50 : a\u207F = a\u1D50\u207B\u207F (a \u2260 0, m > n), (a\u1D50)\u207F = a\u1D50\u207F, (ab)\u207F = a\u207Fb\u207F. Sonning standart shakli." },
      { id: "s7m2", nom: "Ko'phadlar va qisqa ko'paytirish formulalari", qisqa: "Birhad va ko'phad, o'xshash hadlarni ixchamlash, (a \xB1 b)\xB2 = a\xB2 \xB1 2ab + b\xB2, a\xB2 \u2212 b\xB2 = (a \u2212 b)(a + b), ko'paytuvchilarga ajratish." },
      { id: "s7m3", nom: "Chiziqli tenglamalar sistemasi", qisqa: "O'rniga qo'yish va qo'shish usullari, grafik usul; sistemaning yechimi \u2014 ikkala tenglamani ham qanoatlantiradigan (x; y) sonlar jufti." },
      { id: "s7m4", nom: "Uchburchaklar va parallel to'g'ri chiziqlar", qisqa: "Uchburchaklar tengligi alomatlari, teng yonli uchburchak, uchburchak burchaklarining yig'indisi, parallel to'g'ri chiziqlar va kesuvchi hosil qilgan mos va ichki almashinuvchi burchaklar." }
    ] },
    8: { bosqich: "Tayanch o'rta", mod: [
      { id: "s8m1", nom: "Kvadrat ildizlar", qisqa: "\u221A(a\xB2) = |a|, \u221A(ab) = \u221Aa \xB7 \u221Ab (a \u2265 0, b \u2265 0), ko'paytuvchini ildiz belgisi ostidan chiqarish, irratsional sonlar.", qosh: ["t62"] },
      { id: "s8m2", nom: "Kvadrat tenglamalar", qisqa: "ax\xB2 + bx + c = 0 (a \u2260 0), diskriminant D = b\xB2 \u2212 4ac, ildizlar formulasi, Vyet teoremasi, keltirilgan kvadrat tenglama.", qosh: ["t63"] },
      { id: "s8m3", nom: "To'rtburchaklar va Pifagor teoremasi", qisqa: "Parallelogramm, romb, to'g'ri to'rtburchak, trapetsiya xossalari; Pifagor teoremasi c\xB2 = a\xB2 + b\xB2; yuzlar formulalari.", qosh: ["t72"] },
      { id: "s8m4", nom: "Algebraik kasrlar", qisqa: "Algebraik kasrning aniqlanish sohasi (maxraj \u2260 0), kasrlarni qisqartirish, umumiy maxrajga keltirish, kasrlar ustida amallar." }
    ] },
    9: { bosqich: "Tayanch o'rta", mod: [
      { id: "s9m1", nom: "Kvadrat funksiya va kvadrat tengsizliklar", qisqa: "y = ax\xB2 + bx + c (a \u2260 0) funksiyaning grafigi \u2014 parabola: uchi, nollari, tarmoqlarining yo'nalishi; kvadrat tengsizlikni grafik usulda va intervallar usulida yechish.", qosh: ["t1", "t2"] },
      { id: "s9m2", nom: "Arifmetik va geometrik progressiya", qisqa: "a\u2099 = a\u2081 + (n \u2212 1)d, S\u2099 = (a\u2081 + a\u2099) \xB7 n/2; b\u2099 = b\u2081q\u207F\u207B\xB9, S\u2099 = b\u2081(q\u207F \u2212 1)/(q \u2212 1) (q \u2260 1).", qosh: ["t54", "t55"] },
      { id: "s9m3", nom: "Trigonometriya asoslari", qisqa: "To'g'ri burchakli uchburchakda o'tkir burchakning sinusi, kosinusi va tangensi; 30\xB0, 45\xB0, 60\xB0 li burchaklar uchun ularning qiymatlari; asosiy trigonometrik ayniyat sin\xB2\u03B1 + cos\xB2\u03B1 = 1." },
      { id: "s9m4", nom: "Aylana, doira va o'xshashlik", qisqa: "Aylana uzunligi C = 2\u03C0r, doira yuzi S = \u03C0r\xB2, yoy uzunligi, sektor yuzi; uchburchaklar o'xshashligi alomatlari, o'xshash shakllar yuzlarining nisbati k\xB2.", qosh: ["t73", "t86"] },
      { id: "s9m5", nom: "Ehtimollik elementlari", qisqa: "Ehtimollikning klassik ta'rifi P = m/n, tasodifiy hodisalar, tajriba, nisbiy chastota va ehtimollik.", qosh: ["t92"] }
    ] },
    10: { bosqich: "O'rta (Algebra 10 va Geometriya 10 \u2014 asosiy mavzular 1\u201350)", mod: [
      { id: "s10m1", nom: "Kvadrat funksiya, tengsizlik, progressiyalar, trigonometrik ayniyatlar", qisqa: "Parabola va kvadrat tengsizlik, arifmetik va geometrik progressiya, asosiy trigonometrik ayniyatlar va formulalar.", t: ["t1", "t2", "t3", "t4"] },
      { id: "s10m2", nom: "Funksiyalar", qisqa: "Funksiya tushunchasi, aniqlanish va qiymatlar sohasi, xossalari, grafiklarni almashtirish, chiziqli va kvadrat funksiyalar yordamida modellashtirish.", t: ["t5", "t6", "t7", "t8", "t9"] },
      { id: "s10m3", nom: "Ratsional va irratsional tenglamalar", qisqa: "Kasr-ratsional tenglamalar va tengsizliklar (aniqlanish sohasi, intervallar usuli), tenglamalar sistemalari; irratsional tenglamalar \u2014 ikkala qismini kvadratga ko'tarish va ildizlarni tekshirish.", t: ["t10", "t11", "t12", "t13", "t14", "t15", "t16", "t17", "t18"] },
      { id: "s10m4", nom: "Ko'rsatkichli va logarifmik funksiyalar", qisqa: "y = a\u02E3 va y = log\u2090 x funksiyalar (a > 0, a \u2260 1), ularning xossalari, ko'rsatkichli va logarifmik tenglamalar, tengsizliklar, sistemalar, ko'rsatkichli modellashtirish.", t: ["t19", "t20", "t21", "t22", "t23", "t24", "t25", "t26", "t27", "t28"] },
      { id: "s10m5", nom: "Trigonometrik funksiyalar va tenglamalar", qisqa: "sin x, cos x, tg x, ctg x funksiyalarning grafiklari, teskari trigonometrik funksiyalar, sin x = a, cos x = a, tg x = a tenglamalar, trigonometrik tenglamalarni yechish usullari, sodda trigonometrik tengsizliklar.", t: ["t29", "t30", "t31", "t32", "t33", "t34", "t35", "t36"] },
      { id: "s10m6", nom: "Ehtimollik", qisqa: "Tasodifiy hodisalar, teng ehtimolli hodisalar, kombinatorika formulalari bilan ehtimollikni hisoblash.", t: ["t37", "t38", "t39"] },
      { id: "s10m7", nom: "Geometriya 10: planimetriya va stereometriya asoslari", qisqa: "Planimetriyaning mantiqiy tuzilishi, fazoda to'g'ri chiziq va tekisliklar, ularning o'zaro joylashuvi, ayqash to'g'ri chiziqlar, ko'pyoqlar, parallel proyeksiyalash.", t: ["t40", "t41", "t42", "t43", "t44", "t45", "t46", "t47", "t48", "t49", "t50"] }
    ] },
    11: { bosqich: "O'rta (Algebra va analiz asoslari 11, Geometriya 11)", mod: [
      { id: "s11m1", nom: "Limit, hosila va uning tatbiqlari", qisqa: "Funksiyaning limiti, hosilaning ta'rifi va differensiallash formulalari, urinma, funksiyaning o'sishi va kamayishi, ekstremumlar, eng katta va eng kichik qiymatlar.", t: ["t59", "t60"] },
      { id: "s11m2", nom: "Integral va uning tatbiqlari", qisqa: "Boshlang'ich funksiya, aniqmas va aniq integral, Nyuton\u2013Leybnits formulasi, egri chiziqli trapetsiya yuzi.", t: ["t70"] },
      { id: "s11m3", nom: "Kombinatorika va Nyuton binomi", qisqa: "Faktorial, qo'shish va ko'paytirish qoidalari, o'rin almashtirish, o'rinlashtirish, guruhlash, Nyuton binomi.", t: ["t89", "t90", "t91", "t96"] },
      { id: "s11m4", nom: "Statistika va ehtimollik", qisqa: "O'rta arifmetik qiymat, mediana, o'rtacha kvadratik chetlanish (standart chetlanish), diagrammalar, miqdorlar orasidagi bog'liqlik; ehtimolliklarni qo'shish va ko'paytirish qoidalari, to'plamlar va Eyler\u2013Venn diagrammalari, binomial va normal taqsimot tushunchasi.", t: ["t57", "t99", "t100", "t101", "t92", "t93", "t94", "t95"] },
      { id: "s11m5", nom: "Geometriya 11: perpendikulyarlik, ko'pyoqlar va aylanma jismlar", qisqa: "Fazoda perpendikulyarlik, burchak va masofalar, prizma, piramida, silindr, konus, shar \u2014 ularning sirt yuzi va hajmi, ichki va tashqi chizilgan jismlar, kesimlar, fazoda koordinatalar.", t: ["t87", "t75", "t76", "t77", "t78", "t79", "t81", "t88", "t84"] }
    ] }
  };
  function modIds(m) {
    var a = [];
    if (G[m.id]) a.push(m.id);
    (m.t || []).concat(m.qosh || []).forEach(function(id) {
      if (S.has(id)) a.push(id);
    });
    return a;
  }
  __name(modIds, "modIds");
  function gradeIds(k2) {
    var a = [];
    MODULLAR[k2].mod.forEach(function(m) {
      a = a.concat(modIds(m));
    });
    return a;
  }
  __name(gradeIds, "gradeIds");
  for (var k = 1; k <= 11; k++) (function(k2) {
    G["s" + k2] = function(L) {
      var ids = gradeIds(k2), id = pick(ids);
      var p = S.get(id, L);
      if (!p) p = G.s1m2(L);
      p.grade = k2;
      return p;
    };
    T["s" + k2] = k2 + "-sinf savollari";
    MODULLAR[k2].mod.forEach(function(m) {
      if (G[m.id]) T[m.id] = k2 + "-sinf \xB7 " + m.nom;
    });
  })(k);
  S.registerAll(G, T);
  window.kaSinf = { MODULLAR, modIds, gradeIds };
})();

// tools/daraja/server.js
import { DurableObject } from "cloudflare:workers";

// tools/daraja/qiyin.js
var R = /* @__PURE__ */ __name((a, b) => a + Math.floor(Math.random() * (b - a + 1)), "R");
var P = /* @__PURE__ */ __name((a) => a[R(0, a.length - 1)], "P");
var gcd = /* @__PURE__ */ __name((a, b) => b ? gcd(b, a % b) : Math.abs(a), "gcd");
var C = /* @__PURE__ */ __name((n, k) => {
  let r = 1;
  for (let i = 1; i <= k; i++) r = r * (n - k + i) / i;
  return Math.round(r);
}, "C");
var F = /* @__PURE__ */ __name((a, b) => {
  const g2 = gcd(a, b) || 1;
  a /= g2;
  b /= g2;
  if (b < 0) {
    a = -a;
    b = -b;
  }
  return b === 1 ? String(a) : a + "/" + b;
}, "F");
var pm = /* @__PURE__ */ __name((n) => n < 0 ? "\u2212 " + -n : "+ " + n, "pm");
var hm = /* @__PURE__ */ __name((m) => String(Math.floor(m / 60)).padStart(2, "0") + ":" + String(m % 60).padStart(2, "0"), "hm");
var U3 = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]];
var pow = /* @__PURE__ */ __name((n) => String(n).replace(/\d/g, (d) => "\u2070\xB9\xB2\xB3\u2074\u2075\u2076\u2077\u2078\u2079"[d]), "pow");
var low = /* @__PURE__ */ __name((n) => String(n).replace(/\d/g, (d) => "\u2080\u2081\u2082\u2083\u2084\u2085\u2086\u2087\u2088\u2089"[d]), "low");
var kv = /* @__PURE__ */ __name((b, c) => "x\xB2" + (b ? (b < 0 ? " \u2212 " : " + ") + (Math.abs(b) === 1 ? "" : Math.abs(b)) + "x" : "") + (c ? " " + pm(c) : ""), "kv");
var QIYIN = {
  5: [
    ["mas", () => {
      const p = P([20, 25, 40]), N = 100 * R(2, 9), q = P([15, 30, 35, 60]), m = N * p / 100;
      return [`Sonning ${p}% i ${m} ga teng. Shu sonning ${q}% ini toping.`, N * q / 100, [m * q / 100, N, m + q, N * (q - p) / 100, m * 2], [`Sonning o'zi: ${m} : ${p} \xB7 100 = ${N}`, `${N} \xB7 ${q} : 100 = ${N * q / 100}`]];
    }],
    ["mas", () => {
      const a = 10 * R(5, 7), b = a + 10 * R(1, 3), t = R(2, 4), S = a + (a + b) * t;
      return [`Ikki shahar orasidagi masofa ${S} km. Birinchi mashina ${a} km/soat tezlik bilan yo'lga chiqdi, 1 soatdan keyin unga qarab ikkinchi mashina ${b} km/soat tezlik bilan chiqdi. Ikkinchi mashina yo'lga chiqqanidan necha soat keyin ular uchrashadi?`, t, [t + 1, t + 2, t - 1, t + 3], [`Birinchi mashina 1 soatda ${a} km yurdi, qoldi: ${S} \u2212 ${a} = ${S - a} km`, `Yaqinlashish tezligi: ${a} + ${b} = ${a + b} km/soat`, `${S - a} : ${a + b} = ${t} soat`]];
    }],
    ["geo", () => {
      const e = R(5, 12), d = R(2, 7), b = e + d, p = 2 * (e + b);
      return [`To'g'ri to'rtburchakning perimetri ${p} cm, bo'yi enidan ${d} cm uzun. Yuzini toping (cm\xB2).`, e * b, [e * e, b * b, (p / 2 - d) * d, e * b + p, (e + 1) * (b - 1)], [`En + bo'y = ${p / 2}`, `En = (${p / 2} \u2212 ${d}) : 2 = ${e}, bo'y = ${b}`, `${e} \xB7 ${b} = ${e * b}`]];
    }],
    ["mas", () => {
      const a = R(3, 5), b = R(3, 5), k = R(2, 6), N = a * b * k * (a === b ? 2 : 1), q1 = N - N / a, j = q1 - q1 / b;
      return [`Kitob ${N} betli. Birinchi kuni uning 1/${a} qismi, ikkinchi kuni qolgan betlarning 1/${b} qismi o'qildi. Necha bet qoldi?`, j, [N - N / a - N / b, q1, N / a + q1 / b, q1 / b, j + a], [`1-kundan keyin: ${N} \u2212 ${N / a} = ${q1}`, `2-kuni: ${q1} : ${b} = ${q1 / b} bet`, `Qoldi: ${q1} \u2212 ${q1 / b} = ${j}`]];
    }],
    ["son", () => {
      const a = R(11, 19), q = R(13, 27), r = R(3, a - 1), b = P([6, 7, 8, 9]), n = a * q + r, j = n % b;
      return [`Son ${a} ga bo'linganda bo'linma ${q}, qoldiq ${r} chiqdi. Shu son ${b} ga bo'linganda qoldiq necha bo'ladi?`, j, [0, 1, 2, 3, 4, 5, r % b, b - 1], [`Son: ${a} \xB7 ${q} + ${r} = ${n}`, `${n} = ${b} \xB7 ${(n - j) / b} + ${j}`]];
    }],
    ["son", () => {
      const [a, b] = P([[12, 18], [15, 20], [18, 24], [16, 24], [20, 30], [12, 20], [24, 36], [18, 45]]), l = a * b / gcd(a, b), s = 60 * R(6, 9) + P([0, 15, 30]);
      return [`Ikki avtobus bekatdan har ${a} va har ${b} daqiqada jo'naydi. Soat ${hm(s)} da ular birga jo'nadi. Yana qachon birga jo'naydi?`, hm(s + l), [hm(s + a + b), hm(s + 2 * l), hm(s + a * b), hm(s + b), hm(s + l + 12)], [`EKUK(${a}; ${b}) = ${l} daqiqa`, `${hm(s)} dan ${l} daqiqa keyin \u2014 ${hm(s + l)}`]];
    }],
    ["son", () => {
      const [a, b] = P([[4, 6], [6, 9], [6, 8], [10, 15], [8, 12], [9, 12]]), l = a * b / gcd(a, b), N = l * R(5, 9) + R(1, l - 1), j = Math.floor(N / l);
      return [`1 dan ${N} gacha bo'lgan natural sonlar ichida ham ${a} ga, ham ${b} ga bo'linadiganlari nechta?`, j, [Math.floor(N / (a * b)), Math.floor(N / a), Math.floor(N / b), j + 1, Math.floor(N / a) + Math.floor(N / b)], [`Bunday sonlar EKUK(${a}; ${b}) = ${l} ga bo'linadi`, `${N} : ${l} \u2014 butun qismi ${j}`]];
    }],
    ["geo", () => {
      const b = P([32, 33, 34, 35, 38, 40, 41, 42]), x = 180 - 4 * b, j = Math.max(2 * b, b + x);
      return [`Uchburchakning birinchi burchagi ikkinchisidan ${x}\xB0 katta, uchinchisi esa ikkinchisidan 2 marta katta. Eng katta burchagini toping.`, j + "\xB0", [b + "\xB0", (b + x === j ? 2 * b : b + x) + "\xB0", j + 10 + "\xB0", j - 4 + "\xB0", 180 - j + "\xB0"], [`Ikkinchi burchak x: (x + ${x}) + x + 2x = 180`, `x = ${b}\xB0; burchaklar: ${b + x}\xB0, ${b}\xB0, ${2 * b}\xB0`]];
    }],
    ["son", () => {
      const a = R(2, 5), b = R(6, 9), c = R(2, 6), d = R(11, 25), e = b * c, i = 2 * d - a * b, j = e - i;
      if (i <= 0 || j <= 0) return null;
      return [`Hisoblang: ${b} \xB7 ${c} \u2212 (${d} \xB7 2 \u2212 ${a} \xB7 ${b})`, j, [e - d * 2 - a * b, (e - d) * 2 + a * b, i, j + b, j - a, j + 10].filter((x) => x > 0), [`Qavs ichi: ${2 * d} \u2212 ${a * b} = ${i}`, `${e} \u2212 ${i} = ${j}`]];
    }],
    ["geo", () => {
      const a = R(3, 7), k = R(2, 4), h = R(2, 6), V = a * a * k * h, S = 2 * (a * a * k + a * h + a * k * h);
      return [`To'g'ri burchakli parallelepipedning eni ${a} cm, bo'yi enidan ${k} marta uzun, hajmi ${V} cm\xB3. To'la sirtini toping (cm\xB2).`, S, [S / 2, V, S - 2 * a * h, S + 2 * a * h, a * a * k * 6], [`Bo'yi: ${a * k}, balandligi: ${V} : (${a} \xB7 ${a * k}) = ${h}`, `2 \xB7 (${a * a * k} + ${a * h} + ${a * k * h}) = ${S}`]];
    }]
  ],
  6: [
    ["mas", () => {
      const [a, b, j] = P([[3, 6, 2], [4, 12, 3], [6, 12, 4], [10, 15, 6], [5, 20, 4], [12, 24, 8], [9, 18, 6], [20, 30, 12], [12, 36, 9]]);
      return [`Bir usta ishni ${a} kunda, ikkinchisi ${b} kunda bajaradi. Birga ishlasa, necha kunda tugatadi?`, j, [(a + b) / 2, a + b, b - a, j + 1, j - 1], [`1 kunlik ish: 1/${a} + 1/${b} = 1/${j}`, `Demak, ${j} kun`]];
    }],
    ["mas", () => {
      const p = 100 * R(2, 9), x = P([10, 20, 25, 50]), y = P([10, 20, 30, 40].filter((z) => z !== x)), j = p * (100 + x) * (100 - y) / 1e4;
      return [`Tovar narxi ${p} ming so'm edi. Avval ${x}% oshirildi, so'ng yangi narx ${y}% tushirildi. Oxirgi narx necha ming so'm?`, j, [p * (100 + x - y) / 100, p, p * (100 + x) / 100, p * (100 - x) * (100 + y) / 1e4, j + 10], [`Oshgach: ${p} \xB7 ${(100 + x) / 100} = ${p * (100 + x) / 100}`, `Tushgach: ${p * (100 + x) / 100} \xB7 ${(100 - y) / 100} = ${j}`]];
    }],
    ["mas", () => {
      const [a, b, c, d] = P([[2, 3, 4, 5], [3, 4, 2, 3], [1, 2, 3, 4], [2, 5, 3, 4], [3, 2, 5, 4], [4, 3, 2, 5]]), x = a * c, y = b * c, z = b * d, k = R(2, 5), g2 = gcd(gcd(x, y), z), S = (x + y + z) / g2 * k;
      return [`a : b = ${a} : ${b}, b : c = ${c} : ${d} va a + b + c = ${S}. c ni toping.`, z / g2 * k, [x / g2 * k, y / g2 * k, z / g2 * k + k, S - z / g2 * k, d * k], [`a : b : c = ${x / g2} : ${y / g2} : ${z / g2}`, `Bir ulush: ${S} : ${(x + y + z) / g2} = ${k}`, `c = ${z / g2} \xB7 ${k} = ${z / g2 * k}`]];
    }],
    ["alg", () => {
      const o = R(5, 12), k = R(2, 8), d = 2 * (o + k);
      return [`Ota o'g'lidan ${d} yosh katta. ${k} yildan keyin ota o'g'lidan 3 marta katta bo'ladi. O'g'li hozir necha yoshda?`, o, [o + k, d / 2, o + 2, o - 2, Math.abs(d / 3 - k) | 0], [`(x + ${d}) + ${k} = 3(x + ${k})`, `2x = ${d + k - 3 * k}, x = ${o}`]];
    }],
    ["mas", () => {
      const [m, p, w, j] = P([[200, 30, 100, 20], [300, 20, 100, 15], [400, 25, 100, 20], [150, 40, 50, 30], [500, 12, 100, 10], [600, 15, 300, 10], [250, 20, 250, 10], [240, 25, 60, 20]]);
      return [`${m} g ${p}% li tuz eritmasiga ${w} g suv qo'shildi. Yangi eritma necha foizli?`, j + "%", [p / 2 + "%", p - 5 === j ? p + 5 + "%" : p - 5 + "%", j + 3 + "%", j - 2 + "%", p + "%"], [`Tuz: ${m} \xB7 ${p} : 100 = ${m * p / 100} g`, `Eritma: ${m + w} g; ${m * p / 100} : ${m + w} \xB7 100 = ${j}%`]];
    }],
    ["son", () => {
      const a = R(2, 6), b = R(3, 7), c = R(2, 6), d = R(2, 4), j = -a * a + b * c - d * d * d;
      return [`Hisoblang: \u2212${a}\xB2 \u2212 (\u2212${b}) \xB7 ${c} + (\u2212${d})\xB3`, j, [a * a + b * c - d ** 3, -a * a - b * c - d ** 3, -a * a + b * c + d ** 3, a * a + b * c + d ** 3, j + 2], [`\u2212${a}\xB2 = ${-a * a}; \u2212(\u2212${b}) \xB7 ${c} = ${b * c}; (\u2212${d})\xB3 = ${-(d ** 3)}`, `Yig'indi: ${j}`]];
    }],
    ["alg", () => {
      const b = P([2, 3, 4]), d = b + 1, x = R(-6, 9), u = R(1, 4), v = R(1, 3), a = b * u - x, c = x - d * v, e = u - v;
      return [`Tenglamani yeching: (x ${pm(a)})/${b} \u2212 (x ${pm(-c)})/${d} = ${e}`, x, [x + 1, -x || 3, x - 2, x + d, x - b], [`Ikkala qismni ${b * d} ga ko'paytiramiz: ${d}(x ${pm(a)}) \u2212 ${b}(x ${pm(-c)}) = ${e * b * d}`, `x = ${x}`]];
    }],
    ["geo", () => {
      const x = R(-5, 0), y = R(-4, 2), w = R(4, 9), h = 2 * R(2, 4), s = R(1, 3);
      return [`Uchlari A(${x}; ${y}), B(${x + w}; ${y}) va C(${x + s}; ${y + h}) bo'lgan uchburchakning yuzini toping.`, w * h / 2, [w * h, (w + h) * 2, w * h / 2 + w, w + h, (w - s) * h / 2], [`AB = ${w}, C dan AB ga balandlik = ${h}`, `${w} \xB7 ${h} : 2 = ${w * h / 2}`]];
    }],
    ["mas", () => {
      const v = R(12, 20), u = R(2, 4), t = R(2, 4), S = (v + u) * t;
      const s2 = (v - u) * t;
      return [`Kater oqim bo'ylab ${t} soatda ${S} km, oqimga qarshi shuncha vaqtda ${s2} km suzdi. Oqim tezligini toping (km/soat).`, u, [2 * u, v, u + 1, v - u, t + u + 3], [`Tezliklar: ${S} : ${t} = ${v + u} va ${s2} : ${t} = ${v - u}`, `(${v + u} \u2212 ${v - u}) : 2 = ${u}`]];
    }]
  ],
  7: [
    ["alg", () => {
      const a = R(3, 9);
      return [`x + 1/x = ${a} bo'lsa, x\xB2 + 1/x\xB2 ni toping.`, a * a - 2, [a * a, a * a + 2, 2 * a, a * a - 1], [`(x + 1/x)\xB2 = x\xB2 + 2 + 1/x\xB2 = ${a * a}`, `x\xB2 + 1/x\xB2 = ${a * a} \u2212 2 = ${a * a - 2}`]];
    }],
    ["alg", () => {
      const s = R(4, 9), p = R(1, 5);
      return P([0, 1]) ? [`a + b = ${s}, ab = ${p} bo'lsa, a\xB2 + b\xB2 ni toping.`, s * s - 2 * p, [s * s, s * s + 2 * p, s * s - p, 2 * s - p], [`a\xB2 + b\xB2 = (a + b)\xB2 \u2212 2ab = ${s * s} \u2212 ${2 * p}`]] : [`a + b = ${s}, ab = ${p} bo'lsa, a\xB3 + b\xB3 ni toping.`, s ** 3 - 3 * p * s, [s ** 3, s ** 3 - 3 * p, s ** 3 + 3 * p * s, s ** 3 - p * s], [`a\xB3 + b\xB3 = (a + b)\xB3 \u2212 3ab(a + b)`, `${s ** 3} \u2212 ${3 * p * s} = ${s ** 3 - 3 * p * s}`]];
    }],
    ["alg", () => {
      const a = R(3, 8), b = R(2, 6), c = R(1, 3), j = a + 2 * b - 3 * c;
      return [`(2${pow(a)} \xB7 4${pow(b)}) : 8${pow(c)} ifodani 2 ning darajasi ko'rinishida yozing.`, "2^" + j, ["2^" + (a + b - c), "2^" + (a * 2 * b - 3 * c), "2^" + (a + 2 * b + 3 * c), "2^" + (j + 1), "2^" + (a + b - 3 * c)], [`4${pow(b)} = 2${pow(2 * b)}, 8${pow(c)} = 2${pow(3 * c)}`, `${a} + ${2 * b} \u2212 ${3 * c} = ${j}`]];
    }],
    ["alg", () => {
      const n = R(101, 999), d = R(2, 5), m = n + d;
      return [`Hisoblang: ${m}\xB2 \u2212 ${n}\xB2`, d * (m + n), [d * d, m + n, 2 * d * (m + n), d * (m + n) + d, d * (m + n) - 2 * d], [`(${m} \u2212 ${n})(${m} + ${n}) = ${d} \xB7 ${m + n} = ${d * (m + n)}`]];
    }],
    ["alg", () => {
      const a = R(3, 9), b = R(4, 12), p = 5 * R(3, 5), q = p - 5, T = a + b, S = a * p + b * q;
      return [`Teatrga ${T} ta chipta ${S} ming so'mga olindi. Kattalar chiptasi ${p} ming, bolalarniki ${q} ming so'm. Nechta kattalar chiptasi olingan?`, a, [b === a ? a + 3 : b, a + 1, a - 1, a + 2], [`x + y = ${T}; ${p}x + ${q}y = ${S}`, `${p}x + ${q}(${T} \u2212 x) = ${S} \u2192 5x = ${5 * a}, x = ${a}`]];
    }],
    ["geo", () => {
      const a = 2 * R(20, 65), j = 90 + a / 2;
      return [`ABC uchburchakda \u2220A = ${a}\xB0. B va C burchaklarining bissektrisalari O nuqtada kesishadi. \u2220BOC ni toping.`, j + "\xB0", [180 - a + "\xB0", 90 - a / 2 + "\xB0", 180 - a / 2 + "\xB0", a + 90 + "\xB0", j + 5 + "\xB0"].filter((x) => x !== j + "\xB0"), [`\u2220B + \u2220C = ${180 - a}\xB0, yarmi ${90 - a / 2}\xB0`, `\u2220BOC = 180\xB0 \u2212 ${90 - a / 2}\xB0 = ${j}\xB0`]];
    }],
    ["geo", () => {
      const b = 2 * R(25, 80);
      return [`Teng yonli uchburchakning uchidagi tashqi burchagi ${b}\xB0. Asosidagi burchagini toping.`, b / 2 + "\xB0", [180 - b + "\xB0", b + "\xB0", 90 - b / 2 + "\xB0", b / 2 + 10 + "\xB0", 180 - b / 2 + "\xB0"], [`Tashqi burchak asosidagi ikki teng burchak yig'indisiga teng`, `${b} : 2 = ${b / 2}\xB0`]];
    }],
    ["alg", () => {
      const a = R(2, 7), c = a * a + R(-9, 12);
      return [`${kv(-2 * a, c)} ifodaning eng kichik qiymatini toping.`, c - a * a, [c, c + a * a, -a * a, a, c - 2 * a], [`${kv(-2 * a, c)} = (x \u2212 ${a})\xB2 ${pm(c - a * a)}`, `Eng kichik qiymat x = ${a} da: ${c - a * a}`]];
    }],
    ["alg", () => {
      const x = R(2, 9), y = R(-5, 7) || 3, a = R(2, 4), b = R(2, 5), c = R(2, 5), d = -R(1, 4), j = x - y;
      if (a * d === b * c) return null;
      return [`Sistemani yechib, x \u2212 y ni toping: { ${a}x + ${b}y = ${a * x + b * y}; ${c}x \u2212 ${-d}y = ${c * x + d * y} }`, j, [x + y, y - x, x, y, j + 2, j - 1], [`x = ${x}, y = ${y}`, `x \u2212 y = ${j}`]];
    }]
  ],
  8: [
    ["alg", () => {
      const m = R(-6, 7) || 2, n = R(-5, 8) || 3, b = -(m + n), c = m * n;
      if (!b || m === n) return null;
      return [`${kv(b, c)} = 0 tenglama ildizlari x\u2081 va x\u2082. x\u2081\xB2 + x\u2082\xB2 ni toping.`, b * b - 2 * c, [b * b, b * b + 2 * c, b * b - c, b * b - 4 * c, Math.abs(c) * 2], [`x\u2081 + x\u2082 = ${-b}, x\u2081x\u2082 = ${c}`, `(${-b})\xB2 \u2212 2 \xB7 (${c}) = ${b * b - 2 * c}`]];
    }],
    ["alg", () => {
      const a = P([1, 4, 9]), r = R(2, 9), c = r * r, j = 2 * Math.sqrt(a) * r;
      return [`${a === 1 ? "" : a}x\xB2 \u2212 kx + ${c} = 0 tenglama bitta ildizga ega bo'ladigan musbat k ni toping.`, j, [j / 2, j * 2, c, r + a, j + 2], [`D = k\xB2 \u2212 4 \xB7 ${a} \xB7 ${c} = 0`, `k = \u221A${j * j} = ${j}`]];
    }],
    ["alg", () => {
      const m = P([2, 3, 5, 6, 7]), n = P([2, 3, 5, 7, 10, 11].filter((z) => z < 12 && z !== m)), a = Math.max(m, n), b = Math.min(m, n);
      return [`Soddalashtiring: \u221A(${a + b} \u2212 2\u221A${a * b})`, `\u221A${a} \u2212 \u221A${b}`, [`\u221A${b} \u2212 \u221A${a}`, `\u221A${a} + \u221A${b}`, `${a} \u2212 ${b}`, `\u221A${a + b} \u2212 \u221A${2 * a * b}`], [`${a + b} \u2212 2\u221A${a * b} = (\u221A${a} \u2212 \u221A${b})\xB2`, `\u221A${a} > \u221A${b}, shuning uchun javob \u221A${a} \u2212 \u221A${b}`]];
    }],
    ["geo", () => {
      const [p, q, c] = P(U3), k = R(1, 3);
      return [`Rombning perimetri ${4 * c * k}, bir diagonali ${2 * p * k}. Yuzini toping.`, 2 * p * q * k * k, [4 * p * q * k * k, p * q * k * k, c * c * k * k, 2 * p * c * k * k], [`Tomoni ${c * k}, yarim diagonal ${p * k}; ikkinchi yarim diagonal \u221A(${(c * k) ** 2} \u2212 ${(p * k) ** 2}) = ${q * k}`, `S = ${2 * p * k} \xB7 ${2 * q * k} : 2 = ${2 * p * q * k * k}`]];
    }],
    ["geo", () => {
      const [p, h, c] = P([...U3, [4, 3, 5], [12, 5, 13], [15, 8, 17]]), b = R(3, 9), a = b + 2 * p;
      return [`Teng yonli trapetsiyaning asoslari ${b} va ${a}, yon tomoni ${c}. Yuzini toping.`, (a + b) / 2 * h, [(a + b) * h, (a + b) / 2 * c, a * h, b * h, (a + b) / 2 * h + p], [`Balandlik: \u221A(${c}\xB2 \u2212 ${p}\xB2) = ${h}`, `(${a} + ${b}) : 2 \xB7 ${h} = ${(a + b) / 2 * h}`]];
    }],
    ["geo", () => {
      const k = R(1, 4), a = 15 * k, b = 20 * k;
      return [`To'g'ri burchakli uchburchakning katetlari ${a} va ${b}. Gipotenuzaga tushirilgan balandlikni toping.`, 12 * k, [25 * k, 10 * k, 16 * k, 9 * k, 17.5 * k], [`Gipotenuza: ${25 * k}`, `h = ${a} \xB7 ${b} : ${25 * k} = ${12 * k}`]];
    }],
    ["mas", () => {
      const [v, u, S, t] = P([[10, 2, 48, 10], [12, 4, 32, 6], [8, 2, 15, 4], [9, 3, 36, 9], [15, 5, 40, 6], [14, 2, 96, 14], [16, 4, 60, 8], [13, 3, 80, 13], [20, 4, 96, 10]]);
      return [`Qayiq daryo oqimi bo'ylab ${S} km borib, orqaga qaytdi va hamma yo'lga ${t} soat sarfladi. Oqim tezligi ${u} km/soat. Qayiqning turg'un suvdagi tezligini toping (km/soat).`, v, [v + 2, v - 2, v + u + 3, 2 * S / t, v + 1].filter((x) => Number.isInteger(x)), [`${S}/(x + ${u}) + ${S}/(x \u2212 ${u}) = ${t}`, `x = ${v}: ${S}/${v + u} + ${S}/${v - u} = ${t}`]];
    }],
    ["alg", () => {
      const a = R(2, 6), x = a + P([1, 2, 5, 10]), s = x + a, d = x - a;
      return [`(x\xB2 \u2212 ${a * a})/(x\xB2 \u2212 ${2 * a}x + ${a * a}) ifodaning x = ${x} dagi qiymatini toping.`, F(s, d), [F(d, s), F(s * s, d), String(s), String(d), F(s + 1, d)], [`Ifoda (x + ${a})/(x \u2212 ${a}) ga teng`, `${s}/${d} = ${F(s, d)}`]];
    }],
    ["alg", () => {
      const x = R(2, 9), a = R(1, 6), n = x * (x + a);
      if (x === a) return null;
      return [`Ikki natural sonning biri ikkinchisidan ${a} ga katta, ko'paytmasi ${n}. Shu sonlar kvadratlari yig'indisini toping.`, x * x + (x + a) ** 2, [(2 * x + a) ** 2, 2 * n, a * a + n, x * x + (x + a) ** 2 + a], [`x(x + ${a}) = ${n} \u2192 x = ${x}`, `${x}\xB2 + ${x + a}\xB2 = ${x * x + (x + a) ** 2}`]];
    }]
  ],
  9: [
    ["alg", () => {
      const a = R(-5, 1), b = a + R(4, 9), c = a + R(1, 2);
      return [`Sistemaning nechta butun yechimi bor: { ${kv(-(a + b), a * b)} \u2264 0; x > ${c} } ?`, b - c, [b - a + 1, b - a, b - c + 1, b - c - 1, b - a - 1], [`Birinchi tengsizlik: ${a} \u2264 x \u2264 ${b}`, `x > ${c} bilan: ${c + 1} dan ${b} gacha, jami ${b - c} ta`]];
    }],
    ["alg", () => {
      const a = R(1, 4), b = R(1, 7), n = R(5, 12), S = /* @__PURE__ */ __name((k) => a * k * k + b * k, "S"), j = S(n) - S(n - 1);
      return [`Arifmetik progressiyada dastlabki n ta had yig'indisi S\u2099 = ${a === 1 ? "" : a}n\xB2 + ${b === 1 ? "" : b}n. ${n}-hadini toping.`, j, [S(n), S(n - 1), a * n + b, j + 2 * a, j - 2 * a], [`a${low(n)} = S${low(n)} \u2212 S${low(n - 1)}`, `${S(n)} \u2212 ${S(n - 1)} = ${j}`]];
    }],
    ["alg", () => {
      const q = R(2, 5), k = R(2, 9), b = k * (q - 1);
      return [`Cheksiz kamayuvchi geometrik progressiyada b\u2081 = ${b}, q = 1/${q}. Barcha hadlari yig'indisini toping.`, k * q, [k, b * q, b + 1, k * q + k, k * (q + 1) + 1], [`S = b\u2081/(1 \u2212 q) = ${b} : ${q - 1}/${q} = ${k * q}`]];
    }],
    ["geo", () => {
      const [a, b, g2, c] = P([[3, 8, 60, 7], [5, 8, 60, 7], [8, 15, 60, 13], [7, 15, 60, 13], [5, 21, 60, 19], [16, 21, 60, 19], [3, 5, 120, 7], [7, 8, 120, 13], [5, 16, 120, 19]]), k = P([1, 2]);
      return [`Uchburchakning ikki tomoni ${a * k} va ${b * k}, ular orasidagi burchak ${g2}\xB0. Uchinchi tomonini toping.`, c * k, [(a + b) * k, (b - a) * k, (c + 1) * k, (c - 1) * k, (c + 2) * k], [`c\xB2 = ${a * k}\xB2 + ${b * k}\xB2 \u2212 2 \xB7 ${a * k} \xB7 ${b * k} \xB7 cos ${g2}\xB0 = ${(c * k) ** 2}`, `c = ${c * k}`]];
    }],
    ["geo", () => {
      const [a, b, c] = P(U3), k = R(1, 3);
      return [`Katetlari ${a * k} va ${b * k} bo'lgan to'g'ri burchakli uchburchakka ichki chizilgan aylananing radiusini toping.`, (a + b - c) / 2 * k, [(a + b - c) * k, c * k / 2, (a + b) * k / 2, (a + b - c) / 2 * k + 1], [`Gipotenuza ${c * k}`, `r = (${a * k} + ${b * k} \u2212 ${c * k}) : 2 = ${(a + b - c) / 2 * k}`]];
    }],
    ["geo", () => {
      const t = R(2, 7), a = R(2, 4), b = R(1, 3);
      if (a * t === b) return null;
      return [`tg \u03B1 = ${t} bo'lsa, (${a} sin \u03B1 + ${b === 1 ? "" : b} cos \u03B1)/(sin \u03B1 \u2212 cos \u03B1) ni toping.`.replace("+  ", "+ "), F(a * t + b, t - 1), [F(a * t - b, t - 1), F(a * t + b, t + 1), F(a + b, t - 1), F(t - 1, a * t + b), F(a + b * t, t - 1)], [`Surat va maxrajni cos \u03B1 ga bo'lamiz: (${a} tg \u03B1 + ${b})/(tg \u03B1 \u2212 1)`, `(${a * t} + ${b})/${t - 1} = ${F(a * t + b, t - 1)}`]];
    }],
    ["ehm", () => {
      const r = R(3, 6), k = R(2, 6), n = r + k;
      return [`Qutida ${r} ta qizil va ${k} ta ko'k shar bor. Ketma-ket ikkita shar olindi (qaytarilmaydi). Ikkalasi ham qizil bo'lish ehtimoli?`, F(r * (r - 1), n * (n - 1)), [F(r * r, n * n), F(r, n), F(2 * r - 1, 2 * n - 1), F(r * (r - 1), n * n), F(r * k, n * (n - 1))], [`Birinchisi qizil: ${r}/${n}; ikkinchisi: ${r - 1}/${n - 1}`, `Ko'paytma: ${F(r * (r - 1), n * (n - 1))}`]];
    }],
    ["alg", () => {
      const m = R(-4, 5) || 2, n = R(-6, 6), a = P([1, 2, -1, 3]), x = m + P([1, 2, -1, -2]), y = a * (x - m) ** 2 + n;
      return [`Uchi (${m}; ${n}) nuqtada bo'lgan y = a(x \u2212 m)\xB2 + n parabola (${x}; ${y}) nuqtadan o'tadi. a ni toping.`, a, [-a, a + 1, a - 2, a + 3, 2 * a + 3], [`${y} = a(${x} \u2212 (${m}))\xB2 + (${n})`, `${y - n} = ${(x - m) ** 2}a \u2192 a = ${a}`]];
    }],
    ["alg", () => {
      const a1 = R(2, 9), d = R(2, 6), p = R(3, 5), q = p + R(3, 6), n = R(12, 20), A = /* @__PURE__ */ __name((k) => a1 + d * (k - 1), "A");
      return [`Arifmetik progressiyada a${low(p)} = ${A(p)}, a${low(q)} = ${A(q)}. a${low(n)} ni toping.`, A(n), [A(n) + d, A(n) - d, A(n + 2), A(p) + A(q), d * n], [`d = (${A(q)} \u2212 ${A(p)}) : ${q - p} = ${d}`, `a${low(n)} = ${A(p)} + ${n - p} \xB7 ${d} = ${A(n)}`]];
    }]
  ],
  10: [
    ["alg", () => {
      const [b, x, y, k] = P([[2, 8, 4, 5], [2, 8, 2, 4], [2, 4, 2, 3], [2, 16, 8, 7], [2, 16, 2, 5], [2, 16, 4, 6], [3, 9, 3, 3], [3, 27, 3, 4], [3, 27, 9, 5]]), a = x - y;
      return [`log${low(b)} x + log${low(b)} (x \u2212 ${a}) = ${k} tenglamani yeching.`, x, [-y, y, `${x}; ${-y}`, b ** k, x + a], [`x(x \u2212 ${a}) = ${b ** k} \u2192 x = ${x} yoki x = ${-y}`, `x > ${a} bo'lishi kerak, shuning uchun x = ${x}`]];
    }],
    ["alg", () => {
      const m = R(0, 2), n = m + R(1, 3), A = 2 ** m, B = 2 ** n;
      return [`4\u02E3 \u2212 ${A + B} \xB7 2\u02E3 + ${A * B} = 0 tenglama ildizlari yig'indisini toping.`, m + n, [A + B, A * B, n, m + n + 1, n - m === m + n ? m + n + 2 : n - m], [`2\u02E3 = t: t\xB2 \u2212 ${A + B}t + ${A * B} = 0 \u2192 t = ${A}, t = ${B}`, `x = ${m}, x = ${n}; yig'indi ${m + n}`]];
    }],
    ["alg", () => {
      const x = R(4, 9), s = R(2, 5), b = x - s, a = s * s - x, y = 2 * b + 1 - x;
      return [`\u221A(x ${pm(a)}) = x ${pm(-b)} tenglamani yeching.`, x, [y, `${y}; ${x}`, x + 1, "yechimi yo'q", -x], [`Kvadratga oshirsak, x = ${x} yoki x = ${y}`, `Tekshirish: x = ${y} da o'ng tomon manfiy, faqat x = ${x} mos`]];
    }],
    ["alg", () => {
      const [p, q] = P([[1, 2], [1, 3], [2, 3], [3, 4], [4, 3], [5, 4], [6, 5], [1, 5]]);
      return [`sin \u03B1 + cos \u03B1 = ${p}/${q} bo'lsa, sin 2\u03B1 ni toping.`, F(p * p - q * q, q * q), [F(q * q - p * p, q * q), F(p * p, q * q), F(p * p - q * q, 2 * q * q), F(2 * p, q), F(p * p + q * q, q * q)], [`(sin \u03B1 + cos \u03B1)\xB2 = 1 + sin 2\u03B1 = ${p * p}/${q * q}`, `sin 2\u03B1 = ${F(p * p - q * q, q * q)}`]];
    }],
    ["alg", () => {
      const a = R(2, 5), b = R(-6, 7) || 1, x = R(-4, 6), c = P([1, 2, 3]), k = a * x + b;
      return [`f(x) = ${a}x ${pm(b)} va g(x) = x ${pm(c)}. f\u207B\xB9(${k}) + g(f(1)) ni toping.`, x + a + b + c, [k + a + b + c, x + a + b, a * (1 + c) + b + x, -x + a + b + c, x + a + b + c + 2], [`f\u207B\xB9(${k}): ${a}x ${pm(b)} = ${k} \u2192 x = ${x}`, `g(f(1)) = ${a + b} + ${c} = ${a + b + c}; yig'indi ${x + a + b + c}`]];
    }],
    ["geo", () => {
      const [p, h, c] = P([[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 15, 17], [6, 8, 10]]), a = 2 * p;
      return [`Muntazam to'rtburchakli piramidaning asos tomoni ${a}, apofemasi ${c}. Hajmini toping.`, a * a * h / 3, [a * a * h, a * a * c, a * a * h / 2, 2 * a * c, a * a * h / 3 + a * a], [`Balandlik: \u221A(${c}\xB2 \u2212 ${p}\xB2) = ${h}`, `V = ${a * a} \xB7 ${h} : 3 = ${a * a * h / 3}`]];
    }],
    ["alg", () => {
      const [q, a, w, s] = P([["2sin\xB2x \u2212 sin x = 0", 5, [2, 3, 4, 6], ["sin x = 0: 0, \u03C0, 2\u03C0", "sin x = 1/2: \u03C0/6, 5\u03C0/6"]], ["2cos\xB2x \u2212 cos x = 0", 4, [2, 3, 5, 6], ["cos x = 0: \u03C0/2, 3\u03C0/2", "cos x = 1/2: \u03C0/3, 5\u03C0/3"]], ["sin 2x = sin x", 5, [2, 3, 4, 6], ["sin x(2cos x \u2212 1) = 0", "0, \u03C0, 2\u03C0 va \u03C0/3, 5\u03C0/3"]], ["cos 2x = 1", 3, [1, 2, 4, 5], ["2x = 2\u03C0n \u2192 x = \u03C0n", "0, \u03C0, 2\u03C0"]], ["2sin\xB2x + sin x \u2212 1 = 0", 3, [1, 2, 4, 5], ["sin x = 1/2: \u03C0/6, 5\u03C0/6", "sin x = \u22121: 3\u03C0/2"]], ["sin\xB2x \u2212 cos\xB2x = 0", 4, [2, 3, 5, 8], ["cos 2x = 0", "\u03C0/4, 3\u03C0/4, 5\u03C0/4, 7\u03C0/4"]]]);
      return [`${q} tenglamaning [0; 2\u03C0] kesmada nechta ildizi bor?`, a, w, s];
    }],
    ["ehm", () => {
      const a = R(6, 9), b = R(5, 8), j = 100 - (10 - a) * (10 - b);
      return [`Ikki mergan nishonga bir martadan o'q uzdi. Tegish ehtimollari 0.${a} va 0.${b}. Hech bo'lmasa bittasi tegish ehtimolini toping.`, "" + j / 100, ["" + a * b / 100, "" + (100 - a * b) / 100, "" + (10 - a) * (10 - b) / 100, "" + (a * (10 - b) + b * (10 - a)) / 100, "1"], [`Ikkalasi ham tegmaydi: ${(10 - a) / 10} \xB7 ${(10 - b) / 10} = ${(10 - a) * (10 - b) / 100}`, `1 \u2212 ${(10 - a) * (10 - b) / 100} = ${j / 100}`]];
    }],
    ["alg", () => {
      const b = P([2, 3, 5]), k = P([1, 2, 3]), a = R(-4, 6), lim = b ** k + a;
      return [`log${low(b)} (x ${pm(-a)}) < ${k} tengsizlikning nechta butun yechimi bor?`, b ** k - 1, [b ** k, b ** k + 1, k, lim, b ** k - 2].filter((x) => x > 0), [`0 < x ${pm(-a)} < ${b ** k}`, `${a} < x < ${lim}: jami ${b ** k - 1} ta butun son`]];
    }]
  ],
  11: [
    ["alg", () => {
      const b = R(-5, 5) || 2, c = R(-4, 7), t = R(1, 4), m = 2 * t + b, y = t * t + b * t + c, n = y - m * t;
      const L = /* @__PURE__ */ __name((m2, n2) => "y = " + (m2 ? (m2 === 1 ? "" : m2 === -1 ? "\u2212" : m2) + "x" + (n2 ? " " + pm(n2) : "") : n2), "L");
      return [`y = ${kv(b, c)} funksiya grafigiga x\u2080 = ${t} nuqtada o'tkazilgan urinma tenglamasini yozing.`, L(m, n), [L(m, y), L(m, -n || 1), L(2 * t, y), L(m + 1, n), L(b, c), L(m, n + 2)], [`y\u2032 = 2x ${pm(b)}, y\u2032(${t}) = ${m}; y(${t}) = ${y}`, `y = ${y} + (${m})(x \u2212 ${t})`]];
    }],
    ["alg", () => {
      const a = R(1, 3), c = R(-5, 6), f = /* @__PURE__ */ __name((x) => x ** 3 - 3 * a * a * x + c, "f"), l = 0, r = 2 * a + 1, j = f(a);
      return [`f(x) = x\xB3 \u2212 ${3 * a * a}x ${pm(c)} funksiyaning [0; ${r}] kesmadagi eng kichik qiymatini toping.`, j, [f(-a), f(l), f(r), a, j - 1], [`f\u2032(x) = 3x\xB2 \u2212 ${3 * a * a} = 0 \u2192 x = ${a}`, `f(0) = ${f(0)}, f(${a}) = ${j}, f(${r}) = ${f(r)}`]];
    }],
    ["alg", () => {
      const a = R(-3, 1), b = a + P([2, 3, 4, 6]), s = a + b, p = -a * b, D = (b - a) ** 3;
      const ln = "y = " + (s ? (s === 1 ? "" : s === -1 ? "\u2212" : s) + "x" + (p ? " " + pm(p) : "") : p);
      return [`y = x\xB2 parabola va ${ln} to'g'ri chiziq bilan chegaralangan soha yuzini toping.`, F(D, 6), [F(D, 3), F(D, 2), F((b - a) ** 2, 2), F(D + 6, 6), F(D, 12)], [`Kesishish nuqtalari: x = ${a}, x = ${b}`, `S = (${b} \u2212 (${a}))\xB3 : 6 = ${F(D, 6)}`]];
    }],
    ["alg", () => {
      const a = R(1, 3), b = R(1, 4), t = R(2, 4);
      return [`Nuqta s(t) = ${a === 1 ? "" : a}t\xB3 + ${b === 1 ? "" : b}t\xB2 qonun bilan harakatlanadi (metr, sekund). t = ${t} dagi tezlanishini toping (m/s\xB2).`, 6 * a * t + 2 * b, [3 * a * t * t + 2 * b * t, 6 * a * t, 6 * a * t + b, a * t ** 3 + b * t * t, 3 * a * t + 2 * b], [`v = ${3 * a}t\xB2 + ${2 * b}t`, `a = ${6 * a}t + ${2 * b} = ${6 * a * t + 2 * b}`]];
    }],
    ["ehm", () => {
      const n = R(2, 4), v = P([0, 1]), N = v ? 3 * n : 2 * n + 2, k = v ? n : n + 1, j = v ? C(3 * n, 2 * n) : C(N, k);
      return [v ? `(x + 1/x\xB2)${pow(N)} yoyilmasining x qatnashmagan hadini toping.` : `(x + 1/x)${pow(N)} yoyilmasining x qatnashmagan hadini toping.`, j, [C(N, k - 1), C(N, k + 1) === j ? j + N : C(N, k + 1), 1, 2 ** N, N, j * 2], [v ? `Umumiy had: C(${N}; k) x^(${N} \u2212 3k), k = ${k}` : `Umumiy had: C(${N}; k) x^(${N} \u2212 2k), k = ${k}`, `C(${N}; ${k}) = ${j}`]];
    }],
    ["geo", () => {
      const [r, h, l] = P([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [8, 6, 10], [12, 5, 13], [4, 3, 5]]), S = r * l + r * r;
      return [`Konusning yasovchisi ${l}, balandligi ${h}. To'la sirtini toping.`, S + "\u03C0", [r * l + "\u03C0", 2 * S + "\u03C0", r * h + r * r + "\u03C0", r * r + "\u03C0", S + r + "\u03C0"], [`r = \u221A(${l}\xB2 \u2212 ${h}\xB2) = ${r}`, `S = \u03C0r(r + l) = ${r} \xB7 ${r + l}\u03C0 = ${S}\u03C0`]];
    }],
    ["ehm", () => {
      const o = R(4, 7), q = R(3, 5), k = 3, j = C(o + q, k) - C(o, k);
      return [`${o} o'g'il va ${q} qiz boladan 3 kishilik jamoa tuzilmoqda. Jamoada kamida bitta qiz bo'ladigan usullar soni nechta?`, j, [C(o + q, 3), C(o, 3), q * C(o, 2), q * C(o + q - 1, 2), j - 1], [`Hammasi: C(${o + q}; 3) = ${C(o + q, 3)}; faqat o'g'il: C(${o}; 3) = ${C(o, 3)}`, `${C(o + q, 3)} \u2212 ${C(o, 3)} = ${j}`]];
    }],
    ["ehm", () => {
      const m = R(5, 20), [d, D] = P([[[-3, -1, 1, 3], 5], [[-4, -2, 2, 4], 10], [[-2, 0, 0, 2], 2], [[-5, -1, 1, 5], 13], [[-2, -2, 2, 2], 4], [[-4, 0, 0, 4], 8], [[-3, -3, 1, 5], 11]]);
      return [`${d.map((x) => m + x).join("; ")} tanlanmaning dispersiyasini toping.`, D, [4 * D, m, D + 2, 2 * D, D - 1], [`O'rtacha qiymat: ${m}`, `Chetlanishlar kvadratlari yig'indisi ${4 * D}, 4 ga bo'lsak: ${D}`]];
    }],
    ["alg", () => {
      const a = R(2, 4), b = R(1, 5), j = a ** 3 + b * a * a;
      return [`Integralni hisoblang: \u222B (3x\xB2 + ${2 * b}x) dx, x 0 dan ${a} gacha.`, j, [3 * a * a + 2 * b * a, a ** 3 + 2 * b * a, 3 * a ** 3 + 2 * b * a * a, a ** 3 + b * a, j + a], [`Boshlang'ich funksiya: x\xB3 + ${b === 1 ? "" : b}x\xB2`, `${a ** 3} + ${b * a * a} = ${j}`]];
    }],
    ["geo", () => {
      const k = R(1, 4), R_ = 3 * k, V = 36 * k ** 3;
      return [`Sharning hajmi ${V}\u03C0. Uning sirti yuzini toping.`, 4 * R_ * R_ + "\u03C0", [R_ * R_ + "\u03C0", 4 * R_ + "\u03C0", 2 * R_ * R_ + "\u03C0", V + 12 + "\u03C0", 4 * R_ * R_ + 12 + "\u03C0"], [`4/3 \xB7 R\xB3 = ${V} \u2192 R = ${R_}`, `S = 4\u03C0R\xB2 = ${4 * R_ * R_}\u03C0`]];
    }]
  ]
};
function qiyin(g2, k) {
  const [y, f] = QIYIN[g2][k % QIYIN[g2].length];
  for (let i = 0; i < 60; i++) {
    const r = f();
    if (!r) continue;
    const a = String(r[1]), w = [...new Set(r[2].map(String))].filter((x) => x !== a && !/NaN|undefined|Infinity/.test(x));
    if (w.length >= 3) return { q: r[0], a, w, steps: r[3], y };
  }
  return null;
}
__name(qiyin, "qiyin");

// tools/daraja/server.js
var VER = "2026-12-29";
var ORIGINS = ["https://kuvonch.uz", "https://www.kuvonch.uz", "http://localhost:8765"];
var LOYIHA = "kuvonch-academy";
var VAQT = 60 * 6e4;
var QOSHIMCHA = 6e4;
var TUZILISH = [[1, 16], [2, 14], [3, 10]];
var MAX_BALL = TUZILISH.reduce((s, [b, n]) => s + b * n, 0);
var CHEGARA = [["A", 90], ["B", 75], ["C", 60]];
var YOQ = { son: "Sonlar va hisoblash", mas: "Matnli masalalar", alg: "Algebra va funksiyalar", geo: "Geometriya", ehm: "Ehtimollik va statistika" };
var STRAND = { s4m1: "son", s4m2: "son", s4m3: "mas", s4m4: "geo", s5m1: "son", s5m2: "son", s5m3: "son", s5m4: "mas", s5m5: "geo", s6m1: "mas", s6m2: "son", s6m3: "son", s6m4: "alg", s6m5: "alg", s7m1: "alg", s7m2: "alg", s7m3: "alg", s7m4: "geo", s8m1: "alg", s8m2: "alg", s8m3: "geo", s8m4: "alg", s9m1: "alg", s9m2: "alg", s9m3: "geo", s9m4: "geo", s9m5: "ehm", s10m1: "alg", s10m2: "alg", s10m3: "alg", s10m4: "alg", s10m5: "alg", s10m6: "ehm", s10m7: "geo", s11m1: "alg", s11m2: "alg", s11m3: "ehm", s11m4: "ehm", s11m5: "geo" };
var enc = new TextEncoder();
var dec = new TextDecoder();
var b64 = /* @__PURE__ */ __name((u) => {
  let s = "";
  for (const x of new Uint8Array(u)) s += String.fromCharCode(x);
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}, "b64");
var unb64 = /* @__PURE__ */ __name((s) => Uint8Array.from(atob(String(s).replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0)), "unb64");
var HARF = "23456789ABCDEFGHJKMNPQRSTUVWXYZ";
function tasodif(n) {
  const o = [];
  while (o.length < n) for (const x of crypto.getRandomValues(new Uint8Array(n * 2))) if (x < 248 && o.length < n) o.push(HARF[x % 31]);
  return o.join("");
}
__name(tasodif, "tasodif");
var ri = /* @__PURE__ */ __name((n) => crypto.getRandomValues(new Uint32Array(1))[0] % n, "ri");
function aralash(a) {
  for (let i = a.length - 1; i > 0; i--) {
    const j = ri(i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
__name(aralash, "aralash");
var Xato = class extends Error {
  static {
    __name(this, "Xato");
  }
  constructor(m, s = 400) {
    super(m);
    this.s = s;
  }
};
function tozaIsm(s) {
  s = String(s || "").normalize("NFC").replace(/\s+/g, " ").trim();
  if (!/^[\p{L}\p{M}'’‘ʻʼ`. -]{5,60}$/u.test(s) || !/\S+ \S+/.test(s)) throw new Xato("Ism va familiyani to'liq yozing.");
  return s;
}
__name(tozaIsm, "tozaIsm");
var sanaUz = /* @__PURE__ */ __name((t) => {
  const d = new Date(t + 5 * 36e5);
  return [d.getUTCDate(), d.getUTCMonth() + 1].map((x) => String(x).padStart(2, "0")).join(".") + "." + d.getUTCFullYear();
}, "sanaUz");
var minus = /* @__PURE__ */ __name((s) => String(s).replace(/(^|[\s(;[^=:·{])-(?=[\d(a-z√])/g, "$1\u2212"), "minus");
var teng = /* @__PURE__ */ __name((s) => {
  s = String(s).replace(/−/g, "-").replace(/(\d),(\d)/g, "$1.$2");
  const m = s.match(/^(-?\d+)\/(\d+)$/);
  return /^-?\d+(\.\d+)?$/.test(s) ? +s : m ? m[1] / m[2] : s;
}, "teng");
function imtihonTuz(sinf) {
  const S = globalThis.kaSavol, K = globalThis.kaSinf, mod = /* @__PURE__ */ __name((g2) => K.MODULLAR[g2].mod.filter((m) => K.modIds(m).length), "mod");
  const past = Math.max(5, sinf - 1), asosiy = mod(sinf), oldingi = mod(past), bor = /* @__PURE__ */ new Set(), out = [];
  const navbat = /* @__PURE__ */ __name((g2) => aralash(QIYIN[g2].map((_, i) => i)), "navbat"), qa = navbat(sinf), qo = past === sinf ? qa : navbat(past);
  let ia = ri(asosiy.length), io = ri(oldingi.length), ka = 0, ko = past === sinf ? 6 : 0;
  for (const [L, n] of TUZILISH) {
    for (let k = 0; k < n; k++) {
      const eski = k % 5 >= 3;
      let q = null;
      for (let u = 0; u < 80 && !q; u++) {
        let p, yon, nom;
        if (L === 3) {
          p = eski ? qiyin(past, qo[ko++ % qo.length]) : qiyin(sinf, qa[ka++ % qa.length]);
          yon = p && p.y;
          nom = "Ko'p bosqichli masala";
        } else {
          const m = eski ? oldingi[io++ % oldingi.length] : asosiy[ia++ % asosiy.length], ids = K.modIds(m);
          try {
            p = S.get(ids[ri(ids.length)], L);
          } catch {
            continue;
          }
          yon = STRAND[m.id] || "alg";
          nom = m.nom;
        }
        if (!p || !p.q || p.a == null || bor.has(p.q) || /x [−+] 0\)/.test(p.q)) continue;
        const a = minus(p.a), qm = /* @__PURE__ */ new Set([teng(a)]), w = [];
        for (const x of aralash((p.w || []).map(minus))) if (x && w.length < 3 && !qm.has(teng(x))) {
          qm.add(teng(x));
          w.push(x);
        }
        if (w.length < 3) continue;
        const v = aralash([a, ...w]);
        bor.add(p.q);
        q = { q: minus(p.q), v, t: v.indexOf(a), L, y: yon, m: nom, s: (Array.isArray(p.steps) ? p.steps : p.steps ? [p.steps] : []).map(minus) };
      }
      if (!q) throw new Xato("Savollar tuzilmadi, qayta urinib ko'ring.", 500);
      out.push(q);
    }
  }
  return out;
}
__name(imtihonTuz, "imtihonTuz");
function bahola(savol, jav) {
  const y = {};
  let ball = 0, togri = 0;
  const har = savol.map((q, i) => {
    const j = Number.isInteger(jav[i]) && jav[i] >= 0 && jav[i] < 4 ? jav[i] : null, ok = j === q.t;
    const z = y[q.y] = y[q.y] || [0, 0];
    z[1]++;
    if (ok) {
      ball += q.L;
      togri++;
      z[0]++;
    }
    return { j, ok };
  });
  const foiz = Math.floor(100 * ball / MAX_BALL), d = CHEGARA.find(([, c]) => 100 * ball >= c * MAX_BALL);
  return { ball, max: MAX_BALL, foiz, togri, jami: savol.length, daraja: d ? d[0] : "", yon: Object.keys(YOQ).filter((k) => y[k]).map((k) => [YOQ[k], ...y[k]]), har };
}
__name(bahola, "bahola");
var Imtihon = class extends DurableObject {
  static {
    __name(this, "Imtihon");
  }
  constructor(ctx, env) {
    super(ctx, env);
    this.q = ctx.storage.sql;
    ctx.blockConcurrencyWhile(async () => {
      this.q.exec(`CREATE TABLE IF NOT EXISTS kod(kod TEXT PRIMARY KEY, sinf INT, ustoz TEXT, uid TEXT, muddat INT, sid TEXT, ber INT);
        CREATE TABLE IF NOT EXISTS ses(id TEXT PRIMARY KEY, sinf INT, ism TEXT, kod TEXT, savol TEXT, bosh INT, holat INT DEFAULT 0, natija TEXT);
        CREATE TABLE IF NOT EXISTS sert(no TEXT PRIMARY KEY, daraja TEXT, sinf INT, ball INT, sana INT, uid TEXT, kod TEXT, bekor INT, sabab TEXT);
        CREATE INDEX IF NOT EXISTS ses_b ON ses(bosh);`);
      let k = await ctx.storage.get("kalit");
      if (!k) {
        const p = await crypto.subtle.generateKey({ name: "ECDSA", namedCurve: "P-256" }, true, ["sign", "verify"]);
        k = { s: await crypto.subtle.exportKey("jwk", p.privateKey), v: await crypto.subtle.exportKey("jwk", p.publicKey) };
        await ctx.storage.put("kalit", k);
      }
      const alg = { name: "ECDSA", namedCurve: "P-256" };
      this.s = await crypto.subtle.importKey("jwk", k.s, alg, false, ["sign"]);
      this.v = await crypto.subtle.importKey("jwk", k.v, alg, false, ["verify"]);
    });
  }
  bitta(s, ...a) {
    return this.q.exec(s, ...a).toArray()[0];
  }
  tashqi(s) {
    const savol = JSON.parse(s.savol);
    return { id: s.id, rejim: s.kod ? "sertifikat" : "mashq", sinf: s.sinf, qoldi: Math.max(0, s.bosh + VAQT - Date.now()), savollar: savol.map(({ q, v, L }) => ({ q, v, L })) };
  }
  async boshla({ sinf, ism, kod }) {
    const t = Date.now();
    let k = null;
    if (kod) {
      kod = String(kod).toUpperCase().replace(/[^A-Z0-9]/g, "");
      k = this.bitta("SELECT * FROM kod WHERE kod=?", kod);
      if (!k) throw new Xato("Bunday kod yo'q. O'qituvchidan qayta so'rang.", 404);
      if (k.sid) throw new Xato("Bu kod ishlatilgan.", 409);
      if (k.muddat < t) throw new Xato("Kodning muddati tugagan.", 410);
      sinf = k.sinf;
      ism = tozaIsm(ism);
    }
    sinf = +sinf;
    if (!Number.isInteger(sinf) || sinf < 5 || sinf > 11) throw new Xato("Sinfni tanlang.");
    if (!k && this.bitta("SELECT COUNT(*) n FROM ses WHERE kod='' AND bosh>?", t - 864e5).n >= 3e3) throw new Xato("Bugun mashq qiluvchilar juda ko'p. Ertaga urinib ko'ring.", 429);
    const id = b64(crypto.getRandomValues(new Uint8Array(18))), savol = imtihonTuz(sinf);
    if (k) this.q.exec("UPDATE kod SET sid=? WHERE kod=?", id, kod);
    this.q.exec("INSERT INTO ses(id,sinf,ism,kod,savol,bosh) VALUES(?,?,?,?,?,?)", id, sinf, k ? ism : "", k ? kod : "", JSON.stringify(savol), t);
    if (!await this.ctx.storage.getAlarm()) await this.ctx.storage.setAlarm(t + 6 * 36e5);
    return this.tashqi(this.bitta("SELECT * FROM ses WHERE id=?", id));
  }
  davom(id) {
    const s = this.bitta("SELECT * FROM ses WHERE id=?", String(id));
    if (!s) throw new Xato("Imtihon topilmadi.", 404);
    if (s.holat) return { tugagan: true, ...JSON.parse(s.natija) };
    return this.tashqi(s);
  }
  async yakun({ id, javoblar }) {
    const s = this.bitta("SELECT * FROM ses WHERE id=?", String(id)), t = Date.now();
    if (!s) throw new Xato("Imtihon topilmadi.", 404);
    if (s.holat) return { tugagan: true, ...JSON.parse(s.natija) };
    const kech = t > s.bosh + VAQT + QOSHIMCHA, savol = JSON.parse(s.savol);
    if (!Array.isArray(javoblar)) throw new Xato("Javoblar yo'q.");
    const n = bahola(savol, kech && s.kod ? [] : javoblar);
    const o = { rejim: s.kod ? "sertifikat" : "mashq", sinf: s.sinf, kech, ...n, savollar: savol.map((q, i) => ({ q: q.q, v: q.v, t: q.t, L: q.L, m: q.m, s: q.s, ...n.har[i] })) };
    delete o.har;
    if (s.kod && n.daraja) {
      const k = this.bitta("SELECT * FROM kod WHERE kod=?", s.kod), no = "KA-M-" + sanaUz(t).slice(-2) + "-" + tasodif(8);
      const tan = [1, no, s.ism, s.sinf, n.daraja, n.ball, n.yon.map(([a, x, y]) => [Object.keys(YOQ).find((z) => YOQ[z] === a), x, y]), sanaUz(t), k.ustoz];
      const xom = enc.encode(JSON.stringify(tan)), imzo = await crypto.subtle.sign({ name: "ECDSA", hash: "SHA-256" }, this.s, xom);
      o.sert = { t: b64(xom) + "." + b64(imzo), ...ochiq(tan) };
      this.q.exec("INSERT INTO sert(no,daraja,sinf,ball,sana,uid,kod) VALUES(?,?,?,?,?,?,?)", no, n.daraja, s.sinf, n.ball, t, k.uid, s.kod);
    }
    this.q.exec("UPDATE ses SET holat=1, ism='', natija=? WHERE id=?", JSON.stringify(o), s.id);
    return o;
  }
  async tekshir(tk) {
    const [x, i] = String(tk || "").split(".");
    let tan, ok = false;
    try {
      const xom = unb64(x);
      ok = await crypto.subtle.verify({ name: "ECDSA", hash: "SHA-256" }, this.v, unb64(i), xom);
      tan = JSON.parse(dec.decode(xom));
    } catch {
      ok = false;
    }
    if (!ok) return { holat: "soxta" };
    const r = this.bitta("SELECT bekor,sabab FROM sert WHERE no=?", tan[1]);
    if (!r) return { holat: "soxta" };
    return { holat: r.bekor ? "bekor" : "amalda", sabab: r.sabab || "", sana: r.bekor ? sanaUz(r.bekor) : "", ...ochiq(tan) };
  }
  kodlar({ son, sinf, soat, ustoz }, kim2) {
    son = +son;
    sinf = +sinf;
    soat = +soat || 3;
    if (!(Number.isInteger(son) && son >= 1 && son <= 40)) throw new Xato("Kodlar soni 1 dan 40 gacha.");
    if (!(Number.isInteger(sinf) && sinf >= 5 && sinf <= 11)) throw new Xato("Sinfni tanlang.");
    if (soat < 1 || soat > 72) throw new Xato("Muddat 1\u201372 soat.");
    ustoz = tozaIsm(ustoz);
    const t = Date.now(), o = [];
    if (this.bitta("SELECT COUNT(*) n FROM kod WHERE uid=? AND ber>?", kim2.uid, t - 864e5).n + son > 400) throw new Xato("Bir kunda ko'pi bilan 400 ta kod.", 429);
    while (o.length < son) {
      const k = tasodif(6);
      if (this.bitta("SELECT 1 x FROM kod WHERE kod=?", k)) continue;
      this.q.exec("INSERT INTO kod(kod,sinf,ustoz,uid,muddat,ber) VALUES(?,?,?,?,?,?)", k, sinf, ustoz, kim2.uid, t + soat * 36e5, t);
      o.push(k);
    }
    return { kodlar: o, sinf, muddat: t + soat * 36e5 };
  }
  royxat(kim2) {
    const h = kim2.admin ? "" : " WHERE uid=?", a = kim2.admin ? [] : [kim2.uid];
    return {
      admin: kim2.admin,
      kodlar: this.q.exec("SELECT kod,sinf,muddat,ber,sid IS NOT NULL ishlatilgan FROM kod" + h + " ORDER BY ber DESC LIMIT 120", ...a).toArray(),
      sertlar: this.q.exec("SELECT no,daraja,sinf,ball,sana,kod,bekor,sabab FROM sert" + h + " ORDER BY sana DESC LIMIT 300", ...a).toArray()
    };
  }
  bekor({ no, sabab }, kim2) {
    const r = this.bitta("SELECT * FROM sert WHERE no=?", String(no));
    if (!r || !kim2.admin && r.uid !== kim2.uid) throw new Xato("Sertifikat topilmadi.", 404);
    sabab = String(sabab || "").trim().slice(0, 120);
    if (sabab.length < 3) throw new Xato("Sababini yozing.");
    if (!r.bekor) this.q.exec("UPDATE sert SET bekor=?, sabab=? WHERE no=?", Date.now(), sabab, r.no);
    return { ok: true };
  }
  async alarm() {
    const t = Date.now();
    this.q.exec("DELETE FROM ses WHERE bosh<?", t - 864e5);
    this.q.exec("DELETE FROM kod WHERE sid IS NULL AND muddat<?", t - 7 * 864e5);
    if (this.bitta("SELECT COUNT(*) n FROM ses").n) await this.ctx.storage.setAlarm(t + 6 * 36e5);
  }
  // Xatolar Worker'ga matn va kod bilan qaytadi
  async ish(nom, ...a) {
    try {
      return { b: await this[nom](...a) };
    } catch (e) {
      if (e instanceof Xato) return { x: e.message, s: e.s };
      console.error(nom, e && e.message);
      return { x: "Serverda xato. Birozdan keyin urinib ko'ring.", s: 500 };
    }
  }
};
function ochiq(t) {
  return { no: t[1], ism: t[2], sinf: t[3], daraja: t[4], ball: t[5], max: MAX_BALL, foiz: Math.floor(100 * t[5] / MAX_BALL), yon: t[6].map(([k, x, y]) => [YOQ[k], x, y]), sana: t[7], ustoz: t[8] };
}
__name(ochiq, "ochiq");
async function kim(req, env, host) {
  const tok = (req.headers.get("Authorization") || "").replace(/^Bearer /, "");
  let uid = "";
  try {
    uid = JSON.parse(dec.decode(unb64(tok.split(".")[1]))).user_id || "";
  } catch {
  }
  if (!/^[A-Za-z0-9]{10,64}$/.test(uid)) throw new Xato("Avval akkauntga kiring.", 401);
  if (env.SINOV === "1" && host === "localhost" && tok.endsWith(".sinov")) return { uid, admin: uid.startsWith("admin") };
  const bor = /* @__PURE__ */ __name(async (t) => (await fetch(`https://firestore.googleapis.com/v1/projects/${LOYIHA}/databases/(default)/documents/${t}/${uid}`, { headers: { Authorization: "Bearer " + tok } })).status === 200, "bor");
  if (await bor("admins")) return { uid, admin: true };
  if (await bor("teachers")) return { uid, admin: false };
  throw new Xato("Bu bo'lim faqat tasdiqlangan o'qituvchilar uchun.", 403);
}
__name(kim, "kim");
var server_default = {
  async fetch(req, env) {
    const u = new URL(req.url), o = req.headers.get("Origin") || "";
    const H = { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff", Vary: "Origin", ...ORIGINS.includes(o) ? { "Access-Control-Allow-Origin": o, "Access-Control-Allow-Headers": "Content-Type, Authorization", "Access-Control-Allow-Methods": "GET, POST", "Access-Control-Max-Age": "86400" } : {} };
    const J = /* @__PURE__ */ __name((b, s = 200) => new Response(JSON.stringify(b), { status: s, headers: H }), "J");
    if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: H });
    if (u.pathname === "/ping") return J({ ok: true, ver: VER });
    try {
      if (env.RL && !(await env.RL.limit({ key: req.headers.get("CF-Connecting-IP") || "?" })).success) throw new Xato("So'rovlar juda ko'p. Bir daqiqadan keyin urinib ko'ring.", 429);
      let b = {};
      if (req.method === "POST") {
        const m = await req.text();
        if (m.length > 5e3) throw new Xato("So'rov juda katta.", 413);
        try {
          b = JSON.parse(m) || {};
        } catch {
          throw new Xato("So'rov noto'g'ri.");
        }
      }
      const D = env.IMTIHON.get(env.IMTIHON.idFromName("asosiy")), y = req.method + " " + u.pathname;
      let r;
      if (y === "POST /boshla") r = await D.ish("boshla", b);
      else if (y === "GET /davom") r = await D.ish("davom", u.searchParams.get("id"));
      else if (y === "POST /yakun") r = await D.ish("yakun", b);
      else if (y === "POST /tekshir") r = await D.ish("tekshir", b.t);
      else if (y === "POST /kod") r = await D.ish("kodlar", b, await kim(req, env, u.hostname));
      else if (y === "GET /royxat") r = await D.ish("royxat", await kim(req, env, u.hostname));
      else if (y === "POST /bekor") r = await D.ish("bekor", b, await kim(req, env, u.hostname));
      else throw new Xato("Topilmadi.", 404);
      return r.x ? J({ xato: r.x }, r.s) : J(r.b);
    } catch (e) {
      if (e instanceof Xato) return J({ xato: e.message }, e.s);
      console.error(e && e.message);
      return J({ xato: "Serverda xato. Birozdan keyin urinib ko'ring." }, 500);
    }
  }
};

// ../wr/node_modules/wrangler/templates/middleware/middleware-ensure-req-body-drained.ts
var drainBody = /* @__PURE__ */ __name(async (request, env, _ctx, middlewareCtx) => {
  try {
    return await middlewareCtx.next(request, env);
  } finally {
    try {
      if (request.body !== null && !request.bodyUsed) {
        const reader = request.body.getReader();
        while (!(await reader.read()).done) {
        }
      }
    } catch (e) {
      console.error("Failed to drain the unused request body.", e);
    }
  }
}, "drainBody");
var middleware_ensure_req_body_drained_default = drainBody;

// ../wr/node_modules/wrangler/templates/middleware/middleware-miniflare3-json-error.ts
function reduceError(e) {
  return {
    name: e?.name,
    message: e?.message ?? String(e),
    stack: e?.stack,
    cause: e?.cause === void 0 ? void 0 : reduceError(e.cause)
  };
}
__name(reduceError, "reduceError");
var jsonError = /* @__PURE__ */ __name(async (request, env, _ctx, middlewareCtx) => {
  try {
    return await middlewareCtx.next(request, env);
  } catch (e) {
    const error = reduceError(e);
    const body = JSON.stringify(error);
    const headers = {
      "Content-Type": "application/json",
      "MF-Experimental-Error-Stack": "true"
    };
    const encoded = encodeURIComponent(body);
    if (encoded.length <= 8192) {
      headers["MF-Experimental-Error-Stack-Payload"] = encoded;
    }
    return new Response(body, { status: 500, headers });
  }
}, "jsonError");
var middleware_miniflare3_json_error_default = jsonError;

// .wrangler/tmp/bundle-xITyun/middleware-insertion-facade.js
var __INTERNAL_WRANGLER_MIDDLEWARE__ = [
  middleware_ensure_req_body_drained_default,
  middleware_miniflare3_json_error_default
];
var middleware_insertion_facade_default = server_default;

// ../wr/node_modules/wrangler/templates/middleware/common.ts
var __facade_middleware__ = [];
function __facade_register__(...args) {
  __facade_middleware__.push(...args.flat());
}
__name(__facade_register__, "__facade_register__");
function __facade_invokeChain__(request, env, ctx, dispatch, middlewareChain) {
  const [head, ...tail] = middlewareChain;
  const middlewareCtx = {
    dispatch,
    next(newRequest, newEnv) {
      return __facade_invokeChain__(newRequest, newEnv, ctx, dispatch, tail);
    }
  };
  return head(request, env, ctx, middlewareCtx);
}
__name(__facade_invokeChain__, "__facade_invokeChain__");
function __facade_invoke__(request, env, ctx, dispatch, finalMiddleware) {
  return __facade_invokeChain__(request, env, ctx, dispatch, [
    ...__facade_middleware__,
    finalMiddleware
  ]);
}
__name(__facade_invoke__, "__facade_invoke__");

// .wrangler/tmp/bundle-xITyun/middleware-loader.entry.ts
var __Facade_ScheduledController__ = class ___Facade_ScheduledController__ {
  constructor(scheduledTime, cron, noRetry) {
    this.scheduledTime = scheduledTime;
    this.cron = cron;
    this.#noRetry = noRetry;
  }
  scheduledTime;
  cron;
  static {
    __name(this, "__Facade_ScheduledController__");
  }
  #noRetry;
  noRetry() {
    if (!(this instanceof ___Facade_ScheduledController__)) {
      throw new TypeError("Illegal invocation");
    }
    this.#noRetry();
  }
};
function wrapExportedHandler(worker) {
  if (__INTERNAL_WRANGLER_MIDDLEWARE__ === void 0 || __INTERNAL_WRANGLER_MIDDLEWARE__.length === 0) {
    return worker;
  }
  for (const middleware of __INTERNAL_WRANGLER_MIDDLEWARE__) {
    __facade_register__(middleware);
  }
  const fetchDispatcher = /* @__PURE__ */ __name(function(request, env, ctx) {
    if (worker.fetch === void 0) {
      throw new Error("Handler does not export a fetch() function.");
    }
    return worker.fetch(request, env, ctx);
  }, "fetchDispatcher");
  return {
    ...worker,
    fetch(request, env, ctx) {
      const dispatcher = /* @__PURE__ */ __name(function(type, init) {
        if (type === "scheduled" && worker.scheduled !== void 0) {
          const controller = new __Facade_ScheduledController__(
            Date.now(),
            init.cron ?? "",
            () => {
            }
          );
          return worker.scheduled(controller, env, ctx);
        }
      }, "dispatcher");
      return __facade_invoke__(request, env, ctx, dispatcher, fetchDispatcher);
    }
  };
}
__name(wrapExportedHandler, "wrapExportedHandler");
function wrapWorkerEntrypoint(klass) {
  if (__INTERNAL_WRANGLER_MIDDLEWARE__ === void 0 || __INTERNAL_WRANGLER_MIDDLEWARE__.length === 0) {
    return klass;
  }
  for (const middleware of __INTERNAL_WRANGLER_MIDDLEWARE__) {
    __facade_register__(middleware);
  }
  return class extends klass {
    #fetchDispatcher = /* @__PURE__ */ __name((request, env, ctx) => {
      this.env = env;
      this.ctx = ctx;
      if (super.fetch === void 0) {
        throw new Error("Entrypoint class does not define a fetch() function.");
      }
      return super.fetch(request);
    }, "#fetchDispatcher");
    #dispatcher = /* @__PURE__ */ __name((type, init) => {
      if (type === "scheduled" && super.scheduled !== void 0) {
        const controller = new __Facade_ScheduledController__(
          Date.now(),
          init.cron ?? "",
          () => {
          }
        );
        return super.scheduled(controller);
      }
    }, "#dispatcher");
    fetch(request) {
      return __facade_invoke__(
        request,
        this.env,
        this.ctx,
        this.#dispatcher,
        this.#fetchDispatcher
      );
    }
  };
}
__name(wrapWorkerEntrypoint, "wrapWorkerEntrypoint");
var WRAPPED_ENTRY;
if (typeof middleware_insertion_facade_default === "object") {
  WRAPPED_ENTRY = wrapExportedHandler(middleware_insertion_facade_default);
} else if (typeof middleware_insertion_facade_default === "function") {
  WRAPPED_ENTRY = wrapWorkerEntrypoint(middleware_insertion_facade_default);
}
var middleware_loader_entry_default = WRAPPED_ENTRY;
export {
  Imtihon,
  __INTERNAL_WRANGLER_MIDDLEWARE__,
  middleware_loader_entry_default as default
};
/*!
 * Kuvonch Academy — mavzu savollari (daraja bo'yicha cheksiz generator)
 * API: window.kaSavol.has(id) / .get(id, level) / .register(id, fn) / .pack(id, level, n)
 *   level: 1 = oson, 2 = o'rta, 3 = murakkab, 0 = aralash
 *   natija: { q, a, hint, steps[], w[] (noto'g'ri variantlar), kind }
 * Hech qanday server, API kalit yoki internet kerak emas.
 */
/*! Kuvonch Academy — mavzu savollari: 2–18 (algebra) */
/*! Kuvonch Academy — mavzu savollari: 19–36 (ko'rsatkichli, logarifmik, trigonometriya) */
/*! Kuvonch Academy — mavzu savollari: 37–50 (ehtimollik, planimetriya, stereometriya) */
/*! Kuvonch Academy — mavzu savollari: A1–A8 va 51–70 */
/*! Kuvonch Academy — savol zaxirasini kengaytirish: stereometriya tushunchalari va trigonometrik tenglamalar */
/*! Kuvonch Academy — mavzu savollari: 71–79 (geometriya: shakllar va jismlar xossalari) */
/*! Kuvonch Academy — 80–84: chizilgan shakllar, jismlar kombinatsiyasi, Dekart koordinatalari, vektorlar */
/*! Kuvonch Academy — 85–88: sinus/kosinus teoremalari, o'xshashlik, fazoda burchak va masofa, jism kesimlari */
/*! Kuvonch Academy — 89–96: faktorial, kombinatorika, ehtimollik, to'plamlar, binom */
/*! Kuvonch Academy — 97–98: Fizika uchun matematika (formulalar bilan ishlash, o'lchov birliklari) */
/*! Kuvonch Academy — 99–102: SAT statistika va kompleks sonlar
 *  99 O'rtacha kvadratik chetlanish, tanlanma va xatolik chegarasi · 100 Diagrammalar (nuqtali, quti, gistogramma)
 *  101 Sochilma diagramma va eng yaxshi moslik chizig'i · 102 Kompleks sonlar
 *  Savollar SAT "Problem-Solving & Data Analysis" uslubida, har safar yangi sonlar bilan. */
/*! Kuvonch Academy — Sinflar bo'yicha modullar (1–11-sinf)
 *  Har bir sinf uchun: modullar (qisqa tushuncha) + savol generatorlari.
 *  Generator ID lari: s<sinf>m<modul>  (masalan s5m2) — har safar yangi sonlar.
 *  s1 … s11 — shu sinfning barcha modullaridan aralash savol (daraja testi va viktorina uchun).
 *  10–11-sinf modullari mashqlar.html dagi 1–50 asosiy mavzulardan (t1…t50) foydalanadi. */
//# sourceMappingURL=server.js.map
