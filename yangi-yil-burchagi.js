/* Yangi yil burchagi — homiylar devori.
   Chek «payments» ga "[DEVOR:katak:summa] ism" izohi bilan tushadi, admin ustoz.html da tasdiqlaydi,
   shunda «homiylar/devor-00123» hujjati yoziladi va katak band bo'ladi (kaCloud.approveDevor). */
(function () {
  "use strict";
  var K = window.kaCloud, TOTAL = 10000, SIZE = 50, MIN = 10000, sold = {}, page = 0, pick = 1, img = null, busy = false;
  function $(i) { return document.getElementById(i); }
  function fmt(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " "); }

  function draw() {
    var a = page * SIZE + 1;
    $("range").textContent = a + "-" + (a + SIZE - 1) + "-kataklar";
    $("prev").disabled = page === 0; $("next").disabled = page === TOTAL / SIZE - 1;
    var g = $("grid"); g.textContent = "";
    for (var n = a; n < a + SIZE; n++) (function (n) {
      var b = document.createElement("button"), s = sold[n];
      b.type = "button"; b.textContent = s ? s.ism : n; b.disabled = !!s;
      b.setAttribute("aria-label", n + "-katak" + (s ? ", band: " + s.ism : ""));
      if (s) b.title = n + "-katak: " + s.ism;
      b.setAttribute("aria-pressed", String(n === pick && !s));
      b.onclick = function () { choose(n); var f = g.children[n - a]; if (f) f.focus({ preventScroll: true }); };
      g.appendChild(b);
    })(n);
  }
  function choose(n) { pick = n; $("num").value = n; page = Math.floor((n - 1) / SIZE); draw(); }
  function firstFree() { for (var n = 1; n <= TOTAL; n++) if (!sold[n]) return n; return 1; }

  $("prev").onclick = function () { page--; draw(); };
  $("next").onclick = function () { page++; draw(); };
  $("rand").onclick = function () { var n, i = 0; do n = 1 + Math.floor(Math.random() * TOTAL); while (sold[n] && ++i < 999); choose(n); };
  $("num").oninput = function () { var n = +this.value; if (Number.isInteger(n) && n >= 1 && n <= TOTAL) { pick = n; page = Math.floor((n - 1) / SIZE); draw(); } };
  $("num").onchange = function () { this.value = pick; };

  [[24000, "2 $"], [60000, "5 $"], [120000, "10 $"], [240000, "20 $"]].forEach(function (x) {
    var b = document.createElement("button"); b.type = "button"; b.dataset.s = x[0]; b.textContent = x[1] + " · " + fmt(x[0]) + " so'm";
    b.onclick = function () { $("sum").value = x[0]; marks(); }; $("sums").appendChild(b);
  });
  function marks() { Array.prototype.forEach.call($("sums").children, function (b) { b.setAttribute("aria-pressed", String(+b.dataset.s === +$("sum").value)); }); }
  $("sum").oninput = marks;

  function compress(file) {
    return new Promise(function (ok, bad) {
      var u = URL.createObjectURL(file), im = new Image();
      im.onerror = function () { URL.revokeObjectURL(u); bad(); };
      im.onload = function () {
        var sc = Math.min(1, 1000 / Math.max(im.width, im.height)), cv = document.createElement("canvas");
        cv.width = Math.round(im.width * sc); cv.height = Math.round(im.height * sc);
        var cx = cv.getContext("2d"); cx.fillStyle = "#fff"; cx.fillRect(0, 0, cv.width, cv.height); cx.drawImage(im, 0, 0, cv.width, cv.height);
        URL.revokeObjectURL(u);
        var q = 0.75, d = cv.toDataURL("image/jpeg", q);
        while (d.length > 600000 && q > 0.3) { q -= 0.1; d = cv.toDataURL("image/jpeg", q); }
        if (d.length > 650000) bad(); else ok(d);
      };
      im.src = u;
    });
  }
  $("file").onchange = async function () {
    img = null; $("pv").hidden = true; $("msg").textContent = "";
    var f = this.files[0]; if (!f) return;
    try { var d = await compress(f); if ($("file").files[0] !== f) return; img = d; $("pv").src = d; $("pv").hidden = false; }
    catch (e) { $("msg").textContent = "Rasmni o'qib bo'lmadi. Boshqa rasm tanlang."; }
  };

  $("send").onclick = async function () {
    if (busy) return;
    var who = $("who").value.replace(/[\[\]<>]/g, "").trim(), sum = +$("sum").value, m = "";
    if (sold[pick]) m = pick + "-katak band. Boshqasini tanlang.";
    else if (!who) { m = "Devorga yoziladigan ismni kiriting."; $("who").focus(); }
    else if (!Number.isInteger(sum) || sum < MIN || sum > 100000000) m = "Summa 10 000 so'mdan kam bo'lmasin.";
    else if (!img) m = "Chek rasmini tanlang.";
    else if (!$("ok18").checked) m = "Yosh yoki ota-ona roziligi haqidagi belgini qo'ying.";
    if (m) { $("msg").textContent = m; return; }
    busy = true; $("send").disabled = true; $("msg").textContent = "Yuborilmoqda…";
    try { await K.submitPayment(img, "[DEVOR:" + pick + ":" + sum + "] " + who, "oquvchi"); $("file").value = ""; img = null; $("pv").hidden = true; $("msg").textContent = ""; await account(); }
    catch (e) { $("msg").textContent = "Yuborib bo'lmadi (" + ((e && e.code) || "xato") + "). Qayta urinib ko'ring."; }
    busy = false; $("send").disabled = false;
  };

  async function account() {
    var uid = await K.session(), st = $("status");
    $("login").hidden = !!uid; $("form").hidden = !uid;
    if (!uid) { st.textContent = "Chek yuborish uchun akkauntga kiring."; return; }
    var p = await K.myDevor();
    if (!p) st.textContent = "";
    else if (p.status === "pending") { st.textContent = p.katak + "-katak uchun chekingiz tekshirilmoqda."; $("form").hidden = true; }
    else if (p.status === "approved") st.textContent = "Chekingiz tasdiqlandi, rahmat! Yana katak olsangiz ham bo'ladi.";
    else st.textContent = "Oldingi chek rad etildi" + (p.reason ? ": " + p.reason : "") + ". Qaytadan yuborishingiz mumkin.";
  }
  $("login").onclick = function () { if (window.kaAccount) window.kaAccount.open(); };
  ["ka-acc", "ka-rol"].forEach(function (e) { window.addEventListener(e, function () { if (!busy) account(); }); });

  async function wall() {
    try {
      (await K.devor()).forEach(function (x) { sold[x.n] = x; });
      var c = Object.keys(sold).length;
      $("wallmsg").textContent = c ? "Band kataklar: " + c + " ta" : "Hali hech kim katak olmagan. Birinchi bo'ling!";
      if (sold[pick]) choose(firstFree()); else draw();
    } catch (e) { $("wallmsg").textContent = "Band kataklarni yuklab bo'lmadi. Sahifani yangilang."; }
  }
  choose(1); marks(); wall(); account();
})();
