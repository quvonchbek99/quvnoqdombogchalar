/*! Kuvonch Academy — bosh sahifadagi 4 qadam sahnasi: sahifa aylantirilganda bitta misol
 *  (y = x² − 4x + 3) o'qiladi, tushuntiriladi, tekshiriladi va eslab qolinadi.
 *  Kutubxonasiz; bo'lim ekranda bo'lmasa hech narsa chizilmaydi. */
(function () {
  "use strict";
  var sec = document.getElementById("sahna4");
  if (!sec || matchMedia("(prefers-reduced-motion: reduce)").matches || !(window.CSS && CSS.supports && CSS.supports("overflow-x", "clip"))) return;
  var svg = sec.querySelector(".s4-rasm"), li = sec.querySelectorAll(".qadam li");
  function q(s) { return svg.querySelector(s); }
  var X = function (x) { return 150 + x * 75; }, Y = function (y) { return 330 - y * 62; };
  var d = "", i, tor = "";
  for (i = 0; i <= 60; i++) { var x = -0.3 + i * 4.6 / 60; d += (i ? "L" : "M") + X(x).toFixed(1) + " " + Y(x * x - 4 * x + 3).toFixed(1); }
  for (i = -1; i <= 5; i++) tor += "M" + X(i) + " 60V420";
  for (i = -1; i <= 4; i++) tor += "M60 " + Y(i) + "H540";
  q(".tor").setAttribute("d", tor); q(".egri").setAttribute("d", d);
  var egri = q(".egri"), qalam = q(".qalam"), L = egri.getTotalLength();
  egri.style.strokeDasharray = L;
  var A = {}; ["formula", "tahlil", "ild1", "ild2", "savol", "xotira"].forEach(function (k) { A[k] = q(".s-" + k); });
  var halqa = q(".halqa"), HL = halqa.getTotalLength(), togri = q(".var.togri-j");
  halqa.style.strokeDasharray = HL;
  function c(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
  function e(v) { v = c(v); return 1 - Math.pow(1 - v, 3); }
  function qoy(el, k, dy) { el.style.opacity = k; el.style.transform = "translateY(" + ((1 - k) * (dy == null ? 18 : dy)).toFixed(1) + "px)"; }
  function pop(el, k) { el.style.opacity = c(k * 2); el.style.transform = "scale(" + (0.3 + 0.7 * k).toFixed(3) + ")"; }
  var oldin = -1;
  function chiz() {
    var r = sec.getBoundingClientRect(), yol = r.height - innerHeight, p = c(-r.top / (yol || 1)) * 4;
    var n = Math.min(3, Math.floor(p));
    if (n !== oldin) { oldin = n; for (var j = 0; j < li.length; j++) li[j].classList.toggle("on", j === n); }
    // 1-qadam: formula va grafik chiziladi (bo'lim ekranga kirayotganda boshlanadi)
    var kir = c((innerHeight - r.top) / innerHeight), g = c(kir * 0.35 + p * 0.75);
    egri.style.strokeDashoffset = L * (1 - g);
    var pt = egri.getPointAtLength(L * g); qalam.setAttribute("cx", pt.x); qalam.setAttribute("cy", pt.y);
    qalam.style.opacity = g > 0.01 && g < 0.995 ? 1 : 0;
    // 2-qadam: ko'paytuvchilar va ildizlar
    qoy(A.tahlil, e((p - 1) * 2.4) * (1 - e((p - 1.95) * 5)));
    pop(A.ild1, e((p - 1.3) * 4)); pop(A.ild2, e((p - 1.5) * 4));
    // 3-qadam: savol, keyin to'g'ri javob yonadi
    qoy(A.savol, e((p - 2.1) * 3.5) * (1 - e((p - 2.95) * 5)));
    togri.classList.toggle("togri", p > 2.55);
    // 4-qadam: takrorlash halqasi
    var x4 = e((p - 3.1) * 3); qoy(A.xotira, x4);
    halqa.style.strokeDashoffset = HL * (1 - e((p - 3.2) * 1.7));
  }
  var raf = 0, bor = false;
  function sora() { if (!raf && bor) raf = requestAnimationFrame(function () { raf = 0; chiz(); }); }
  sec.classList.add("jonli");
  new IntersectionObserver(function (es) { bor = es[es.length - 1].isIntersecting; sora(); }).observe(sec);
  addEventListener("scroll", sora, { passive: true }); addEventListener("resize", sora);
  chiz();
})();
