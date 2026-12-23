/* Kuvonch Academy — dron bo'limi uchun bilimlar: ishlash logikasi, ulanishlar, jarayonlar, uchish rejimlari, qo'shimcha atamalar.
   dron.html va Kuvi AI (sahifa konteksti) shu fayldan foydalanadi. ES5. */
window.DRON_BILIM = {
  /* Ishlash logikasi: signal yo'li — pultdan propellergacha */
  logic: [
    ["1. Pult (TX)", "Uchuvchi stiklarni suradi. Pult 4 ta asosiy kanalni o'qiydi: Throttle (gaz), Roll (yonga og'ish), Pitch (oldinga/orqaga og'ish), Yaw (o'z o'qi atrofida burilish) va qo'shimcha AUX kanallarni (arm, rejim, buzzer).", "Kanal qiymati odatda 1000…2000 mks (o'rtasi 1500)."],
    ["2. Radio aloqa", "TX moduli kanallarni paketga yig'ib radio orqali yuboradi (ELRS — LoRa, 2.4 GHz yoki 915 MHz). Qabul qilgich (RX) paketni oladi.", "Paket chastotasi: 50…1000 Hz. LQ — aloqa sifati (%), RSSI — signal kuchi (dBm)."],
    ["3. RX → FC", "Qabul qilgich kanallarni seriya protokoli bilan uchish kontrolleriga (FC) uzatadi: CRSF, SBUS, iBUS yoki PPM.", "UART: RX ning TX → FC ning RX; RX ning RX → FC ning TX."],
    ["4. Datchiklarni o'qish", "FC har soniyada minglab marta IMU ni o'qiydi: giroskop (burchak tezligi, °/s) va akselerometr (tezlanish, g). Barometr — balandlik, kompas — yo'nalish, GPS — joylashuv.", "Giroskop siklining chastotasi 4…8 kHz (Betaflight)."],
    ["5. Filtrlash va sensor fusion", "Motorlar tebranishi shovqin beradi. FC past chastotali (LPF), RPM va notch filtrlar bilan shovqinni olib tashlaydi, so'ng datchiklarni birlashtirib (Mahony / Kalman filtri) dronning haqiqiy holatini topadi.", "Natija: roll, pitch, yaw burchaklari va burchak tezliklari."],
    ["6. Maqsad (setpoint)", "Stik holati va tanlangan rejimga qarab FC «qanday bo'lishi kerak»ligini hisoblaydi: Angle rejimida — kerakli og'ish burchagi, Acro rejimida — kerakli aylanish tezligi (°/s).", "Rates (tezlik egri chizig'i) va Expo stik sezgirligini belgilaydi."],
    ["7. PID regulyator", "Xato = maqsad − haqiqiy qiymat. P — xatoga proporsional javob, I — to'planib qolgan xatoni tuzatadi (shamol, og'irlik markazi siljishi), D — keskin o'zgarishni so'ndiradi. Feedforward — stik harakatiga oldindan javob.", "u = Kp·e + Ki·∫e·dt + Kd·de/dt"],
    ["8. Mikser (Mixer)", "PID natijalari (roll, pitch, yaw) va gaz 4 ta motorga taqsimlanadi. Quad X da: M1 orqa-o'ng, M2 old-o'ng, M3 orqa-chap, M4 old-chap (Betaflight tartibi).", "Masalan: roll o'ngga → chap motorlar tezlashadi, o'ng motorlar sekinlashadi."],
    ["9. ESC", "FC har bir motor uchun DShot (raqamli) yoki PWM signal yuboradi. ESC MOSFET'larni ketma-ket ulab, 3 fazali o'zgaruvchan tok hosil qiladi va cho'tkasiz motorni aylantiradi.", "DShot600: 600 kbit/s; bidirectional DShot motor RPM ini FC ga qaytaradi."],
    ["10. Motor va propeller", "Motor propellerni aylantiradi, propeller havoni pastga itarib tortish kuchi (tyaga) beradi. Qarama-qarshi juft motorlar teskari aylanadi — shuning uchun dron o'z-o'zidan buralib ketmaydi.", "Yaw: bir yo'nalishda aylanuvchi juftlik tezlashsa — reaktiv moment dronni buradi."],
    ["11. Teskari aloqa", "Dron holati o'zgaradi → IMU yangi qiymatni o'lchaydi → sikl qaytadan boshlanadi. Bu yopiq boshqaruv halqasi sekundiga 1000…8000 marta takrorlanadi.", "Telemetriya (batareya, LQ, GPS) pultga qaytib keladi."],
    ["12. Failsafe mantiqi", "Agar RX dan paket kelmasa (aloqa uzilsa): 1-bosqich — oxirgi buyruqni qisqa ushlab turadi; 2-bosqich — sozlamaga qarab qo'nadi, motorlarni o'chiradi yoki GPS bo'lsa uyga qaytadi (RTH).", "Batareya kuchlanishi past bo'lsa ham ogohlantirish va avtomatik qo'nish yoqilishi mumkin."]
  ],
  /* Ulanishlar: qaysi qism qaysi pin/kontaktga ulanadi */
  conn: [
    ["Batareya (LiPo)", "ESC / PDB: BAT+ va BAT−", "XT30 / XT60 ulagich, qalin sim (12–18 AWG)", "Qutbni (qizil +, qora −) albatta tekshiring. ESC yoniga 470–1000 µF kondensator qo'ying."],
    ["ESC → Motorlar", "Har bir motorning 3 ta fazasi (A, B, C)", "Lehim", "Ixtiyoriy 2 ta simni almashtirsangiz — aylanish yo'nalishi o'zgaradi (yoki BLHeli/Bluejay'da dasturiy)."],
    ["ESC → FC", "S1–S4 (motor signali), GND, VBAT, CURR, TLM", "8 pinli JST-SH kabel (stack)", "Signal: DShot. CURR — tok datchigi, TLM — ESC telemetriyasi (UART RX)."],
    ["FC quvvati", "ESC dan 4.5–6S VBAT yoki 5 V BEC", "Stack kabeli", "FC ichidagi BEC 5 V va 9/10 V (VTX, kamera uchun) chiqaradi."],
    ["Qabul qilgich (ELRS)", "FC: UART (masalan, UART2) — TX, RX, 5V, GND", "4 sim", "RX ning TX → FC ning RX2; RX ning RX → FC ning TX2. Betaflight'da Ports: Serial RX, protokol CRSF."],
    ["SBUS qabul qilgich", "FC: SBUS yoki inverslangan RX pini", "3 sim (signal, 5V, GND)", "F4 kontrollerlarda SBUS uchun alohida invertor pini bo'ladi."],
    ["GPS + kompas", "FC: UART (TX, RX) + I2C (SDA, SCL), 5V, GND", "6 sim", "GPS ning TX → FC RX; kompas SDA/SCL → FC SDA/SCL. Ports: GPS, 57600/115200 bod."],
    ["Analog kamera", "FC: CAM (video kirish), 5V yoki 9V, GND", "3 sim", "Video FC dagi OSD chipidan o'tib VTX ga boradi."],
    ["Analog VTX", "FC: VTX (video chiqish), 9V/VBAT, GND, SmartAudio/Tramp (UART TX)", "4 sim", "SmartAudio orqali kanal va quvvatni pultdan almashtirish mumkin. Antennasiz yoqmang!"],
    ["Raqamli video (DJI O3 / Walksnail / HDZero)", "FC: UART (TX, RX), 9–12 V, GND", "4–6 sim", "MSP DisplayPort orqali OSD. Ports: MSP + DisplayPort."],
    ["Buzzer", "FC: BZ+ va BZ−", "2 sim", "Yo'qolgan dronni topish uchun (beeper)."],
    ["LED (WS2812)", "FC: LED pini, 5V, GND", "3 sim", "Ledstrip — rejim va batareya holatini ko'rsatadi."],
    ["Telemetriya radiomodem (SiK)", "FC: UART (TX, RX), 5V, GND", "4 sim", "MAVLink orqali kompyuterdagi yer stansiyasiga (Mission Planner, QGC)."],
    ["Dasturlash", "FC: USB-C (yoki SWD: SWCLK, SWDIO, 3V3, GND)", "Kabel / ST-Link", "Proshivka yuklash va sozlash; SWD — bootloader buzilganda tiklash uchun."],
    ["DW2631R2 plata (zavod)", "M1–M4: V+, V−, L−, P · GPS: SDA, SCL, GND, +5V, RXD · WIFI: TX, RX, V−, V+", "Ulagichlar", "P1–P4 — qanotdagi ESC signali. F405 ga almashtirishda S1–S4 → P1–P4 ga ulanadi."]
  ],
  /* Barcha jarayonlar — bosqichma-bosqich */
  process: [
    { b: "1. Rejalashtirish", s: [
      ["Maqsadni aniqlang", "FPV poyga/frestayl, suratga olish, uzoq masofa, GPS bilan avtonom uchish yoki o'quv dron. Maqsad o'lcham, motor, batareya va kontrollerni belgilaydi.", "—"],
      ["O'lchamni tanlang", "Tinywhoop (65–75 mm, xonada), 3\" (yengil, xavfsizroq), 5\" (eng ommabop FPV), 7\" (uzoq masofa), F450 (o'quv kvadrokopter).", "—"],
      ["Byudjet va ro'yxat", "Qismlar ro'yxatini tuzing: ramka, motor ×4, ESC, FC, RX, pult, batareya, zaryadlagich, propeller, (kamera + VTX + ko'zoynak), (GPS).", "Jadval"],
      ["Mosligini tekshiring", "Motor KV ↔ batareya (S), ESC toki ↔ motor maksimal toki, FC kuchlanishi ↔ batareya, RX chastotasi ↔ pult (2.4 GHz / 915 MHz), stack teshiklari (20×20 / 30.5×30.5).", "Hisoblagich bo'limi"]
    ]},
    { b: "2. Xarid va tayyorgarlik", s: [
      ["Asboblar", "Kavsharlagich (60–80 W), qalay, flyus, multimetr, olti qirrali kalitlar, termousadka, stяжka (xomut), smoke stopper.", "Asboblar"],
      ["Qismlarni tekshirish", "Har bir qismni ko'zdan kechiring, multimetrda qisqa tutashuv (BAT+ va BAT− orasida) yo'qligini tekshiring.", "Multimetr"],
      ["Proshivka versiyalari", "Betaflight / INAV / ArduPilot versiyasini va FC target nomini (masalan, MATEKF405) oldindan aniqlang.", "Kompyuter"]
    ]},
    { b: "3. Mexanik yig'ish", s: [
      ["Ramkani yig'ish", "Nurlar (arm) va plitalarni vintlar bilan mahkamlang; vint uchiga ip qotirgich (threadlocker) surting.", "Ramka, vintlar"],
      ["Motorlarni o'rnatish", "Motor vintlari chulg'amga tegmasin (uzunligini tekshiring). Simlarni nur bo'ylab yo'naltiring.", "Motor ×4"],
      ["Stack o'rnatish", "Pastda ESC, ustida FC; orasiga rezina amortizatorlar. FC dagi strelka oldinga qarasin.", "ESC, FC, amortizator"]
    ]},
    { b: "4. Lehim va ulash", s: [
      ["Motor simlari → ESC", "Simlarni qisqartirib, kontaktlarni oldindan qalaylang va lehimlang. Sovuq (xira) lehim bo'lmasin.", "Kavsharlagich"],
      ["Batareya kabeli", "XT60/XT30 + kondensatorni ESC ning BAT kontaktlariga lehimlang. Qutbni ikki marta tekshiring!", "XT60, kondensator"],
      ["Qabul qilgich, GPS, video", "«Ulanish» bo'limidagi jadval bo'yicha UART va quvvat simlarini ulang. TX↔RX kesishgan holda ulanadi.", "Sim 26–30 AWG"],
      ["Birinchi yoqish", "Smoke stopper (yoki laboratoriya bloki) orqali yoqing — xato bo'lsa qism kuyib ketmaydi.", "Smoke stopper"]
    ]},
    { b: "5. Proshivka va sozlash", s: [
      ["Proshivka yuklash", "Betaflight Configurator → Firmware Flasher: target tanlang, «Flash». Agar ko'rinmasa — BOOT tugmasini bosib USB ulang (DFU).", "USB kabel"],
      ["Ports", "RX ulangan UART da «Serial RX», GPS UART da «GPS», video UART da «MSP/VTX».", "—"],
      ["Configuration", "Motor protokoli DShot300/600, kontroller yo'nalishi (board alignment), datchiklar, arming burchagi.", "—"],
      ["Receiver va bind", "Protokol CRSF; RX ni bind rejimiga o'tkazib pult bilan juftlang (ELRS'da bind phrase). Stiklar to'g'ri kanalda harakatlanishini tekshiring (AETR).", "Pult"],
      ["Motors", "PROPELLERSIZ! Har bir motorni alohida aylantirib, raqami va yo'nalishini tekshiring; kerak bo'lsa teskari qiling.", "—"],
      ["Modes", "AUX kanallarga ARM, ANGLE/HORIZON (yoki ACRO), BEEPER, TURTLE, GPS RESCUE ni biriktiring.", "—"],
      ["Failsafe", "Aloqa uzilganda: Drop (motorni o'chirish) yoki Landing / GPS Rescue. Pultni o'chirib sinab ko'ring (propellersiz).", "—"],
      ["OSD", "Batareya kuchlanishi, vaqt, LQ/RSSI, rejim, GPS ma'lumotini ekranga joylang.", "—"]
    ]},
    { b: "6. Sinov", s: [
      ["Propellersiz sinov", "Arm qiling, gaz bilan motorlar tekis aylanishini, og'dirganda to'g'ri motorlar javob berishini kuzating.", "—"],
      ["Propeller o'rnatish", "Propeller yo'nalishi motor aylanishiga mos bo'lsin (Props in / Props out). Gaykani mahkam torting.", "Propeller"],
      ["Hover sinovi", "Ochiq, odamsiz joyda, past balandlikda 10–20 s osilib turing. Tebranish, issiqlik, g'alati tovushni tekshiring.", "Batareya"],
      ["Simulyator", "Haqiqiy uchishdan oldin simulyatorda kamida bir necha soat mashq qiling — dron sinmaydi.", "Kompyuter yoki telefondagi FPV simulyator"]
    ]},
    { b: "7. Uchish", s: [
      ["Uchishdan oldin", "Batareya to'liq zaryadlangan, propellerlar butun, vintlar mahkam, pult yoqilgan (avval pult, keyin dron!).", "Tekshiruv ro'yxati"],
      ["Arm va ko'tarilish", "Arm qiling, gazni ravon ko'taring. Angle rejimida boshlang.", "—"],
      ["Uchish davomida", "Batareya 3.5 V/yacheykaga tushganda qo'nishga qayting. LQ pasaysa — yaqinlashing.", "OSD"],
      ["Qo'nish", "Gazni ravon kamaytiring, yerga tekkach darhol disarm qiling. Avval dron, keyin pult o'chiriladi.", "—"]
    ]},
    { b: "8. Tahlil va sozlash (tuning)", s: [
      ["Blackbox", "Parvoz yozuvini yoqing va Blackbox Explorer'da giroskop shovqini va PID xatolarini ko'ring.", "Blackbox"],
      ["PID va filtrlar", "Tebranish bo'lsa — D ni kamaytirish yoki filtrni kuchaytirish; sust javobda — P/FF ni oshirish. Bir vaqtda bitta parametrni o'zgartiring.", "—"],
      ["Rates", "Stik sezgirligini o'zingizga moslang (RC Rate, Super Rate, Expo).", "—"]
    ]},
    { b: "9. Xizmat ko'rsatish va xavfsizlik", s: [
      ["Har parvozdan keyin", "Propeller, motor podshipnigi, simlar va lehimlarni tekshiring.", "—"],
      ["LiPo parvarishi", "Saqlashda 3.8 V/yacheyka (storage), qarovsiz zaryadlamang, shishgan batareyani ishlatmang, olovga chidamli sumkada saqlang.", "Zaryadlagich, LiPo sumka"],
      ["Qonun va qoidalar", "Odamlar ustida, aeroport va harbiy obyektlar yaqinida uchmang. Dron va radiochastotadan foydalanish qoidalarini oldindan aniqlang.", "—"]
    ]}
  ],
  /* Uchish rejimlari */
  modes: [
    { n: "Angle (Stabilize)", e: "🛡", fw: "Betaflight: ANGLE · INAV: ANGLE · ArduPilot: Stabilize", d: "Stik og'ish BURCHAGINI beradi; qo'yib yuborilsa dron o'zi tekislanadi. Og'ish chegaralangan (odatda 55°), sallanib (flip) bo'lmaydi.", sen: "Giroskop + akselerometr", kim: "Boshlovchilar, birinchi parvozlar", sim: "angle" },
    { n: "Horizon", e: "🌅", fw: "Betaflight: HORIZON · INAV: HORIZON", d: "Stik o'rtaga yaqin bo'lsa Angle kabi tekislanadi, chetga to'liq surilsa Acro kabi aylanib (flip) ketadi.", sen: "Giroskop + akselerometr", kim: "Angle'dan Acro'ga o'tayotganlar", sim: "angle" },
    { n: "Acro (Rate / Manual)", e: "🌀", fw: "Betaflight: rejim tanlanmasa — Acro · ArduPilot: Acro", d: "Stik AYLANISH TEZLIGINI (°/s) beradi; qo'yib yuborilsa dron shu burchakda qoladi, o'zi tekislanmaydi. Haqiqiy FPV frestayl va poyga rejimi.", sen: "Faqat giroskop", kim: "Tajribali FPV uchuvchilar", sim: "acro" },
    { n: "Air Mode", e: "💨", fw: "Betaflight: AIRMODE", d: "Gaz nolga tushganda ham PID ishlashda davom etadi — havoda flip va past gazda boshqaruv saqlanadi.", sen: "Giroskop", kim: "Acro uchuvchilar", sim: "acro" },
    { n: "Alt Hold (Balandlikni ushlash)", e: "📏", fw: "INAV: NAV ALTHOLD · ArduPilot: AltHold", d: "Gaz stik o'rtada bo'lsa dron balandlikni o'zi ushlaydi; stik yuqori/past — ko'tarilish/tushish tezligi.", sen: "Barometr (+ akselerometr)", kim: "Suratga olish, o'quv parvozlar", sim: "" },
    { n: "Pos Hold / Loiter (Joyni ushlash)", e: "📍", fw: "INAV: NAV POSHOLD · ArduPilot: Loiter/PosHold", d: "Stiklar qo'yib yuborilsa dron havoda bir joyda qotib turadi (shamolga qarshi ham).", sen: "GPS + kompas + barometr", kim: "Suratga olish, kuzatish", sim: "" },
    { n: "RTH / GPS Rescue (Uyga qaytish)", e: "🏠", fw: "Betaflight: GPS RESCUE · INAV: NAV RTH · ArduPilot: RTL", d: "Dron xavfsiz balandlikka ko'tarilib, uchgan joyiga (home) qaytadi va qo'nadi. Failsafe'da avtomatik yoqilishi mumkin.", sen: "GPS + kompas + barometr", kim: "Uzoq masofa, xavfsizlik", sim: "" },
    { n: "Waypoint / Mission (Avtonom)", e: "🗺", fw: "INAV: NAV WP · ArduPilot: Auto", d: "Oldindan xaritada belgilangan nuqtalar bo'ylab o'zi uchadi (balandlik, tezlik, amallar bilan).", sen: "GPS + kompas + barometr + telemetriya", kim: "Kartografiya, qishloq xo'jaligi, tadqiqot", sim: "" },
    { n: "Cruise / Course Hold", e: "➡️", fw: "INAV: NAV CRUISE / COURSE HOLD", d: "Tanlangan yo'nalish va balandlikni ushlab to'g'ri uchadi (asosan samolyot-qanotlarda).", sen: "GPS + kompas", kim: "Uzoq masofa", sim: "" },
    { n: "Land (Qo'nish)", e: "🛬", fw: "ArduPilot: Land · INAV: Emergency landing", d: "Dron joyida ravon tushib qo'nadi va motorlarni o'chiradi.", sen: "Barometr (GPS bo'lsa aniqroq)", kim: "Failsafe, past batareya", sim: "" },
    { n: "Turtle (Flip over after crash)", e: "🐢", fw: "Betaflight: FLIP OVER AFTER CRASH", d: "Dron teskari tushib qolsa, motorlar teskari aylanib uni o'nglab qo'yadi.", sen: "—", kim: "FPV uchuvchilar", sim: "" },
    { n: "Failsafe", e: "⚠️", fw: "Hamma proshivkalarda", d: "Aloqa uzilganda avtomatik yoqiladi: motorlarni o'chirish (Drop), qo'nish yoki uyga qaytish — sozlamaga qarab.", sen: "Qabul qilgich (+ GPS)", kim: "Hamma uchun majburiy sozlama", sim: "" }
  ],
  /* Qo'shimcha atamalar (dron-data.js dagi lug'atga qo'shiladi) */
  gloss: [
    ["Throttle (gaz)", "Motorlarning umumiy tezligi — ko'tarilish va tushish."],
    ["Roll", "Dronning old-orqa o'qi atrofida yonga og'ishi (chapga/o'ngga)."],
    ["Pitch", "Dronning yon o'qi atrofida oldinga/orqaga og'ishi."],
    ["Yaw", "Dronning tik o'qi atrofida burilishi (burun yo'nalishi)."],
    ["AETR / TAER", "Pult kanallari tartibi: Aileron (roll), Elevator (pitch), Throttle, Rudder (yaw)."],
    ["AUX kanal", "Qo'shimcha kanal (5-, 6- …): arm, rejim, buzzer kabi kalitlar uchun."],
    ["Mode 2", "Eng keng tarqalgan pult sxemasi: chap stik — gaz va yaw, o'ng stik — roll va pitch."],
    ["Setpoint", "FC erishishi kerak bo'lgan maqsad qiymat (burchak yoki aylanish tezligi)."],
    ["P (proporsional)", "Hozirgi xatoga proporsional tuzatish — dron qanchalik «qattiq» ushlanishi."],
    ["I (integral)", "Uzoq davom etgan kichik xatolarni yig'ib tuzatadi (shamol, og'irlik siljishi)."],
    ["D (differensial)", "Xato o'zgarish tezligiga qarshi ta'sir — tebranish va «otilib ketish»ni so'ndiradi."],
    ["Feedforward", "Stik harakatiga oldindan javob — dron kechikmasdan buriladi."],
    ["Rates", "Stik egilishi va aylanish tezligi (°/s) orasidagi bog'lanish."],
    ["Expo", "Stik o'rtasida sezgirlikni kamaytirish — nozik boshqaruv uchun."],
    ["Mixer", "PID natijalarini va gazni har bir motorga taqsimlovchi formula."],
    ["Quad X", "4 motorli, «X» shaklidagi eng keng tarqalgan ramka joylashuvi."],
    ["Props in / Props out", "Propeller aylanish yo'nalishi: old propellerlar ichkariga yoki tashqariga."],
    ["KV", "Motorning 1 voltga to'g'ri keladigan aylanish/daqiqa soni (masalan, 2450KV)."],
    ["Stator o'lchami", "Motor statorining diametri va balandligi (masalan, 2207 = 22 mm × 7 mm)."],
    ["Tyaga (thrust)", "Propeller hosil qiladigan ko'tarish kuchi (gramm yoki N)."],
    ["Tyaga/og'irlik nisbati", "Barcha motorlar maksimal tyagasi ÷ dron og'irligi; FPV uchun ≥ 4:1."],
    ["AUW", "All-Up Weight — dronning batareya bilan to'liq uchish og'irligi."],
    ["mAh", "Batareya sig'imi; 1500 mAh — 1.5 A tokni 1 soat bera oladi."],
    ["C-reyting", "Batareyaning maksimal razryad toki: I = C × sig'im (Ah)."],
    ["Yacheyka (S)", "LiPo bitta elementi: 3.7 V nominal, 4.2 V to'liq, 3.5 V — qo'nish chegarasi."],
    ["Storage kuchlanish", "Saqlash uchun xavfsiz zaryad: 3.8 V/yacheyka."],
    ["Smoke stopper", "Birinchi yoqishda qisqa tutashuvdan himoya qiluvchi qurilma."],
    ["Stack", "Ustma-ust o'rnatilgan FC va ESC to'plami (20×20 yoki 30.5×30.5 mm)."],
    ["Target", "Proshivkaning muayyan FC modeli uchun versiyasi (masalan, MATEKF405)."],
    ["DFU rejimi", "FC ga proshivka yozish rejimi (BOOT tugmasi bilan)."],
    ["Configurator", "Betaflight/INAV ni kompyuterdan sozlash dasturi."],
    ["Blackbox", "Parvoz ma'lumotlarini (giroskop, PID, motorlar) yozib oluvchi qurilma/funksiya."],
    ["Filtr (LPF, notch, RPM)", "Giroskop signalidagi motor shovqinini olib tashlovchi raqamli filtrlar."],
    ["Bidirectional DShot", "ESC motor RPM ini FC ga qaytaradigan DShot rejimi — RPM filtr uchun."],
    ["BLHeli_S / BLHeli_32 / Bluejay / AM32", "ESC proshivkalari."],
    ["Desync", "ESC motor holatini yo'qotib, motor qotib qolishi yoki tutilishi."],
    ["Prop wash", "Dron o'z havo oqimiga tushganda paydo bo'ladigan tebranish."],
    ["Jello", "Kamera tasviridagi to'lqinsimon buzilish — titrash sababli."],
    ["LQ (Link Quality)", "Qabul qilingan paketlar foizi — aloqa sifati."],
    ["RSSI", "Qabul qilingan signal kuchi (dBm); −100 ga yaqin — juda kuchsiz."],
    ["Packet rate", "Pult soniyasiga yuboradigan paketlar soni (50…1000 Hz)."],
    ["Bind phrase", "ELRS da pult va qabul qilgichni juftlash uchun umumiy so'z."],
    ["Diversity", "Ikki antennali qabul — signal yaxshiroq bo'lgan antenna tanlanadi."],
    ["dBi", "Antenna kuchaytirish koeffitsiyenti."],
    ["Qutblanish (LHCP/RHCP)", "Antenna to'lqinining aylanish yo'nalishi; pult va dron antennasi bir xil bo'lishi kerak."],
    ["mW (VTX quvvati)", "Video uzatgich nurlanish quvvati: 25, 200, 600, 1000 mW."],
    ["Raceband", "5.8 GHz da FPV poygalari uchun 8 ta standart kanal."],
    ["Latency", "Kechikish — buyruq yoki tasvirning yetib borish vaqti (ms)."],
    ["Home point", "GPS RTH qaytadigan uchish nuqtasi."],
    ["HDOP / sputniklar", "GPS aniqligi ko'rsatkichi; sputniklar ko'p (≥ 8) bo'lsa — aniqroq."],
    ["Geofence", "Dron chiqib ketmasligi kerak bo'lgan virtual chegara."],
    ["Mission Planner / QGroundControl", "ArduPilot va PX4 uchun yer stansiyasi dasturlari."],
    ["Line of Sight (LOS)", "Dronni ko'z bilan ko'rib boshqarish."],
    ["Simulyator", "Kompyuterda haqiqiy fizikasi bilan uchish mashqi — dron sinmaydi."]
  ]
};
