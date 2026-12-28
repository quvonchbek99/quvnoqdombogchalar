// kuvonch.uz avto-post: har kuni bitta videoni ijtimoiy tarmoqlarga o'zi joylaydigan Cloudflare Worker.
// Kalitlar kodda YO'Q: ular Worker Secret'larida, yangilanadigan tokenlar KV'da turadi.
// Cron har 10 daqiqada uyg'onadi. Har tarmoqning kunlik holati KV'da, shuning uchun bitta video ikki marta chiqmaydi.

const IG = "https://graph.instagram.com/v25.0", FB = "https://graph.facebook.com/v25.0", TT = "https://open.tiktokapis.com/v2";
const NOM = { telegram: "Telegram", instagram: "Instagram", facebook: "Facebook", youtube: "YouTube", tiktok: "TikTok" };
const BOSH = { yoqilgan: false, soat: 19, tarmoq: { telegram: true, instagram: true, facebook: true, youtube: false, tiktok: true } };
const URINISH = 3;

// ---------- yordamchilar ----------
const toshkent = (t = Date.now()) => new Date(t + 5 * 3600e3);
const bugun = () => toshkent().toISOString().slice(0, 10);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const sozlama = async env => { const s = await env.KV.get("sozlama", "json") || {}; return { ...BOSH, ...s, tarmoq: { ...BOSH.tarmoq, ...s.tarmoq } }; };
const xato = (m, qayta = true) => Object.assign(new Error(m), { qayta });
// Xato matnidan token va kalitlarni olib tashlaydi (panelda ko'rinadi)
const tozala = s => String(s).replace(/(access_token|refresh_token|client_secret|bot)([=":\s]*)[\w:.\-|]{12,}/gi, "$1$2***").slice(0, 300);

async function api(url, opt = {}) {
  let r;
  try { r = await fetch(url, { signal: AbortSignal.timeout(60000), ...opt }); }
  catch (e) { throw Object.assign(xato("Tarmoq javob bermadi: " + e.name), { nomalum: true }); }
  const m = await r.text(); let j; try { j = JSON.parse(m); } catch { j = {}; }
  if (!r.ok || j.error?.message || (j.error?.code && j.error.code !== "ok") || j.ok === false)
    throw Object.assign(xato(tozala(`${r.status}: ${j.error?.message || j.error_description || j.description || j.error?.code || m.slice(0, 150)}`), r.status >= 500 || r.status === 429), { nomalum: r.status >= 500 });
  return { j, r };
}
const forma = o => ({ method: "POST", body: new URLSearchParams(o) });

async function reja(env) { const r = await env.ASSETS.fetch("https://a/reja.json"); return r.ok ? r.json() : {}; }
async function fayl(env, sana) {
  const r = await env.ASSETS.fetch(`https://a/v/${sana}.mp4`);
  if (!r.ok) throw xato("Video fayli topilmadi", false);
  return r.arrayBuffer();
}

// ---------- tokenlar ----------
// Instagram tokeni 60 kun yashaydi: 7 kunda bir yangilanadi, yangisi KV'da saqlanadi.
async function igToken(env) {
  const s = await env.KV.get("tok:ig", "json");
  if (s && s.asos === await iz(env.IG_TOKEN)) return s;
  return { t: env.IG_TOKEN, v: 0 };
}
const igId = async t => (await api(`${IG}/me?fields=user_id&access_token=${encodeURIComponent(t)}`)).j.user_id;
const iz = async s => [...new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s || "")))].slice(0, 8).map(b => b.toString(16)).join("");
async function igYangila(env) {
  if (!env.IG_TOKEN) return;
  const s = await igToken(env);
  if (Date.now() - s.v < 7 * 864e5 || await env.KV.get("ig:kut")) return;
  await env.KV.put("ig:kut", "1", { expirationTtl: 86400 }); // kuniga ko'pi bilan bir urinish
  const { j } = await api(`https://graph.instagram.com/refresh_access_token?grant_type=ig_refresh_token&access_token=${encodeURIComponent(s.t)}`);
  await env.KV.put("tok:ig", JSON.stringify({ t: j.access_token, v: Date.now(), tugash: Date.now() + j.expires_in * 1000, asos: await iz(env.IG_TOKEN) }));
}
async function ytToken(env) {
  const rt = await env.KV.get("tok:yt"); if (!rt) throw xato("YouTube ulanmagan", false);
  const { j } = await api("https://oauth2.googleapis.com/token", forma({ client_id: env.YT_CLIENT_ID, client_secret: env.YT_CLIENT_SECRET, refresh_token: rt, grant_type: "refresh_token" }));
  return j.access_token;
}
async function ttToken(env) {
  const rt = await env.KV.get("tok:tt"); if (!rt) throw xato("TikTok ulanmagan", false);
  const { j } = await api(`${TT}/oauth/token/`, forma({ client_key: env.TT_CLIENT_KEY, client_secret: env.TT_CLIENT_SECRET, refresh_token: rt, grant_type: "refresh_token" }));
  if (!j.access_token) throw xato("TikTok tokeni yangilanmadi, qayta ulang", false);
  if (j.refresh_token && j.refresh_token !== rt) await env.KV.put("tok:tt", j.refresh_token);
  return j.access_token;
}

