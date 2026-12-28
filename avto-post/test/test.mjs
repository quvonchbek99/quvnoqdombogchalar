// Haqiqiy tarmoqlarga ulanmaydi: barcha javoblar soxta.  node --test test/
import test from "node:test"; import assert from "node:assert";
import w from "../src/worker.js";
const SANA = new Date(Date.now() + 5 * 3600e3).toISOString().slice(0, 10), S = { yoqilgan: true, soat: 0 };
function muhit(q = {}, kv = {}) {
  const K = new Map(Object.entries(kv).map(([k, v]) => [k, typeof v === "string" ? v : JSON.stringify(v)]));
  return { K, KV: { get: async (k, t) => { const v = K.get(k) ?? null; return t === "json" && v ? JSON.parse(v) : v; }, put: async (k, v) => void K.set(k, v), delete: async k => void K.delete(k) },
    ASSETS: { fetch: async u => u.endsWith("reja.json") ? Response.json({ [SANA]: { n: 1, matn: "<b>matn</b>", sarlavha: "s" } }) : new Response(new Uint8Array(1000)) }, MANZIL: "https://m.dev", PANEL_PAROL: "p", ...q };
}
const HAMMA = { TG_TOKEN: "1:aaa", TG_KANAL: "@k", IG_TOKEN: "igtok", FB_TOKEN: "fbtok", FB_PAGE_ID: "9", YT_CLIENT_ID: "y", YT_CLIENT_SECRET: "ys", TT_CLIENT_KEY: "t", TT_CLIENT_SECRET: "ts" };
let log = [];
function soxta(ustun = () => null) {
  log = [];
  globalThis.fetch = async (u, o = {}) => {
    u = String(u); log.push(u); const x = ustun(u, o); if (x) return x;
    const J = (j, i) => Response.json(j, i);
    if (u.includes("refresh_access_token")) return J({ access_token: "yangi", expires_in: 5184000 });
    if (u.includes("sendVideo")) return J({ ok: true, result: { message_id: 5, chat: { username: "k" } } });
    if (u.includes("/me?fields=user_id")) return J({ user_id: "77" });
    if (u.endsWith("/77/media")) return J({ id: "c1" });
    if (u.includes("/c1?")) return J({ status_code: "FINISHED" });
    if (u.endsWith("media_publish")) return J({ id: "m1" });
    if (u.includes("/m1?")) return J({ permalink: "https://ig/p" });
    if (u.endsWith("video_reels")) return J({ video_id: "v1", success: true });
    if (u.includes("rupload")) return J({ success: true });
    if (u.includes("/v1?fields=status")) return J({ status: { publishing_phase: { status: "complete" } } });
    if (u.includes("oauth2.googleapis")) return J({ access_token: "ya" });
    if (u.includes("uploadType=resumable")) return new Response("", { headers: { Location: "https://up/yt" } });
    if (u === "https://up/yt") return J({ id: "yt1", status: { privacyStatus: "private" } });
    if (u.includes("tiktokapis.com/v2/oauth")) return J({ access_token: "ta", refresh_token: "tr2" });
    if (u.includes("inbox/video/init")) return J({ data: { publish_id: "p1", upload_url: "https://up/tt" }, error: { code: "ok", message: "" } });
    if (u === "https://up/tt") { assert.equal(o.headers["Content-Range"], "bytes 0-999/1000"); return new Response("", { status: 201 }); }
    if (u.includes("status/fetch")) return J({ data: { status: "SEND_TO_USER_INBOX" }, error: { code: "ok", message: "" } });
    throw new Error("kutilmagan so'rov " + u);
  };
}
const yur = async e => { let p; await w.scheduled({}, e, { waitUntil: x => p = x }); await p; return e.KV.get("holat:" + SANA, "json"); };
const A = "Basic " + btoa("u:p");

