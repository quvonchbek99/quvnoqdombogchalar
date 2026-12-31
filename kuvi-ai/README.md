# Kuvi AI — to'liq matematik AI (kuvonch.uz + texnikum1son.uz)

Kuvi AI shu skilldan boshlanadi: **har bir formula LaTeX'da, Overleaf / MathType sifatida** (`SKILL-ilmiy-yozish.md`).
Ikkala saytda bitta miya, bitta agentlar va skilllar to'plami ishlaydi.

## 1. Nima bor

- **kuvonch.uz/kuvi-ai.html** — mustaqil sahifa: 3 rejim (💬 Javob beruvchi, 🧑‍🏫 Maslahatchi, 📐 Ilmiy yozuvchi),
  fikrlash darajasi (⚡ Tez · 🧠 Fikrlash · 🧠🧠 Chuqur), formulalar (KaTeX), har javob ostida 📋 Nusxa · 📝 Word · ⬇ .tex · 🌿 Overleaf.
  «🧠 Fikrlash» yoqilsa Kuvi qanday o'ylagani «Kuvi qanday fikrladi» bo'limida jonli ko'rinadi.
- **texnikum1son.uz** — Kuvi AI yordamchisi (`assets/t1-kuvi.js`): shu miya, 3-rejim «Ilmiy», «🧠 Fikrlash» tugmasi,
  formulalar va eksport. Server javob bermasa — avvalgidek Gemini (Firebase) zaxira ishlaydi.
- **Miya** — `tools/kuvi-ovoz-worker.js` (Cloudflare Worker `kuvi-ovoz`) → `POST /chat`. Oddiy savol — bepul Groq,
  chuqur fikrlash — kaliti qo'yilgan eng kuchli model.

## 2. Fayllar

| Fayl | Vazifasi |
|---|---|
| `kuvi-ai/agentlar.js` | agentlar (javob, maslahatchi, ilmiy), skilllar (formula, mantiq, ilmiy, hazil), fikrlash qoidalari — ikkala sayt shu fayldan oladi |
| `kuvi-ai/kuvi-ai.js` | mijoz moduli: `/chat` oqimi, «Kuvi qanday fikrladi» paneli, markdown + KaTeX, eksport (.tex, Overleaf, Word) |
| `kuvi-ai.html` | Kuvi AI sahifasi |
| `kuvi-ai/SKILL-ilmiy-yozish.md` | Kuvi AI boshlanadigan skill: ilmiy yozish dasturlari va to'liq matematik format |
| `tools/kuvi-ovoz-worker.js` | server: miya (`/chat`, `fikr: true` — fikrlash oqimi) va ovoz (`/tts`, `/stt`, `/gstt`) |
| `wrangler.kuvi.toml` | server joylash sozlamasi: Workers AI va Rate Limit binding'lari (kalitlar bu yerda yo'q) |
| `.github/workflows/kuvi-server.yml` | agent: server fayli o'zgarsa Cloudflare'ga o'zi joylaydi |

## 3. Serverni yangilash (bir marta kerak)

Yangi server: fikrlash jarayonini qaytaradi va **texnikum1son.uz** ga ruxsat beradi. Yangilanmaguncha kuvonch.uz'da Kuvi AI
ishlaydi (fikrlash matnisiz), texnikum1son.uz esa Gemini zaxirasida qoladi.

**A) Avtomatik (tavsiya) — bir marta 2 ta Secret, keyin har o'zgarish o'zi joylanadi**
1. dash.cloudflare.com → o'ng yuqorida profil → **My Profile → API Tokens → Create Token** → «**Edit Cloudflare Workers**» → *Use template* → *Continue to summary* → *Create Token* → tokenni nusxalang.
2. dash.cloudflare.com → **Workers & Pages** → o'ng ustunda **Account ID** → nusxalang.
3. github.com/quvonchbek99/quvnoqdombogchalar → **Settings → Secrets and variables → Actions → New repository secret**:
   `CLOUDFLARE_API_TOKEN` (1-qadam) va `CLOUDFLARE_ACCOUNT_ID` (2-qadam).