const ulangan = async env => ({
  telegram: !!(env.TG_TOKEN && env.TG_KANAL), instagram: !!env.IG_TOKEN, facebook: !!(env.FB_TOKEN && env.FB_PAGE_ID),
  youtube: !!(env.YT_CLIENT_ID && env.YT_CLIENT_SECRET && await env.KV.get("tok:yt")), tiktok: !!(env.TT_CLIENT_KEY && env.TT_CLIENT_SECRET && await env.KV.get("tok:tt")),
});

// ---------- tarmoqlar ----------
// boshla(): yuboradi va {tayyor, url, izoh} yoki {kut:{...}} qaytaradi. davom(): keyingi uyg'onishda holatni tekshiradi.
const T = {
  telegram: {
    async boshla(env, p) {
      const { j } = await api(`https://api.telegram.org/bot${env.TG_TOKEN}/sendVideo`, forma({ chat_id: env.TG_KANAL, video: p.video, caption: p.matn.slice(0, 1000), supports_streaming: "true", width: "1080", height: "1920" }));
      const c = j.result.chat; return { tayyor: true, url: c.username ? `https://t.me/${c.username}/${j.result.message_id}` : "" };
    },
  },
  instagram: {
    async boshla(env, p) {
      const { t } = await igToken(env);
      const { j } = await api(`${IG}/${await igId(t)}/media`, forma({ media_type: "REELS", video_url: p.video, caption: p.matn, share_to_feed: "true", access_token: t }));
      return { kut: { id: j.id } };
    },
    async davom(env, p, k) {
      const { t } = await igToken(env), q = `access_token=${encodeURIComponent(t)}`;
      const { j } = await api(`${IG}/${k.id}?fields=status_code,status&${q}`);
      if (j.status_code === "IN_PROGRESS") return { kut: k };
      if (j.status_code === "PUBLISHED") return { tayyor: true };
      if (j.status_code !== "FINISHED") throw xato(`Instagram videoni qabul qilmadi: ${j.status || j.status_code}`);
      const { j: n } = await api(`${IG}/${await igId(t)}/media_publish`, forma({ creation_id: k.id, access_token: t }));
      let url = ""; try { url = (await api(`${IG}/${n.id}?fields=permalink&${q}`)).j.permalink; } catch {}
      return { tayyor: true, url };
    },
  },
  facebook: {
    async boshla(env, p) {
      const { j } = await api(`${FB}/${env.FB_PAGE_ID}/video_reels`, forma({ upload_phase: "start", access_token: env.FB_TOKEN }));
      await api(`https://rupload.facebook.com/video-upload/v25.0/${j.video_id}`, { method: "POST", headers: { Authorization: `OAuth ${env.FB_TOKEN}`, file_url: p.video } });
      await api(`${FB}/${env.FB_PAGE_ID}/video_reels`, forma({ upload_phase: "finish", video_id: j.video_id, video_state: "PUBLISHED", description: p.matn, access_token: env.FB_TOKEN }));
      return { kut: { id: j.video_id } };
    },
    async davom(env, p, k) {
      const { j } = await api(`${FB}/${k.id}?fields=status&access_token=${encodeURIComponent(env.FB_TOKEN)}`), s = j.status || {};
      if (s.video_status === "error" || s.publishing_phase?.status === "error") throw xato("Facebook videoni qayta ishlay olmadi", false);
      if (s.publishing_phase?.status === "complete" || s.video_status === "ready") return { tayyor: true, url: `https://www.facebook.com/reel/${k.id}` };
      return { kut: k };
    },
  },
  youtube: {
    async boshla(env, p) {
      const t = await ytToken(env), b = await fayl(env, p.sana);
      const { r } = await api("https://www.googleapis.com/upload/youtube/v3/videos?uploadType=resumable&part=snippet,status", {
        method: "POST", headers: { Authorization: `Bearer ${t}`, "Content-Type": "application/json", "X-Upload-Content-Type": "video/mp4", "X-Upload-Content-Length": String(b.byteLength) },
        body: JSON.stringify({ snippet: { title: p.sarlavha.slice(0, 100), description: p.matn, categoryId: "27", defaultLanguage: "uz" }, status: { privacyStatus: "public", selfDeclaredMadeForKids: false } }),
      });
      const { j } = await api(r.headers.get("Location"), { method: "PUT", headers: { "Content-Type": "video/mp4" }, body: b });
      const yopiq = j.status?.privacyStatus !== "public";
      return { tayyor: true, url: `https://youtube.com/shorts/${j.id}`, izoh: yopiq ? "YouTube videoni yopiq (private) qildi: API loyihasi auditdan o'tishi kerak" : "" };
    },
  },
  tiktok: {
    // Qoralama rejimi: video TikTok ilovasidagi xabarlarga tushadi, egasi bitta bosib chiqaradi (auditdan o'tmagan ilova ochiq joylay olmaydi).
    async boshla(env, p) {
      const t = await ttToken(env), b = await fayl(env, p.sana), n = b.byteLength;
      const { j } = await api(`${TT}/post/publish/inbox/video/init/`, { method: "POST", headers: { Authorization: `Bearer ${t}`, "Content-Type": "application/json; charset=UTF-8" },
        body: JSON.stringify({ source_info: { source: "FILE_UPLOAD", video_size: n, chunk_size: n, total_chunk_count: 1 } }) });
      await api(j.data.upload_url, { method: "PUT", headers: { "Content-Type": "video/mp4", "Content-Range": `bytes 0-${n - 1}/${n}` }, body: b });
      return { kut: { id: j.data.publish_id } };
    },
    async davom(env, p, k) {
      const t = await ttToken(env);
      const { j } = await api(`${TT}/post/publish/status/fetch/`, { method: "POST", headers: { Authorization: `Bearer ${t}`, "Content-Type": "application/json; charset=UTF-8" }, body: JSON.stringify({ publish_id: k.id }) });
      const s = j.data.status;
      if (s === "FAILED") throw xato("TikTok rad etdi: " + tozala(j.data.fail_reason));
      if (s === "SEND_TO_USER_INBOX" || s === "PUBLISH_COMPLETE") return { tayyor: true, izoh: s === "PUBLISH_COMPLETE" ? "" : "TikTok ilovasidagi xabarni ochib, joylashni tasdiqlang" };
      return { kut: k };
    },
  },
};

