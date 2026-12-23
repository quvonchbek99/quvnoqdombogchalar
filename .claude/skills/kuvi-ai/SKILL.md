---
name: kuvi-ai
description: Kuvi AI (kuvonch.uz/kuvi-ai.html va texnikum1son.uz yordamchisi) ustida ishlash — miya serveri, agentlar, «To'liq matematik format» skill, «Fikrlash» paneli, formulalar va LaTeX/Overleaf/Word eksport. Kuvi AI ga oid har qanday o'zgarishda shundan boshla.
---

# Kuvi AI ustida ishlash

Kuvi AI **«To'liq matematik format»** skillidan boshlanadi: har formula LaTeX'da (Overleaf / MathType sifati),
masala yechimi «Berilgan → Yechish → Tekshirish → Javob (\boxed)» tuzilmasida. To'liq tavsif: `kuvi-ai/SKILL-ilmiy-yozish.md`.

## Tuzilma (bitta miya — ikkala sayt)

- `tools/kuvi-ovoz-worker.js` — Cloudflare Worker `kuvi-ovoz` (https://kuvi-ovoz.quvonchmash12.workers.dev).
  `POST /chat {messages, deep, effort, max, fikr, stream}` — `fikr: true` bo'lsa o'ylash matni oqimda
  `delta.reasoning` (Groq, OpenRouter) yoki `delta.reasoning_content` (DeepSeek) bo'lib keladi. `GET /ping` → `v`, `fikr`, `brains`.
  ORIGINS ichida kuvonch.uz va texnikum1son.uz bor. Kalitlar faqat Worker Secrets'da.
- `kuvi-ai/agentlar.js` — `window.KUVI_BILIM`: `agent.{javob,maslahatchi,ilmiy}`, `skill.{formula,ilmiy}`, `fikrlash`, `teg`.
  Prompt matnini shu yerda o'zgartirish yetarli — ikkala sayt GitHub Pages orqali ~10 daqiqada oladi.
- `kuvi-ai/kuvi-ai.js` — `window.KuviAI`: `bilim, tizim, sora, chiz, teg, latex, overleaf, word, yukla, nusxa, fikrPanel, amallar, ping`.
- `kuvi-ai.html` — mustaqil sahifa. texnikum1son repo'sidagi `_manba/assets/t1-kuvi.js` (generator manbasi) va
  `assets/t1-kuvi.js` (nusxasi — ikkalasi bir xil bo'lishi shart) modulni `https://kuvonch.uz/kuvi-ai/kuvi-ai.js` dan yuklaydi.

## Qoidalar

1. API kalitni hech qachon sayt kodiga, GitHub'ga yoki chatga yozma — faqat Cloudflare Worker → Settings → Variables and Secrets.
2. `agentlar.js` dagi `String.raw` ichida `${`, teskari tirnoq, `\u…`, `\x…` yozma.
3. Kod ES5 uslubida (var, function, Promise) — saytning qolgan qismi kabi eski telefonlarda ham yuklanadi.
4. Serverni o'zgartirsang — eski mijozlar buzilmasin: yangi parametrlar ixtiyoriy, `deep/effort/max/stream` ma'nosi o'zgarmaydi
   (ai-ustoz.html ham shu `/chat` ni ishlatadi). `VER` ni yangila.
5. Formulalar KaTeX 0.16.11 + mhchem bilan chiziladi; `align`, `\newcommand`, `\label` ishlatilmaydi (aligned bor).
6. kuvonch.uz sahifalarida CSP `form-action 'self'` — Overleaf tugmasi faqat kuvi-ai.html'da (form-action'ga overleaf.com qo'shilgan)
   to'g'ridan-to'g'ri ochiladi; boshqa joyda `.tex` yuklab beriladi.

## Tekshirish

- Server sintaksisi: `cp tools/kuvi-ovoz-worker.js /tmp/w.mjs && node --check /tmp/w.mjs`
- Brauzer sinovi: Playwright + Chrome, CDN (KaTeX) va Worker so'rovlarini `route` bilan soxtalashtirib —
  oqimda `delta.reasoning` + `delta.content` (LaTeX) yuborib, `.katex`, `.kv-fikr`, `.kv-amal` paydo bo'lishini tekshir.
- Jonli: https://kuvi-ovoz.quvonchmash12.workers.dev/ping

## Joylash

- Sayt fayllari: `main` ga push → GitHub Pages.
- Server: `.github/workflows/kuvi-server.yml` — repo Secrets'da `CLOUDFLARE_API_TOKEN` va `CLOUDFLARE_ACCOUNT_ID` bo'lsa
  `tools/kuvi-ovoz-worker.js` o'zgarganda o'zi joylaydi (`--keep-vars`); bo'lmasa Cloudflare'da Edit code → Deploy.
- Kalitlar jadvali va narxlar: `kuvi-ai/README.md`.

## «Tushunmadim?» yordamchisi (ka-tushun.js)

- `ka-tushun.js` — statistika.js orqali butun saytda yuklanadi: o'ng chetdagi 💡 tugma va matn belgilanganda «💡 Tushuntir».
  Ekrandagi sahifa matnini (`kaTushun.kontekst()`) `tushun` agenti + `pedagog` skilliga (`agentlar.js`) qo'shib `KuviAI.sora` ga beradi.
- Amallar: o'quvchi (sodda, qadam, hayot, esla, konspekt, mini-test) va o'qituvchi (reja, test, usul, xato, uy, o'yin). Matnlari `AMAL` ichida.
- Mini-test formati: `S: / A) B) C) D) / T: / I: / ---` (JSON emas — LaTeX teskari chiziqlari buzilmasin); `testAjrat` o'qiydi.
- Xotira: `localStorage["ka.tushun"]` = `{rol, sinf, mv:[{t,u,ts,n,l,b,q}]}`; sinf `ka.sinf` bilan umumiy (bosh sahifadagi sinf tanlash).
- Test, imtihon va o'yin sahifalarida chiqmaydi (fayl boshidagi ro'yxat); bitta sahifada o'chirish: `<html data-tushun-off>`.
- Rang mavzusi «Yorqin quvnoq» (`q`) — `ka-fasl.js` dagi standart; asli och fonli sahifalarga tegmaydi (`ochFon`).

## Odob filtri va shevalar (2026-12-08)

- **Server cheklovi (muhim):** Worker har bir xabarni 8000 belgigacha qisqartiradi va faqat oxirgi 16 tasini oladi. Uzun tizim matni
  bitta xabarda yuborilsa — oxiridagi qoidalar AI ga YETIB BORMAYDI (avval TAQIQ ro'yxati shu sabab ishlamagan). Shuning uchun
  `KuviAI.sora` tizim matnini `bolak()` bilan ≤7600 belgili bir nechta `system` xabarga bo'ladi; ai-ustoz.html da `sysBolak()`.
  Yangi qoida qo'shsang — bo'laklar soni + tarix 16 tadan oshmasligini tekshir.
- `kuvi-ai/sozlar.js` → `KuviSoz.tozala(matn)`: so'kinish, laqab («qovoq kalla», «xumpar»…), odamga qaratilgan «eshak/ahmoq…» va
  «qasos olaman / o'ch olaman» ni chiqishdan oldin olib tashlaydi. `sora()` (oqim va yakuniy javob), ai-ustoz `parseMood`/`sayAdd`,
  `kaAI.text` — hammasi shu filtrdan o'tadi. `KuviSoz.odob()` — tizim matniga qo'shiladigan qoida (ai-ustoz'da eng boshida).
  Sinov: `node` bilan ijobiy/salbiy misollar — «Eshak, ot va tuya — uy hayvonlari», «тупой угол», «Dangasaning ertasi bitmas» O'ZGARMASLIGI shart.
- `tegajoq` ro'yxati endi laqab emas, hazil GAPLAR (hech kimni kamsitmaydi). ka-kuvi.js, ka-ustoz-bilim.js va ovoz/k kutubxonasidan laqabli gaplar olib tashlangan.
- `kuvi-ai/shevalar.js` → `KuviSheva`: 3 lahja + 7 sheva (toshkent, andijon, namangan, samarqand, qipchoq, xorazm, shimoliy): belgi, lugat, namuna, iz.
  `tushun()` har doim tizim matnida; `gapir(id)` — foydalanuvchi tanlagan sheva (`localStorage["kuvi-ai.sheva"]`, faqat javob/tushun/sheva agentlarida);
  `yordam(id)` — `sora()` o'quvchi yozuvida sheva belgilarini topsa (`aniqla`). `tizim({sheva:false})` — test va hujjatlar shevasiz.
  Lug'atga faqat manbada tasdiqlangan so'z qo'shiladi (fayl boshidagi manbalar ro'yxati).

## Bilim bazasi va til sifati (2026-12-15)

- Bepul modellarning o'zbekchasi noaniq (to'qima atama, inglizcha so'z, xato ta'rif). Shuning uchun `sora()` savolga mos TEKSHIRILGAN matnni
  tizim xabariga «## Ishonchli ma'lumot» bo'limi qilib qo'shadi: `kuvi-ai/baza.js` (`window.KUVI_BAZA`: `k` — elektron kitobning 212 mavzusi qoidalari,
  `a` — ta'riflar lug'ati). Baza avtomatik yasaladi: **`node tools/kuvi-baza.js`** (manbalar: `kitob-data/sinf-*.js`, `tools/kuvi-atamalar.txt`).
  Kitob yoki lug'at o'zgarsa — generatorni qayta ishga tushir va `VER` ni yangila. Yangi ta'rif — faqat `tools/kuvi-atamalar.txt` ga (darslikka mos, tekshirilgan).
- Qidiruv: `KuviAI.baza.izla(matn, n)` (o'zak bo'yicha, qo'shimchalar olib tashlanadi), `baza.matn(top)`, `baza.manba(top)`; javobda `x.manba = [{nom, havola}]`
  — kuvi-ai.html javob ostida «📖 Kitobda: …» havolasini chizadi. `sora({baza:false})` — bazasiz. Sinov: `node` bilan `KuviAI.baza.izla("…")`.
- `agentlar.js`: `til` skilli (savodli o'zbek tili, darslik atamalari, sen/siz), `hazil` — me'yorida (masala ichida hazil yo'q), `formula` — javob shakli
  savol turiga qarab (masala / ta'rif / tekshirish / suhbat). Modelga misol ibora bersang — u har javobda so'zma-so'z takrorlaydi; misollarni kam yoz.
- Sifatni jonli tekshirish: kuvonch.uz/kuvi-ai.html konsolida `KuviAI.sora({tizim, xabarlar})` — javobda `.model` bor. Ko'p ketma-ket so'rov Groq limitini
  tugatadi (model 1–10 daqiqa «soviydi», zaifroq modelga o'tadi) — sinovlarni oz-ozdan qil.

## Jonli suhbat va nutq (2026-12-17)

- `kuvi-ai/suhbat.js` — `KuviSuhbat.och({yubor})`: tinglaydi → o'ylaydi → gapiradi → yana tinglaydi. Ko'rsatmasi alohida va qisqa (`tizim()`): yozma LaTeX qoidalari qo'shilmaydi.
- Nutq → matn: `KuviAI.tani(blob, til)` avval Azure `/stt` (WAV 16 kHz), xato bo'lsa Groq `/gstt`. O'zbekchani Groq Whisper yomon yozadi.
- `KuviAI.ovozchi()` — uzun matnni bo'lib, navbat bilan o'qiydi (`/tts` bitta so'rovda 600 belgigacha o'qiydi).
- Groq'da gpt-oss-120b kunlik limiti tugasa server qwen3.8-27b ga o'tadi — u o'ylamasdan javob berib, hisobda adashadi. Suhbat shuning uchun `KuviSuhbat.sora` orqali avval gpt-oss modellarini (Groq, Cloudflare) sinaydi.

## Ovoz va qotish (2026-12-23)

- Mikrofon oqimi har tinglashdan keyin TO'XTATILADI. Ochiq qolsa telefon «qo'ng'iroq» rejimida turadi va Kuvi ovozi past, bo'g'iq chiqadi.
- `/chat`, `/tts`, `/stt`, `/gstt` so'rovlari `qorovul()` / `olib()` orqali: javob kelmasa uziladi va zaxiraga o'tiladi. Yalang'och `fetch` yozma.
- `chiz()` faqat o'zgargan bloklarni almashtiradi, oqim esa siyrak chiziladi (`chiqSekin`): uzun formulali javob telefonni qotirmasin.
- Ovoz sur'ati: o'zbekcha `rate: 15` (kuvi-ai.js `ovozchi`, ka-ai.js `azTTS`); standart balandlik 2× (`ka.ovoz.kuch`). Azure F0: butun saytga daqiqasiga 20 ta `/tts`.
