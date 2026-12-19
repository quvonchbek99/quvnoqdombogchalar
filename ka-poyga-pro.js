/*!
 * Kuvonch Academy — SPORT MASHINA POYGASI PRO (virtual-48)
 * ka-virtual.js dvigateliga kengaytma: sahifada ka-virtual.js dan OLDIN ulanadi.
 * Haqiqiy psevdo-3D trassa (burilishlar, tepaliklar), 5 xil muhit (shahar, tog', cho'l, qishloq, qish),
 * kun payti (kunduz/shom/tun — faralar), ob-havo (yomg'ir, tuman, qor), to'siq rejimlari
 * (oddiy, ochiq quduq va chuqurlar, tirbandlik, aralash), 3 xil kamera (orqadan, haydovchi kabinasi, kapot),
 * rul + gaz + tormoz pedallari, avtomat/mexanik uzatma, nazorat nuqtalari (+vaqt), matematik darvozalar.
 */
(function () {
  "use strict";
  var LS = "kav.poyga2";
  var OPT = { muhit: "shahar", payt: "kun", havo: "ochiq", buril: "orta", tepa: "bor", tosiq: "oddiy", kamera: "orqa", gaz: "avto", uzatma: "avto", mat: "ha", bilim: "ha" };
  try { var sv = JSON.parse(localStorage.getItem(LS) || "{}"); for (var k in sv) if (k in OPT) OPT[k] = sv[k]; } catch (e) {}
  function saveOpt() { try { localStorage.setItem(LS, JSON.stringify(OPT)); } catch (e) {} }

  var HOW = "Haqiqiy haydovchidek boshqaring: <b>ikki qo'l bilan havodagi rulni ushlang</b> — qo'llaringiz orasidagi qiyalik rulni buradi (kamera). " +
    "<b>✊ Musht / ushlash — gaz</b>, <b>✋ ochiq kaft — tormoz</b>, <b>🤏 chimdash — nitro</b>. Klaviatura: <b>← →</b> rul, <b>↑</b> gaz, <b>↓</b> tormoz, <b>Probel</b> nitro, <b>C</b> kamera, <b>Z / X</b> uzatma (mexanik). " +
    "Telefonda ekrandagi rul tugmalari va pedallar. Yashil darvozalar tezlikni oshiradi, qizillari kamaytiradi. 🏁 Har 2 km — nazorat nuqtasi: <b>+15 soniya</b>. Ochiq quduq, chuqur, moy va mashinalardan qoching!";

  var ENVS = { shahar: "🏙 Shahar", tog: "🏔 Tog' yo'li", chol: "🏜 Cho'l", qishloq: "🌲 Qishloq", qish: "❄️ Qishki" };
  var GROUPS = [
    ["muhit", "🌍 Muhit", ["shahar", "tog", "chol", "qishloq", "qish"], ["🏙 Shahar", "🏔 Tog'", "🏜 Cho'l", "🌲 Qishloq", "❄️ Qish"]],
    ["payt", "🕐 Kun payti", ["kun", "shom", "tun"], ["☀️ Kunduz", "🌇 Shom", "🌙 Tun"]],
    ["havo", "🌦 Ob-havo", ["ochiq", "yomgir", "tuman", "qor"], ["☀️ Ochiq", "🌧 Yomg'ir", "🌫 Tuman", "🌨 Qor"]],
    ["buril", "🔄 Burilishlar", ["kam", "orta", "keskin"], ["➖ Kam", "〰 O'rtacha", "🌀 Serpantin"]],
    ["tepa", "⛰ Tepaliklar", ["yoq", "bor"], ["Tekis", "Past-baland"]],
    ["tosiq", "🚧 To'siq rejimi", ["yoq", "oddiy", "quduq", "tirbandlik", "aralash"], ["🚫 Yo'q", "🚧 Oddiy", "🕳 Quduq/chuqur", "🚗 Tirbandlik", "🔥 Aralash"]],
    ["kamera", "🎥 Kamera", ["orqa", "kabina", "kapot"], ["🚘 Orqadan", "🧑‍✈️ Haydovchi", "🔭 Kapot"]],
    ["gaz", "⛽ Gaz pedali", ["avto", "qolda"], ["Avtomatik", "Qo'lda bosaman"]],
    ["uzatma", "⚙️ Uzatmalar qutisi", ["avto", "mexanik"], ["Avtomat", "Mexanik (Z/X)"]],
    ["mat", "🧮 Matematik darvozalar", ["ha", "yoq"], ["Bor", "Yo'q"]],
    ["bilim", "🧠 Bilim turbo (savol → tezlik)", ["ha", "yoq"], ["Bor", "Yo'q"]]
  ];

  /* ---------- yo'l bo'yidagi formulalar va maqollar ---------- */
  var FORMULA = [["📐 Pifagor teoremasi", "a² + b² = c²"], ["⚪ Doira yuzi", "S = πr²"], ["⚪ Aylana uzunligi", "C = 2πr"], ["✖ Yig'indi kvadrati", "(a+b)² = a²+2ab+b²"],
    ["✖ Kvadratlar ayirmasi", "a² − b² = (a−b)(a+b)"], ["📈 Diskriminant", "D = b² − 4ac"], ["📈 Kvadrat tenglama ildizi", "x = (−b ± √D) / 2a"], ["📐 Trigonometriya", "sin²x + cos²x = 1"],
    ["🔺 Uchburchak yuzi", "S = a·h / 2"], ["▭ To'rtburchak yuzi", "S = a · b"], ["📊 Arifmetik progressiya", "aₙ = a₁ + (n−1)d"], ["📊 Geometrik progressiya", "bₙ = b₁ · qⁿ⁻¹"],
    ["🔢 Daraja xossasi", "aᵐ · aⁿ = aᵐ⁺ⁿ"], ["🧮 Logarifm", "logₐ(bc) = logₐb + logₐc"], ["📦 Kub hajmi", "V = a³"], ["🥫 Silindr hajmi", "V = πr²h"]];
  var DRIVE = [["🚗 Tezlik", "v = s / t"], ["🛣 Bosib o'tilgan yo'l", "s = v · t"], ["⏱ Harakat vaqti", "t = s / v"], ["🚀 Tezlanish", "a = (v − v₀) / t"],
    ["🛣 Tekis tezlanuvchan harakat", "s = v₀t + at²/2"], ["🛑 Tormoz yo'li", "s = v² / (2μg)"], ["⚙ Nyutonning 2-qonuni", "F = m · a"], ["⚡ Kinetik energiya", "E = mv² / 2"],
    ["🔄 Birliklar", "1 m/s = 3,6 km/soat"], ["🔄 Burilishda tezlanish", "a = v² / R"], ["⛽ Yoqilg'i sarfi", "Q = (l / 100) · s"], ["🧲 Impuls", "p = m · v"]];
  var MAQOL = ["Bilimli ming yashar, bilimsiz bir yashar", "O'qigan o'zar, o'qimagan to'zar", "Ilm — aql chirog'i", "Sabr tagi — sariq oltin", "Yetti o'lchab, bir kes",
    "Shoshgan qiz erga yolchimas", "Tomchi-tomchi ko'l bo'lur", "Ilm olish — igna bilan quduq qazish", "Hunarli kishi xor bo'lmas", "Avval o'yla, keyin so'yla",
    "Mehnatning tagi — rohat", "Kitob — bilim bulog'i", "Hunar — hunardan unar", "Oz-oz o'rganib dono bo'lur, qatra-qatra yig'ilib daryo bo'lur"];
  var BOARD_I = 0;
  function nextBoard() { var k = BOARD_I++ % 3, a; if (k === 0) { a = FORMULA[(BOARD_I * 7) % FORMULA.length]; return { kind: "f", tag: a[0], tx: a[1] }; } if (k === 1) { var m = MAQOL[(BOARD_I * 5) % MAQOL.length]; return { kind: "m", tag: m.indexOf("Oz-oz") === 0 ? "📜 Alisher Navoiy" : "📜 Ota-bobolarimiz aytgan", tx: m }; } a = DRIVE[(BOARD_I * 3) % DRIVE.length]; return { kind: "d", tag: a[0], tx: a[1] }; }

  /* ---------- start oynasi: poyga o'yinlaridagidek garaj menyusi ---------- */
  var ENGL = { hands: "✋ Qo'llar (kamera)", diff: "🎚 Qiyinlik", sinf: "🎓 Sinf", racers: "🏎 O'yinchilar", video: "📷 Kamera tasviri", time: "⏱ Poyga vaqti" };
  var TABS = [["trassa", "🛣 Trassa"], ["mus", "🏁 Musobaqa"], ["boshq", "🎮 Boshqaruv"]];
  var TABROWS = { trassa: ["muhit", "payt", "havo", "buril", "tepa"], mus: ["E:racers", "E:time", "tosiq", "mat", "bilim", "E:diff", "E:sinf"], boshq: ["kamera", "gaz", "uzatma", "E:hands", "E:video"] };
  var PRESETS = [
    ["🏙 Tungi shahar", { muhit: "shahar", payt: "tun", havo: "ochiq", buril: "orta" }], ["🌧 Yomg'irli shahar", { muhit: "shahar", payt: "shom", havo: "yomgir", buril: "orta" }],
    ["🏔 Tog' serpantini", { muhit: "tog", payt: "kun", havo: "ochiq", buril: "keskin", tepa: "bor" }], ["❄️ Qishki bo'ron", { muhit: "qish", payt: "kun", havo: "qor", buril: "orta" }],
    ["🏜 Cho'l shomi", { muhit: "chol", payt: "shom", havo: "ochiq", buril: "kam" }], ["🌲 Tumanli qishloq", { muhit: "qishloq", payt: "kun", havo: "tuman", buril: "orta" }]
  ];
  var HERO = { shahar: "linear-gradient(135deg,#1e3a8a,#7c3aed)", tog: "linear-gradient(135deg,#14532d,#2563eb)", chol: "linear-gradient(135deg,#b45309,#f59e0b)", qishloq: "linear-gradient(135deg,#166534,#65a30d)", qish: "linear-gradient(135deg,#1e40af,#93c5fd)" };
  var curTab = "trassa";
  function css() {
    if (document.getElementById("kp-css")) return;
    var st = document.createElement("style"); st.id = "kp-css";
    st.textContent = ".kp-card{width:min(600px,100%)!important}" +
      "#kp-menu{text-align:left;margin:6px 0 4px}" +
      ".kp-hero{border-radius:16px;padding:12px 14px;color:#fff;margin:6px 0 10px;box-shadow:inset 0 0 0 1px #ffffff22}" +
      ".kp-hero b{display:block;font-size:18px;font-weight:900}.kp-hero span{font-size:13px;opacity:.9;font-weight:700}" +
      ".kp-pres{display:flex;gap:6px;overflow-x:auto;padding:2px 0 8px;scrollbar-width:none}.kp-pres::-webkit-scrollbar{display:none}" +
      ".kp-pre{flex:0 0 auto;padding:8px 12px;border-radius:999px;border:1px solid #ffffff2a;background:#ffffff10;color:#fff;font:inherit;font-weight:800;font-size:13px;cursor:pointer}" +
      ".kp-pre:active{transform:scale(.95)}" +
      ".kp-tabs{display:flex;gap:6px;margin:4px 0 8px;position:sticky;top:-22px;z-index:2;background:rgba(10,14,26,.96);padding:6px 0}" +
      ".kp-tab{flex:1;padding:11px 4px;border-radius:12px;border:1px solid #ffffff22;background:#ffffff0d;color:#cfd8ef;font:inherit;font-weight:900;font-size:14px;cursor:pointer}" +
      ".kp-tab.on{background:linear-gradient(180deg,#ffc24a,#ff7a00);color:#141414;border-color:transparent;box-shadow:0 4px 14px #ff7a0055}" +
      ".kp-row{display:flex;align-items:center;gap:8px;padding:7px 8px 7px 12px;border-radius:12px;background:#ffffff09;margin:6px 0;border:1px solid #ffffff10}" +
      ".kp-l{flex:1;min-width:0;color:#e8ecff;font-weight:800;font-size:14px}" +
      ".kp-cyc{display:flex;align-items:center;gap:6px;flex:0 0 60%}" +
      ".kp-arr{flex:0 0 44px;height:44px;border-radius:11px;border:0;background:#ffffff18;color:#fff;font-size:17px;cursor:pointer;font-family:inherit}" +
      ".kp-arr:hover{background:#ffffff2a}.kp-arr:active{transform:scale(.9);background:#ff7a00}" +
      ".kp-val{flex:1;min-width:0;text-align:center;background:#070c1c;border:1px solid #ffffff22;border-radius:11px;padding:6px 4px 5px;cursor:pointer;color:#fff;font-weight:900;font-size:14px;user-select:none;-webkit-user-select:none}" +
      ".kp-val span{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}" +
      ".kp-val i{display:flex;justify-content:center;gap:4px;margin-top:4px}.kp-val i b{width:6px;height:6px;border-radius:50%;background:#ffffff30}.kp-val i b.on{background:#ffb020;box-shadow:0 0 6px #ffb020}" +
      ".kp-card #kv-go{font-size:20px;font-weight:900;padding:16px 10px;letter-spacing:.5px;margin-top:10px;width:100%}" +
      ".kp-card .kv-row .kv-btn{font-size:14px}" +
      ".kp-info{margin-top:10px;text-align:left;color:#cfd8ef;border-radius:12px;background:#ffffff08;padding:2px 10px}.kp-info summary{cursor:pointer;font-weight:900;padding:10px 2px;color:#fff}" +
      ".kp-info p{font-size:14px}" +
      "@media(max-width:480px){.kp-cyc{flex-basis:64%}.kp-l{font-size:12.5px}.kp-arr{flex-basis:38px;height:40px}.kp-tab{font-size:12.5px}}";
    document.head.appendChild(st);
  }
  function rowData(id, eng) {
    if (id.indexOf("E:") === 0) {
      var key = id.slice(2), seg = eng.querySelector('.kv-seg[data-k="' + key + '"]'); if (!seg) return null;
      var bs = Array.prototype.slice.call(seg.querySelectorAll("button")), on = 0;
      bs.forEach(function (b, i) { if (b.classList.contains("on")) on = i; });
      return { id: id, label: ENGL[key] || key, vals: bs.map(function (b) { return b.textContent; }), cur: on, set: function (i) { bs[i].click(); } };
    }
    var g = GROUPS.filter(function (x) { return x[0] === id; })[0]; if (!g) return null;
    return { id: id, label: g[1], vals: g[3], cur: Math.max(0, g[2].indexOf(OPT[id])), set: function (i) { OPT[id] = g[2][i]; saveOpt(); } };
  }
  function renderMenu(menu, eng) {
    var lab = function (k, v) { var g = GROUPS.filter(function (x) { return x[0] === k; })[0]; return g ? g[3][g[2].indexOf(v)] : v; };
    var html = '<div class="kp-hero" style="background:' + (HERO[OPT.muhit] || HERO.shahar) + '"><b>' + lab("muhit", OPT.muhit) + " trassasi</b><span>" + lab("payt", OPT.payt) + " · " + lab("havo", OPT.havo) + " · " + lab("buril", OPT.buril) + " burilish · " + lab("tosiq", OPT.tosiq) + " · " + lab("kamera", OPT.kamera) + "</span></div>";
    html += '<div class="kp-pres">' + PRESETS.map(function (p, i) { return '<button type="button" class="kp-pre" data-pre="' + i + '">' + p[0] + "</button>"; }).join("") + "</div>";
    html += '<div class="kp-tabs">' + TABS.map(function (t) { return '<button type="button" class="kp-tab' + (t[0] === curTab ? " on" : "") + '" data-tab="' + t[0] + '">' + t[1] + "</button>"; }).join("") + "</div>";
    TABROWS[curTab].forEach(function (id) {
      var r = rowData(id, eng); if (!r) return;
      html += '<div class="kp-row" data-row="' + id + '"><div class="kp-l">' + r.label + '</div><div class="kp-cyc"><button type="button" class="kp-arr" data-d="-1" aria-label="Oldingi">◀</button><div class="kp-val" data-d="1"><span>' + r.vals[r.cur] + "</span><i>" +
        r.vals.map(function (_, i) { return '<b class="' + (i === r.cur ? "on" : "") + '"></b>'; }).join("") + '</i></div><button type="button" class="kp-arr" data-d="1" aria-label="Keyingi">▶</button></div></div>';
    });
    menu.innerHTML = html;
  }
  function inject() {
    var card = document.querySelector(".kv-ov .kv-card"), go = document.getElementById("kv-go");
    if (!card || !go || card.getAttribute("data-kp")) return;
    var eng = card.querySelector(".kv-opts"); if (!eng) return;
    card.setAttribute("data-kp", "1"); card.classList.add("kp-card"); css();
    var info = document.createElement("details"); info.className = "kp-info"; info.innerHTML = "<summary>ℹ️ Qanday o'ynash va qoidalar</summary>";
    Array.prototype.slice.call(card.children).forEach(function (el) { if (el.tagName === "P" || el.classList.contains("kv-chips") || el.classList.contains("kv-daily") || el.classList.contains("kv-note")) info.appendChild(el); });
    var menu = document.createElement("div"); menu.id = "kp-menu";
    eng.parentNode.insertBefore(menu, eng); eng.style.display = "none";
    card.appendChild(info);
    go.innerHTML = "▶ BOSHLASH <small style=\"display:block;font-size:12px;font-weight:700;opacity:.85\">kamera bilan · qo'llar — rul</small>";
    var mb = document.getElementById("kv-mouse"); if (mb) mb.textContent = "⌨️ Kamerasiz (klaviatura / sensor)";
    renderMenu(menu, eng);
    menu.addEventListener("click", function (e) {
      var t = e.target.closest("[data-tab],[data-pre],[data-d]"); if (!t) return;
      if (t.hasAttribute("data-tab")) curTab = t.getAttribute("data-tab");
      else if (t.hasAttribute("data-pre")) { var pr = PRESETS[+t.getAttribute("data-pre")][1]; for (var k in pr) OPT[k] = pr[k]; saveOpt(); }
      else { var row = t.closest("[data-row]"), r = row && rowData(row.getAttribute("data-row"), eng); if (!r) return; var n = r.vals.length; r.set((r.cur + (+t.getAttribute("data-d")) + n) % n); }
      renderMenu(menu, eng);
    });
  }
  new MutationObserver(inject).observe(document.documentElement, { childList: true, subtree: true });

  window.KAV_EXT = {
    mech: { poyga: { e: "🏎️", n: "Poyga", how: HOW, time: 120 } },
    install: function (M, X) {
      M.poyga = function () { return makeRace(X); };
    }
  };

  /* ======================================================================== */
  function makeRace(X) {
    var R = X.R, pick = X.pick, clamp = X.clamp, shuffle = X.shuffle;
    var ctx, W, H, FONT;
    function sync() { ctx = X.ctx; W = X.W; H = X.H; FONT = X.FONT; }

    /* ----- o'lchamlar ----- */
    var SEG = 200, RW = 2000, UPM = 120, FOV = 100, CDEPTH = 1 / Math.tan((FOV / 2) * Math.PI / 180);
    var LANES = [-0.66, 0, 0.66], CARW = 0.15, CARLEN = 4.6 * UPM, CP_M = 2000, CP_SEC = 15;
    var GMAX = [0, 70, 115, 160, 205, 250, 292], GF = [0, 1.3, 1.08, 0.88, 0.7, 0.55, 0.42];
    function kmh2u(v) { return v / 3.6 * UPM; }
    var CAMS = { orqa: { h: 1150, back: 1150 * CDEPTH * 1.12 }, kabina: { h: 430, back: 40 }, kapot: { h: 560, back: 80 } };

    /* ----- o'yinchilar va holat ----- */
    var PCOL = ["#e10600", "#1e88ff", "#ffd400", "#22c55e"], ACOL = ["#ff6ad5", "#ff8a00", "#a855f7"];
    var PEMO = ["🔴", "🔵", "🟡", "🟢"], PNAME = ["1-o'yinchi", "2-o'yinchi", "3-o'yinchi", "4-o'yinchi"];
    var KEYS = [
      { l: "arrowleft", r: "arrowright", g: "arrowup", b: "arrowdown", n: " ", u: "x", d: "z" },
      { l: "a", r: "d", g: "w", b: "s", n: "q", u: "e", d: "f" },
      { l: "j", r: "l", g: "i", b: "k", n: "u", u: "o", d: "h" },
      { l: "4", r: "6", g: "8", b: "5", n: "7", u: "9", d: "1" }
    ];
    var KEYTXT = ["← → rul · ↑ gaz · ↓ tormoz · Probel nitro", "A D · W gaz · S tormoz · Q nitro", "J L · I gaz · K tormoz · U nitro", "4 6 · 8 gaz · 5 tormoz · 7 nitro"];
    var segs = [], racers = [], traffic = [], obs = [], rows = [], cps = [], keys = {}, kbT = [0, 0, 0, 0], engines = [], elapsed = 0;
    var camMode = OPT.kamera, touchUI = false, tptr = {}, mouseSteer = null, mouseT = 0, flakes = [], drops = [], stars = [], wiper = 0, lastCP = 0;
    var AC2 = null, screech = null;

    function nPlayers() { return clamp(X.CFG.racers | 0 || 1, 1, 4); }
    function humans() { return racers.filter(function (r) { return r.human; }); }
    function lvl() { return X.lvl(); }

    /* ======================= RANGLAR (muhit + kun payti) ======================= */
    var LIGHT = { kun: [1, 1, 1], shom: [0.95, 0.72, 0.6], tun: [0.3, 0.33, 0.45] }[OPT.payt] || [1, 1, 1];
    var cache = {};
    function lit(hex, k) {
      var key = hex + (k || 1); if (cache[key]) return cache[key];
      var n = parseInt(hex.slice(1), 16), m = k || 1;
      var r = Math.min(255, ((n >> 16) & 255) * LIGHT[0] * m) | 0, g = Math.min(255, ((n >> 8) & 255) * LIGHT[1] * m) | 0, b = Math.min(255, (n & 255) * LIGHT[2] * m) | 0;
      return (cache[key] = "rgb(" + r + "," + g + "," + b + ")");
    }
    var PALS = {
      shahar: { g1: "#7a7d84", g2: "#72757c", walk: "#9a9ca3", road1: "#3c3f46", road2: "#40434a", rum1: "#c8c8c8", rum2: "#8d1d1d", lane: "#f0f0f0" },
      tog: { g1: "#2f6a2c", g2: "#2a6128", walk: "#6f6457", road1: "#45484f", road2: "#494c53", rum1: "#f2f2f2", rum2: "#c01414", lane: "#f0f0f0" },
      chol: { g1: "#d8b678", g2: "#d1ad6e", walk: "#c49a5c", road1: "#55565b", road2: "#5a5b60", rum1: "#eeeeee", rum2: "#b0281e", lane: "#ffd23f" },
      qishloq: { g1: "#4f913b", g2: "#478735", walk: "#8b6d4a", road1: "#4a4c51", road2: "#4e5055", rum1: "#f2f2f2", rum2: "#2c6b2c", lane: "#f0f0f0" },
      qish: { g1: "#eaf0f7", g2: "#dfe6ef", walk: "#c9d3df", road1: "#5c6169", road2: "#60656d", rum1: "#ffffff", rum2: "#c01414", lane: "#f5f5f5" }
    };
    var PAL = PALS[OPT.muhit] || PALS.shahar;
    var P = {};
    function buildPal() { for (var k in PAL) P[k] = lit(PAL[k], OPT.havo === "yomgir" && /road/.test(k) ? 0.72 : 1); }
    var FOG = { ochiq: OPT.payt === "kun" ? 2.2 : 3, yomgir: 4.5, qor: 4.5, tuman: 11 }[OPT.havo] || 3;
    var FOGC = OPT.havo === "tuman" ? lit("#b9c2cc") : OPT.payt === "tun" ? "#05070f" : OPT.payt === "shom" ? "#e9a77b" : OPT.havo === "qor" ? "#e8eef5" : "#c9e4fb";
    var GRIP = { ochiq: 1, tuman: 0.95, yomgir: 0.74, qor: 0.58 }[OPT.havo] * (OPT.muhit === "qish" ? 0.82 : 1);

    /* ======================= TRASSA ======================= */
    function lastY() { return segs.length ? segs[segs.length - 1].p2.world.y : 0; }
    function addSeg(curve, y) {
      var n = segs.length;
      segs.push({ i: n, curve: curve, sprites: [], dyn: null,
        p1: { world: { y: lastY(), z: n * SEG }, camera: {}, screen: {} },
        p2: { world: { y: y, z: (n + 1) * SEG }, camera: {}, screen: {} } });
      decorate(segs[n]);
    }
    function easeIn(a, b, p) { return a + (b - a) * Math.pow(p, 2); }
    function easeInOut(a, b, p) { return a + (b - a) * ((-Math.cos(p * Math.PI) / 2) + 0.5); }
    function addRoad(enter, hold, leave, curve, hy) {
      var sy = lastY(), ey = sy + (OPT.tepa === "bor" ? hy : 0) * SEG, tot = enter + hold + leave, n;
      for (n = 0; n < enter; n++) addSeg(easeIn(0, curve, n / enter), easeInOut(sy, ey, n / tot));
      for (n = 0; n < hold; n++) addSeg(curve, easeInOut(sy, ey, (enter + n) / tot));
      for (n = 0; n < leave; n++) addSeg(easeInOut(curve, 0, n / leave), easeInOut(sy, ey, (enter + hold + n) / tot));
    }
    function cMag() { var b = OPT.buril; return b === "kam" ? pick([0, 1, 1.5, 2]) : b === "keskin" ? pick([4, 5, 6, 7, 8]) : pick([2, 3, 4, 5]); }
    function hMag() { return pick([0, 0, 15, 25, 40, -15, -25, -40]); }
    function genMore() {
      var b = OPT.buril, r = Math.random(), s = Math.random() < 0.5 ? -1 : 1;
      var straight = b === "keskin" ? 0.18 : b === "kam" ? 0.5 : 0.3;
      if (r < straight) addRoad(15, R(25, 60), 15, 0, hMag());
      else if (r < straight + 0.25) { var m = cMag(); addRoad(20, R(20, 45), 20, s * m, hMag()); addRoad(20, R(15, 35), 20, -s * m, hMag()); }
      else if (r < straight + 0.4 && b !== "kam") { addRoad(25, 30, 25, s * cMag(), 0); addRoad(10, 10, 10, 0, hMag()); addRoad(25, 30, 25, s * cMag(), hMag()); }
      else addRoad(R(15, 30), R(25, 60), R(15, 30), s * cMag(), hMag());
    }
    function seg(z) { var i = Math.floor(z / SEG); while (i >= segs.length - 2) genMore(); return segs[Math.max(0, i)]; }
    function segAt(i) { while (i >= segs.length - 2) genMore(); return segs[Math.max(0, i)]; }

    /* ----- yo'l chetidagi manzara ----- */
    var BCOL = ["#c9b79c", "#a9b6c4", "#d8d2c4", "#8fa1b3", "#c7a58a", "#b8c4b0", "#e2d6bd", "#9aa7b8"];
    function decorate(s) {
      var i = s.i, env = OPT.muhit;
      if (i < 12) { if (i === 8) s.sprites.push({ t: "start", off: 0 }); return; }
      function add(t, off, o) { var sp = { t: t, off: off }; if (o) for (var k in o) sp[k] = o[k]; s.sprites.push(sp); }
      var side = i % 2 ? 1 : -1;
      if (env === "tog" || env === "qish") s.rail = 1;
      if (i % 55 === 27) { var bd = nextBoard(); bd.w = 2700; add("banner", (Math.floor(i / 55) % 2 ? 1 : -1) * (env === "shahar" ? 1.6 : 1.75), bd); }
      if (i % 280 === 140) { var dv = DRIVE[(i / 280 | 0) % DRIVE.length]; add("peshtoq", 0, { tag: dv[0], tx: dv[1] }); }
      if (env === "shahar") {
        if (i % 6 === 0) { add("bino", -(2.0 + Math.random() * 0.6), { w: 1700 + Math.random() * 1400, h: 2600 + Math.random() * 6500, c: pick(BCOL), sd: Math.random() * 1000 | 0 }); }
        if (i % 6 === 3) { add("bino", 2.0 + Math.random() * 0.6, { w: 1700 + Math.random() * 1400, h: 2600 + Math.random() * 6500, c: pick(BCOL), sd: Math.random() * 1000 | 0 }); }
        if (i % 12 === 0) { add("chiroq", -1.32, { s: -1 }); add("chiroq", 1.32, { s: 1 }); }
        if (i % 12 === 6) { add("daraxt", side * 1.5, { k: "dumaloq", sz: 0.8 }); }

        if (i % 140 === 70) add("bekat", side * 1.55);
        if (i % 150 === 75) add("svetofor", side * 1.3, { s: side });
      } else if (env === "tog") {
        if (i % 4 === 0) add("daraxt", side * (1.6 + Math.random() * 1.8), { k: "archa", sz: 0.8 + Math.random() * 0.7 });
        if (i % 5 === 2) add("daraxt", -side * (2.2 + Math.random() * 2.5), { k: "archa", sz: 0.9 + Math.random() * 0.8 });
        if (i % 3 === 0) { add("tusiq", -1.18); add("tusiq", 1.18); }
        if (i % 17 === 0) add("tosh", side * (1.5 + Math.random()), { sz: 0.6 + Math.random() });
        if (i % 160 === 80) add("belgi", side * 1.4, { tx: pick(["⚠ Burilish", "Chimyon 18 km", "Tog' yo'li"]) });
      } else if (env === "chol") {
        if (i % 7 === 0) add(pick(["kaktus", "saksovul", "saksovul"]), side * (1.5 + Math.random() * 2.5), { sz: 0.7 + Math.random() * 0.6 });
        if (i % 11 === 5) add("tosh", -side * (1.6 + Math.random() * 2), { sz: 0.6 + Math.random() * 1.2 });
        if (i % 20 === 0) add("ustun", side * 1.45);
        if (i % 180 === 90) add("belgi", side * 1.4, { tx: pick(["Buxoro 120 km", "Qizilqum", "⚠ Tuyalar"]) });
      } else if (env === "qishloq") {
        if (i % 5 === 0) add("daraxt", side * (1.5 + Math.random() * 1.2), { k: pick(["dumaloq", "terak", "terak"]), sz: 0.8 + Math.random() * 0.6 });
        if (i % 7 === 3) add("daraxt", -side * (1.6 + Math.random() * 2), { k: "dumaloq", sz: 0.8 + Math.random() * 0.5 });
        if (i % 40 === 20) add("uy", side * (2.1 + Math.random() * 0.8), { c: pick(["#e8dcc2", "#f0e6d2", "#d9c7a7"]), r: pick(["#8a3324", "#5b6b7a", "#2e5f8a"]) });
        if (i % 20 === 10) add("ustun", -side * 1.4);
        if (i % 170 === 85) add("belgi", side * 1.4, { tx: pick(["Bo'stonliq 25 km", "Qishloq", "⚠ Mollar"]) });
      } else {
        if (i % 4 === 0) add("daraxt", side * (1.5 + Math.random() * 2), { k: "archa", qor: 1, sz: 0.8 + Math.random() * 0.7 });
        if (i % 6 === 3) add("daraxt", -side * (1.9 + Math.random() * 2.2), { k: "archa", qor: 1, sz: 0.8 + Math.random() * 0.7 });
        if (i % 3 === 0) { add("tusiq", -1.18); add("tusiq", 1.18); }
        if (i % 120 === 60) add("qorbobo", side * 1.6);
        if (i % 25 === 12) add("tosh", side * 1.7, { sz: 0.7, qor: 1 });
      }
    }

    /* ======================= MATEMATIK DARVOZALAR (eski mantiq) ======================= */
    function op(l, sign) {
      if (l >= 3 && Math.random() < 0.2) return sign > 0 ? { sign: 1, k: "mul", v: 2, s: "×2" } : { sign: -1, k: "div", v: 2, s: ":2" };
      var v, s, a, b, c, t;
      if (l < 2) { v = R(2, 6) * 5; s = String(v); }
      else if (l < 4) { a = R(2, 9); b = R(2, 6); v = a * b; s = a + "×" + b; }
      else if (l < 6) { t = R(0, 2); a = R(2, 9); b = R(2, 9); if (t === 0) { v = a + b; s = a + "+" + b; } else if (t === 1) { v = a * b; s = a + "×" + b; } else { v = b; s = (a * b) + ":" + a; } }
      else { t = R(0, 3); a = R(6, 15); b = R(3, 9); c = R(2, 9); if (t === 0) { v = a * b; s = a + "×" + b; } else if (t === 1) { v = a * c + b; s = a + "×" + c + "+" + b; } else if (t === 2) { v = a * a; s = a + "²"; } else { v = a; s = (a * c) + ":" + c; } }
      return { sign: sign, k: "add", v: v, s: (sign > 0 ? "+" : "−") + (s.length > 2 ? "(" + s + ")" : s) };
    }
    function applyOp(o, sp) { return Math.max(20, o.k === "mul" ? sp * o.v : o.k === "div" ? sp / o.v : sp + o.sign * o.v); }
    function opTxt(o) { return o.k !== "add" ? o.s : o.s + (/[×:+²(]/.test(o.s.slice(1)) ? " = " + (o.sign > 0 ? "+" : "−") + o.v : ""); }
    function makeRow(z) { var l = lvl(); return { z: z, ops: shuffle([op(l, 1), op(l, R(0, 2) ? -1 : 1), op(l, -1)]), done: {} }; }

    /* ======================= TO'SIQLAR ======================= */
    var OB = {
      konus: { w: 0.11, h: 330, n: "Konus! −15%" }, tosiq: { w: 0.5, h: 460, n: "To'siq! −40%" }, moy: { w: 0.42, flat: 1, n: "Moy dog'i! Sirpanish" },
      chuqur: { w: 0.3, flat: 1, n: "Chuqur! −20%" }, quduq: { w: 0.24, flat: 1, n: "Ochiq quduq! −55%" }, suv: { w: 0.5, flat: 1, n: "Suv to'la chuqur! Sachradi" },
      tamir: { w: 0.24, h: 720, n: "Ta'mirlash belgisi! −40%" }, nitro: { w: 0.46, flat: 1 }
    };
    function obPool() {
      var m = OPT.tosiq, l = lvl();
      if (m === "oddiy") return l < 2 ? ["konus", "konus", "chuqur"] : ["konus", "moy", "tosiq", "chuqur", "tosiq"];
      if (m === "quduq") return ["quduq", "quduq", "chuqur", "suv", "tamir", "chuqur"];
      if (m === "tirbandlik") return ["konus"];
      return ["konus", "moy", "tosiq", "chuqur", "quduq", "suv", "tamir"];
    }
    function makeObstacles(z0, gap) {
      if (OPT.tosiq === "yoq") { if (Math.random() < 0.3) obs.push({ t: "nitro", z: z0 + gap * 0.5, x: pick(LANES), done: {} }); return; }
      var l = lvl(), n = Math.min(2, 1 + (l >= 3 ? 1 : 0) + (Math.random() < 0.3 ? 1 : 0)), waves = l >= 5 ? 2 : 1;
      if (OPT.tosiq === "tirbandlik") { n = Math.random() < 0.5 ? 1 : 0; waves = 1; }
      for (var wv = 0; wv < waves; wv++) {
        var z = z0 + gap * (waves === 1 ? 0.5 : 0.33 + wv * 0.34) + (Math.random() - 0.5) * gap * 0.12, ln = shuffle([0, 1, 2]), pool = obPool();
        for (var k = 0; k < n; k++) {
          var t = pick(pool), x = LANES[ln[k]] + (Math.random() - 0.5) * 0.16;
          if (t === "tamir") { obs.push({ t: "tamir", z: z, x: x, done: {} }); for (var c = 1; c <= 3; c++) obs.push({ t: "konus", z: z - c * 3 * UPM, x: x + (c % 2 ? -0.17 : 0.17), done: {} }); continue; }
          obs.push({ t: t, z: z + (t === "konus" ? R(-6, 6) * UPM : 0), x: x, done: {} });
          if (t === "konus" && Math.random() < 0.6) obs.push({ t: "konus", z: z + 9 * UPM, x: x + (Math.random() < 0.5 ? -0.2 : 0.2), done: {} });
        }
        if (Math.random() < 0.35) obs.push({ t: "nitro", z: z + R(-10, 10) * UPM, x: LANES[ln[2]], done: {} });
      }
    }
    function blocked(laneX, from, to) {
      return obs.some(function (o) { return o.t !== "nitro" && o.z > from && o.z < to && Math.abs(o.x - laneX) < OB[o.t].w / 2 + 0.2; }) ||
        traffic.some(function (t) { return t.z > from && t.z < to && Math.abs(t.x - laneX) < 0.35; });
    }

    /* ======================= TRANSPORT OQIMI ======================= */
    var TCOL = ["#f4f4f4", "#1d1d1f", "#8a8f98", "#b3141b", "#1f4fa8", "#d9d9d9", "#e6c229", "#2b7a3d", "#6b3fa0"];
    function spawnTraffic(z) {
      var ln = R(0, 2), r = Math.random(), t = r < 0.68 ? "sedan" : r < 0.84 ? "avtobus" : "yuk";
      traffic.push({ z: z, x: LANES[ln], lane: ln, sp: t === "sedan" ? R(60, 115) : R(50, 80), t: t, col: t === "avtobus" ? pick(["#2b8a3e", "#1f6fd1", "#e0a800"]) : t === "yuk" ? pick(["#f2f2f2", "#c62828", "#1565c0"]) : pick(TCOL), hit: {} });
    }

    /* ======================= OVOZ ======================= */
    function ac() { try { AC2 = AC2 || new (window.AudioContext || window.webkitAudioContext)(); if (AC2.state === "suspended") AC2.resume(); } catch (e) {} return AC2; }
    function mkEngine(pan) {
      try {
        var A = ac(); if (!A) return null;
        var out = A.createGain(); out.gain.value = 0;
        var pn = A.createStereoPanner ? A.createStereoPanner() : null; if (pn) { pn.pan.value = pan; out.connect(pn); pn.connect(A.destination); } else out.connect(A.destination);
        var lp = A.createBiquadFilter(); lp.type = "lowpass"; lp.Q.value = 4; lp.connect(out);
        var ws = A.createWaveShaper(), cur = new Float32Array(1024); for (var i = 0; i < 1024; i++) { var x = i / 512 - 1; cur[i] = Math.tanh(x * 2.4); } ws.curve = cur; ws.connect(lp);
        var o1 = A.createOscillator(), o2 = A.createOscillator(), o3 = A.createOscillator(), g1 = A.createGain(), g2 = A.createGain(), g3 = A.createGain();
        o1.type = "sawtooth"; o2.type = "square"; o3.type = "sawtooth"; g1.gain.value = 0.5; g2.gain.value = 0.25; g3.gain.value = 0.18;
        o1.connect(g1); o2.connect(g2); o3.connect(g3); g1.connect(ws); g2.connect(ws); g3.connect(ws);
        var lfo = A.createOscillator(), lg = A.createGain(); lfo.frequency.value = 28; lg.gain.value = 6; lfo.connect(lg); lg.connect(o1.frequency); lg.connect(o3.frequency);
        [o1, o2, o3, lfo].forEach(function (o) { o.start(); });
        var vol = 1 / Math.sqrt(Math.max(1, nPlayers()));
        return { set: function (rpm, load) {
          var t = A.currentTime, f = rpm / 10;
          o1.frequency.setTargetAtTime(f, t, 0.04); o2.frequency.setTargetAtTime(f / 2, t, 0.04); o3.frequency.setTargetAtTime(f * 2.005, t, 0.04);
          lfo.frequency.setTargetAtTime(f / 12, t, 0.05); lp.frequency.setTargetAtTime(500 + rpm * 0.5 + load * 900, t, 0.05);
          out.gain.setTargetAtTime(SND ? (0.04 + 0.06 * load + rpm / 9000 * 0.06) * vol : 0, t, 0.08);
        }, stop: function () { try { out.gain.setTargetAtTime(0, A.currentTime, 0.1); setTimeout(function () { [o1, o2, o3, lfo].forEach(function (o) { try { o.stop(); } catch (e) {} }); out.disconnect(); }, 500); } catch (e) {} } };
      } catch (e) { return null; }
    }
    function mkScreech() {
      try {
        var A = ac(); if (!A) return null;
        var len = A.sampleRate, buf = A.createBuffer(1, len, A.sampleRate), d = buf.getChannelData(0); for (var i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
        var src = A.createBufferSource(); src.buffer = buf; src.loop = true;
        var bp = A.createBiquadFilter(); bp.type = "bandpass"; bp.frequency.value = 1900; bp.Q.value = 6;
        var g = A.createGain(); g.gain.value = 0; src.connect(bp); bp.connect(g); g.connect(A.destination); src.start();
        return { set: function (v) { g.gain.setTargetAtTime(SND ? v * 0.07 : 0, A.currentTime, 0.06); bp.frequency.setTargetAtTime(1500 + v * 900, A.currentTime, 0.1); }, stop: function () { try { g.gain.value = 0; src.stop(); } catch (e) {} } };
      } catch (e) { return null; }
    }
    var SND = true;
    function thud() { X.beep(90, 0.25, "sawtooth", 0.18); setTimeout(function () { X.beep(60, 0.2, "square", 0.12); }, 40); }
    function whoosh(up) { X.beep(up ? 520 : 300, 0.12, "triangle", 0.1); setTimeout(function () { X.beep(up ? 880 : 180, 0.18, up ? "triangle" : "sawtooth", 0.08); }, 70); }

    /* ======================= KO'RINISHLAR ======================= */
    function views() {
      var n = nPlayers(), out = [], i;
      if (n === 1) return [{ x: 0, y: 0, w: W, h: H }];
      if (n === 2 || W / n >= H * 0.42) { for (i = 0; i < n; i++) out.push({ x: i * W / n, y: 0, w: W / n, h: H }); return out; }
      for (i = 0; i < n; i++) out.push({ x: (i % 2) * W / 2, y: Math.floor(i / 2) * H / 2, w: W / 2, h: H / 2 });
      return out;
    }

    /* ======================= CHIZISH YORDAMCHILARI ======================= */
    function poly(pts, c) { ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(pts[0], pts[1]); for (var i = 2; i < pts.length; i += 2) ctx.lineTo(pts[i], pts[i + 1]); ctx.closePath(); ctx.fill(); }
    function rr(x, y, w, h, r) { X.rr(x, y, w, h, r); }
    function rrf(x, y, w, h, r, c) { ctx.fillStyle = c; rr(x, y, w, h, r); ctx.fill(); }
    function shade(c, k) { var m = /rgb\((\d+),(\d+),(\d+)\)/.exec(c); if (m) return "rgb(" + (m[1] * k | 0) + "," + (m[2] * k | 0) + "," + (m[3] * k | 0) + ")"; var n = parseInt(c.slice(1), 16); return "rgb(" + (((n >> 16) & 255) * k | 0) + "," + (((n >> 8) & 255) * k | 0) + "," + ((n & 255) * k | 0) + ")"; }
    function hash(n) { var x = Math.sin(n * 127.1) * 43758.5453; return x - Math.floor(x); }
    var NIGHT = OPT.payt === "tun", CUR_ME = null;
    function wrapTxt(tx, maxW, fs, wt) {
      ctx.font = wt + fs + "px " + FONT; var words = tx.split(" "), lines = [], cur = "";
      words.forEach(function (wd) { var t2 = cur ? cur + " " + wd : wd; if (ctx.measureText(t2).width > maxW && cur) { lines.push(cur); cur = wd; } else cur = t2; });
      if (cur) lines.push(cur); return lines;
    }

    // Mashina — orqadan ko'rinish. px — kenglik pikselda
    function drawCarRear(cx, cy, px, col, o) {
      o = o || {};
      if (px < 3) return;
      var s = px / 124; ctx.save(); ctx.translate(cx, cy); if (o.tilt) ctx.rotate(o.tilt); ctx.scale(s, s);
      var body = NIGHT ? lit(col, 1.6) : col;
      ctx.fillStyle = "rgba(0,0,0,.45)"; ctx.beginPath(); ctx.ellipse(0, 3, 66, 9, 0, 0, 7); ctx.fill();
      ctx.fillStyle = "#0d0d0f"; rr(-60, -18, 22, 21, 5); ctx.fill(); rr(38, -18, 22, 21, 5); ctx.fill();
      if (px > 40) { ctx.fillStyle = "#2a2a2e"; ctx.fillRect(-57, -10, 16, 3); ctx.fillRect(41, -10, 16, 3); }
      var gr = ctx.createLinearGradient(0, -50, 0, 6); gr.addColorStop(0, shade(body, 1.25)); gr.addColorStop(0.25, body); gr.addColorStop(0.75, body); gr.addColorStop(1, shade(body, 0.45));
      ctx.fillStyle = gr; ctx.beginPath(); ctx.moveTo(-55, 2); ctx.lineTo(-58, -16); ctx.quadraticCurveTo(-55, -30, -36, -32); ctx.lineTo(-24, -48); ctx.quadraticCurveTo(0, -54, 24, -48); ctx.lineTo(36, -32); ctx.quadraticCurveTo(55, -30, 58, -16); ctx.lineTo(55, 2); ctx.closePath(); ctx.fill();
      var wg = ctx.createLinearGradient(0, -50, 0, -33); wg.addColorStop(0, "#5f7390"); wg.addColorStop(1, "#0a0f1a");
      ctx.fillStyle = wg; ctx.beginPath(); ctx.moveTo(-21, -46); ctx.quadraticCurveTo(0, -51, 21, -46); ctx.lineTo(29, -34); ctx.lineTo(-29, -34); ctx.closePath(); ctx.fill();
      if (px > 50) { ctx.strokeStyle = "rgba(255,255,255,.25)"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(-14, -44); ctx.lineTo(-20, -36); ctx.stroke(); }
      ctx.fillStyle = "#111"; rr(-60, -40, 120, 5, 2); ctx.fill();
      var brake = o.brake, tl = brake ? "#ff2a2a" : NIGHT ? "#ff3030" : "#b3121a";
      ctx.fillStyle = tl; ctx.shadowColor = "#ff0000"; ctx.shadowBlur = brake ? 22 : NIGHT ? 16 : 0;
      ctx.beginPath(); ctx.moveTo(-54, -26); ctx.lineTo(-24, -27); ctx.lineTo(-24, -22); ctx.lineTo(-53, -21); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(54, -26); ctx.lineTo(24, -27); ctx.lineTo(24, -22); ctx.lineTo(53, -21); ctx.closePath(); ctx.fill();
      ctx.fillRect(-24, -26, 48, 2.5); ctx.shadowBlur = 0;
      ctx.fillStyle = "#1a1a1d"; rr(-40, -12, 80, 13, 3); ctx.fill();
      if (px > 34) { ctx.fillStyle = "#f2f2f2"; rr(-14, -19, 28, 8, 1.5); ctx.fill(); if (px > 90) { ctx.fillStyle = "#111"; ctx.font = "900 6px Arial"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(o.plate || "01 K 777 A", 0, -14.8); } }
      ctx.fillStyle = "#9aa0a6"; [-30, -22, 22, 30].forEach(function (x) { ctx.beginPath(); ctx.arc(x, -3, 3, 0, 7); ctx.fill(); });
      if (o.nitro) { ctx.globalCompositeOperation = "lighter"; [-26, 26].forEach(function (x) { var fl = ctx.createRadialGradient(x, 2, 0, x, 6, 16 + Math.random() * 10); fl.addColorStop(0, "#ffffff"); fl.addColorStop(0.3, "#4dd2ff"); fl.addColorStop(1, "rgba(0,80,255,0)"); ctx.fillStyle = fl; ctx.beginPath(); ctx.arc(x, 6, 26, 0, 7); ctx.fill(); }); ctx.globalCompositeOperation = "source-over"; }
      if (o.shield) { ctx.strokeStyle = "rgba(77,210,255," + (0.5 + 0.3 * Math.sin(X.t * 20)) + ")"; ctx.lineWidth = 4; ctx.shadowColor = "#4dd2ff"; ctx.shadowBlur = 18; ctx.beginPath(); ctx.ellipse(0, -22, 80, 46, 0, 0, 7); ctx.stroke(); ctx.shadowBlur = 0; }
      ctx.restore();
    }
    function drawBigRear(cx, cy, px, t) {
      if (px < 3) return;
      var hgt = px * (t.t === "avtobus" ? 1.25 : 1.32), c = NIGHT ? lit(t.col, 1.5) : t.col;
      ctx.fillStyle = "rgba(0,0,0,.45)"; ctx.beginPath(); ctx.ellipse(cx, cy + px * 0.02, px * 0.56, px * 0.06, 0, 0, 7); ctx.fill();
      ctx.fillStyle = "#0d0d0f"; ctx.fillRect(cx - px * 0.47, cy - px * 0.12, px * 0.16, px * 0.13); ctx.fillRect(cx + px * 0.31, cy - px * 0.12, px * 0.16, px * 0.13);
      var g = ctx.createLinearGradient(cx - px / 2, 0, cx + px / 2, 0); g.addColorStop(0, shade(c, 0.7)); g.addColorStop(0.5, c); g.addColorStop(1, shade(c, 0.7));
      ctx.fillStyle = g; rr(cx - px / 2, cy - hgt, px, hgt - px * 0.08, px * 0.04); ctx.fill();
      if (t.t === "avtobus") { ctx.fillStyle = "#101820"; rr(cx - px * 0.42, cy - hgt * 0.92, px * 0.84, hgt * 0.36, px * 0.03); ctx.fill(); if (px > 40) { ctx.fillStyle = "#ffcf33"; ctx.font = "900 " + (px * 0.12) + "px " + FONT; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(t.num || "45", cx, cy - hgt * 0.45); } }
      else { ctx.strokeStyle = shade(c, 0.6); ctx.lineWidth = Math.max(1, px * 0.01); for (var k = 1; k < 4; k++) { ctx.beginPath(); ctx.moveTo(cx - px * 0.5 + k * px * 0.25, cy - hgt); ctx.lineTo(cx - px * 0.5 + k * px * 0.25, cy - px * 0.1); ctx.stroke(); } if (px > 50) { ctx.fillStyle = shade(c, 0.45); ctx.font = "900 " + (px * 0.09) + "px " + FONT; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("TOSHKENT", cx, cy - hgt * 0.55); } }
      ctx.fillStyle = "#c31313"; ctx.shadowColor = "#ff0000"; ctx.shadowBlur = NIGHT ? 14 : 0;
      ctx.fillRect(cx - px * 0.46, cy - px * 0.3, px * 0.08, px * 0.12); ctx.fillRect(cx + px * 0.38, cy - px * 0.3, px * 0.08, px * 0.12); ctx.shadowBlur = 0;
    }

    function drawSprite(sp, x, y, ppu, fog) {
      var t = sp.t, w, h, i;
      if (fog > 0.02) ctx.globalAlpha = Math.max(0.08, 1 - fog * 0.95);
      if (t === "bino") {
        w = sp.w * ppu; h = sp.h * ppu; var bx = x - w / 2, by = y - h, bc = lit(sp.c);
        if (w < 1) { ctx.globalAlpha = 1; return; }
        var sd = (sp.off < 0 ? 1 : -1), sw = w * 0.22;
        poly([sp.off < 0 ? bx + w : bx, by, sp.off < 0 ? bx + w + sw : bx - sw, by + h * 0.04, sp.off < 0 ? bx + w + sw : bx - sw, y, sp.off < 0 ? bx + w : bx, y], lit(sp.c, 0.62));
        ctx.fillStyle = bc; ctx.fillRect(bx, by, w, h);
        ctx.fillStyle = lit(sp.c, 0.78); ctx.fillRect(bx, by, w, Math.max(1, h * 0.025));
        if (w > 18) {
          var cols = clamp(Math.round(sp.w / 330), 2, 7), rows = clamp(Math.round(sp.h / 420), 3, 18), ww = w / cols, hh = (h * 0.94) / rows;
          for (var c = 0; c < cols; c++) for (var r = 0; r < rows; r++) {
            var on = NIGHT ? hash(sp.sd + c * 31 + r * 7) > 0.45 : false;
            ctx.fillStyle = on ? (hash(sp.sd + r) > 0.5 ? "#ffd77a" : "#ffe9b0") : NIGHT ? "#1b2333" : OPT.payt === "shom" ? "#e9a77b" : (r + c) % 3 ? "#7fa6c9" : "#9cc0de";
            ctx.fillRect(bx + c * ww + ww * 0.18, by + h * 0.05 + r * hh + hh * 0.2, ww * 0.64, hh * 0.55);
          }
          ctx.fillStyle = "#2a2d33"; ctx.fillRect(bx + w * 0.4, y - Math.min(h * 0.08, w * 0.3), w * 0.2, Math.min(h * 0.08, w * 0.3));
        }
        void sd;
      } else if (t === "daraxt") {
        var z = sp.sz || 1;
        if (sp.k === "archa") {
          w = 1100 * z * ppu; h = 2300 * z * ppu; if (w < 1) { ctx.globalAlpha = 1; return; }
          ctx.fillStyle = lit("#4a3220"); ctx.fillRect(x - w * 0.06, y - h * 0.18, w * 0.12, h * 0.18);
          for (i = 0; i < 3; i++) { var ty = y - h * (0.15 + i * 0.26), tw = w * (0.5 - i * 0.12); poly([x, ty - h * 0.36, x + tw, ty, x - tw, ty], lit(i % 2 ? "#1f5a2a" : "#245f2e")); if (sp.qor) poly([x, ty - h * 0.36, x + tw * 0.45, ty - h * 0.2, x - tw * 0.45, ty - h * 0.2], lit("#f4f8ff")); }
        } else if (sp.k === "terak") {
          w = 600 * z * ppu; h = 3000 * z * ppu; if (w < 1) { ctx.globalAlpha = 1; return; }
          ctx.fillStyle = lit("#5b4632"); ctx.fillRect(x - w * 0.08, y - h * 0.2, w * 0.16, h * 0.2);
          ctx.fillStyle = lit("#3f7f2f"); ctx.beginPath(); ctx.ellipse(x, y - h * 0.58, w * 0.42, h * 0.42, 0, 0, 7); ctx.fill();
          ctx.fillStyle = lit("#4f9238"); ctx.beginPath(); ctx.ellipse(x - w * 0.1, y - h * 0.65, w * 0.22, h * 0.3, 0, 0, 7); ctx.fill();
        } else {
          w = 1300 * z * ppu; h = 1800 * z * ppu; if (w < 1) { ctx.globalAlpha = 1; return; }
          ctx.fillStyle = lit("#5b4632"); ctx.fillRect(x - w * 0.07, y - h * 0.4, w * 0.14, h * 0.4);
          ctx.fillStyle = lit("#2f6e2a"); ctx.beginPath(); ctx.arc(x, y - h * 0.62, w * 0.42, 0, 7); ctx.fill();
          ctx.fillStyle = lit("#3d8a33"); ctx.beginPath(); ctx.arc(x - w * 0.14, y - h * 0.7, w * 0.26, 0, 7); ctx.fill(); ctx.beginPath(); ctx.arc(x + w * 0.18, y - h * 0.58, w * 0.24, 0, 7); ctx.fill();
        }
      } else if (t === "chiroq") {
        h = 2700 * ppu; w = Math.max(1, 70 * ppu); if (h < 3) { ctx.globalAlpha = 1; return; }
        var ax = x - sp.s * h * 0.28;
        ctx.fillStyle = lit("#4a4f58"); ctx.fillRect(x - w / 2, y - h, w, h); ctx.fillRect(Math.min(x, ax), y - h, Math.abs(ax - x), Math.max(1, w * 0.6));
        ctx.fillStyle = NIGHT || OPT.payt === "shom" ? "#fff4c9" : "#d9d9d9"; ctx.beginPath(); ctx.ellipse(ax, y - h + w, w * 2.2, w * 0.9, 0, 0, 7); ctx.fill();
        if (NIGHT) { ctx.globalCompositeOperation = "lighter"; var lg = ctx.createRadialGradient(ax, y - h, 0, ax, y - h, h * 0.35); lg.addColorStop(0, "rgba(255,220,150,.45)"); lg.addColorStop(1, "rgba(255,200,120,0)"); ctx.fillStyle = lg; ctx.beginPath(); ctx.arc(ax, y - h, h * 0.35, 0, 7); ctx.fill(); ctx.globalCompositeOperation = "source-over"; }
      } else if (t === "reklama" || t === "belgi") {
        var big = t === "reklama"; w = (big ? 2200 : 900) * ppu; h = (big ? 2400 : 1500) * ppu; if (w < 2) { ctx.globalAlpha = 1; return; }
        ctx.fillStyle = lit("#555b66"); ctx.fillRect(x - w * 0.3, y - h * 0.55, Math.max(1, w * 0.04), h * 0.55); ctx.fillRect(x + w * 0.26, y - h * 0.55, Math.max(1, w * 0.04), h * 0.55);
        var bh = h * (big ? 0.45 : 0.4);
        ctx.fillStyle = big ? lit("#6b21a8") : lit("#1f6f3f"); rr(x - w / 2, y - h, w, bh, w * 0.03); ctx.fill();
        ctx.strokeStyle = "#fff"; ctx.lineWidth = Math.max(1, w * 0.012); ctx.stroke();
        if (w > 40) { ctx.fillStyle = big ? "#ffd23f" : "#fff"; ctx.font = "900 " + Math.min(bh * 0.42, w / Math.max(5, sp.tx.length * 0.58)) + "px " + FONT; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(sp.tx, x, y - h + bh / 2); }
        if (NIGHT && big) { ctx.globalCompositeOperation = "lighter"; ctx.fillStyle = "rgba(160,90,255,.18)"; ctx.fillRect(x - w * 0.55, y - h * 1.05, w * 1.1, bh * 1.2); ctx.globalCompositeOperation = "source-over"; }
      } else if (t === "banner") {
        w = sp.w * ppu; h = 2700 * ppu; if (w < 3) { ctx.globalAlpha = 1; return; }
        var bh2 = h * 0.5, bx2 = x - w / 2, by2 = y - h, cm = sp.kind === "m";
        ctx.fillStyle = lit("#4b515c"); ctx.fillRect(x - w * 0.32, y - h * 0.5, Math.max(1, w * 0.035), h * 0.5); ctx.fillRect(x + w * 0.285, y - h * 0.5, Math.max(1, w * 0.035), h * 0.5);
        var bg = ctx.createLinearGradient(0, by2, 0, by2 + bh2);
        if (cm) { bg.addColorStop(0, lit("#fff3d6")); bg.addColorStop(1, lit("#ecd3a0")); } else if (sp.kind === "d") { bg.addColorStop(0, lit("#1f7a3e")); bg.addColorStop(1, lit("#135c2c")); } else { bg.addColorStop(0, lit("#2347a8")); bg.addColorStop(1, lit("#16307a")); }
        ctx.fillStyle = bg; rr(bx2, by2, w, bh2, w * 0.025); ctx.fill();
        ctx.strokeStyle = cm ? lit("#8a5a1c") : "#ffffff"; ctx.lineWidth = Math.max(1, w * 0.012); ctx.stroke();
        if (w > 45) {
          ctx.textAlign = "center"; ctx.textBaseline = "middle";
          ctx.fillStyle = cm ? lit("#8a5a1c") : "#ffd23f"; ctx.font = "800 " + Math.max(7, bh2 * 0.13) + "px " + FONT; ctx.fillText(sp.tag, x, by2 + bh2 * 0.17);
          var fsz = bh2 * (cm ? 0.2 : 0.3), lines = wrapTxt(sp.tx, w * 0.9, fsz, cm ? "italic 800 " : "900 ");
          while (lines.length > (cm ? 3 : 2) && fsz > 6) { fsz *= 0.85; lines = wrapTxt(sp.tx, w * 0.9, fsz, cm ? "italic 800 " : "900 "); }
          ctx.fillStyle = cm ? lit("#3b2410") : "#ffffff"; ctx.font = (cm ? "italic 800 " : "900 ") + fsz + "px " + FONT;
          var ly0 = by2 + bh2 * 0.6 - (lines.length - 1) * fsz * 0.55; lines.forEach(function (ln, k) { ctx.fillText(ln, x, ly0 + k * fsz * 1.1); });
        }
        if (NIGHT) { ctx.globalCompositeOperation = "lighter"; ctx.fillStyle = cm ? "rgba(255,210,140,.14)" : "rgba(120,170,255,.14)"; ctx.fillRect(bx2 - w * 0.04, by2 - bh2 * 0.06, w * 1.08, bh2 * 1.12); ctx.globalCompositeOperation = "source-over"; }
      } else if (t === "peshtoq") {
        var hw = RW * 1.12 * ppu; if (hw < 8) { ctx.globalAlpha = 1; return; }
        var ph2 = 3200 * ppu, bh3 = 900 * ppu, pw2 = Math.max(2, 120 * ppu);
        ctx.fillStyle = lit("#59606b"); ctx.fillRect(x - hw - pw2, y - ph2, pw2, ph2); ctx.fillRect(x + hw, y - ph2, pw2, ph2); ctx.fillRect(x - hw - pw2, y - ph2, hw * 2 + pw2 * 2, Math.max(2, 90 * ppu));
        var gx2 = x - hw * 0.62, gw2 = hw * 1.24, gy2 = y - ph2 + 60 * ppu;
        ctx.fillStyle = lit("#1f7a3e"); rr(gx2, gy2, gw2, bh3, bh3 * 0.08); ctx.fill(); ctx.strokeStyle = "#fff"; ctx.lineWidth = Math.max(1, bh3 * 0.03); ctx.stroke();
        if (gw2 > 70) {
          ctx.textAlign = "center"; ctx.textBaseline = "middle";
          ctx.fillStyle = "#ffd23f"; ctx.font = "800 " + bh3 * 0.17 + "px " + FONT; ctx.fillText(sp.tag + ":  " + sp.tx, x, gy2 + bh3 * 0.22);
          var me0 = CUR_ME, vk = me0 ? Math.round(me0.sp) : 0, vm = (vk / 3.6);
          ctx.fillStyle = "#fff"; ctx.font = "900 " + bh3 * 0.2 + "px " + FONT; ctx.fillText("Sizning tezligingiz: " + vk + " km/soat = " + vm.toFixed(1).replace(".", ",") + " m/s", x, gy2 + bh3 * 0.52);
          ctx.font = "700 " + bh3 * 0.15 + "px " + FONT; ctx.fillStyle = "#c8f7d4"; ctx.fillText(vk > 5 ? "1 km ni " + (3600 / Math.max(1, vk)).toFixed(1).replace(".", ",") + " soniyada bosib o'tasiz  (t = s / v)" : "Gazni bosing — tezlik oshsin!", x, gy2 + bh3 * 0.8);
        }
      } else if (t === "bekat") {
        w = 1800 * ppu; h = 1100 * ppu; if (w < 2) { ctx.globalAlpha = 1; return; }
        ctx.fillStyle = lit("#2d6cdf"); ctx.fillRect(x - w / 2, y - h, w, h * 0.12);
        ctx.fillStyle = "rgba(170,210,255,.35)"; ctx.fillRect(x - w / 2, y - h * 0.88, w, h * 0.7);
        ctx.fillStyle = lit("#555"); ctx.fillRect(x - w / 2, y - h, Math.max(1, w * 0.02), h); ctx.fillRect(x + w / 2 - w * 0.02, y - h, Math.max(1, w * 0.02), h);
        if (w > 50) { ctx.fillStyle = "#fff"; ctx.font = "800 " + (h * 0.09) + "px " + FONT; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("🚌 Bekat", x, y - h * 0.94); }
      } else if (t === "svetofor") {
        h = 2400 * ppu; w = Math.max(1, 70 * ppu); if (h < 4) { ctx.globalAlpha = 1; return; }
        ctx.fillStyle = lit("#3a3f47"); ctx.fillRect(x - w / 2, y - h, w, h);
        var bxw = w * 5, bxh = w * 13; rrf(x - bxw / 2, y - h - bxh * 0.2, bxw, bxh, w, "#111");
        var ph = 0; /* svetofor doim yashil */ ["#ff2a2a", "#ffcc00", "#22e05a"].forEach(function (cc, k) { ctx.fillStyle = (2 - k) === ph ? cc : "#2a2a2a"; if ((2 - k) === ph) { ctx.shadowColor = cc; ctx.shadowBlur = 12; } ctx.beginPath(); ctx.arc(x, y - h + k * bxh * 0.3 + bxh * 0.08, bxw * 0.3, 0, 7); ctx.fill(); ctx.shadowBlur = 0; });
      } else if (t === "tusiq") {
        w = 90 * ppu; h = 500 * ppu; if (h < 2) { ctx.globalAlpha = 1; return; }
        ctx.fillStyle = lit("#8d949e"); ctx.fillRect(x - w / 2, y - h * 0.8, Math.max(1, w), h * 0.8);
        if (NIGHT) { ctx.fillStyle = "#ffb347"; ctx.fillRect(x - w / 2, y - h * 0.75, Math.max(1, w), Math.max(1, h * 0.08)); }
      } else if (t === "tosh") {
        var zz = sp.sz || 1; w = 900 * zz * ppu; h = 600 * zz * ppu; if (w < 2) { ctx.globalAlpha = 1; return; }
        poly([x - w / 2, y, x - w * 0.38, y - h * 0.7, x - w * 0.05, y - h, x + w * 0.35, y - h * 0.75, x + w / 2, y], lit("#7a7468"));
        poly([x - w * 0.05, y - h, x + w * 0.35, y - h * 0.75, x + w / 2, y, x + w * 0.1, y], lit("#5f5a51"));
        if (sp.qor) poly([x - w * 0.38, y - h * 0.7, x - w * 0.05, y - h, x + w * 0.35, y - h * 0.75, x, y - h * 0.6], lit("#f4f8ff"));
      } else if (t === "kaktus") {
        var kz = sp.sz || 1; w = 500 * kz * ppu; h = 1300 * kz * ppu; if (w < 1) { ctx.globalAlpha = 1; return; }
        ctx.fillStyle = lit("#3d7a35"); rr(x - w * 0.15, y - h, w * 0.3, h, w * 0.15); ctx.fill();
        rr(x - w * 0.5, y - h * 0.65, w * 0.22, h * 0.35, w * 0.11); ctx.fill(); ctx.fillRect(x - w * 0.5, y - h * 0.36, w * 0.4, w * 0.18);
        rr(x + w * 0.28, y - h * 0.8, w * 0.22, h * 0.35, w * 0.11); ctx.fill(); ctx.fillRect(x + w * 0.1, y - h * 0.5, w * 0.4, w * 0.18);
      } else if (t === "saksovul") {
        var sz = sp.sz || 1; w = 1200 * sz * ppu; h = 800 * sz * ppu; if (w < 1) { ctx.globalAlpha = 1; return; }
        ctx.strokeStyle = lit("#6b5a3e"); ctx.lineWidth = Math.max(1, w * 0.03); for (i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + (i - 2) * w * 0.18, y - h * (0.6 + hash(i + sz) * 0.4)); ctx.stroke(); }
        ctx.fillStyle = lit("#8a9a5b"); for (i = 0; i < 5; i++) { ctx.beginPath(); ctx.arc(x + (i - 2) * w * 0.18, y - h * (0.6 + hash(i + sz) * 0.4), w * 0.12, 0, 7); ctx.fill(); }
      } else if (t === "ustun") {
        h = 2500 * ppu; w = Math.max(1, 80 * ppu); if (h < 3) { ctx.globalAlpha = 1; return; }
        ctx.fillStyle = lit("#6b5234"); ctx.fillRect(x - w / 2, y - h, w, h); ctx.fillRect(x - w * 5, y - h * 0.95, w * 10, Math.max(1, w * 0.8));
      } else if (t === "uy") {
        w = 2600 * ppu; h = 1500 * ppu; if (w < 2) { ctx.globalAlpha = 1; return; }
        ctx.fillStyle = lit(sp.c); ctx.fillRect(x - w / 2, y - h, w, h);
        poly([x - w * 0.58, y - h, x, y - h * 1.6, x + w * 0.58, y - h], lit(sp.r));
        ctx.fillStyle = NIGHT ? "#ffd77a" : lit("#6d8fb0"); ctx.fillRect(x - w * 0.36, y - h * 0.7, w * 0.18, h * 0.3); ctx.fillRect(x + w * 0.18, y - h * 0.7, w * 0.18, h * 0.3);
        ctx.fillStyle = lit("#6b4a2a"); ctx.fillRect(x - w * 0.07, y - h * 0.55, w * 0.14, h * 0.55);
      } else if (t === "qorbobo") {
        w = 700 * ppu; if (w < 2) { ctx.globalAlpha = 1; return; }
        ctx.fillStyle = lit("#ffffff"); ctx.beginPath(); ctx.arc(x, y - w * 0.5, w * 0.5, 0, 7); ctx.fill(); ctx.beginPath(); ctx.arc(x, y - w * 1.25, w * 0.35, 0, 7); ctx.fill(); ctx.beginPath(); ctx.arc(x, y - w * 1.75, w * 0.25, 0, 7); ctx.fill();
        poly([x, y - w * 1.75, x + w * 0.35, y - w * 1.7, x, y - w * 1.68], "#ff8a00"); ctx.fillStyle = "#c62828"; ctx.fillRect(x - w * 0.3, y - w * 1.55, w * 0.6, w * 0.1);
      } else if (t === "start") {
        // start chizig'i — yo'l bo'ylab shaxmat
      }
      ctx.globalAlpha = 1;
    }

    function drawObstacle(ob, x, y, ppu, fog) {
      var d = OB[ob.t], w = d.w * RW * ppu, h;
      if (w < 1.5) return;
      if (fog > 0.02) ctx.globalAlpha = Math.max(0.1, 1 - fog * 0.95);
      if (ob.t === "konus") {
        h = d.h * ppu; poly([x, y - h, x + w * 0.42, y, x - w * 0.42, y], lit("#ff7a00"));
        ctx.fillStyle = "#fff"; ctx.fillRect(x - w * 0.22, y - h * 0.55, w * 0.44, h * 0.14);
        ctx.fillStyle = lit("#cc5200"); ctx.fillRect(x - w * 0.55, y - h * 0.06, w * 1.1, h * 0.08);
      } else if (ob.t === "moy") {
        ctx.fillStyle = "#07070a"; ctx.beginPath(); ctx.ellipse(x, y - w * 0.04, w * 0.5, Math.max(1, w * 0.12), 0, 0, 7); ctx.fill();
        ctx.fillStyle = "rgba(140,90,255,.45)"; ctx.beginPath(); ctx.ellipse(x - w * 0.12, y - w * 0.06, w * 0.18, Math.max(1, w * 0.035), 0, 0, 7); ctx.fill();
        ctx.fillStyle = "rgba(80,220,255,.35)"; ctx.beginPath(); ctx.ellipse(x + w * 0.15, y - w * 0.03, w * 0.12, Math.max(1, w * 0.025), 0, 0, 7); ctx.fill();
      } else if (ob.t === "tosiq") {
        h = d.h * ppu; var st = 6;
        ctx.fillStyle = lit("#666"); ctx.fillRect(x - w * 0.42, y - h * 0.5, w * 0.05, h * 0.5); ctx.fillRect(x + w * 0.37, y - h * 0.5, w * 0.05, h * 0.5);
        for (var s = 0; s < st; s++) { ctx.fillStyle = s % 2 ? lit("#ffffff") : lit("#e10600"); ctx.fillRect(x - w / 2 + s * w / st, y - h, w / st + 0.5, h * 0.55); }
        if (w > 30) { ctx.fillStyle = "#ffd400"; ctx.shadowColor = "#ffd400"; ctx.shadowBlur = 12; [x - w * 0.42, x + w * 0.42].forEach(function (lx) { ctx.beginPath(); ctx.arc(lx, y - h * 1.06, w * 0.03, 0, 7); ctx.fill(); }); ctx.shadowBlur = 0; }
      } else if (ob.t === "chuqur") {
        ctx.fillStyle = lit("#1a1410"); ctx.beginPath(); ctx.ellipse(x, y - w * 0.04, w * 0.5, Math.max(1, w * 0.11), 0, 0, 7); ctx.fill();
        ctx.strokeStyle = lit("#5a4a3a"); ctx.lineWidth = Math.max(1, w * 0.025); ctx.stroke();
      } else if (ob.t === "quduq") {
        ctx.fillStyle = lit("#7d828a"); ctx.beginPath(); ctx.ellipse(x, y - w * 0.04, w * 0.55, Math.max(1, w * 0.14), 0, 0, 7); ctx.fill();
        ctx.fillStyle = "#020203"; ctx.beginPath(); ctx.ellipse(x, y - w * 0.04, w * 0.42, Math.max(1, w * 0.1), 0, 0, 7); ctx.fill();
        ctx.fillStyle = lit("#4b4f55"); ctx.beginPath(); ctx.ellipse(x + w * 0.78, y - w * 0.02, w * 0.36, Math.max(1, w * 0.09), 0, 0, 7); ctx.fill();
        if (w > 30) { ctx.strokeStyle = lit("#2c2f33"); ctx.lineWidth = Math.max(1, w * 0.015); for (var g = -2; g <= 2; g++) { ctx.beginPath(); ctx.moveTo(x + w * 0.78 + g * w * 0.1, y - w * 0.09); ctx.lineTo(x + w * 0.78 + g * w * 0.1, y + w * 0.05); ctx.stroke(); } }
        if (w > 22) { poly([x - w * 0.75, y - w * 0.02, x - w * 0.62, y - w * 0.4, x - w * 0.49, y - w * 0.02], lit("#ffcc00")); ctx.fillStyle = "#000"; ctx.font = "900 " + w * 0.2 + "px " + FONT; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("!", x - w * 0.62, y - w * 0.13); }
      } else if (ob.t === "suv") {
        ctx.fillStyle = lit("#2b2620"); ctx.beginPath(); ctx.ellipse(x, y - w * 0.04, w * 0.5, Math.max(1, w * 0.12), 0, 0, 7); ctx.fill();
        var sg = ctx.createLinearGradient(0, y - w * 0.12, 0, y); sg.addColorStop(0, NIGHT ? "rgba(60,80,120,.8)" : "rgba(150,190,230,.85)"); sg.addColorStop(1, "rgba(60,90,130,.85)");
        ctx.fillStyle = sg; ctx.beginPath(); ctx.ellipse(x, y - w * 0.045, w * 0.44, Math.max(1, w * 0.095), 0, 0, 7); ctx.fill();
        ctx.strokeStyle = "rgba(255,255,255,.35)"; ctx.lineWidth = Math.max(1, w * 0.01); ctx.beginPath(); ctx.ellipse(x - w * 0.1, y - w * 0.05, w * 0.15 + (X.t * w * 0.1) % (w * 0.2), Math.max(1, w * 0.03), 0, 0, 7); ctx.stroke();
      } else if (ob.t === "tamir") {
        h = d.h * ppu;
        ctx.fillStyle = lit("#555"); ctx.fillRect(x - w * 0.05, y - h * 0.5, w * 0.1, h * 0.5);
        poly([x, y - h, x + w * 0.5, y - h * 0.45, x - w * 0.5, y - h * 0.45], lit("#ffffff")); poly([x, y - h * 0.94, x + w * 0.42, y - h * 0.5, x - w * 0.42, y - h * 0.5], lit("#e10600"));
        poly([x, y - h * 0.86, x + w * 0.3, y - h * 0.54, x - w * 0.3, y - h * 0.54], lit("#ffffff"));
        if (w > 18) { ctx.fillStyle = "#111"; ctx.font = "900 " + w * 0.3 + "px " + FONT; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("⚒", x, y - h * 0.64); }
        if (NIGHT && Math.sin(X.t * 8) > 0) { ctx.fillStyle = "#ffb300"; ctx.shadowColor = "#ffb300"; ctx.shadowBlur = 18; ctx.beginPath(); ctx.arc(x, y - h * 1.04, w * 0.06, 0, 7); ctx.fill(); ctx.shadowBlur = 0; }
      } else if (ob.t === "nitro") {
        ctx.fillStyle = "rgba(0,180,255,.35)"; ctx.fillRect(x - w / 2, y - w * 0.22, w, w * 0.22);
        ctx.strokeStyle = "#7fe3ff"; ctx.lineWidth = Math.max(1, w * 0.04); ctx.shadowColor = "#4dd2ff"; ctx.shadowBlur = 12;
        for (var c = 0; c < 2; c++) { var yy = y - w * (0.05 + c * 0.09) - (X.t * w * 0.3) % (w * 0.09); ctx.beginPath(); ctx.moveTo(x - w * 0.3, yy); ctx.lineTo(x, yy - w * 0.06); ctx.lineTo(x + w * 0.3, yy); ctx.stroke(); }
        ctx.shadowBlur = 0;
      }
      ctx.globalAlpha = 1;
    }
    function drawGate(rw, li, x, y, ppu, me) {
      var o = rw.ops[li], w = 0.54 * RW * ppu, hgt = w * 0.55, done = rw.done[me.i];
      if (done === li || w < 3) return;
      ctx.globalAlpha = done != null ? 0.35 : 1;
      var col = o.sign > 0 ? "#22c55e" : "#ef4444", L = x - w / 2;
      ctx.fillStyle = lit("#dddddd"); ctx.fillRect(L - 2, y - hgt * 1.6, Math.max(2, w * 0.04), hgt * 1.6); ctx.fillRect(L + w - Math.max(2, w * 0.04) + 2, y - hgt * 1.6, Math.max(2, w * 0.04), hgt * 1.6);
      ctx.fillStyle = col + "dd"; ctx.strokeStyle = "#fff"; ctx.lineWidth = Math.max(1, hgt * 0.05); rr(L, y - hgt * 1.6, w, hgt * 0.75, Math.max(2, hgt * 0.12)); ctx.fill(); ctx.stroke();
      ctx.fillStyle = col + "33"; ctx.fillRect(L, y - hgt * 0.85, w, hgt * 0.85);
      if (hgt > 6) { ctx.fillStyle = "#fff"; ctx.font = "900 " + Math.min(hgt * 0.55, w / Math.max(3, o.s.length * 0.6)) + "px " + FONT; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(o.s, x, y - hgt * 1.22); }
      ctx.globalAlpha = 1;
    }
    function drawArch(x, y, w, txt) {
      // yo'l ustidagi nazorat nuqtasi arkasi
      var h = w * 0.5;
      if (w < 6) return;
      ctx.fillStyle = lit("#1b1f2a"); ctx.fillRect(x - w - w * 0.05, y - h, w * 0.06, h); ctx.fillRect(x + w - w * 0.01, y - h, w * 0.06, h);
      var gb = ctx.createLinearGradient(0, y - h, 0, y - h * 0.78); gb.addColorStop(0, "#ffd23f"); gb.addColorStop(1, "#ff8a00");
      ctx.fillStyle = gb; ctx.fillRect(x - w, y - h, w * 2, h * 0.22);
      for (var k = 0; k < 16; k++) { ctx.fillStyle = k % 2 ? "#111" : "#fff"; ctx.fillRect(x - w + k * w / 8, y - h * 0.78, w / 8, h * 0.05); }
      if (w > 30) { ctx.fillStyle = "#111"; ctx.font = "900 " + Math.min(h * 0.14, w * 0.11) + "px " + FONT; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(txt, x, y - h * 0.89); }
    }

    /* ======================= FON ======================= */
    function drawSky(V, me) {
      var hy = V.y + V.h * 0.5, sk = ctx.createLinearGradient(0, V.y, 0, hy);
      if (OPT.havo === "tuman") { sk.addColorStop(0, lit("#8e99a6")); sk.addColorStop(1, FOGC); }
      else if (OPT.payt === "tun") { sk.addColorStop(0, "#01020a"); sk.addColorStop(1, "#101b33"); }
      else if (OPT.payt === "shom") { sk.addColorStop(0, "#1e2457"); sk.addColorStop(0.55, "#c2507a"); sk.addColorStop(0.85, "#ff8a4c"); sk.addColorStop(1, "#ffc27a"); }
      else if (OPT.havo === "yomgir" || OPT.havo === "qor") { sk.addColorStop(0, "#5d6774"); sk.addColorStop(1, "#a9b3bf"); }
      else { sk.addColorStop(0, "#2f7fd6"); sk.addColorStop(1, "#cfe9ff"); }
      ctx.fillStyle = sk; ctx.fillRect(V.x, V.y, V.w, hy - V.y + 2);
      var off = me.skyOff;
      if (OPT.payt === "tun" && OPT.havo !== "tuman") {
        ctx.fillStyle = "#fff"; stars.forEach(function (s) { var sx = V.x + ((s.x - off * 0.05) % 1 + 1) % 1 * V.w, sy = V.y + s.y * (hy - V.y); ctx.globalAlpha = 0.4 + 0.6 * Math.abs(Math.sin(X.t * s.tw + s.x * 10)); ctx.fillRect(sx, sy, s.r, s.r); }); ctx.globalAlpha = 1;
        var mx = V.x + V.w * (0.75 - off * 0.04 % 1), my = V.y + (hy - V.y) * 0.25; ctx.fillStyle = "#f3f0dc"; ctx.shadowColor = "#fffbe0"; ctx.shadowBlur = 30; ctx.beginPath(); ctx.arc(mx, my, V.h * 0.04, 0, 7); ctx.fill(); ctx.shadowBlur = 0;
      } else if (OPT.havo === "ochiq") {
        var sx2 = V.x + V.w * (0.7 - off * 0.04 % 1), sy2 = OPT.payt === "shom" ? hy - V.h * 0.06 : V.y + (hy - V.y) * 0.28;
        ctx.fillStyle = OPT.payt === "shom" ? "#ffcf7a" : "#fffbe6"; ctx.shadowColor = OPT.payt === "shom" ? "#ff9a3c" : "#fff6c0"; ctx.shadowBlur = 50; ctx.beginPath(); ctx.arc(sx2, sy2, V.h * (OPT.payt === "shom" ? 0.07 : 0.045), 0, 7); ctx.fill(); ctx.shadowBlur = 0;
        if (OPT.payt === "kun") { ctx.fillStyle = "rgba(255,255,255,.75)"; for (var c = 0; c < 6; c++) { var cx = V.x + ((c * 0.19 - off * 0.02) % 1 + 1) % 1 * V.w * 1.2 - V.w * 0.1, cy = V.y + (hy - V.y) * (0.15 + hash(c) * 0.35), cw = V.w * (0.06 + hash(c + 9) * 0.06); ctx.beginPath(); ctx.ellipse(cx, cy, cw, cw * 0.3, 0, 0, 7); ctx.ellipse(cx + cw * 0.5, cy - cw * 0.12, cw * 0.6, cw * 0.28, 0, 0, 7); ctx.ellipse(cx - cw * 0.5, cy + cw * 0.02, cw * 0.5, cw * 0.22, 0, 0, 7); ctx.fill(); } }
      }
      // uzoq qatlam
      var env = OPT.muhit, base = hy + 1, k, n = 40, i, xx;
      function layer(col, amp, freq, par, sharp, yoff) {
        ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(V.x, base);
        for (i = 0; i <= n; i++) { xx = i / n; var u = xx * freq + off * par, hgt = amp * (sharp ? Math.abs(Math.sin(u * 1.3) * 0.6 + Math.sin(u * 3.1) * 0.25 + Math.sin(u * 0.7) * 0.4) : (0.5 + 0.3 * Math.sin(u) + 0.2 * Math.sin(u * 2.3))); ctx.lineTo(V.x + xx * V.w, base - (yoff || 0) - hgt * V.h); }
        ctx.lineTo(V.x + V.w, base); ctx.closePath(); ctx.fill();
      }
      if (env === "shahar") {
        // shahar siluetlari
        for (k = 0; k < 2; k++) {
          ctx.fillStyle = k ? lit("#5b6376") : lit("#7c8496"); var bw = V.w / (k ? 14 : 22), sh = ((off * (k ? 0.5 : 0.25)) % 1 + 1) % 1 * V.w;
          for (i = -1; i < (k ? 15 : 23); i++) { var hh = V.h * (k ? 0.05 + hash(i + 77) * 0.11 : 0.04 + hash(i + 33) * 0.08), bxx = V.x + ((i * bw + sh) % (V.w + bw)) - bw; ctx.fillRect(bxx, base - hh, bw * 0.86, hh); if (NIGHT && k) { ctx.fillStyle = "#ffd77a"; for (var wv = 0; wv < 6; wv++) if (hash(i * 7 + wv) > 0.55) ctx.fillRect(bxx + bw * (0.15 + (wv % 3) * 0.25), base - hh + hh * (0.15 + Math.floor(wv / 3) * 0.3), bw * 0.1, hh * 0.08); ctx.fillStyle = lit("#5b6376"); } }
        }
        // TV minorasi
        var tx = V.x + ((0.3 - off * 0.25 * 0.3) % 1 + 1) % 1 * V.w; ctx.fillStyle = lit("#59616f"); ctx.fillRect(tx - 2, base - V.h * 0.2, 4, V.h * 0.2); ctx.beginPath(); ctx.arc(tx, base - V.h * 0.15, 6, 0, 7); ctx.fill(); if (NIGHT) { ctx.fillStyle = "#ff3b3b"; ctx.fillRect(tx - 1.5, base - V.h * 0.205, 3, 3); }
      } else if (env === "tog" || env === "qish") {
        layer(lit("#7f8fa8"), 0.17, 3, 0.25, true);
        ctx.save(); ctx.beginPath(); ctx.rect(V.x, V.y, V.w, base - V.h * 0.1 - V.y); ctx.clip(); layer(lit("#f4f7fb"), 0.17, 3, 0.25, true); ctx.restore();
        layer(lit(env === "qish" ? "#c7d2df" : "#3e5a43"), 0.08, 5, 0.5, false);
      } else if (env === "chol") {
        layer(lit("#d9a865"), 0.06, 2.2, 0.25, false); layer(lit("#c99555"), 0.04, 4, 0.5, false);
      } else {
        layer(lit("#5e8d6b"), 0.07, 2.5, 0.25, false); layer(lit("#3f7a3b"), 0.045, 6, 0.5, false);
      }
      if (FOG > 3) { ctx.fillStyle = FOGC; ctx.globalAlpha = Math.min(0.8, FOG / 14); ctx.fillRect(V.x, V.y, V.w, hy - V.y + 2); ctx.globalAlpha = 1; }
    }

    /* ======================= PROYEKSIYA VA DUNYONI CHIZISH ======================= */
    function project(p, cx, cy, cz, V) {
      p.camera.x = -cx; p.camera.y = (p.world.y || 0) - cy; p.camera.z = p.world.z - cz;
      var sc = CDEPTH / p.camera.z; p.screen.scale = sc;
      p.screen.x = V.x + V.w / 2 + sc * p.camera.x * V.w / 2;
      p.screen.y = V.y + V.h / 2 - sc * p.camera.y * V.h / 2;
      p.screen.w = sc * RW * V.w / 2;
    }
    function camOf(me) { return CAMS[me.human && me.i === 0 ? camMode : (me.cam || "orqa")] || CAMS.orqa; }
    function renderWorld(V, me) {
      CUR_ME = me;
      var C = camOf(me), DD = nPlayers() === 1 ? (W < 760 ? 170 : 240) : 150;
      var camZ = me.z - C.back; if (camZ < 0) camZ = 0;
      var base = seg(camZ), bp = (camZ % SEG) / SEG, ps = seg(me.z), pp = (me.z % SEG) / SEG;
      var py = ps.p1.world.y + (ps.p2.world.y - ps.p1.world.y) * pp;
      me.camY = py + C.h + (me.bob || 0);
      var maxy = V.y + V.h, x = 0, dx = -(base.curve * bp), n, s;
      var list = [];
      // dinamik obyektlarni segmentlarga bog'lash
      var bucket = {};
      function put(z, item) { var i = Math.floor(z / SEG); if (i < base.i || i > base.i + DD) return; (bucket[i] = bucket[i] || []).push(item); item._pct = (z % SEG) / SEG; }
      obs.forEach(function (o) { if (!o.done[me.i] || OB[o.t].flat) put(o.z, { ob: o }); });
      rows.forEach(function (rw) { put(rw.z, { row: rw }); });
      traffic.forEach(function (t) { put(t.z, { tr: t }); });
      racers.forEach(function (r) { if (r !== me) put(r.z, { car: r }); });
      cps.forEach(function (c) { put(c.z, { cp: c }); });
      for (n = 0; n < DD; n++) {
        s = segAt(base.i + n);
        s.fog = 1 - Math.exp(-Math.pow(n / DD, 2) * FOG);
        project(s.p1, me.x * RW - x, me.camY, camZ, V);
        project(s.p2, me.x * RW - x - dx, me.camY, camZ, V);
        x += dx; dx += s.curve;
        s.clip = maxy;
        if (s.p1.camera.z <= CDEPTH || s.p2.screen.y >= s.p1.screen.y || s.p2.screen.y >= maxy) { s.vis = false; continue; }
        s.vis = true; list.push(s);
        drawSegment(V, s);
        maxy = s.p2.screen.y;
      }
      // obyektlar: uzoqdan yaqinga
      for (n = DD - 1; n >= 0; n--) {
        s = segAt(base.i + n);
        if (!s.p1.camera || s.p1.camera.z <= CDEPTH * 0.5 || (!s.sprites.length && !bucket[s.i])) continue;
        var sc1 = s.p1.screen.scale, sw1 = s.p1.screen.w, clipY = s.clip, i, it;
        var needClip = s.clip < V.y + V.h - 1;
        if (needClip) { ctx.save(); ctx.beginPath(); ctx.rect(V.x, V.y, V.w, clipY - V.y); ctx.clip(); }
        if (s.rail && s.p2.camera.z > CDEPTH) drawRail(V, s);
        for (i = 0; i < s.sprites.length; i++) {
          var sp = s.sprites[i];
          if (sp.t === "start") { if (s.vis) drawStart(s); continue; }
          drawSprite(sp, s.p1.screen.x + sp.off * sw1, s.p1.screen.y, sc1 * V.w / 2, s.fog);
        }
        var b = bucket[s.i];
        if (b) {
          b.sort(function (a, c) { return a._pct - c._pct; }).reverse();
          for (i = 0; i < b.length; i++) {
            it = b[i]; var pc = it._pct, scl = sc1 + (s.p2.screen.scale - sc1) * pc, sx = s.p1.screen.x + (s.p2.screen.x - s.p1.screen.x) * pc, sy = s.p1.screen.y + (s.p2.screen.y - s.p1.screen.y) * pc, sww = sw1 + (s.p2.screen.w - sw1) * pc, ppu = scl * V.w / 2;
            if (scl <= 0 || !isFinite(sy)) continue;
            if (it.ob) drawObstacle(it.ob, sx + it.ob.x * sww, sy, ppu, s.fog);
            else if (it.row) { for (var li = 0; li < 3; li++) drawGate(it.row, li, sx + LANES[li] * sww, sy, ppu, me); }
            else if (it.tr) { if (it.tr.t === "sedan") drawCarRear(sx + it.tr.x * sww, sy, 600 * ppu, it.tr.col, { brake: it.tr.brk > 0, plate: "10 " + String.fromCharCode(65 + (it.tr.z | 0) % 26) + " " + (100 + (it.tr.z | 0) % 900) + " AA" }); else drawBigRear(sx + it.tr.x * sww, sy, 760 * ppu, it.tr); }
            else if (it.car) { drawCarRear(sx + it.car.x * sww, sy, 620 * ppu, it.car.col, { brake: it.car.braking, shield: it.car.shield > 0, nitro: it.car.boost > 0 }); if (it.car.human && ppu * 620 > 30) { ctx.fillStyle = "#fff"; ctx.font = "800 12px " + FONT; ctx.textAlign = "center"; ctx.fillText(PNAME[it.car.i], sx + it.car.x * sww, sy - ppu * 620 * 0.62); } }
            else if (it.cp) drawArch(sx, sy, sww * 1.15, "🏁 NAZORAT NUQTASI  +" + CP_SEC + " s");
          }
        }
        if (needClip) ctx.restore();
      }
      return ps;
    }
    function drawRail(V, s) {
      var a = s.p1.screen, b = s.p2.screen, ha = a.scale * 520 * V.h / 2, hb = b.scale * 520 * V.h / 2, ta = a.scale * 220 * V.h / 2, tb = b.scale * 220 * V.h / 2;
      if (s.fog > 0.02) ctx.globalAlpha = Math.max(0.1, 1 - s.fog);
      [-1.18, 1.18].forEach(function (o) {
        var xa = a.x + o * a.w, xb = b.x + o * b.w;
        poly([xa, a.y - ha, xb, b.y - hb, xb, b.y - hb + tb, xa, a.y - ha + ta], lit(s.i % 2 ? "#c9ced6" : "#b7bdc6"));
        poly([xa, a.y - ha + ta * 0.45, xb, b.y - hb + tb * 0.45, xb, b.y - hb + tb * 0.6, xa, a.y - ha + ta * 0.6], lit("#8d949e"));
      });
      ctx.globalAlpha = 1;
    }
    function drawStart(s) {
      var y1 = s.p1.screen.y, y2 = s.p2.screen.y, x1 = s.p1.screen.x, x2 = s.p2.screen.x, w1 = s.p1.screen.w, w2 = s.p2.screen.w, N = 12;
      for (var r = 0; r < 2; r++) for (var k = 0; k < N; k++) {
        var a = r / 2, b = (r + 1) / 2, ya = y1 + (y2 - y1) * a, yb = y1 + (y2 - y1) * b, xa = x1 + (x2 - x1) * a, xb = x1 + (x2 - x1) * b, wa = w1 + (w2 - w1) * a, wb = w1 + (w2 - w1) * b;
        var u0 = -1 + 2 * k / N, u1 = -1 + 2 * (k + 1) / N;
        poly([xa + u0 * wa, ya, xa + u1 * wa, ya, xb + u1 * wb, yb, xb + u0 * wb, yb], (k + r) % 2 ? "#111" : lit("#f2f2f2"));
      }
    }
    function drawSegment(V, s) {
      var x1 = s.p1.screen.x, y1 = s.p1.screen.y, w1 = s.p1.screen.w, x2 = s.p2.screen.x, y2 = s.p2.screen.y, w2 = s.p2.screen.w;
      var alt = Math.floor(s.i / 3) % 2, r1 = w1 / 7, r2 = w2 / 7, l1 = w1 / 40, l2 = w2 / 40;
      ctx.fillStyle = alt ? P.g1 : P.g2; ctx.fillRect(V.x, y2, V.w, y1 - y2 + 1);
      if (OPT.muhit === "shahar" || OPT.muhit === "tog") poly([x1 - w1 - r1 * 3.2, y1, x1 - w1, y1, x2 - w2, y2, x2 - w2 - r2 * 3.2, y2], P.walk), poly([x1 + w1 + r1 * 3.2, y1, x1 + w1, y1, x2 + w2, y2, x2 + w2 + r2 * 3.2, y2], P.walk);
      poly([x1 - w1 - r1, y1, x1 - w1, y1, x2 - w2, y2, x2 - w2 - r2, y2], alt ? P.rum1 : P.rum2);
      poly([x1 + w1 + r1, y1, x1 + w1, y1, x2 + w2, y2, x2 + w2 + r2, y2], alt ? P.rum1 : P.rum2);
      poly([x1 - w1, y1, x1 + w1, y1, x2 + w2, y2, x2 - w2, y2], alt ? P.road1 : P.road2);
      // chekka oq chiziqlar
      poly([x1 - w1 * 0.95, y1, x1 - w1 * 0.95 + l1, y1, x2 - w2 * 0.95 + l2, y2, x2 - w2 * 0.95, y2], P.lane);
      poly([x1 + w1 * 0.95, y1, x1 + w1 * 0.95 - l1, y1, x2 + w2 * 0.95 - l2, y2, x2 + w2 * 0.95, y2], P.lane);
      if (alt) [-0.33, 0.33].forEach(function (u) { poly([x1 + u * w1 - l1 / 2, y1, x1 + u * w1 + l1 / 2, y1, x2 + u * w2 + l2 / 2, y2, x2 + u * w2 - l2 / 2, y2], P.lane); });
      if (OPT.havo === "yomgir" && !alt && w1 > 40) { ctx.fillStyle = "rgba(200,220,255,.06)"; ctx.fillRect(x1 - w1 * 0.6, y2, w1 * 1.2, y1 - y2); }
      if (OPT.muhit === "qish" && alt) { ctx.fillStyle = "rgba(255,255,255,.18)"; poly([x1 - w1, y1, x1 - w1 * 0.75, y1, x2 - w2 * 0.75, y2, x2 - w2, y2], "rgba(255,255,255,.35)"); poly([x1 + w1, y1, x1 + w1 * 0.75, y1, x2 + w2 * 0.75, y2, x2 + w2, y2], "rgba(255,255,255,.35)"); }
      if (s.fog > 0.02) { ctx.globalAlpha = Math.min(1, s.fog); ctx.fillStyle = FOGC; ctx.fillRect(V.x, y2, V.w, y1 - y2 + 1); ctx.globalAlpha = 1; }
    }

    /* ======================= KABINA, KAPOT, RUL, PEDALLAR ======================= */
    function wheelGeom(V, me) {
      var cock = camMode === "kabina" && me.i === 0;
      var rr0 = cock ? Math.min(V.w * 0.17, V.h * 0.3) : Math.min(V.w * 0.2, V.h * 0.32);
      var def = { x: V.x + V.w / 2, y: cock ? V.y + V.h + rr0 * 0.3 : V.y + V.h * 0.98, r: rr0 };
      var hh = handsFor(me);
      if (hh && hh.length === 2) { var a = hh[0].pts[9], b = hh[1].pts[9]; return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, r: clamp(Math.hypot(b.x - a.x, b.y - a.y) / 2, 50, V.w * 0.4), cam: true }; }
      return def;
    }
    function drawWheel(V, me, small) {
      var g = wheelGeom(V, me), r = small ? g.r * 0.55 : g.r, cx = g.cam ? g.x : small ? V.x + V.w / 2 : g.x, cy = g.cam ? g.y : small ? V.y + V.h - r * 0.55 : g.y, a = me.wheel;
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(a);
      ctx.globalAlpha = g.cam ? 0.92 : 1;
      ctx.lineWidth = r * 0.16; ctx.strokeStyle = "#16171a"; ctx.beginPath(); ctx.arc(0, 0, r * 0.9, 0, 7); ctx.stroke();
      ctx.lineWidth = r * 0.05; ctx.strokeStyle = "rgba(255,255,255,.12)"; ctx.beginPath(); ctx.arc(0, 0, r * 0.95, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke();
      ctx.strokeStyle = "#e10600"; ctx.lineWidth = r * 0.17; ctx.beginPath(); ctx.arc(0, 0, r * 0.9, -Math.PI / 2 - 0.06, -Math.PI / 2 + 0.06); ctx.stroke();
      ctx.fillStyle = "#24262b"; [[-1, 0.05], [1, 0.05], [0, 1]].forEach(function (d) { ctx.save(); ctx.rotate(Math.atan2(d[1], d[0])); ctx.fillRect(r * 0.18, -r * 0.08, r * 0.66, r * 0.16); ctx.restore(); });
      var hg = ctx.createRadialGradient(0, -r * 0.05, 0, 0, 0, r * 0.3); hg.addColorStop(0, "#3a3d44"); hg.addColorStop(1, "#15161a");
      ctx.fillStyle = hg; ctx.beginPath(); ctx.arc(0, 0, r * 0.28, 0, 7); ctx.fill();
      ctx.fillStyle = "#ffd23f"; ctx.font = "900 " + r * 0.22 + "px " + FONT; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("K", 0, r * 0.01);
      if (!g.cam && !small) { // haydovchi qo'lqoplari
        [-1, 1].forEach(function (sd) { ctx.save(); ctx.rotate(sd * -0.25); ctx.fillStyle = "#2b2b30"; ctx.beginPath(); ctx.ellipse(sd * r * 0.9, -r * 0.05, r * 0.13, r * 0.2, sd * 0.3, 0, 7); ctx.fill(); ctx.fillStyle = "#3a3a42"; ctx.fillRect(sd * r * 0.9 - r * 0.09, -r * 0.2, r * 0.18, r * 0.06); ctx.restore(); });
      }
      ctx.restore(); ctx.globalAlpha = 1;
      if (g.cam) { ctx.fillStyle = "#fff"; ctx.font = "800 13px " + FONT; ctx.textAlign = "center"; ctx.shadowColor = "#000"; ctx.shadowBlur = 6; ctx.fillText(me.braking ? "✋ TORMOZ" : me.gas ? "✊ GAZ" : "rul", cx, cy + r + 18); ctx.shadowBlur = 0; }
    }
    function gauge(cx, cy, r, val, max, label, red, txt) {
      ctx.fillStyle = "rgba(5,7,12,.82)"; ctx.beginPath(); ctx.arc(cx, cy, r * 1.08, 0, 7); ctx.fill();
      ctx.strokeStyle = "#5b6170"; ctx.lineWidth = r * 0.04; ctx.beginPath(); ctx.arc(cx, cy, r * 1.05, 0, 7); ctx.stroke();
      var a0 = Math.PI * 0.75, a1 = Math.PI * 2.25, ticks = 10, i;
      for (i = 0; i <= ticks * 2; i++) { var a = a0 + (a1 - a0) * i / (ticks * 2), big = i % 2 === 0, rr0 = r * (big ? 0.78 : 0.86); ctx.strokeStyle = red && i / (ticks * 2) > red ? "#ff3b30" : "#d9e1f2"; ctx.lineWidth = big ? r * 0.035 : r * 0.02; ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * rr0, cy + Math.sin(a) * rr0); ctx.lineTo(cx + Math.cos(a) * r * 0.95, cy + Math.sin(a) * r * 0.95); ctx.stroke();
        if (big && r > 40 && i % 4 === 0) { ctx.fillStyle = "#cfd8ef"; ctx.font = "700 " + Math.round(r * 0.13) + "px " + FONT; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(Math.round(max * i / (ticks * 2) / (max > 100 ? 1 : 1)), cx + Math.cos(a) * r * 0.62, cy + Math.sin(a) * r * 0.62); } }
      var f = clamp(val / max, 0, 1.08), an = a0 + (a1 - a0) * f;
      ctx.strokeStyle = "#ff3d00"; ctx.lineWidth = r * 0.05; ctx.shadowColor = "#ff3d00"; ctx.shadowBlur = 10; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(an) * r * 0.86, cy + Math.sin(an) * r * 0.86); ctx.stroke(); ctx.shadowBlur = 0;
      ctx.fillStyle = "#222"; ctx.beginPath(); ctx.arc(cx, cy, r * 0.1, 0, 7); ctx.fill();
      ctx.fillStyle = "#fff"; ctx.font = "900 " + Math.round(r * 0.3) + "px " + FONT; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(txt, cx, cy + r * 0.42);
      ctx.fillStyle = "#8fa0c4"; ctx.font = "700 " + Math.round(clamp(r * 0.12, 8, 12)) + "px " + FONT; ctx.fillText(label, cx, cy + r * 0.68);
    }
    function drawCockpit(V, me) {
      var w = V.w, h = V.h, x0 = V.x, y0 = V.y;
      // yomg'ir tomchilari oynada va tozalagichlar
      if (OPT.havo === "yomgir" || OPT.havo === "qor") {
        ctx.fillStyle = OPT.havo === "qor" ? "rgba(255,255,255,.7)" : "rgba(200,220,255,.35)";
        drops.forEach(function (d) { var dx = x0 + d.x * w, dy = y0 + d.y * h; ctx.beginPath(); ctx.arc(dx, dy, d.r, 0, 7); ctx.fill(); });
        [-1, 1].forEach(function (sd) {
          var px = x0 + w * (sd < 0 ? 0.28 : 0.7), py = y0 + h * 0.72, ang = -Math.PI / 2 + Math.sin(wiper) * 1.25 - 0.1;
          ctx.strokeStyle = "#0c0c0e"; ctx.lineWidth = Math.max(3, w * 0.006); ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px + Math.cos(ang) * h * 0.5, py + Math.sin(ang) * h * 0.5); ctx.stroke();
        });
      }
      // tom va ustunlar
      var roof = ctx.createLinearGradient(0, y0, 0, y0 + h * 0.12); roof.addColorStop(0, "#08090b"); roof.addColorStop(1, "#1d1f24");
      ctx.fillStyle = roof; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x0 + w, y0); ctx.lineTo(x0 + w, y0 + h * 0.16); ctx.quadraticCurveTo(x0 + w / 2, y0 + h * 0.04, x0, y0 + h * 0.16); ctx.closePath(); ctx.fill();
      poly([x0, y0, x0 + w * 0.09, y0 + h * 0.13, x0 + w * 0.02, y0 + h * 0.8, x0, y0 + h * 0.8], "#121317");
      poly([x0 + w, y0, x0 + w * 0.91, y0 + h * 0.13, x0 + w * 0.98, y0 + h * 0.8, x0 + w, y0 + h * 0.8], "#121317");
      // orqani ko'rish oynasi
      var mw = Math.min(w * 0.22, 260), mh = mw * 0.28, mx = x0 + w / 2 - mw / 2, my = y0 + h * 0.06;
      ctx.fillStyle = "#0b0c0f"; rr(mx - 4, my - 4, mw + 8, mh + 8, mh * 0.3); ctx.fill();
      var mg = ctx.createLinearGradient(0, my, 0, my + mh); mg.addColorStop(0, OPT.payt === "tun" ? "#0d1426" : "#9fc4e6"); mg.addColorStop(0.55, OPT.payt === "tun" ? "#1a2030" : lit("#8a8f99")); mg.addColorStop(1, lit("#3c3f46"));
      ctx.fillStyle = mg; rr(mx, my, mw, mh, mh * 0.25); ctx.fill();
      ctx.save(); rr(mx, my, mw, mh, mh * 0.25); ctx.clip();
      racers.concat(traffic).forEach(function (o) { if (o === me) return; var dz = me.z - o.z; if (dz > 0 && dz < 160 * UPM) { var k = 1 - dz / (160 * UPM), cw = mw * 0.08 + k * mw * 0.25; ctx.fillStyle = o.col; ctx.fillRect(mx + mw / 2 - (o.x - me.x) * mw * 0.35 - cw / 2, my + mh * 0.55 + k * mh * 0.2 - cw * 0.3, cw, cw * 0.45); if (NIGHT) { ctx.fillStyle = "#fff6c9"; ctx.fillRect(mx + mw / 2 - (o.x - me.x) * mw * 0.35 - cw / 2, my + mh * 0.55 + k * mh * 0.2 - cw * 0.1, cw * 0.25, cw * 0.1); ctx.fillRect(mx + mw / 2 - (o.x - me.x) * mw * 0.35 + cw / 4, my + mh * 0.55 + k * mh * 0.2 - cw * 0.1, cw * 0.25, cw * 0.1); } } });
      ctx.restore();
      // panel (torpedo)
      var dy = y0 + h * 0.74, dg = ctx.createLinearGradient(0, dy - h * 0.05, 0, y0 + h); dg.addColorStop(0, "#2a2c32"); dg.addColorStop(0.2, "#17181c"); dg.addColorStop(1, "#08080a");
      ctx.fillStyle = dg; ctx.beginPath(); ctx.moveTo(x0, y0 + h); ctx.lineTo(x0, dy + h * 0.02); ctx.quadraticCurveTo(x0 + w * 0.25, dy - h * 0.06, x0 + w / 2, dy - h * 0.05); ctx.quadraticCurveTo(x0 + w * 0.75, dy - h * 0.06, x0 + w, dy + h * 0.02); ctx.lineTo(x0 + w, y0 + h); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "rgba(255,255,255,.08)"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x0, dy + h * 0.02); ctx.quadraticCurveTo(x0 + w * 0.25, dy - h * 0.06, x0 + w / 2, dy - h * 0.05); ctx.quadraticCurveTo(x0 + w * 0.75, dy - h * 0.06, x0 + w, dy + h * 0.02); ctx.stroke();
      // asboblar
      var wr = Math.min(w * 0.17, h * 0.3), gr = clamp(Math.min(w, h) * 0.085, 30, 80), gy = dy + gr * 1.05, gdx = wr * 1.0 + gr * 1.2;
      gauge(x0 + w / 2 - gdx, gy, gr, me.sp, 350, "km/soat", 0.82, String(Math.round(me.sp)));
      gauge(x0 + w / 2 + gdx, gy, gr, me.rpm / 1000, 10, "×1000 ob/min", 0.82, me.gear + (OPT.uzatma === "mexanik" ? "" : " A"));
      // markaziy ekran (rul ustida)
      var sw = Math.min(wr * 1.5, 260), sh = Math.max(34, h + wr * 0.3 - wr * 0.95 - (dy - h * 0.035) - 6), sx = x0 + w / 2 - sw / 2, sy = dy - h * 0.035;
      sh = Math.min(sh, gr * 1.2);
      ctx.fillStyle = "#050a14"; rr(sx, sy, sw, sh, 8); ctx.fill(); ctx.strokeStyle = "#2a3a5e"; ctx.lineWidth = 2; ctx.stroke();
      var place = 1 + racers.filter(function (o) { return o !== me && o.z > me.z; }).length;
      ctx.fillStyle = "#7fe3ff"; ctx.font = "800 " + Math.round(sh * 0.2) + "px " + FONT; ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.fillText(place + "-o'rin · " + (me.dist / 1000).toFixed(2) + " km", sx + sw / 2, sy + sh * 0.25);
      ctx.fillStyle = "#ffd23f"; ctx.fillText("🔥 " + (me.nitro ? new Array(me.nitro + 1).join("●") : "—") + (me.shield > 0 ? " 🛡" : ""), sx + sw / 2, sy + sh * 0.52);
      ctx.fillStyle = "#cfd8ef"; ctx.font = "700 " + Math.round(sh * 0.15) + "px " + FONT; ctx.fillText("🏁 nazorat: " + Math.max(0, (nextCP(me) - me.dist) / 1000).toFixed(2) + " km", sx + sw / 2, sy + sh * 0.78);
      drawWheel(V, me, false);
    }
    function drawHood(V, me) {
      var w = V.w, h = V.h, x0 = V.x, y0 = V.y, c = NIGHT ? lit(me.col, 1.5) : me.col;
      var hg = ctx.createLinearGradient(0, y0 + h * 0.8, 0, y0 + h); hg.addColorStop(0, shade(c, 1.15)); hg.addColorStop(1, shade(c, 0.5));
      ctx.fillStyle = hg; ctx.beginPath(); ctx.moveTo(x0 - w * 0.05, y0 + h); ctx.quadraticCurveTo(x0 + w * 0.1, y0 + h * 0.84, x0 + w / 2, y0 + h * 0.82); ctx.quadraticCurveTo(x0 + w * 0.9, y0 + h * 0.84, x0 + w * 1.05, y0 + h); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "rgba(255,255,255,.25)"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x0 + w * 0.42, y0 + h * 0.83); ctx.lineTo(x0 + w * 0.38, y0 + h); ctx.moveTo(x0 + w * 0.58, y0 + h * 0.83); ctx.lineTo(x0 + w * 0.62, y0 + h); ctx.stroke();
      ctx.fillStyle = "rgba(255,255,255,.12)"; ctx.beginPath(); ctx.ellipse(x0 + w * 0.5, y0 + h * 0.86, w * 0.18, h * 0.012, 0, 0, 7); ctx.fill();
    }
    function headlights(V, me) {
      if (!NIGHT && OPT.havo !== "tuman") return;
      var cock = camMode !== "orqa" && me.i === 0, by = V.y + V.h * (cock ? 0.85 : 0.9), cx = V.x + V.w / 2, hy = V.y + V.h * 0.52;
      ctx.save(); ctx.globalCompositeOperation = "lighter";
      var g = ctx.createLinearGradient(0, by, 0, hy); g.addColorStop(0, NIGHT ? "rgba(255,240,200,.35)" : "rgba(255,255,230,.12)"); g.addColorStop(1, "rgba(255,240,200,0)");
      ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(cx - V.w * 0.35, by); ctx.lineTo(cx - V.w * 0.07, hy); ctx.lineTo(cx + V.w * 0.07, hy); ctx.lineTo(cx + V.w * 0.35, by); ctx.closePath(); ctx.fill();
      ctx.restore();
    }
    function weatherFx(V, me) {
      var sp = me.sp / 300;
      if (OPT.havo === "yomgir") {
        ctx.strokeStyle = "rgba(190,210,240,.45)"; ctx.lineWidth = 1.2; ctx.beginPath();
        for (var i = 0; i < 90; i++) { var x = V.x + Math.random() * V.w, y = V.y + Math.random() * V.h, l = 14 + sp * 26; ctx.moveTo(x, y); ctx.lineTo(x - l * 0.2 - (x - V.x - V.w / 2) * sp * 0.05, y + l); }
        ctx.stroke();
        if (Math.random() < 0.004) { ctx.fillStyle = "rgba(255,255,255,.35)"; ctx.fillRect(V.x, V.y, V.w, V.h); }
      } else if (OPT.havo === "qor") {
        ctx.fillStyle = "rgba(255,255,255,.9)";
        flakes.forEach(function (f) { f.y += (0.15 + f.s * 0.2) * 0.016 + sp * 0.01 * (f.y - 0.45); f.x += (f.x - 0.5) * sp * 0.012 + Math.sin(X.t * 2 + f.s * 9) * 0.0008; if (f.y > 1 || f.x < 0 || f.x > 1) { f.y = Math.random() * 0.3; f.x = Math.random(); } ctx.beginPath(); ctx.arc(V.x + f.x * V.w, V.y + f.y * V.h, 1 + f.s * 2.5, 0, 7); ctx.fill(); });
      }
      if (me.sp > 300) {
        var cnt = Math.min(40, (me.sp - 300) / 6), vx = V.x + V.w / 2, vy = V.y + V.h * 0.5;
        ctx.strokeStyle = "rgba(255,255,255," + Math.min(0.5, (me.sp - 300) / 300) + ")"; ctx.lineWidth = 2;
        for (var q = 0; q < cnt; q++) { var an = Math.random() * Math.PI * 2, r0 = (0.3 + Math.random() * 0.4) * Math.max(V.w, V.h), r1 = r0 + 40 + Math.random() * 120; ctx.beginPath(); ctx.moveTo(vx + Math.cos(an) * r0, vy + Math.sin(an) * r0 * 0.7); ctx.lineTo(vx + Math.cos(an) * r1, vy + Math.sin(an) * r1 * 0.7); ctx.stroke(); }
      }
    }

    /* ======================= SENSOR TUGMALARI ======================= */
    function btnLayout() {
      var V = views()[0], s = clamp(Math.min(V.w, V.h) * 0.12, 54, 96), m = 14, by = V.y + V.h - s - m;
      var b = {
        brake: { x: V.x + V.w - m - s * 2.2 - s * 0.9, y: by - s * 0.3, w: s * 0.9, h: s * 1.3, t: "TORMOZ" },
        gas: { x: V.x + V.w - m - s * 1.1, y: by - s * 0.6, w: s * 0.95, h: s * 1.6, t: "GAZ" },
        nitro: { x: V.x + V.w - m - s * 1.05, y: by - s * 1.95, w: s * 0.9, h: s * 0.9, t: "🔥" },
        cam: { x: V.x + m, y: V.y + V.h * 0.36, w: s * 0.7, h: s * 0.6, t: "🎥" }
      };
      if (touchUI) { b.L = { x: V.x + m, y: by, w: s, h: s, t: "◀" }; b.R = { x: V.x + m + s * 1.15, y: by, w: s, h: s, t: "▶" }; }
      if (OPT.uzatma === "mexanik") { b.gup = { x: V.x + m + (touchUI ? s * 2.4 : 0), y: by + s * 0.05, w: s * 0.6, h: s * 0.45, t: "▲" }; b.gdn = { x: V.x + m + (touchUI ? s * 2.4 : 0), y: by + s * 0.55, w: s * 0.6, h: s * 0.45, t: "▼" }; }
      return b;
    }
    function hitBtn(x, y) { var b = btnLayout(); for (var k in b) { var q = b[k]; if (x >= q.x && x <= q.x + q.w && y >= q.y && y <= q.y + q.h) return k; } return null; }
    function btnDown(k) { var n = 0; for (var id in tptr) if (tptr[id].b === k) n++; return n > 0; }
    function onPtr(e) {
      if (!X.S.run && e.type === "pointerdown") return;
      var id = e.pointerId, x = e.clientX, y = e.clientY;
      if (e.pointerType === "touch") touchUI = true;
      if (e.type === "pointerdown") {
        if (quiz) { for (var qi = 0; qi < quizRects.length; qi++) { var qr = quizRects[qi]; if (x >= qr.x && x <= qr.x + qr.w && y >= qr.y && y <= qr.y + qr.h) { answerQuiz(qr.k, "tap"); return; } } }
        var b = hitBtn(x, y); tptr[id] = { b: b, x: x, y: y };
        if (b === "nitro") fireNitro(racers[0]); else if (b === "cam") cycleCam(); else if (b === "gup") shiftGear(racers[0], 1); else if (b === "gdn") shiftGear(racers[0], -1);
      } else if (e.type === "pointermove") { if (tptr[id]) { tptr[id].x = x; tptr[id].y = y; if (tptr[id].b === "L" || tptr[id].b === "R" || !tptr[id].b) { var nb = hitBtn(x, y); if (nb === "L" || nb === "R") tptr[id].b = nb; } } if (e.pointerType === "mouse") { mouseSteer = x; mouseT = 3; } }
      else delete tptr[id];
    }
    function drawPedal(q, on, col, label) {
      ctx.save(); ctx.translate(q.x + q.w / 2, q.y + q.h / 2); if (on) ctx.scale(0.92, 0.88);
      var g = ctx.createLinearGradient(0, -q.h / 2, 0, q.h / 2); g.addColorStop(0, on ? col : "#4a4e57"); g.addColorStop(1, on ? shade(col, 0.6) : "#24262b");
      ctx.fillStyle = g; rr(-q.w / 2, -q.h / 2, q.w, q.h, q.w * 0.18); ctx.fill();
      ctx.strokeStyle = on ? "#fff" : "#7a8090"; ctx.lineWidth = 2; ctx.stroke();
      ctx.strokeStyle = "rgba(0,0,0,.35)"; ctx.lineWidth = Math.max(2, q.w * 0.05); for (var k = -2; k <= 2; k++) { ctx.beginPath(); ctx.moveTo(-q.w * 0.3, k * q.h * 0.14); ctx.lineTo(q.w * 0.3, k * q.h * 0.14); ctx.stroke(); }
      ctx.fillStyle = "#fff"; ctx.font = "900 " + Math.round(q.w * (label.length > 3 ? 0.2 : 0.42)) + "px " + FONT; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.shadowColor = "#000"; ctx.shadowBlur = 4; ctx.fillText(label, 0, q.h * 0.36); ctx.shadowBlur = 0;
      ctx.restore();
    }
    function drawButtons(me) {
      var b = btnLayout();
      drawPedal(b.brake, me.braking, "#ef4444", b.brake.t); drawPedal(b.gas, me.gas, "#22c55e", b.gas.t);
      [["nitro", me.nitro > 0 ? "#ff9100" : "#555"], ["cam", "#3b82f6"], ["L", "#334"], ["R", "#334"], ["gup", "#334"], ["gdn", "#334"]].forEach(function (a) {
        var q = b[a[0]]; if (!q) return; ctx.globalAlpha = 0.85; rrf(q.x, q.y, q.w, q.h, q.w * 0.22, btnDown(a[0]) ? "#fff" : a[1]); ctx.globalAlpha = 1;
        ctx.fillStyle = btnDown(a[0]) ? "#000" : "#fff"; ctx.font = "900 " + Math.round(q.h * 0.5) + "px " + FONT; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(q.t, q.x + q.w / 2, q.y + q.h / 2 + 1);
      });
    }

    /* ======================= BOSHQARUV ======================= */
    function handsFor(me) {
      if (X.mouseMode || !me.human) return null;
      var n = nPlayers(), hs = X.hands || [];
      if (n === 1) return hs.slice(0, 2);
      var sw = W / n; return hs.filter(function (h) { return clamp(Math.floor(h.pts[9].x / sw), 0, n - 1) === me.i; }).slice(0, 1);
    }
    function cycleCam() { var c = ["orqa", "kabina", "kapot"]; camMode = c[(c.indexOf(camMode) + 1) % 3]; OPT.kamera = camMode; saveOpt(); X.banner({ orqa: "🚘 Kamera: orqadan", kabina: "🧑‍✈️ Kamera: haydovchi kabinasi", kapot: "🔭 Kamera: kapotdan" }[camMode], "#7fe3ff"); }
    function shiftGear(r, d) { if (!r || OPT.uzatma !== "mexanik") return; var g = clamp(r.gear + d, 1, 6); if (g !== r.gear) { r.gear = g; r.shiftT = 0.18; X.beep(d > 0 ? 300 : 220, 0.05, "square", 0.05); } }
    function onKey(e) {
      var k = e.key.toLowerCase(), dn = e.type === "keydown"; keys[k] = dn;
      if (dn) {
        KEYS.forEach(function (K, i) { if ([K.l, K.r, K.g, K.b, K.n].indexOf(k) >= 0) kbT[i] = 1.5; if (!e.repeat && racers[i] && racers[i].human) { if (k === K.n) fireNitro(racers[i]); if (k === K.u) shiftGear(racers[i], 1); if (k === K.d) shiftGear(racers[i], -1); } });
        if (k === "c" && !e.repeat) cycleCam();
        if (quiz && !e.repeat && nPlayers() === 1 && (k === "1" || k === "2" || k === "3")) answerQuiz(+k - 1, "key");
      }
      if (["arrowleft", "arrowright", "arrowdown", "arrowup", " "].indexOf(k) >= 0) e.preventDefault();
    }
    function fireNitro(r) {
      if (!r || !r.human || !X.S.run || r.nitro <= 0) return;
      r.nitro--; var add = 45 + r.sp * 0.1; r.sp += add; r.boost = 1.8; r.shield = 2.2; whoosh(true);
      var V = views()[r.i]; if (V) { X.ftext(V.x + V.w / 2, V.y + V.h * 0.55, "🔥 NITRO! +" + Math.round(add) + " · 🛡", "#4dd2ff"); X.burst(V.x + V.w / 2, V.y + V.h * 0.8, 30, ["#4dd2ff", "#ffffff", "#ffd600"], 1.2); }
    }
    function readInput(r, dt) {
      var K = KEYS[r.i], steer = null, gas = null, brake = false, kb = kbT[r.i] > 0;
      if (kbT[r.i] > 0) kbT[r.i] -= dt;
      // klaviatura
      if (keys[K.l] || keys[K.r]) steer = (keys[K.r] ? 1 : 0) - (keys[K.l] ? 1 : 0);
      if (keys[K.g]) gas = true; if (keys[K.b]) brake = true;
      // o'yin pulti (gamepad / rul)
      try { var gp = navigator.getGamepads && navigator.getGamepads()[r.i]; if (gp && gp.connected) { var ax = gp.axes[0] || 0; if (Math.abs(ax) > 0.08) steer = ax; var gv = gp.buttons[7] ? gp.buttons[7].value : 0, bv = gp.buttons[6] ? gp.buttons[6].value : 0; if (gv > 0.1) gas = true; if (bv > 0.1) brake = true; if (gp.buttons[0] && gp.buttons[0].pressed && !r._gpA) fireNitro(r); r._gpA = gp.buttons[0] && gp.buttons[0].pressed; if (gp.buttons[5] && gp.buttons[5].pressed && !r._gpR) shiftGear(r, 1); r._gpR = gp.buttons[5] && gp.buttons[5].pressed; if (gp.buttons[4] && gp.buttons[4].pressed && !r._gpL) shiftGear(r, -1); r._gpL = gp.buttons[4] && gp.buttons[4].pressed; } } catch (e) {}
      // sensor / sichqoncha (1-o'yinchi)
      if (r.i === 0) {
        if (btnDown("L") || btnDown("R")) steer = (btnDown("R") ? 1 : 0) - (btnDown("L") ? 1 : 0);
        if (btnDown("gas")) gas = true; if (btnDown("brake")) brake = true;
        if (steer === null && X.mouseMode && !touchUI && mouseSteer != null && mouseT > 0) { var V0 = views()[0]; steer = clamp((mouseSteer - V0.x - V0.w / 2) / (V0.w * 0.3), -1, 1); }
      }
      // kamera: ikki qo'l — rul
      var hh = !kb ? handsFor(r) : null, camGas = null;
      if (hh && hh.length) {
        if (hh.length === 2 && nPlayers() === 1) {
          var a = hh[0].pts[9], b = hh[1].pts[9], ang = Math.atan2(b.y - a.y, b.x - a.x);
          if (steer === null) steer = clamp(ang / 0.75, -1, 1);
        } else if (steer === null) {
          var n = nPlayers(), sw = W / n, sx0 = n === 1 ? 0 : r.i * sw, sww = n === 1 ? W : sw;
          steer = clamp(((hh[0].pts[9].x - sx0) / sww - 0.5) * 2.4, -1, 1);
        }
        var open = hh.every(function (h) { return h.fingers >= 4 && h.fingersStable > 2; }), grip = hh.some(function (h) { return h.fingers <= 2; });
        if (open) brake = true; else camGas = grip;
        (X.pointers || []).forEach(function (p) { if (p.hand && hh.indexOf(p.hand) >= 0 && p.pinchStart) fireNitro(r); });
      }
      if (gas === null) gas = OPT.gaz === "avto" ? !brake : !!camGas;
      if (steer === null) steer = 0;
      return { steer: steer, gas: gas && !brake, brake: brake };
    }

    /* ======================= FIZIKA ======================= */
    function autoGear(r) {
      if (OPT.uzatma === "mexanik" && r.human) return;
      var g = r.gear;
      if (g < 6 && r.sp > GMAX[g] * 0.93) { r.gear = g + 1; r.shiftT = 0.15; }
      else if (g > 1 && r.sp < GMAX[g - 1] * 0.62) r.gear = g - 1;
    }
    function rpmOf(r) { var lo = r.gear > 1 ? GMAX[r.gear - 1] * 0.55 : 0, k = clamp((r.sp - lo) / (GMAX[r.gear] - lo), 0, 1.06); var rpm = 1000 + k * 7000; if (r.shiftT > 0) rpm -= 1500 * r.shiftT / 0.15; return clamp(rpm, 900, 8600); }
    function nextCP(me) { return (Math.floor(me.dist / CP_M) + 1) * CP_M; }
    function mkRacer(i, human, sp, z, x, col) { return { i: i, human: human, x: x, z: z, sp: sp, dist: 0, col: col, gear: 1, rpm: 1000, boost: 0, hit: 0, shiftT: 0, braking: false, gas: false, nitro: human ? 1 : 0, shield: 0, streak: 0, slide: 0, slideV: 0, bump: 0, maxSp: sp, steer: 0, wheel: 0, skyOff: 0, bonus: 0, lane: 1, base: sp, bob: 0, crash: 0, z0: z }; }

    function hitObstacle(r, ob) {
      var V = views()[r.i], cx = V.x + V.w / 2, cy = V.y + V.h * 0.62;
      if (ob.t === "nitro") { r.sp *= 1.12; r.boost = 1.2; whoosh(true); X.ftext(cx, cy, "⚡ Tezlik yo'lagi +12%", "#4dd2ff"); X.burst(cx, cy + 30, 20, ["#4dd2ff", "#fff"], 1); return; }
      if (r.shield > 0) { X.ftext(cx, cy, "🛡 Qalqon saqladi!", "#4dd2ff"); X.beep(900, 0.08, "triangle", 0.08); return; }
      var t = ob.t;
      if (t === "konus") { r.sp *= 0.85; r.hit = 0.3; X.burst(cx, cy + 20, 14, ["#ff7a00", "#ffffff"], 0.9); }
      else if (t === "moy") { r.sp *= 0.92; r.slide = 1.2; r.slideV = (Math.random() < 0.5 ? -1 : 1) * 1.3; X.burst(cx, cy + 30, 12, ["#222", "#8c5aff"], 0.5); }
      else if (t === "tosiq" || t === "tamir") { r.sp *= 0.6; r.hit = 0.8; thud(); X.burst(cx, cy + 20, 26, ["#e10600", "#ffffff", "#ffd400"], 1.1); }
      else if (t === "chuqur") { r.sp *= 0.8; r.hit = 0.45; r.bob = 160; X.burst(cx, cy + 30, 12, ["#5a4a3a", "#999"], 0.6); }
      else if (t === "quduq") { r.sp *= 0.45; r.hit = 1; r.bob = 320; thud(); X.burst(cx, cy + 30, 24, ["#333", "#888", "#ffcc00"], 1); }
      else if (t === "suv") { r.sp *= 0.85; r.slide = 0.5; r.slideV = (Math.random() < 0.5 ? -1 : 1) * 0.8; r.bob = 80; X.burst(cx, cy + 10, 34, ["#9fd4ff", "#ffffff", "#5aa0e6"], 1.3); }
      r.streak = 0; X.beep(150, 0.2, "sawtooth", 0.12); X.ftext(cx, cy, OB[t].n, "#ff9a6b"); if (navigator.vibrate) try { navigator.vibrate(t === "quduq" ? 120 : 50); } catch (e) {}
    }

    function stepHuman(r, dt, VS) {
      var inp = readInput(r, dt), grip = (r.slide > 0 ? 0.3 : 1) * GRIP, ps = seg(r.z), off = Math.abs(r.x) > 1.05;
      r.braking = inp.brake; r.gas = inp.gas;
      r.steer += (inp.steer - r.steer) * Math.min(1, dt * 7);
      r.wheel += (r.steer * 2.1 - r.wheel) * Math.min(1, dt * 10);
      autoGear(r);
      // tezlanish
      var lim = GMAX[r.gear], rpm = rpmOf(r), torque = rpm < 2200 ? 0.55 : rpm < 7000 ? 1 : 0.75, a = 0;
      if (r.gas) {
        if (r.sp < lim * 1.02) a = 66 * GF[r.gear] * torque * (OPT.havo === "qor" || OPT.muhit === "qish" ? 0.75 : 1);
        else a = -8;
        if (OPT.uzatma === "mexanik" && r.gear > 2 && r.sp < GMAX[r.gear - 2]) a *= 0.35;
      }
      if (r.boost > 0) a += 55;
      var drag = 0.00028 * r.sp * r.sp + 3 + (r.gas ? 0 : 7);
      if (r.braking) drag += 125 * (0.55 + 0.45 * grip);
      if (off) { drag += 25 + r.sp * 0.3; r.bob = Math.max(r.bob, 25 * Math.random()); }
      if (r.sp > 300 && r.boost <= 0) drag += (r.sp - 300) * 0.6;   // darvoza bilan oshgan tezlik sekin pasayadi
      r.sp = Math.max(0, r.sp + (a - drag) * dt);
      if (r.shiftT > 0) r.shiftT -= dt;
      r.rpm = rpmOf(r);
      // rul va markazdan qochma kuch
      var pct = clamp(r.sp / 280, 0, 1.4), dx = dt * 2.1 * Math.min(1, pct + 0.15);
      r.x += dx * r.steer * (0.55 + 0.45 * grip);
      r.x -= dx * pct * ps.curve * 0.3 / (0.6 + 0.4 * grip);
      if (r.slide > 0) { r.x += r.slideV * dt * r.slide; r.slide -= dt; }
      if (Math.abs(r.x) > 1.6) { if (r.sp > 60) { r.sp *= 0.5; thud(); X.ftext(VS[r.i].x + VS[r.i].w / 2, VS[r.i].y + VS[r.i].h * 0.6, "Yo'ldan chiqib ketdingiz! −50%", "#ff6b6b"); } r.x = Math.sign(r.x) * 1.3; }
      r.x = clamp(r.x, -1.65, 1.65);
      if (r.shield > 0) r.shield -= dt; if (r.bump > 0) r.bump -= dt;
      r.bob += (0 - r.bob) * Math.min(1, dt * 6);
      r.skyOff += ps.curve * pct * dt * 0.6;
      var squeal = clamp((Math.abs(r.steer) * pct - 0.75) * 2.5, 0, 1); if (r.braking && r.sp > 90) squeal = Math.max(squeal, 0.7); if (r.slide > 0) squeal = 1; if (off) squeal = 0;
      if (r.i === 0 && screech) screech.set(squeal);
    }
    function stepAI(r, dt, avgSp, minZ, maxZ) {
      var l = lvl(), cap = 292 * [0.9, 1, 1.08][(X.CFG.diff | 0 || 2) - 1];
      var T = Math.min(cap, Math.max(r.base + l * 10 + elapsed * 0.6, avgSp * r.rb));
      if (r.z < minZ - 300 * UPM) T *= 1.25; if (r.z > maxZ + 500 * UPM) T *= 0.8;
      r.sp += (T - r.sp) * dt * 0.5;
      var look = kmh2u(r.sp) * 1.3 + 40 * UPM;
      if (blocked(LANES[r.lane], r.z + 3 * UPM, r.z + look)) { var fl = [0, 1, 2].filter(function (k) { return !blocked(LANES[k], r.z + 3 * UPM, r.z + look); }); if (fl.length) r.lane = fl.sort(function (a, b) { return Math.abs(a - r.lane) - Math.abs(b - r.lane); })[0]; else r.sp *= 1 - dt * 0.8; }
      else if (Math.random() < dt * 0.12) r.lane = R(0, 2);
      r.x += (LANES[r.lane] - r.x) * Math.min(1, dt * 2.2);
      r.braking = r.sp > T + 5; autoGear(r);
    }


    /* ======================= 🧠 BILIM TURBO ======================= */
    var quiz = null, quizNext = 7, quizRes = null, quizRects = [];
    function fmt(n) { return String(Math.round(n * 100) / 100).replace(".", ","); }
    function opts3(right, wrongs) { var o = [String(right)], k; for (k = 0; k < wrongs.length && o.length < 3; k++) { var w = String(wrongs[k]); if (o.indexOf(w) < 0) o.push(w); } while (o.length < 3) o.push(String(Number(right) + o.length * 7)); return shuffle(o); }
    function makeQuiz() {
      var l = lvl(), t = R(0, 6), q, a, b, c, v, m;
      if (t === 0) { var tt = R(2, 5), vv = R(6, 13) * 10; q = "s = " + vv * tt + " km, t = " + tt + " soat. v = ?"; a = vv + " km/soat"; return { q: q, f: "v = s / t", opts: opts3(a, [(vv + 10) + " km/soat", (vv * tt * tt) + " km/soat", (vv - 10) + " km/soat"]), a: a }; }
      if (t === 1) { var v1 = R(4, 12) * 10, t1 = R(2, 4); a = (v1 * t1) + " km"; return { q: "v = " + v1 + " km/soat, t = " + t1 + " soat. s = ?", f: "s = v · t", opts: opts3(a, [(v1 + t1) + " km", (v1 * t1 + 20) + " km", (v1 * (t1 + 1)) + " km"]), a: a }; }
      if (t === 2) { m = R(2, 10); v = m * 18; a = (m * 5) + " m/s"; return { q: v + " km/soat = ? m/s", f: "1 m/s = 3,6 km/soat", opts: opts3(a, [(m * 5 + 5) + " m/s", Math.round(v * 3.6) + " m/s", (m * 4) + " m/s"]), a: a }; }
      if (t === 3) { var v0 = R(0, 5) * 2, ac = R(1, 5), t3 = R(2, 6); a = ac + " m/s²"; return { q: "v₀ = " + v0 + " m/s, v = " + (v0 + ac * t3) + " m/s, t = " + t3 + " s. a = ?", f: "a = (v − v₀) / t", opts: opts3(a, [(ac + 1) + " m/s²", (v0 + ac * t3) + " m/s²", (ac * t3) + " m/s²"]), a: a }; }
      if (t === 4) { var pool = Math.random() < 0.5 ? FORMULA : DRIVE, i0 = R(0, pool.length - 1), w1 = pool[(i0 + R(1, 4)) % pool.length], w2 = pool[(i0 + R(5, 8)) % pool.length]; a = pool[i0][1]; return { q: pool[i0][0] + " formulasi qaysi?", f: "Yo'l bo'yidagi bannerlarni kuzating!", opts: shuffle([a, w1[1], w2[1]]), a: a }; }
      if (t === 5) { var mq = MAQOL[R(0, MAQOL.length - 1)], ws = mq.split(" "), cut = Math.max(1, ws.length - (ws.length > 5 ? 2 : 1)), head = ws.slice(0, cut).join(" "), tail = ws.slice(cut).join(" "); var others = MAQOL.filter(function (x) { return x !== mq; }).map(function (x) { var w2 = x.split(" "); return w2.slice(Math.max(1, w2.length - (ws.length - cut))).join(" "); }); return { q: "📜 Maqolni davom ettiring: «" + head + " …»", f: "Ota-bobolarimiz hikmati", opts: opts3(tail, shuffle(others)), a: tail }; }
      var o1 = op(Math.max(2, l), 1), val = o1.v; a = String(val); return { q: "Hisoblang: " + o1.s.slice(1).replace(/^\(|\)$/g, "") + " = ?", f: "Og'zaki hisob", opts: opts3(a, [val + R(1, 3), val - R(1, 3), val + 10]), a: a };
    }
    function laneIdx(r) { var li = 0, bd = 9; LANES.forEach(function (lx, k) { var d = Math.abs(r.x - lx); if (d < bd) { bd = d; li = k; } }); return li; }
    function answerQuiz(k, how) {
      if (!quiz) return; var r = racers[0], ok = quiz.opts[k] === quiz.a, V = views()[0];
      if (ok) {
        var add = 40 + lvl() * 6; r.sp += add; r.boost = 1.6; r.shield = Math.max(r.shield, 1); if (r.nitro < 3) r.nitro++;
        X.S.left += 3; X.S.ok++; X.S.streak++; X.S.best = Math.max(X.S.best, X.S.streak); r.bonus += 10; whoosh(true);
        X.banner("🧠 BILIM TURBO! +" + add + " km/soat · 🔥+1 · ⏱+3 s", "#22c55e"); X.burst(V.x + V.w / 2, V.y + V.h * 0.3, 40, ["#22c55e", "#ffd23f", "#fff"], 1.3);
      } else {
        r.sp *= 0.93; X.S.bad++; X.S.streak = 0; X.beep(180, 0.2, "sawtooth", 0.1);
        X.teach("To'g'ri javob: " + quiz.a + "  (" + quiz.f + ")", "hint", 3000);
      }
      quizRes = { ok: ok, k: k, q: quiz, t: 1.3, how: how }; quiz = null; quizNext = R(8, 12);
    }
    function stepQuiz(dt) {
      if (OPT.bilim !== "ha" || nPlayers() !== 1) return;
      if (quizRes) { quizRes.t -= dt; if (quizRes.t <= 0) quizRes = null; }
      if (!quiz) { quizNext -= dt; if (quizNext <= 0 && !quizRes) { quiz = makeQuiz(); quiz.t = quiz.max = 9; X.beep(760, 0.08, "triangle", 0.08); } return; }
      quiz.t -= dt; if (quiz.t <= 0) answerQuiz(laneIdx(racers[0]), "lane");
    }
    function drawQuiz(V) {
      quizRects = []; var Q = quiz || (quizRes && quizRes.q); if (!Q) return;
      var me = racers[0], pw = Math.min(640, V.w - 24), px = V.x + V.w / 2 - pw / 2, py = V.y + 128, small = pw < 460;
      var ph = small ? 150 : 162;
      ctx.save();
      ctx.fillStyle = "rgba(8,12,28,.86)"; rr(px, py, pw, ph, 16); ctx.fill();
      ctx.strokeStyle = quizRes ? (quizRes.ok ? "#22c55e" : "#ef4444") : "#ffb020"; ctx.lineWidth = 3; ctx.stroke();
      ctx.textAlign = "left"; ctx.textBaseline = "middle"; ctx.fillStyle = "#ffb020"; ctx.font = "900 " + (small ? 12 : 14) + "px " + FONT;
      ctx.fillText("🧠 BILIM TURBO — to'g'ri javob tezlikni oshiradi!", px + 12, py + 16);
      if (quiz) { ctx.textAlign = "right"; ctx.fillStyle = "#fff"; ctx.fillText("⏱ " + Math.ceil(quiz.t), px + pw - 12, py + 16); ctx.fillStyle = "rgba(255,255,255,.12)"; rr(px + 12, py + 28, pw - 24, 5, 3); ctx.fill(); ctx.fillStyle = quiz.t < 3 ? "#ef4444" : "#ffb020"; rr(px + 12, py + 28, (pw - 24) * quiz.t / quiz.max, 5, 3); ctx.fill(); }
      ctx.textAlign = "center"; ctx.fillStyle = "#fff"; var fs = small ? 15 : 18, ql = wrapTxt(Q.q, pw - 24, fs, "800 "); while (ql.length > 2 && fs > 11) { fs--; ql = wrapTxt(Q.q, pw - 24, fs, "800 "); }
      ctx.font = "800 " + fs + "px " + FONT; ql.forEach(function (ln, k) { ctx.fillText(ln, px + pw / 2, py + 50 + k * (fs + 3) - (ql.length - 1) * (fs + 3) / 2); });
      ctx.fillStyle = "#8fa0c4"; ctx.font = "700 " + (small ? 11 : 12) + "px " + FONT; ctx.fillText("💡 " + Q.f, px + pw / 2, py + 76);
      var bw = (pw - 24 - 16) / 3, bh = small ? 50 : 56, by = py + 88, cur = laneIdx(me), KEYL = ["1 · ◀ chap", "2 · ▲ o'rta", "3 · ▶ o'ng"];
      Q.opts.forEach(function (o, k) {
        var bx = px + 12 + k * (bw + 8), st = quizRes ? (o === Q.a ? "ok" : quizRes.k === k ? "bad" : "") : "";
        ctx.fillStyle = st === "ok" ? "#16a34a" : st === "bad" ? "#dc2626" : (quiz && k === cur ? "rgba(255,176,32,.28)" : "rgba(255,255,255,.08)");
        rr(bx, by, bw, bh, 10); ctx.fill(); ctx.strokeStyle = quiz && k === cur ? "#ffb020" : "rgba(255,255,255,.25)"; ctx.lineWidth = 2; ctx.stroke();
        ctx.fillStyle = "#fff"; var f2 = small ? 14 : 16, ol = wrapTxt(o, bw - 10, f2, "900 "); while (ol.length > 2 && f2 > 9) { f2--; ol = wrapTxt(o, bw - 10, f2, "900 "); }
        ctx.font = "900 " + f2 + "px " + FONT; ol.forEach(function (ln, j) { ctx.fillText(ln, bx + bw / 2, by + bh / 2 - 6 + j * (f2 + 2) - (ol.length - 1) * (f2 + 2) / 2); });
        ctx.fillStyle = "#cfd8ef"; ctx.font = "700 10px " + FONT; ctx.fillText(KEYL[k], bx + bw / 2, by + bh - 8);
        quizRects.push({ x: bx, y: by, w: bw, h: bh, k: k });
      });
      ctx.restore();
    }

    /* ======================= ASOSIY OB'EKT ======================= */
    function startRows() {
      var z = 160 * UPM;
      for (var k = 0; k < 6; k++) { if (OPT.mat === "ha") rows.push(makeRow(z)); if (k) makeObstacles(z - GAP0 * UPM, GAP0 * UPM); z += GAP0 * UPM; }
      return z;
    }
    var GAP0 = 230, lastRowZ = 0;
    function gapNow() { var m = 0; racers.forEach(function (r) { if (r.human) m = Math.max(m, r.sp); }); return (230 + m * 0.45) * UPM; }

    return {
      start: function () {
        sync(); buildPal(); quiz = null; quizRes = null; quizNext = 7; segs = []; racers = []; traffic = []; obs = []; rows = []; cps = []; elapsed = 0; kbT = [0, 0, 0, 0]; tptr = {}; camMode = OPT.kamera;
        touchUI = X.mouseMode && ("ontouchstart" in window || navigator.maxTouchPoints > 0);
        addRoad(0, 40, 0, 0, 0); while (segs.length < 900) genMore();
        stars = []; for (var s = 0; s < 120; s++) stars.push({ x: Math.random(), y: Math.random() * 0.9, r: Math.random() < 0.15 ? 2 : 1, tw: 1 + Math.random() * 3 });
        flakes = []; for (s = 0; s < 160; s++) flakes.push({ x: Math.random(), y: Math.random(), s: Math.random() });
        drops = []; for (s = 0; s < 40; s++) drops.push({ x: Math.random(), y: Math.random() * 0.7, r: 1 + Math.random() * 3 });
        var n = nPlayers(), SX = [[0], [-0.4, 0.4], [-0.6, 0.6, 0], [-0.6, 0.6, -0.22, 0.22]][n - 1];
        for (var i = 0; i < n; i++) racers.push(mkRacer(i, true, 0, (i < 2 ? 10 : 2) * SEG, SX[i], PCOL[i]));
        [[175, 22], [205, 30], [235, 38]].forEach(function (a, j) { var r = mkRacer(n + j, false, 0, a[1] * SEG, LANES[j], ACOL[j]); r.lane = j; r.base = a[0]; r.rb = [0.9, 0.97, 1.04][j]; racers.push(r); });
        racers.forEach(function (r) { r.z0 = r.z; });
        lastRowZ = startRows();
        for (var c = 1; c <= 400; c++) cps.push({ z: racers[0].z0 + c * CP_M * UPM, n: c, done: false });
        if (OPT.tosiq === "tirbandlik" || OPT.tosiq === "aralash") for (var t = 0; t < 7; t++) spawnTraffic(racers[0].z + (90 + t * 75 + R(0, 40)) * UPM);
        X.S.score = [0, 0, 0, 0]; lastCP = 0;
        window.__KAV_RACE = function () { return { racers: racers, obs: obs, rows: rows, traffic: traffic, opt: OPT, S: X.S }; };
        if (!X.mouseMode) { var need = n === 1 ? 2 : n; if (X.CFG.hands < need) X.CFG.hands = need; }
        engines = []; for (var e = 0; e < n; e++) engines.push(mkEngine(n === 1 ? 0 : -0.7 + 1.4 * e / (n - 1)));
        screech = mkScreech();
        setTimeout(function () { var se = document.querySelector(".kv-sub"); if (se) se.textContent = ""; }, 30);
        X.setQ(""); var qEl = document.querySelector(".kv-q"); if (qEl) qEl.style.display = "none";
        window.addEventListener("keydown", onKey); window.addEventListener("keyup", onKey);
        ["pointerdown", "pointermove", "pointerup", "pointercancel"].forEach(function (ev) { window.addEventListener(ev, onPtr, true); });
        var hud = document.querySelector(".kv-hud");
        if (hud && !document.getElementById("kv-snd")) { var sb = document.createElement("span"); sb.className = "kv-pill"; sb.id = "kv-snd"; sb.style.cursor = "pointer"; sb.textContent = "🔊 Motor"; sb.onclick = function () { SND = !SND; sb.textContent = SND ? "🔊 Motor" : "🔇 Motor"; }; hud.appendChild(sb); }
        X.banner(ENVS[OPT.muhit] + " · " + { kun: "☀️ Kunduz", shom: "🌇 Shom", tun: "🌙 Tun" }[OPT.payt], "#ffd23f");
      },
      stop: function () {
        engines.forEach(function (en) { en && en.stop(); }); engines = []; if (screech) screech.stop(); screech = null;
        window.removeEventListener("keydown", onKey); window.removeEventListener("keyup", onKey);
        ["pointerdown", "pointermove", "pointerup", "pointercancel"].forEach(function (ev) { window.removeEventListener(ev, onPtr, true); });
        var qEl = document.querySelector(".kv-q"); if (qEl) qEl.style.display = "";
      },
      update: function (dt) {
        sync(); elapsed += dt; if (mouseT > 0) mouseT -= dt; stepQuiz(dt);
        var n = nPlayers(), VS = views(), hs = humans(), avgSp = 0, minZ = 1e12, maxZ = -1e12;
        hs.forEach(function (h) { avgSp += h.sp / hs.length; minZ = Math.min(minZ, h.z); maxZ = Math.max(maxZ, h.z); });
        if (OPT.havo === "yomgir" || OPT.havo === "qor") { wiper += dt * 4.2; drops.forEach(function (d) { d.y += dt * 0.02 * (1 + racers[0].sp / 100); var wa = -Math.PI / 2 + Math.sin(wiper) * 1.25; if (Math.abs(Math.atan2(d.y - 0.72, d.x - 0.5) - wa) < 0.25 || d.y > 0.72) { d.y = Math.random() * 0.6; d.x = Math.random(); } }); }
        racers.forEach(function (r) {
          if (r.human) stepHuman(r, dt, VS); else stepAI(r, dt, avgSp, minZ, maxZ);
          if (r.sp > r.maxSp) r.maxSp = r.sp;
          if (r.boost > 0) r.boost -= dt; if (r.hit > 0) r.hit -= dt;
          var prev = r.z; r.z += kmh2u(r.sp) * dt; r.dist = (r.z - r.z0) / UPM;
          if (!r.human) return;
          X.S.score[r.i] = Math.round(r.dist / 10) + r.bonus;
          var V = VS[r.i], cx = V.x + V.w / 2, cy = V.y + V.h * 0.7;
          // darvozalar
          rows.forEach(function (rw) {
            if (rw.done[r.i] != null || !(prev < rw.z && r.z >= rw.z)) return;
            var li = 0, bd = 9; LANES.forEach(function (lx, k) { var d = Math.abs(r.x - lx); if (d < bd) { bd = d; li = k; } });
            rw.done[r.i] = li; if (bd > 0.34) return;
            var o = rw.ops[li], old = r.sp; r.sp = applyOp(o, r.sp);
            if (o.sign > 0) {
              X.S.ok++; X.S.streak++; X.S.best = Math.max(X.S.best, X.S.streak); r.streak++; r.boost = 0.8; r.bonus += 5; whoosh(true); X.burst(cx, cy - 40, 30, ["#22c55e", "#b6ff00", "#ffffff"], 1);
              if (n === 1 || r === hs.slice().sort(function (a, b) { return b.z - a.z; })[0]) { X.S.left += 2; }
              if (r.streak % 3 === 0) { if (r.nitro < 3) { r.nitro++; X.ftext(cx, cy - 140, "🔥 +1 nitro!", "#4dd2ff"); } if (X.S.lv < 5) { X.S.lv++; X.S.maxLv = Math.max(X.S.maxLv || 1, X.S.lv); X.banner("⬆ " + X.S.lv + "-daraja!", "#ffd23f"); } }
            } else { X.S.bad++; X.S.streak = 0; r.streak = 0; r.hit = 0.4; whoosh(false); X.burst(cx, cy - 40, 20, ["#ef4444", "#ff8a80"], 0.8); X.S.dn = (X.S.dn || 0) + 1; if (X.S.dn >= 2) { X.S.dn = 0; if (X.S.lv > 1) X.S.lv--; } }
            X.ftext(cx, cy - 90, opTxt(o) + " → " + Math.round(r.sp) + " km/soat" + (o.sign > 0 ? "  ⏱+2 s" : ""), o.sign > 0 ? "#5ee67a" : "#ff6b6b");
            var bestOp = rw.ops.reduce(function (a, b) { return applyOp(a, old) >= applyOp(b, old) ? a : b; });
            if (bestOp !== o && applyOp(bestOp, old) > r.sp + 0.5) X.teach((n > 1 ? PNAME[r.i] + ": " : "") + "Eng yaxshisi " + opTxt(bestOp) + " edi (" + Math.round(old) + " → " + Math.round(applyOp(bestOp, old)) + ")", "hint", 2200);
          });
          // to'siqlar
          obs.forEach(function (ob) { if (ob.done[r.i] || !(prev < ob.z && r.z >= ob.z)) return; if (Math.abs(r.x - ob.x) < OB[ob.t].w / 2 + CARW) { ob.done[r.i] = 1; hitObstacle(r, ob); } });
          // nazorat nuqtalari (+vaqt)
          cps.forEach(function (c) { if (c.done || !(prev < c.z && r.z >= c.z)) return; c.done = true; X.S.left += CP_SEC; r.bonus += 25; X.banner("🏁 Nazorat nuqtasi " + c.n + "! ⏱ +" + CP_SEC + " s", "#22c55e"); X.burst(cx, V.y + V.h * 0.35, 60, ["#ffd23f", "#22c55e", "#fff"], 1.5); X.beep(660, 0.12, "triangle", 0.12); setTimeout(function () { X.beep(990, 0.25, "triangle", 0.12); }, 120); });
          // transport va raqiblar bilan to'qnashuv
          traffic.forEach(function (t) {
            var dz = t.z - r.z, wid = t.t === "sedan" ? 0.3 : 0.38;
            if (dz > -CARLEN * 0.3 && dz < CARLEN * (t.t === "sedan" ? 1 : 2.2) && Math.abs(t.x - r.x) < wid && r.crash <= 0) {
              r.crash = 0.8;
              if (r.shield > 0) { t.sp += 30; t.x += (t.x > r.x ? 0.5 : -0.5); X.ftext(cx, V.y + V.h * 0.6, "🛡 Itarib o'tdingiz!", "#4dd2ff"); }
              else { r.sp = Math.max(0, Math.min(r.sp, t.sp) - 25); r.hit = 0.8; r.slide = 0.4; r.slideV = r.x < t.x ? -1.5 : 1.5; thud(); X.ftext(cx, V.y + V.h * 0.6, "💥 Mashinaga urildingiz!", "#ff6b6b"); X.burst(cx, V.y + V.h * 0.6, 30, ["#ffd400", "#ff6b6b", "#fff"], 1.2); r.streak = 0; if (navigator.vibrate) try { navigator.vibrate(150); } catch (e) {} }
            }
          });
          if (r.crash > 0) r.crash -= dt;
          racers.forEach(function (o) {
            if (o === r) return; var dz = o.z - r.z;
            if (!o.human) { if (dz > -CARLEN * 0.2 && dz < CARLEN && Math.abs(o.x - r.x) < 0.3 && r.hit <= 0) { if (r.shield > 0) { o.sp *= 0.8; r.hit = 0.3; } else { r.sp *= 0.75; r.hit = 0.6; thud(); X.ftext(cx, V.y + V.h * 0.6, "Raqibga urildingiz! −25%", "#ff6b6b"); } } }
            else if (o.i > r.i && Math.abs(dz) < CARLEN && Math.abs(o.x - r.x) < 0.3 && r.bump <= 0) { var sg = r.x < o.x ? -1 : 1; r.slide = 0.35; r.slideV = sg * 2; o.slide = 0.35; o.slideV = -sg * 2; r.bump = o.bump = 0.6; X.beep(160, 0.12, "square", 0.08); }
          });
          if (engines[r.i]) engines[r.i].set(r.rpm, r.gas ? (r.boost > 0 ? 1 : 0.75) : 0.12);
        });
        // transport oqimi
        if (OPT.tosiq === "tirbandlik" || OPT.tosiq === "aralash") {
          traffic.forEach(function (t) {
            var ahead = traffic.filter(function (o) { return o !== t && o.lane === t.lane && o.z > t.z && o.z - t.z < 35 * UPM; })[0];
            t.brk = 0;
            if (ahead) { var free = [0, 1, 2].filter(function (k) { return Math.abs(k - t.lane) === 1 && !traffic.some(function (o) { return o.lane === k && Math.abs(o.z - t.z) < 30 * UPM; }); }); if (free.length) t.lane = pick(free); else { t.sp = Math.max(30, ahead.sp - 5); t.brk = 1; } }
            t.x += (LANES[t.lane] - t.x) * Math.min(1, dt * 1.2); t.z += kmh2u(t.sp) * dt;
          });
          traffic = traffic.filter(function (t) { return t.z > minZ - 60 * UPM; });
          var want = OPT.tosiq === "tirbandlik" ? 9 : 6;
          while (traffic.length < want) spawnTraffic(maxZ + (380 + R(0, 300)) * UPM);
        }
        // yangi darvozalar va to'siqlar
        var reach = maxZ + 340 * UPM;
        rows = rows.filter(function (rw) { return rw.z > minZ - 30 * UPM; }); obs = obs.filter(function (o) { return o.z > minZ - 30 * UPM; });
        while (lastRowZ < reach + 300 * UPM) { var g = gapNow(); makeObstacles(lastRowZ, g); lastRowZ += g; if (OPT.mat === "ha") rows.push(makeRow(lastRowZ)); }
        void n;
      },
      draw: function () {
        sync(); if (!racers.length) return;
        var VS = views(), n = nPlayers();
        VS.forEach(function (V, i) {
          var me = racers[i]; ctx.save(); ctx.beginPath(); ctx.rect(V.x, V.y, V.w, V.h); ctx.clip();
          var sh = me.hit > 0 ? Math.sin(X.t * 60) * 6 * me.hit : 0, cm = i === 0 ? camMode : "orqa";
          ctx.translate(sh, sh * 0.4);
          drawSky(V, me); renderWorld(V, me); headlights(V, me);
          if (cm === "orqa") {
            var cy = V.y + V.h * 0.5 + V.h / 2 / 1.12 - (me.bob || 0) * 0.02, px = 560 * (CDEPTH / CAMS.orqa.back) * V.w / 2;
            var tilt = me.steer * 0.05 + (me.slide > 0 ? Math.sin(X.t * 18) * 0.1 * me.slide : 0);
            drawCarRear(V.x + V.w / 2, cy, px * 600 / 560, me.col, { brake: me.braking, shield: me.shield > 0, nitro: me.boost > 0, tilt: tilt, plate: "01 K " + (777 - i) + " A" });
            if (me.boost > 0) X.burst(V.x + V.w / 2, cy, 2, ["#ff9100", "#ffd600", "#4dd2ff"], 0.4);
          } else if (cm === "kapot") drawHood(V, me);
          weatherFx(V, me);
          if (cm === "kabina") drawCockpit(V, me);
          ctx.restore();
          drawHUD(V, me, cm, i);
        });
        ctx.fillStyle = "#000"; VS.forEach(function (v) { if (v.x > 0) ctx.fillRect(v.x - 2, v.y, 4, v.h); if (v.y > 0) ctx.fillRect(v.x, v.y - 2, v.w, 4); });
        drawButtons(racers[0]);
        drawQuiz(VS[0]);
        if (camMode !== "kabina" && !X.mouseMode && n === 1) { var hh = handsFor(racers[0]); if (hh && hh.length === 2) drawWheel(VS[0], racers[0], false); }
        // kamera tasviri — kichik oynada (o'zingizni ko'rib turish uchun)
        var vid = document.getElementById("kv-v");
        if (vid && !X.mouseMode && vid.readyState >= 2 && vid.videoWidth) {
          var pw = clamp(W * 0.16, 110, 220), ph = pw * vid.videoHeight / vid.videoWidth, pxx = 12, pyy = H - ph - (touchUI ? 140 : 110);
          ctx.save(); ctx.globalAlpha = 0.85; rr(pxx, pyy, pw, ph, 10); ctx.clip(); ctx.translate(pxx + pw, pyy); ctx.scale(-1, 1); ctx.drawImage(vid, 0, 0, pw, ph); ctx.restore();
          ctx.strokeStyle = "#7fe3ff"; ctx.lineWidth = 2; rr(pxx, pyy, pw, ph, 10); ctx.stroke();
        }
        if (!X.S.run && X.S.cd > 0) racers.forEach(function (r, i) { if (r.human && engines[i]) engines[i].set(1800 + Math.random() * 600, 0.25); });
      },
      hud: function () { var n = nPlayers(); if (n === 1) return "⭐ " + X.S.score[0]; var s = []; for (var i = 0; i < n; i++) s.push(PEMO[i] + " " + X.S.score[i]); return s.join("  "); },
      result: function () {
        var hs = humans().slice().sort(function (a, b) { return b.z - a.z; }), MED = ["🥇", "🥈", "🥉", "4️⃣"];
        var my = Math.max.apply(null, hs.map(function (r) { return X.S.score[r.i]; }));
        var place = 1 + racers.filter(function (o) { return !o.human && o.z > hs[0].z; }).length;
        var html = hs.length === 1
          ? '<div class="kv-big">⭐ ' + X.S.score[0] + '</div><p>🏁 ' + (hs[0].dist / 1000).toFixed(2) + " km · " + place + "-o'rin · 🚀 eng yuqori tezlik: <b>" + Math.round(hs[0].maxSp) + " km/soat</b></p><p style=\"font-size:13px\">" + ENVS[OPT.muhit] + " · nazorat nuqtalari: " + cps.filter(function (c) { return c.done; }).length + "</p>"
          : '<p style="font-size:22px;font-weight:900;color:#fff;margin:6px 0">' + PEMO[hs[0].i] + " " + PNAME[hs[0].i] + " g'olib! 🏆</p>" +
            '<div class="kv-miss" style="max-height:none">' + hs.map(function (r, k) { return '<div style="color:' + r.col + ';font-weight:800">' + MED[k] + " " + PNAME[r.i] + ' — <span style="color:#fff">' + X.S.score[r.i] + " ochko · " + (r.dist / 1000).toFixed(2) + " km · max " + Math.round(r.maxSp) + " km/soat</span></div>"; }).join("") + "</div>";
        return { my: my, html: html };
      }
    };

    function drawHUD(V, me, cm, vi) {
      var small = V.w < 520, top = V.y + (V.y < 10 ? 54 : 10);
      // keyingi darvoza
      var nxt = null; rows.forEach(function (rw) { if (rw.z > me.z && rw.done[me.i] == null && (!nxt || rw.z < nxt.z)) nxt = rw; });
      if (nxt && (nxt.z - me.z) / UPM < 400) {
        var cw = Math.min(118, (V.w - 40) / 3), chh = small ? 30 : 36, x0 = V.x + V.w / 2 - cw * 1.5 - 6;
        ctx.textAlign = "center"; ctx.textBaseline = "middle";
        nxt.ops.forEach(function (o, li) { ctx.fillStyle = o.sign > 0 ? "rgba(34,197,94,.88)" : "rgba(239,68,68,.88)"; rr(x0 + li * (cw + 6), top, cw, chh, 9); ctx.fill(); ctx.fillStyle = "#fff"; ctx.font = "900 " + Math.min(small ? 15 : 19, cw / Math.max(3, o.s.length * 0.62)) + "px " + FONT; ctx.fillText(o.s, x0 + li * (cw + 6) + cw / 2, top + chh / 2 + 1); });
        ctx.fillStyle = "#fff"; ctx.font = "700 12px " + FONT; ctx.shadowColor = "#000"; ctx.shadowBlur = 6; ctx.fillText("↑ keyingi darvoza: " + Math.max(0, Math.round((nxt.z - me.z) / UPM)) + " m", V.x + V.w / 2, top + chh + 12); ctx.shadowBlur = 0;
      }
      if (cm === "kabina") return;
      // spidometr
      var bs = clamp(Math.min(V.w, V.h) * 0.12, 54, 96), gr = clamp(Math.min(V.w, V.h) * 0.11, 40, 74), gx = V.x + V.w - gr - 24, gy = V.y + V.h - gr - (vi === 0 ? bs * 2.3 + 30 : 24);
      if (vi === 0 && V.w > 700) { gx = V.x + V.w - bs * 2.6 - gr * 2.4; gy = V.y + V.h - gr - 30; }
      gauge(gx, gy, gr, me.sp, 350, "km/soat · " + me.gear + (OPT.uzatma === "mexanik" ? "-uzatma" : " A"), 0.82, String(Math.round(me.sp)));
      // tahometr chizig'i
      var rx = gx - gr, ry = gy + gr * 1.18, rw2 = gr * 2; ctx.fillStyle = "rgba(0,0,0,.6)"; rr(rx, ry, rw2, 8, 4); ctx.fill(); var rf = clamp((me.rpm - 900) / 7700, 0, 1); ctx.fillStyle = rf > 0.85 ? "#ff3b30" : rf > 0.6 ? "#ffd400" : "#22c55e"; rr(rx, ry, rw2 * rf, 8, 4); ctx.fill();
      var place = 1 + racers.filter(function (o) { return o !== me && o.z > me.z; }).length, fs = small ? 20 : 28;
      ctx.textAlign = "left"; ctx.textBaseline = "alphabetic"; ctx.fillStyle = "#fff"; ctx.font = "900 " + fs + "px " + FONT; ctx.shadowColor = "#000"; ctx.shadowBlur = 8;
      var ly = V.y + V.h - (vi === 0 && touchUI ? 130 : 70);
      ctx.fillText(place + "-o'rin / " + racers.length, V.x + 14, ly);
      ctx.font = "700 " + (small ? 13 : 15) + "px " + FONT; ctx.fillText("🏁 " + (me.dist / 1000).toFixed(2) + " km · nazoratgacha " + Math.max(0, (nextCP(me) - me.dist) / 1000).toFixed(2) + " km", V.x + 14, ly + 24);
      ctx.fillText("🔥 Nitro: " + (me.nitro ? new Array(me.nitro + 1).join("● ") : "—") + (me.shield > 0 ? "  🛡" : ""), V.x + 14, ly + 46);
      ctx.shadowBlur = 0;
      if (nPlayers() > 1) {
        ctx.strokeStyle = me.col; ctx.lineWidth = 4; ctx.strokeRect(V.x + 2, V.y + 2, V.w - 4, V.h - 4);
        ctx.fillStyle = "rgba(0,0,0,.6)"; rr(V.x + V.w / 2 - 110, top + 66, 220, 40, 10); ctx.fill(); ctx.fillStyle = me.col; ctx.font = "900 " + (small ? 13 : 15) + "px " + FONT; ctx.textAlign = "center"; ctx.fillText(PEMO[me.i] + " " + PNAME[me.i], V.x + V.w / 2, top + 82);
        ctx.font = "700 11px " + FONT; ctx.fillStyle = "#e8ecff"; ctx.fillText(X.mouseMode ? KEYTXT[me.i] : "Kamerada chapdan " + (me.i + 1) + "-qism", V.x + V.w / 2, top + 98);
      }
    }
  }
})();
