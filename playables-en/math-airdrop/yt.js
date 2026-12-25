/* YouTube Playables bridge: cloud save, pause/resume, mute, scores, ready signals.
   Nothing is written to browser storage. Outside YouTube progress lives in memory only. */
(function () {
  "use strict";
  var yt = window.ytgame, inYT = !!(yt && yt.IN_PLAYABLES_ENV);
  var store = {}, canSave = false, booted = false, paused = false, audio = true, dirty = false, saveT = 0, sent = 0, ctxs = [];
  var nSet = window.setTimeout.bind(window), nClr = window.clearTimeout.bind(window), nRaf = window.requestAnimationFrame.bind(window);
  var nNow = performance.now.bind(performance), lost = 0, pausedAt = 0;
  function vnow() { return (paused ? pausedAt : nNow()) - lost; }
  try { performance.now = vnow; } catch (e) {}

  /* ---- pausable timers and animation frames ---- */
  var timers = {}, seq = 1, rafQ = [];
  function arm(t) {
    t.at = nNow();
    t.n = nSet(function () {
      if (paused) { t.left = 0; t.n = 0; return; }
      if (t.every) { t.left = t.ms; arm(t); } else delete timers[t.id];
      t.f.apply(null, t.a);
    }, Math.max(0, t.left));
  }
  function add(f, ms, every, a) {
    var t = { id: seq++, f: f, ms: Math.max(every ? 4 : 0, +ms || 0), every: every, a: a, n: 0 };
    t.left = t.ms; timers[t.id] = t; if (!paused) arm(t); return t.id;
  }
  function clear(id) { var t = timers[id]; if (t) { nClr(t.n); delete timers[id]; } }
  window.setTimeout = function (f, ms) { return add(f, ms, false, [].slice.call(arguments, 2)); };
  window.setInterval = function (f, ms) { return add(f, ms, true, [].slice.call(arguments, 2)); };
  window.clearTimeout = window.clearInterval = clear;
  window.requestAnimationFrame = function (f) {
    if (paused) { rafQ.push(f); return 0; }
    return nRaf(function (ts) { if (paused) rafQ.push(f); else f(ts - lost); });
  };

  /* ---- audio ---- */
  function canSound() { return audio && !paused; }
  function syncAudio() {
    ctxs.forEach(function (c) { try { if (canSound()) c.__resume(); else c.suspend(); } catch (e) {} });
  }
  function audioCtx() {
    var c = new (window.AudioContext || window.webkitAudioContext)(), r = c.resume.bind(c);
    c.__resume = r;
    c.resume = function () { return canSound() ? r() : Promise.resolve(); };
    ctxs.push(c); if (!canSound()) { try { c.suspend(); } catch (e) {} }
    return c;
  }

  /* ---- pause / resume ---- */
  var held = [];
  function guard(f) { return function () { var a = arguments, s = this; if (paused) held.push(function () { f.apply(s, a); }); else f.apply(s, a); }; }
  function pause() {
    if (paused) return;
    pausedAt = nNow(); paused = true;
    Object.keys(timers).forEach(function (id) { var t = timers[id]; if (t.n) { nClr(t.n); t.n = 0; t.left = Math.max(0, t.left - (pausedAt - t.at)); } });
    document.documentElement.classList.add("yt-paused");
    syncAudio(); flush();
  }
  function resume() {
    if (!paused) return;
    lost += nNow() - pausedAt; paused = false;
    document.documentElement.classList.remove("yt-paused");
    Object.keys(timers).forEach(function (id) { arm(timers[id]); });
    var q = rafQ, h = held; rafQ = []; held = [];
    q.forEach(function (f) { window.requestAnimationFrame(f); });
    h.forEach(function (f) { f(); });
    syncAudio();
  }
  ["pointerdown", "pointermove", "pointerup", "mousedown", "mouseup", "click", "touchstart", "touchmove", "touchend", "keydown", "keyup", "change", "wheel"].forEach(function (n) {
    window.addEventListener(n, function (e) { if (paused) e.stopImmediatePropagation(); }, true);
  });
  var css = document.createElement("style");
  css.textContent = ".yt-paused *,.yt-paused *::before,.yt-paused *::after{animation-play-state:paused!important}#ytLoad{position:fixed;top:0;right:0;bottom:0;left:0;z-index:99999;display:flex;align-items:center;justify-content:center;background:#0b1220;color:#eef2ff;font:700 20px system-ui,sans-serif}button,a,input,label,summary{touch-action:manipulation}";
  document.head.appendChild(css);

  /* ---- cloud save ---- */
  function flush() {
    if (saveT) { nClr(saveT); saveT = 0; }
    if (!dirty || !canSave) return;
    dirty = false;
    try { Promise.resolve(yt.game.saveData(JSON.stringify({ v: 1, d: store }))).catch(function () { dirty = true; warn(); }); } catch (e) { dirty = true; warn(); }
  }
  function warn() { try { yt.health.logWarning(); } catch (e) {} }
  function touch() { dirty = true; if (canSave && !saveT) saveT = nSet(function () { saveT = 0; flush(); }, 1000); }

  /* ---- boot ---- */
  var cb = null, loaded = false;
  function start() {
    if (booted || !loaded || !cb) return;
    booted = true;
    try { cb(); } catch (e) { try { yt.health.logError(); } catch (x) {} throw e; }
    var l = document.getElementById("ytLoad"); if (l) l.parentNode.removeChild(l);
    nRaf(function () { nRaf(function () { if (inYT) try { yt.game.gameReady(); } catch (e) {} }); });
  }
  function go() { loaded = true; start(); }
  if (inYT) {
    try { audio = yt.system.isAudioEnabled(); } catch (e) {}
    try { yt.system.onAudioEnabledChange(function (on) { audio = !!on; syncAudio(); }); } catch (e) {}
    try { yt.system.onPause(pause); yt.system.onResume(resume); } catch (e) {}
    nRaf(function () { try { yt.game.firstFrameReady(); } catch (e) {} });
    try {
      yt.game.loadData().then(function (s) {
        canSave = true;
        try { var o = s ? JSON.parse(s) : null; if (o && o.d && typeof o.d === "object") store = o.d; } catch (e) { store = {}; }
        go();
      }, function () { warn(); go(); });
    } catch (e) { warn(); go(); }
  } else go();

  window.YTS = {
    getItem: function (k) { return Object.prototype.hasOwnProperty.call(store, k) ? store[k] : null; },
    setItem: function (k, v) { v = String(v); if (store[k] !== v) { store[k] = v; touch(); } },
    boot: function (f) { cb = f; start(); },
    canSound: canSound, audioCtx: audioCtx, guard: guard,
    score: function (n) { n = Math.floor(n); if (inYT && n > sent) { sent = n; flush(); try { yt.engagement.sendScore({ value: n }); } catch (e) {} } }
  };
})();
