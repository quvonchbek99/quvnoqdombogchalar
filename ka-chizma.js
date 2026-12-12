/*! Kuvonch Academy — kichik grafik chizgich (ka-chizma.js). Tashqi kutubxonasiz SVG.
 * kaChizma.svg({f: "x*x-4*x+3" | function, x:[min,max], y:[min,max], pts:[[x,y],...], ax:["x","y"], w, h}) -> SVG matni
 * kaChizma.fromText("y = x² − 4x + 3 parabola...") -> {f: function, x:[..], y:[..]} yoki null (matndan funksiyani topadi)
 * kaChizma.mount(el) — <div class="mz-plot" data-f data-x data-y data-pts data-ax> ichiga chizadi. ES5. */
(function () {
  "use strict";
  if (window.kaChizma) return;
  var SUP = { "⁰": "0", "¹": "1", "²": "2", "³": "3", "⁴": "4", "⁵": "5", "⁶": "6", "⁷": "7", "⁸": "8", "⁹": "9", "⁻": "-" };

  function num(v) { var r = Math.round(v * 100) / 100; return String(r).replace("-", "−"); }

  // Oddiy yozuvni JS ifodaga aylantirish: 2x² − 3x + 1, √(x+1), sin x, 2^x, |x|
  function toJs(s) {
    s = String(s).replace(/[−–—]/g, "-").replace(/·|×/g, "*").replace(/÷|:/g, "/").replace(/,/g, ".").replace(/\s+/g, "");
    s = s.replace(/([⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+)/g, function (m) { return "^(" + m.split("").map(function (c) { return SUP[c]; }).join("") + ")"; });
    s = s.replace(/π|\bpi\b/g, "(3.141592653589793)");
    s = s.replace(/√\(/g, "sqrt(").replace(/√([0-9.]+|x)/g, "sqrt($1)");
    s = s.replace(/\|([^|]+)\|/g, "abs($1)");
    s = s.replace(/\b(sin|cos|tg|tan|ctg|ln|lg|log₂|log)x/g, "$1(x)");
    if (/[^0-9x.+\-*/^()a-z₂]/.test(s)) return null;
    s = s.replace(/(\d)(x|\(|sqrt|sin|cos|tg|ctg|abs|ln|lg|log)/g, "$1*$2").replace(/x\(/g, "x*(").replace(/\)(x|\(|\d)/g, ")*$1").replace(/xx/g, "x*x");
    s = s.replace(/\btg\(/g, "tan(").replace(/\bctg\(([^()]*)\)/g, "(1/tan($1))").replace(/\blg\(/g, "log10(").replace(/\bln\(/g, "log(").replace(/log₂\(/g, "log2(");
    s = s.replace(/\^/g, "**");
    if (/[a-z]{2,}/.test(s.replace(/\b(sqrt|asin|acos|atan|sin|cos|tan|abs|log10|log2|log)\b/g, ""))) return null;
    return s;
  }
  function compile(e) {
    if (typeof e === "function") return e;
    var js = /Math\./.test(e) ? e : toJs(e);
    if (js == null) return null;
    try {
      var f = new Function("x", "with(Math){return (" + js + ");}");
      var v = f(1.234); if (typeof v !== "number") return null;
      return f;
    } catch (er) { return null; }
  }

  // Matndan funksiyani topish: "y = ...", "f(x) = ..."
  function fromText(t) {
    var m = /(?:^|[\s(])(?:y|[fgh]\(x\))\s*=\s*([0-9x²³⁴√|()+\-−–·*/^.^ a-z₂]+?)(?=\s+(?:funksiya|parabola|grafig|to'g'ri|bo'lsa|uchun|nuqta|tenglama|qaysi|ning\b|ni\b|da\b|va\b)|[,;?]|\.\s|\.$|$)/i.exec(String(t));
    if (!m) return null;
    var src = m[1].trim().replace(/\s+$/, "");
    if (!/x/.test(src)) return null;
    var f = compile(src); if (!f) return null;
    // Ko'rinish oynasini tanlash: muhim nuqtalarni qamrab olish
    var xs = [], ys = [], a = -10, b = 10, i, x, y;
    for (i = 0; i <= 400; i++) { x = a + (b - a) * i / 400; y = f(x); if (isFinite(y)) { xs.push(x); ys.push(y); } }
    if (ys.length < 10) return null;
    // kvadrat bo'lsa uchini markazga olamiz
    var y0 = f(0), y1 = f(1), ym = f(-1), A = (y1 + ym - 2 * y0) / 2, B = (y1 - ym) / 2, xmin = -6, xmax = 6;
    var lin = Math.abs(f(2) - 2 * f(1) + f(0)) < 1e-9 && Math.abs(f(3) - 2 * f(2) + f(1)) < 1e-9;
    var quad = !lin && Math.abs(f(2) - (A * 4 + B * 2 + y0)) < 1e-6 && Math.abs(f(-3) - (A * 9 - B * 3 + y0)) < 1e-6;
    if (quad) { var xv = -B / (2 * A); xmin = Math.floor(xv - 5); xmax = Math.ceil(xv + 5); }
    var lo = Infinity, hi = -Infinity;
    for (i = 0; i <= 200; i++) { x = xmin + (xmax - xmin) * i / 200; y = f(x); if (isFinite(y)) { if (y < lo) lo = y; if (y > hi) hi = y; } }
    if (quad) { var yv = f(-B / (2 * A)); if (A > 0) { lo = Math.min(yv, 0); hi = Math.min(hi, yv + 12); } else { hi = Math.max(yv, 0); lo = Math.max(lo, yv - 12); } }
    lo = Math.max(lo, -15); hi = Math.min(hi, 15);
    if (hi - lo < 4) { var mid = (hi + lo) / 2; lo = mid - 2; hi = mid + 2; }
    lo = Math.min(lo, -1); hi = Math.max(hi, 1);
    var pad = (hi - lo) * 0.12;
    return { f: f, src: src, x: [Math.min(xmin, -1), Math.max(xmax, 1)], y: [Math.floor(lo - pad), Math.ceil(hi + pad)], quad: quad ? { x: -B / (2 * A), y: f(-B / (2 * A)) } : null };
  }

  var uid = 0;
  function step(r) { var raw = r / 8, p = Math.pow(10, Math.floor(Math.log(raw) / Math.LN10)), n = raw / p; return (n < 1.5 ? 1 : n < 3.5 ? 2 : n < 7.5 ? 5 : 10) * p; }

  function svg(o) {
    var W = o.w || 420, H = o.h || 300, P = 26, U = "kg" + (++uid);
    var f = compile(o.f); if (!f) return "";
    var x0 = o.x[0], x1 = o.x[1], y0 = o.y[0], y1 = o.y[1];
    function X(x) { return P + (x - x0) / (x1 - x0) * (W - 2 * P); }
    function Y(y) { return H - P - (y - y0) / (y1 - y0) * (H - 2 * P); }
    var s = '<svg class="kg" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="Grafik" xmlns="http://www.w3.org/2000/svg">';
    s += '<rect x="0" y="0" width="' + W + '" height="' + H + '" rx="14" class="kg-bg"/>';
    var sx = step(x1 - x0), sy = step(y1 - y0), v;
    for (v = Math.ceil(x0 / sx) * sx; v <= x1 + 1e-9; v += sx) {
      s += '<line class="kg-grid" x1="' + X(v) + '" y1="' + P + '" x2="' + X(v) + '" y2="' + (H - P) + '"/>';
      if (Math.abs(v) > 1e-9) s += '<text class="kg-t" x="' + X(v) + '" y="' + Math.min(H - P + 14, Math.max(P + 12, Y(0) + 14)) + '" text-anchor="middle">' + num(v) + "</text>";
    }
    for (v = Math.ceil(y0 / sy) * sy; v <= y1 + 1e-9; v += sy) {
      s += '<line class="kg-grid" x1="' + P + '" y1="' + Y(v) + '" x2="' + (W - P) + '" y2="' + Y(v) + '"/>';
      if (Math.abs(v) > 1e-9) s += '<text class="kg-t" x="' + Math.max(P + 4, Math.min(W - P - 4, X(0) - 6)) + '" y="' + (Y(v) + 4) + '" text-anchor="end">' + num(v) + "</text>";
    }
    var ax = o.ax || ["x", "y"];
    if (y0 <= 0 && y1 >= 0) s += '<line class="kg-ax" x1="' + P + '" y1="' + Y(0) + '" x2="' + (W - P + 8) + '" y2="' + Y(0) + '" marker-end="url(#' + U + 'A)"/><text class="kg-al" x="' + (W - P + 4) + '" y="' + (Y(0) - 8) + '">' + ax[0] + "</text>";
    if (x0 <= 0 && x1 >= 0) s += '<line class="kg-ax" x1="' + X(0) + '" y1="' + (H - P) + '" x2="' + X(0) + '" y2="' + (P - 8) + '" marker-end="url(#' + U + 'A)"/><text class="kg-al" x="' + (X(0) + 8) + '" y="' + (P - 2) + '">' + ax[1] + "</text>";
    s += '<defs><marker id="' + U + 'A" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" class="kg-arr"/></marker><clipPath id="' + U + 'C"><rect x="' + P + '" y="' + P + '" width="' + (W - 2 * P) + '" height="' + (H - 2 * P) + '"/></clipPath></defs>';
    if (o.sym != null) s += '<line class="kg-sym" x1="' + X(o.sym) + '" y1="' + P + '" x2="' + X(o.sym) + '" y2="' + (H - P) + '"/>';
    var d = "", pen = false, N = 360, i, x, y;
    if (o.g) {
      var g2 = compile(o.g), d2 = "", pen2 = false;
      if (g2) for (i = 0; i <= N; i++) {
        x = x0 + (x1 - x0) * i / N; y = g2(x);
        if (!isFinite(y) || y < y0 - (y1 - y0) * 2 || y > y1 + (y1 - y0) * 2) { pen2 = false; continue; }
        d2 += (pen2 ? "L" : "M") + X(x).toFixed(1) + " " + Y(y).toFixed(1); pen2 = true;
      }
      s += '<path class="kg-c2" clip-path="url(#' + U + 'C)" d="' + d2 + '"/>';
    }
    for (i = 0; i <= N; i++) {
      x = x0 + (x1 - x0) * i / N; y = f(x);
      if (!isFinite(y) || y < y0 - (y1 - y0) * 2 || y > y1 + (y1 - y0) * 2) { pen = false; continue; }
      d += (pen ? "L" : "M") + X(x).toFixed(1) + " " + Y(y).toFixed(1); pen = true;
    }
    if (o.sh && y0 <= 0 && y1 >= 0) {
      var segs = "", on = false, sx0 = 0, M = 400, xx, yy, ok;
      for (i = 0; i <= M; i++) {
        xx = x0 + (x1 - x0) * i / M; yy = f(xx); ok = isFinite(yy) && (o.sh === "+" ? yy > 0 : o.sh === "-" ? yy < 0 : o.sh === "+=" ? yy >= -1e-9 : yy <= 1e-9);
        if (ok && !on) { on = true; sx0 = xx; }
        if ((!ok || i === M) && on) { on = false; segs += '<line class="kg-sh" x1="' + X(sx0) + '" y1="' + Y(0) + '" x2="' + X(xx) + '" y2="' + Y(0) + '"/>'; }
      }
      s += segs;
    }
    s += '<path class="kg-c" clip-path="url(#' + U + 'C)" d="' + d + '"/>';
    (o.pts || []).forEach(function (p) {
      if (p[0] < x0 || p[0] > x1 || p[1] < y0 || p[1] > y1) return;
      var lx = X(p[0]), ly = Y(p[1]), right = lx < W - 90, dy = p[2] === "b" || p[2] === 1 ? 20 : -9;
      s += '<circle class="kg-p" cx="' + lx + '" cy="' + ly + '" r="5"/>';
      s += '<text class="kg-pl" x="' + (lx + (right ? 9 : -9)) + '" y="' + (ly + dy) + '" text-anchor="' + (right ? "start" : "end") + '">(' + num(p[0]) + "; " + num(p[1]) + ")</text>";
    });
    return s + "</svg>";
  }

  function css() {
    if (document.getElementById("kg-css")) return;
    var st = document.createElement("style"); st.id = "kg-css";
    st.textContent = ".kg{width:100%;height:auto;display:block}.kg-bg{fill:#0c1330;stroke:#2a3a6e}.kg-grid{stroke:rgba(160,180,255,.09);stroke-width:1}" +
      ".kg-ax{stroke:#9fb0d0;stroke-width:1.6}.kg-arr{fill:#9fb0d0}.kg-t{fill:#7f8fb8;font:600 10.5px system-ui,sans-serif}.kg-al{fill:#cfd8ff;font:italic 700 14px 'Times New Roman',serif}" +
      ".kg-c{fill:none;stroke:#ffb347;stroke-width:3;stroke-linecap:round;stroke-linejoin:round;filter:drop-shadow(0 0 4px rgba(255,179,71,.45))}" +
      ".kg-sh{stroke:#5ee6c7;stroke-width:7;stroke-linecap:round;opacity:.75}.kg-c2{fill:none;stroke:#7c9bff;stroke-width:3;stroke-linecap:round}.kg-sym{stroke:#a78bfa;stroke-width:1.5;stroke-dasharray:6 5}.kg-p{fill:#5ee6c7;stroke:#0c1330;stroke-width:2}.kg-pl{fill:#eef2ff;font:700 12px system-ui,sans-serif;paint-order:stroke;stroke:#0c1330;stroke-width:3px}";
    document.head.appendChild(st);
  }
  function mount(el) {
    css();
    var r = function (a, d) { return (el.getAttribute(a) || d).split(",").map(Number); };
    var pts = (el.getAttribute("data-pts") || "").split(";").filter(Boolean).map(function (p) { return p.split(",").map(function (v, i) { return i < 2 ? +v : v; }); });
    el.innerHTML = svg({ f: el.getAttribute("data-f"), x: r("data-x", "-6,6"), y: r("data-y", "-6,6"), pts: pts, ax: (el.getAttribute("data-ax") || "x,y").split(","), sh: el.getAttribute("data-sh"), g: el.getAttribute("data-g"), w: +el.getAttribute("data-w") || 420, h: +el.getAttribute("data-h") || 300 });
  }
  window.kaChizma = { svg: function (o) { css(); return svg(o); }, fromText: fromText, compile: compile, mount: mount, num: num };
})();
