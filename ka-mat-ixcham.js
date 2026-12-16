/*! Kuvonch Academy — matematika sahifasini ixchamlash: yorliqlar, mavzular 1–102 logotiplar bilan, DTS / Milliy sertifikat mosligi. ES5. 2026-12-17 */
(function () {
  "use strict";
  var NOM = ["", "Kvadrat funksiya va grafigi", "Kvadrat tengsizlik", "Trigonometrik ayniyatlar", "Progressiyalar", "Funksiya tushunchasi", "Funksiya xossalari", "Grafik almashtirishlar", "Chiziqli/kvadratik modellashtirish", "Loyiha ishi", "Sodda ratsional tenglamalar", "Ratsional tenglamalar sistemasi", "Ratsional tengsizliklar", "Ratsional tengsizliklar sistemasi", "Ratsional tenglamalarga misollar", "Sodda irratsional tenglamalar", "Irratsional tenglamalarga misollar", "Irratsional tenglamalar sistemasi", "Ratsional/irratsional misollar", "Ko'rsatkichli funksiya", "Logarifmik funksiya", "Ko'rsatkichli/logarifmik soddalashtirish", "Sodda ko'rsatkichli tenglamalar", "Sodda logarifmik tenglamalar", "Ko'rsatkichli/logarifmik sistema", "Ko'rsatkichli tengsizliklar", "Logarifmik tengsizliklar", "Ko'rsatkichli modellashtirish", "Ko'rsatkichli/logarifmik misollar", "Trigonometrik funksiyalar", "Teskari trig funksiyalar", "Trig funksiyalarga misollar", "STEM topshiriq", "sin x = a, cos x = a tenglamalar", "tg x = a, ctg x = a tenglamalar", "Trig tenglamalarni yechish", "Sodda trig tengsizliklar", "Tasodifiy hodisalar", "Ehtimollik va kombinatorika", "Teng ehtimolli hodisalar", "Planimetriya tuzilishi", "Geometrik masalalar yechish", "Stereometriya tushunchalari", "To'g'ri chiziqlar va tekisliklar", "Ko'pyoqlar", "Ko'pyoqni tasvirlash", "Chiziqlar joylashuvi", "Ayqash to'g'ri chiziqlar", "Chiziq va tekislik joylashuvi", "Tekisliklar joylashuvi", "Parallel proyeksiyalash", "Qisqa ko'paytirish formulalari", "Ko'phadni ko'paytuvchilarga ajratish", "Modulli tenglamalar va tengsizliklar", "Arifmetik progressiya", "Geometrik progressiya", "Nisbat, proporsiya va foizli masalalar", "O'rta qiymatlar (arifmetik, geometrik, garmonik)", "Determinantlar va Kramer usuli", "Funksiyaning limiti asoslari", "Hosila va uning tatbiqlari (asosiy formulalar)", "Bo'linish belgilari, EKUB va EKUK", "Kvadrat ildiz va ratsional ko'rsatkichli daraja", "Vyet teoremasi", "Irratsional tenglamalar", "Funksiyaning aniqlanish sohasi", "Gorner sxemasi va Bezu teoremasi", "Logarifm xossalari va sodda logarifmik tenglamalar", "Asosiy trigonometrik ayniyatlar va keltirish formulalari", "Sodda trigonometrik tenglamalar (sin x = a, cos x = a)", "Aniqmas integral asoslari", "Uchburchak va uning xossalari", "To'rtburchaklar va ularning xossalari", "Aylana va doira", "Muntazam ko'pburchaklar", "Prizma va parallelepiped", "Piramida", "Silindr", "Konus", "Shar va sfera", "Ichki va tashqi chizilgan shakllar", "Jismlar kombinatsiyasi (shar, silindr, konus, prizma)", "Dekart koordinatalari (tekislikda)", "Vektorlar (tekislikda)", "Fazoda koordinatalar va vektorlar", "Sinuslar va kosinuslar teoremalari", "Shakllar o'xshashligi", "Fazoda burchak va masofalar", "Jismlarning kesimlari", "Faktorial", "Kombinatorikaning asosiy qoidalari", "O'rin almashtirish, o'rinlashtirish va guruhlash", "Ehtimollik: klassik ta'rif", "Ehtimollik qoidalari", "To'plamlar nazariyasi asoslari", "Eyler–Venn doiralari va kiritish-chiqarish formulasi", "Nyuton binomi", "Fizika formulalari bilan ishlash", "O'lchov birliklari va shkala", "O'rtacha kvadratik chetlanish, tanlanma, xatolik chegarasi", "Diagrammalar: nuqtali, quti diagrammasi, gistogramma", "Sochilma diagramma va moslik chizig'i", "Kompleks sonlar"];
  // Milliy sertifikat (matematika) spetsifikatsiyasi bo'limlari — topshiriqlar soni va saytdagi mos mavzular
  var DTS = [
    ["Sonlar va amallar", 2, [57, 61, 62, 102], "Qisman: oddiy va o'nli kasrlar, irratsional son ta'rifi hamda sonning standart shakli 1–102-mavzularda alohida yo'q — elektron kitobning 5–8-sinf qismida bor.", "son"],
    ["Algebraik shakl almashtirishlar", 11, [3, 4, 18, 21, 28, 31, 51, 52, 54, 55, 56, 62, 66, 67, 68, 98, 100], "Qisman: doiraviy va ustunli diagrammalar faqat elektron kitobda (6- va 8-sinf).", "alg"],
    ["Tenglama va tengsizliklar", 8, [1, 2, 10, 11, 12, 13, 14, 15, 16, 17, 22, 23, 24, 25, 26, 33, 34, 35, 36, 53, 58, 63, 64, 69], "Yo'q: irratsional tengsizliklar. Qisman: chiziqli tenglama va tengsizlik, kvadrat tenglamani diskriminant bilan yechish alohida mavzu emas — elektron kitobning 7–8-sinf qismida bor.", "tng"],
    ["Funksiyalar", 3, [1, 5, 6, 7, 9, 19, 20, 29, 30, 59, 60, 65], "Qisman: murakkab va teskari funksiyaning umumiy ta'rifi faqat elektron kitobda (10-sinf).", "fun"],
    ["Matematik analiz asoslari", 4, [60, 70], "Qisman: aniq integral (Nyuton–Leybnits, yuza hisoblash) 1–102-mavzularda yo'q, elektron kitobning 11-sinf qismida bor.", "anl"],
    ["Geometriya", 14, [40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80, 81, 82, 83, 84, 85, 86, 87, 88], "", "geo"],
    ["To'plam, mulohazalar, ma'lumotlar tahlili, kombinatorika, ehtimollar, modellashtirish", 3, [8, 27, 32, 37, 38, 39, 89, 90, 91, 92, 93, 94, 95, 96, 99, 100, 101], "Yo'q: mulohazalar (mantiq amallari) bo'yicha alohida mavzu.", "eht"]
  ];
  var RANG = { son: "#ca8a04", alg: "#7c3aed", tng: "#db2777", fun: "#2563eb", anl: "#0f766e", geo: "#dc2626", eht: "#16a34a" };
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"); }
  function $(s, r) { return (r || document).querySelector(s); }
  function chip(n) { return '<li><a class="topic-chip" href="mashqlar.html?mavzu=t' + n + '"><span class="ico"></span><span class="tc-name">' + n + ". " + esc(NOM[n]) + "</span></a></li>"; }

  var CSS = ".kmi-tabs{position:sticky;top:0;z-index:30;display:flex;gap:8px;overflow-x:auto;padding:10px 4px;margin:8px 0 18px;background:linear-gradient(180deg,rgba(16,14,48,.96),rgba(16,14,48,.85));backdrop-filter:blur(8px);border-bottom:1px solid rgba(255,255,255,.08);scrollbar-width:none}" +
    ".kmi-tabs::-webkit-scrollbar{display:none}" +
    ".kmi-tab{flex:none;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.05);color:#e7e9ff;font:700 14px/1 'Golos Text',system-ui,sans-serif;padding:11px 16px;border-radius:999px;cursor:pointer;transition:background .15s,transform .15s}" +
    ".kmi-tab:hover{background:rgba(255,255,255,.12)}.kmi-tab[aria-selected=true]{background:linear-gradient(135deg,#ffb347,#ff7a59);color:#1b1030;border-color:transparent;box-shadow:0 6px 18px rgba(255,122,89,.35)}" +
    ".kmi-pan[hidden]{display:none!important}" +
    ".kmi-more{display:none}.kmi-hero-open .kmi-more{display:inline-flex}.kmi-morebtn{cursor:pointer}" +
    ".kmi-sub{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 18px}.kmi-sub button{border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.04);color:#cfd3ff;font:600 13px/1 'Golos Text',system-ui,sans-serif;padding:9px 13px;border-radius:12px;cursor:pointer}.kmi-sub button[aria-pressed=true]{background:#5ee6c7;color:#0b1220;border-color:#5ee6c7}" +
    ".kmi-grp{margin:22px 0 10px;font:800 15px/1.2 'Unbounded','Golos Text',sans-serif;color:#fff;display:flex;align-items:center;gap:10px}.kmi-grp small{font:600 12px 'Golos Text',sans-serif;color:#9aa3d6}" +
    ".kmi-det{margin:0 0 10px;border:1px solid rgba(255,255,255,.10);border-radius:16px;padding:0 14px}.kmi-det[open]{padding-bottom:14px}.kmi-det .kmi-grp{margin:0;min-height:52px;cursor:pointer;list-style:none}.kmi-det .kmi-grp::-webkit-details-marker{display:none}.kmi-det .kmi-grp::after{content:'▾';margin-left:auto;color:#ffb347}.kmi-det[open] .kmi-grp::after{transform:rotate(180deg)}" +
    ".kmi-dts{display:grid;gap:14px}.kmi-row{border:1px solid rgba(255,255,255,.10);border-left:5px solid var(--c);border-radius:16px;padding:16px 18px;background:rgba(255,255,255,.04)}" +
    ".kmi-row h3{margin:0 0 8px;font-size:16px;display:flex;flex-wrap:wrap;gap:10px;align-items:center}.kmi-badge{font:800 12px/1 'Golos Text',sans-serif;padding:6px 10px;border-radius:999px;background:var(--c);color:#fff}" +
    ".kmi-ok{color:#4ade80;font-weight:800}.kmi-part{color:#fbbf24;font-weight:800}.kmi-note{margin:8px 0 0;color:#fcd34d;font-size:13.5px}" +
    ".kmi-links{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}.kmi-links a{font-size:12.5px;padding:5px 9px;border-radius:9px;background:rgba(255,255,255,.07);color:#dfe3ff;text-decoration:none;border:1px solid rgba(255,255,255,.08)}.kmi-links a:hover{border-color:var(--c)}" +
    ".kmi-bar{height:8px;border-radius:6px;background:rgba(255,255,255,.08);overflow:hidden;margin:10px 0 4px}.kmi-bar i{display:block;height:100%;background:var(--c)}" +
    ".kmi-sum{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;margin:0 0 18px}.kmi-sum div{padding:14px;border-radius:14px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.08)}.kmi-sum b{display:block;font:800 22px 'Unbounded',sans-serif;color:#ffd479}.kmi-sum span{font-size:12.5px;color:#aab2e6}" +
    ".kmi-src{font-size:12.5px;color:#9aa3d6;margin-top:16px;line-height:1.5}.kmi-src a{color:#7dd3fc}";

  function heroQisqa() {
    var row = $(".hero .cta-row"); if (!row) return;
    var keep = ["mashqlar.html", "mashqlar.html#grp-qoshimcha", "daraja-test.html", "sertifikat.html", "virtual.html?fan=mat"];
    var extra = 0;
    Array.prototype.forEach.call(row.querySelectorAll("a"), function (a) { if (keep.indexOf(a.getAttribute("href")) < 0) { a.classList.add("kmi-more"); extra++; } });
    if (!extra) return;
    var b = document.createElement("button"); b.type = "button"; b.className = "btn btn-ghost kmi-morebtn"; b.textContent = "⋯ Yana " + extra + " ta";
    b.onclick = function () { var o = row.classList.toggle("kmi-hero-open"); b.textContent = o ? "Yopish ↑" : "⋯ Yana " + extra + " ta"; };
    row.appendChild(b);
  }

  function mavzularPanel() {
    var grp = [["Mavzular 1–50 · 11-sinf / texnikum", 1, 50], ["Qo'shimcha 51–70 · Algebra (Milliy sertifikat)", 51, 70], ["Qo'shimcha 71–88 · Geometriya", 71, 88], ["Qo'shimcha 89–102 · Kombinatorika, statistika, kompleks sonlar", 89, 102]];
    var h = '<div class="section-head"><h2>📘 Mavzular 1–102</h2><p>Mavzuni bosing — ta\'rif, xossa, yechilgan misol, mashq va test bitta sahifada.</p></div>';
    var keng = window.innerWidth > 700;
    grp.forEach(function (g, i) { // guruhlar yig'iladi: telefonda 102 ta mavzu bir yo'la yoyilib ketmaydi
      var li = ""; for (var n = g[1]; n <= g[2]; n++) li += chip(n);
      h += '<details class="kmi-det"' + (keng && !i ? " open" : "") + '><summary class="kmi-grp">' + esc(g[0]) + " <small>" + (g[2] - g[1] + 1) + " ta</small></summary><ul class=\"topic-grid\">" + li + "</ul></details>";
    });
    var d = document.createElement("section"); d.id = "kmi-mavzular"; d.innerHTML = h; return d;
  }

  function dtsPanel() {
    var jami = 0; DTS.forEach(function (r) { jami += r[1]; });
    var h = '<div class="section-head"><h2>✅ DTS va Milliy sertifikat talablariga moslik</h2><p>Matematika fanidan Milliy sertifikat test spetsifikatsiyasi (davlat ta\'lim standarti va o\'quv dasturi asosida) — 7 bo\'lim. Har bir bo\'lim qaysi mavzularimizda o\'tilishi quyida.</p></div>' +
      '<div class="kmi-sum"><div><b>45</b><span>topshiriq (32 yopiq, 3 moslashtirish, 10 ochiq)</span></div><div><b>150</b><span>daqiqa</span></div><div><b>75</b><span>ballik shkala, Rash modeli</span></div><div><b>46+</b><span>ball — sertifikat (C); 70+ — A+</span></div></div><div class="kmi-dts">';
    DTS.forEach(function (r) {
      var c = RANG[r[4]], tola = !r[3];
      h += '<div class="kmi-row" style="--c:' + c + '"><h3>' + esc(r[0]) + ' <span class="kmi-badge">' + r[1] + " ta topshiriq · " + Math.round(r[1] / jami * 100) + '%</span> <span class="' + (tola ? "kmi-ok" : "kmi-part") + '">' + (tola ? "✔ Qamrab olingan" : "◐ Qisman") + "</span></h3>" +
        '<div class="kmi-bar"><i style="width:' + Math.round(r[1] / 14 * 100) + '%"></i></div>' +
        "<div>Saytda " + r[2].length + " ta mavzu:</div><div class=\"kmi-links\">" + r[2].map(function (n) { return '<a href="mashqlar.html?mavzu=t' + n + '">' + n + ". " + esc(NOM[n]) + "</a>"; }).join("") + "</div>" +
        (r[3] ? '<p class="kmi-note">⚠️ ' + esc(r[3]) + "</p>" : "") + "</div>";
    });
    h += '</div><p class="kmi-src">Manba: Bilim va malakalarni baholash agentligining matematika fanidan Milliy sertifikat imtihoni spetsifikatsiyasi (PQ-4708, VMQ-646 asosida); bo\'limlar bo\'yicha topshiriqlar soni <a href="https://infoedu.uz/matematika-fanidan-milliy-sertifikat-imtihoni-spetsifikatsiyasi" target="_blank" rel="noopener">infoedu.uz</a> bayonidan, mavzular ro\'yxati <a href="https://idum.uz/wp-content/uploads/milliy-sertifikat-spetsifikatsiyasi/www.idum.uz__matematika_milliy_sertifikat_baholash_mezoni.pdf" target="_blank" rel="noopener">spetsifikatsiyaning idum.uz dagi nusxasidan</a> (yili yozilmagan). Solishtirilgan sana: 17.12.2026. Agentlikning <a href="https://uzbmb.uz/page/fanlar" target="_blank" rel="noopener">rasmiy sahifasi</a> o\'sha paytda ochilmadi, shuning uchun imtihondan oldin yangi tahrirni tekshiring.</p><p class="kmi-src"><a href="https://lex.uz/ru/docs/-3153714?ONDATE=08.04.2021" target="_blank" rel="noopener">Davlat ta\'lim standartining</a> (187-son qaror, 06.04.2017, 08.04.2021 tahriri) chuqurlashtirilgan darajalarida yana Dirixle prinsipi, matematik induksiya, graflar, predikatlar, funksional va differensial tenglamalar talab qilinadi: bular saytda hali yo\'q.</p>';
    var d = document.createElement("section"); d.id = "dts"; d.innerHTML = h; return d;
  }

  function oyinSub(sec) {
    var bl = sec.querySelectorAll(":scope > .mat-blok"); if (bl.length < 2) return;
    var bar = document.createElement("div"); bar.className = "kmi-sub";
    Array.prototype.forEach.call(bl, function (b, i) {
      var h = b.querySelector("h2"); var t = document.createElement("button"); t.type = "button"; t.textContent = h ? h.textContent : "Bo'lim " + (i + 1);
      t.onclick = function () { Array.prototype.forEach.call(bl, function (x, j) { x.hidden = j !== i; }); Array.prototype.forEach.call(bar.children, function (x, j) { x.setAttribute("aria-pressed", j === i ? "true" : "false"); }); };
      bar.appendChild(t);
    });
    sec.insertBefore(bar, bl[0]);
    bar.children[0].click();
  }

  function run() {
    var main = $("#mavzular"); if (!main || $("#kmi-tabs")) return;
    var st = document.createElement("style"); st.textContent = CSS; document.head.appendChild(st);
    heroQisqa();
    var mz = mavzularPanel(), dts = dtsPanel();
    var yo = $("#mavzular"), oy = $("#oyinlar"), dv = $("#davrlar"), fn = $("#fanlar");
    yo.parentNode.insertBefore(mz, yo); mz.appendChild(yo); yo.id = "mavzular-yonalish"; mz.id = "mavzular"; // eski #mavzular havolalari ishlashda davom etadi
    var TABS = [["📘 Mavzular 1–102", mz], ["🎮 O'yinlar", oy], ["✅ DTS moslik", dts], ["🏛 Tarix", dv], ["🧭 Bo'limlar", fn]].filter(function (t) { return t[1]; });
    var bar = document.createElement("div"); bar.className = "kmi-tabs"; bar.id = "kmi-tabs"; bar.setAttribute("role", "tablist");
    // panel tartibi: tablar qatori, mavzular, o'yinlar, dts, tarix, bo'limlar — birinchi bo'lim (fanlar) turgan joyga
    var start = fn || oy || mz; start.parentNode.insertBefore(bar, start);
    var p = bar.parentNode, ref = bar.nextSibling;
    TABS.forEach(function (t) { t[1].classList.add("kmi-pan"); p.insertBefore(t[1], ref); ref = t[1].nextSibling; });
    TABS.forEach(function (t, i) {
      var b = document.createElement("button"); b.type = "button"; b.className = "kmi-tab"; b.setAttribute("role", "tab"); b.textContent = t[0];
      b.onclick = function () { sel(i, true); };
      bar.appendChild(b);
    });
    function sel(i, scroll) {
      TABS.forEach(function (t, j) { t[1].hidden = j !== i; bar.children[j].setAttribute("aria-selected", j === i ? "true" : "false"); });
      if (scroll) { var y = bar.getBoundingClientRect().top + window.pageYOffset - 4; if (window.pageYOffset > y) window.scrollTo({ top: y, behavior: "smooth" }); }
      if (scroll) try { history.replaceState(null, "", "#" + TABS[i][1].id); } catch (e) {}
    }
    // #hash bo'yicha ochish (#oyinlar, #davrlar, #sinf, #dts…)
    function byHash() {
      var id = (location.hash || "").slice(1); if (!id) return sel(0);
      var el = document.getElementById(id); if (!el) return sel(0);
      for (var i = 0; i < TABS.length; i++) if (TABS[i][1] === el || TABS[i][1].contains(el)) {
        sel(i);
        var blk = el.closest && el.closest(".mat-blok"); if (blk) { var bl = Array.prototype.indexOf.call(blk.parentNode.querySelectorAll(":scope > .mat-blok"), blk); var sb = blk.parentNode.querySelector(".kmi-sub"); if (sb && sb.children[bl]) sb.children[bl].click(); }
        return;
      }
      sel(0);
    }
    if (oy) oyinSub(oy);
    byHash();
    window.addEventListener("hashchange", byHash);
    document.addEventListener("click", function (e) { var a = e.target.closest && e.target.closest('a[href^="#"]'); if (!a) return; var id = a.getAttribute("href").slice(1); var el = id && document.getElementById(id); if (el) { setTimeout(byHash, 0); } });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run); else run();
})();
