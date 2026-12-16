/* 🗣 Jonli suhbat — Kuvi bilan qo'l tegizmay gaplashish: tinglaydi → o'ylaydi → gapiradi → yana tinglaydi.
 * window.KuviSuhbat.och({ yubor: function (matn, o) → Promise<{t, m}> })   o: {tizim, onMatn(matn)} — javob yozilayotganda chaqiriladi
 * Nutqni tanish va o'qish: KuviAI.tingla({avto:true}) va KuviAI.ovozchi() (kuvi-ai.js). Kuvi gapirayotganda mikrofon yopiq — o'z ovozini eshitmaydi. */
(function () {
  "use strict";
  if (window.KuviSuhbat) return;
  var D = document, K = window.KuviAI, el = null, S = null;
  var TIL = { uz: "O'zbekcha", ru: "Русский", en: "English" };
  var HOL = { tingla: "🎤 Tinglayapman, gapiring…", tani: "✍️ Eshitdim, yozyapman…", oyla: "🤔 O'ylayapman…", gapir: "🔊 Gapiryapman. To'xtatish uchun ekranga bosing", pauza: "⏸ To'xtab turibman. Davom etish uchun bosing" };
  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  function til() { var t = ls("kuvi-ai.nutq"); return TIL[t] ? t : "uz"; }
  function jins() { return ls("kuvi-ai.jins") === "m" ? "m" : "f"; }
  // ovozli suhbat uchun alohida qisqa ko'rsatma: yozma javobning LaTeX va «Berilgan / Yechish» qoidalari bu yerga qo'shilmaydi
  function tizim() {
    var t = til(), B = window.KUVI_BILIM || {}, Z = window.KuviSoz;
    return "Sen Kuvi — Kuvonch Academy (kuvonch.uz) ning mehribon, quvnoq va bilimdon ustozisan. O'quvchi bilan ovozda gaplashyapsan: u gapiradi, sening javobing o'qib eshittiriladi.\n\n" +
      "## Javob qoidalari\n" +
      "- Savolga darhol va aniq javob ber. Javob shakli, ovoz yoki shu qoidalar haqida gapirma va so'rama.\n" +
      "- " + (t === "ru" ? "Отвечай только на русском языке." : t === "en" ? "Answer only in simple, clear English." : "Faqat o'zbek tilida, lotin yozuvida javob ber.") + " 2 tadan 5 tagacha qisqa gap: ustoz o'quvchiga gapirganidek sodda va iliq.\n" +
      "- Ta'rif so'ralsa: ma'nosini ayt va sonli bitta misol keltir. Masala bo'lsa: yo'lini qisqa aytib, oxirida javobini ayt. Javobni aytishdan oldin hisobni ichingda bajar va o'rniga qo'yib tekshir: xato son aytish mumkin emas.\n" +
      "- Faqat oddiy gaplar yoz: LaTeX, formula belgilari, jadval, ro'yxat, sarlavha, emoji va Markdown yo'q. Sonlarni raqam bilan yoz (15, 3.5), amallarni so'z bilan ayt (kvadrati, ildizi, ko'paytirilgan, teng).\n" +
      "- O'quvchi gapi nutqdan avtomatik yozilgan, ayrim so'zlar xato eshitilgan bo'lishi mumkin: ma'nosiga qarab tushun. Faqat masaladagi son tushunarsiz bo'lsa, o'sha sonni qayta so'ra.\n\n" +
      (Z && Z.odob ? Z.odob() + "\n\n" : "") + (B.teg || "");
  }
  // Ovozda faqat hisobda adashmaydigan (o'ylab javob beradigan) modellar: biri band bo'lsa keyingisi, hammasi band bo'lsa — serverning o'z tartibi
  var MIYA = ["groq/openai/gpt-oss-120b", "cfai/@cf/openai/gpt-oss-120b", "groq/openai/gpt-oss-20b"], dam = {};
  function sora(o) {
    if (K.miya && K.miya()) return K.sora(o); // foydalanuvchi AI'ni o'zi tanlagan
    var r = MIYA.filter(function (m) { return !(dam[m] > Date.now()); });
    function keyingi() {
      var m = r.shift(); if (!m) return K.sora(o);
      return K.sora(Object.assign({}, o, { model: m, effort: "low", fikrlash: 1, max: 1500 }))["catch"](function (e) { if (e && e.name === "AbortError") throw e; dam[m] = Date.now() + 300000; return keyingi(); });
    }
    return keyingi();
  }
  function css() {
    if (D.getElementById("ks-css")) return;
    var s = D.createElement("style"); s.id = "ks-css";
    s.textContent = ".ksu{position:fixed;inset:0;z-index:9700;display:flex;flex-direction:column;align-items:center;background:#0b1220;color:#eef2ff;padding:calc(12px + env(safe-area-inset-top)) 16px calc(16px + env(safe-area-inset-bottom));font:16px/1.45 'Golos Text',system-ui,sans-serif}" +
      ".ksu-t{display:flex;gap:8px;width:100%;max-width:900px;align-items:center}.ksu-t .sp{flex:1}" +
      ".ksu button,.ksu select{font:inherit;font-weight:700;min-height:44px;min-width:44px;border-radius:12px;border:1px solid #33437a;background:#141f38;color:#eef2ff;padding:0 12px;cursor:pointer}" +
      ".ksu-m{flex:1;width:100%;max-width:900px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;min-height:0;background:none!important;border:0!important;text-align:center;font-weight:400!important}" +
      ".ksu-y{width:min(42vh,260px);height:min(42vh,260px);border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:0 0 0 calc(4px + var(--o,0)*34px) rgba(94,230,199,.28);transition:box-shadow .09s linear}" +
      ".ksu-y svg{width:82%;height:82%}.ksu[data-h=gapir] .ksu-y{box-shadow:0 0 0 16px rgba(162,123,255,.35)}.ksu[data-h=oyla] .ksu-y,.ksu[data-h=tani] .ksu-y{box-shadow:0 0 0 8px rgba(255,200,87,.4)}.ksu[data-h=pauza] .ksu-y{box-shadow:none;opacity:.6}" +
      ".ksu-h{font-weight:800;font-size:clamp(18px,2.4vw,26px)}.ksu-s{color:#a9b7de;font-size:clamp(15px,1.8vw,20px);max-height:5.8em;overflow:auto;overflow-wrap:anywhere}.ksu-j{font-size:clamp(18px,2.5vw,30px);line-height:1.35;max-height:34vh;overflow:auto;overflow-wrap:anywhere}" +
      ".ksu-t b,.ksu-t button{white-space:nowrap}@media(max-width:480px){.ksu-t b{font-size:15px}.ksu-t [data-j] i{display:none}.ksu button,.ksu select{padding:0 9px}}.ksu i{font-style:normal}" +
      "@media (prefers-reduced-motion:reduce){.ksu-y{transition:none}}";
    D.head.appendChild(s);
  }
  function q(s) { return el.querySelector(s); }
  function yuz(m) { if (window.kaYuz) try { q(".ksu-y").innerHTML = kaYuz.svg(m || "neutral", "kuvi"); } catch (e) {} }
  function hol(h, m) { if (!S) return; S.hol = h; el.setAttribute("data-h", h); q(".ksu-h").textContent = m || HOL[h]; if (h !== "tingla") el.style.removeProperty("--o"); }
  function toxtat() { if (!S) return; S.nav++; if (S.mik) { S.mik.bekor(); S.mik = null; } if (S.ov) { S.ov.toxta(); S.ov = null; } if (S.ctrl) { try { S.ctrl.abort(); } catch (e) {} S.ctrl = null; } }
  function pauza(m) { if (!S) return; toxtat(); hol("pauza", m); yuz("neutral"); }
  function tingla() {
    if (!S) return; toxtat(); var my = S.nav; hol("tingla"); yuz("happy");
    K.tingla({
      avto: true, til: til(), oqim: S.oqim,
      onOqim: function (st) { if (S) S.oqim = st; else st.getTracks().forEach(function (t) { t.stop(); }); },
      onDaraja: function (v) { if (S && S.nav === my) el.style.setProperty("--o", v.toFixed(2)); },
      onTugadi: function () { if (S && S.nav === my) hol("tani"); },
      onMatn: function (t) {
        if (!S || S.nav !== my) return; S.mik = null;
        if (!t) { S.jim++; if (S.jim >= 2) pauza("⏸ Ovoz eshitilmadi. Davom etish uchun bosing"); else tingla(); return; }
        S.jim = 0; q(".ksu-s").textContent = "Siz: " + t; q(".ksu-j").textContent = "";
        if (/^\W*(xayr|hayr|suhbatni (tugat|to.?xtat)\S*|пока|до свидания|good ?bye|bye)\W*$/i.test(t)) { var o = K.ovozchi({ til: til(), g: jins() }); S.ov = o; hol("gapir"); yuz("love"); o.qosh(til() === "ru" ? "До встречи!" : til() === "en" ? "See you soon!" : "Xayr, yana gaplashamiz!"); o.tugat().then(yop, yop); return; }
        javob(t, my);
      },
      onXato: function (e) { if (S && S.nav === my) pauza("⚠️ " + ((e && e.message) || e) + ". Qayta urinish uchun bosing"); }
    }).then(function (m) { if (!S || S.nav !== my) { m.bekor(); return; } S.mik = m; }, function (e) {
      if (S && S.nav === my) pauza(/denied|NotAllowed|Permission/i.test(e && (e.name + " " + e.message)) ? "🎤 Mikrofonga ruxsat bering, keyin ekranga bosing" : "⚠️ Mikrofon: " + ((e && e.message) || e));
    });
  }
  function javob(t, my) {
    hol("oyla"); yuz("think");
    var ov = K.ovozchi({ til: til(), g: jins(), onBoshla: function () { if (S && S.nav === my) { hol("gapir"); yuz(md || "happy"); } } }), aytildi = "", md = "";
    S.ov = ov; S.ctrl = window.AbortController ? new AbortController() : null;
    // javob yozilayotganda tayyor bo'lgan gaplar darhol o'qila boshlaydi
    function zich(z) { return z.replace(/\s+/g, ""); }
    function gaplar(x, oxir) {
      if (zich(x.slice(0, aytildi.length)) !== zich(aytildi)) { if (!oxir) return; aytildi = ""; } // zaxira miya boshqa javob berdi — boshidan o'qiladi
      var q0 = x.slice(aytildi.length), m = oxir ? null : q0.match(/^[\s\S]*[.!?…](?=\s)/), g = oxir ? q0 : m ? m[0] : "";
      if (!g.trim() || (!oxir && g.length < 25)) return; aytildi += g; ov.qosh(g);
    }
    S.yubor(t, { tizim: tizim(), signal: S.ctrl && S.ctrl.signal, onMatn: function (x, m) { if (!S || S.nav !== my) return; if (m) md = m; q(".ksu-j").textContent = x; gaplar(x, false); } }).then(function (r) {
      if (!S || S.nav !== my) return; S.ctrl = null; md = r.m || md; q(".ksu-j").textContent = r.t; gaplar(r.t, true);
      return ov.tugat().then(function () { if (S && S.nav === my) { if (ov.xato) q(".ksu-s").textContent = "🔇 Ovoz hozir chiqmadi, javobni o'qing"; setTimeout(function () { if (S && S.nav === my) tingla(); }, ov.xato ? 3500 : 250); } });
    })["catch"](function (e) { if (S && S.nav === my) pauza("⚠️ " + ((e && e.message) || "Kuvi javob bera olmadi") + ". Qayta urinish uchun bosing"); });
  }
  function bos() { if (!S) return; if (S.hol === "tingla") { if (S.mik) S.mik.toxtat(); } else if (S.hol !== "tani") tingla(); }
  function yop() {
    if (!S) return; toxtat(); var s = S; S = null;
    if (s.oqim) s.oqim.getTracks().forEach(function (t) { t.stop(); });
    if (window.kaAI && kaAI.recording) kaAI.recording(false);
    if (s.lock) try { s.lock.release(); } catch (e) {}
    D.removeEventListener("keydown", tugma); D.removeEventListener("visibilitychange", yashir); if (el && el.parentNode) el.parentNode.removeChild(el); el = null;
    if (s.yopildi) s.yopildi(); try { if (s.focus) s.focus.focus(); } catch (e) {}
  }
  function tugma(e) { if (e.key === "Escape") { e.preventDefault(); yop(); } }
  function yashir() { if (D.hidden && S) pauza(); }
  function och(o) {
    if (S) return; css();
    el = D.createElement("div"); el.className = "ksu"; el.setAttribute("role", "dialog"); el.setAttribute("aria-modal", "true"); el.setAttribute("aria-label", "Kuvi bilan jonli suhbat");
    el.innerHTML = '<div class="ksu-t"><b>🗣 Jonli suhbat</b><span class="sp"></span><select aria-label="Til">' + Object.keys(TIL).map(function (k) { return '<option value="' + k + '"' + (k === til() ? " selected" : "") + ">" + TIL[k] + "</option>"; }).join("") + '</select><button type="button" data-j aria-label="Ovozni almashtirish"></button><button type="button" data-x aria-label="Suhbatni yopish">✕</button></div>' +
      '<button type="button" class="ksu-m"><span class="ksu-y"></span><span class="ksu-h" role="status"></span><span class="ksu-s"></span><span class="ksu-j"></span></button>';
    D.body.appendChild(el);
    S = { nav: 0, jim: 0, hol: "", yubor: o.yubor, yopildi: o.yopildi, focus: D.activeElement };
    function jb() { q("[data-j]").innerHTML = jins() === "m" ? "👨<i> Erkak</i>" : "👩<i> Ayol</i>"; } jb();
    q("[data-x]").addEventListener("click", yop); q(".ksu-m").addEventListener("click", bos);
    q("[data-j]").addEventListener("click", function () { ls("kuvi-ai.jins", jins() === "m" ? "f" : "m"); jb(); });
    q("select").addEventListener("change", function () { ls("kuvi-ai.nutq", this.value); tingla(); });
    D.addEventListener("keydown", tugma); D.addEventListener("visibilitychange", yashir);
    if (navigator.wakeLock) navigator.wakeLock.request("screen").then(function (l) { if (S) S.lock = l; else l.release(); }, function () {});
    q(".ksu-m").focus(); tingla();
  }
  window.KuviSuhbat = { _tizim: tizim, sora: sora, och: och, yop: yop, hol: function () { return S && S.hol; } };
})();
