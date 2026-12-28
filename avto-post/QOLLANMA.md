# Avto-post: kuvonch.uz ning o'zi joylaydigan serveri

Har kuni soat 19:00 dan keyin bitta "Kun masalasi" videosini ulangan tarmoqlarga joylaydi. Kompyuter yoqiq bo'lishi shart emas.
Keyingi videolarni har oyning 1- va 15-kuni GitHub'ning o'zi yasaydi.

**Muhim:** kalit va parollarni hech kimga, chatga ham yozmang. Ular faqat Cloudflare va GitHub'ning "Secrets" bo'limiga kiritiladi.

## 1. Serverni ishga tushirish
1. GitHub repo → Settings → Secrets and variables → Actions. `CLOUDFLARE_API_TOKEN` va `CLOUDFLARE_ACCOUNT_ID` borligini tekshiring (Kuvi serveri uchun qo'yilgan bo'lsa, tayyor).
   Yo'q bo'lsa: dash.cloudflare.com → My Profile → API Tokens → "Edit Cloudflare Workers".
2. Actions → "Avto-post serveri" → Run workflow.
3. Cloudflare → Workers & Pages → avto-post → Settings → Variables and Secrets → Add → turi **Secret**:
   `PANEL_PAROL` = o'zingiz o'ylagan uzun parol.
4. https://avto-post.quvonchmash12.workers.dev ni oching. Login: istalgan so'z, parol: `PANEL_PAROL`.

Quyidagi kalitlar ham xuddi shu joyga, **Secret** qilib qo'yiladi. Kerakli tarmoqni ulang, qolganini keyinga qoldirsa bo'ladi.

## 2. Telegram (eng osoni)
1. @BotFather → /newbot → tokenni oling. Botni kanalingizga admin qiling (post yozish huquqi bilan).
2. `TG_TOKEN` = token, `TG_KANAL` = `@kanalnomi`.

## 3. Instagram (@kuvonch_uz)
1. developers.facebook.com → My Apps → Create App → Instagram.
2. "API setup with Instagram login" → @kuvonch_uz ni qo'shing → Generate token. Ruxsatlar: `instagram_business_basic`, `instagram_business_content_publish`.
3. `IG_TOKEN` = token. Server uni o'zi yangilab turadi.

## 4. Facebook
Faqat **sahifaga** (Page) joylanadi, shaxsiy profilga emas. Sahifa bo'lmasa, avval oching.
1. O'sha ilovada sahifa tokenini oling. Ruxsatlar: `pages_show_list`, `pages_read_engagement`, `pages_manage_posts`.
2. `FB_PAGE_ID` va `FB_TOKEN` (muddatsiz sahifa tokeni).

## 5. YouTube (festival tugagach)
1. console.cloud.google.com → yangi loyiha → YouTube Data API v3 ni yoqing.
2. OAuth consent screen → holatini **In production** qiling. "Testing" da qolsa, ruxsat 7 kunda tugaydi.
3. Credentials → OAuth client → Web application. Redirect URI:
   `https://avto-post.quvonchmash12.workers.dev/ulash/youtube/qayt`
4. `YT_CLIENT_ID`, `YT_CLIENT_SECRET` ni qo'ying → panelda YouTube yonidagi **Ulash** → **Yoqish**.
Agar YouTube videoni yopiq (private) qilsa, panel buni yozadi. U holda Google auditidan o'tish kerak.

## 6. TikTok
1. developers.tiktok.com → ilova → Login Kit va Content Posting API, ruxsat: `video.upload`. Redirect URI:
   `https://avto-post.quvonchmash12.workers.dev/ulash/tiktok/qayt`
2. `TT_CLIENT_KEY`, `TT_CLIENT_SECRET` → panelda **Ulash**.
Video TikTok ilovasidagi xabarlarga tushadi, siz bitta bosib chiqarasiz.

## 7. Yoqish
Panelda **Yoqish** ni bosing. Bosilmaguncha hech narsa joylanmaydi.

- **Chiqmadi** yozuvi chiqsa, avval sahifani tekshiring, video chiqmagan bo'lsa **Qayta** ni bosing.
- 2028-yil boshigacha takrorlanmas masalalar yetadi. Keyin `tools/yasa.py` ga yangi masala turlari qo'shiladi.
- Workers manzili boshqacha bo'lsa, `wrangler.toml` dagi `MANZIL` ni almashtiring.