4. **Actions → «Kuvi serveri» → Run workflow**.

**B) Qo'lda** — Cloudflare → Workers & Pages → `kuvi-ovoz` → *Edit code* → `tools/kuvi-ovoz-worker.js` ning hammasini qo'yib → *Deploy*.

Tekshirish: https://kuvi-ovoz.quvonchmash12.workers.dev/ping → `"v":"2026-11-21","fikr":true` va `brains` ichida qaysi kalitlar ulangani.

## 4. API kalitlari

Kalitlar **faqat** Cloudflare'da: Worker `kuvi-ovoz` → *Settings → Variables and Secrets → Add* → *Type: Secret*.
Saytga, GitHub'ga yoki chatga qo'ymang — Worker ularni yashiradi.

| Kalit | Nima uchun | Narx | Qayerdan |
|---|---|---|---|
| `GROQ_KEY` | oddiy suhbat, bepul fikrlash (openai/gpt-oss-120b), ovozni tanish | bepul, kartasiz | console.groq.com → API Keys |
| `DEEPSEEK_KEY` | kuchli «Fikrlash» (DeepSeek V4 Pro) — fikrlash jarayoni ko'rinadi | pullik, juda arzon (balans to'ldiriladi) | platform.deepseek.com → Top up → API keys |
| — (kalit kerak emas) | **Cloudflare Workers AI** (`@cf/openai/gpt-oss-120b`) — kalitsiz bepul zaxira, `AI` binding orqali | bepul, kuniga 10 000 neuron | `wrangler.kuvi.toml` o'zi ulaydi; qo'lda: Worker → Settings → Bindings → Add → Workers AI → nomi `AI` |
| `OPENROUTER_KEY` | bepul zaxira (GLM, Nemotron, Gemma `:free` modellar) | bepul, kuniga ~50 so'rov | openrouter.ai → Keys |
| `GEMINI_KEY` | zaxira (Gemini Flash), rasmdagi masalani o'qiydi | bepul limit bilan (⚠️ bepul tarifda Google so'rovlarni o'qitishga ishlatishi mumkin) | aistudio.google.com → Get API key |
| `NVIDIA_KEY` | GLM 5.3 Flash va Nemotron (bepul endpoint), rasm o'qiydigan Nemotron VL | bepul sinov (⚠️ «prototip uchun»; NVIDIA so'rovlarni saqlashi mumkin, ba'zan band) | build.nvidia.com → Get API Key |
| `SAMBANOVA_KEY` | oxirgi bepul zaxira (gpt-oss-120b) | bepul, kuniga ~20 so'rov | cloud.sambanova.ai → API Keys |
| `IP_DAILY` | bitta IP kuniga nechta chuqur so'rov (standart 60), oddiy o'zgaruvchi | — | — |
| `ANTHROPIC_KEY` | Claude Sonnet 5.5 — kuchli, lekin fikrlash matnini qaytarmaydi | pullik | console.anthropic.com |
| `OPENAI_KEY` | GPT-5 mini — fikrlash matnini qaytarmaydi | pullik | platform.openai.com |
| `PAID_DAILY` | pullik miyaga kunlik so'rov chegarasi (standart 400), oddiy o'zgaruvchi | — | — |

⚠️ Groq'ning rasmiy jadvalida (2026-12-30) har modelga kuniga 100 so'rov ko'rsatilgan, shuning uchun zaxira kalitlar (avval `GEMINI_KEY`) muhim. Yangi Gemini kalitlariga 2.5 modellari ochilmaydi, serverda 3.x modellar yozilgan.

Chuqur fikrlash tartibi — kaliti bor birinchisi ishlaydi: **Claude → OpenAI → DeepSeek → Groq → Cloudflare AI → Gemini → NVIDIA (DeepSeek) → OpenRouter (DeepSeek) → SambaNova**.
Oddiy suhbat: **Groq → Cloudflare AI → Gemini → NVIDIA → OpenRouter → SambaNova**. Bepul miyalarda avval ma'lumotni o'qitishga ishlatmaydiganlari turadi.
Biri band bo'lsa yoki limiti tugasa, server keyingisiga o'zi o'tadi.

