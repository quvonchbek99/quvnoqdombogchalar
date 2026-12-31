/* Kuvi AI — 📱 telefon ichidagi AI (internetsiz).
 *  Model: Gemma 4 E2B (Google, Apache 2.0, 2,34 GB), dvigatel: LiteRT-LM (kuvi-ai/litert/, WebGPU).
 *  Foydalanuvchi bir marta yuklaydi (Hugging Face'dan), keyin savol ham, javob ham qurilmadan chiqmaydi.
 *  KuviTelefon: mos() -> {ok, sabab, ogoh} · bormi() · yukla({onFoiz, signal}) · fayldan(file) · ochir() · doim(yoq?) · sora({xabarlar, onJavob, signal}) -> Promise<{t, model, ms}>
 *  Yuklash uzilsa tayyor bo'laklari saqlanadi va davom etadi. Video yasash telefonda yo'q: xotira yetmaydi. */
(function () {
  "use strict";
  var K = window.KuviAI, BELGI = "kuvi-ai.telefon", DOIM = "kuvi-ai.telefon.doim", KESH = "kuvi-telefon", HAJM = 2.34e9;
  var LIB = K.base + "litert/litert-lm.js?v=0.21.0";
  var MODEL = { url: "https://huggingface.co/litert-community/gemma-4-E2B-it-litert-lm/resolve/2e12bfd869b2962984f97a1f2a26807316d534cc/gemma-4-E2B-it-gpu.litertlm", cacheKey: "kuvi-gemma-4-e2b-2e12bfd" };
  var lib = null, dv = null, navbat = Promise.resolve(), uyqu = 0;
  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) {} return null; }
  function iosmi() { return /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1); }

  function mos() { // bu qurilmada ishlashi mumkinmi
    if (iosmi()) return { ok: false, sabab: "iPhone brauzerida bunday katta model xotiraga sig‘maydi. iPhone uchun Google’ning bepul «AI Edge Gallery» ilovasi bor: o‘sha Gemma 4 modeli unda internetsiz ishlaydi." };
    if (!navigator.gpu || !navigator.storageBuckets || !window.caches || !window.WebAssembly) return { ok: false, sabab: "Brauzer eski yoki mos emas. Android’da Chrome’ni yangilab, sahifani o‘sha yerda oching." };
    var x = navigator.deviceMemory || 0;
    if (x && x < 4) return { ok: false, sabab: "Telefon xotirasi (RAM) kam: kamida 6 GB kerak." };
    return { ok: true, ogoh: x && x < 8 ? "Telefoningiz xotirasi chegarada: model sekin ishlashi yoki sahifa yopilib qolishi mumkin." : "" };
  }
  function bormi() { return !!ls(BELGI) && mos().ok; }
  function kutub() { return lib || (lib = import(LIB).then(null, function (e) { lib = null; throw e; })); }

  // dvigatel fayllari (25 MB) alohida keshga: umumiy sayt keshi tozalansa ham internetsiz ochilsin
  function fayllar() {
    var u = [LIB].concat(performance.getEntriesByType("resource").map(function (x) { return x.name; }).filter(function (x) { return /@litert-lm\/core@[\d.]+\/wasm\//.test(x); }));
    u = u.filter(function (x, i) { return u.indexOf(x) === i; });
    if (u.length < 3) return Promise.reject(new Error("dvigatel fayllari topilmadi"));
    return caches.open(KESH).then(function (c) { return Promise.all(u.map(function (x) { return fetch(x, { credentials: "omit" }).then(function (r) { if (!r.ok) throw new Error("dvigatel yuklanmadi"); return c.put(x, r); }); })); });
  }
  function dvigatel() {
    if (dv) return dv; try { performance.setResourceTimingBufferSize(2000); } catch (e) {} // fayllar() yuklangan dvigatelni shu ro‘yxatdan topadi
    dv = kutub().then(function (m) { return m.Engine.create({ model: MODEL, maxNumTokens: 4096 }); });
    dv.then(null, function () { dv = null; });
    return dv;
  }
  function bosha() { clearTimeout(uyqu); var d = dv; dv = null; return d ? d.then(function (e) { return e.close(); }).then(null, function () {}) : Promise.resolve(); }
  function tekshirib() { // model ochilib, bitta so'zga javob bersagina «tayyor»
    return dvigatel().then(function () { return bittasi({ xabarlar: [{ role: "user", content: "Salom" }], max: 12 }); }).then(fayllar).then(function () { ls(BELGI, new Date().toISOString()); });
  }
  function joy() {
    if (!navigator.storage || !navigator.storage.estimate) return Promise.resolve();
    return navigator.storage.estimate().then(function (s) { var b = (s.quota || 0) - (s.usage || 0); if (s.quota && b < HAJM * 1.05) throw new Error("telefonda joy yetmaydi: kamida 3 GB bo‘sh joy kerak"); });
  }
  function yukla(o) {
    o = o || {}; var m = mos(); if (!m.ok) return Promise.reject(new Error(m.sabab));
    return kutub().then(function (l) {
      return l.getDefaultModelCache().get(MODEL).then(function (b) {
        if (b) return;
        return joy().then(function () { return l.prefetchModel(MODEL, { signal: o.signal, onProgress: function (p) { if (o.onFoiz) o.onFoiz(p.loadedBytes / (p.totalBytes || HAJM), p.loadedBytes); } }); });
      });
    }).then(function () { if (o.onFoiz) o.onFoiz(1, HAJM); return tekshirib(); });
  }
  // modelni brauzerning o'zi yoki do'stingiz bergan fayldan olish
  function fayldan(f) {
    var m = mos(); if (!m.ok) return Promise.reject(new Error(m.sabab));
    if (!/\.litertlm$/i.test(f.name) || f.size < 1e9) return Promise.reject(new Error("bu Kuvi modeli emas: gemma-4-E2B-it-gpu.litertlm fayli kerak"));
    return joy().then(kutub).then(function (l) { return l.importModel(MODEL, f); }).then(tekshirib);
  }
  function ochir() {
    ls(BELGI, null); ls(DOIM, null);
    return bosha().then(kutub).then(function (l) { return l.getDefaultModelCache().delete(MODEL); }).then(function () { return caches.delete(KESH); });
  }

  // kichik model uchun qisqa ko'rsatma: saytdagi to'liq qoidalar 4096 tokenlik xotiraga sig'maydi
  function tizim(q) {
    var t = "Sen Kuvi, o‘zbek o‘quvchilariga matematika va boshqa fanlardan yordam beradigan samimiy yordamchisan. Faqat o‘zbek tilida (lotin yozuvida), sodda va qisqa yoz. " +
      "Masalani qadamlab yech va oxirida **Javob:** deb yoz. Formulalarni LaTeX’da yoz: qator ichida $...$, alohida qatorda $$...$$. O‘nli kasrda vergul ishlat. Bilmasang, bilmasligingni ayt, to‘qima.";
    var top = K.baza && window.KUVI_BAZA ? K.baza.izla(q, 2) : []; if (top.length) t += "\n\n" + K.baza.matn(top).slice(0, 1500);
    return t;
  }
  function qisqart(X) { // eng eski xabarlar tashlanadi: xotira oynasi kichik
    var n = 0, y = []; for (var i = X.length - 1; i >= 0; i--) { var c = String(X[i].content || "").slice(0, 3500); n += c.length; if (y.length && n > 3600) break; y.unshift({ role: X[i].role, content: c }); }
    while (y.length > 1 && y[0].role !== "user") y.shift(); return y;
  }
  function bittasi(o) {
    var X = qisqart(o.xabarlar), q = X.pop().content, t0 = Date.now(), t = "", s = null;
    function uzildi() { return o.signal && o.signal.aborted; }
    function bekor() { var e = new Error("to‘xtatildi"); e.name = "AbortError"; return e; }
    clearTimeout(uyqu);
    return dvigatel().then(function (e) {
      if (uzildi()) throw bekor();
      return e.createConversation({ systemMessage: tizim(q), initialMessages: X.map(function (x) { return { role: x.role === "assistant" ? "assistant" : "user", content: x.content }; }), sessionConfig: { maxOutputTokens: o.max || 1200 } });
    }).then(function (c) {
      s = c; var r = c.sendMessageStream(q).getReader();
      function keyingi() {
        return r.read().then(function (x) {
          if (uzildi()) return r.cancel().then(null, function () {}).then(function () { throw bekor(); });
          if (x.done) return;
          (x.value.content || []).forEach(function (p) { if (p.type === "text") t += p.text; }); if (o.onJavob) o.onJavob(t); return keyingi();
        });
      }
      return keyingi();
    }).then(function () { if (!t.trim()) throw new Error("model bo‘sh javob berdi"); return { t: t.trim(), model: "Gemma 4 E2B (qurilmada)", ms: Date.now() - t0 }; })
      .then(function (r) { return yop().then(function () { return r; }); }, function (e) { return yop().then(function () { if (e.name !== "AbortError") return bosha(); }).then(function () { throw e; }); });
    function yop() { uyqu = setTimeout(bosha, 5 * 60000); return s ? Promise.resolve(s.close()).then(null, function () {}) : Promise.resolve(); } // 5 daqiqa savol bo'lmasa xotira bo'shaydi
  }
  function sora(o) { var p = navbat.then(function () { return bittasi(o); }); navbat = p.then(null, function () {}); return p; }

  window.KuviTelefon = { mos: mos, bormi: bormi, yukla: yukla, fayldan: fayldan, ochir: ochir, sora: sora, model: MODEL.url, doim: function (v) { if (v !== undefined) ls(DOIM, v ? "1" : null); return bormi() && !!ls(DOIM); } };
})();
