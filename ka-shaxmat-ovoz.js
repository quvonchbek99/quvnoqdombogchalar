/* Kuvonch Academy — shaxmatni ovoz bilan o'ynash.
   «e2 e4», «ot f3», «farzin h5», «rokirovka», «orqaga», «maslahat» ... (o'zbek, rus, ingliz).
   Kompyuter yurishlarini ovoz bilan aytib beradi. Yozib yurish ham mumkin: e2e4, Nf3. */
(function () {
"use strict";
function $(s) { return document.querySelector(s); }
var S = window.__shaxmat; if (!S) return;
var REC = window.SpeechRecognition || window.webkitSpeechRecognition;
var LSK = "ka.shaxmat.ovoz";
var cfg = (function () { try { return JSON.parse(localStorage.getItem(LSK)) || {}; } catch (e) { return {}; } })();
if (!cfg.lang) cfg.lang = "uz-UZ";
if (cfg.say == null) cfg.say = true;
function saveCfg() { try { localStorage.setItem(LSK, JSON.stringify(cfg)); } catch (e) {} }
function toast(msg) { var t = $("#toast"); if (!t) return; t.textContent = msg; t.classList.add("on"); clearTimeout(toast.t); toast.t = setTimeout(function () { t.classList.remove("on"); }, 2600); }

/* ---------------- uslub ---------------- */
var css = document.createElement("style");
css.textContent =
".vc{display:flex;flex-direction:column;gap:10px}" +
".vc .vrow{display:flex;gap:8px;align-items:stretch}" +
".vc .vrow .btn{flex:1}" +
".vc select{min-height:44px;border-radius:12px;border:1px solid var(--border);background:var(--bg-soft);color:var(--text);font:700 13.5px Manrope,sans-serif;padding:0 8px}" +
".vc #vMic.on{background:linear-gradient(135deg,#ff6b81,#ff9f5a);color:#1a0508;animation:vpulse 1.4s infinite}" +
"@keyframes vpulse{0%{box-shadow:0 0 0 0 rgba(255,107,129,.55)}70%{box-shadow:0 0 0 12px rgba(255,107,129,0)}100%{box-shadow:0 0 0 0 rgba(255,107,129,0)}}" +
".vc .vtx{min-height:22px;font-size:13.5px;color:var(--dim)}" +
".vc .vtx b{color:var(--text)}" +
".vc .vtx.ok b{color:var(--accent)}.vc .vtx.bad b{color:var(--bad)}" +
".vc form{display:flex;gap:8px}" +
".vc input[type=text]{flex:1;min-width:0;min-height:42px;border-radius:11px;border:1px solid var(--border);background:var(--bg-soft);color:var(--text);font:600 14px Manrope,sans-serif;padding:0 12px}" +
".vc form .btn{min-height:42px;flex:none;padding:0 14px}" +
".vc .switch{padding:0;font-size:13px}" +
".vc details summary{cursor:pointer;font-size:13px;color:var(--accent);font-weight:700}" +
".vc details p{margin:6px 0;font-size:13px;color:#d6def2}" +
"@media (prefers-reduced-motion:reduce){.vc #vMic.on{animation:none}}";
document.head.appendChild(css);

/* ---------------- karta ---------------- */
var MIC = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>';
var card = document.createElement("div");
card.className = "card vc"; card.id = "vCard";
card.innerHTML =
  '<h3 style="margin:0"><span>Ovozli o\'yin</span></h3>' +
  '<div class="vrow"><button class="btn primary" id="vMic" type="button">' + MIC + '<span>Ovoz bilan yurish</span></button>' +
  '<select id="vLang" aria-label="Til"><option value="uz-UZ">O\'zbekcha</option><option value="ru-RU">Русский</option><option value="en-US">English</option></select></div>' +
  '<div class="vtx" id="vTx" aria-live="polite">Masalan: «<b>e2 e4</b>», «<b>ot f3</b>», «<b>rokirovka</b>», «<b>orqaga</b>»</div>' +
  '<form id="vForm" autocomplete="off"><input type="text" id="vIn" placeholder="Yoki yozing: e2e4, Nf3, ot f3" aria-label="Yurishni yozing"><button class="btn" type="submit">Yurish</button></form>' +
  '<label class="switch"><input type="checkbox" id="vSay"> Kompyuter yurishini ovoz bilan aytsin</label>' +
  '<details><summary>Qanday aytiladi?</summary>' +
  '<p><b>Katak:</b> harf + raqam — «e to\'rt», «ef uch», «e2», «аш пять». <b>Ikki katak:</b> «e2 e4» yoki «e2 dan e4 ga».</p>' +
  '<p><b>Dona + katak:</b> «ot f3», «fil c4», «rux d1», «farzin h5», «shoh e2», «piyoda d4». Bir xil dona ikkita bo\'lsa, qaysi katakdan yurishini ham ayting: «g1 f3».</p>' +
  '<p><b>Rokirovka</b> (qisqa) yoki <b>uzun rokirovka</b>. Piyoda aylanganda: «e8 farzin».</p>' +
  '<p><b>Buyruqlar:</b> «orqaga», «maslahat», «burish», «yangi o\'yin», «taslim».</p></details>';

function placeCard() {
  var puz = $("#tabGame").hidden;
  var host = puz ? $("#tabPuz .panel") : $("#tabGame .panel");
  var after = puz ? $("#tabPuz .pctrls") : $("#tabGame .ctrls");
  if (after && after.parentNode === host) host.insertBefore(card, after.nextSibling); else host.appendChild(card);
}
placeCard();
new MutationObserver(placeCard).observe($("#tabGame"), { attributes: true, attributeFilter: ["hidden"] });

var micBtn = $("#vMic"), tx = $("#vTx"), langSel = $("#vLang"), sayBox = $("#vSay");
langSel.value = cfg.lang; sayBox.checked = !!cfg.say;
function show(kind, html) { tx.className = "vtx " + (kind || ""); tx.innerHTML = html; }
function escH(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

/* ---------------- matnni tushunish ---------------- */
var CYR = { "а": "a", "б": "b", "ц": "c", "с": "c", "д": "d", "е": "e", "э": "e", "ё": "e", "ф": "f", "г": "g", "ж": "g", "х": "h" };
var LETTER = {
  a: "a", ey: "a", ei: "a", "а": "a",
  b: "b", be: "b", bi: "b", bee: "b", "б": "b", "бэ": "b", "бе": "b",
  c: "c", se: "c", si: "c", see: "c", sea: "c", ts: "c", tse: "c", "ц": "c", "цэ": "c", "це": "c", "с": "c", "си": "c",
  d: "d", de: "d", di: "d", dee: "d", "д": "d", "дэ": "d", "де": "d",
  e: "e", ye: "e", ee: "e", "е": "e", "э": "e", "и": "e",
  f: "f", ef: "f", eff: "f", "ф": "f", "эф": "f",
  g: "g", ge: "g", je: "g", gee: "g", "г": "g", "гэ": "g", "ге": "g", "же": "g", "жэ": "g",
  h: "h", ash: "h", ha: "h", aitch: "h", eitch: "h", "х": "h", "аш": "h", "ха": "h", "эйч": "h"
};
var NUM = {
  "1": 1, bir: 1, "один": 1, "раз": 1, one: 1, won: 1, first: 1,
  "2": 2, ikki: 2, "два": 2, "две": 2, two: 2, too: 2, second: 2,
  "3": 3, uch: 3, "три": 3, three: 3, tree: 3, third: 3,
  "4": 4, "to'rt": 4, tort: 4, turt: 4, "тўрт": 4, "четыре": 4, four: 4, "for": 4, fore: 4,
  "5": 5, besh: 5, "пять": 5, five: 5,
  "6": 6, olti: 6, "шесть": 6, six: 6, sex: 6,
  "7": 7, yetti: 7, etti: 7, "семь": 7, seven: 7,
  "8": 8, sakkiz: 8, "восемь": 8, eight: 8, ate: 8
};
var PIECES = [
  ["q", /^(farzin|vazir|malika|ферз|королев|queen)/],
  ["k", /^(shoh|shox|qirol|korol|король|короля|king)/],
  ["r", /^(rux|ruh|ruk|tura|ладь|лодь|rook|rock|ruks)/],
  ["b", /^(fil|слон|bishop)/],
  ["n", /^(ot|oti|otni|otim|otga|otdan|otni|конь|коня|кон|knight|night|horse)$/],
  ["p", /^(piyoda|peshka|пешк|pawn|pond)/]
];
// o'zbekcha qo'shimchalarni olib tashlash: «f3ga», «e2dan», «oltiga», «to'rtdan»
function stripSuffix(w) { return w.replace(/(dagi|dan|ga|ka|qa|ni|da|ning)$/, ""); }
function pieceOf(w) { for (var i = 0; i < PIECES.length; i++) if (PIECES[i][1].test(w)) return PIECES[i][0]; return null; }
function numOf(w) { if (NUM[w] != null) return NUM[w]; var s = stripSuffix(w); return NUM[s] != null ? NUM[s] : null; }
function letterOf(w) { if (LETTER[w]) return LETTER[w]; return null; }

function parse(text) {
  var raw = String(text || "").toLowerCase().replace(/[ʻʼ`’‘]/g, "'").trim();
  var r = { text: raw, squares: [], pieces: [], castle: null, cmd: null };
  if (!raw) return r;
  if (/(uzun|katta|длинн|long|queen ?side|o-o-o|0-0-0)/.test(raw) && /(rokirov|рокиров|castl|o-o|0-0)/.test(raw)) r.castle = "q";
  else if (/(rokirov|рокиров|castl|o-o|0-0)/.test(raw)) r.castle = "k";
  // ixcham kataklar: «e2e4», «е2», «f3ga», «e2-e4»
  var words = raw.replace(/[.,!?;:()«»"]/g, " ").split(/\s+/).filter(Boolean);
  var toks = [];
  words.forEach(function (w) {
    var lat = w.replace(/[абцсдеэёфгжх](?=[1-8])/g, function (c) { return CYR[c]; });
    var m = lat.match(/[a-h][1-8]/g);
    if (m && /^([a-h][1-8][-x:]?)+[a-z']*$/.test(lat)) { m.forEach(function (sq) { toks.push({ sq: sq }); }); return; }
    var p = pieceOf(w); if (p) { toks.push({ piece: p }); return; }
    var n = numOf(w); if (n != null) { toks.push({ num: n }); return; }
    var l = letterOf(w) || letterOf(stripSuffix(w)); if (l) { toks.push({ letter: l }); return; }
    var dg = w.match(/^([1-8])/); if (dg) { toks.push({ num: +dg[1] }); return; }
    toks.push({ word: w });
  });
  for (var i = 0; i < toks.length; i++) {
    var t = toks[i];
    if (t.sq) { r.squares.push(t.sq); t.used = true; }
    else if (t.letter && toks[i + 1] && toks[i + 1].num != null) { r.squares.push(t.letter + toks[i + 1].num); t.used = toks[i + 1].used = true; i++; }
    else if (t.piece) r.pieces.push({ p: t.piece, at: r.squares.length });
  }
  if (!r.squares.length && !r.castle) {
    if (/(orqaga|qaytar|bekor|отмен|назад|undo|take ?back|go ?back)/.test(raw)) r.cmd = "undo";
    else if (/(maslahat|yordam|подсказ|hint|help)/.test(raw)) r.cmd = "hint";
    else if (/(yangi|новая|new game)/.test(raw)) r.cmd = "new";
    else if (/(taslim|сдаюсь|сдаться|resign|give up)/.test(raw)) r.cmd = "resign";
    else if (/(burish|bur|aylantir|перевер|flip|rotate)/.test(raw)) r.cmd = "flip";
  }
  return r;
}

/* ---------------- yurishni topish ---------------- */
function ctx() {
  var game = !$("#tabGame").hidden;
  return game ? { game: true, chess: S.G.chess, board: S.gb() } : { game: false, chess: S.P.chess, board: S.pb() };
}
function canPlay(c) {
  if (!c.chess) return "Jumboq hali yuklanmadi";
  if (c.game) {
    var G = S.G;
    if (G.over) return "O'yin tugagan — «yangi o'yin» deng";
    if (G.thinking) return "Kompyuter o'ylayapti…";
    if (G.mode === "ai" && G.chess.turn() !== G.human) return "Hozir sizning navbatingiz emas";
  } else {
    if (S.P.busy) return "Biroz kuting…";
    if (S.P.done) return "Jumboq yechildi — keyingisiga o'ting";
  }
  return null;
}
var PNAME = { uz: { p: "piyoda", n: "ot", b: "fil", r: "rux", q: "farzin", k: "shoh" } };
function findMove(chess, r) {
  var legal = chess.moves({ verbose: true }), c;
  if (r.castle) {
    c = legal.filter(function (m) { return m.flags.indexOf(r.castle) >= 0; });
    if (!c.length) c = legal.filter(function (m) { return /[kq]/.test(m.flags); });
    return c.length === 1 ? { move: c[0] } : { err: c.length ? "Qaysi rokirovka? «qisqa» yoki «uzun» deng" : "Hozir rokirovka mumkin emas" };
  }
  if (!r.squares.length) return { err: null };
  var sq = r.squares, mover = null, promo = null;
  r.pieces.forEach(function (x) { if (x.at === 0 && !mover) mover = x.p; else if (x.at >= 1 && "qrbn".indexOf(x.p) >= 0) promo = x.p; });
  if (sq.length >= 2) {
    c = legal.filter(function (m) { return m.from === sq[0] && m.to === sq[1]; });
    if (!c.length) c = legal.filter(function (m) { return m.from === sq[sq.length - 2] && m.to === sq[sq.length - 1]; });
  } else {
    c = legal.filter(function (m) { return m.to === sq[0]; });
    if (mover) c = c.filter(function (m) { return m.piece === mover; });
    if (!mover && c.length > 1) { var pw = c.filter(function (m) { return m.piece === "p"; }); if (pw.length && pw.every(function (m) { return m.from === pw[0].from; })) c = pw; }
  }
  if (!c.length) return { err: "Bu yurish qoidaga to'g'ri kelmaydi: «" + sq.join(" → ") + "»" };
  var froms = {}; c.forEach(function (m) { froms[m.from] = 1; });
  var fl = Object.keys(froms);
  if (fl.length > 1) return { err: "Bir nechta dona yura oladi (" + fl.join(", ") + ") — qaysi katakdan ekanini ham ayting, masalan «" + fl[0] + " " + c[0].to + "»" };
  if (c[0].promotion) {
    var pr = promo || (mover && mover !== "p" ? mover : "q");
    var pm = c.filter(function (m) { return m.promotion === pr; })[0] || c[0];
    return { move: pm, promo: pr };
  }
  return { move: c[0] };
}
function fromSAN(chess, s) {
  var legal = chess.moves({ verbose: true }), clean = function (x) { return x.replace(/[+#!?]/g, "").replace(/0/g, "O"); };
  var t = clean(s.trim());
  var m = legal.filter(function (x) { return clean(x.san) === t; });
  if (!m.length) m = legal.filter(function (x) { return clean(x.san).toLowerCase() === t.toLowerCase(); });
  return m.length === 1 ? m[0] : null;
}

/* ---------------- bajarish ---------------- */
function runCmd(cmd) {
  var id = { undo: "#bUndo", hint: "#bHint", "new": "#bNew", resign: "#bResign", flip: "#bFlip" }[cmd];
  if (!$("#tabGame").hidden) {
    var b = $(id); if (!b || b.disabled) { show("bad", "Hozir <b>" + escH(b ? b.textContent.trim() : cmd) + "</b> mumkin emas"); return true; }
    b.click(); show("ok", "Buyruq: <b>" + escH(b.textContent.replace(/\d+$/, "").trim()) + "</b>"); return true;
  }
  var map = { undo: "#pRetry", hint: "#pSol", "new": "#pNext" }; var pb = map[cmd] && $(map[cmd]);
  if (pb) { pb.click(); show("ok", "Buyruq: <b>" + escH(pb.textContent.trim()) + "</b>"); return true; }
  return false;
}
function tryText(alts) {
  var c = ctx(), lastErr = null, first = null;
  for (var i = 0; i < alts.length; i++) {
    var r = parse(alts[i]); if (!first) first = r;
    if (r.cmd) { runCmd(r.cmd); return true; }
    if (!r.squares.length && !r.castle) { var sm = c.chess && fromSAN(c.chess, alts[i]); if (sm) { r = { squares: [sm.from, sm.to], pieces: [], move: sm }; } else continue; }
    var why = canPlay(c); if (why) { show("bad", escH(why)); return false; }
    var f = r.move ? { move: r.move } : findMove(c.chess, r);
    if (f.move) {
      var mv = f.move;
      c.board.select(null);
      c.board.commit(mv.from, mv.to, f.promo || mv.promotion);
      show("ok", "Yurildi: <b>" + escH(mv.san) + "</b> <span style=\"opacity:.7\">(«" + escH(alts[i]) + "»)</span>");
      return true;
    }
    if (f.err && !lastErr) lastErr = f.err;
  }
  if (lastErr) { show("bad", escH(lastErr)); speak(lastErr.replace(/«.*?»/g, "").replace(/\(.*?\)/g, "")); }
  else show("bad", "Tushunmadim: «<b>" + escH(alts[0] || "") + "</b>». Katakni ayting, masalan «e2 e4» yoki «ot f3»");
  return false;
}

/* ---------------- nutqni tanish ---------------- */
var rec = null, listening = false, muteUntil = 0;
function setMic(on) {
  listening = on; micBtn.classList.toggle("on", on);
  micBtn.querySelector("span").textContent = on ? "Tinglayapman… (to'xtatish)" : "Ovoz bilan yurish";
  micBtn.setAttribute("aria-pressed", on ? "true" : "false");
}
function startRec() {
  if (!REC) return;
  try { if (rec) { rec.onend = null; rec.abort(); } } catch (e) {}
  rec = new REC();
  rec.lang = cfg.lang; rec.continuous = true; rec.interimResults = true; rec.maxAlternatives = 5;
  rec.onresult = function (e) {
    for (var i = e.resultIndex; i < e.results.length; i++) {
      var res = e.results[i];
      if (Date.now() < muteUntil) continue;
      if (!res.isFinal) { show("", "Eshitilmoqda: <b>" + escH(res[0].transcript) + "</b>"); continue; }
      var alts = []; for (var j = 0; j < res.length; j++) alts.push(res[j].transcript);
      tryText(alts);
    }
  };
  rec.onerror = function (e) {
    if (e.error === "not-allowed" || e.error === "service-not-allowed") { setMic(false); show("bad", "Mikrofonga ruxsat berilmadi — brauzer manzil satridagi 🔒 belgisidan mikrofonni yoqing"); }
    else if (e.error === "language-not-supported") { setMic(false); show("bad", "Bu brauzer tanlangan tilni tanimaydi — boshqa tilni tanlang"); }
    else if (e.error === "network") show("bad", "Ovozni tanish uchun internet kerak");
  };
  rec.onend = function () { if (listening) setTimeout(function () { if (listening) { try { rec.start(); } catch (e) { startRec(); } } }, 250); };
  try { rec.start(); setMic(true); show("", "Gapiring: masalan «<b>e2 e4</b>» yoki «<b>ot f3</b>»"); } catch (e) { setMic(false); }
}
function stopRec() { setMic(false); try { if (rec) { rec.onend = null; rec.stop(); } } catch (e) {} show("", "Ovoz o'chirildi. Yana bosing yoki pastga yozing."); }

if (!REC) {
  micBtn.disabled = true; langSel.disabled = true;
  show("bad", "Bu brauzer ovozni tanimaydi — <b>Chrome</b>, <b>Yandex</b> yoki <b>Edge</b>da oching. Hozircha pastga yozib yuring.");
} else {
  micBtn.onclick = function () { if (listening) stopRec(); else startRec(); };
}
langSel.onchange = function () { cfg.lang = langSel.value; saveCfg(); if (listening) startRec(); };
sayBox.onchange = function () { cfg.say = sayBox.checked; saveCfg(); if (cfg.say) speak(L().on); };
$("#vForm").onsubmit = function (e) { e.preventDefault(); var v = $("#vIn").value; if (!v.trim()) return; if (tryText([v])) $("#vIn").value = ""; };

/* ---------------- kompyuter yurishini aytish ---------------- */
var LX = {
  uz: { P: { p: "Piyoda", n: "Ot", b: "Fil", r: "Rux", q: "Farzin", k: "Shoh" }, L: { a: "a", b: "be", c: "se", d: "de", e: "e", f: "ef", g: "ge", h: "ash" },
        N: ["", "bir", "ikki", "uch", "to'rt", "besh", "olti", "yetti", "sakkiz"], take: "oldi", check: "Shax!", mate: "Mat!", ck: "Qisqa rokirovka", cq: "Uzun rokirovka", promo: "aylandi", on: "Kompyuter yurishlarini aytib boraman" },
  ru: { P: { p: "Пешка", n: "Конь", b: "Слон", r: "Ладья", q: "Ферзь", k: "Король" }, L: { a: "а", b: "бэ", c: "цэ", d: "дэ", e: "е", f: "эф", g: "жэ", h: "аш" },
        N: ["", "один", "два", "три", "четыре", "пять", "шесть", "семь", "восемь"], take: "берёт", check: "Шах!", mate: "Мат!", ck: "Короткая рокировка", cq: "Длинная рокировка", promo: "превращение", on: "Буду называть ходы компьютера" },
  en: { P: { p: "Pawn", n: "Knight", b: "Bishop", r: "Rook", q: "Queen", k: "King" }, L: { a: "a", b: "b", c: "c", d: "d", e: "e", f: "f", g: "g", h: "h" },
        N: ["", "one", "two", "three", "four", "five", "six", "seven", "eight"], take: "takes", check: "Check!", mate: "Checkmate!", ck: "Castles short", cq: "Castles long", promo: "promotes", on: "I will announce the computer's moves" }
};
function L() { return LX[cfg.lang.slice(0, 2)] || LX.uz; }
function sqWord(s) { var l = L(); return l.L[s[0]] + " " + l.N[+s[1]]; }
function moveWords(m, chess) {
  var l = L(), t;
  if (m.flags.indexOf("k") >= 0) t = l.ck;
  else if (m.flags.indexOf("q") >= 0) t = l.cq;
  else {
    t = l.P[m.piece] + " " + sqWord(m.from) + ", " + sqWord(m.to);
    if (m.captured) t += ", " + l.take + " " + l.P[m.captured].toLowerCase();
    if (m.promotion) t += ", " + l.promo + ": " + l.P[m.promotion].toLowerCase();
  }
  if (chess.in_checkmate()) t += ". " + l.mate; else if (chess.in_check()) t += ". " + l.check;
  return t;
}
var voices = [];
function loadVoices() { try { voices = speechSynthesis.getVoices() || []; } catch (e) { voices = []; } }
if (window.speechSynthesis) { loadVoices(); try { speechSynthesis.onvoiceschanged = loadVoices; } catch (e) {} }
function speak(text) {
  if (!cfg.say || !window.speechSynthesis || !text) return;
  try {
    var lang = cfg.lang, pre = lang.slice(0, 2);
    var v = voices.filter(function (x) { return x.lang && x.lang.toLowerCase().indexOf(pre) === 0; });
    var u = new SpeechSynthesisUtterance(text);
    u.lang = lang; u.rate = 0.95;
    if (v.length) u.voice = v.filter(function (x) { return /google|natural|online/i.test(x.name); })[0] || v[0];
    muteUntil = Date.now() + 1500 + text.length * 90;
    u.onend = function () { muteUntil = Date.now() + 500; };
    speechSynthesis.cancel(); speechSynthesis.speak(u);
  } catch (e) {}
}
var seen = S.G.hist.length;
setInterval(function () {
  var G = S.G, n = G.hist.length;
  if (n === seen) return;
  var grew = n > seen; seen = n;
  if (!grew) return;
  var m = G.hist[n - 1];
  if (G.mode === "ai" && m.color !== G.human) speak(moveWords(m, G.chess));
  else if (G.mode === "2p" && listening) speak(moveWords(m, G.chess));
}, 250);
})();
