/*! Kuvonch Academy — 🏛 Fan tarixi bloki: tarixi · hissa qo'shgan olimlar · shu kunda tug'ilganlar.
 *  Ma'lumot: fan-tarix/<fan>.json (tools/fan-tarix/yig.js yig'adi) va olimlar/MM.json + olimlar/boshqa-MM.json (Wikidata).
 *  Joylash: <div data-fan-tarixi="kimyo" [data-sinf="8"]></div>; dars-o'yin sahifalarida (kimyo-8.html …) joyini o'zi topadi va yig'ilgan turadi. ES5. */
(function () {
  "use strict";
  if (window.kaFanTarixi) return;
  var sc = document.currentScript, BASE = sc ? sc.src.replace(/ka-fan-tarixi\.js.*$/, "") : "/", V = "?v=20261227b";
  var OY = ["yanvar", "fevral", "mart", "aprel", "may", "iyun", "iyul", "avgust", "sentabr", "oktabr", "noyabr", "dekabr"];
  var ROL = { mat: "matematik", fiz: "fizik", ast: "astronom", kim: "kimyogar", bio: "biolog", inf: "informatik", ixt: "ixtirochi", geo: "geolog", bot: "botanik", gen: "genetik", bk: "biokimyogar", zoo: "zoolog" };
  // sahifa nomi (sinf raqamisiz) → fan kaliti
  var SAHIFA = [[/^(matematika|algebra|geometriya)$/, "matematika"], [/^(jahon-tarixi|ozbekiston-tarixi|tarix|dunyo-dinlari)$/, "tarix"], [/^(ona-tili|ozbek-tili)$/, "ona-tili"], [/^(adabiyot|adabiyot-qism1|oqish)$/, "adabiyot"],
    [/^(tarbiya|odobnoma|vatan-tuygusi)$/, "tarbiya"], [/^(iqtisod|tadbirkorlik)$/, "iqtisod"], [/^tabiiy-fanlar$/, "tabiiy"], [/^nemis-tili$/, "nemis"], [/^fransuz-tili$/, "fransuz"], [/^ingliz-tili$/, "ingliz"], [/^rus-tili$/, "rus"],
    [/^(fizika|kimyo|biologiya|geografiya|astronomiya|informatika|huquq|chqbt|chizmachilik|texnologiya|tasviriy|musiqa|jismoniy-tarbiya)$/, ""]];
  // fan.html?f= kalitlari → fan kaliti
  var KALIT = { ona: "ona-tili", chizma: "chizmachilik", sanat: "tasviriy", sport: "jismoniy-tarbiya" };
  function e(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function p2(n) { return (n < 10 ? "0" : "") + n; }
  var kesh = {};
  function olish(u, cb) {
    var k = kesh[u];
    if (k) { if (k.d !== undefined) cb(k.d); else k.q.push(cb); return; }
    k = kesh[u] = { q: [cb] };
    function tamom(d) { if (d === null) delete kesh[u]; else k.d = d; k.q.forEach(function (f) { f(d); }); }
    var x = new XMLHttpRequest(); x.open("GET", BASE + u + V);
    x.onload = function () { var d = null; if (x.status === 200) try { d = JSON.parse(x.responseText); } catch (z) {} tamom(d); };
    x.onerror = function () { tamom(null); }; x.send();
  }
  var CSS = ".kft{--k1:var(--card,#141f38);--k2:var(--border,var(--line,#2c3754));--k3:var(--text,var(--tx,#eef2ff));--k4:var(--text-dim,var(--dim,#a9b7d6));--k5:#ffb648;margin:26px 0 30px;color:var(--k3);text-align:left;font-size:15.5px;line-height:1.5}" +
    ".kft *{box-sizing:border-box}.kft h2{font-size:clamp(20px,2.6vw,27px);line-height:1.2;margin:0 0 8px;color:var(--k3)}.kft-t{color:var(--k4);margin:0 0 14px;max-width:820px}" +
    ".kft h3{font-size:18px;margin:0 0 12px;color:var(--k3)}.kft-b{background:var(--k1);border:1px solid var(--k2);border-radius:18px;padding:18px;margin:0 0 14px}" +
    ".kft-ev{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(290px,1fr));gap:4px 26px}.kft-ev li{position:relative;padding:0 0 14px 20px;border-left:2px solid var(--k2);margin:0 0 0 7px}" +
    ".kft-ev li:before{content:'';position:absolute;left:-7px;top:5px;width:12px;height:12px;border-radius:50%;background:var(--k5)}.kft-ev i{font-style:normal;font-weight:700;font-size:13px;color:var(--k5)}.kft-ev b{display:block;margin:1px 0 3px}.kft-ev span{color:var(--k4);font-size:14.5px}" +
    ".kft-ol{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:10px}.kft-o{display:flex;gap:12px;padding:12px;border-radius:14px;border:1px solid var(--k2);color:var(--k3);text-decoration:none;background:rgba(127,140,200,.07)}a.kft-o:hover{border-color:var(--k5)}" +
    ".kft-o em{flex:none;width:42px;height:42px;border-radius:50%;display:grid;place-items:center;font:800 15px/1 system-ui,sans-serif;color:#fff;background:var(--r)}.kft-o b{display:block;line-height:1.3}.kft-o small{display:block;color:var(--k5);font-size:12.5px;font-weight:600;margin:1px 0 3px}.kft-o span span{display:block;color:var(--k4);font-size:14px;line-height:1.4}" +
    ".kft-kun{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:0 0 12px}.kft .kft-kun h3{margin:0 auto 0 0}.kft-kun button{min-width:44px;min-height:40px;border-radius:11px;border:1px solid var(--k2);background:rgba(127,140,200,.12);color:var(--k3);font:700 14px system-ui,sans-serif;cursor:pointer;padding:0 12px}.kft-kun button:hover{border-color:var(--k5)}" +
    ".kft-izoh{color:var(--k4);font-size:14px;margin:0 0 12px}.kft-src{color:var(--k4);font-size:12.5px;margin:12px 0 0}.kft-y>summary{cursor:pointer;font-weight:800;font-size:17px;padding:14px 18px;border-radius:16px;background:var(--k1);border:1px solid var(--k2);list-style:none;min-height:48px}.kft-y>summary::-webkit-details-marker{display:none}.kft-y>summary:after{content:' ▾';color:var(--k5)}.kft-y[open]>summary:after{content:' ▴'}.kft-y[open]>summary{margin-bottom:14px}" +
    ".kft.kft-och{--k1:#fff;--k2:#d5dbea;--k3:#1b2440;--k4:#4d5878;--k5:#b45309}.kft.kft-och :is(h2,h3,b,p){color:var(--k3)}.kft.kft-och :is(.kft-t,.kft-izoh,.kft-src){color:var(--k4)}.kft.kft-och :is(h2,h3){font-size:19px;padding:0;position:static}.kft.kft-och h2{font-size:26px}" +
    "@media(max-width:560px){.kft-b{padding:14px}.kft-ev,.kft-ol{grid-template-columns:1fr}.kft .kft-kun h3{width:100%}}@media print{.kft-kun button{display:none}}";
  var RNG = ["#4f63d9", "#b0457f", "#0f7f75", "#a55a16", "#7646c9", "#2b72b0"];
  function bosh(n) { var a = String(n).replace(/^(Abu|Al|Mirzo|Hoji|Muhammad)[\s-]/i, "").split(/[\s-]+/); return ((a[0] || "").charAt(0) + (a.length > 1 ? a[a.length - 1].charAt(0) : "")).toUpperCase(); }
  function yil(y) { return y < 0 ? "m.a. " + (-y) : String(y); }
  function umr(b, d) {
    if (b == null && d == null) return ""; if (b == null) return yil(d) + "-yilda vafot etgan"; if (d == null) return yil(b) + "-yilda tug'ilgan";
    return b < 0 && d < 0 ? "m.a. " + (-b) + "–" + (-d) : yil(b) + "–" + yil(d);
  }
  function karta(nom, um, mt, url, i) {
    var ic = '<em style="--r:' + RNG[i % RNG.length] + '" aria-hidden="true">' + e(bosh(nom)) + '</em><span><b>' + e(nom) + '</b>' + (um ? '<small>' + e(um) + '</small>' : '') + '<span>' + e(mt) + '</span></span>';
    return url ? '<a class="kft-o" href="' + e(url) + '" target="_blank" rel="noopener">' + ic + '</a>' : '<div class="kft-o">' + ic + '</div>';
  }
  // berilgan kun odamlari (ikkala manbadan), fan turkumlari bo'yicha
  function kunOdam(dt, D, cb) {
    var mm = p2(dt.getMonth() + 1), k = mm + "-" + p2(dt.getDate()), q = [null, null], n = 2;
    function tayyor() {
      if (--n) return; var r = [];
      q.forEach(function (d) {
        ((d && d[k]) || []).forEach(function (p) {
          if (!(p.f || [p.c]).some(function (c) { return D.cat.indexOf(c) > -1; })) return;
          if (D.yer && D.yer.indexOf(String(p.t).split(" · ")[1]) < 0) return;
          if (!r.some(function (o) { return o.e === p.e; })) r.push(p);
        });
      });
      cb(r, !q[0] && !q[1]);
    }
    olish("olimlar/" + mm + ".json", function (d) { q[0] = d; tayyor(); });
    olish("olimlar/boshqa-" + mm + ".json", function (d) { q[1] = d; tayyor(); });
  }
  function kunChiz(el, D, siljish) {
    var b = new Date(), dt = new Date(b.getFullYear(), b.getMonth(), b.getDate() + siljish);
    el._s = siljish;
    function nom(d) { return d.getDate() + "-" + OY[d.getMonth()]; }
    function yoz(d, l, izoh) {
      el.innerHTML = '<div class="kft-kun"><h3>🎂 ' + (siljish ? nom(dt) : "Bugun, " + nom(dt)) + '</h3><button type="button" data-s="-1" aria-label="Oldingi kun">←</button>' + (siljish ? '<button type="button" data-s="0">Bugun</button>' : '') + '<button type="button" data-s="1" aria-label="Keyingi kun">→</button></div>' +
        '<p class="kft-izoh">' + e(izoh) + '</p>' + (l.length ? '<div class="kft-ol">' + l.slice(0, 9).map(function (p, i) {
          var y = d.getFullYear() - p.y;
          return karta(p.n, umr(p.y, p.dy) + (y % 50 === 0 ? " · " + y + " yilligi" : ""), p.t || (p.f || []).map(function (c) { return ROL[c] || ""; }).filter(Boolean).slice(0, 2).join(", "), p.wu || p.we, i);
        }).join("") + '</div>' : '') + '<p class="kft-src">Manba: Wikidata va Vikipediya. Ismni bossangiz, maqola ochiladi. 1582-yilgacha tug\'ilganlarning kuni taqvim farqi sabab boshqa manbada bir necha kunga farq qilishi mumkin.</p>';
    }
    kunOdam(dt, D, function (l, xato) {
      if (el._s !== siljish) return;
      if (xato) return yoz(dt, [], "Ma'lumotni yuklab bo'lmadi. Internetni tekshirib, sahifani yangilang.");
      if (l.length) return yoz(dt, l, D.bugun || "Shu kuni tug'ilgan olim va ijodkorlar: " + D.nom);
      (function izla(i) {
        var d2 = new Date(dt.getFullYear(), dt.getMonth(), dt.getDate() + i);
        kunOdam(d2, D, function (l2) {
          if (el._s !== siljish) return;
          if (!l2.length) return i < 45 ? izla(i + 1) : yoz(dt, [], "Bu kun uchun ma'lumot topilmadi.");
          yoz(d2, l2, "Bu kunda shu fan vakillari topilmadi. Eng yaqin sana: " + nom(d2));
        });
      })(1);
    });
  }
  function chiz(el, key, sinf) {
    if (el._tayyor) return; el._tayyor = 1;
    olish("fan-tarix/" + key + ".json", function (D) {
      if (!D) { el.innerHTML = '<p class="kft-izoh">Ma\'lumot yuklanmadi. Sahifani yangilang.</p>'; el._tayyor = 0; return; }
      var S = D.sinf && sinf ? D.sinf[sinf] : null;
      el.innerHTML = (el.getAttribute("data-sarlavha") === "yoq" ? '' : '<h2>🏛 ' + e(D.nom) + ' tarixi va unga hissa qo\'shganlar</h2>') + '<p class="kft-t">' + e(D.t) + '</p><div class="kft-b" data-kun></div>' +
        (S ? '<div class="kft-b"><h3>💡 ' + (sinf === "texnikum" ? "Kasb va matematika tarixi" : e(sinf) + "-sinf mavzulari qayerdan kelgan?") + '</h3><div class="kft-ol">' + S.map(function (x) { return '<div class="kft-o"><i style="font:normal 24px/1.2 system-ui,sans-serif;min-width:30px;text-align:center" aria-hidden="true">' + e(x[0]) + '</i><span><b>' + e(x[1]) + '</b><span>' + e(x[2]) + '</span></span></div>'; }).join("") + '</div></div>' : '') +
        '<div class="kft-b"><h3>⏳ Muhim voqealar</h3><ol class="kft-ev">' + D.ev.map(function (v) { return '<li><i>' + e(v[0]) + '</i><b>' + e(v[1]) + '</b><span>' + e(v[2]) + '</span></li>'; }).join("") + '</ol></div>' +
        '<div class="kft-b"><h3>⭐ Kimlar hissa qo\'shgan</h3><div class="kft-ol">' + D.ol.map(function (o, i) { return karta(o[0], umr(o[1], o[2]), o[3], o[4], i); }).join("") + '</div></div>';
      var K = el.querySelector("[data-kun]"); kunChiz(K, D, 0);
      K.addEventListener("click", function (ev) { var b = ev.target.closest && ev.target.closest("[data-s]"); if (b) { var s = +b.getAttribute("data-s"); kunChiz(K, D, s ? K._s + s : 0); } });
    });
  }
  function boshla() {
    if (!document.getElementById("kft-css")) { var st = document.createElement("style"); st.id = "kft-css"; st.textContent = CSS; document.head.appendChild(st); }
    Array.prototype.forEach.call(document.querySelectorAll("[data-fan-tarixi]"), function (el) {
      el.classList.add("kft"); if (el.hasAttribute("data-och")) el.classList.add("kft-och"); var k = el.getAttribute("data-fan-tarixi"); chiz(el, KALIT[k] || k, el.getAttribute("data-sinf"));
    });
    // dars-o'yin sahifalari: boshlang'ich ekran oxirida yig'ilgan blok, ochilganda yuklanadi
    var ekr = document.getElementById("sSet"), m = /([a-z0-9-]+?)-(\d{1,2})(?:\.html)?$/.exec(location.pathname);
    if (ekr && m && !document.querySelector("[data-fan-tarixi],.kft-y")) {
      var key = null; SAHIFA.forEach(function (s) { if (key === null && s[0].test(m[1])) key = s[1] || m[1]; });
      if (!key) return;
      var d = document.createElement("details"); d.className = "kft kft-y"; d.innerHTML = '<summary>🏛 Fan tarixi, olimlar va shu kunda tug\'ilganlar</summary><div data-sarlavha="yoq"></div>';
      d.addEventListener("toggle", function () { if (d.open) chiz(d.lastChild, key, key === "matematika" ? m[2] : null); });
      ekr.appendChild(d);
    }
  }
  window.kaFanTarixi = { boshla: boshla };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boshla); else boshla();
})();
