// Sinov: npx wrangler dev --config wrangler.daraja.toml --port 8799 --var SINOV:1   keyin: node tools/daraja/sinov.mjs
const U = process.env.U || "http://localhost:8799"; let ok = 0, bad = 0;
const T = (n, c, x) => { c ? ok++ : (bad++, console.log("XATO:", n, x === undefined ? "" : JSON.stringify(x).slice(0, 300))); };
const tok = (uid) => "x." + Buffer.from(JSON.stringify({ user_id: uid })).toString("base64url") + ".sinov";
const f = async (p, b, uid) => { const r = await fetch(U + p, { method: b ? "POST" : "GET", headers: { "Content-Type": "application/json", Origin: "https://kuvonch.uz", ...(uid ? { Authorization: "Bearer " + (uid.includes(".") ? uid : tok(uid)) } : {}) }, body: b ? JSON.stringify(b) : undefined }); return { s: r.status, h: r.headers, ...(await r.json()) }; };
const Us = "ustoz1234567", Us2 = "ustoz7654321";
T("ping", (await f("/ping")).ok);
// savollar sifati: barcha sinflar
let ms = 0, n = 0;
for (let g = 5; g <= 11; g++) for (let i = 0; i < 6; i++) {
  const t = Date.now(), r = await f("/boshla", { sinf: g }); ms += Date.now() - t; n++;
  T("40 savol " + g, r.savollar && r.savollar.length === 40, r); if (!r.savollar) continue;
  T("javob sizmaydi", r.savollar.every((q) => Object.keys(q).sort().join() === "L,q,v"));
  T("4 xil variant", r.savollar.every((q) => new Set(q.v).size === 4 && q.v.every((x) => x && !/undefined|NaN|null/.test(x))));
  T("takror yo'q", new Set(r.savollar.map((q) => q.q)).size === 40);
  T("ball", r.savollar.reduce((s, q) => s + q.L, 0) === 74);
  if (i === 0) { const y = await f("/yakun", { id: r.id, javoblar: Array(40).fill(0) }); T("mashqda sertifikat yo'q", !y.sert && y.rejim === "mashq", y); const p = y.savollar.map((q) => q.t); T("to'g'ri javob o'rni aralash", new Set(p).size === 4, p);
    const y2 = await f("/yakun", { id: r.id, javoblar: p }); T("qayta topshirib bo'lmaydi", y2.tugagan && y2.ball === y.ball, y2.ball); }
}
console.log("o'rtacha /boshla", Math.round(ms / n), "ms");
T("sinf 4 yo'q", (await f("/boshla", { sinf: 4 })).s === 400);
// kodlar
T("tokensiz kod yo'q", (await f("/kod", { son: 1, sinf: 9, ustoz: "Ali Valiyev" })).s === 401);
T("soxta token", [401, 403].includes((await f("/kod", { son: 1, sinf: 9, ustoz: "Ali Valiyev" }, "x." + Buffer.from('{"user_id":"abcdefghijkl"}').toString("base64url") + ".y")).s));
const K = await f("/kod", { son: 6, sinf: 9, soat: 3, ustoz: "Mashrapov Quvonchbek" }, Us); T("6 kod", K.kodlar?.length === 6, K);
T("400 dan ko'p emas", (await f("/kod", { son: 41, sinf: 9, ustoz: "Ali Valiyev" }, Us)).s === 400);
T("noto'g'ri kod", (await f("/boshla", { kod: "AAAAAA", ism: "Ali Valiyev" })).s === 404);
T("ismsiz bo'lmaydi", (await f("/boshla", { kod: K.kodlar[0], ism: "Ali" })).s === 400);
T("html ism", (await f("/boshla", { kod: K.kodlar[0], ism: "<img src=x> aa" })).s === 400);
const par = await Promise.all([1, 2, 3, 4, 5].map(() => f("/boshla", { kod: K.kodlar[0].toLowerCase(), ism: "Valiyev Ali O‘ktam o'g'li", sinf: 11 })));
T("bitta kod — bitta imtihon", par.filter((x) => x.savollar).length === 1, par.map((x) => x.s));
const s = par.find((x) => x.savollar); T("sinf koddan", s.sinf === 9 && s.rejim === "sertifikat");
const dv = await f("/davom?id=" + s.id); T("davom", JSON.stringify(dv.savollar) === JSON.stringify(s.savollar) && dv.qoldi <= s.qoldi);
// tasodifiy javob sertifikat bermaydi
const y0 = await f("/yakun", { id: s.id, javoblar: Array(40).fill(1) }); T("tasodifiy → yo'q", !y0.sert && y0.foiz < 60, y0.foiz);
// To'g'ri javoblarni faqat mahalliy bazadan o'qib bo'ladi (server ularni imtihon tugamaguncha bermaydi)
import { DatabaseSync } from "node:sqlite"; import { readdirSync } from "node:fs";
const papka = process.env.BAZA; if (papka) {
  const fayl = readdirSync(papka, { recursive: true }).filter((x) => /Imtihon.*\.sqlite$/.test(x) && !/metadata/.test(x)).map((x) => papka + "/" + x)[0];
  const kalit = (id) => { const d = new DatabaseSync(fayl, { readOnly: true }); const r = d.prepare("SELECT savol FROM ses WHERE id=?").get(id); d.close(); return JSON.parse(r.savol).map((q) => [q.t, q.L]); };
  const imt = async (kod, ism, ball) => { const s = await f("/boshla", { kod, ism }), k = kalit(s.id); let b = 0; const j = []; for (const L0 of [3, 2, 1]) k.forEach(([t, L], i) => { if (L === L0) j[i] = b + L <= ball ? (b += L, t) : (t + 1) % 4; }); return [await f("/yakun", { id: s.id, javoblar: j }), b, s]; };
  for (const [i, ball, d] of [[1, 44, ""], [2, 45, "C"], [3, 56, "B"], [4, 67, "A"], [5, 74, "A"]]) {
    const [y, b, s] = await imt(K.kodlar[i], "Valiyev Ali O‘ktam o'g'li", ball);
    if (!y.ball) console.log("javob:", JSON.stringify(y).slice(0,200));
    T("daraja " + ball, b === ball && y.ball === ball && y.daraja === d && !!y.sert === !!d, [b, y.ball, y.daraja]);
    if (!d) continue;
    const t = y.sert.t, h = await f("/tekshir", { t }); T("haqiqiy", h.holat === "amalda" && h.no === y.sert.no && h.ism.startsWith("Valiyev") && h.ustoz === "Mashrapov Quvonchbek", h);
    if (d === "C") console.log("QR uzunligi", t.length);
    const [x, im] = t.split("."), tan = JSON.parse(Buffer.from(x, "base64url"));
    for (const [nima, o] of [["ism", 2], ["daraja", 4], ["ball", 5]]) { const z = [...tan]; z[o] = o === 5 ? 74 - (z[5] === 74) : o === 4 ? "Z" : "Boshqa Odam"; T("soxta " + nima, (await f("/tekshir", { t: Buffer.from(JSON.stringify(z)).toString("base64url") + "." + im })).holat === "soxta"); }
    if (ball === 74) {
      T("boshqa ustoz bekor qila olmaydi", (await f("/bekor", { no: y.sert.no, sabab: "sinov" }, Us2)).s === 404);
      T("sababsiz bekor yo'q", (await f("/bekor", { no: y.sert.no }, Us)).s === 400);
      T("bekor", (await f("/bekor", { no: y.sert.no, sabab: "sinov uchun" }, Us)).ok);
      const q = await f("/tekshir", { t }); T("bekor ko'rinadi", q.holat === "bekor" && q.sabab === "sinov uchun", q);
    }
    const db = new DatabaseSync(fayl, { readOnly: true }), r = db.prepare("SELECT ism,natija FROM ses WHERE id=?").get(s.id), rs = JSON.stringify(db.prepare("SELECT * FROM sert").all()); db.close();
    T("sertifikat jadvalida ism yo'q", r.ism === "" && !rs.includes("Valiyev"));
    const q2 = await f("/yakun", { id: s.id, javoblar: [] }); T("internet uzilsa qayta olinadi", q2.sert?.t === t, q2);
  }
  T("ro'yxat ajratilgan", (await f("/royxat", null, Us2)).sertlar.length === 0 && (await f("/royxat", null, Us)).sertlar.length >= 4 && (await f("/royxat", null, "admin1234567")).sertlar.length >= 4);
}
for (const t of ["", "abc", "a.b", null, "x".repeat(3000)]) T("axlat", (await f("/tekshir", { t })).holat === "soxta");
T("katta so'rov", (await f("/tekshir", { t: "x".repeat(6000) })).s === 413);
{ const r = await fetch(U + "/ping", { headers: { Origin: "https://yomon.uz" } }); T("begona saytga CORS yo'q", !r.headers.get("access-control-allow-origin")); }
console.log("o'tdi", ok, "xato", bad); process.exit(bad ? 1 : 0);