// ---------- asosiy ish ----------
async function ish(env) {
  const s = await sozlama(env);
  try { await igYangila(env); } catch (e) { console.log("ig token:", e.message); }
  const b = await env.KV.get("buyruq", "json"); // panel tugmasi: {sana, tarmoq?, qayta?}
  if (b) await env.KV.delete("buyruq");
  const sana = bugun(), hozir = b?.sana === sana;
  const kalit = "holat:" + sana, h = await env.KV.get(kalit, "json") || {};
  const kutmoqda = Object.values(h).some(x => x.s === "kutilmoqda" || x.s === "yuborilmoqda");
  if (!hozir && !kutmoqda && (!s.yoqilgan || toshkent().getUTCHours() < s.soat)) return;
  const r = (await reja(env))[sana];
  if (!r) { if (!h._reja) await env.KV.put(kalit, JSON.stringify({ ...h, _reja: { s: "xato", izoh: "Bu kunga video yo'q. Yangi videolar yasash kerak." } })); return; }
  const u = await ulangan(env), p = { ...r, sana, video: `${env.MANZIL}/v/${sana}.mp4` };
  const saqla = () => env.KV.put(kalit, JSON.stringify(h), { expirationTtl: 120 * 86400 });

  for (const n of Object.keys(T)) {
    const x = h[n] || { s: "yangi", urinish: 0 };
    if (hozir && b.qayta && b.tarmoq === n && x.s === "xato") Object.assign(x, { s: "yangi", urinish: 0 });
    if (x.s === "joylandi" || x.s === "xato") continue;
    // Oldingi uyg'onish yuborish o'rtasida uzilgan: chiqqan-chiqmagani noma'lum, takror joylamaymiz.
    if (x.s === "yuborilmoqda") { h[n] = { ...x, s: "xato", izoh: "Yuborish uzilib qolgan. Sahifani tekshiring, chiqmagan bo'lsa «Qayta» ni bosing." }; await saqla(); continue; }
    if (x.s === "yangi" && (!u[n] || !s.tarmoq[n] || (!s.yoqilgan && !hozir))) continue;
    if (x.keyin && Date.now() < x.keyin) continue;
    try {
      let y;
      if (x.s === "kutilmoqda") {
        if (Date.now() - x.vaqt > 6 * 3600e3) throw xato("6 soatda tayyor bo'lmadi. Sahifani tekshiring.", false);
        h[n] = { ...x, s: "yuborilmoqda" }; await saqla(); y = await T[n].davom(env, p, x.kut);
      } else { h[n] = { ...x, s: "yuborilmoqda" }; await saqla(); y = await T[n].boshla(env, p); }
      h[n] = y.tayyor ? { s: "joylandi", url: y.url || "", izoh: y.izoh || "", vaqt: Date.now() } : { s: "kutilmoqda", kut: y.kut, urinish: x.urinish || 0, vaqt: x.vaqt || Date.now() };
    } catch (e) {
      const ur = (x.urinish || 0) + 1, qayta = e.qayta && !e.nomalum && ur < URINISH;
      const tekshir = x.s === "kutilmoqda" && e.nomalum && ur < URINISH && n !== "instagram"; // faqat holat so'rovi: xavfsiz takrorlanadi
      h[n] = tekshir ? { ...x, urinish: ur } : { s: qayta ? "yangi" : "xato", urinish: ur, izoh: tozala(e.message) + (e.nomalum ? " Chiqqan bo'lishi mumkin, sahifani tekshiring." : ""), vaqt: Date.now(), keyin: Date.now() + ur * 20 * 60e3 };
    }
    await saqla();
  }
}

