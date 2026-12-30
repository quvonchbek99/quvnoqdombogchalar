/*! ⭐ Kuvi — javobni baholash va shundan o'rganish (window.KuviBaho).
 *  1) Har javob ostida «Javob foydali bo'ldimi?» 👍 / 👎; 👎 da sababi so'raladi.
 *  2) Shu qurilmada: sabablarga qarab Kuvi sozlamalari o'zi o'zgaradi (qisqaroq, soddaroq, ko'proq tekshirish) — korsatma().
 *  3) 👍 olgan javob eslab qolinadi va internet yo'qda qaytariladi — yod(savol).
 *  4) Serverga (POST /baho) avtomatik faqat baho, model va sabab ketadi. Savol matni — FAQAT foydalanuvchi o'zi belgilasa. Internet yo'q bo'lsa navbatda turadi. */
(function () {
  "use strict";
  if (window.KuviBaho) return;
  var K = window.KuviAI, SABAB = { xato: "Javob xato", tushunarsiz: "Tushunmadim", uzun: "Juda uzun", qisqa: "Juda qisqa" };
  function ls(k, v) { try { if (v === undefined) return JSON.parse(localStorage.getItem("kuvi-ai." + k) || "null"); localStorage.setItem("kuvi-ai." + k, JSON.stringify(v)); } catch (e) { return null; } }
  function par() { var p = ls("moslash") || {}; return { uzunlik: +p.uzunlik || 0, sodda: +p.sodda || 0, tekshir: +p.tekshir || 0 }; }
  function chek(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function moslash(s) {
    var p = par();
    if (s === "xato") p.tekshir = chek(p.tekshir + 1, 0, 3); if (s === "tushunarsiz") p.sodda = chek(p.sodda + 1, 0, 3);
    if (s === "uzun") p.uzunlik = chek(p.uzunlik - 1, -3, 3); if (s === "qisqa") p.uzunlik = chek(p.uzunlik + 1, -3, 3);
    ls("moslash", p);
  }
  // bitta baho — tasodif bo'lishi mumkin; ikkinchisidan boshlab tizim matniga qo'shiladi
  function qoida() {
    var p = par(), q = [];
    if (p.uzunlik <= -2) q.push(["qisqaroq", "Javobni qisqaroq yoz: faqat kerakli qadamlar va yakuniy javob."]);
    if (p.uzunlik >= 2) q.push(["batafsilroq", "Javobni batafsilroq yoz: har qadamni izohla."]);
    if (p.sodda >= 2) q.push(["soddaroq", "Juda sodda tilda tushuntir: har yangi atamani izohla va avval kichik sonli misol keltir."]);
    if (p.tekshir >= 2) q.push(["ko‘proq tekshirib", "Oldingi javoblaringda xato bo'lgan: yakuniy natijani o'rniga qo'yib yoki boshqa usulda tekshir va tekshiruvni ko'rsat."]);
    return q;
  }
  function korsatma() { var q = qoida(); return q.length ? "\n\n## Shu foydalanuvchi baholaridan o'rganilgan\n" + q.map(function (x) { return "- " + x[1]; }).join("\n") : ""; }
  function holat() { return qoida().map(function (x) { return x[0]; }); }
  /* ---- 👍 olgan javoblar ---- */
  function norm(t) { return String(t || "").toLowerCase().replace(/[‘’ʻʼ`´]/g, "'").replace(/\s+/g, " ").replace(/[\s?!.]+$/, "").trim(); }
  function yod(q) { var n = norm(q), x = (ls("yod") || []).filter(function (y) { return y.q === n; })[0]; return x ? x.j : ""; }
  function yodla(q, j, bor) {
    var n = norm(q); if (!n || n.length > 400 || j.length > 6000) return;
    var a = (ls("yod") || []).filter(function (y) { return y.q !== n; }); if (bor) a.unshift({ q: n, j: j }); ls("yod", a.slice(0, 60));
  }
  /* ---- Serverga yuborish (navbat bilan) ---- */
  var ketyapti = false;
  function jonat(b) {
    if (b) { var n = ls("baho.navbat") || []; n.push(b); ls("baho.navbat", n.slice(-50)); }
    var a = ls("baho.navbat") || []; if (ketyapti || !a.length || navigator.onLine === false || !window.fetch) return;
    ketyapti = true;
    fetch(K.server() + "/baho", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(a[0]) }).then(function (r) {
      ketyapti = false; if (r.status === 429 || r.status >= 500) return; // keyinroq qayta uriniladi
      ls("baho.navbat", (ls("baho.navbat") || []).slice(1)); jonat();
    }, function () { ketyapti = false; });
  }
  window.addEventListener("online", function () { jonat(); }); setTimeout(function () { jonat(); }, 5000);

  function stil() {
    if (document.getElementById("kb-css")) return; var s = document.createElement("style"); s.id = "kb-css";
    s.textContent = ".kb{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin-top:10px;font-size:14px;color:var(--text-dim)}.kb button{font:inherit;min-height:36px;min-width:40px;border:1px solid var(--line);background:transparent;color:var(--text);border-radius:999px;padding:4px 12px;cursor:pointer}.kb button:hover{border-color:var(--accent)}.kb button[aria-pressed=true]{background:var(--accent);border-color:var(--accent);color:var(--bg)}.kb-s{display:flex;flex-wrap:wrap;gap:6px;flex:0 0 100%}.kb label{flex:0 0 100%;display:flex;gap:8px;align-items:center}.kb [hidden],.kb[hidden]{display:none}";
    document.head.appendChild(s);
  }
  /* o: {savol, javob, model, tur: "tez" | "chuqur", agent, baho: {v, s} | null, saqla(baho)} */
  function tugma(joy, o) {
    stil(); var b = o.baho || null, w = document.createElement("div"); w.className = "kb"; w.setAttribute("role", "group"); w.setAttribute("aria-label", "Javobni baholash");
    w.innerHTML = '<span class="kb-t"></span><button type="button" data-v="1" aria-label="Foydali">👍</button><button type="button" data-v="-1" aria-label="Foydasiz">👎</button><div class="kb-s" hidden>' +
      Object.keys(SABAB).map(function (k) { return '<button type="button" data-s="' + k + '">' + SABAB[k] + "</button>"; }).join("") + '</div><label hidden><input type="checkbox"> Savol va javob matnini ham yuborish (ism yuborilmaydi)</label>';
    var T = w.querySelector(".kb-t"), S = w.querySelector(".kb-s"), M = w.querySelector("label");
    function chiz() {
      Array.prototype.forEach.call(w.querySelectorAll("[data-v]"), function (x) { x.setAttribute("aria-pressed", b && b.v === +x.getAttribute("data-v") ? "true" : "false"); });
      var sor = !!b && b.v < 0 && !b.s; S.hidden = M.hidden = !sor;
      T.textContent = !b ? "Javob foydali bo‘ldimi?" : b.v > 0 ? "Rahmat!" : sor ? "Nima yoqmadi?" : "Rahmat, hisobga oldim: " + (SABAB[b.s] || "").toLowerCase() + ".";
    }
    // 👍/👎 darhol ketadi; sabab keyin alohida (v: 0 — ovoz ikki marta sanalmasin)
    function yubor() {
      var x = { v: b.s ? 0 : b.v, model: String(o.model || "").slice(0, 100), tur: o.tur === "chuqur" ? "chuqur" : "tez", agent: o.agent || "" }; if (b.s) x.s = b.s;
      if (b.s && M.querySelector("input").checked) { x.savol = String(o.savol || "").slice(0, 500); x.javob = String(o.javob || "").slice(0, 1200); }
      jonat(x);
    }
    w.addEventListener("click", function (e) {
      var t = e.target.closest("button"); if (!t) return; var v = +t.getAttribute("data-v"), s = t.getAttribute("data-s");
      if (v) { if (b) return; b = { v: v }; if (o.model !== "offlayn") yodla(o.savol, o.javob, v > 0); yubor(); }
      if (s && b && !b.s) { b.s = s; moslash(s); yubor(); }
      o.saqla(b); chiz(); if (!S.hidden) w.scrollIntoView({ block: "center", behavior: "smooth" }); // sabablar yozish oynasi ostida qolmasin
      if (o.keyin) o.keyin();
    });
    chiz(); joy.appendChild(w); return w;
  }
  window.KuviBaho = { tugma: tugma, korsatma: korsatma, holat: holat, yod: yod, par: par, tozala: function () { ls("moslash", {}); }, sabab: SABAB };
})();
