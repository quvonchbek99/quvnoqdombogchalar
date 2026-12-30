/*! Kuvonch Academy — bosh sahifa "quyosh va oy" sahnasi (2026-12-30; avval π-prizma edi)
 *  Matn o'rtada; chapda quyosh, o'ngda oy. Har biri o'z tomonidagi bo'lim eshiklariga rangli nur yuboradi:
 *  kunduzi ham, kechasi ham o'rganish mumkin. Sichqoncha / barmoq qaysi nurga tegsa, o'sha eshik yonadi.
 *  Tashqaridan: window.kaNur.flare()  — nurni bir lahzaga kuchaytiradi (intro, salomlashuv).
 *  Unumdorlik: sahna ko'rinmasa yoki tab yashirin bo'lsa chizish to'xtaydi; "kamroq harakat" sozlamasida statik.
 */
(function () {
  "use strict";
  var stage = document.getElementById("sahna"), cv = document.getElementById("nur");
  if (!stage || !cv || !cv.getContext) return;
  var ctx = cv.getContext("2d");
  if (!ctx) return;
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var COLORS = ["53,240,196", "162,123,255", "255,94,142", "255,194,61"];
  var doors = Array.prototype.slice.call(document.querySelectorAll("#eshiklar .door[data-nur]"));
  var copy = stage.querySelector(".hero-copy");

  var W = 0, H = 0, dpr = 1, R = 50, T = [], small = false;
  var SUN = { x: 0, y: 0, hx: 0, hy: 0 }, MOON = { x: 0, y: 0, hx: 0, hy: 0 }, ptr = { x: 0, y: 0 }, pointerOn = false, lastPointer = 0;
  var hoverIdx = -1, litIdx = -1, flareT = 0, ringT = 1, running = false, visible = true, raf = 0, frameN = 0, t0 = performance.now();
  var motes = [], STARS = [[-1.5, -0.9, 0.13], [0.2, -1.65, 0.1], [-1.75, 0.35, 0.09], [-0.9, 1.35, 0.12], [1.3, -1.2, 0.08]];

  function measure() {
    var sr = stage.getBoundingClientRect();
    W = Math.max(1, sr.width); H = Math.max(1, sr.height);
    small = W < 980;
    dpr = Math.min(window.devicePixelRatio || 1, W < 560 ? 1 : small ? 1.5 : 2); // telefonda yumshoq nur uchun 1x yetarli — 2 barobar tez
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    var cr = (copy || stage).getBoundingClientRect(), top = cr.top - sr.top, bot = cr.bottom - sr.top;
    if (small) { // tor ekran: matn ostidagi bo'sh joyda, ikki chetda
      R = W < 560 ? 30 : 40;
      SUN.hx = Math.max(R * 1.5, W * 0.15); SUN.hy = bot - R * 2.1;
    } else {     // keng ekran: matnning ikki yonida
      var side = Math.max(120, (W - Math.min(cr.width, 860)) / 2);
      R = Math.max(40, Math.min(74, side * 0.27));
      SUN.hx = Math.max(R * 1.75, side * 0.55); SUN.hy = top + Math.max(120, (bot - top) * 0.3);
    }
    MOON.hx = W - SUN.hx; MOON.hy = SUN.hy;
    T = doors.map(function (d) {
      var r = d.getBoundingClientRect();
      return { x: r.left - sr.left + r.width / 2, y: r.top - sr.top + 1, w: r.width, src: r.left - sr.left + r.width / 2 < W / 2 ? SUN : MOON };
    });
    if (!SUN.x || reduce) { SUN.x = SUN.hx; SUN.y = SUN.hy; MOON.x = MOON.hx; MOON.y = MOON.hy; }
    if (!motes.length) for (var i = 0; i < (small ? 26 : 46); i++) motes.push({ r: (i % 4), t: Math.random(), s: 0.04 + Math.random() * 0.08, o: Math.random() * 6.28 });
  }
  // Manba o'z joyida sekin suzadi, ko'rsatkich tomonga ozgina og'adi
  function float(o, t, ph) {
    var gx = o.hx + (pointerOn ? (ptr.x - o.hx) * 0.03 : 0), gy = o.hy + (reduce ? 0 : Math.sin(t * 0.7 + ph) * R * 0.1) + (pointerOn ? (ptr.y - o.hy) * 0.03 : 0);
    var k = reduce ? 1 : 0.09; o.x += (gx - o.x) * k; o.y += (gy - o.y) * k;
  }
  // Ko'rsatkichdan nur o'qigacha masofa
  function toBeam(o, tx, ty) {
    var dx = tx - o.x, dy = ty - o.y, u = Math.max(0, Math.min(1, ((ptr.x - o.x) * dx + (ptr.y - o.y) * dy) / (dx * dx + dy * dy || 1)));
    return Math.hypot(ptr.x - o.x - dx * u, ptr.y - o.y - dy * u);
  }
  function glow(x, y, r, c, a) {
    var g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, "rgba(" + c + "," + a + ")"); g.addColorStop(1, "rgba(" + c + ",0)");
    ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  function drawSun(t, boost) {
    var x = SUN.x, y = SUN.y, n = 12;
    glow(x, y, R * 2.7, "255,196,64", Math.min(0.75, 0.42 * boost));
    ctx.save(); ctx.translate(x, y); ctx.rotate(t * 0.12);
    for (var i = 0; i < n; i++) {
      var l = R * (i % 2 ? 1.42 : 1.66) + (reduce ? 0 : Math.sin(t * 1.6 + i) * R * 0.04);
      ctx.beginPath(); ctx.moveTo(-R * 0.13, -R * 1.14); ctx.quadraticCurveTo(0, -R * 1.2, R * 0.13, -R * 1.14); ctx.lineTo(0, -l); ctx.closePath();
      ctx.fillStyle = i % 2 ? "#ffb53d" : "#ff9b2f"; ctx.fill(); ctx.rotate(Math.PI * 2 / n);
    }
    ctx.restore();
    var g = ctx.createRadialGradient(x - R * 0.35, y - R * 0.4, R * 0.1, x, y, R);
    g.addColorStop(0, "#fff3b8"); g.addColorStop(0.45, "#ffd14a"); g.addColorStop(1, "#ff9f2e");
    ctx.beginPath(); ctx.arc(x, y, R, 0, 6.2832); ctx.fillStyle = g; ctx.fill();
  }
  function drawMoon(t, boost) {
    var x = MOON.x, y = MOON.y, q = R * 1.12;
    glow(x, y, R * 2.7, "124,120,255", Math.min(0.65, 0.34 * boost));
    // hilol: tashqi yoy va ichki yoy uchlari bir nuqtada tutashadi
    var a = 0.95, tx = Math.cos(a) * q, ty = Math.sin(a) * q, off = q * 0.42, r2 = Math.hypot(tx - off, ty), b = Math.atan2(ty, tx - off);
    ctx.save(); ctx.translate(x, y); ctx.rotate(-0.42 + (reduce ? 0 : Math.sin(t * 0.5) * 0.04));
    ctx.beginPath(); ctx.arc(0, 0, q, a, -a, false); ctx.arc(off, 0, r2, -b, b, true); ctx.closePath();
    var g = ctx.createLinearGradient(-q, -q, q * 0.4, q);
    g.addColorStop(0, "#d9ddff"); g.addColorStop(0.5, "#a3a6fb"); g.addColorStop(1, "#6f5fe6");
    ctx.fillStyle = g; ctx.fill();
    ctx.clip(); ctx.fillStyle = "rgba(84,70,200,.2)";
    [[-0.78, -0.2, 0.13], [-0.7, 0.32, 0.09], [-0.42, 0.74, 0.1], [-0.5, -0.66, 0.08]].forEach(function (c) { ctx.beginPath(); ctx.arc(c[0] * q, c[1] * q, c[2] * q, 0, 6.2832); ctx.fill(); });
    ctx.restore();
    STARS.concat([[0.42, 0, 0.16]]).forEach(function (s, i) {
      var sx = x + s[0] * R, sy = y + s[1] * R, r = s[2] * R * 1.5 * (reduce ? 1 : 0.8 + 0.3 * Math.sin(t * 1.8 + i * 2)), m = r * 0.28;
      ctx.beginPath();
      for (var k = 0; k < 8; k++) { var an = k * Math.PI / 4, rr = k % 2 ? m : r; ctx.lineTo(sx + Math.cos(an) * rr, sy + Math.sin(an) * rr); }
      ctx.closePath(); ctx.fillStyle = i % 2 ? "#ffc23d" : "#8b7cf5"; ctx.fill();
    });
  }

  function beam(x1, y1, w1, x2, y2, w2, grad) {
    var dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L;
    ctx.beginPath();
    ctx.moveTo(x1 + nx * w1, y1 + ny * w1); ctx.lineTo(x2 + nx * w2, y2 + ny * w2);
    ctx.lineTo(x2 - nx * w2, y2 - ny * w2); ctx.lineTo(x1 - nx * w1, y1 - ny * w1);
    ctx.closePath(); ctx.fillStyle = grad; ctx.fill();
  }
  function lin(x1, y1, x2, y2, stops) {
    var g = ctx.createLinearGradient(x1, y1, x2, y2);
    for (var i = 0; i < stops.length; i++) g.addColorStop(stops[i][0], stops[i][1]);
    return g;
  }

  function draw(now) {
    var t = (now - t0) / 1000;
    if (!lastPointer || now - lastPointer > 2600) pointerOn = false;
    float(SUN, t, 0); float(MOON, t, 2.4);
    if (flareT > 0) flareT = Math.max(0, flareT - 0.012);
    if (ringT < 1) ringT = Math.min(1, ringT + 0.016);
    var boost = 1 + flareT * 1.4;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    ctx.globalCompositeOperation = "lighter";

    // 1) Quyosh chap, oy o'ng eshiklarga rangli nur yuboradi
    var best = -1, bestD = 1e9;
    for (var i = 0; i < T.length; i++) {
      var o = T[i].src, tx = T[i].x, ty = T[i].y, dist = pointerOn ? toBeam(o, tx, ty) : 1e9;
      if (dist < bestD) { bestD = dist; best = i; }
      var focus = hoverIdx >= 0 ? (hoverIdx === i ? 1.7 : 0.45) : (pointerOn ? 0.7 + Math.max(0, 1 - dist / 160) * 0.8 : 0.85);
      var shim = reduce ? 1 : 0.86 + 0.14 * Math.sin(t * 1.7 + i * 1.9);
      var a = Math.min(1, 0.34 * focus * shim * boost), c = COLORS[i % 4];
      var sx = o.x, sy = o.y;
      var wEnd = Math.max(26, T[i].w * (small ? 0.3 : 0.34));
      var e0 = Math.min(0.45, R * 0.95 / (Math.hypot(tx - sx, ty - sy) || 1)), e1 = Math.min(0.6, e0 + 0.14); // manba chetidan yumshoq boshlanadi
      beam(sx, sy, R * 0.3, tx, ty, wEnd, lin(sx, sy, tx, ty, [[0, "rgba(" + c + ",0)"], [e0, "rgba(" + c + ",0)"], [e1, "rgba(" + c + "," + (a * 0.8) + ")"], [1, "rgba(" + c + "," + (a * 0.95) + ")"]]));
      // ingichka yorqin o'zak
      ctx.strokeStyle = lin(sx, sy, tx, ty, [[0, "rgba(" + c + ",0)"], [e0, "rgba(" + c + ",0)"], [e1, "rgba(" + c + "," + Math.min(1, a * 1.5) + ")"], [1, "rgba(" + c + ",0)"]]);
      ctx.lineWidth = small ? 1.5 : 2; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(tx, ty); ctx.stroke();
      // eshik ustidagi yorug' dog'
      var gl = ctx.createRadialGradient(tx, ty, 0, tx, ty, wEnd * 1.4);
      gl.addColorStop(0, "rgba(" + c + "," + Math.min(1, a * 1.3) + ")"); gl.addColorStop(1, "rgba(" + c + ",0)");
      ctx.fillStyle = gl; ctx.fillRect(tx - wEnd * 1.4, ty - wEnd * 1.4, wEnd * 2.8, wEnd * 2.8);
    }

    // 2) Nur ichidagi chang zarralari
    if (!reduce) for (var m = 0; m < motes.length; m++) {
      var q = motes[m]; q.t += q.s / 60; if (q.t > 1) q.t -= 1;
      var tg = T[q.r]; if (!tg) continue;
      var x0 = tg.src.x, y0 = tg.src.y, x1 = tg.x, y1 = tg.y;
      var px = x0 + (x1 - x0) * q.t + Math.sin(t + q.o) * 8, py = y0 + (y1 - y0) * q.t + Math.cos(t * 0.8 + q.o) * 6;
      var al = 0.5 * Math.sin(q.t * Math.PI) * (0.6 + 0.4 * Math.sin(t * 3 + q.o));
      ctx.fillStyle = "rgba(" + COLORS[q.r] + "," + al + ")";
      ctx.beginPath(); ctx.arc(px, py, small ? 1.2 : 1.6, 0, 6.283); ctx.fill();
    }

    // 3) Quyosh va oy
    ctx.globalCompositeOperation = "source-over";
    drawSun(t, boost); drawMoon(t, boost);

    // 4) Flare halqasi (intro yoki salomlashuvdan keyin)
    if (ringT < 1) {
      ctx.lineWidth = 3 * (1 - ringT) + 0.5;
      [[SUN, "255,176,50"], [MOON, "128,112,240"]].forEach(function (q) {
        ctx.strokeStyle = "rgba(" + q[1] + "," + (0.6 * (1 - ringT)) + ")";
        ctx.beginPath(); ctx.arc(q[0].x, q[0].y, R * (0.8 + ringT * 4), 0, 6.283); ctx.stroke();
      });
    }
    ctx.globalCompositeOperation = "source-over";

    // nur to'g'ri tushgan eshik yonadi
    var want = (pointerOn && hoverIdx < 0 && bestD < 46) ? best : -1;
    if (want !== litIdx) { if (litIdx >= 0 && doors[litIdx]) doors[litIdx].classList.remove("lit"); litIdx = want; if (litIdx >= 0) doors[litIdx].classList.add("lit"); }
    if (++frameN % 45 === 0) remeasureIfMoved();
  }

  var lastSig = "";
  function remeasureIfMoved() {
    var r = doors[0] && doors[0].getBoundingClientRect(), s = stage.getBoundingClientRect();
    var sig = r ? [Math.round(r.top - s.top), Math.round(r.width), Math.round(s.width), Math.round(s.height)].join() : "";
    if (sig !== lastSig) { lastSig = sig; measure(); }
  }

  var lastDraw = 0;
  function loop(now) {
    raf = 0; if (!running) return;
    // tejamkor: nur barmoq/sichqonchaga ergashganda 60, o'zi suzganda 30 (telefonda 24) kadr/s
    var calm = now - lastPointer > 8000; // uzoq tegilmasa — sekin, tejamkor suzish
    var minDt = pointerOn || flareT > 0 || ringT < 1 ? 0 : calm ? (small ? 80 : 50) : small ? 41 : 32;
    if (now - lastDraw >= minDt) { lastDraw = now; draw(now); }
    raf = requestAnimationFrame(loop);
  }
  function start() { if (running || reduce) return; running = true; raf = requestAnimationFrame(loop); }
  function stop() { running = false; if (raf) cancelAnimationFrame(raf); raf = 0; }
  function sync() { if (visible && !document.hidden) start(); else stop(); }
  function once() { draw(performance.now()); }

  function setPointer(x, y) {
    var sr = stage.getBoundingClientRect();
    ptr.x = x - sr.left; ptr.y = y - sr.top; pointerOn = true; lastPointer = performance.now();
    if (reduce) once();
  }
  stage.addEventListener("pointermove", function (e) { if (e.pointerType !== "touch") setPointer(e.clientX, e.clientY); }, { passive: true });
  stage.addEventListener("touchmove", function (e) { var q = e.touches && e.touches[0]; if (q) setPointer(q.clientX, q.clientY); }, { passive: true });
  stage.addEventListener("touchstart", function (e) { var q = e.touches && e.touches[0]; if (q) setPointer(q.clientX, q.clientY); }, { passive: true });
  stage.addEventListener("pointerleave", function () { lastPointer = performance.now() - 2000; });
  doors.forEach(function (d, i) {
    d.addEventListener("pointerenter", function () { hoverIdx = i; if (reduce) once(); });
    d.addEventListener("pointerleave", function () { hoverIdx = -1; if (reduce) once(); });
    d.addEventListener("focus", function () { hoverIdx = i; if (reduce) once(); });
    d.addEventListener("blur", function () { hoverIdx = -1; if (reduce) once(); });
  });

  if ("IntersectionObserver" in window) new IntersectionObserver(function (es) { visible = es[0].isIntersecting; sync(); }, { rootMargin: "80px" }).observe(stage);
  document.addEventListener("visibilitychange", sync);
  var rt = 0;
  function onResize() { clearTimeout(rt); rt = setTimeout(function () { measure(); if (reduce) once(); }, 120); }
  if ("ResizeObserver" in window) new ResizeObserver(onResize).observe(stage); else addEventListener("resize", onResize);

  window.kaNur = {
    flare: function () { flareT = 1; ringT = 0; if (reduce) once(); }
  };

  measure();
  if (reduce) once(); else sync();
  // shrift yuklangach matn balandligi o'zgaradi — qayta o'lchaymiz
  if (document.fonts && document.fonts.load) document.fonts.load("800 100px Unbounded").then(function () { measure(); if (reduce) once(); }, function () {});
})();
