/*! Kuvonch Academy — Yangi yil bezagi (ka-yangi-yil.js). 2026-12-17
 *  ka-qish.js dekabr va yanvarda yuklaydi. Qishki bezak yoniq bo'lsa:
 *   • tepada miltillovchi rangli gulchambar (matn va tugmalarga xalaqit bermaydi — bosib bo'lmaydi);
 *   • sahifa orqasida oltin/qizil/yashil nurlar va yengil donador tekstura;
 *   • 🎵 pleyer: xalq kuylari (Jingle Bells, Deck the Halls, We Wish You a Merry Christmas — public domain),
 *     haqiqiy cholg'ular bilan yozilgan (audio/yangi-yil/*.mp3, tools/yangi-yil-musiqa.py). O'zi chalmaydi —
 *     faqat bosilganda; fayl ham shundagina yuklanadi. ⏭ keyingi kuy, 🔊/🔇 ovoz, ✕ yopish; telefon qulf ekranidan ham boshqariladi;
 *   • tugmada Yangi yilgacha qolgan to'liq kunlar.
 *  Qishki bezak (❄) o'chirilsa — bu ham yo'qoladi. Sinash: ?oy=12
 */
(function () {
  "use strict";
  if (window.kaYangiYil || window.top !== window.self) return;
  var D = document, H = D.documentElement, KEY = "ka.yy.musiqa";
  window.kaYangiYil = { yoniq: false };

  var GRAIN = "url(\"data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="3" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .55 0"/></filter><rect width="100%" height="100%" filter="url(#n)"/></svg>') + "\")";
  var CSS = [
    ".kyy-fon{position:fixed;inset:0;z-index:-1;pointer-events:none;background:radial-gradient(42vmax 32vmax at 6% 8%,rgba(255,196,64,.26),transparent 70%),radial-gradient(38vmax 30vmax at 96% 14%,rgba(232,48,82,.24),transparent 70%),radial-gradient(46vmax 34vmax at 85% 96%,rgba(36,190,120,.22),transparent 70%),radial-gradient(36vmax 28vmax at 10% 92%,rgba(90,120,255,.2),transparent 70%)}",
    ".kyy-don{position:fixed;inset:0;z-index:2147483000;pointer-events:none;background-image:" + GRAIN + ";opacity:.05;mix-blend-mode:overlay}",
    ".kyy-gul{position:fixed;left:0;right:0;top:0;height:28px;z-index:950;pointer-events:none;overflow:hidden}",
    ".kyy-gul svg{position:absolute;left:0;top:0;width:100%;height:12px}",
    ".kyy-gul i{position:absolute;top:7px;width:10px;height:15px;margin-left:-5px;border-radius:50% 50% 45% 45%;background:var(--c);box-shadow:0 0 6px 2px var(--c),0 0 14px 3px var(--c);opacity:.95}",
    ".kyy-gul i::before{content:'';position:absolute;left:3px;top:-3px;width:4px;height:4px;border-radius:1px;background:#c9c2a8}",
    "@keyframes kyyMil{0%,100%{opacity:.95;filter:brightness(1.15)}50%{opacity:.35;filter:brightness(.7)}}",
    ".kyy-gul i{animation:kyyMil 1.6s ease-in-out infinite}",
    ".kyy-gul i:nth-child(3n){animation-delay:.55s}.kyy-gul i:nth-child(3n+1){animation-delay:1.1s}",
    ".kyy-pl{position:fixed;z-index:941;display:flex;align-items:center;gap:8px;font:700 13px/1.15 'Golos Text',system-ui,-apple-system,'Segoe UI',Roboto,sans-serif}",
    ".kyy-pl.kyy-ong{flex-direction:row-reverse}",
    "html.ka-yorug .kyy-pl{filter:invert(1) hue-rotate(180deg)}",
    ".kyy-tug{flex:0 0 auto;height:40px;padding:0 13px 0 11px;display:flex;align-items:center;gap:7px;border-radius:20px;border:1px solid rgba(255,214,120,.55);background:linear-gradient(135deg,rgba(150,20,48,.94),rgba(16,96,64,.94));color:#fff;font:inherit;cursor:pointer;box-shadow:0 6px 18px rgba(0,0,0,.35),0 0 0 3px rgba(255,214,120,.12);-webkit-tap-highlight-color:transparent;transition:transform .15s,box-shadow .3s}",
    ".kyy-tug:hover{box-shadow:0 6px 18px rgba(0,0,0,.35),0 0 0 3px rgba(255,214,120,.3),0 0 18px rgba(255,200,80,.35)}",
    ".kyy-tug:active{transform:scale(.95)}.kyy-pl button:focus-visible{outline:3px solid #ffd479;outline-offset:2px}",
    ".kyy-tug b{font-size:16px;line-height:1;display:grid;place-items:center}.kyy-tug small{font:700 11.5px/1 inherit;color:#ffe7a8;white-space:nowrap}",
    ".kyy-tug[aria-pressed=true]{background:linear-gradient(135deg,#d4243f,#139a5d);box-shadow:0 0 0 3px rgba(255,214,120,.45),0 0 22px rgba(255,200,80,.55)}",
    ".kyy-pan{display:flex;align-items:center;gap:4px;height:44px;padding:0 6px 0 10px;border-radius:22px;color:#fff;background:linear-gradient(135deg,rgba(20,14,40,.9),rgba(40,10,30,.88));border:1px solid rgba(255,214,120,.38);-webkit-backdrop-filter:blur(14px) saturate(150%);backdrop-filter:blur(14px) saturate(150%);box-shadow:0 10px 28px rgba(0,0,0,.42);max-width:min(330px,calc(100vw - 70px));animation:kyyOch .28s cubic-bezier(.2,.8,.2,1.2)}",
    ".kyy-pan[hidden]{display:none}",
    "@keyframes kyyOch{from{opacity:0;transform:translateX(-10px) scale(.92)}to{opacity:1;transform:none}}",
    ".kyy-ong .kyy-pan{animation-name:kyyOchO}@keyframes kyyOchO{from{opacity:0;transform:translateX(10px) scale(.92)}to{opacity:1;transform:none}}",
    ".kyy-nom{display:flex;flex-direction:column;gap:2px;min-width:0;flex:1 1 auto;margin-right:2px}",
    ".kyy-nom b{font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;background:linear-gradient(90deg,#fff,#ffe7a8);-webkit-background-clip:text;background-clip:text;color:transparent}",
    ".kyy-nom small{font-size:10.5px;font-weight:600;color:rgba(255,231,168,.75);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
    ".kyy-jr{display:block;height:3px;border-radius:2px;background:rgba(255,255,255,.14);overflow:hidden;margin-top:2px}",
    ".kyy-jr i{display:block;height:100%;background:linear-gradient(90deg,#ff4d6d,#ffd23f,#3ddc97);transform-origin:0 50%;transform:scaleX(0);transition:transform .25s linear}",
    ".kyy-pan button{flex:0 0 auto;width:32px;height:32px;border-radius:50%;border:0;background:rgba(255,255,255,.08);color:#fff;font-size:14px;line-height:1;cursor:pointer;display:grid;place-items:center;padding:0;-webkit-tap-highlight-color:transparent}",
    ".kyy-pan button:hover{background:rgba(255,214,120,.22)}.kyy-pan button:active{transform:scale(.92)}",
    ".kyy-pan [data-a=yop]{background:transparent;color:rgba(255,255,255,.6);font-size:13px;width:26px}",
    ".kyy-eq{display:flex;align-items:flex-end;gap:2px;height:16px;width:16px;flex:0 0 auto}",
    ".kyy-eq i{flex:1;height:30%;border-radius:1px;background:linear-gradient(#ffd23f,#ff4d6d)}",
    ".kyy-chal .kyy-eq i{animation:kyyEq .9s ease-in-out infinite alternate}",
    ".kyy-eq i:nth-child(2){animation-delay:-.3s!important}.kyy-eq i:nth-child(3){animation-delay:-.6s!important}.kyy-eq i:nth-child(4){animation-delay:-.15s!important}",
    "@keyframes kyyEq{0%{height:20%}50%{height:100%}100%{height:45%}}",
    "@media (max-width:520px){.kyy-tug small{display:none}.kyy-tug{width:40px;padding:0;justify-content:center}.kyy-pan{height:40px}}",
    ".kyy-k .kyy-tug{width:30px;height:30px;padding:0;justify-content:center;opacity:.9}.kyy-k .kyy-tug small{display:none}.kyy-k .kyy-tug b{font-size:13px}",
    ".kyy-k .kyy-pan{height:38px;padding-left:8px}.kyy-k .kyy-pan button{width:30px;height:30px}",
    "@media (prefers-reduced-motion:reduce){.kyy-gul i,.kyy-eq i,.kyy-pan{animation:none!important}}",
    "@media print{.kyy-fon,.kyy-don,.kyy-gul,.kyy-pl{display:none!important}}",
    "html:fullscreen .kyy-gul,html:fullscreen .kyy-pl{display:none}"
  ].join("\n");

  // ---------- kuylar: haqiqiy cholg'ular bilan yozilgan audio (audio/yangi-yil/*.mp3) ----------
  // Kuylar xalq kuylari (public domain); aranjirovka va yozuv — Kuvonch Academy (tools/yangi-yil-musiqa.py).
  var KUY = [
    { f: "jingle-bells", n: "Jingle Bells", m: "J. Pierpont, 1857" },
    { f: "deck-the-halls", n: "Deck the Halls", m: "xalq kuyi" },
    { f: "we-wish-you", n: "We Wish You a Merry Christmas", m: "xalq kuyi" }
  ];
  var ASOS = (function () {
    var s = D.currentScript || D.querySelector('script[src*="ka-yangi-yil.js"]');
    return s ? s.src.replace(/[^\/]*(\?.*)?$/, "") : "/";
  })();
  function hol() { try { return JSON.parse(sessionStorage.getItem(KEY) || "{}") || {}; } catch (e) { return {}; } }
  function holSaqla(o) { try { sessionStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {} }

  var au = null, chal = false, kuyI = 0, ochiq = false, ovozsiz = false;
  (function () { var h = hol(); kuyI = (h.i | 0) % KUY.length; ovozsiz = !!h.m; })();
  function audio() {
    if (au) return au;
    au = new Audio(); au.preload = "none"; au.volume = .55; au.muted = ovozsiz;
    au.setAttribute("playsinline", ""); // iPhone: to'liq ekranga chiqmasin
    au.addEventListener("ended", function () { keyingi(1); });
    au.addEventListener("timeupdate", jarayon);
    au.addEventListener("playing", function () { chal = true; holat(); });
    au.addEventListener("pause", function () { chal = false; holat(); });
    au.addEventListener("error", function () { if (chal) keyingi(1); });
    return au;
  }
  function yukla(i, t) {
    var a = audio(); kuyI = (i + KUY.length) % KUY.length;
    a.src = ASOS + "audio/yangi-yil/" + KUY[kuyI].f + ".mp3";
    if (t) { var q = function () { a.removeEventListener("loadedmetadata", q); try { a.currentTime = t; } catch (e) {} }; a.addEventListener("loadedmetadata", q); }
    media();
  }
  function yoq() {
    var a = audio();
    if (!a.src) { var h = hol(); yukla(kuyI, h.t || 0); }
    ochiq = true; chal = true; holat();
    var p = a.play(); if (p && p.catch) p.catch(function () { chal = false; holat(); });
  }
  function toxta() { if (au) au.pause(); chal = false; holat(); }
  function keyingi(d) { var o = chal || (au && !au.paused); yukla(kuyI + d, 0); if (o) yoq(); else holat(); }
  function jarayon() {
    if (!pan || !au) return;
    var d = au.duration || 0, x = d ? au.currentTime / d : 0;
    pan.querySelector(".kyy-jr i").style.transform = "scaleX(" + x.toFixed(4) + ")";
  }
  function media() {
    if (!("mediaSession" in navigator)) return;
    try {
      navigator.mediaSession.metadata = new MediaMetadata({ title: KUY[kuyI].n, artist: "Kuvonch Academy · Yangi yil kuylari", album: "Yangi yil", artwork: [{ src: ASOS + "icon-512.png", sizes: "512x512", type: "image/png" }] });
      navigator.mediaSession.setActionHandler("play", yoq);
      navigator.mediaSession.setActionHandler("pause", toxta);
      navigator.mediaSession.setActionHandler("nexttrack", function () { keyingi(1); });
      navigator.mediaSession.setActionHandler("previoustrack", function () { keyingi(-1); });
    } catch (e) {}
  }
  addEventListener("pagehide", function () { holSaqla({ i: kuyI, t: au ? Math.floor(au.currentTime) : 0, m: ovozsiz }); });

  // ---------- Yangi yilgacha ----------
  function qoldi() { // to'liq kunlar, Toshkent vaqti (UTC+5); yanvarda -1
    var now = Date.now() + 5 * 3600e3, d = new Date(now), y = d.getUTCFullYear();
    if (d.getUTCMonth() === 0) return -1;
    return Math.floor((Date.UTC(y + 1, 0, 1) - now) / 864e5);
  }
  function qoldiMatn() { var q = qoldi(); return q < 0 ? "Yangi yil!" : q === 0 ? "Bugun tunda!" : q + " kun"; }
  var tug, pan, quti, fon, don, gul;
  function holat() {
    if (!tug) return;
    var q = qoldi(), k = KUY[kuyI];
    tug.setAttribute("aria-pressed", String(chal));
    tug.innerHTML = "<b>" + (chal ? '<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><rect x="3" y="2" width="3.6" height="12" rx="1" fill="currentColor"/><rect x="9.4" y="2" width="3.6" height="12" rx="1" fill="currentColor"/></svg>' : "🎵") + "</b><small>" + qoldiMatn() + "</small>";
    tug.title = (q > 0 ? "Yangi yilgacha " + q + " kun qoldi. " : q === 0 ? "Yangi yil bugun tunda! " : "Yangi yil muborak! ") + (chal ? "Musiqani to'xtatish" : "Yangi yil kuylarini yoqish");
    tug.setAttribute("aria-label", tug.title);
    quti.classList.toggle("kyy-ochiq", ochiq);
    quti.classList.toggle("kyy-chal", chal);
    pan.hidden = !ochiq;
    pan.querySelector(".kyy-nom b").textContent = k.n;
    pan.querySelector(".kyy-nom small").textContent = (kuyI + 1) + "/" + KUY.length + " · " + k.m;
    var m = pan.querySelector("[data-a=ovoz]");
    m.textContent = ovozsiz ? "🔇" : "🔊"; m.setAttribute("aria-label", ovozsiz ? "Ovozni yoqish" : "Ovozsiz"); m.setAttribute("aria-pressed", String(ovozsiz));
  }

  function gulchambar() {
    var g = D.createElement("div"); g.className = "kyy-gul"; g.setAttribute("aria-hidden", "true");
    var W = Math.max(H.clientWidth, 320), qadam = 46, n = Math.ceil(W / qadam) + 1, ranglar = ["#ff4d6d", "#ffd23f", "#3ddc97", "#4cc9f0", "#ff8fab", "#f9844a"];
    var d = "M0 3"; for (var i = 0; i < n; i++) d += " Q" + (i * qadam + qadam / 2) + " 11 " + ((i + 1) * qadam) + " 3";
    var h = '<svg viewBox="0 0 ' + (n * qadam) + ' 12" preserveAspectRatio="none"><path d="' + d + '" fill="none" stroke="#3b3f2c" stroke-width="1.6"/></svg>';
    for (var j = 0; j < n; j++) h += '<i style="left:' + (j * qadam + qadam / 2) + 'px;--c:' + ranglar[j % ranglar.length] + '"></i>';
    g.innerHTML = h; return g;
  }

  // 🎵 pleyer ❄ tugma ustida turadi (❄ o'zi bo'sh burchak topadi); ❄ bo'lmasa — chap pastda
  function joyla() {
    if (!quti) return;
    var q = D.querySelector(".ka-qtugma"), r = q && !q.hidden && q.getBoundingClientRect(), W = H.clientWidth;
    var chap = true, kichik = W <= 520;
    if (r && r.width) {
      chap = r.left + r.width / 2 < W / 2; kichik = kichik || q.classList.contains("ka-qk");
      quti.style.top = Math.max(30, r.top - (kichik ? 38 : 50)) + "px"; quti.style.bottom = "auto";
      if (chap) { quti.style.left = r.left + "px"; quti.style.right = "auto"; } else { quti.style.right = (W - r.right) + "px"; quti.style.left = "auto"; }
    } else { quti.style.left = "10px"; quti.style.right = "auto"; quti.style.top = "auto"; quti.style.bottom = "58px"; }
    quti.classList.toggle("kyy-k", kichik); quti.classList.toggle("kyy-ong", !chap);
  }

  function qur() {
    if (window.kaYangiYil.yoniq) return;
    window.kaYangiYil.yoniq = true;
    if (!D.getElementById("kyy-css")) { var st = D.createElement("style"); st.id = "kyy-css"; st.textContent = CSS; D.head.appendChild(st); }
    fon = D.createElement("div"); fon.className = "kyy-fon"; fon.setAttribute("aria-hidden", "true");
    don = D.createElement("div"); don.className = "kyy-don"; don.setAttribute("aria-hidden", "true");
    gul = gulchambar();
    quti = D.createElement("div"); quti.className = "kyy-pl"; quti.setAttribute("role", "region"); quti.setAttribute("aria-label", "Yangi yil kuylari");
    quti.innerHTML = '<button type="button" class="kyy-tug" aria-pressed="false"></button>' +
      '<div class="kyy-pan" hidden>' +
      '<span class="kyy-eq" aria-hidden="true"><i></i><i></i><i></i><i></i></span>' +
      '<span class="kyy-nom"><b></b><small></small><span class="kyy-jr"><i></i></span></span>' +
      '<button type="button" data-a="keyingi" aria-label="Keyingi kuy" title="Keyingi kuy">⏭</button>' +
      '<button type="button" data-a="ovoz"></button>' +
      '<button type="button" data-a="yop" aria-label="Pleyerni yopish" title="Yopish">✕</button></div>';
    tug = quti.firstChild; pan = quti.lastChild;
    tug.onclick = function () { if (chal) toxta(); else yoq(); };
    pan.onclick = function (e) {
      var b = e.target.closest && e.target.closest("button"); if (!b) return;
      var a = b.getAttribute("data-a");
      if (a === "keyingi") keyingi(1);
      else if (a === "ovoz") { ovozsiz = !ovozsiz; if (au) au.muted = ovozsiz; holat(); }
      else if (a === "yop") { toxta(); ochiq = false; holat(); tug.focus(); }
    };
    D.body.appendChild(fon); D.body.appendChild(don); D.body.appendChild(gul); D.body.appendChild(quti);
    holat(); joyla();
  }
  function buz() {
    if (!window.kaYangiYil.yoniq) return;
    window.kaYangiYil.yoniq = false;
    toxta(); ochiq = false;
    [fon, don, gul, quti].forEach(function (e) { if (e && e.parentNode) e.parentNode.removeChild(e); });
    tug = pan = quti = null;
  }
  // qishki bezak holatiga ergashadi
  function tekshir() {
    var q = window.kaQish;
    if (q && q.yoniq) qur(); else buz();
    if (window.kaYangiYil.yoniq) { joyla(); if (!chal) holat(); }
  }
  var rt; addEventListener("resize", function () { clearTimeout(rt); rt = setTimeout(function () { if (gul && gul.parentNode) { var y = gulchambar(); gul.parentNode.replaceChild(y, gul); gul = y; } joyla(); }, 200); });
  function start() { tekshir(); setInterval(tekshir, 1000); }
  if (D.readyState === "loading") D.addEventListener("DOMContentLoaded", start); else start();
})();
