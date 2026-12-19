/**
 * Kuvonch Academy — Telegram orqali KOD bilan kirish (alohida Apps Script loyihasi)
 *
 * Qanday ishlaydi:
 *  1) Sayt «boshla» so'raydi → server 10 daqiqalik seans (s) ochadi → sayt «Telegram'da ochish»
 *     tugmasini ko'rsatadi: https://t.me/<bot>?start=<s>
 *  2) Foydalanuvchi botda «Start» bosadi → bot unga 6 xonali kod yuboradi (seansga bog'lanadi).
 *     Webhook kerak emas: sayt kutib turganda har 3 soniyada «yangila» so'raydi, server shu paytda
 *     getUpdates bilan botga kelgan xabarlarni o'qib, kodlarni yuboradi. (Zaxira: har daqiqalik trigger.)
 *  3) Foydalanuvchi kodni saytga yozadi → server tekshiradi → Firebase custom token (uid: "tg_<telegram id>").
 *
 * O'RNATISH (bir marta):
 *  1. Telegram → @BotFather → /newbot → nom: Kuvonch Academy Kirish, username: masalan KuvonchKirishBot → tokenni oling.
 *     (Alohida yangi bot oching: bu botda webhook bo'lmasligi kerak — @kuvonch_agent_bot ni ishlatmang.)
 *  2. Firebase konsoli (kuvonch-academy) → Project settings → Service accounts → «Generate new private key» → JSON fayl.
 *  3. script.google.com → Yangi loyiha → shu faylni joylang.
 *     Project Settings → Script properties:
 *       BOT_TOKEN        = BotFather bergan token
 *       SERVICE_ACCOUNT  = JSON faylning butun matni
 *  4. Muharrirda «sozla» funksiyasini bir marta ishga tushiring (ruxsat bering) — webhookni o'chiradi va
 *     har daqiqalik zaxira triggerni qo'yadi.
 *  5. Deploy → New deployment → Web app → Execute as: Me, Who has access: Anyone → URL'ni oling.
 *  6. ka-bulut.js dagi TG: { bot: "KuvonchKirishBot", api: "https://script.google.com/macros/s/.../exec" } ni to'ldiring.
 * Token va kalit faqat Script properties'da turadi — saytga yoki GitHub'ga hech qachon yozilmaydi.
 */

var SEANS_SEK = 600;   // seans va kod 10 daqiqa amal qiladi
var URINISH = 5;       // bitta seansda ko'pi bilan 5 marta noto'g'ri kod

function doPost(e) {
  try {
    var body = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    var props = PropertiesService.getScriptProperties();
    var botToken = props.getProperty("BOT_TOKEN");
    if (!botToken) return javob({ code: "tg-off" });

    if (body.amal === "boshla") {
      var s = tasodifiy(24);
      CacheService.getScriptCache().put("s_" + s, JSON.stringify({ t: Date.now(), n: 0 }), SEANS_SEK);
      return javob({ s: s });
    }
    if (body.amal === "yangila") {
      yangilanishlar(botToken);
      var st = seans(body.s);
      if (!st) return javob({ code: "tg-eski" });
      return javob({ yuborildi: !!st.kod });
    }
    if (body.amal === "kod") {
      var sa = JSON.parse(props.getProperty("SERVICE_ACCOUNT") || "null");
      if (!sa) return javob({ code: "tg-off" });
      yangilanishlar(botToken);
      var lock = LockService.getScriptLock(); lock.waitLock(10000);
      try {
        var x = seans(body.s);
        if (!x) return javob({ code: "tg-eski" });
        if (!x.kod) return javob({ code: "tg-kodyoq" });
        if (x.n >= URINISH) { CacheService.getScriptCache().remove("s_" + body.s); return javob({ code: "tg-kop" }); }
        if (String(body.kod || "").replace(/\D/g, "") !== x.kod) {
          x.n++; CacheService.getScriptCache().put("s_" + body.s, JSON.stringify(x), SEANS_SEK);
          return javob({ code: "tg-kodxato", qoldi: URINISH - x.n });
        }
        CacheService.getScriptCache().remove("s_" + body.s);   // kod bir martalik
        yubor(botToken, x.chat, "✅ Kuvonch Academy saytiga kirdingiz. Agar bu siz bo'lmasangiz — hech narsa qilmang, kod endi yaroqsiz.");
        return javob({ token: customToken("tg_" + x.tg, sa), ism: x.ism || "", user: x.user || "" });
      } finally { lock.releaseLock(); }
    }
    return javob({ code: "tg-fail" });
  } catch (err) {
    console.error(err);
    return javob({ code: "tg-fail" });
  }
}

function doGet() { return javob({ ok: true, xizmat: "telegram-kirish" }); }

function seans(s) {
  if (!s || !/^[A-Za-z0-9]{24}$/.test(s)) return null;
  var v = CacheService.getScriptCache().get("s_" + s);
  return v ? JSON.parse(v) : null;
}