// ---------- panel ----------
async function kirdimi(req, env) {
  if (!env.PANEL_PAROL) return false;
  const a = req.headers.get("Authorization") || ""; if (!a.startsWith("Basic ")) return false;
  let p = ""; try { p = new TextDecoder().decode(Uint8Array.from(atob(a.slice(6)), c => c.charCodeAt(0))); } catch {}
  return await iz(p.slice(p.indexOf(":") + 1)) === await iz(env.PANEL_PAROL);
}
const sahifa = (ich, st = 200) => new Response(`<!doctype html><html lang=uz><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><meta name=robots content=noindex><title>Avto-post | kuvonch.uz</title><link rel=icon href=/emblema.png><style>
:root{color-scheme:dark}*{box-sizing:border-box}body{margin:0;background:#0b1220;color:#e9eefb;font:16px/1.5 system-ui,sans-serif}main{max-width:760px;margin:auto;padding:28px 18px 60px}
header{display:flex;align-items:center;gap:14px}header img{width:56px}h1{font-size:24px;margin:0}h2{font-size:18px;margin:34px 0 10px}p{margin:8px 0}a{color:#5ee6c7}small{color:#a9b6d3}
.q{display:grid;grid-template-columns:1fr auto;gap:4px 14px;align-items:center;padding:14px 0;border-top:1px solid #223050}.q small{grid-column:1/-1}.f{display:flex;gap:8px;flex-wrap:wrap;align-items:center}form{margin:0}
button,select{font:inherit;font-weight:600;border:0;border-radius:10px;padding:9px 15px;min-height:42px;background:#223050;color:#fff;cursor:pointer}button.a{background:#5ee6c7;color:#0b1220}button:focus-visible,select:focus-visible,a:focus-visible{outline:3px solid #f2b01e;outline-offset:2px}
.joylandi{color:#5ee6c7}.xato{color:#ff9b8f}.kutilmoqda,.yuborilmoqda{color:#f2b01e}video{width:220px;max-width:100%;border-radius:14px;background:#000}pre{white-space:pre-wrap;font:inherit;margin:0}.k{display:flex;gap:20px;flex-wrap:wrap}.k pre{flex:1;min-width:240px}
</style><main><header><img src=/emblema.png alt=""><h1>Avto-post</h1></header>${ich}</main></html>`, { status: st, headers: { "Content-Type": "text/html;charset=utf-8", "Cache-Control": "no-store", "X-Frame-Options": "DENY", "Referrer-Policy": "same-origin", "Content-Security-Policy": "default-src 'none';img-src 'self';media-src 'self';style-src 'unsafe-inline';form-action 'self';base-uri 'none';frame-ancestors 'none'" } });
const tugma = (amal, matn, q = {}, sinf = "") => `<form method=post action=/amal>${Object.entries({ amal, ...q }).map(([k, v]) => `<input type=hidden name=${k} value="${esc(v)}">`).join("")}<button class="${sinf}">${matn}</button></form>`;

