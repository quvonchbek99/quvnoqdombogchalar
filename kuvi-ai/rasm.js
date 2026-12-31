/*! Kuvi AI — rasm chizish (kuvi-ai.html). 2026-12-31
 *  KuviRasm.sorovmi(matn, oldin) — foydalanuvchi rasm chizishni so'rayaptimi (grafik va geometrik chizma emas: ular aniq bo'lishi kerak, oyna.js ochadi)
 *  KuviRasm.chiz(matn, oldin, signal) → {id, tavsif, model}: server /rasm; rasm shu qurilmada (IndexedDB) turadi, serverda saqlanmaydi
 *  KuviRasm.kartochka(joy, id, nom) — rasm va «Yuklab olish» tugmasi
 */
(function () {
  "use strict";
  var K = window.KuviAI, NOM = "kuvi-rasm", ENG = 40, xot = {}, baza = null;
  function past(t) { return String(t || "").toLowerCase().replace(/[ʻʼ‘’`´]/g, "'"); }
  var ANIQ = /grafi[gk]|funksiya|parabola|giperbola|uchburcha|to'rtburcha|ko'pburcha|kvadrat|burcha[kg]|aylana|doira|trapetsiya|romb|prizma|piramida|konus|silindr|vektor|koordinata|diagramma|sxema|jadval|chizma|kesim|masala|formula|tenglama|integral|mantiq|slayd|html|svg|interaktiv|o'yin/;
  var RASM = /(^|[^a-z'])(rasm|surat|logotip|logo|poster|plakat|afisha|otkritka|tabriknoma|multfilm qahramon|illyustratsiya|manzara|portret|oboi|stiker|avatar)/;
  var FEL = /(^|[^a-z'])(chiz(?!iq|ma|g'i)|yarat|yasa|tayyorla|qilib ber|ishlab ber|generatsiya)/;
  var INKOR = /qanday chiz|chizishni o'rgat|chizib bo'lma|chizma(gin|ng)?([^a-z]|$)|rasmdagi|rasmda |suratdagi/;
  var OZGAR = /(^|[^a-z'])(chiz(?!iq|ma|g'i)|rangi|rangini|rangda|foni|fonini|o'zgartir|boshqacha|yana bitta|yana bir)/;
  function sorovmi(t, oldin) {
    t = past(t).trim(); if (!t || t.length > 600 || INKOR.test(t)) return false;
    var yangi = t.indexOf("🎨") === 0; if (yangi) return t.length > 4;
    if (ANIQ.test(t)) return false;
    if (RASM.test(t) && FEL.test(t)) return true;
    if (/(^|[^a-z'])chiz(ib ber|ib ko'rsat|gin|ing|ib bera ol)/.test(t) || /(^|[^a-z'])chiz[.!?]*$/.test(t)) return true;
    return !!oldin && t.length < 200 && OZGAR.test(t);
  }
  function och() {
    return baza || (baza = new Promise(function (ok, yoq) {
      var q = indexedDB.open(NOM, 1);
      q.onupgradeneeded = function () { q.result.createObjectStore("r", { keyPath: "id" }); };
      q.onsuccess = function () { ok(q.result); }; q.onerror = function () { yoq(q.error); };
    }));
  }
  function saqla(id, blob) {
    xot[id] = blob;
    return och().then(function (db) {
      return new Promise(function (ok) {
        var t = db.transaction("r", "readwrite"), s = t.objectStore("r"); s.put({ id: id, b: blob });
        var k = s.getAllKeys(); k.onsuccess = function () { k.result.sort().slice(0, -ENG).forEach(function (x) { s["delete"](x); }); }; // eng eskilari o'chadi
        t.oncomplete = t.onerror = t.onabort = function () { ok(); };
      });
    })["catch"](function () {}); // xotira yopiq bo'lsa — rasm shu ochiq sahifada turadi
  }
  function ol(id) {
    if (xot[id]) return Promise.resolve(xot[id]);
    return och().then(function (db) { return new Promise(function (ok) { var q = db.transaction("r").objectStore("r").get(id); q.onsuccess = function () { ok(q.result ? q.result.b : null); }; q.onerror = function () { ok(null); }; }); })["catch"](function () { return null; });
  }
  function blobQil(b64, mime) { var s = atob(b64), n = s.length, a = new Uint8Array(n); while (n--) a[n] = s.charCodeAt(n); return new Blob([a], { type: mime }); }
  function chiz(matn, oldin, signal) {
    var c = window.AbortController ? new AbortController() : null, kech = false;
    if (c && signal) { if (signal.aborted) c.abort(); else signal.addEventListener("abort", function () { c.abort(); }); }
    var tm = setTimeout(function () { kech = true; if (c) c.abort(); }, 90000);
    return fetch(K.server() + "/rasm", { method: "POST", headers: { "Content-Type": "application/json" }, signal: c ? c.signal : signal, body: JSON.stringify({ matn: String(matn).replace(/^🎨\s*/, "").slice(0, 600), oldin: oldin || "" }) })
      .then(function (r) { return r.json()["catch"](function () { return {}; }).then(function (j) { if (!r.ok || !j.b64) { var e = new Error(j.error || "rasm chizilmadi (" + r.status + ")"); e.rad = j.rad; e.aniq = !!j.error; throw e; } return j; }); })
      .then(function (j) { clearTimeout(tm); var id = Date.now().toString(36) + Math.random().toString(36).slice(2, 6); return saqla(id, blobQil(j.b64, j.mime)).then(function () { return { id: id, tavsif: j.tavsif || "", model: j.model || "" }; }); },
        function (e) { clearTimeout(tm); if (kech) throw new Error("rasm kechikdi, internet yoki server sekin"); throw e; });
  }
  function kartochka(joy, id, nom) {
    var w = document.createElement("div"); w.className = "kv-rasm"; joy.appendChild(w);
    return ol(id).then(function (b) {
      if (!b) { w.textContent = "Bu rasm qurilma xotirasidan o‘chgan."; w.className += " yoq"; return; }
      var u = URL.createObjectURL(b), im = document.createElement("img"); im.alt = "Kuvi chizgan rasm: " + (nom || ""); im.src = u; w.appendChild(im);
      var a = document.createElement("div"); a.className = "kv-amal"; var y = document.createElement("button"); y.type = "button"; y.textContent = "⬇ Yuklab olish";
      y.addEventListener("click", function () { var h = document.createElement("a"); h.href = u; h.download = "kuvi-rasm-" + id + (/png/.test(b.type) ? ".png" : /webp/.test(b.type) ? ".webp" : ".jpg"); document.body.appendChild(h); h.click(); h.remove(); });
      a.appendChild(y); w.appendChild(a);
      return new Promise(function (ok) { im.onload = im.onerror = ok; });
    });
  }
  window.KuviRasm = { sorovmi: sorovmi, chiz: chiz, kartochka: kartochka, ol: ol };
})();
