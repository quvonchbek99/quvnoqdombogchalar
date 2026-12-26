/*! Kuvonch Academy — har bir mavzuga: 📽 slayd, 🎬 video va 🧑‍🏫 dars metodi (ka-dars-plus.js)
 *  fan-dars.html (barcha fanlar) — KA_PLUS.dars({id, nom, bolim, sinf, fan, matn, tush, sav, ochiq, rasm, test})
 *  mashqlar.html (matematika)     — har mavzuning tugmalari yoniga o'zi qo'shiladi
 *  Slayd matni dars-matn/ dagi darsdan olinadi. Metod mavzu matnidagi qismlarga (Tajriba, Bahs, Suhbat, Masala …),
 *  nomiga, faniga va sinfiga qarab tanlanadi. Video — YouTube'dagi shu mavzu qidiruvi (aniq video tanlanmagan). ES5. */
(function () {
  "use strict";
  if (window.KA_PLUS) return;
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function toza(h) { var d = document.createElement("div"); d.innerHTML = String(h == null ? "" : h).replace(/<br\s*\/?>/gi, " "); return (d.textContent || "").replace(/\s+/g, " ").trim(); }
  function aral(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  /* ---------- mavzu nomi: «27–28-§», «IV bob, 1-dars», «Unit 3» kabi raqamlar olib tashlanadi ---------- */
  var SOZ = /^(?:§§?|boblar|bob|bo[‘’'ʻ]lim|darslar|dars|mavzular|mavzu|modul|qism|chorak|hafta|betlar|bet|units?|lektion(?:en)?|leçons?|unité|lesson|уроки?|темы?|тема|mill\.?)[,.:]?$/i;
  var QOSHMA = /^[\dIVXLC][\dIVXLC–\-,.]*-(?:§§?|boblar|bob|bo[‘’'ʻ]lim|darslar|dars|mavzular|mavzu|modul|qism|chorak|hafta|betlar|bet)[,.:]?$/i;
  var RAQAM = /^[\dIVXLC]+(?:[–\-.,][\dIVXLC]+)*[,.:]?$/;
  function nomToza(n) {
    var q = String(n).trim().split(/\s+/), i = 0, bor = false;
    while (i < q.length - 1) {
      if (SOZ.test(q[i]) || QOSHMA.test(q[i])) { bor = true; i++; }
      else if (RAQAM.test(q[i]) && (bor && !/^asr/.test(q[i + 1] || "") || SOZ.test(q[i + 1] || "") || QOSHMA.test(q[i + 1] || "") || /^\d+\.\d/.test(q[i]) || /^[IVXLC]+$/.test(q[i]) && /^[A-ZO‘]/.test(q[i + 1] || ""))) { bor = true; i++; }
      else if (bor && /^\(\d+\)$/.test(q[i])) i++;
      else break;
    }
    return q.slice(i).join(" ") || String(n);
  }

  /* ---------- 🎬 video ---------- */
  var TUR = { // fan → uchinchi (amaliy) video qidiruvi
    fizika: ["🔬 Tajribasi", "tajriba"], kimyo: ["🔬 Tajribasi", "tajriba"], biologiya: ["🔬 Animatsiya", "animatsiya"], tabiiy: ["🔬 Tajribasi", "tajriba"], astronomiya: ["🔭 Hujjatli film", "hujjatli film"],
    tarix: ["🎞 Hujjatli film", "hujjatli film"], geografiya: ["🎞 Hujjatli film", "hujjatli film"], adabiyot: ["🎧 Asar yoki audio kitob", "audio kitob"], informatika: ["💻 Amalda", "amaliy dars"],
    matematika: ["✍️ Misol yechish", "misol yechish"], musiqa: ["🎵 Ijrosi", "kuy qo'shiq"], sanat: ["🎨 Chizish darsi", "rasm chizish"], texnologiya: ["🛠 Yasash", "yasash"], chizma: ["📐 Chizish", "chizish"], sport: ["🏃 Mashqi", "mashq texnikasi"], chqbt: ["🎖 Amalda", "amaliy mashg'ulot"]
  };
  var TIL = { ingliz: "english lesson", rus: "урок русского языка", nemis: "Deutsch lernen", fransuz: "leçon de français" };
  function yt(q) { return "https://www.youtube.com/results?search_query=" + encodeURIComponent(q.replace(/[«»"()…?!]/g, " ").replace(/\s+/g, " ").trim()); }
  function fanKalit(d) {
    var b = (d.bolim || "").toLowerCase();
    if (/ingliz/.test(b)) return "ingliz"; if (/rus tili/.test(b)) return "rus"; if (/nemis/.test(b)) return "nemis"; if (/fransuz/.test(b)) return "fransuz";
    return d.fan || "";
  }
  function videolar(d) {
    var n = nomToza(d.nom), f = fanKalit(d), b = d.bolim || "", s = d.sinf ? d.sinf + "-sinf " : "", fan = b.replace(/^\d+-sinf\s*/, "").replace(/[^\p{L}\s‘’'ʻ-]/gu, " ").trim(), out = [];
    if (TIL[f]) {
      var chet = n.split(/\s+—\s+/)[0], uz = n.split(/\s+—\s+/)[1] || n;
      out.push(["▶️ Mavzu darsi", "Shu tilda tushuntirish", yt(chet + " " + TIL[f])]);
      out.push(["🇺🇿 O'zbekcha tushuntirish", "Mavzu o'zbek tilida", yt(fan + " " + (/[a-z]/i.test(uz) ? uz : chet) + " dars")]);
      out.push(["🗣 Suhbat va talaffuz", "Eshitib takrorlash uchun", yt(chet + " " + { ingliz: "conversation practice", rus: "диалог", nemis: "Dialog", fransuz: "dialogue" }[f])]);
    } else {
      var t = TUR[f] || ["🎞 Qisqa video", "qisqacha"];
      out.push(["▶️ Mavzu darsi", "O'zbekcha tushuntirish", yt(s + fan + " " + n)]);
      out.push(["📺 Onlayn maktab", "Teledars yozuvlari", yt("onlayn maktab " + s + fan + " " + n)]);
      out.push([t[0], "Ko'rgazmali qo'shimcha", yt(n + " " + t[1])]);
    }
    return out;
  }

  /* ---------- dars matnini bo'laklarga ajratish ---------- */
  function qismlar(m) {
    var out = [{ h: "", q: [] }];
    String(m || "").split("\n").forEach(function (x) {
      if (!x.trim()) return;
      if (x.indexOf("## ") === 0) out.push({ h: x.slice(3).trim(), q: [] }); else out[out.length - 1].q.push(x);
    });
    return out.filter(function (x) { return x.q.length; });
  }

  /* ---------- 📽 slaydlar ---------- */
  var RANG = ["#e5484d", "#2f6fe4", "#a86f00", "#23803e"];
  function gap(t) { return t.match(/[^.!?]+(?:[.!?]+(?=\s+[«"(A-ZА-ЯЁÀ-Ý0-9‘])|[.!?]*$|[.!?])/g) || [t]; }
  function bolak(q) { // qatorlar → slaydga sig'adigan bo'laklar (≈ 260 belgi)
    var birlik = [], out = [], joriy = [], uz = 0;
    q.forEach(function (x) {
      if (x.indexOf("| ") === 0) { birlik.push({ kod: x.slice(2) }); return; }
      if (x.indexOf("- ") === 0) { birlik.push({ li: x.slice(2).trim() }); return; }
      x = x.trim(); if (x.length < 230) { birlik.push({ p: x }); return; }
      var y = ""; gap(x).forEach(function (g) { if (y && (y + g).length > 210) { birlik.push({ p: y.trim() }); y = ""; } y += g; }); if (y.trim()) birlik.push({ p: y.trim() });
    });
    birlik.forEach(function (b) {
      var L = b.kod != null ? 34 : (b.li || b.p).length + (b.li ? 26 : 20);
      if (joriy.length && uz + L > 290) { out.push(joriy); joriy = []; uz = 0; }
      joriy.push(b); uz += L;
    });
    if (joriy.length) out.push(joriy);
    return out;
  }
  function chiz(bs) {
    var h = "", t = "";
    bs.forEach(function (b) {
      var x = b.kod != null ? "pre" : b.li != null ? "ul" : "";
      if (t && t !== x) { h += "</" + t + ">"; t = ""; }
      if (x && !t) { h += x === "ul" ? '<ul class="ks-ul">' : '<pre class="kp-kod">'; t = x; }
      h += b.kod != null ? esc(b.kod) + "\n" : b.li != null ? "<li>" + esc(b.li) + "</li>" : /^(Masala|Misol|Yechish|Yechim|Javob)\b/.test(b.p) ? '<p class="kp-p kp-m">' + esc(b.p) + "</p>" : '<p class="kp-p">' + esc(b.p) + "</p>";
    });
    return h + (t ? "</" + t + ">" : "");
  }
  function slaydlar(d) {
    var Q = qismlar(d.matn), xul = Q.filter(function (x) { return /^Xulosa/.test(x.h); })[0], S = [], n = nomToza(d.nom);
    var asos = Q.filter(function (x) { return x !== xul; }), reja = asos.filter(function (x) { return x.h; }).map(function (x) { return x.h; });
    if (!reja.length) reja = d.tush.map(function (t) { return t.t; });
    S.push({ k: d.bolim, html: '<h1 class="ks-h">' + esc(n) + '</h1><div class="ks-hint">Kuvonch Academy · kuvonch.uz</div>' });
    if (reja.length > 1) S.push({ k: "Reja", html: '<h2 class="ks-h">Dars rejasi</h2><div class="ks-card"><ol class="ks-ol">' + reja.slice(0, 7).map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ol></div>" });
    var B = labMavzu(d);
    if (B && B.j.length) S.push({ k: "Tayyorgarlik", html: '<h2 class="ks-h">🧰 Kerakli jihozlar</h2><div class="ks-card"><table class="kp-jd"><tbody>' + B.j.slice(0, 5).map(function (x) { return "<tr><td>" + x[0] + " <b>" + esc(x[1]) + "</b></td><td>" + esc(x[2]) + "</td></tr>"; }).join("") + "</tbody></table></div>" });
    if (B && B.ks.length) S.push({ k: "Kattaliklar", html: '<h2 class="ks-h">📏 Kattaliklar</h2><div class="ks-card"><table class="kp-jd"><thead><tr><th>Kattalik</th><th>Belgisi</th><th>Birligi</th><th>Formula, qiymat</th></tr></thead><tbody>' + B.ks.slice(0, 5).map(function (x) { return "<tr><td><b>" + esc(x[0]) + "</b></td><td>" + esc(x[1]) + "</td><td>" + esc(x[2]) + "</td><td>" + esc(x[3]) + "</td></tr>"; }).join("") + "</tbody></table></div>" });
    d.rasm.slice(0, 3).forEach(function (r) { S.push({ k: "Rasmga qarang", html: '<img class="kp-r" src="' + esc(r) + '" alt="' + esc(n) + '" onerror="this.alt=\'Rasm yuklanmadi\'">' }); });
    asos.forEach(function (x) {
      var b = bolak(x.q);
      b.forEach(function (c, i) { S.push({ k: x.h ? "Yangi mavzu" : "Kirish", html: (x.h ? '<h2 class="ks-h">' + esc(x.h) + (b.length > 1 ? ' <small class="kp-n">' + (i + 1) + "/" + b.length + "</small>" : "") + "</h2>" : "") + '<div class="ks-card kp-c">' + chiz(c) + "</div>" }); });
    });
    d.tush.slice(0, 8).forEach(function (t) {
      S.push({ k: "Asosiy tushuncha", html: '<h2 class="ks-h">' + esc((t.e ? t.e + " " : "") + t.t) + '</h2><div class="ks-card kp-c">' + (t.x ? '<p class="kp-p">' + esc(t.x) + "</p>" : "") + (t.k.length ? '<p class="kp-p kp-m">🔑 ' + t.k.map(esc).join(" · ") + "</p>" : "") + "</div>" });
    });
    var sav = aral(d.sav), sn = Math.min(5, sav.length);
    sav.slice(0, sn).forEach(function (s, i) {
      var a = toza(s.a), v = aral([[s.a, a]].concat(aral(s.w).slice(0, 3).map(function (w) { return [w, toza(w)]; })));
      S.push({ k: "Tezkor savol " + (i + 1) + "/" + sn, quiz: { a: a, steps: s.iz ? [s.iz] : [] }, html: '<div class="ks-card" style="margin-bottom:2vh"><div class="ks-q" style="margin:0">' + s.q + '</div></div><div class="ks-ops">' +
        v.map(function (o, j) { return '<button type="button" class="ks-op" data-v="' + esc(o[1]) + '" style="background:' + RANG[j] + '">' + "▲◆●■"[j] + " " + o[0] + "</button>"; }).join("") + '</div><div class="ks-hint ks-res"></div>' });
    });
    if (d.ochiq.length) S.push({ k: "Muhokama", html: '<h2 class="ks-h">💬 O\'ylab ko\'ring</h2><div class="ks-card"><ol class="ks-ol">' + d.ochiq.slice(0, 3).map(function (x) { return "<li>" + esc(x.q) + "</li>"; }).join("") + "</ol></div>" });
    if (xul) S.push({ k: "Xulosa", html: '<h2 class="ks-h">📌 Eslab qoling</h2><div class="ks-card kp-c">' + chiz(bolak(xul.q).reduce(function (a, b) { return a.concat(b); }, [])) + "</div>" });
    S.push({ k: "Yakun", html: '<div class="ks-big">🎉</div><h2 class="ks-h">' + esc(n) + '</h2><div style="margin-top:2vh;display:flex;gap:10px;flex-wrap:wrap;justify-content:center"><button type="button" class="ks-btn" data-ks="test">🎓 Test topshirish</button><button type="button" class="ks-btn" data-ks="again">🔁 Boshidan</button></div>' });
    return { title: n, S: S };
  }

  /* ---------- 🧑‍🏫 metodlar ----------
   * b — belgi: qism nomi (h), mavzu nomi (n) yoki matn (m) bo'yicha moslik; f — fanlar; ball kattasi tanlanadi.
   * q(x) — darsda bajariladigan qadamlar, x: {n, t:[tushunchalar], r:[reja], qism(nom) → matn, s:[savollar]} */
  function sana(a, n) { return a.slice(0, n).join(", "); }
  var FANLAR = { aniq: /^(matematika|fizika|kimyo|informatika|chizma|astronomiya|iq|mantiq)$/, til: /^(ingliz|rus|nemis|fransuz)$/, ijt: /^(tarix|huquq|iqtisod|tarbiya|geografiya)$/, tab: /^(fizika|kimyo|biologiya|tabiiy|astronomiya|ekologiya)$/, qol: /^(texnologiya|sanat|musiqa|sport|chizma|chqbt)$/ };
  var ASOSIY = [
    { k: "poe", shart: 1, i: "🔬", nom: "Bashorat — Kuzat — Tushuntir", h: /tajriba|kuzat|laborator/i, n: /tajriba|kuzatish|laborator/i, f: FANLAR.tab,
      nega: "mavzuda tajriba yoki kuzatish bor: o'quvchi avval taxmin qiladi, keyin o'zi tekshiradi",
      q: function (x) { var t = x.qism(/tajriba|kuzat|laborator/i); return ["Tajribani tushuntiring, lekin natijasini aytmang" + (t ? ": «" + t + "»" : "") + ".", "Har kim nima bo'lishini va sababini daftariga yozadi.", "Tajribani bajaring yoki videosini ko'rsating. Kuzatganini yozishadi.", "Taxmin bilan natijani solishtiring: nega shunday bo'ldi?"]; }, kerak: "Tajriba jihozlari yoki video, daftar. Xavfsizlik qoidasini avval ayting." },
    { k: "masala", shart: 1, i: "✍️", nom: "Men — Biz — Sen", h: /masala|misol|hisob|formula|qonun|yechish/i, m: /(Masala|Misol|Yechish)\b|[=×√]/, n: /hisobla|tenglama|formula|masala|funksiya|tengsizlik|kasr|daraja|logarifm|integral|hosila/i, f: FANLAR.aniq,
      nega: "mavzuda hisoblash bor: yechim usuli namunadan mustaqil ishga bosqichma-bosqich o'tadi",
      q: function (x) { var t = x.masala; return ["Men: bitta masalani doskada ovoz chiqarib yechasiz" + (t ? " — «" + t + "»" : "") + ".", "Biz: sonlarini o'zgartirib, sinf bilan birga yechasiz, har qadamni bitta o'quvchi aytadi.", "Ikkitalik: juftlar yana bittasini yechib, bir-birini tekshiradi.", "Sen: har kim o'zi yechadi. Xato bo'lgan qadamni doskada tahlil qiling."]; }, kerak: "Doska, 3–4 ta o'xshash masala." },
    { k: "bahs", i: "⚖️", nom: "To'rt burchak bahsi", h: /bahs|muhokama|muammo/i, n: /huquq|erkin|adolat|mas[’'ʻ‘]uliyat|globallash|muammo|axloq|ekologik/i, f: /^(huquq|tarbiya|iqtisod)$/,
      nega: "mavzuda turlicha qarash mumkin: o'quvchi fikrini dalil bilan himoya qiladi",
      q: function (x) { var t = x.qism(/bahs|muhokama|muammo/i); return ["Burchaklarga yozing: To'liq roziman, Roziman, Qarshiman, Mutlaqo qarshiman.", "Fikrni o'qing" + (t ? ": «" + t + "»" : ": «" + x.n + "» mavzusidan bitta bahsli gap") + ".", "Har kim o'z burchagiga o'tadi, guruh 2 daqiqada 2 ta dalil tayyorlaydi.", "Guruhlar navbat bilan gapiradi. Fikri o'zgargan burchagini almashtirishi mumkin."]; }, kerak: "4 ta yozuvli qog'oz." },
    { k: "keys", shart: 1, i: "🧩", nom: "Keys (vaziyat) tahlili", h: /vaziyat|voqea|holat/i, n: /xavfsiz|yordam|favqulod|himoya|jinoyat|shartnoma|tadbirkor|biznes/i, f: /^(huquq|iqtisod|tarbiya|chqbt|avtotest)$/,
      nega: "mavzu hayotiy vaziyatda qaror qabul qilishni talab qiladi",
      q: function (x) { var t = x.qism(/vaziyat|voqea|holat/i); return ["Guruhlarga vaziyatni bering" + (t ? ": «" + t + "»" : ": «" + x.n + "» bo'yicha hayotdan bitta voqea") + ".", "Guruh uchta savolga javob yozadi: muammo nima, sababi nima, qanday yo'l tutamiz?", "Har guruh yechimini 1 daqiqada aytadi.", "Qoida yoki dars matni bilan solishtirib, eng to'g'ri yechimni tanlang."]; }, kerak: "Vaziyat yozilgan varaqalar." },
    { k: "suhbat", i: "🗣", nom: "Juftlikda rolli suhbat", h: /suhbat|dialog|диалог|matn|o'qiymiz/i, f: FANLAR.til,
      nega: "til gapirib o'rganiladi: har o'quvchi darsda gapirish imkonini oladi",
      q: function (x) { var t = x.qism(/suhbat|dialog|диалог/i); return ["Yangi so'zlarni rasm va harakat bilan bering, sinf birga takrorlaydi.", "Namunaviy suhbatni o'qing" + (t ? ": «" + t + "»" : "") + ".", "Juftlar rollarni bo'lib o'qiydi, keyin o'rin almashadi.", "Suhbatda 2–3 ta so'zni o'zingiznikiga almashtirib, daftarsiz ayting."]; }, kerak: "Suhbat matni, so'z kartalari." },
    { k: "grammatika", i: "🔎", nom: "Qoidani o'zing top", h: /qoida|grammatika|tuzilishi|yasalishi/i, n: /present|past|perfect|gerund|modal|infinitiv|artikl|article|predlog|kelishik|qo[‘’'ʻ]shimcha|zamon|sifat|fe[’'ʻ‘]l|\bot\b|olmosh|ravish|gap\b|imlo|падеж|глагол|verb|adjectif|наклонени/i, f: /^(ingliz|rus|nemis|fransuz|ona)$/,
      nega: "qoidani misollardan o'zi chiqargan o'quvchi uni uzoqroq eslab qoladi",
      q: function (x) { return ["Doskaga shu mavzudan 4–5 ta to'g'ri gap yozing, qoidani aytmang.", "Juftlar o'xshash joyini topib, tagiga chizadi.", "Qoidani o'z so'zlari bilan aytishadi, siz aniqlashtirasiz: " + x.n + ".", "Har kim o'zi haqida shu qoida bilan 3 ta gap tuzadi, sherigi tekshiradi."]; }, kerak: "Doska, namunaviy gaplar." },
    { k: "vaqt", i: "⏳", nom: "Jonli vaqt chizig'i", h: /sabab|voqea|davr|yurish|tashkil/i, m: /\b1\d{3}-yil[\s\S]*\b1\d{3}-yil|asr[\s\S]*asr/, n: /asr|davlat|urush|sulola|davr|qo[‘’'ʻ]zg[‘’'ʻ]olon|islohot/i, f: /^tarix$/,
      nega: "voqealar ketma-ket kelgan: tartibini harakat bilan ko'rgan o'quvchi sababini ham bog'laydi",
      q: function (x) { return ["Voqealar va yillarni alohida kartalarga yozing" + (x.yil.length ? " (" + sana(x.yil, 5) + ")" : "") + ".", "Kartalarni tarqating. O'quvchilar doska oldida vaqt tartibida turishadi.", "Har kim o'z voqeasini va u nimadan kelib chiqqanini aytadi.", "Sinf uchta savolga javob beradi: qaysi voqea eng muhim, nega, bo'lmaganda nima bo'lardi?"]; }, kerak: "Voqea va yil kartalari." },
    { k: "intervyu", shart: 1, i: "🎤", nom: "Tarixiy shaxs bilan intervyu", h: /hayoti|ijodi|tarjimayi|merosi/i, n: /hayoti|ijodi|navoiy|bobur|beruniy|sino|temur|forobiy|ulug[‘’'ʻ]bek|qodiriy|cho[‘’'ʻ]lpon|oybek|buxoriy|termiziy|jaloliddin/i, f: /^(tarix|adabiyot|musiqa|sanat|tarbiya|ona)$/,
      nega: "mavzu aniq inson haqida: rolga kirgan o'quvchi uning hayotini va davrini tushunadi",
      q: function (x) { return ["Guruhlar matndan shaxs hayoti va ishlarini o'qib, 5 ta savol tuzadi.", "Bir o'quvchi shaxs rolida, qolganlari jurnalist: «" + x.n + "».", "Javoblar faqat matndagi dalilga tayanadi. Bilmasa: «Bu haqda manba yo'q».", "Har kim eng ta'sirli bitta javobni va sababini yozadi."]; }, kerak: "Dars matni, savol varaqasi." },
    { k: "rolli", i: "🎭", nom: "Rolli o'qish va oxirini o'zgartirish", h: /asar|qahramon|matn|ertak|hikoya|she'r|mazmuni/i, n: /ertak|hikoya|qissa|roman|doston|masal|drama|she[’'ʻ‘]r|asar/i, f: /^adabiyot$/,
      nega: "badiiy matnni qahramon tilidan o'qigan o'quvchi uning holatini his qiladi",
      q: function (x) { return ["Matnni rollarga bo'lib o'qing, bir kishi muallif bo'ladi.", "Har guruh bitta qahramonga xarakter kartasi tuzadi: gapi, ishi, xulosa.", "«Qahramon boshqacha yo'l tutsa-chi?» — guruh oxirini o'zgartirib aytadi.", "Asar g'oyasini bitta gapda yozishadi."]; }, kerak: "Asar matni." },
    { k: "venn", i: "⭕", nom: "Venn diagrammasi", h: null, juft: 1,
      nega: "mavzuda ikkita tushuncha yonma-yon turibdi: farq va o'xshashlik bir rasmda ko'rinadi",
      q: function (x) { var a = x.juft[0], b = x.juft[1]; return ["Ikkita kesishgan doira chizing: «" + a + "» va «" + b + "».", "Juftlar faqat birinchisiga, faqat ikkinchisiga xos belgilarni yozadi.", "O'rtaga umumiy belgilarni yozishadi.", "Bitta juft doskada to'ldiradi, qolganlar qo'shimcha qiladi yoki tuzatadi."]; }, kerak: "Daftar yoki katta qog'oz." },
    { k: "mozaika", shart: 1, i: "🧩", nom: "Mozaika (Jigsaw)", h: null, n: /tuzilishi|tarkibi|bosqich|sistema|tizim|zonalari|qismlari|viloyat|materik/i, kop: 4,
      nega: "mavzu bir necha mustaqil qismdan iborat: har o'quvchi bittasining ustasi bo'lib, boshqalarga o'rgatadi",
      q: function (x) { return ["Sinfni guruhlarga bo'ling, har kishiga bitta qism bering: " + sana(x.r.length > 2 ? x.r : x.t, 5) + ".", "Bir xil qism olganlar yig'ilib, uni birga o'rganadi (6 daqiqa).", "O'z guruhiga qaytib, navbat bilan tushuntiradi.", "Boshqa qismdan savol bering: javobni o'sha qismning ustasi emas, sherigi aytadi."]; }, kerak: "Qismlarga bo'lingan dars matni." },
    { k: "namoyish", i: "🛠", nom: "Ko'rsat — Bajar — Tuzat", h: /ish|amaliy|tartib|mashq|loyiha/i, n: /yasash|chizish|tikish|mashq|texnika|kuylash|yugurish|voleybol|basketbol|futbol|gimnastika/i, f: FANLAR.qol,
      nega: "bu ko'nikma darsi: qo'l bilan bajarish tushuntirishdan muhimroq",
      q: function (x) { var t = x.qism(/amaliy|tartib|^ish$|mashq|topshiriq/i); return ["Ishni avval to'liq, keyin sekin qadamma-qadam ko'rsating" + (t ? ": «" + t + "»" : "") + ".", "O'quvchilar siz bilan birga bajaradi, siz aylanib yurib tuzatasiz.", "Juftlar bir-birining ishini kuzatib, bitta yutuq va bitta maslahat aytadi.", "Har kim mustaqil bajarib, natijasini ko'rsatadi."]; }, kerak: "Asboblar va joy. Xavfsizlik qoidasini eslating." },
    { k: "xarita", i: "🗺", nom: "Xarita bilan sayohat", h: /joylash|aholi|iqlim|relyef|shahar/i, n: /materik|okean|davlat|viloyat|hudud|osiyo|yevropa|afrika|amerika|xarita|iqlim|daryo/i, f: /^geografiya$/,
      nega: "geografik ma'lumot xaritadagi joyi bilan birga eslab qolinadi",
      q: function (x) { return ["Yozuvsiz xaritada mavzudagi joylarni topib belgilashadi: " + x.n + ".", "Guruhlar 4 bekatli yo'nalish tuzadi.", "Har bekatda bitta dalil aytiladi: tabiati, aholisi yoki xo'jaligi.", "Boshqa guruh yo'nalishni xaritaga qaramay takrorlaydi."]; }, kerak: "Yozuvsiz xarita, atlas." },
    { k: "dasturla", shart: 1, i: "💻", nom: "Juftlikda dasturlash", h: /kod|dastur|amaliy|ish$/i, m: /^\| /m, n: /python|html|css|scratch|algoritm|dastur|sikl|excel|jadval|kod/i, f: /^informatika$/,
      nega: "kod yoki dastur bilan ishlanadi: biri yozadi, ikkinchisi xatoni ko'radi",
      q: function () { return ["Kod yoki amalni ko'rsating. Ishga tushirishdan oldin natijasini taxmin qilishadi.", "Juftlarda bittasi yozadi, ikkinchisi aytib turadi. 5 daqiqada almashadi.", "Bitta qiymatni o'zgartirib, nima o'zgarganini kuzatishadi.", "Ataylab qilingan bitta xatoni topib tuzatishadi."]; }, kerak: "Kompyuter. Yetmasa, kodni qog'ozda tahlil qiling." },
    { k: "insert", i: "✅", nom: "INSERT — belgi qo'yib o'qish", h: null, zaxira: 1,
      nega: "mavzuda matn va yangi ma'lumot ko'p: belgi qo'ygan o'quvchi o'ylab o'qiydi",
      q: function (x) { return ["Dars matnini tarqating yoki telefonda oching: «" + x.n + "».", "O'qib, chetiga belgi qo'yishadi: ✓ bilardim, + yangi, – boshqacha o'ylardim, ? tushunmadim.", "Juftlar belgilarini solishtirib, «?» joylarini bir-biriga tushuntiradi.", "Qolgan «?» larni doskaga yozib, birga hal qilasiz."]; }, kerak: "Dars matni, qalam." },
    { k: "galereya", i: "🖼", nom: "Galereya sayri", h: null, zaxira: 1,
      nega: "mavzu bir necha kichik savoldan iborat: guruhlar plakat orqali bir-biriga o'rgatadi",
      q: function (x) { return ["Har guruhga bitta qismni bering" + (x.r.length > 1 ? ": " + sana(x.r, 5) : ": mavzuning bitta savoli") + ".", "Guruh 6 daqiqada plakat chizadi: 1 rasm, 3 kalit so'z, 1 misol.", "Plakatlar devorga ilinadi. Guruhlar aylanib, har biriga bitta savol yozib ketadi.", "Har guruh o'z plakatidagi savollarga javob beradi."]; }, kerak: "Katta qog'oz, marker, skoch." },
    { k: "oqit", i: "👥", nom: "O'ylan — Juftlash — Ulash", h: /savol|o'ylang/i, zaxira: 1,
      nega: "har o'quvchi avval o'zi o'ylaydi, keyin gapiradi, shu bois darsda jim o'tiradigan bola qolmaydi",
      q: function (x) { return ["Savol bering: «" + (x.s[0] || x.n + " hayotda qayerda uchraydi?") + "»", "Har kim 1 daqiqa jim o'ylab, javobini yozadi.", "Juftlar javoblarini solishtirib, bitta umumiy javob tuzadi.", "3–4 juft sinfga aytadi, siz matn bilan solishtirib xulosa qilasiz."]; }, kerak: "Faqat daftar." }
  ];
  var KIRISH = {
    kichik: ["🎁 Sirli quti", function (x) { return "Mavzuga oid buyum yoki rasmni qutiga soling. Bolalar 3 ta savol berib topadi. Keyin mavzuni ayting: «" + x.n + "»."; }],
    aniq: ["⚡ Blits-eslash", function () { return "O'tgan mavzudan 3 ta qisqa savol, javob daftarga. Birga tekshirasiz va yangi mavzuda shu bilim qayerda kerakligini aytasiz."; }],
    til: ["🎵 So'z zanjiri", function (x) { return "Birinchi o'quvchi mavzudan bitta so'z aytadi, keyingisi uni takrorlab, yangisini qo'shadi. Mavzu: " + x.n + "."; }],
    qol: ["👀 Namunani top", function (x) { return "Tayyor namuna yoki qisqa video ko'rsating: «" + x.n + "». Nima ko'rishdi, qaysi joyi qiyin ko'rindi?"; }],
    klaster: ["🕸 Klaster", function (x) { return "Doska o'rtasiga «" + x.n + "» deb yozing. O'quvchilar bilganini atrofiga qo'shadi. Dars oxirida shu klasterni boshqa rangda to'ldirasiz."; }],
    bbb: ["📋 Bilaman — Bilmoqchiman — Bildim", function (x) { return "Uch ustunli jadval. «" + x.n + "» bo'yicha birinchi ikki ustun hozir, uchinchisi dars oxirida to'ldiriladi."; }]
  };
  var OYIN = { aniq: [["arqon.html", "🪢 Arqon tortish"], ["shoh-savol.html", "👑 Shoh savol"]], til: [["moslashtir.html", "🔗 Moslashtir"], ["mol-ur.html", "🔨 Mol ur"]], kichik: [["mol-ur.html", "🔨 Mol ur"], ["omad-gildiragi.html", "🎡 Omad g'ildiragi"]], ijt: [["kataklar.html", "🔲 Sirli kataklar"], ["oltin-sandiq.html", "💰 Oltin sandiq"]], boshqa: [["moslashtir.html", "🔗 Moslashtir"], ["arqon.html", "🪢 Arqon tortish"]] };

  function qisqart(t, n) { t = t.replace(/\s+/g, " ").trim(); if (t.length <= n) return t; var y = ""; gap(t).some(function (g) { if ((y + g).length > n) return true; y += g; return false; }); y = y.trim(); return y || t.slice(0, n).replace(/\s+\S*$/, "") + "…"; }
  function metod(d) {
    var f = fanKalit(d) || "", n = nomToza(d.nom), Q = qismlar(d.matn), m = String(d.matn || ""), hs = Q.map(function (x) { return x.h; }).filter(function (h) { return h && !/^Xulosa/.test(h); });
    var mavzuH = hs.filter(function (h) { return !/^(topshiriq|mashq|savol|o'yin|o'ylang|tajriba|vaziyat|bahs|suhbat|matn|hisob|ish|xavfsizlik|masala|misol|loyiha|muhokama|lug'at|yozing)/i.test(h); });
    var x = {
      n: n, r: mavzuH, t: d.tush.map(function (t) { return t.t; }), s: d.ochiq.map(function (o) { return o.q; }).concat(d.sav.map(function (s) { return toza(s.q); })),
      qism: function (re) { for (var i = 0; i < Q.length; i++) if (re.test(Q[i].h)) return qisqart(Q[i].q.map(function (y) { return y.replace(/^(- |\| )/, "").trim(); }).map(function (y) { return /[.!?:;]$/.test(y) ? y : y + ";"; }).join(" "), 170).replace(/[.;]$/, ""); return ""; },
      yil: (m.match(/\b\d{3,4}(?:–\d{2,4})?-yil/g) || []).filter(function (y, i, a) { return a.indexOf(y) === i; }).sort(function (a, b) { return parseInt(a, 10) - parseInt(b, 10); })
    };
    if (!x.t.length) x.t = mavzuH;
    var ms = /^(?:Masala|Misol)\s*[:.]\s*(.+)$/m.exec(m) || []; x.masala = ms[1] ? qisqart(ms[1], 150).replace(/[.;]$/, "") : f === "matematika" && x.s[0] ? qisqart(x.s[0], 150) : "";
    var jf = /^([^,:.()—]{3,42}?) (?:va|yoki|hamda) ([^,:.()—]{3,42})$/.exec(n); x.juft = jf && jf[1].split(" ").length < 4 && jf[2].split(" ").length < 4 ? [jf[1], jf[2].charAt(0).toUpperCase() + jf[2].slice(1)] : null;
    var kod = 0, c; for (c = 0; c < d.id.length; c++) kod += d.id.charCodeAt(c);
    var L = ASOSIY.map(function (a, i) {
      var b = a.zaxira || 0;
      if (a.f) { if (!a.f.test(f)) return [-1, i]; b += 2; }
      if (a.juft) { if (!x.juft) return [-1, i]; b += 2; }
      var b0 = b;
      if (a.h && hs.some(function (h) { return a.h.test(h); })) b += 3;
      if (a.n && a.n.test(" " + n + " ")) b += a.f ? 3 : 2;
      if (a.m && a.m.test(m)) b += 3;
      if (a.kop && mavzuH.length >= a.kop) b += 2;
      if (a.shart && b === b0) return [-1, i];
      if (a.zaxira) b += ((kod + i) % 3) / 10; // teng holatda metodlar almashib tursin
      return [b, i];
    }).sort(function (a, b) { return b[0] - a[0] || a[1] - b[1]; });
    var bir = ASOSIY[L[0][1]], iki = ASOSIY[L[1][1]], kichik = d.sinf && d.sinf < 5;
    var tur = kichik ? "kichik" : FANLAR.aniq.test(f) ? "aniq" : FANLAR.til.test(f) ? "til" : FANLAR.qol.test(f) ? "qol" : kod % 2 ? "klaster" : "bbb";
    var o = OYIN[kichik ? "kichik" : FANLAR.aniq.test(f) ? "aniq" : FANLAR.til.test(f) ? "til" : FANLAR.ijt.test(f) ? "ijt" : "boshqa"];
    var uy = x.qism(/^(topshiriq|loyiha|yozing|mashq)/i);
    return { x: x, kirish: KIRISH[tur], bir: bir, iki: iki, oyin: o[kod % o.length], uy: uy };
  }
  function qadam(vaqt, nom, ich) { return '<div class="kp-b"><div class="kp-v">' + vaqt + '</div><div><h3>' + nom + "</h3>" + ich + "</div></div>"; }
  function met(a, x) { return "<p><b>Nega shu metod?</b> Chunki " + a.nega + ".</p><ol>" + a.q(x).map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") + '</ol><p class="kp-d">Kerak bo\'ladi: ' + esc(a.kerak) + "</p>"; }
  function metodHtml(d) {
    var M = metod(d), x = M.x, sv = d.sav.slice(0, 3).map(function (s) { return "<li>" + s.q + ' <span class="kp-j">— ' + s.a + "</span></li>"; }).join("");
    return '<p class="kp-d">O\'qituvchi uchun 45 daqiqalik dars rejasi. Metodlar shu mavzu mazmuniga qarab tanlangan, o\'zgartirib ishlating.</p>' +
      qadam("5 daq", "1. Kirish: " + M.kirish[0], "<p>" + esc(M.kirish[1](x)) + "</p>") +
      qadam("17 daq", "2. Yangi mavzu: " + M.bir.i + " " + M.bir.nom, met(M.bir, x)) +
      qadam("12 daq", "3. Mustahkamlash: " + M.iki.i + " " + M.iki.nom, met(M.iki, x)) +
      qadam("6 daq", "4. Jamoaviy o'yin: " + M.oyin[1], '<p>Shu mavzu savollari bilan ikki jamoa bellashadi.</p><a class="btn" href="' + M.oyin[0] + "?mavzu=" + d.id + '">O\'yinni ochish</a>') +
      qadam("5 daq", "5. Baholash: 🎟 Chiqish chiptasi", "<p>Har kim qog'ozga javob yozib, chiqishda beradi:</p>" + (sv ? "<ol>" + sv + "</ol>" : "") + "<p>Oxirgi savol hammaga: bugun nimani tushundim, nima tushunarsiz qoldi?</p>") +
      (M.uy ? qadam("Uyga", "Uyga vazifa", "<p>" + esc(M.uy) + "</p>") : "");
  }

  /* ---------- 🧪 laboratoriya: shu mavzuga jihoz, kattalik va tajriba (ka-lab-data.js, ka-lab.js) ---------- */
  function labFan(d) { var f = fanKalit(d); return /^ekologiya/i.test(d.bolim || "") ? "biologiya" : f; }
  function labMavzu(d) { return window.KA_LAB ? window.KA_LAB.mavzu(labFan(d), nomToza(d.nom), d.matn) : null; }
  function labHtml(d) {
    var B = labMavzu(d); if (!B) return ""; var f = labFan(d);
    function j(b, r) { return '<div class="kp-jq"><table class="kp-jt"><thead><tr>' + b.map(function (x) { return "<th>" + x + "</th>"; }).join("") + "</tr></thead><tbody>" + r.map(function (x) { return "<tr>" + x.map(function (y, i) { return "<td>" + (i ? esc(y) : "<b>" + esc(y) + "</b>") + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table></div>"; }
    return "<h2>🧰 Kerakli jihozlar</h2>" + j(["Jihoz", "Nima uchun", "Yo'q bo'lsa, o'rniga"], B.j.map(function (x) { return [x[0] + " " + x[1], x[2], x[3]]; })) + (B.k.length ? "<h2>📏 Kattaliklar</h2>" + j(["Kattalik", "Belgisi", "Birligi", "Formula yoki qiymat", "O'lchash"], B.k.map(function (x) { return x.slice(0, 5); })) : "") +
      '<h2>🧪 Virtual laboratoriya</h2>' + (B.aniq ? "" : '<p class="kp-d">Aynan shu mavzuga alohida tajriba yo\'q, fan bo\'yicha umumiysi berildi.</p>') + '<div class="kp-lt"></div><div class="kp-lo"></div><p><a class="btn" href="laboratoriya.html?f=' + f + '">' + "Fanning barcha laboratoriyalari →</a></p>";
  }
  // el ichidagi laboratoriyani ishga tushiradi (ka-lab.js shu paytda yuklanadi)
  function labOch(el, d) {
    var B = labMavzu(d), o = el.querySelector(".kp-lo"), t = el.querySelector(".kp-lt"); if (!B || !o || o.getAttribute("data-b")) return; o.setAttribute("data-b", 1);
    function bosh() { var K = window.KA_LAB; function och(id) { Array.prototype.forEach.call(t.children, function (b) { b.className = "btn" + (b.getAttribute("data-l") === id ? " go" : ""); }); K.mount(o, id); } if (B.l.length > 1) { t.innerHTML = B.l.map(function (id) { return '<button type="button" class="btn" data-l="' + id + '">' + K.S[id].e + " " + esc(K.S[id].n) + "</button>"; }).join(""); t.onclick = function (e) { var b = e.target.closest("button"); if (b) och(b.getAttribute("data-l")); }; } och(B.l[0]); }
    if (window.KA_LAB.mount) return bosh();
    var s = document.createElement("script"); s.src = "ka-lab.js?v=20261227b"; s.onload = bosh; s.onerror = function () { o.removeAttribute("data-b"); o.textContent = "Laboratoriya yuklanmadi. Internetni tekshirib, qayta oching."; }; document.head.appendChild(s);
  }

  /* ---------- ko'rinish ---------- */
  var st = document.createElement("style");
  st.textContent = ".kp-jd{border-collapse:collapse;width:100%;text-align:left;font:600 clamp(15px,2.6vmin,28px)/1.35 -apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif}.kp-jd td,.kp-jd th{padding:.45em .6em;border-top:1px solid rgba(127,140,180,.35);vertical-align:top}.kp-jd tr:first-child td,.kp-jd th{border-top:0}.kp-jd th{font-size:.75em;opacity:.7}.kp-jq{overflow-x:auto;border:1px solid var(--border,#243252);border-radius:14px;margin:8px 0 18px}.kp-jt{border-collapse:collapse;width:100%;min-width:520px;font-size:16px}.kp-jt td,.kp-jt th{padding:10px 12px;text-align:left;vertical-align:top;border-top:1px solid var(--border,#243252)}.kp-jt th{border-top:0;font-size:14px;color:var(--text-dim,#9fb0d0)}.kp-lt{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0}.kp-p{margin:0 0 .55em;text-align:left;font:600 clamp(18px,3.1vmin,34px)/1.5 -apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif}.kp-p:last-child{margin:0}.kp-m{color:#ffd479}.ks-ov.light .kp-m{color:#8a4b00}.kp-n{font-size:.45em;opacity:.65}.kp-r{max-width:92vw;max-height:74vh;border-radius:16px;background:#fff}.kp-kod{margin:0 0 .6em;text-align:left;overflow:auto;font:600 clamp(15px,2.4vmin,26px)/1.5 ui-monospace,Menlo,Consolas,monospace}.ks-ov.light .ks-btn{color:#0b1220}.ks-op{overflow-wrap:anywhere}.ks-q img,.ks-op img{max-width:100%;max-height:30vh}" +
    ".kp-vd{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:10px;margin:12px 0}.kp-vd a{display:block;padding:14px 16px;border-radius:14px;border:1px solid var(--border,#243252);background:var(--card,#141f38);color:var(--text,#eef2ff);text-decoration:none}.kp-vd a:hover{border-color:var(--accent-2,#7c9bff)}.kp-vd b{display:block;font-size:17px;line-height:1.3}.kp-vd span,.kp-d{color:var(--text-dim,#9fb0d0);font-size:15px}" +
    ".kp-b{display:grid;grid-template-columns:64px 1fr;gap:12px;padding:16px 0;border-top:1px solid var(--border,#243252)}.kp-v{font-weight:800;color:var(--accent,#5ee6c7);font-size:15px;padding-top:3px}.kp-b h3{margin:0 0 6px;font-size:19px;line-height:1.3}.kp-b p{margin:0 0 8px}.kp-b ol{margin:0 0 8px;padding-left:22px}.kp-b li{margin:5px 0}.kp-j{color:var(--accent,#5ee6c7)}@media(max-width:480px){.kp-b{grid-template-columns:1fr;gap:2px}}" +
    ".kp-oyna{border:0;border-radius:18px;padding:18px 20px 22px;width:min(760px,94vw);max-height:88vh;overflow:auto;background:var(--bg,#0b1220);color:var(--text,#eef2ff);font:16px/1.6 system-ui,sans-serif}.kp-oyna::backdrop{background:rgba(0,0,0,.6)}.kp-yop{float:right;min-width:44px;min-height:44px;border-radius:12px;border:1px solid var(--border,#243252);background:transparent;color:inherit;font-size:18px;cursor:pointer}" +
    "@media print{body.kp-bos>*{display:none!important}body.kp-bos>#kp-qogoz{display:block!important;color:#000;font:11.5pt/1.45 Georgia,serif}#kp-qogoz *{color:#000!important;background:none!important}#kp-qogoz .btn{display:none}}#kp-qogoz{display:none}";
  document.head.appendChild(st);
  function videoHtml(d) {
    return '<p class="kp-d">YouTube\'da shu mavzu qidiruvi ochiladi. Videoni darsdan oldin o\'zingiz ko\'rib chiqing.</p><div class="kp-vd">' + videolar(d).map(function (v) { return '<a href="' + esc(v[2]) + '" target="_blank" rel="noopener"><b>' + esc(v[0]) + "</b><span>" + esc(v[1]) + "</span></a>"; }).join("") + "</div>";
  }
  function chop(d) {
    var q = document.getElementById("kp-qogoz"); if (!q) { q = document.createElement("div"); q.id = "kp-qogoz"; document.body.appendChild(q); }
    q.innerHTML = "<h2>" + esc(d.bolim + " · " + nomToza(d.nom)) + "</h2>" + metodHtml(d); document.body.classList.add("kp-bos");
    var t = function () { document.body.classList.remove("kp-bos"); window.removeEventListener("afterprint", t); }; window.addEventListener("afterprint", t); window.print();
  }
  function norm(d) { ["tush", "sav", "ochiq", "rasm"].forEach(function (k) { d[k] = d[k] || []; }); return d; }
  window.KA_PLUS = {
    lab: function (d) { return labHtml(norm(d)); }, labOch: function (el, d) { labOch(el, norm(d)); }, labMavzu: labMavzu,
    nomToza: nomToza, videolar: videolar, metod: metod, slaydlar: slaydlar,
    video: function (d) { return videoHtml(norm(d)); }, metodHtml: function (d) { return metodHtml(norm(d)); }, chop: function (d) { chop(norm(d)); },
    slayd: function (d) { return window.kaSlayd && window.kaSlayd.present(slaydlar(norm(d)), d.test); }
  };

  /* ---------- mashqlar.html: matematika mavzulari ---------- */
  function mat(sec) {
    var h = sec.querySelector("h2"), r = h && h.querySelector(".t-num"), nom = h ? h.textContent.replace(r ? r.textContent : "", "").trim() : sec.id, sav = [], bor = {};
    try { if (window.kaSavol && kaSavol.has(sec.id)) for (var i = 0; i < 40 && sav.length < 3; i++) { var p = kaSavol.get(sec.id, 1 + sav.length); if (p && !bor[p.q]) { bor[p.q] = 1; sav.push({ q: String(p.q), a: String(p.a), w: p.w || [] }); } } } catch (e) {}
    return norm({ id: sec.id, nom: nom, bolim: "Matematika", sinf: 0, fan: "matematika", matn: "", sav: sav, tush: Array.prototype.map.call(sec.querySelectorAll(".xossa h3"), function (x) { return { t: x.textContent.trim(), x: "", k: [] }; }) });
  }
  function oyna(sarlavha, ich) {
    var o = document.createElement("dialog"); o.className = "kp-oyna";
    o.innerHTML = '<button type="button" class="kp-yop" aria-label="Yopish">✕</button><h2 style="margin:6px 0 8px;font-size:22px;line-height:1.25">' + esc(sarlavha) + "</h2>" + ich;
    document.body.appendChild(o); o.addEventListener("close", function () { o.remove(); });
    o.addEventListener("click", function (e) { if (e.target === o || e.target.classList.contains("kp-yop")) { if (o.close) o.close(); else o.remove(); } });
    if (o.showModal) o.showModal(); else { o.setAttribute("open", ""); o.style.cssText = "position:fixed;top:5vh;left:3vw;z-index:99999"; }
    try { if (window.KA_MAVZU && KA_MAVZU.math) KA_MAVZU.math(o); } catch (e) {}
    return o;
  }
  function init() {
    Array.prototype.forEach.call(document.querySelectorAll("section.topic[id]"), function (sec) {
      var s = sec.querySelector(".ks-btn[data-open]"); if (!s || sec.querySelector("[data-kp]")) return;
      [["lab", "🧪 Lab"], ["metod", "🧑‍🏫 Metod"], ["video", "🎬 Video"]].forEach(function (z) {
        var b = document.createElement("button"); b.type = "button"; b.className = "ks-btn"; b.setAttribute("data-kp", z[0]); b.textContent = z[1];
        b.onclick = function () { var d = mat(sec); var o = oyna(z[1] + " · " + d.nom, z[0] === "video" ? videoHtml(d) : z[0] === "lab" ? labHtml(d) : metodHtml(d)); if (z[0] === "lab") labOch(o, d); };
        s.parentNode.insertBefore(b, s.nextSibling);
      });
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
