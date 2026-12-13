/*! Kuvonch Academy — boyitilgan mavzular: grafiklarni chizish va parabola laboratoriyasi (ka-chizma.js kerak). ES5. */
(function () {
  "use strict";
  function ready(fn) { if (document.readyState !== "loading") fn(); else document.addEventListener("DOMContentLoaded", fn); }
  function sgn(v, first) { var n = window.kaChizma.num(Math.abs(v)); return (v < 0 ? (first ? "−" : " − ") : (first ? "" : " + ")) + n; }
  function eq(a, b, c) {
    var s = (a === 1 ? "" : a === -1 ? "−" : window.kaChizma.num(a)) + "x²";
    if (b) s += (b < 0 ? " − " : " + ") + (Math.abs(b) === 1 ? "" : window.kaChizma.num(Math.abs(b))) + "x";
    if (c) s += sgn(c);
    return "y = " + s;
  }
  function lab(el) {
    var st = { a: +el.getAttribute("data-a") || 1, b: +el.getAttribute("data-b") || 0, c: +el.getAttribute("data-c") || 0 };
    el.innerHTML = '<div class="mz-pl-g"></div><div class="mz-pl-ctl"><div class="mz-pl-eq"></div>' +
      [["a", -3, 3, 0.5], ["b", -8, 8, 1], ["c", -8, 8, 1]].map(function (k) {
        return '<label>' + k[0] + '<input type="range" min="' + k[1] + '" max="' + k[2] + '" step="' + k[3] + '" value="' + st[k[0]] + '" data-k="' + k[0] + '" aria-label="' + k[0] + '"><output></output></label>';
      }).join("") +
      '<div class="mz-pl-info"><div><span>Uchi</span><span data-o="v"></span></div><div><span>Diskriminant</span><span data-o="d"></span></div><div><span>Nollari</span><span data-o="r"></span></div><div><span>Shoxlari</span><span data-o="s"></span></div></div></div>';
    var g = el.querySelector(".mz-pl-g"), N = window.kaChizma.num;
    function draw() {
      var a = st.a || 0.5, b = st.b, c = st.c, xv = -b / (2 * a), yv = a * xv * xv + b * xv + c, D = b * b - 4 * a * c, pts = [[xv, yv, a > 0 ? 1 : 0], [0, c]], roots;
      if (D > 1e-9) { var r1 = (-b - Math.sqrt(D)) / (2 * a), r2 = (-b + Math.sqrt(D)) / (2 * a); pts.push([r1, 0], [r2, 0]); roots = N(Math.min(r1, r2)) + "; " + N(Math.max(r1, r2)); }
      else if (Math.abs(D) <= 1e-9) roots = N(xv); else roots = "yo'q";
      g.innerHTML = window.kaChizma.svg({ f: function (x) { return a * x * x + b * x + c; }, x: [-10, 10], y: [-10, 10], pts: pts, sym: xv, w: 440, h: 360 });
      el.querySelector(".mz-pl-eq").textContent = eq(a, b, c);
      Array.prototype.forEach.call(el.querySelectorAll("input"), function (i) { i.nextElementSibling.textContent = N(st[i.getAttribute("data-k")]); });
      el.querySelector('[data-o="v"]').textContent = "(" + N(xv) + "; " + N(yv) + ")";
      el.querySelector('[data-o="d"]').textContent = "D = " + N(D);
      el.querySelector('[data-o="r"]').textContent = roots;
      el.querySelector('[data-o="s"]').textContent = a > 0 ? "yuqoriga" : "pastga";
    }
    el.addEventListener("input", function (e) { var k = e.target.getAttribute("data-k"); if (!k) return; var v = +e.target.value; if (k === "a" && v === 0) v = e.target.value = 0.5; st[k] = v; draw(); });
    draw();
  }
  // root ichidagi hali chizilmagan grafik/laboratoriyalarni chizadi (mashqlar.html mavzu ochilganda chaqiradi)
  function scan(root) {
    if (!window.kaChizma) return;
    root = root || document;
    Array.prototype.forEach.call(root.querySelectorAll(".mz-plot:not([data-mz-ok])"), function (el) { el.setAttribute("data-mz-ok", ""); window.kaChizma.mount(el); });
    Array.prototype.forEach.call(root.querySelectorAll(".mz-parlab:not([data-mz-ok])"), function (el) { el.setAttribute("data-mz-ok", ""); lab(el); });
  }
  window.kaMavzuBoy = { scan: scan };
  ready(function () { scan(document); });
})();