async function panel(env, url) {
  const s = await sozlama(env), u = await ulangan(env), sana = bugun(), r = await reja(env), h = await env.KV.get("holat:" + sana, "json") || {}, b = await env.KV.get("buyruq");
  const kunlar = Object.keys(r).filter(k => k >= sana).length, p = r[sana], ig = await env.KV.get("tok:ig", "json");
  const HOLAT = { joylandi: "Joylandi", xato: "Chiqmadi", kutilmoqda: "Tayyorlanmoqda", yuborilmoqda: "Yuborilmoqda", yangi: "Qayta uriniladi" };
  const qator = Object.keys(NOM).map(n => {
    const x = h[n], ul = n === "youtube" && env.YT_CLIENT_ID || n === "tiktok" && env.TT_CLIENT_KEY;
    const holat = x ? `<span class=${x.s}>${HOLAT[x.s]}</span>` : `<span>${!u[n] ? "Ulanmagan" : !s.tarmoq[n] ? "O'chirilgan" : "Navbatda"}</span>`;
    return `<div class=q><div><b>${NOM[n]}</b> · ${holat}${x?.url ? ` · <a href="${esc(x.url)}" rel=noreferrer>ochish</a>` : ""}</div><div class=f>${x?.s === "xato" ? tugma("qayta", "Qayta", { tarmoq: n }) : ""}${!u[n] && ul ? `<a href=/ulash/${n}>Ulash</a>` : ""}${u[n] ? tugma("tarmoq", s.tarmoq[n] ? "O'chirish" : "Yoqish", { tarmoq: n, q: s.tarmoq[n] ? 0 : 1 }) : ""}</div>${x?.izoh ? `<small>${esc(x.izoh)}</small>` : ""}</div>`;
  }).join("");
  const tarix = (await Promise.all([1, 2, 3, 4, 5, 6, 7].map(async i => { const d = toshkent(Date.now() - i * 864e5).toISOString().slice(0, 10), x = await env.KV.get("holat:" + d, "json"); return x && `<div class=q><b>${d}</b><span>${Object.keys(NOM).filter(n => x[n]).map(n => `<span class=${x[n].s}>${NOM[n]}</span>`).join(", ") || "video yo'q edi"}</span></div>`; }))).filter(Boolean).join("");
  return sahifa(`
<p><b>${s.yoqilgan ? `Yoqilgan. Har kuni soat ${s.soat}:00 dan keyin o'zi joylaydi.` : "To'xtatilgan. Hech narsa joylanmaydi."}</b><br><small>${kunlar} kunlik video tayyor${kunlar < 10 ? ", yangisini yasash vaqti keldi" : ""}.${ig?.tugash ? ` Instagram tokeni ${new Date(ig.tugash).toISOString().slice(0, 10)} gacha, o'zi yangilanadi.` : ""}</small></p>
<div class=f>${s.yoqilgan ? tugma("yoq", "To'xtatish", { q: 0 }) : tugma("yoq", "Yoqish", { q: 1 }, "a")}${p ? tugma("hozir", "Bugungisini hozir joylash") : ""}<form method=post action=/amal class=f><input type=hidden name=amal value=soat><select name=q aria-label="Joylash soati">${[...Array(15)].map((_, i) => `<option ${i + 7 === s.soat ? "selected" : ""} value=${i + 7}>${i + 7}:00</option>`).join("")}</select><button>Saqlash</button></form></div>${b ? "<p class=kutilmoqda>Buyruq qabul qilindi, 10 daqiqa ichida bajariladi.</p>" : ""}
<h2>Bugun, ${sana}</h2>${h._reja ? `<p class=xato>${esc(h._reja.izoh)}</p>` : ""}${qator}
${p ? `<h2>Bugungi video</h2><div class=k><video controls preload=metadata src=/v/${sana}.mp4></video><pre>${esc(p.matn)}</pre></div>` : ""}
${tarix ? `<h2>Oldingi kunlar</h2>${tarix}` : ""}`);
}

async function amal(req, env, url) {
  if (req.headers.get("Origin") !== url.origin) return new Response("Ruxsat yo'q", { status: 403 });
  const f = await req.formData(), a = f.get("amal"), q = f.get("q"), n = f.get("tarmoq"), s = await sozlama(env);
  if (n && !Object.hasOwn(NOM, n)) return new Response("Noto'g'ri tarmoq", { status: 400 });
  if (a === "yoq") s.yoqilgan = q === "1";
  else if (a === "tarmoq" && n) s.tarmoq[n] = q === "1";
  else if (a === "soat" && +q >= 7 && +q <= 21) s.soat = Math.floor(+q);
  else if (a === "hozir" || (a === "qayta" && n)) await env.KV.put("buyruq", JSON.stringify({ sana: bugun(), qayta: a === "qayta", tarmoq: n }), { expirationTtl: 3600 });
  else return new Response("Noto'g'ri amal", { status: 400 });
  if (["yoq", "tarmoq", "soat"].includes(a)) await env.KV.put("sozlama", JSON.stringify(s));
  return Response.redirect(url.origin + "/", 303);
}

// YouTube va TikTok'ni bir marta ulash (OAuth)
async function ulash(env, url, n) {
  const qayt = `${env.MANZIL}/ulash/${n}/qayt`, yt = n === "youtube";
  if (!(yt ? env.YT_CLIENT_ID : env.TT_CLIENT_KEY)) return sahifa("<p>Avval kalitlarni qo'ying (QOLLANMA.md).</p>", 400);
  if (!url.pathname.endsWith("/qayt")) {
    const st = crypto.randomUUID(); await env.KV.put("oauth:" + st, n, { expirationTtl: 600 });
    const q = yt ? new URLSearchParams({ client_id: env.YT_CLIENT_ID, redirect_uri: qayt, response_type: "code", scope: "https://www.googleapis.com/auth/youtube.upload", access_type: "offline", prompt: "consent", state: st })
      : new URLSearchParams({ client_key: env.TT_CLIENT_KEY, redirect_uri: qayt, response_type: "code", scope: "video.upload", state: st });
    return Response.redirect((yt ? "https://accounts.google.com/o/oauth2/v2/auth?" : "https://www.tiktok.com/v2/auth/authorize/?") + q, 302);
  }
  const st = url.searchParams.get("state") || "", kod = url.searchParams.get("code");
  if (!kod || await env.KV.get("oauth:" + st) !== n) return sahifa("<p>Ulash bekor bo'ldi yoki muddati o'tdi. <a href=/>Qaytadan urining</a>.</p>", 400);
  await env.KV.delete("oauth:" + st);
  try {
    const { j } = yt ? await api("https://oauth2.googleapis.com/token", forma({ client_id: env.YT_CLIENT_ID, client_secret: env.YT_CLIENT_SECRET, code: kod, grant_type: "authorization_code", redirect_uri: qayt }))
      : await api(`${TT}/oauth/token/`, forma({ client_key: env.TT_CLIENT_KEY, client_secret: env.TT_CLIENT_SECRET, code: kod, grant_type: "authorization_code", redirect_uri: qayt }));
    if (!j.refresh_token) throw xato("Doimiy ruxsat berilmadi, qayta ulang");
    await env.KV.put(yt ? "tok:yt" : "tok:tt", j.refresh_token);
  } catch (e) { return sahifa(`<p class=xato>${esc(tozala(e.message))}</p><p><a href=/>Orqaga</a></p>`, 502); }
  return Response.redirect(url.origin + "/", 303);
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (url.pathname === "/ping") return Response.json({ ok: true });
    if (!env.PANEL_PAROL) return sahifa("<p>Server ishlayapti. Panelni ochish uchun PANEL_PAROL kalitini qo'ying (QOLLANMA.md).</p>", 503);
    if (!await kirdimi(req, env)) return new Response("Parol kerak", { status: 401, headers: { "WWW-Authenticate": 'Basic realm="avto-post", charset="UTF-8"' } });
    if (url.pathname === "/" && req.method === "GET") return panel(env, url);
    if (url.pathname === "/amal" && req.method === "POST") return amal(req, env, url);
    const m = url.pathname.match(/^\/ulash\/(youtube|tiktok)(\/qayt)?$/);
    if (m && req.method === "GET") return ulash(env, url, m[1]);
    return new Response("Topilmadi", { status: 404 });
  },
  async scheduled(_, env, ctx) { ctx.waitUntil(ish(env)); },
};
