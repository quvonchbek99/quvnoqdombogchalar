# kuvonch.uz (Kuvonch Academy)

Ta'lim sayti: darslar, testlar, viktorina, o'yinlar va Kuvi AI. Statik sayt, GitHub Pages'da turadi.
Manzil: https://kuvonch.uz

## Asosiy joylar
- `index.html` va ildizdagi boshqa `.html` sahifalar; umumiy kodlar: `ka-*.js`, `akkount.js`, `statistika.js`, `sw.js`
- `kuvi-ai/`, `kuvi-ai.html`, `tools/kuvi-ovoz-worker.js` — Kuvi AI. Ishdan oldin `.claude/skills/kuvi-ai/SKILL.md` va `kuvi-ai/README.md` ni o'qi
- `tools/` — yig'uvchi skriptlar; `tools/ai-ustoz-bot/` — Telegram bot; `avto-post/` — avto-post serveri
- `apps-script/` — Google Apps Script kodlari; `android/` — Android ilova (yig'ish: `android/README.md`)

## Qo'lda tahrirlanmaydigan (skript yasaydigan) fayllar
| Fayl | Yasovchi buyruq |
|---|---|
| `ka-bolimlar.js` ichidagi INDEX | `node tools/bolimlar.js` |
| `english/assets/grammar-index.js` | `node tools/en-indeks.js` |
| `kuvi-ai/baza.js` | `node tools/kuvi-baza.js` |
| `fan-daraja-index.js` | `node tools/fan-daraja-build.js` |
| `fan-tarix/*.json` | `node tools/fan-tarix/yig.js` |
| `teorema-savollar.js` | `node tools/teorema-savollar.js` |
| `ka-mat-indeks.js` | `python3 tools/mat-indeks.py` (bs4 kerak) |
| `onlinekurs/index.html` | `tools/onlinekurs/build.py` (manba: `tools/onlinekurs/src/`) |

Birinchi ikkitasini GitHub Actions push'dan keyin o'zi ham yangilaydi, shuning uchun ish oldidan `git pull` qil.

## Tekshirish
- Kuvi serveri: `cp tools/kuvi-ovoz-worker.js /tmp/w.mjs && node --check /tmp/w.mjs`
- Bot: `cd tools/ai-ustoz-bot && node yasa.mjs && node --test bot.test.mjs`
- Avto-post: `cd avto-post && node --test test/test.mjs`
- O'yin savollari: `node tools/royale-savol-test.js` (oxirida «xato: 0» chiqishi kerak)

## Muhim qoidalar
- `main` ga push = jonli sayt yangilanadi. Kuvi serveri, bot yoki avto-post fayllari o'zgargan bo'lsa, Cloudflare'dagi server ham o'zi yangilanadi.
- Kuvi AI prompti faqat `kuvi-ai/agentlar.js` da. U texnikum1son.uz ga ham ta'sir qiladi.
- O'yinlar va `claude-academy.html` texnikum1son.uz ga avtomatik ko'chadi.
- `.mp4` repoga qo'yilmaydi: video Google Drive'da, ro'yxati `ka-video.js` da.
- `_config.yml` dagi `exclude` ga `vendor/` ni qo'shma: saytga kerak.
- API kalitlar faqat Cloudflare va GitHub Secrets'da. Android imzo kaliti (`.jks`) repoga qo'yilmaydi.

## Hech qachon
- Parol, API kalit, token yoki o'quvchilarning shaxsiy ma'lumotini faylga yozma: repo ochiq.
- Egasi aniq «ha» demaguncha push, deploy yoki nashr qilma. Avval nima o'zgarganini sodda tilda ayt.

## Muloqot
Egasi dasturchi emas, o'qituvchi. O'zbek tilida (lotin), sodda va qisqa yoz.
