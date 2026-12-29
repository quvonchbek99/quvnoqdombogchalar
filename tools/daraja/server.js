/**
 * Kuvonch Academy — daraja imtihoni serveri (Cloudflare Worker «kuvonch-daraja», bepul tarif).
 *
 * Savollarni server tuzadi, to'g'ri javoblar faqat serverda turadi, vaqtni ham server hisoblaydi.
 * Sertifikat maxfiy kalit (ECDSA P-256) bilan imzolanadi. Kalitni server birinchi ishga tushganda o'zi yaratadi
 * va faqat o'zining yopiq xotirasida (Durable Object) saqlaydi — uni hech qayerga ko'chirish shart emas.
 *
 *   POST /boshla   {sinf, ism?, kod?}      → savollar (javobsiz). Kod bo'lsa — sertifikat rejimi, bo'lmasa — mashq.
 *   GET  /davom?id=                        → sahifa yangilansa, o'sha imtihonni davom ettirish
 *   POST /yakun    {id, javoblar:[0..3|null]} → natija; kodli imtihonda 60% dan — imzolangan sertifikat
 *   POST /tekshir  {t}                     → sertifikat haqiqiymi, amaldami
 *   POST /kod      {son, sinf, soat, ustoz} → bir martalik kodlar (tasdiqlangan o'qituvchi yoki admin)
 *   GET  /royxat                           → o'qituvchining kodlari va sertifikatlari
 *   POST /bekor    {no, sabab}             → sertifikatni bekor qilish
 *
 * Shaxsiy ma'lumot: ism imtihon yozuvida ko'pi bilan ~1 kun turadi, keyin o'zi o'chadi. Sertifikat jadvalida ism yo'q:
 * u QR kod ichida, imzo bilan himoyalangan.
 */
import "./muhit.js";
import "../../ka-savollar.js";
import "../../ka-savollar-2.js";
import "../../ka-savollar-3.js";
import "../../ka-savollar-4.js";
import "../../ka-savollar-5.js";
import "../../ka-savollar-6.js";
import "../../ka-savollar-7.js";
import "../../ka-savollar-8.js";
import "../../ka-savollar-9.js";
import "../../ka-savollar-10.js";
import "../../ka-savollar-11.js";
import "../../ka-savollar-12.js";
import "../../ka-sinf-modullar.js";
import { DurableObject } from "cloudflare:workers";
import { QIYIN, qiyin } from "./qiyin.js";

const VER = "2026-12-29";
const ORIGINS = ["https://kuvonch.uz", "https://www.kuvonch.uz", "http://localhost:8765"];
const LOYIHA = "kuvonch-academy";
const VAQT = 60 * 60e3, QOSHIMCHA = 60e3;             // 60 daqiqa + internet sekinligi uchun 1 daqiqa
const TUZILISH = [[1, 16], [2, 14], [3, 10]];           // [qiyinlik = ball, savollar soni] → 74 ball
const MAX_BALL = TUZILISH.reduce((s, [b, n]) => s + b * n, 0);
const CHEGARA = [["A", 90], ["B", 75], ["C", 60]];
const YOQ = { son: "Sonlar va hisoblash", mas: "Matnli masalalar", alg: "Algebra va funksiyalar", geo: "Geometriya", ehm: "Ehtimollik va statistika" };
const STRAND = { s4m1: "son", s4m2: "son", s4m3: "mas", s4m4: "geo", s5m1: "son", s5m2: "son", s5m3: "son", s5m4: "mas", s5m5: "geo", s6m1: "mas", s6m2: "son", s6m3: "son", s6m4: "alg", s6m5: "alg", s7m1: "alg", s7m2: "alg", s7m3: "alg", s7m4: "geo", s8m1: "alg", s8m2: "alg", s8m3: "geo", s8m4: "alg", s9m1: "alg", s9m2: "alg", s9m3: "geo", s9m4: "geo", s9m5: "ehm", s10m1: "alg", s10m2: "alg", s10m3: "alg", s10m4: "alg", s10m5: "alg", s10m6: "ehm", s10m7: "geo", s11m1: "alg", s11m2: "alg", s11m3: "ehm", s11m4: "ehm", s11m5: "geo" };