**Himoya:** kalitlar faqat serverda; saytlar ro'yxati (CORS) — faqat kuvonch.uz va texnikum1son.uz; bitta IP daqiqasiga 20 ta so'rov
(`RL` binding, barcha serverlarda umumiy) va kuniga 60 ta chuqur so'rov; pullik miyaga kunlik chegara (`PAID_DAILY`).
Fikrlash jarayoni ko'rinsin desangiz, chuqur fikrlash uchun DeepSeek yoki Groq qoldiring (Claude/OpenAI kalitini qo'shmang).
Pullik kalitda provayder kabinetida oylik chegara qo'ying — narxlar o'zgarib turadi.

## 5. Agent yoki skillni o'zgartirish

- `kuvi-ai/agentlar.js` dagi matnni o'zgartirib GitHub'ga yuklang — ~10 daqiqada ikkala saytda yangilanadi (serverga tegish shart emas).
- Yangi agent: `agent: { yangi: { nom, kim, belgi, skill: ["formula"], salom, tez: [...], tizim: "..." } }` — kuvi-ai.html tabni o'zi qo'shadi.
- `String.raw` ichida `${` va teskari tirnoq yozmang; teskari chiziqdan keyin `u` yoki `x` kelmasin (eski brauzerlar o'qiy olmaydi).

## 6. Foydali havolalar

- `kuvi-ai.html?rejim=ilmiy&fikr=2&q=...` — rejim, fikrlash darajasi va savolni havola orqali berish.
- Formulani bosish — LaTeX nusxa. Word'da: **Alt+=** → LaTeX → joylang (yoki «📝 Word» tugmasi).
- «🌿 Overleaf» — javob to'liq LaTeX hujjat bo'lib overleaf.com'da ochiladi (pdfLaTeX).

## 7. Ko'rish, eshitish, gapirish, bilim bazasi, video (2026-12-04)

- **📷 Ko'rish** — kuvi-ai.html'da 📷 tugmasi (yoki rasmni joylash Ctrl+V); Telegram botga rasm yuborish. Rasm o'qiydigan miya: `GEMINI_KEY`, `NVIDIA_KEY` yoki OpenRouter. Hech biri bo'lmasa ham ishlaydi: Cloudflare AI rasmni matnga ko'chiradi, masalani matn miyasi yechadi.
- **🎨 Rasm chizish** (`kuvi-ai/rasm.js`, server `/rasm`) — «rasm chiz: …» desa Cloudflare AI (FLUX) chizadi, kalit kerak emas. Kunlik son: butun saytga `RASM_KUN` (60), bitta IP ga `RASM_IP` (25), foydalanuvchiga `limit.js` dagi `chizish`. Grafik va geometrik chizma bu yerga kirmaydi (aniq bo'lishi kerak — jonli oynada ochiladi).
- **🎤 Eshitish** — kuvi-ai.html'da 🎤 tugmasi; botga ovozli xabar. Server `/gstt` (Groq Whisper, `GROQ_KEY`) brauzer (webm) va Telegram (ogg) ovozini tushunadi.
- **🔊 Gapirish** — har javob ostida «🔊 O'qib ber»; botda ovozli savolga javob ovozli xabar bilan ham keladi (`KUVI_OVOZ` = HA). Ovoz: Azure (`AZ_KEY`, `AZ_REGION`), formulalar o'qiladigan ko'rinishga o'tadi.
- **📚 Bilim bazasi (Telegram)** — bot jadvalidagi **«Bilim»** varag'i: A — kalit so'zlar, B — ma'lumot (kurslar, narx, manzil, jadval…). Savolga mos 3 ta qator Kuvi'ga beriladi; Kuvi shunga tayanib javob beradi, yo'q narsani to'qimaydi. Varaq birinchi ishga tushishda o'zi yaratiladi. Suhbat xotirasi — oxirgi 6 savol-javob.
- **🗣 Tabiiy muloqot** — `tabiiy` skilli (odamga yaqin, jonli o'zbek tili, suhbatni eslash).
- **🎬 Video yaratuvchi** — yangi rejim: hook, sahnalar jadvali, ovoz matni, har sahna uchun AI video prompti (Kling/Veo/Runway/Higgsfield), CapCut'da yig'ish. Videoning o'zini bepul API yaratib bera olmaydi — Kuvi tayyor reja va promptlarni beradi, ovozni «🔊» bilan oladi; avtomatik video uchun `tools/ezop-video.py` namunasi bor (ffmpeg + bepul ovoz).
- Bot fayli: `apps-script/agent-bot-kuvi.gs` → Apps Script loyihasidagi Kuvi.gs ga nusxalab, **Deploy → Manage deployments → New version**.

## 8. Internetsiz rejim, baholash va o'zi yangilanadigan parametrlar (2026-12-31)

- **📴 Internetsiz** (`kuvi-ai/offlayn.js`) — sahifa bir marta internetda ochilgach qurilmaga saqlanadi (kesh `kuvi-offlayn`). Internet yo'qda: arifmetika, kasr, foiz, chiziqli va kvadrat tenglama (aniq hisob, tekshiruvi bilan), avval 👍 olgan javoblar, bilim bazasidagi ta'rif va qoidalar. Bu AI emas: matnli masalaga internet kerak, savol internet qaytganda o'zi qayta yuboriladi. Server band bo'lsa ham shu rejim ishlaydi.
- **⭐ Baholash** (`kuvi-ai/baho.js`) — har javob ostida 👍 / 👎 va sababi. Bir xil sabab 2 marta bo'lsa Kuvi shu qurilmada uslubini o'zi o'zgartiradi (qisqaroq, soddaroq, ko'proq tekshirish). Sozlamalarda «Asliga qaytarish» bor.
- **Server** (`POST /baho`, `Hisob` obyektidagi `_baho`) — baholar avtomatik yig'iladi. Bitta provayder ichida eng ko'p 👍 olgan model birinchi bo'ladi (kamida 10 ta baho), «xato» shikoyati 20% dan oshsa «Tez» rejim ko'proq o'ylaydi (kamida 20 ta baho). Provayderlar tartibi o'zgarmaydi. O'chirish: `BAHO_AVTO` = `0`. `CF_MODELS` kabi o'zgaruvchi qo'yilgan bo'lsa, tartibni o'sha belgilaydi.
- **Maxfiylik** — ism, IP va suhbat saqlanmaydi; savol va javob matni faqat foydalanuvchi belgilab yuborsa (oxirgi 60 tasi). Natija sayt egasiga yon paneldagi «📈 Bugungi sarf»da ko'rinadi.

## 9. Telefondagi AI: internetsiz (2026-12-31)

- **📱 `kuvi-ai/telefon.js`** — foydalanuvchi Sozlamalar → «Telefondagi AI»da Gemma 4 E2B modelini (2,34 GB, Apache 2.0) o'zi yuklaydi: Hugging Face'dan to'g'ridan-to'g'ri, bizning server orqali emas. Dvigatel LiteRT-LM (`kuvi-ai/litert/`, WebGPU). Keyin savol va javob qurilmadan chiqmaydi.
- **Talab:** Android Chrome (yangi), 6 GB+ RAM, 3 GB bo'sh joy. iPhone brauzerida yo'q (xotira yetmaydi), sahifa «AI Edge Gallery» ilovasini tavsiya qiladi.
- **Tartib:** internet yo'q yoki server band → aniq hisob (`offlayn.js`) → telefondagi AI → darslik bazasi. «Internet bor paytda ham» belgisi qo'yilsa doim shu AI javob beradi.
- **Saqlanishi:** model alohida Storage Bucket'da, dvigatel fayllari `kuvi-telefon` keshida (`sw.js` uni o'chirmaydi). Uzilgan yuklash davom etadi.
- Rasm o'qish va video telefonda yo'q.
