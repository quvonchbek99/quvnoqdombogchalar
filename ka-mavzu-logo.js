/*! Kuvonch Academy — har bir mavzuga alohida logotip va raqam nishoni (mashqlar.html). ES5. 2026-12-17 */
(function () {
  "use strict";
  // Yo'nalishlar: rang (2 ta gradient) + nom
  var K = {
    alg: ["#7c3aed", "#a855f7", "Algebra"],
    fun: ["#2563eb", "#38bdf8", "Funksiya"],
    tng: ["#db2777", "#f472b6", "Tenglama"],
    eks: ["#ea580c", "#fbbf24", "Daraja va log"],
    trg: ["#0891b2", "#22d3ee", "Trigonometriya"],
    eht: ["#16a34a", "#4ade80", "Ehtimollik"],
    geo: ["#dc2626", "#fb7185", "Planimetriya"],
    ste: ["#4f46e5", "#818cf8", "Stereometriya"],
    son: ["#ca8a04", "#facc15", "Sonlar"],
    anl: ["#0f766e", "#2dd4bf", "Analiz"],
    stm: ["#475569", "#94a3b8", "Amaliy"]
  };
  // [yo'nalish, belgi] — 1..102 mavzu
  var M = [null,
    ["fun", "y=x²"], ["tng", "x²>0"], ["trg", "sin²+cos²"], ["alg", "aₙ"], ["fun", "f(x)"], ["fun", "↗↘"], ["fun", "f(x+a)"], ["stm", "y=kx"], ["stm", "★"], ["tng", "P/Q"],
    ["tng", "{P/Q"], ["tng", "P/Q>0"], ["tng", "{>0"], ["tng", "x=?"], ["tng", "√x=a"], ["tng", "√…"], ["tng", "{√"], ["tng", "√ P/Q"], ["eks", "aˣ"], ["eks", "logₐx"],
    ["eks", "log·aˣ"], ["eks", "2ˣ=8"], ["eks", "log x=2"], ["eks", "{aˣ"], ["eks", "aˣ>b"], ["eks", "log>b"], ["eks", "eᵏᵗ"], ["eks", "aˣ·log"], ["trg", "sin x"], ["trg", "arcsin"],
    ["trg", "tg x"], ["stm", "STEM"], ["trg", "sin x=a"], ["trg", "tg x=a"], ["trg", "2πk"], ["trg", "sin>a"], ["eht", "⚄"], ["eht", "C(n,k)"], ["eht", "P=m/n"], ["geo", "△"],
    ["geo", "△?"], ["ste", "▱"], ["ste", "a∥α"], ["ste", "⬡"], ["ste", "⬢"], ["ste", "a∥b"], ["ste", "a×b"], ["ste", "a⊥α"], ["ste", "α∥β"], ["ste", "⇉"],
    ["alg", "(a+b)²"], ["alg", "a²−b²"], ["tng", "|x|"], ["alg", "a+d"], ["alg", "b·q"], ["son", "%"], ["son", "x̄"], ["alg", "|A|"], ["anl", "lim"], ["anl", "f′(x)"],
    ["son", "EKUK"], ["son", "√a"], ["tng", "x₁+x₂"], ["tng", "√x=x"], ["fun", "D(f)"], ["alg", "P(a)"], ["eks", "log"], ["trg", "π±α"], ["trg", "cos x=a"], ["anl", "∫"],
    ["geo", "△ABC"], ["geo", "▭"], ["geo", "◯"], ["geo", "⬠"], ["ste", "▯"], ["ste", "△▲"], ["ste", "⌭"], ["ste", "▲◯"], ["ste", "●"], ["ste", "◎"],
    ["ste", "●▲"], ["geo", "(x;y)"], ["geo", "a⃗"], ["ste", "(x;y;z)"], ["geo", "a/sinA"], ["geo", "∼"], ["ste", "∠ d"], ["ste", "✂"], ["eht", "n!"], ["eht", "m·n"],
    ["eht", "Aₙᵏ"], ["eht", "P(A)"], ["eht", "P(A+B)"], ["alg", "A∪B"], ["alg", "◯◯"], ["alg", "(a+b)ⁿ"], ["eht", "σ"], ["eht", "▮▮▯"], ["eht", "⋰"], ["alg", "i²=−1"]
  ];
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;"); }
  function logo(n, big) {
    var d = M[n]; if (!d) return null;
    var k = K[d[0]], id = "kl" + n + (big ? "b" : "");
    var txt = d[1], fs = txt.length <= 2 ? 26 : txt.length <= 4 ? 20 : txt.length <= 6 ? 15 : 12;
    var svg = '<svg viewBox="0 0 64 64" width="' + (big ? 60 : 52) + '" height="' + (big ? 60 : 52) + '" aria-hidden="true">' +
      '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + k[0] + '"/><stop offset="1" stop-color="' + k[1] + '"/></linearGradient></defs>' +
      '<rect x="2" y="2" width="60" height="60" rx="18" fill="url(#' + id + ')"/>' +
      '<rect x="2" y="2" width="60" height="30" rx="18" fill="#fff" opacity=".13"/>' +
      '<circle cx="52" cy="12" r="10" fill="#fff" opacity=".12"/>' +
      '<text x="32" y="' + (36 + fs * 0.12) + '" text-anchor="middle" font-family="Cambria Math,STIX Two Math,Times New Roman,serif" font-style="italic" font-weight="700" font-size="' + fs + '" fill="#fff">' + esc(txt) + '</text></svg>';
    var w = document.createElement("span");
    w.className = "kml" + (big ? " kml-big" : "");
    w.innerHTML = svg + '<b class="kml-n" style="background:' + k[0] + '">' + n + "</b>";
    w.title = k[2];
    return w;
  }
  function num(a) { var m = (a.getAttribute("href") || "").match(/t(\d+)\b/); return m ? +m[1] : 0; }
  function chips() {
    Array.prototype.forEach.call(document.querySelectorAll("a.topic-chip:not([data-kml])"), function (a) {
      var n = num(a), L = n && logo(n); if (!L) return;
      a.setAttribute("data-kml", "");
      a.classList.add("kml-chip");
      a.style.setProperty("--kml1", K[M[n][0]][0]); a.style.setProperty("--kml2", K[M[n][0]][1]);
      var ico = a.querySelector(".ico"); if (ico) a.replaceChild(L, ico); else a.insertBefore(L, a.firstChild);
      var nm = a.querySelector(".tc-name");
      if (nm) {
        nm.textContent = nm.textContent.replace(/^\s*\d+\.\s*/, "");
        var cat = document.createElement("small"); cat.className = "kml-cat"; cat.textContent = K[M[n][0]][2];
        nm.parentNode.insertBefore(cat, nm.nextSibling);
      }
    });
  }
  function heads() {
    Array.prototype.forEach.call(document.querySelectorAll("section.topic[id]"), function (sec) {
      var n = +(sec.id.match(/^t(\d+)$/) || [])[1]; if (!n) return;
      var h = sec.querySelector(":scope > h2"); if (!h || h.classList.contains("kml-h")) return;
      var L = logo(n, true); if (!L) return;
      // sarlavha matniga tegmaymiz (sahifa nomi va qidiruv h2 matnidan olinadi) — logotip CSS rasm sifatida
      var svg = L.querySelector("svg").outerHTML.replace("<svg ", '<svg xmlns="http://www.w3.org/2000/svg" ');
      h.style.setProperty("--kml-img", 'url("data:image/svg+xml,' + encodeURIComponent(svg) + '")');
      h.style.setProperty("--kml1", K[M[n][0]][0]);
      h.classList.add("kml-h");
    });
  }
  function run() { chips(); heads(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run); else run();
  window.addEventListener("load", run);
  setTimeout(run, 1500);
})();
