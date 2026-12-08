/*!
 * Kuvi shevalari — o'zbek tilining lahja va shevalari bo'yicha bilim bazasi (Kuvi AI, AI ustoz, «Tushunmadim?» uchun BITTA joyda).
 *
 *  Nima uchun: o'quvchi o'z shevasida yozsa yoki gapirsa — Kuvi to'g'ri tushunsin; so'ralsa — o'sha shevada, hurmat bilan gapirsin.
 *  Tuzilma:  KUVI_SHEVALAR.lahja — 3 ta lahja (qarluq, qipchoq, o'g'uz);  KUVI_SHEVALAR.sheva — hududiy shevalar:
 *            belgi  — fonetik va grammatik belgilar (misollari bilan)      lugat — [sheva so'zi, adabiy tildagi ma'nosi]
 *            namuna — [shevadagi gap, adabiy tildagi gap]                  iz    — shevani tanish uchun belgilar [qolip, vazn]
 *
 *  ===================== YANGI SO'Z QO'SHISH =====================
 *  Kerakli shevaning «lugat» ro'yxatiga ["sheva so'zi", "adabiy ma'nosi"] ko'rinishida yozing — boshqa hech narsa kerak emas.
 *  Faqat ANIQ bilgan so'zingizni qo'shing: Kuvi shu ro'yxatga ishonib gapiradi.
 *  ================================================================
 *
 *  Manbalar: S. Ashirboyev «O'zbek dialektologiyasi» (darslik); V. V. Reshetov, Sh. Shoabdurahmonov tasnifi; M. Hamroyev va b. «Ona tili» (shevalar bo'limi);
 *  «O'zbek xalq shevalari lug'ati» va F. Abdullayev «Xorazm shevalari» asosidagi ilmiy maqolalar; Indiana universiteti (CTILD) «Tashkent Dialect Dictionary».
 *  ES5 — eski telefonlarda ham ishlaydi.
 */
