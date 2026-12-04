/**
 * Kuvonch Academy — Telegram orqali kirish (alohida Apps Script loyihasi)
 *
 * Nima qiladi: saytdagi Telegram Login Widget bergan ma'lumotni (id, ism, hash...) bot tokeni bilan
 * tekshiradi (Telegram rasmiy usuli: HMAC-SHA256), to'g'ri bo'lsa Firebase "custom token" yaratib qaytaradi.
 * Sayt shu token bilan signInWithCustomToken() qiladi — foydalanuvchi uid'i: "tg_<telegram id>".
 *
 * O'RNATISH (bir marta):
 *  1. @BotFather → /newbot (masalan KuvonchAcademyBot) → tokenni oling.
 *     Keyin /setdomain → botni tanlang → kuvonch.uz
 *  2. Firebase konsoli → Project settings → Service accounts → "Generate new private key" → JSON fayl.
 *  3. script.google.com → Yangi loyiha → shu faylni joylang.
 *     Project Settings → Script properties:
 *       BOT_TOKEN        = BotFather bergan token
 *       SERVICE_ACCOUNT  = JSON faylning butun matni
 *  4. Deploy → New deployment → Web app → Execute as: Me, Who has access: Anyone → URL'ni oling.
 *  5. ka-bulut.js dagi TG: { bot: "BotNomi", api: "https://script.google.com/macros/s/.../exec" } ni to'ldiring.
 * Token va kalit faqat Script properties'da turadi — saytga yoki GitHub'ga hech qachon yozilmaydi.
 */

function doPost(e) {
  try {
    var body = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    if (body.amal !== "tg") return javob({ code: "tg-fail" });
    var props = PropertiesService.getScriptProperties();
    var botToken = props.getProperty("BOT_TOKEN");
    var sa = JSON.parse(props.getProperty("SERVICE_ACCOUNT") || "null");
    if (!botToken || !sa) return javob({ code: "tg-off" });

    var tg = body.tg || {};
    if (!tg.id || !tg.hash || !tg.auth_date) return javob({ code: "tg-fail" });
    if (!tekshir(tg, botToken)) return javob({ code: "tg-fail" });
    if (Math.floor(Date.now() / 1000) - Number(tg.auth_date) > 86400) return javob({ code: "tg-eski" });

    var uid = "tg_" + String(tg.id).replace(/[^0-9]/g, "");
    return javob({ token: customToken(uid, sa) });
  } catch (err) {
    console.error(err);
    return javob({ code: "tg-fail" });
  }
}

// Telegram rasmiy tekshiruvi: secret = SHA256(bot_token), hash = HMAC_SHA256(data_check_string, secret)
function tekshir(tg, botToken) {
  var keys = Object.keys(tg).filter(function (k) { return k !== "hash" && tg[k] !== undefined && tg[k] !== null; }).sort();
  var dcs = keys.map(function (k) { return k + "=" + tg[k]; }).join("\n");
  var secret = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, botToken, Utilities.Charset.UTF_8);
  var sig = Utilities.computeHmacSignature(Utilities.MacAlgorithm.HMAC_SHA_256, Utilities.newBlob(dcs).getBytes(), secret);
  var hex = sig.map(function (b) { return ("0" + (b & 0xff).toString(16)).slice(-2); }).join("");
  return hex === String(tg.hash).toLowerCase();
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
