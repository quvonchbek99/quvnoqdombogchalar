/*! Kuvonch Academy — sinf sahifasi (matematika-sinf-N.html): bitta sinfning hamma matematikasi bir joyda.
 *  Ma'lumot: darslik mavzulari (matematika-N-1.js, algebra-N-1.js, geometriya-N-1.js) va elektron kitob (kitob-data/sinf-N.js). data-n="texnikum" — Texnikum sahifasi (102 mavzu, ka-mavzu-royxat.js).
 *  Har mavzu o'z sahifasida ochiladi (…-N.html?mavzu=ID), kitob mavzusi — kitob.html?sinf=N#ID. */
(function () {
  "use strict";
  var ILD = document.getElementById("sinf-app");
  if (!ILD) return;
  var TEX = ILD.getAttribute("data-n") === "texnikum";
  var N = TEX ? 0 : (+ILD.getAttribute("data-n") || 5);
  var FANLAR = {
    1: [["🧮", "Matematika", "matematika-1", "M1"]], 2: [["🧮", "Matematika", "matematika-2", "MT2"]], 3: [["🧮", "Matematika", "matematika-3", "MT3"]],
    4: [["🧮", "Matematika", "matematika-4", "MT4"]], 5: [["🧮", "Matematika", "matematika-5", "MT5"]], 6: [["🧮", "Matematika", "matematika-6", "MTF6"]],
    7: [["➗", "Algebra", "algebra-7", "ALG7"], ["📐", "Geometriya", "geometriya-7", "GMT7"]],
    8: [["➗", "Algebra", "algebra-8", "ALG8"], ["📐", "Geometriya", "geometriya-8", "GMT8"]],
    9: [["➗", "Algebra", "algebra-9", "ALG9"], ["📐", "Geometriya", "geometriya-9", "GM9"]],
    10: [["➗", "Algebra va analiz asoslari", "algebra-10", "MAT10"], ["📐", "Geometriya", "geometriya-10", "GM10"]],
    11: [["➗", "Algebra va analiz asoslari", "algebra-11", "ALG11"], ["📐", "Geometriya", "geometriya-11", "GMT11"]]
  };
  var BOSQICH = N <= 4 ? "Boshlang'ich ta'lim" : N <= 9 ? "Tayanch o'rta ta'lim" : "O'rta ta'lim";
  function e(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  var K = (window.KA_KITOB || {})[N] || null;
  var fanlar = FANLAR[N] || [];

  var css = "#sinf-app{padding-bottom:40px}" +
    ".sp-hero{padding:30px 0 10px;text-align:center}.sp-hero .kicker{display:inline-block}" +
    ".sp-hero h1{font:800 clamp(30px,5vw,52px)/1.08 var(--display,'Unbounded',sans-serif);letter-spacing:-.03em;margin:14px 0 10px}" +
    ".sp-hero h1 span{background:linear-gradient(90deg,#ffc24d,#ff9a3c);-webkit-background-clip:text;background-clip:text;color:transparent}" +
    ".sp-hero p{color:var(--text-dim);max-width:760px;margin:0 auto;font-size:16px;line-height:1.55}" +
    ".sp-sinflar{display:flex;flex-wrap:wrap;justify-content:center;gap:6px;margin:20px 0 6px}" +
    ".sp-sinflar a{min-width:42px;text-align:center;padding:8px 10px;border-radius:11px;border:1px solid var(--border,#2c3754);background:var(--card);color:var(--text);text-decoration:none;font-weight:700}" +
    ".sp-sinflar a:hover{border-color:var(--accent-2,#7c8cff)}.sp-sinflar a[aria-current]{background:linear-gradient(135deg,#7c8cff,#9a7bff);color:#fff;border-color:transparent}" +
    ".sp-sinflar a.tx{min-width:auto}" +
    ".sp-tez{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:10px;margin:22px 0 30px}" +
    ".sp-tez a{display:flex;align-items:center;gap:10px;padding:14px;border-radius:14px;background:var(--card);border:1px solid var(--border,#2c3754);color:var(--text);text-decoration:none;font-weight:700;font-size:14.5px}" +
    ".sp-tez a:hover{border-color:var(--accent-2,#7c8cff);transform:translateY(-2px)}.sp-tez a{transition:transform .15s,border-color .15s}.sp-tez i{font-style:normal;font-size:22px}" +
    ".sp-tez a.asosiy{background:linear-gradient(135deg,#ffc24d,#ff9a3c);color:#1f1404;border-color:transparent}" +
    ".sp-blok{margin:0 0 30px}.sp-blok>h2{font:700 clamp(20px,2.6vw,26px)/1.2 var(--display,'Unbounded',sans-serif);margin:0 0 6px}.sp-blok>p{color:var(--text-dim);margin:0 0 14px}" +
    ".sp-fan{background:var(--card);border:1px solid var(--border,#2c3754);border-radius:18px;padding:16px;margin-bottom:14px}" +
    ".sp-fan-h{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:10px}.sp-fan-h h3{margin:0;font-size:18px}" +
    ".sp-fan-h a{font-size:13.5px;font-weight:700;color:#1f1404;background:linear-gradient(135deg,#ffc24d,#ff9a3c);padding:8px 12px;border-radius:10px;text-decoration:none}" +
    ".sp-ml{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(270px,1fr));gap:6px}" +
    ".sp-ml a{display:flex;gap:10px;align-items:baseline;padding:9px 11px;border-radius:11px;text-decoration:none;color:var(--text);border:1px solid transparent}" +
    ".sp-ml a:hover{background:rgba(124,140,255,.10);border-color:rgba(124,140,255,.28)}" +
    ".sp-ml b{flex:0 0 auto;min-width:26px;height:26px;border-radius:8px;display:inline-grid;place-items:center;font-size:12.5px;background:rgba(124,140,255,.16);color:var(--accent-2,#aab6ff)}" +
    ".sp-ml span{line-height:1.35}.sp-ml small{display:block;color:var(--text-dim);font-size:12px;margin-top:2px}" +
    ".sp-bob{margin:0 0 10px}.sp-bob summary{cursor:pointer;font-weight:700;padding:10px 12px;border-radius:12px;background:var(--card);border:1px solid var(--border,#2c3754);list-style:none}" +
    ".sp-bob summary::-webkit-details-marker{display:none}.sp-bob summary::before{content:'▸ ';color:var(--accent-2,#7c8cff)}.sp-bob[open] summary::before{content:'▾ '}" +
    ".sp-bob .sp-ml{margin:8px 0 4px}" +
    ".sp-pdf{display:flex;flex-wrap:wrap;gap:8px}.sp-pdf a{padding:9px 13px;border-radius:11px;border:1px solid var(--border,#2c3754);background:var(--card);color:var(--text);text-decoration:none;font-weight:600;font-size:14px}.sp-pdf a:hover{border-color:#ffc24d}" +
    ".sp-yoy{display:flex;gap:8px;margin:0 0 12px}.sp-yoy button{padding:9px 13px;border-radius:11px;border:1px solid var(--border,#2c3754);background:var(--card);color:var(--text);font:600 14px/1.2 inherit;font-family:inherit;cursor:pointer}.sp-yoy button:hover{border-color:#ffc24d}" +
    ".sp-mz{border-top:1px solid var(--border,#2c3754)}.sp-mz summary{cursor:pointer;list-style:none;display:flex;gap:10px;align-items:center;padding:12px 4px;font-weight:600}.sp-mz summary::-webkit-details-marker{display:none}.sp-mz summary:after{content:'+';margin-left:auto;font-size:20px;color:#ffc24d}.sp-mz[open] summary:after{content:'−'}" +
    ".sp-mz summary b{flex:0 0 auto;min-width:26px;height:26px;border-radius:8px;display:inline-grid;place-items:center;font-size:12.5px;background:rgba(124,140,255,.16);color:var(--accent-2,#aab6ff)}" +
    ".sp-ich{padding:0 4px 16px;overflow-wrap:anywhere}.sp-ich h4{margin:12px 0 6px;font-size:15px;color:#ffc24d}.sp-q{margin:0 0 8px;padding:10px 14px;border-radius:12px;background:rgba(124,140,255,.09)}.sp-ms{padding:10px 14px;border:1px solid var(--border,#2c3754);border-radius:12px;margin:0 0 8px}.sp-ms strong{display:block;font-weight:600}.sp-ms span{color:var(--text-dim)}.sp-ich ol{margin:0;padding-left:22px}.sp-ich li{margin:4px 0}" +
    ".sp-am{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}.sp-am a{padding:9px 13px;border-radius:11px;border:1px solid var(--border,#2c3754);color:var(--text);text-decoration:none;font-weight:700;font-size:14px}.sp-am .g{background:linear-gradient(135deg,#ffc24d,#ff9a3c);color:#1f1404;border-color:transparent}" +
    ".sp-tx li{display:flex;align-items:center;gap:4px}.sp-tx li a:first-child{flex:1;min-width:0}.sp-ml a.sp-v{flex:none;padding:9px 12px;border-color:var(--border,#2c3754)}#tarix{scroll-margin-top:16px}" +
    ".sp-yoq{color:var(--text-dim);font-size:14px}" +
    "@media(max-width:560px){.sp-tez{grid-template-columns:1fr 1fr}.sp-tez a{padding:12px;font-size:13px}.sp-ml{grid-template-columns:1fr}.sp-fan{padding:12px}}";
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  var h = [];
  function qator(joriy) {
    var q = '<nav class="sp-sinflar" aria-label="Sinflar">';
    for (var i = 1; i <= 11; i++) q += '<a href="matematika-sinf-' + i + '.html"' + (i === joriy ? ' aria-current="page"' : "") + '>' + i + '</a>';
    return q + '<a class="tx" href="matematika-texnikum.html"' + (joriy === "tex" ? ' aria-current="page"' : "") + '>🛠 Texnikum</a></nav>';
  }
  function tarix(k) { return '<section class="sp-blok" id="tarix"><div data-fan-tarixi="matematika" data-sinf="' + k + '"></div></section>'; }
  if (TEX) { texnikum(); return; }
  // --- sarlavha va sinf tanlash ---
  h.push('<div class="sp-hero"><span class="kicker">🏫 ' + e(BOSQICH) + '</span><h1>' + N + '-sinf <span>matematika</span></h1>');
  h.push('<p>' + e(K && K.kirish ? K.kirish : (N + "-sinf darsligi mavzulari, elektron kitob, testlar va o'yinlar — hammasi bir sahifada.")) + '</p>');
  h.push(qator(N) + '</div>');

  // --- tezkor tugmalar ---
  h.push('<div class="sp-tez">');
  fanlar.forEach(function (f, j) { h.push('<a class="' + (j === 0 ? "asosiy" : "") + '" href="' + f[2] + '.html"><i>' + f[0] + '</i>' + e(f[1]) + ': mavzular</a>'); });
  h.push('<a href="kitob.html?sinf=' + N + '"><i>📖</i>Elektron kitob</a>');
  h.push('<a href="darsliklar.html#sinf-' + N + '"><i>📚</i>Darslik PDF</a>');
  h.push('<a href="daraja-test.html"><i>🎯</i>Darajani aniqlash testi</a>');
  h.push('<a href="viktorina.html?fan=mat"><i>⚡</i>Sinf viktorinasi</a>');
  h.push('<a href="sinf-oyinlari.html?fan=mat"><i>🎮</i>Sinf o\'yinlari</a>');
  h.push('<a href="#tarix"><i>🏛</i>Tarixi va olimlari</a>');
  h.push('<a href="matematika.html#sinflar"><i>↩</i>Barcha sinflar</a>');
  h.push('</div>');

  // --- darslik mavzulari ---
  h.push('<section class="sp-blok" id="mavzular"><h2>📘 Darslik mavzulari</h2><p>Har bir mavzu: aqliy xarita, kalit so\'zlar, savollar va jamoaviy o\'yin. Mavzu nomini bosing.</p>');
  fanlar.forEach(function (f) {
    var D = window[f[3]] || [];
    h.push('<div class="sp-fan"><div class="sp-fan-h"><h3>' + f[0] + ' ' + e(f[1]) + ' · ' + D.length + ' mavzu</h3><a href="' + f[2] + '.html">Hammasini ochish →</a></div>');
    if (!D.length) { h.push('<p class="sp-yoq">Mavzular yuklanmadi — <a href="' + f[2] + '.html">sahifaning o\'zini oching</a>.</p></div>'); return; }
    h.push('<ul class="sp-ml">');
    D.forEach(function (m, k) {
      if (!m || !m.id) return;
      h.push('<li><a href="' + f[2] + '.html?mavzu=' + encodeURIComponent(m.id) + '"><b>' + (k + 1) + '</b><span>' + e(m.t) + (m.n ? '<small>' + e(m.n) + '</small>' : "") + '</span></a></li>');
    });
    h.push('</ul></div>');
  });
  h.push('</section>');

  // --- elektron kitob ---
  h.push('<section class="sp-blok" id="kitob"><h2>📖 To\'liq mavzular: qoida, misol, mashq</h2><p>Mavzu nomini bosing — qoida, yechilgan misollar va mashqlar shu yerning o\'zida ochiladi.</p>');
  if (K && K.boblar && K.boblar.length) {
    h.push('<div class="sp-yoy"><button type="button" data-yoy="1">Hammasini yoyish</button><button type="button" data-yoy="0">Hammasini yig\'ish</button></div>');
    K.boblar.forEach(function (b) {
      var mv = b.mavzular || [];
      h.push('<div class="sp-fan"><div class="sp-fan-h"><h3>' + e(b.nom) + ' · ' + mv.length + ' mavzu</h3></div>');
      mv.forEach(function (t, ti) {
        h.push('<details class="sp-mz"><summary><b>' + (ti + 1) + '</b>' + e(t.nom) + '</summary><div class="sp-ich">');
        if (t.qoida && t.qoida.length) h.push('<h4>Qoida</h4>' + t.qoida.map(function (q) { return '<p class="sp-q">' + q + '</p>'; }).join(""));
        if (t.misol && t.misol.length) h.push('<h4>Yechilgan misollar</h4>' + t.misol.map(function (x, i) { return '<div class="sp-ms"><strong>' + (i + 1) + ') ' + e(x[0]) + '</strong><span>' + e(x[1]) + '</span></div>'; }).join(""));
        if (t.mashq && t.mashq.length) h.push('<h4>Mashqlar</h4><ol>' + t.mashq.map(function (x) { return '<li>' + e(x) + '</li>'; }).join("") + '</ol>');
        h.push('<div class="sp-am"><a class="g" href="kitob.html?sinf=' + N + '#' + encodeURIComponent(t.id) + '">🧪 Kitobda ochish va test ishlash</a>' + (t.mavzu ? '<a href="mashqlar.html?mavzu=' + encodeURIComponent(t.mavzu) + '">📘 Chuqurroq mavzu</a>' : '') + '</div></div></details>');
      });
      h.push('</div>');
    });
  } else h.push('<p class="sp-yoq"><a href="kitob.html?sinf=' + N + '">Elektron kitobni ochish →</a></p>');
  h.push('</section>');

  // --- PDF ---
  if (K && K.pdf && K.pdf.length) {
    h.push('<section class="sp-blok" id="pdf"><h2>📚 Rasmiy darslik (PDF)</h2><div class="sp-pdf">');
    K.pdf.forEach(function (p) { h.push('<a href="' + e(p.url) + '" target="_blank" rel="noopener">📄 ' + e(p.nom) + '</a>'); });
    h.push('<a href="darsliklar.html#sinf-' + N + '">📚 ' + N + '-sinf barcha darsliklari</a></div></section>');
  }
  h.push(tarix(N));
  chiqar();

  function chiqar() {
    ILD.innerHTML = h.join("");
    ILD.addEventListener("click", function (ev) {
      var b = ev.target.closest && ev.target.closest("[data-yoy]"); if (!b) return;
      Array.prototype.forEach.call(ILD.querySelectorAll("details.sp-mz"), function (d) { d.open = b.getAttribute("data-yoy") === "1"; });
    });
    if (window.kaFanTarixi) window.kaFanTarixi.boshla();
  }

  // --- Texnikum: 102 mavzu to'liq ro'yxatda ---
  function texnikum() {
    var M = window.kaMavzu102, G = [
      ["ƒ", "Funksiyalar va grafiklar", 1, 9], ["🟰", "Ratsional va irratsional tenglama, tengsizliklar", 10, 18], ["📈", "Ko'rsatkichli va logarifmik funksiyalar", 19, 28],
      ["🌊", "Trigonometriya", 29, 36], ["🎲", "Ehtimollik", 37, 39], ["📐", "Planimetriya va stereometriya asoslari", 40, 50]], Q = [
      ["➗", "Algebra · Milliy sertifikat", 51, 70], ["🧊", "Geometriya", 71, 88], ["🔢", "Kombinatorika, ehtimollik va to'plamlar", 89, 96], ["⚛️", "Fizika uchun matematika", 97, 98], ["📊", "Statistika va kompleks sonlar", 99, 102]];
    h.push('<div class="sp-hero"><span class="kicker">🛠 Texnikum dasturi</span><h1>Texnikum <span>matematikasi</span></h1><p>Texnikum dasturidagi 50 mavzu va 52 ta qo\'shimcha mavzu bitta sahifada. Har birida ta\'rif, formula, yechilgan misol, mashq va har safar yangilanadigan test bor.</p>' + qator("tex") + '</div>');
    h.push('<div class="sp-tez"><a class="asosiy" href="#dastur"><i>📘</i>Dastur: 1–50-mavzu</a><a href="#qoshimcha"><i>➕</i>Qo\'shimcha: 51–102</a><a href="baza.html"><i>📚</i>Tayyor test bazasi</a><a href="sertifikat.html"><i>🎓</i>Milliy sertifikat</a><a href="kalkulyator.html"><i>🧮</i>Kalkulyator</a><a href="viktorina.html?fan=mat"><i>⚡</i>Sinf viktorinasi</a><a href="sinf-oyinlari.html?fan=mat"><i>🎮</i>Sinf o\'yinlari</a><a href="#tarix"><i>🏛</i>Tarixi va olimlari</a></div>');
    function bolim(id, nom, izoh, L) {
      h.push('<section class="sp-blok" id="' + id + '"><h2>' + nom + '</h2><p>' + izoh + '</p>');
      L.forEach(function (g) {
        h.push('<div class="sp-fan"><div class="sp-fan-h"><h3>' + g[0] + ' ' + e(g[1]) + ' · ' + (g[3] - g[2] + 1) + ' mavzu</h3></div><ul class="sp-ml sp-tx">');
        for (var n = g[2]; n <= g[3]; n++) {
          var id2 = "t" + n, r = M && M.natija(id2);
          h.push('<li><a href="mashqlar.html?mavzu=' + id2 + '"><b>' + n + '</b><span>' + e(M ? M.nom(id2) : n + "-mavzu") + (r ? '<small>Oxirgi natija: ' + r.pc + '%</small>' : '') + '</span></a><a class="sp-v" href="viktorina.html?mavzu=' + id2 + '" title="Shu mavzudan sinf viktorinasi" aria-label="' + n + '-mavzudan sinf viktorinasi">⚡</a></li>');
        }
        h.push('</ul></div>');
      });
      h.push('</section>');
    }
    bolim("dastur", "📘 Texnikum dasturi: 1–50-mavzu", "Mavzu nomini bosing — dars ochiladi. ⚡ tugmasi shu mavzudan sinf viktorinasini boshlaydi.", G);
    bolim("qoshimcha", "➕ Qo'shimcha mavzular: 51–102", "Milliy sertifikat, SAT va kasbiy fanlar uchun kerak bo'ladigan mavzular.", Q);
    h.push(tarix("texnikum"));
    chiqar();
  }
})();