test("beshala tarmoq to'liq joylanadi va takrorlanmaydi", async () => {
  soxta(); const e = muhit(HAMMA, { sozlama: { ...S, tarmoq: { youtube: true } }, "tok:yt": "r", "tok:tt": "tr" });
  let h = await yur(e); assert.equal(h.telegram.s, "joylandi"); assert.equal(h.instagram.s, "kutilmoqda");
  assert.match(h.youtube.izoh, /private/); assert.equal(e.K.get("tok:tt"), "tr2");
  h = await yur(e); for (const n of ["telegram", "instagram", "facebook", "youtube", "tiktok"]) assert.equal(h[n].s, "joylandi", n);
  assert.equal(h.instagram.url, "https://ig/p");
  const n = log.length; await yur(e); assert.equal(log.length, n, "uchinchi uyg'onishda so'rov bo'lmasin");
});
test("to'xtatilgan bo'lsa hech narsa yubormaydi", async () => { soxta(); const e = muhit({ TG_TOKEN: "1:a", TG_KANAL: "@k" }); assert.equal(await yur(e), null); assert.equal(log.length, 0); });
test("youtube odatda o'chiq (festival)", async () => { soxta(); const e = muhit(HAMMA, { sozlama: S, "tok:yt": "r" }); const h = await yur(e); assert.equal(h.youtube, undefined); });
test("uzilib qolgan yuborish takrorlanmaydi", async () => { soxta(); const e = muhit({ TG_TOKEN: "1:a", TG_KANAL: "@k" }, { sozlama: S, ["holat:" + SANA]: { telegram: { s: "yuborilmoqda" } } }); assert.equal((await yur(e)).telegram.s, "xato"); assert.equal(log.length, 0); });
test("limit xatosi qayta uriniladi, 5xx takrorlanmaydi, token ko'rinmaydi", async () => {
  soxta(() => Response.json({ ok: false, description: "Too many access_token=abcdefghijklmnop" }, { status: 429 }));
  let h = await yur(muhit({ TG_TOKEN: "1:a", TG_KANAL: "@k" }, { sozlama: S })); assert.equal(h.telegram.s, "yangi"); assert.ok(!h.telegram.izoh.includes("abcdefgh"));
  soxta(() => new Response("x", { status: 502 })); h = await yur(muhit({ TG_TOKEN: "1:a", TG_KANAL: "@k" }, { sozlama: S })); assert.equal(h.telegram.s, "xato");
});
test("panel: parol, HTML ekranlash, CSRF", async () => {
  const e = muhit({ TG_TOKEN: "1:a", TG_KANAL: "@k" });
  assert.equal((await w.fetch(new Request("https://m.dev/"), e)).status, 401);
  assert.equal((await w.fetch(new Request("https://m.dev/"), muhit({ PANEL_PAROL: "" }))).status, 503);
  const r = await w.fetch(new Request("https://m.dev/", { headers: { Authorization: A } }), e), t = await r.text();
  assert.equal(r.status, 200); assert.ok(!t.includes("<b>matn")); assert.ok(!t.includes("1:a"));
  const yub = (o, q) => w.fetch(new Request("https://m.dev/amal", { method: "POST", headers: { Authorization: A, Origin: o }, body: new URLSearchParams(q) }), e);
  assert.equal((await yub("https://yomon.uz", { amal: "yoq", q: 1 })).status, 403);
  assert.equal((await yub("https://m.dev", { amal: "yoq", q: 1 })).status, 303); assert.equal(JSON.parse(e.K.get("sozlama")).yoqilgan, true);
  assert.equal((await yub("https://m.dev", { amal: "tarmoq", tarmoq: "__proto__", q: 1 })).status, 400);
});
test("oauth: notanish state rad etiladi, to'g'risi saqlanadi", async () => {
  soxta(u => u.includes("oauth2.googleapis") ? Response.json({ refresh_token: "RR" }) : null); const e = muhit(HAMMA), g = u => w.fetch(new Request("https://m.dev" + u, { headers: { Authorization: A } }), e);
  assert.equal((await g("/ulash/youtube/qayt?code=1&state=yoq")).status, 400);
  const l = new URL((await g("/ulash/youtube")).headers.get("Location")); assert.equal((await g("/ulash/youtube/qayt?code=1&state=" + l.searchParams.get("state"))).status, 303); assert.equal(e.K.get("tok:yt"), "RR");
});
