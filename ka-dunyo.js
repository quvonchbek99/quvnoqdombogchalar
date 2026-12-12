/*! Kuvonch Academy — «Dunyo hozir»: jonli hisoblagichlar (Worldometer uslubida, taxminiy)
 *  Joy: <div id="ka-dunyo"></div>. Internet so'rovi yo'q — hammasi rasmiy baholardan soniyama-soniya hisoblanadi.
 *  Manbalar (yangilash uchun shu raqamlarni o'zgartiring):
 *   - Dunyo aholisi: BMT, World Population Prospects 2024 — 2024-yil o'rtasida ~8,2 mlrd.
 *   - Tug'ilish va o'lim: Our World in Data (BMT WPP) — yiliga ~132 mln tug'ilish, ~63 mln o'lim.
 *   - O'zbekiston: Statistika agentligi — 2026-yil 1-yanvar holatiga 38 236 704 kishi, yillik o'sish 1,8%. */
(function () {
  "use strict";
  var el = document.getElementById("ka-dunyo");
  if (!el || window.kaDunyo) return;
  window.kaDunyo = 1;

  var YIL = 365.2425 * 86400000;
  var W0 = 8.2e9, W0T = Date.UTC(2024, 6, 1);          // dunyo aholisi, 2024-07-01
  var TUG = 132e6 / YIL, OLIM = 63e6 / YIL;             // har millisekundda
  var UZ0 = 38236704, UZ0T = Date.UTC(2026, 0, 1), UZK = 0.018 / YIL;

  function fmt(n) { return Math.floor(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, " "); }
  function card(ic, title, id, note) {
    return '<div class="kd-k"><div class="kd-t">' + ic + " " + title + '</div><div class="kd-n" id="' + id + '">…</div>' +
      (note ? '<div class="kd-s">' + note + "</div>" : "") + "</div>";
  }
  var css = "#ka-dunyo .kd{max-width:1100px;margin:18px auto;padding:0 16px}" +
    "#ka-dunyo h2{font:700 clamp(20px,2.4vw,26px)/1.2 var(--display,inherit);margin:0 0 10px}" +
    "#ka-dunyo .kd-g{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px}" +
    "#ka-dunyo .kd-k{background:#0e1628;border:1px solid #243252;border-radius:14px;padding:14px 16px}" +
    "#ka-dunyo .kd-t{font:700 12px/1.2 inherit;color:#9fb0d0;text-transform:uppercase;letter-spacing:.05em;margin-bottom:8px}" +
    "#ka-dunyo .kd-n{font-size:24px;font-weight:800;color:#eef2ff;font-variant-numeric:tabular-nums}" +
    "#ka-dunyo .kd-s{color:#9fb0d0;font-size:13px;margin-top:4px}" +
    "#ka-dunyo .kd-m{color:#9fb0d0;font-size:12.5px;margin:10px 0 0}";
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  el.innerHTML = '<div class="kd"><h2>🌍 Dunyo hozir</h2><div class="kd-g">' +
    card("🌍", "Dunyo aholisi", "kdW") +
    card("👶", "Bugun tug'ildi", "kdB", "dunyo bo'yicha, yarim tundan beri") +
    card("🕯️", "Bugun vafot etdi", "kdD", "dunyo bo'yicha, yarim tundan beri") +
    card("📈", "Yil boshidan o'sish", "kdY", "dunyo aholisi") +
    card("🇺🇿", "O'zbekiston aholisi", "kdU") +
    '</div><p class="kd-m">Taxminiy, soniyama-soniya hisoblanadi. Manbalar: BMT (World Population Prospects 2024), Our World in Data, O\'zbekiston Statistika agentligi.</p></div>';

  var eW = document.getElementById("kdW"), eB = document.getElementById("kdB"), eD = document.getElementById("kdD"),
      eY = document.getElementById("kdY"), eU = document.getElementById("kdU");
  function tick() {
    var now = Date.now(), d = new Date(), tun = new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime(),
        yb = new Date(d.getFullYear(), 0, 1).getTime();
    eW.textContent = fmt(W0 + (now - W0T) * (TUG - OLIM));
    eB.textContent = fmt((now - tun) * TUG);
    eD.textContent = fmt((now - tun) * OLIM);
    eY.textContent = "+" + fmt((now - yb) * (TUG - OLIM));
    eU.textContent = fmt(UZ0 * (1 + (now - UZ0T) * UZK));
  }
  tick();
  var tm = setInterval(tick, 1000);
  document.addEventListener("visibilitychange", function () {
    clearInterval(tm); if (!document.hidden) { tick(); tm = setInterval(tick, 1000); }
  });
})();
