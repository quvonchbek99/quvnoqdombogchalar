# AI Ustoz 1.0 boti: ishga tushirish

Bot 10 ta darsni ko'rsatadi, test oladi, natijani eslab turadi, eslatma yuboradi va sertifikat beradi.
Kalitlar bu papkada saqlanmaydi. Tokenni hech kimga, Claude'ga ham yozmang.

## Bir marta qilinadi (5 daqiqa)

1. **Bot oching.** Telegram'da @BotFather ga kiring, `/newbot` yuboring.
   - Nomi: `AI Ustoz 1.0`
   - Username: oxiri `bot` bilan tugasin, masalan `AiUstozKursBot`
   - BotFather bergan tokenni nusxalang. Boshqa ishda turgan eski bot tokenini ishlatmang.
2. **Tokenni Cloudflare'ga qo'ying.** dash.cloudflare.com, Workers & Pages, `ai-ustoz-bot`, Settings, Variables and Secrets, Add.
   - Type: `Secret`, Name: `BOT_TOKEN`, Value: token. Deploy tugmasini bosing.
3. **Botni ulang.** Brauzerda `ai-ustoz-bot` manzilining oxiriga `/ulash` qo'shib oching.
   "Tayyor! @... ulandi" chiqsa, bot ishlayapti.

## Statistika (ixtiyoriy)

Botga `/id` yozing, chiqqan raqamni Cloudflare'ga `ADMIN_ID` nomli Secret qilib qo'ying.
Keyin `/stat` faqat sizga o'quvchilar sonini ko'rsatadi.

## Videolarni qo'shish

`videolar.json` da 10 ta bo'sh joy bor, har biri bitta dars. YouTube havolasini qo'shtirnoq ichiga yozing.
Darsning birinchi sahifasida "Videoni ko'rish" tugmasi chiqadi.

## Dars matnini o'zgartirish

Faqat saytdagi `ai-ustoz-1-darslar.js` ni o'zgartiring. Bot o'zi yangilanadi.

## Sinash

`node yasa.mjs`, `node --test bot.test.mjs`. To'liq server sinovi: `npm i`, keyin `node server.mjs`.
