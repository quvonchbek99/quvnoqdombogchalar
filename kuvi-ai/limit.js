/*! Kuvi AI — kunlik limitlar (kuvi-ai.html va ai-slayd.html). 2026-12-31
 *  Bitta joyda: JADVAL. Hisob shu qurilmada yuritiladi (qulaylik uchun); serverning o'z himoyasi — tools/kuvi-ovoz-worker.js (IP chegarasi, TARIF, KUN).
 *  savol — hamma savol; chuqur — «Fikrlash» va «Chuqur»; rasm — rasmdagi masala; chizish — Kuvi chizadigan rasm; video — video ssenariy; slayd — slayd to'plami.
 *  chuqur tugasa suhbat to'xtamaydi: javob «Tez» rejimda keladi.
 */
(function () {
  "use strict";
  var JADVAL = {
    "": { savol: 40, chuqur: 8, rasm: 5, chizish: 5, video: 3, slayd: 3 },
    oqituvchi: { savol: 200, chuqur: 30, rasm: 30, chizish: 15, video: 20, slayd: 30 },
    max: { savol: 1000, chuqur: 150, rasm: 150, chizish: 25, video: 100, slayd: 150 } // Pro'dan 5 barobar (chizish: serverda bitta IP ga 25 ta, RASM_IP)
  };
  var NOM = { savol: "savol", chuqur: "chuqur fikrlash", rasm: "rasmdagi masala", chizish: "rasm chizish", video: "video ssenariy", slayd: "slayd" };
  var K = "kuvi-ai.limit", tarif = "", admin = false, xotira = null;
  function kun() { return new Date(Date.now() + 5 * 3600000).toISOString().slice(0, 10); } // Toshkent kuni
  function ol() { var h = xotira; try { h = JSON.parse(localStorage.getItem(K)) || h; } catch (e) {} return h && h.k === kun() ? h : { k: kun(), n: {} }; }
  function lim(t) { return admin ? Infinity : JADVAL[tarif][t]; }
  function qoldi(t) { return Math.max(0, lim(t) - (ol().n[t] || 0)); }
  window.KuviLimit = {
    jadval: JADVAL, nom: NOM, lim: lim, qoldi: qoldi,
    ishlat: function (t) { var h = ol(); h.n[t] = (h.n[t] || 0) + 1; xotira = h; try { localStorage.setItem(K, JSON.stringify(h)); } catch (e) {} },
    qaytar: function (t) { var h = ol(); h.n[t] = Math.max(0, (h.n[t] || 0) - 1); xotira = h; try { localStorage.setItem(K, JSON.stringify(h)); } catch (e) {} },
    // s — kaCloud.premiumStatus() natijasi
    holat: function (s) { admin = !!(s && s.admin); tarif = s && s.active && s.until && s.plan === "oqituvchi" ? (s.max && !s.admin ? "max" : "oqituvchi") : ""; return tarif; },
    tarif: function () { return tarif; },
    matn: function (t) { return "Bugungi " + NOM[t] + " limiti tugadi (" + lim(t) + " ta). Ertaga yangilanadi" + (tarif === "max" ? "." : " yoki " + (tarif ? "Pro Max" : "Pro") + " tarifida ko‘proq."); }
  };
})();