window.KUVI_SHEVALAR = {
  v: "2026-12-08",
  lahja: [
    { id: "qarluq", nom: "Qarluq (qarluq-chigil-uyg'ur) lahjasi",
      hudud: "Asosan shahar shevalari: Toshkent, Andijon, Farg'ona, Namangan, Qo'qon, Marg'ilon, Samarqand, Buxoro, Qarshi, Shahrisabz, Jizzax shahri, O'sh; shimolda Turkiston, Chimkent, Sayram. Adabiy tilning asosi.",
      belgi: ["«y»-lovchi: yo'q, yer, yaxshi", "so'z oxiridagi k ko'pincha y bo'ladi: elak → elay, terak → teray", "a → o: aka → oka, nahor → nohor",
        "qaratqich kelishigi o'rnida ham -ni: ukamni daftari (ukamning daftari)",
        "hozirgi zamon davom fe'li shaharga qarab o'zgaradi: kevotti (Toshkent), kelutti (Namangan), kelyapti (Andijon, Farg'ona), kelopti (Samarqand, Buxoro)"] },
    { id: "qipchoq", nom: "Qipchoq lahjasi",
      hudud: "Asosan qishloqlarda: Jizzax, Sirdaryo (Mirzacho'l), Samarqand viloyati qishloqlari, Qashqadaryo, Surxondaryo, Ohangaron vodiysi, Shimoliy Xorazm (Gurlan, Mang'it, Qo'ng'irot), Qoraqalpog'iston, Farg'ona vodiysi qipchoqlari; Tojikiston (laqay) va Shimoliy Afg'oniston o'zbeklari.",
      belgi: ["«j»-lovchi: yo'q → jo'q, yer → jer, yo'l → jo'l", "g' → v: tog' → tov, sog' → sov", "so'z oxirida k, q tushadi: sariq → sari, quruq → quru",
        "«a»-lovchi: ota → ata, bola → bala; unlilar uyg'unligi (singarmonizm) saqlangan", "hozirgi zamon davom fe'li: -yatir, -jatir (kelyatir, barajatir)", "olmoshlar: mag'an, sag'an, ug'an (menga, senga, unga)"] },
    { id: "oguz", nom: "O'g'uz lahjasi",
      hudud: "Janubiy Xorazm: Urganch, Xiva, Xonqa, Hazorasp, Qo'shko'pir, Shovot, Yangiariq, Bog'ot; To'rtko'l; Turkmanistonning Toshhovuz viloyati; shuningdek Iqon, Qorabuloq, Qarnoq (Janubiy Qozog'iston) va Forish (Jizzax).",
      belgi: ["so'z boshida k → g, t → d: kel → gal, kerak → garak, til → dil, tish → dish, tog' → dog'", "cho'ziq va qisqa unli ma'no farqlaydi: at (hayvon) — a:t (ism)",
        "jo'nalish kelishigi -a, -ya, -na: uyga → uya; qaratqich -ing", "hozirgi zamon davom fe'li -yatir (galyatir), kelasi zamon -ajak, -jak (galajak)", "turk, turkman va ozarbayjon tillariga yaqin"] }
  ],
  sheva: [
    { id: "toshkent", nom: "Toshkent shevasi", qisqa: "Toshkent", lahja: "qarluq", hudud: "Toshkent shahri va viloyati (Parkent, Piskent va atrofi)",
      belgi: [
        "hozirgi zamon davom fe'li -vot: kevotti (kelyapti), borvomman (boryapman), kevossan (kelyapsan)",
        "ko'makchi fe'lli birikmalar qisqaradi: opke (olib kel), obor (olib bor), opket (olib ket), opchiq (olib chiq), qo'yvor (qo'yib yubor), kepketti (kelib ketdi), bo'pqoldi (bo'lib qoldi)",
        "tushum kelishigi -ni oldingi undoshga moslashadi: otti (otni), tuzzi (tuzni), oshshi (oshni), temirri (temirni); qaratqich o'rnida ham shu: ukamni daftari",
        "1-shaxs ko'plik -vuz: keldivuz (keldik), ko'rdivuz (ko'rdik)",
        "so'z oxirida k → y yoki v: eshiy (eshik), beshiy (beshik), terey (terak), kuchuv (kuchuk); q cho'ziladi: bayro: (bayroq)",
        "a → o: oka (aka), nohor (nahor), moshina (mashina), kotta (katta)",
        "l va r tushadi: bo'sa (bo'lsa), qimiydi (qilmaydi), bollar (bolalar)",
        "f → p, k → h/x: parzan (farzand), mahtab (maktab), do'xtir (doktor); t → ch: chish (tish)",
        "olmoshlar: man (men), san (sen)"],
      lugat: [["ada", "ota, dada"], ["oyi", "ona"], ["buvi", "ota yoki onaning onasi"], ["oka", "aka"], ["siynim", "singlim"], ["parzan", "farzand"],
        ["kotta", "katta"], ["kasal", "bemor"], ["tayip", "tabib"], ["do'xtir", "doktor, shifokor"], ["mahtab", "maktab"], ["kitop", "kitob"], ["o'y", "uy"],
        ["garmdori", "qalampir"], ["sapcha", "xomak (pishmagan qovun)"], ["turshak", "danakli o'rik qoqisi"], ["tancha", "sandal (isinadigan past xontaxta)"], ["bihi", "behi"],
        ["so'vda", "savdo"], ["go'vjum", "gavjum"], ["moshina", "mashina"], ["sog'ot", "soat"], ["nohor", "nahor"],
        ["sho'tta", "shu yerda"], ["uyo:da", "u yoqda"], ["qatta", "qayerda, qayerga"], ["nechchi", "nechta, necha"], ["inneykeyin", "undan keyin"], ["akan", "ekan"],
        ["maqaman", "nima qilaman"], ["maqas", "nima qilasiz"], ["ettim", "aytdim"], ["opke", "olib kel"], ["obor", "olib bor"], ["qo'yvor", "qo'yib yubor"], ["bo'pti", "bo'libdi; xo'p, mayli"]],
      namuna: [["Man mahtabga borvomman.", "Men maktabga boryapman."], ["Adam ishdan kevotti.", "Dadam ishdan kelyapti."], ["Daftarri opke.", "Daftarni olib kel."],
        ["Ukamni daftari sho'tta.", "Ukamning daftari shu yerda."], ["Kecha keldivuz.", "Kecha keldik."]],
      iz: [["\\b[a-z']{2,}vo(tti|mman|ssan|ssiz|mmiz|ssila|ttila)\\b", 3], ["\\b[a-z']{3,}divuz\\b", 3], ["\\b(opke|opket|obor|opchiq|qo'yvor)[a-z]*\\b", 2],
        ["\\b(sho'tta|maqaman|maqas|inneykeyin|qatta|kotta|mahtab|do'xtir|nechchi)\\b", 2], ["\\b(ada|adam|adang|adasi|oyi|oyim|oying|oyisi|oka|okam|bo'pti)\\b", 1]] },

    { id: "andijon", nom: "Andijon – Farg'ona shevalari", qisqa: "Andijon–Farg'ona", lahja: "qarluq", hudud: "Andijon, Shahrixon, Farg'ona, Marg'ilon, Qo'qon; O'sh va O'zgan (Qirg'iziston)",
      belgi: [
        "hozirgi zamon davom fe'li adabiy tildagidek -yap, lekin 1-shaxsda -yappan: boryappan (boryapman), ketyappan (ketyapman)",
        "so'z oxirida q → g': bulog' (buloq), o'rtog' (o'rtoq)",
        "tushum va qaratqich kelishigi -ni, -ti, -di: oshti mazasi (oshning mazasi)",
        "Andijon atrofida (Saroy): ekki (ikki)",
        "adabiy til morfologiyasiga eng yaqin shevalar — so'zlarning ko'pi adabiy tildagidek"],
      lugat: [["aya", "ona (Farg'ona)"], ["buvi", "ona (Farg'onada; Toshkentda — buvi)"], ["opoqi, katta ota", "bobo (Farg'ona)"], ["shoti", "narvon"], ["chorsi", "belbog' (Andijon)"],
        ["oshna", "ulfat, birga ovqatlanadigan do'st (Farg'ona, Marg'ilon)"], ["ekki", "ikki (Andijon, Saroy)"], ["ul", "o'g'il (vodiy qipchoq qishloqlarida)"]],
      namuna: [["Man maktabga boryappan.", "Men maktabga boryapman."], ["Ayam uyda.", "Onam uyda."], ["Oshti mazasi zo'r.", "Oshning mazasi zo'r."]],
      iz: [["\\b[a-z']{3,}yappan\\b", 3], ["\\b(ekki|chorsi|opoqi)\\b", 2], ["\\b(aya|ayam|ayang|ayasi|shoti)\\b", 1]] },

    { id: "namangan", nom: "Namangan shevasi", qisqa: "Namangan", lahja: "qarluq", hudud: "Namangan shahri, Uychi, Chortoq va atrofi",
      belgi: [
        "hozirgi zamon davom fe'li -ut: kelutti (kelyapti), keluttiman (kelyapman), borutti (boryapti); bo'lishsizi: kelmuttiman (kelmayapman)",
        "Uychida -vat shakli ham uchraydi",
        "tushum kelishigi oldingi undoshga moslashadi: tuzzi (tuzni), oshshi (oshni), qushshi (qushni)",
        "uyg'ur tiliga yaqin belgilar bor (unlilarning torayishi — umlaut)"],
      lugat: [["acha", "ona"], ["abacha", "singil (Namangan, Uychi)"], ["opoq dada", "bobo"], ["patinjon", "pomidor"], ["olvoli, chiya", "olcha"], ["shoti", "narvon"]],
      namuna: [["Man keluttiman.", "Men kelyapman."], ["U kelutti.", "U kelyapti."], ["Man kelmuttiman.", "Men kelmayapman."]],
      iz: [["\\b(kel|bor|qil|yur|ket|ber|ol|chiq|tur|o'qi|yoz|ishl|ayt|ko'r|bil|yot|de|ye|ich)(m)?utt?i(man|san|miz|siz|lar)?\\b", 3], ["\\b(abacha|patinjon|olvoli)\\b", 2], ["\\b(acha|acham|achasi)\\b", 1]] },

    { id: "samarqand", nom: "Samarqand – Buxoro shevalari", qisqa: "Samarqand–Buxoro", lahja: "qarluq", hudud: "Samarqand, Buxoro, Karmana (Navoiy), Qarshi, Shahrisabz, Kitob shahar shevalari; Xo'jand (Tojikiston). Tojik tilining ta'siri kuchli, ko'pchilik ikki tilli.",
      belgi: [
        "hozirgi zamon davom fe'li -op: kelopti (kelyapti), boropman (boryapman)",
        "sifatdosh -tugon: boratugon (boradigan)",
        "f tovushi saqlanadi: hafta, qalamfur (Toshkent va Farg'onada f → p)",
        "jo'nalish (-ga) va o'rin-payt (-da) kelishiklari almashib qo'llanadi",
        "-ibdi → -ipti: kelipti (kelibdi)",
        "tojikcha so'zlar ko'p: hamsoya, jo'ra, bachcha, kalon"],
      lugat: [["mayak", "tuxum (Samarqand)"], ["morcha", "chumoli"], ["qalamfur", "qalampir"], ["kadi", "qovoq"], ["hamsoya", "qo'shni"], ["jo'ra", "do'st, o'rtoq"],
        ["checha, yanga", "kelinoyi (akaning xotini)"], ["bachcha", "bola (Buxoro)"], ["duxtar", "qiz (Buxoro)"], ["pisar", "yigit (Buxoro)"], ["kayvoni", "yoshi ulug', to'y-marosimni boshqaradigan ayol (Buxoro)"],
        ["jurg'ot", "qatiq (Buxoro)"], ["chakka", "suzma (Buxoro)"], ["xomo'shak", "chivin (Buxoro)"], ["ximich", "xivich"], ["hashsha", "baribir, har qanday holatda"],
        ["biyi", "ona (Urgut)"], ["aka", "yoshi katta har qanday yaqin qarindosh erkak (faqat tug'ishgan aka emas)"]],
      namuna: [["Man bozorga boropman.", "Men bozorga boryapman."], ["Jo'ram kelopti.", "Do'stim kelyapti."], ["Hamsoyamiz mayak olib keldi.", "Qo'shnimiz tuxum olib keldi."]],
      iz: [["\\b[a-z']{3,}op(man|san|ti|miz|siz|tilar|sizlar)\\b", 3], ["\\b(mayak|morcha|qalamfur|kadi|bachcha|jurg'ot|xomo'shak|boratugon)\\b", 2], ["\\b(hamsoya|hamsoyam|hamsoyamiz|jo'ra|jo'ram)\\b", 1]] },

    { id: "qipchoq", nom: "Qipchoq («j»-lovchi) shevalar", qisqa: "Qipchoq — Jizzax, Qashqadaryo, Surxondaryo", lahja: "qipchoq",
      hudud: "Jizzax va Sirdaryo qishloqlari, Samarqand viloyati (Bulung'ur, G'allaorol), Qashqadaryo (Qamashi, Yakkabog', Chiroqchi, Dehqonobod), Surxondaryo (Sherobod, Boysun, Sho'rchi, Jarqo'rg'on, Qumqo'rg'on), Ohangaron vodiysi, Shimoliy Xorazm, Qoraqalpog'iston",
      belgi: [
        "so'z boshida y → j: jo'q (yo'q), jer (yer), jo'l (yo'l), jur (yur), juz (yuz), jaxshi (yaxshi), jomon (yomon)",
        "g' → v, q → v: tov (tog'), sov (sog'), bo'yov (bo'yoq)",
        "so'z oxirida k, q tushadi: sari (sariq), quru (quruq), kichchi (kichik)",
        "g → y: tiydi (tegdi), jiyin (yig'in)",
        "f → p, x → q: payda (foyda), parzan (farzand), tuqum (tuxum), qola (xola)",
        "«a»-lash: ata (ota), bala (bola), bar (bor), kempir (kampir), chal (chol)",
        "hozirgi zamon davom fe'li -yatir, -jatir: kelyatir (kelyapti), barajatir (boryapti); shahar ta'sirida -yapti ham ishlatiladi",
        "olmoshlar: mag'an (menga), sag'an (senga), ug'an (unga)",
        "tushum kelishigi -ni, -di, -ti: tovdi (tog'ni), atti (otni); ko'plik -lar, -nar, -dar, -tar",
        "unlilar uyg'unligi: uyumuz (uyimiz), kelgen (kelgan), bergen (bergan)"],
      lugat: [["ena", "ona"], ["momo, moma", "buvi"], ["ul", "o'g'il"], ["ulim", "o'g'lim"], ["jezda", "pochcha"], ["tuvishqan, ag'ayni", "qarindosh"], ["qonshi", "qo'shni"], ["hamsoya", "qo'shni"], ["oshna, jo'ra", "do'st"],
        ["ne, ni", "nima"], ["manglay", "peshona"], ["bavir", "jigar"], ["qalpoq", "do'ppi"], ["o'tirik", "yolg'on"], ["jir", "yog' (Qamashi)"], ["kirpi", "tipratikon"], ["inak", "sigir"], ["bo'zav", "buzoq"],
        ["chakki", "suzma (Qashqadaryo, Surxondaryo)"], ["xomishak", "chivin (Qashqadaryo, Surxondaryo)"], ["hashsha", "baribir"], ["havon", "ixtiyor, erk"], ["varsaqi", "sergap, vaysaqi (Surxondaryo)"], ["kalon", "katta (Surxondaryo)"],
        ["sori", "sariq"], ["kichchi", "kichik"], ["tog'i", "tag'in, yana"], ["atay", "atayin"]],
      namuna: [["Jo'q, men barmadim.", "Yo'q, men bormadim."], ["Enam uyda.", "Onam uyda."], ["Mag'an kitap ber.", "Menga kitob ber."], ["Ulim kelyatir.", "O'g'lim kelyapti."], ["Bu jaxshi bala.", "Bu yaxshi bola."]],
      iz: [["\\b(mag'an|sag'an|ug'an|og'an)\\b", 3], ["\\b(jo'q|jaxshi|jaman|jomon|jer|jerda|jerga|jo'l|juz|jigit)\\b", 2], ["\\b[a-z']{3,}jatir(man|san|miz|siz)?\\b", 3], ["\\b(?!gal)[a-z']{3,}yatir(man|san|miz|siz)?\\b", 2],
        ["\\b(ena|enam|enang|enasi|ulim|tov|tovda|tovga|bala|balam|ata|atam|kempir|qonshi|qo'nshi|manglay|o'tirik|chakki)\\b", 1]] },

    { id: "xorazm", nom: "Xorazm (o'g'uz) shevalari", qisqa: "Xorazm", lahja: "oguz", hudud: "Urganch, Xiva, Xonqa, Hazorasp, Qo'shko'pir, Shovot, Yangiariq, Bog'ot; To'rtko'l (Qoraqalpog'iston); Toshhovuz (Turkmaniston)",
      belgi: [
        "so'z boshida k → g, t → d: gal (kel), galdi (keldi), garak (kerak), gul- (kul-), gez- (kez-), dil (til), dish (tish), dog' (tog'), demir (temir)",
        "cho'ziq unli ma'no farqlaydi: at (hayvon) — a:t (ism)",
        "jo'nalish kelishigi -a, -ya, -na: uya (uyga), gullara (gullarga), alina (qo'liga); qaratqich -ing",
        "hozirgi zamon davom fe'li -yatir: galyatir (kelyapti), galyatirman (kelyapman)",
        "kelasi zamon -ajak, -jak: galajak (keladi), barajaq (boradi)",
        "istak: -ali — galali (kelaylik)",
        "bo'l- fe'lida b tushadi: o'ladi (bo'ladi)",
        "olmoshlar: man (men), san (sen)"],
      lugat: [["ene", "ona"], ["aka", "ota, dada"], ["oqtiq", "nabira"], ["yashulli", "oqsoqol; rahbar"], ["o'ba", "qishloq, mahalla"],
        ["yimirta, yumurta", "tuxum"], ["gashir", "sabzi"], ["burunch", "guruch"], ["pishik", "mushuk"], ["secha", "chumchuq"], ["qarinja", "chumoli"], ["gechchi", "echki"], ["inak", "sigir"], ["kirpi", "tipratikon"], ["quv", "oqqush"], ["qumri", "musicha"],
        ["zangi", "narvon"], ["arja", "sandiq"], ["bichqi", "arra"], ["gali", "gilam"], ["so'qi", "o'g'ir (keli)"], ["chalbir", "shim"], ["qo'lliq", "qo'lqop"], ["birt", "mo'ylov"], ["angak", "chakak"],
        ["arna", "kanal, anhor"], ["yap", "ariq"], ["atiz", "ekin maydoni, dala"], ["zambariq", "qo'ziqorin"],
        ["ulli", "katta"], ["genje", "kichik, kenja"], ["alis", "uzoq"], ["suji", "shirin"], ["aji", "achchiq"], ["arig'", "toza"], ["assig'", "foyda"], ["sari", "sariq"], ["varsaqi", "sergap"],
        ["nichik", "qanday"], ["hova", "ha"], ["ina", "mana"], ["yanqi", "boyagi"], ["axsham", "kecha (o'tgan kun)"], ["biltir", "o'tgan yili"], ["pitta", "biroz"], ["yitti", "juda"],
        ["arqayin", "bemalol, xotirjam"], ["paraxat", "tinch"], ["yag'day", "ahvol, sharoit"], ["do'nmak", "orqaga qaytmoq"], ["ushimak", "sovqotmoq"], ["istemak", "qidirmoq"]],
      namuna: [["Man galyatirman.", "Men kelyapman."], ["Pishik galdi.", "Mushuk keldi."], ["Nichiksiz, yaxshimisiz?", "Qandaysiz, yaxshimisiz?"], ["Zangi garak.", "Narvon kerak."], ["Axsham galdik.", "Kecha keldik."]],
      iz: [["\\bgal(di|dim|ding|dik|ing|inglar|asan|aman|adi|amiz|ib|sin|madi|gan|ali|yatir[a-z]*|ajak[a-z]*)\\b", 3],
        ["\\b(garak|nichik[a-z]*|hova|novvi|shatti|pishik|yimirta|yumurta|gashir|zangi|ulli|burunch|secha|biltir|pitta|yanqi|axsham|yashulli|qarinja)\\b", 2], ["\\b(ene|enem|eneng|enesi)\\b", 1]] },

    { id: "shimoliy", nom: "Shimoliy o'zbek shevalari", qisqa: "Turkiston–Sayram", lahja: "qarluq", hudud: "Turkiston, Chimkent, Sayram; Iqon, Qorabuloq, Mankent, Qarnoq (Janubiy Qozog'iston)",
      belgi: [
        "Sayram–Chimkent: tushum kelishigi -ti; hozirgi zamon davom fe'li Toshkentdagidek -vot (kevotti); istak: keliyluk (kelaylik)",
        "Iqon–Qorabuloq: o'g'uz unsurlari bor (so'z boshida k → g); hozirgi zamon davom fe'li -aut: barautman (boryapman)",
        "qozoq tilining ta'siri seziladi"],
      lugat: [["chepchek", "chumoli (Iqon, Sayram)"], ["uviz", "og'iz suti (Turkiston)"]],
      namuna: [["Keliyluk.", "Kelaylik."], ["Man barautman.", "Men boryapman."]],
      iz: [["\\b(chepchek|keliyluk|keliylik|barautman)\\b", 3]] }
  ]
};