/* ---------- yordamchilar ---------- */
const enc = new TextEncoder(), dec = new TextDecoder();
const b64 = (u) => { let s = ""; for (const x of new Uint8Array(u)) s += String.fromCharCode(x); return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); };
const unb64 = (s) => Uint8Array.from(atob(String(s).replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0));
const HARF = "23456789ABCDEFGHJKMNPQRSTUVWXYZ";       // 0/O, 1/I/L chalkashmasin
function tasodif(n) { const o = []; while (o.length < n) for (const x of crypto.getRandomValues(new Uint8Array(n * 2))) if (x < 248 && o.length < n) o.push(HARF[x % 31]); return o.join(""); }
const ri = (n) => crypto.getRandomValues(new Uint32Array(1))[0] % n;
function aralash(a) { for (let i = a.length - 1; i > 0; i--) { const j = ri(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; }
class Xato extends Error { constructor(m, s = 400) { super(m); this.s = s; } }
function tozaIsm(s) {
  s = String(s || "").normalize("NFC").replace(/\s+/g, " ").trim();
  if (!/^[\p{L}\p{M}'’‘ʻʼ`. -]{5,60}$/u.test(s) || !/\S+ \S+/.test(s)) throw new Xato("Ism va familiyani to'liq yozing.");
  return s;
}
const sanaUz = (t) => { const d = new Date(t + 5 * 36e5); return [d.getUTCDate(), d.getUTCMonth() + 1].map((x) => String(x).padStart(2, "0")).join(".") + "." + d.getUTCFullYear(); };

/* ---------- savollar ---------- */
// 1–2 ballik savollar saytning mashq dvigatelidan, 3 ballik (ko'p bosqichli) savollar qiyin.js dan olinadi
const minus = (s) => String(s).replace(/(^|[\s(;[^=:·{])-(?=[\d(a-z√])/g, "$1−");
const teng = (s) => { s = String(s).replace(/−/g, "-").replace(/(\d),(\d)/g, "$1.$2"); const m = s.match(/^(-?\d+)\/(\d+)$/); return /^-?\d+(\.\d+)?$/.test(s) ? +s : m ? m[1] / m[2] : s; };
function imtihonTuz(sinf) {
  const S = globalThis.kaSavol, K = globalThis.kaSinf, mod = (g) => K.MODULLAR[g].mod.filter((m) => K.modIds(m).length);
  const past = Math.max(5, sinf - 1), asosiy = mod(sinf), oldingi = mod(past), bor = new Set(), out = [];
  const navbat = (g) => aralash(QIYIN[g].map((_, i) => i)), qa = navbat(sinf), qo = past === sinf ? qa : navbat(past);
  let ia = ri(asosiy.length), io = ri(oldingi.length), ka = 0, ko = past === sinf ? 6 : 0;
  for (const [L, n] of TUZILISH) {
    for (let k = 0; k < n; k++) {
      const eski = k % 5 >= 3;                         // har 5 savoldan 2 tasi oldingi sinfdan
      let q = null;
      for (let u = 0; u < 80 && !q; u++) {
        let p, yon, nom;
        if (L === 3) { p = eski ? qiyin(past, qo[ko++ % qo.length]) : qiyin(sinf, qa[ka++ % qa.length]); yon = p && p.y; nom = "Ko'p bosqichli masala"; }
        else {
          const m = eski ? oldingi[io++ % oldingi.length] : asosiy[ia++ % asosiy.length], ids = K.modIds(m);
          try { p = S.get(ids[ri(ids.length)], L); } catch { continue; }
          yon = STRAND[m.id] || "alg"; nom = m.nom;
        }
        if (!p || !p.q || p.a == null || bor.has(p.q) || /x [−+] 0\)/.test(p.q)) continue;
        const a = minus(p.a), qm = new Set([teng(a)]), w = [];
        for (const x of aralash((p.w || []).map(minus))) if (x && w.length < 3 && !qm.has(teng(x))) { qm.add(teng(x)); w.push(x); }
        if (w.length < 3) continue;
        const v = aralash([a, ...w]);
        bor.add(p.q);
        q = { q: minus(p.q), v, t: v.indexOf(a), L, y: yon, m: nom, s: (Array.isArray(p.steps) ? p.steps : p.steps ? [p.steps] : []).map(minus) };
      }
      if (!q) throw new Xato("Savollar tuzilmadi, qayta urinib ko'ring.", 500);
      out.push(q);
    }
  }
  return out;
}
function bahola(savol, jav) {
  const y = {}; let ball = 0, togri = 0;
  const har = savol.map((q, i) => {
    const j = Number.isInteger(jav[i]) && jav[i] >= 0 && jav[i] < 4 ? jav[i] : null, ok = j === q.t;
    const z = y[q.y] = y[q.y] || [0, 0]; z[1]++;
    if (ok) { ball += q.L; togri++; z[0]++; }
    return { j, ok };
  });
  const foiz = Math.floor(100 * ball / MAX_BALL), d = CHEGARA.find(([, c]) => 100 * ball >= c * MAX_BALL);
  return { ball, max: MAX_BALL, foiz, togri, jami: savol.length, daraja: d ? d[0] : "", yon: Object.keys(YOQ).filter((k) => y[k]).map((k) => [YOQ[k], ...y[k]]), har };
}

/* ---------- yagona xotira ---------- */
export class Imtihon extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env); this.q = ctx.storage.sql;
    ctx.blockConcurrencyWhile(async () => {
      this.q.exec(`CREATE TABLE IF NOT EXISTS kod(kod TEXT PRIMARY KEY, sinf INT, ustoz TEXT, uid TEXT, muddat INT, sid TEXT, ber INT);
        CREATE TABLE IF NOT EXISTS ses(id TEXT PRIMARY KEY, sinf INT, ism TEXT, kod TEXT, savol TEXT, bosh INT, holat INT DEFAULT 0, natija TEXT);
        CREATE TABLE IF NOT EXISTS sert(no TEXT PRIMARY KEY, daraja TEXT, sinf INT, ball INT, sana INT, uid TEXT, kod TEXT, bekor INT, sabab TEXT);
        CREATE INDEX IF NOT EXISTS ses_b ON ses(bosh);`);
      let k = await ctx.storage.get("kalit");
      if (!k) {
        const p = await crypto.subtle.generateKey({ name: "ECDSA", namedCurve: "P-256" }, true, ["sign", "verify"]);
        k = { s: await crypto.subtle.exportKey("jwk", p.privateKey), v: await crypto.subtle.exportKey("jwk", p.publicKey) };
        await ctx.storage.put("kalit", k);
      }
      const alg = { name: "ECDSA", namedCurve: "P-256" };
      this.s = await crypto.subtle.importKey("jwk", k.s, alg, false, ["sign"]);
      this.v = await crypto.subtle.importKey("jwk", k.v, alg, false, ["verify"]);
    });
  }
  bitta(s, ...a) { return this.q.exec(s, ...a).toArray()[0]; }
  tashqi(s) { const savol = JSON.parse(s.savol); return { id: s.id, rejim: s.kod ? "sertifikat" : "mashq", sinf: s.sinf, qoldi: Math.max(0, s.bosh + VAQT - Date.now()), savollar: savol.map(({ q, v, L }) => ({ q, v, L })) }; }

  async boshla({ sinf, ism, kod }) {
    const t = Date.now(); let k = null;
    if (kod) {
      kod = String(kod).toUpperCase().replace(/[^A-Z0-9]/g, "");
      k = this.bitta("SELECT * FROM kod WHERE kod=?", kod);
      if (!k) throw new Xato("Bunday kod yo'q. O'qituvchidan qayta so'rang.", 404);
      if (k.sid) throw new Xato("Bu kod ishlatilgan.", 409);
      if (k.muddat < t) throw new Xato("Kodning muddati tugagan.", 410);
      sinf = k.sinf; ism = tozaIsm(ism);
    }
    sinf = +sinf; if (!Number.isInteger(sinf) || sinf < 5 || sinf > 11) throw new Xato("Sinfni tanlang.");
    if (!k && this.bitta("SELECT COUNT(*) n FROM ses WHERE kod='' AND bosh>?", t - 864e5).n >= 3000) throw new Xato("Bugun mashq qiluvchilar juda ko'p. Ertaga urinib ko'ring.", 429);
    const id = b64(crypto.getRandomValues(new Uint8Array(18))), savol = imtihonTuz(sinf);
    if (k) this.q.exec("UPDATE kod SET sid=? WHERE kod=?", id, kod);
    this.q.exec("INSERT INTO ses(id,sinf,ism,kod,savol,bosh) VALUES(?,?,?,?,?,?)", id, sinf, k ? ism : "", k ? kod : "", JSON.stringify(savol), t);
    if (!(await this.ctx.storage.getAlarm())) await this.ctx.storage.setAlarm(t + 6 * 36e5);
    return this.tashqi(this.bitta("SELECT * FROM ses WHERE id=?", id));
  }
  davom(id) {
    const s = this.bitta("SELECT * FROM ses WHERE id=?", String(id));
    if (!s) throw new Xato("Imtihon topilmadi.", 404);
    if (s.holat) return { tugagan: true, ...JSON.parse(s.natija) };
    return this.tashqi(s);
  }
  async yakun({ id, javoblar }) {
    const s = this.bitta("SELECT * FROM ses WHERE id=?", String(id)), t = Date.now();
    if (!s) throw new Xato("Imtihon topilmadi.", 404);
    if (s.holat) return { tugagan: true, ...JSON.parse(s.natija) };
    const kech = t > s.bosh + VAQT + QOSHIMCHA, savol = JSON.parse(s.savol);
    if (!Array.isArray(javoblar)) throw new Xato("Javoblar yo'q.");
    const n = bahola(savol, kech && s.kod ? [] : javoblar);
    const o = { rejim: s.kod ? "sertifikat" : "mashq", sinf: s.sinf, kech, ...n, savollar: savol.map((q, i) => ({ q: q.q, v: q.v, t: q.t, L: q.L, m: q.m, s: q.s, ...n.har[i] })) };
    delete o.har;
    if (s.kod && n.daraja) {
      const k = this.bitta("SELECT * FROM kod WHERE kod=?", s.kod), no = "KA-M-" + sanaUz(t).slice(-2) + "-" + tasodif(8);
      const tan = [1, no, s.ism, s.sinf, n.daraja, n.ball, n.yon.map(([a, x, y]) => [Object.keys(YOQ).find((z) => YOQ[z] === a), x, y]), sanaUz(t), k.ustoz];
      const xom = enc.encode(JSON.stringify(tan)), imzo = await crypto.subtle.sign({ name: "ECDSA", hash: "SHA-256" }, this.s, xom);
      o.sert = { t: b64(xom) + "." + b64(imzo), ...ochiq(tan) };
      this.q.exec("INSERT INTO sert(no,daraja,sinf,ball,sana,uid,kod) VALUES(?,?,?,?,?,?,?)", no, n.daraja, s.sinf, n.ball, t, k.uid, s.kod);
    }
    // Natija 1 kun turadi: internet uzilib qolsa, o'quvchi sertifikatini qayta oladi. Keyin alarm() ism bilan birga o'chiradi
    this.q.exec("UPDATE ses SET holat=1, ism='', natija=? WHERE id=?", JSON.stringify(o), s.id);
    return o;
  }
  async tekshir(tk) {
    const [x, i] = String(tk || "").split("."); let tan, ok = false;
    try { const xom = unb64(x); ok = await crypto.subtle.verify({ name: "ECDSA", hash: "SHA-256" }, this.v, unb64(i), xom); tan = JSON.parse(dec.decode(xom)); } catch { ok = false; }
    if (!ok) return { holat: "soxta" };
    const r = this.bitta("SELECT bekor,sabab FROM sert WHERE no=?", tan[1]);
    if (!r) return { holat: "soxta" };
    return { holat: r.bekor ? "bekor" : "amalda", sabab: r.sabab || "", sana: r.bekor ? sanaUz(r.bekor) : "", ...ochiq(tan) };
  }
  kodlar({ son, sinf, soat, ustoz }, kim) {
    son = +son; sinf = +sinf; soat = +soat || 3;
    if (!(Number.isInteger(son) && son >= 1 && son <= 40)) throw new Xato("Kodlar soni 1 dan 40 gacha.");
    if (!(Number.isInteger(sinf) && sinf >= 5 && sinf <= 11)) throw new Xato("Sinfni tanlang.");
    if (soat < 1 || soat > 72) throw new Xato("Muddat 1–72 soat.");
    ustoz = tozaIsm(ustoz);
    const t = Date.now(), o = [];
    if (this.bitta("SELECT COUNT(*) n FROM kod WHERE uid=? AND ber>?", kim.uid, t - 864e5).n + son > 400) throw new Xato("Bir kunda ko'pi bilan 400 ta kod.", 429);
    while (o.length < son) { const k = tasodif(6); if (this.bitta("SELECT 1 x FROM kod WHERE kod=?", k)) continue; this.q.exec("INSERT INTO kod(kod,sinf,ustoz,uid,muddat,ber) VALUES(?,?,?,?,?,?)", k, sinf, ustoz, kim.uid, t + soat * 36e5, t); o.push(k); }
    return { kodlar: o, sinf, muddat: t + soat * 36e5 };
  }
  royxat(kim) {
    const h = kim.admin ? "" : " WHERE uid=?", a = kim.admin ? [] : [kim.uid];
    return { admin: kim.admin,
      kodlar: this.q.exec("SELECT kod,sinf,muddat,ber,sid IS NOT NULL ishlatilgan FROM kod" + h + " ORDER BY ber DESC LIMIT 120", ...a).toArray(),
      sertlar: this.q.exec("SELECT no,daraja,sinf,ball,sana,kod,bekor,sabab FROM sert" + h + " ORDER BY sana DESC LIMIT 300", ...a).toArray() };
  }
  bekor({ no, sabab }, kim) {
    const r = this.bitta("SELECT * FROM sert WHERE no=?", String(no));
    if (!r || (!kim.admin && r.uid !== kim.uid)) throw new Xato("Sertifikat topilmadi.", 404);
    sabab = String(sabab || "").trim().slice(0, 120); if (sabab.length < 3) throw new Xato("Sababini yozing.");
    if (!r.bekor) this.q.exec("UPDATE sert SET bekor=?, sabab=? WHERE no=?", Date.now(), sabab, r.no);
    return { ok: true };
  }
  async alarm() {
    const t = Date.now();
    this.q.exec("DELETE FROM ses WHERE bosh<?", t - 864e5);               // 1 kundan eski urinishlar (tashlab ketilganlari ismi bilan) o'chadi
    this.q.exec("DELETE FROM kod WHERE sid IS NULL AND muddat<?", t - 7 * 864e5);
    if (this.bitta("SELECT COUNT(*) n FROM ses").n) await this.ctx.storage.setAlarm(t + 6 * 36e5);
  }
  // Xatolar Worker'ga matn va kod bilan qaytadi
  async ish(nom, ...a) { try { return { b: await this[nom](...a) }; } catch (e) { if (e instanceof Xato) return { x: e.message, s: e.s }; console.error(nom, e && e.message); return { x: "Serverda xato. Birozdan keyin urinib ko'ring.", s: 500 }; } }
}
function ochiq(t) { return { no: t[1], ism: t[2], sinf: t[3], daraja: t[4], ball: t[5], max: MAX_BALL, foiz: Math.floor(100 * t[5] / MAX_BALL), yon: t[6].map(([k, x, y]) => [YOQ[k], x, y]), sana: t[7], ustoz: t[8] }; }

/* ---------- o'qituvchini tanish: Firebase tokeni bilan Firestore'ning o'zidan so'raymiz ---------- */
async function kim(req, env, host) {
  const tok = (req.headers.get("Authorization") || "").replace(/^Bearer /, ""); let uid = "";
  try { uid = JSON.parse(dec.decode(unb64(tok.split(".")[1]))).user_id || ""; } catch { /* pastda rad etiladi */ }
  if (!/^[A-Za-z0-9]{10,64}$/.test(uid)) throw new Xato("Avval akkauntga kiring.", 401);
  if (env.SINOV === "1" && host === "localhost" && tok.endsWith(".sinov")) return { uid, admin: uid.startsWith("admin") };
  const bor = async (t) => (await fetch(`https://firestore.googleapis.com/v1/projects/${LOYIHA}/databases/(default)/documents/${t}/${uid}`, { headers: { Authorization: "Bearer " + tok } })).status === 200;
  if (await bor("admins")) return { uid, admin: true };
  if (await bor("teachers")) return { uid, admin: false };
  throw new Xato("Bu bo'lim faqat tasdiqlangan o'qituvchilar uchun.", 403);
}

export default {
  async fetch(req, env) {
    const u = new URL(req.url), o = req.headers.get("Origin") || "";
    const H = { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff", Vary: "Origin", ...(ORIGINS.includes(o) ? { "Access-Control-Allow-Origin": o, "Access-Control-Allow-Headers": "Content-Type, Authorization", "Access-Control-Allow-Methods": "GET, POST", "Access-Control-Max-Age": "86400" } : {}) };
    const J = (b, s = 200) => new Response(JSON.stringify(b), { status: s, headers: H });
    if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: H });
    if (u.pathname === "/ping") return J({ ok: true, ver: VER });
    try {
      // bitta sinf bitta internetdan kirishi mumkin, shuning uchun chegara keng
      if (env.RL && !(await env.RL.limit({ key: req.headers.get("CF-Connecting-IP") || "?" })).success) throw new Xato("So'rovlar juda ko'p. Bir daqiqadan keyin urinib ko'ring.", 429);
      let b = {};
      if (req.method === "POST") { const m = await req.text(); if (m.length > 5000) throw new Xato("So'rov juda katta.", 413); try { b = JSON.parse(m) || {}; } catch { throw new Xato("So'rov noto'g'ri."); } }
      const D = env.IMTIHON.get(env.IMTIHON.idFromName("asosiy")), y = req.method + " " + u.pathname; let r;
      if (y === "POST /boshla") r = await D.ish("boshla", b);
      else if (y === "GET /davom") r = await D.ish("davom", u.searchParams.get("id"));
      else if (y === "POST /yakun") r = await D.ish("yakun", b);
      else if (y === "POST /tekshir") r = await D.ish("tekshir", b.t);
      else if (y === "POST /kod") r = await D.ish("kodlar", b, await kim(req, env, u.hostname));
      else if (y === "GET /royxat") r = await D.ish("royxat", await kim(req, env, u.hostname));
      else if (y === "POST /bekor") r = await D.ish("bekor", b, await kim(req, env, u.hostname));
      else throw new Xato("Topilmadi.", 404);
      return r.x ? J({ xato: r.x }, r.s) : J(r.b);
    } catch (e) { if (e instanceof Xato) return J({ xato: e.message }, e.s); console.error(e && e.message); return J({ xato: "Serverda xato. Birozdan keyin urinib ko'ring." }, 500); }
  },
};
