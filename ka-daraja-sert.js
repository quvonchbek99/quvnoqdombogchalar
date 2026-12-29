/* Daraja sertifikatini chizish (A4 albom, 1754×1240). Fon: logo/sertifikat/daraja-{A,B,C}.svg
   kaDarajaSert.chiz(s, tekshirHavola) → Promise<canvas>;  s = serverdan kelgan {no, ism, sinf, daraja, ball, max, foiz, yon, sana, ustoz} */
(function () {
  "use strict";
  var me = document.currentScript, BASE = me && me.src ? me.src.replace(/[^\/]*$/, "") : "";
  var SERIF = 'Georgia,"Liberation Serif","Times New Roman",serif', SANS = '"Segoe UI",Roboto,"Liberation Sans",Arial,sans-serif', INK = "#0b1220", DIM = "#46526a";
  var RANG = { A: ["#8a6206", "#d9a520", "#fdf3d3"], B: ["#42566e", "#8fa5bd", "#e8eef5"], C: ["#8a4f22", "#c98a54", "#f6e6d8"] };
  function rasm(src) { return new Promise(function (ok, no) { var i = new Image(); i.onload = function () { ok(i); }; i.onerror = function () { no(new Error("Sertifikat foni yuklanmadi")); }; i.src = src; }); }
  function qrLib() {
    if (window.qrcode) return Promise.resolve();
    return new Promise(function (ok, no) { var e = document.createElement("script"); e.src = BASE + "vendor/qrcode-1.4.4.min.js"; e.onload = ok; e.onerror = function () { no(new Error("QR kutubxonasi yuklanmadi")); }; document.head.appendChild(e); });
  }
  function chiz(s, havola) {
    var R = RANG[s.daraja] || RANG.C;
    return Promise.all([rasm(BASE + "logo/sertifikat/daraja-" + s.daraja + ".svg"), qrLib()]).then(function (z) {
      var c = document.createElement("canvas"); c.width = 1754; c.height = 1240; var x = c.getContext("2d");
      function t(m, X, Y, font, rang, al) { x.font = font; x.fillStyle = rang; x.textAlign = al || "left"; x.fillText(m, X, Y); }
      function sig(m, eni, katta, kichik, uslub, f) { var n = katta; do { x.font = uslub + n + "px " + f; n -= 2; } while (x.measureText(m).width > eni && n >= kichik); return x.font; }
      x.drawImage(z[0], 0, 0, 1754, 1240);
      t("Academy", 244, 174, "30px " + SANS, "#dbe4f5", "center");
      t(s.daraja + " daraja", 244, 765, "bold 60px " + SERIF, "#fff", "center");
      t(s.ball + " / " + s.max + " ball", 244, 846, "bold 36px " + SANS, "#fff", "center");
      t(s.foiz + "%", 244, 893, "28px " + SANS, "#dbe4f5", "center");
      t("Daraja sertifikati", 590, 158, "bold 86px " + SERIF, INK);
      t("Matematika, " + s.sinf + "-sinf dasturi", 590, 220, "bold 38px " + SANS, R[0]);
      t("Sertifikat egasi", 590, 314, "25px " + SANS, DIM);
      t(s.ism, 590, 388, sig(s.ism, 1064, 74, 34, "bold ", SERIF), INK);
      x.fillStyle = R[1]; x.fillRect(590, 419, 1064, 3);
      t("Nazorat ostida o'tkazilgan daraja imtihonini topshirib, matematikadan", 590, 476, "28px " + SANS, INK);
      x.font = "bold 28px " + SANS; var w = x.measureText(s.daraja + " daraja").width; t(s.daraja + " daraja", 590, 518, "bold 28px " + SANS, INK); t(" oldi.", 590 + w, 518, "28px " + SANS, INK);
      s.yon.forEach(function (y, i) {
        var Y = 594 + i * 47;
        t(y[0], 590, Y, "25px " + SANS, INK); t(y[1] + " / " + y[2], 1654, Y, "bold 25px " + SANS, INK, "right");
        x.fillStyle = R[2]; x.fillRect(990, Y - 16, 534, 14); x.fillStyle = R[0]; x.fillRect(990, Y - 16, 534 * y[1] / y[2], 14);
      });
      t("Imtihon sanasi", 590, 998, "20px " + SANS, DIM); t(s.sana, 590, 1027, "bold 26px " + SANS, INK);
      t("Sertifikat raqami", 590, 1064, "20px " + SANS, DIM); t(s.no, 590, 1093, "bold 26px " + SANS, INK);
      x.fillStyle = INK; x.fillRect(965, 1034, 330, 2);
      t("O'qituvchi", 965, 1064, "20px " + SANS, DIM); t(s.ustoz, 965, 1093, sig(s.ustoz, 400, 26, 16, "bold ", SANS), INK);
      // QR: butun modulga yaxlitlangan, chetida bo'sh joy bor — telefon oson o'qiydi
      var q = window.qrcode(0, "L"); q.addData(havola); q.make();
      var n = q.getModuleCount(), m = Math.max(3, Math.floor(330 / (n + 8))), S = m * (n + 8), QX = 1654 - S + 4 * m, QY = 1070 - S + 4 * m;
      x.fillStyle = "#fff"; x.fillRect(QX - 4 * m, QY - 4 * m, S, S); x.fillStyle = INK;
      for (var r = 0; r < n; r++) for (var k = 0; k < n; k++) if (q.isDark(r, k)) x.fillRect(QX + k * m, QY + r * m, m, m);
      t("Haqiqiyligini tekshirish", QX + n * m / 2, 1093, "20px " + SANS, DIM, "center");
      t("Kuvonch Academy ichki daraja sertifikati. Davlat namunasidagi hujjat emas.", 590, 1190, "20px " + SANS, DIM);
      if (s.bekor || s.namuna) { x.save(); x.translate(1122, 640); x.rotate(-0.35); x.globalAlpha = 0.22; t(s.bekor ? "BEKOR QILINGAN" : "NAMUNA", 0, 0, "bold 130px " + SANS, "#b3261e", "center"); x.restore(); }
      return c;
    });
  }
  window.kaDarajaSert = { chiz: chiz };
})();