// Botga kelgan xabarlarni o'qiydi: "/start <s>" → kod yaratib yuboradi.
function yangilanishlar(botToken) {
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(8000)) return;
  try {
    var props = PropertiesService.getScriptProperties();
    var offset = Number(props.getProperty("OFFSET") || 0);
    var r = UrlFetchApp.fetch("https://api.telegram.org/bot" + botToken + "/getUpdates?timeout=0&allowed_updates=%5B%22message%22%5D" + (offset ? "&offset=" + offset : ""), { muteHttpExceptions: true });
    var j = JSON.parse(r.getContentText() || "{}");
    if (!j.ok) return;
    var cache = CacheService.getScriptCache();
    (j.result || []).forEach(function (u) {
      offset = Math.max(offset, u.update_id + 1);
      var m = u.message; if (!m || !m.from || !m.chat || m.chat.type !== "private") return;
      var t = String(m.text || "").trim(), mm = t.match(/^\/start\s+([A-Za-z0-9]{24})$/);
      if (!mm) {
        yubor(botToken, m.chat.id, "👋 Bu bot Kuvonch Academy (kuvonch.uz) saytiga kirish kodini yuboradi.\n\nSaytda: «Kirish» → «Telegram» → «Telegram'da kod olish» tugmasini bosing.");
        return;
      }
      var s = mm[1], v = cache.get("s_" + s);
      if (!v) { yubor(botToken, m.chat.id, "⌛ Bu havola eskirgan. Saytda «Telegram» tugmasini qaytadan bosing."); return; }
      var x = JSON.parse(v);
      if (x.kod && x.tg && String(x.tg) !== String(m.from.id)) { yubor(botToken, m.chat.id, "⛔ Bu havola boshqa foydalanuvchiga tegishli."); return; }
      if (!x.kod) {
        x.kod = String(100000 + Math.floor(Math.random() * 900000));
        x.tg = m.from.id; x.chat = m.chat.id;
        x.ism = [m.from.first_name, m.from.last_name].filter(Boolean).join(" ");
        x.user = m.from.username || "";
        cache.put("s_" + s, JSON.stringify(x), SEANS_SEK);
      }
      yubor(botToken, m.chat.id, "🔐 Kuvonch Academy kirish kodi:\n\n<b>" + x.kod + "</b>\n\nKodni saytdagi oynaga yozing. 10 daqiqa amal qiladi.\n⚠️ Kodni hech kimga bermang — Kuvonch Academy xodimlari uni hech qachon so'ramaydi.");
    });
    props.setProperty("OFFSET", String(offset));
  } finally { lock.releaseLock(); }
}

function yubor(botToken, chat, matn) {
  if (!chat) return;
  UrlFetchApp.fetch("https://api.telegram.org/bot" + botToken + "/sendMessage", {
    method: "post", contentType: "application/json", muteHttpExceptions: true,
    payload: JSON.stringify({ chat_id: chat, text: matn, parse_mode: "HTML" })
  });
}

// Bir marta qo'lda ishga tushiriladi: webhookni o'chiradi (getUpdates ishlashi uchun) va zaxira trigger qo'yadi.
function sozla() {
  var botToken = PropertiesService.getScriptProperties().getProperty("BOT_TOKEN");
  UrlFetchApp.fetch("https://api.telegram.org/bot" + botToken + "/deleteWebhook", { muteHttpExceptions: true });
  ScriptApp.getProjectTriggers().forEach(function (t) { if (t.getHandlerFunction() === "zaxira") ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger("zaxira").timeBased().everyMinutes(1).create();
  Logger.log("Tayyor: webhook o'chirildi, zaxira trigger qo'yildi.");
}
function zaxira() { var b = PropertiesService.getScriptProperties().getProperty("BOT_TOKEN"); if (b) yangilanishlar(b); }

function tasodifiy(n) {
  var a = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789", s = "";
  var bytes = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, Utilities.getUuid() + Date.now() + Math.random());
  for (var i = 0; i < n; i++) s += a.charAt(((bytes[i % bytes.length] & 0xff) + Math.floor(Math.random() * 256)) % a.length);
  return s;
}

// Firebase custom token (RS256 JWT, xizmat akkaunti kaliti bilan imzolanadi, 1 soat amal qiladi)
function customToken(uid, sa) {
  var now = Math.floor(Date.now() / 1000);
  var head = { alg: "RS256", typ: "JWT" };
  var claim = {
    iss: sa.client_email, sub: sa.client_email,
    aud: "https://identitytoolkit.googleapis.com/google.identity.identitytoolkit.v1.IdentityToolkit",
    iat: now, exp: now + 3600, uid: uid
  };
  var input = b64(JSON.stringify(head)) + "." + b64(JSON.stringify(claim));
  var sig = Utilities.computeRsaSha256Signature(input, sa.private_key);
  return input + "." + Utilities.base64EncodeWebSafe(sig).replace(/=+$/, "");
}

function b64(s) { return Utilities.base64EncodeWebSafe(s, Utilities.Charset.UTF_8).replace(/=+$/, ""); }

function javob(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