(function () {
  "use strict";
  if (window.KuviSheva) return;
  var D = window.KUVI_SHEVALAR, LS = "kuvi-ai.sheva";
  function ol(id) { for (var i = 0; i < D.sheva.length; i++) if (D.sheva[i].id === id) return D.sheva[i]; return null; }
  function lahja(id) { for (var i = 0; i < D.lahja.length; i++) if (D.lahja[i].id === id) return D.lahja[i]; return null; }
  function royxat() { return D.sheva.map(function (s) { return { id: s.id, nom: s.nom, qisqa: s.qisqa, lahja: s.lahja, hudud: s.hudud }; }); }
  // foydalanuvchi tanlagan sheva ("" — adabiy til). tanlov("xorazm") — saqlaydi
  function tanlov(id) {
    if (id !== undefined) { id = ol(id) ? id : ""; try { if (id) localStorage.setItem(LS, id); else localStorage.removeItem(LS); } catch (e) {} return id; }
    var v = ""; try { v = localStorage.getItem(LS) || ""; } catch (e) {}
    return ol(v) ? v : "";
  }
  function norm(s) { return String(s || "").toLowerCase().replace(/[‘’ʻʼ`´]/g, "'"); }
  var IZ = null;
  function izlar() {
    if (IZ) return IZ;
    IZ = D.sheva.map(function (s) { return { id: s.id, r: (s.iz || []).map(function (x) { return [new RegExp(x[0], "g"), x[1]]; }) }; });
    return IZ;
  }
  // matn qaysi shevada yozilgan — belgilar bo'yicha taxmin ("" — aniqlanmadi yoki adabiy til)
  function aniqla(matn) {
    var t = norm(matn); if (t.length < 4) return "";
    var best = "", bv = 0, teng = false;
    izlar().forEach(function (s) {
      var v = 0;
      s.r.forEach(function (x) { x[0].lastIndex = 0; var m = t.match(x[0]); if (m) v += x[1] * Math.min(m.length, 3); });
      if (v > bv) { bv = v; best = s.id; teng = false; } else if (v && v === bv) teng = true;
    });
    return bv >= 3 && !teng ? best : "";
  }
  function juft(a, n) { return a.slice(0, n || 200).map(function (x) { return x[0] + " = " + x[1]; }).join("; "); }
  function paket(s, lugN) {
    var p = ["### " + s.nom + " (" + s.hudud + ")", "Belgilari:"];
    s.belgi.forEach(function (b) { p.push("- " + b); });
    if (s.lugat.length) p.push("Lug'at (sheva = adabiy): " + juft(s.lugat, lugN) + ".");
    if (s.namuna.length) p.push("Namuna: " + s.namuna.map(function (x) { return "«" + x[0] + "» = «" + x[1] + "»"; }).join("; ") + ".");
    return p.join("\n");
  }
  var HURMAT = "Sheva — xato emas, tilning boyligi: uni tuzatma, masxara qilma, karikatura qilma.";
  // har doim qo'shiladigan qisqa qoida — Kuvi shevada yozilgan savolni to'g'ri tushunsin
  function tushun() {
    return "## O'zbek shevalari\nO'quvchi o'z shevasida yozishi yoki gapirishi mumkin: Toshkent (kevotti, opke, borvomman), Namangan (kelutti), Andijon–Farg'ona (boryappan), " +
      "Samarqand–Buxoro (kelopti, boropman, mayak — tuxum), qipchoq — «j»-lovchi (jo'q, jaxshi, mag'an, kelyatir, ena — ona), Xorazm (galdi, garak, nichik — qanday, yimirta — tuxum, pishik — mushuk). " +
      "Bunday gapning ma'nosini to'g'ri tushunib javob ber. " + HURMAT + " Sheva so'zining ma'nosini aniq bilmasang — to'qima, o'quvchidan so'ra.";
  }
  // o'quvchi shu shevada yozayotgani aniqlanganda — tushunish uchun yordam
  function yordam(id) {
    var s = ol(id); if (!s) return "";
    return "## Sheva yordami\nO'quvchining yozuvida " + s.nom + " belgilari bor. Uni to'g'ri tushunish uchun:\n" + paket(s, 40) +
      "\nJavobni tushunarli adabiy tilda ber; iliqlik uchun shu shevaning 1–2 so'zini (faqat yuqoridagi ro'yxatdan) qo'shishing mumkin. " + HURMAT;
  }
  // foydalanuvchi shu shevada gapirishni so'raganda
  function gapir(id) {
    var s = ol(id); if (!s) return "";
    return "## Sheva: " + s.nom + "\nFoydalanuvchi sendan shu shevada gapirishni so'radi. Qoidalar:\n" +
      "1. Salomlashish, dalda, izoh va oddiy gaplarda shu sheva shakllarini tabiiy ishlat (quyidagi belgilar va lug'at asosida).\n" +
      "2. Faqat quyida berilgan va o'zing ANIQ biladigan sheva shakllarini ishlat — sheva so'zini o'zingdan to'qima; ishonching komil bo'lmasa, adabiy shaklni qoldir.\n" +
      "3. Matematik va ilmiy atamalar, formulalar, sonlar, ta'rif va qoidalar adabiy tilda, aniq qolsin — shevaga o'girilmaydi.\n" +
      "4. Test, nazorat ishi, dars rejasi, konspekt va boshqa rasmiy matnlarni adabiy tilda yoz.\n" +
      "5. " + HURMAT + " Foydalanuvchi adabiy tilda javob so'rasa — darhol adabiy tilga o't.\n" + paket(s, 60);
  }
  // «Shevashunos» rejimi uchun — barcha lahja va shevalar bo'yicha to'liq bilim
  function hammasi() {
    var p = ["## O'zbek tilining lahja va shevalari (bilim bazasi)", "O'zbek tili uch lahjadan tarkib topgan:"];
    D.lahja.forEach(function (l) { p.push("**" + l.nom + "** — " + l.hudud + " Belgilari: " + l.belgi.join("; ") + "."); });
    p.push("Hududiy shevalar:");
    D.sheva.forEach(function (s) { p.push(paket(s, 80)); });
    return p.join("\n");
  }
  // so'zni barcha shevalar lug'atidan izlash (sheva so'zi yoki adabiy ma'nosi bo'yicha) -> [{sheva, soz, mano}]
  function izla(q) {
    q = norm(q).trim(); var o = []; if (q.length < 2) return o;
    D.sheva.forEach(function (s) { s.lugat.forEach(function (x) { if (norm(x[0]).indexOf(q) >= 0 || norm(x[1]).indexOf(q) >= 0) o.push({ sheva: s.qisqa, soz: x[0], mano: x[1] }); }); });
    return o;
  }
  window.KuviSheva = { v: D.v, royxat: royxat, ol: ol, lahja: lahja, lahjalar: function () { return D.lahja.slice(); }, tanlov: tanlov, aniqla: aniqla, tushun: tushun, yordam: yordam, gapir: gapir, hammasi: hammasi, izla: izla };
})();
