/* Daraja imtihoni serveri bilan aloqa: kaDaraja.so(yo'l, tana?, token?) → Promise<javob>; xatoda Error (matni o'quvchiga tushunarli) */
(function () {
  "use strict";
  var LOC = /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  var U = LOC ? "http://localhost:8799" : "https://kuvonch-daraja.quvonchmash12.workers.dev";
  function so(p, b, tok) {
    var c = window.AbortController ? new AbortController() : null, tm = setTimeout(function () { if (c) c.abort(); }, 20000), h = {};
    if (b) h["Content-Type"] = "application/json"; if (tok) h.Authorization = "Bearer " + tok;
    return fetch(U + p, { method: b ? "POST" : "GET", headers: h, body: b ? JSON.stringify(b) : undefined, signal: c ? c.signal : undefined, cache: "no-store" })
      .catch(function () { var e = new Error("Internet bilan aloqa yo'q. Qayta urinib ko'ring."); e.tarmoq = true; throw e; })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { if (r.ok) return j; var e = new Error(j.xato || "Server javob bermadi. Birozdan keyin urinib ko'ring."); e.s = r.status; e.tarmoq = r.status >= 500 || r.status === 429; throw e; }); })
      .finally(function () { clearTimeout(tm); });
  }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  // Matematik yozuv: 2^10 → daraja, S_yon → indeks; savol bazasidagi <b> saqlanadi
  function mat(s) {
    return esc(s).replace(/&lt;(\/?)b&gt;/g, "<$1b>").replace(/\^\(([^()]*)\)/g, "<sup>$1</sup>").replace(/\^([−-]?[\da-zA-Z]+)/g, "<sup>$1</sup>").replace(/([A-Za-z])_([a-z]+)/g, "$1<sub>$2</sub>");
  }
  window.kaDaraja = { so: so, esc: esc, mat: mat, havola: function (t) { return "https://kuvonch.uz/tekshir.html#D." + t; } };
})();
