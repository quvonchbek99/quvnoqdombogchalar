/*! Kuvonch Academy — laboratoriya ma'lumotlari (ka-lab-data.js)
 *  KA_LAB.F[<fan>] = { j: jihozlar, k: kattaliklar, l: laboratoriyalar (ka-lab.js), h: qo'shimcha sahifalar }
 *  j: [belgi, nomi, nima uchun, yo'q bo'lsa o'rniga, mavzu kaliti (RegExp matni; "*" — fanning har darsida)]
 *  k: [nomi, belgisi, birligi, formula yoki qiymat, o'lchash asbobi, mavzu kaliti]
 *  l: [laboratoriya id, mavzu kaliti]
 *  Mavzu kaliti kichik harfda, tutuq belgisi ' ko'rinishida solishtiriladi. ES5. */
(function () {
  "use strict";
  var F = {};
  F.matematika = {
    j: [
      ["📏", "Chizg'ich", "Kesma chizish va uzunlikni o'lchash", "Qog'ozga chizilgan santimetrli tasma", "*"],
      ["📐", "Go'niya (30°, 60°, 90° va 45°)", "To'g'ri burchak va parallel chiziq chizish", "Ikki marta buklangan qog'oz burchagi", "burchak|geometr|uchburchak|to'rtburchak|parallel|perpendikul|planimetr"],
      ["🌓", "Transportir", "Burchakni gradusda o'lchash", "Telefondagi burchak o'lchagich", "burchak|trigonometr|sinus|kosinus|radian|aylana|ko'pburchak"],
      ["⭕", "Sirkul", "Aylana va yoy chizish, kesmani ko'chirish", "Ip va qalam", "aylana|doira|yoy|vektor|yasash|shar|silindr|konus"],
      ["🟦", "Katakli daftar", "Grafik va jadval chizish", "Chizg'ich bilan chizilgan katak", "funksiya|grafik|parabola|koordinata|tengsizlik|hosila|integral|chiziqli"],
      ["🧮", "Kalkulyator", "Hisobni tekshirish, ildiz va logarifm topish", "Telefon kalkulyatori", "logarifm|daraja|ildiz|foiz|trigonometr|hosila|integral|statistik|progress"],
      ["🎲", "Tanga va o'yin kubigi", "Tasodifiy hodisa tajribasi", "Raqam yozilgan 6 ta qog'oz", "ehtimol|statistik|kombinator|tasodif"],
      ["🧊", "Geometrik jismlar to'plami", "Yuza va hajmni ko'rib tushunish", "Qutilar, banka, qog'ozdan yasalgan konus", "hajm|prizma|piramida|silindr|konus|shar|stereometr|ko'pyoq|kub"]
    ],
    k: [
      ["Uzunlik", "a, b, l", "m (cm, mm, km)", "1 m = 100 cm", "Chizg'ich, ruletka", "kesma|uzunlik|perimetr|masofa|vektor|geometr|aylana"],
      ["Yuza", "S", "m² (cm², ga)", "to'g'ri to'rtburchak: S = a · b", "Chizg'ich va hisob", "yuza|uchburchak|to'rtburchak|doira|sirt|integral|planimetr|geometr"],
      ["Hajm", "V", "m³ (cm³, l)", "parallelepiped: V = a · b · c", "Menzurka, chizg'ich", "hajm|prizma|piramida|silindr|konus|shar|stereometr|kub"],
      ["Burchak", "α, β", "° yoki rad", "180° = π rad", "Transportir", "burchak|trigonometr|sinus|kosinus|radian|uchburchak|geometr"],
      ["Funksiya qiymati", "y = f(x)", "—", "har x ga bitta y", "Grafik", "funksiya|grafik|parabola|hosila|integral|limit|logarifm|ko'rsatkich"],
      ["Foiz", "p", "%", "1% = 1/100", "Kalkulyator", "foiz|nisbat|proporsiya|ulush"],
      ["Ehtimollik", "P(A)", "0 dan 1 gacha", "P(A) = m / n", "Tajriba va hisob", "ehtimol|kombinator|tasodif|statistik"]
    ],
    l: [["kvadrat", "funksiya|grafik|parabola|kvadrat|tenglama|hosila"], ["zar", "ehtimol|statistik|kombinator|tasodif"], ["jism", "hajm|prizma|piramida|silindr|konus|kub|stereometr"], ["foiz", "foiz|progress|ko'rsatkich"]],
    h: [["tarozi.html", "⚖️ Tarozi laboratoriyasi"], ["desmos.html", "📈 Grafik chizish"], ["kamera-olchov.html", "📷 Kamera bilan o'lchash"], ["daraja-log.html", "√ Daraja va logarifm"]]
  };
  F.fizika = {
    j: [
      ["📏", "Chizg'ich va o'lchov tasmasi", "Uzunlik, siljish va cho'zilishni o'lchash", "Santimetrli qog'oz tasma", "*"],
      ["⏱️", "Sekundomer", "Vaqt oralig'ini o'lchash", "Telefon sekundomeri", "harakat|tezlik|tezlanish|tebranish|mayatnik|tushish|vaqt|to'lqin|quvvat"],
      ["⚖️", "Tarozi va toshlar", "Massani o'lchash", "Oshxona tarozisi", "massa|zichlik|issiqlik miqdor|impuls|arximed"],
      ["🪝", "Dinamometr", "Kuchni o'lchash", "Belgilangan rezina yoki prujina", "kuch|og'irlik|ishqalan|guk|elastik|arximed|dinamika|nyuton|richag"],
      ["🧪", "Menzurka", "Suyuqlik va jism hajmini o'lchash", "Millilitrli bolalar idishi", "hajm|zichlik|arximed|suyuqlik|issiqlik miqdor"],
      ["🌡️", "Termometr", "Temperaturani o'lchash", "Xona yoki suv termometri (simobli emas)", "temperatura|issiqlik|bug'lan|erish|qaynash|energiya almash|ideal gaz|termodinam"],
      ["🔩", "Prujina va yuklar to'plami", "Guk qonuni va tebranishni kuzatish", "Rezina va bir xil tangalar", "guk|elastik|prujina|tebranish|deformat"],
      ["🧵", "Ip va yukcha (mayatnik)", "Tebranish davrini topish", "Ipga bog'langan gayka", "mayatnik|tebranish|erkin tushish"],
      ["🔋", "Tok manbai (batareya, 4,5 V gacha)", "Zanjirga xavfsiz tok berish", "Ikki-uchta 1,5 V batareyka", "tok|zanjir|qarshilik|elektr|om qonun|kuchlanish|elektromagnit"],
      ["🔌", "Ampermetr", "Tok kuchini o'lchash, ketma-ket ulanadi", "Multimetr", "tok kuch|om qonun|zanjir|qarshilik|ketma-ket|parallel|quvvat"],
      ["🔎", "Voltmetr", "Kuchlanishni o'lchash, parallel ulanadi", "Multimetr", "kuchlanish|om qonun|zanjir|qarshilik|ketma-ket|parallel|quvvat"],
      ["🎚️", "Reostat va rezistorlar", "Qarshilikni o'zgartirish", "Oddiy qalam grafiti", "reostat|qarshilik|om qonun|ketma-ket|parallel"],
      ["💡", "Lampochka, kalit va simlar", "Zanjir yig'ish", "Cho'ntak fonari qismlari", "zanjir|tok|lampa|elektr|kalit"],
      ["🧲", "Magnit va kompas", "Magnit maydonni aniqlash", "Muzlatgich magniti, telefon kompasi", "magnit|induksiya|elektromagnit|dvigatel|generator"],
      ["🪄", "Ebonit yoki shisha tayoqcha, mato", "Elektrlanishni ko'rsatish", "Plastmassa taroq va jun mato", "elektrlan|zaryad|kulon|elektroskop"],
      ["🔍", "Linzalar va ekran", "Tasvir hosil qilish", "Lupa va oq qog'oz", "linza|optik|ko'z|fokus|sinish"],
      ["🪞", "Yassi ko'zgu va fonar", "Yorug'lik qaytishini kuzatish", "Oddiy oyna va telefon chirog'i", "ko'zgu|qaytish|yorug'lik|soya|tutilish"],
      ["🌈", "Uchburchak prizma", "Oq nurni ranglarga ajratish", "Suvli stakan yoki CD disk", "prizma|spektr|dispersiya|rang"],
      ["🛞", "Richag va bloklar", "Kuchdan yutishni ko'rsatish", "Chizg'ich va qalam", "richag|blok|moment|muvozanat|qiya tekislik|foydali ish"],
      ["🎈", "Shprits va manometr", "Gaz bosimini o'rganish", "Ignasiz shprits", "bosim|gaz|paskal|boyl|izoterm|atmosfera"],
      ["🔔", "Kamerton", "Tovush manbasini ko'rsatish", "Stol chetidagi chizg'ich", "tovush|to'lqin|rezonans|tebranish"]
    ],
    k: [
      ["Yo'l (uzunlik)", "s, l", "m", "s = υ · t", "Chizg'ich, ruletka", "yo'l|harakat|uzunlik|o'lchash|kattalik|kinemat"],
      ["Vaqt", "t", "s", "1 soat = 3600 s", "Sekundomer", "vaqt|harakat|davr|o'lchash|kattalik"],
      ["Tezlik", "υ", "m/s", "υ = s / t", "Spidometr", "tezlik|harakat|kinemat|impuls"],
      ["Tezlanish", "a", "m/s²", "a = (υ − υ₀) / t", "Akselerometr", "tezlanish|notekis|nyuton|erkin tushish|dinamika"],
      ["Massa", "m", "kg", "m = ρ · V", "Tarozi", "massa|zichlik|nyuton|impuls|kattalik"],
      ["Zichlik", "ρ", "kg/m³", "ρ = m / V; suv: 1000", "Areometr", "zichlik|arximed|suzish"],
      ["Kuch", "F", "N (nyuton)", "F = m · a", "Dinamometr", "kuch|nyuton|og'irlik|ishqalan|guk|dinamika|arximed"],
      ["Bosim", "p", "Pa (paskal)", "p = F / S; suyuqlikda p = ρgh", "Manometr, barometr", "bosim|paskal|atmosfera|gaz qonun|ideal gaz"],
      ["Kuch momenti", "M", "N·m", "M = F · l", "Dinamometr va chizg'ich", "moment|richag|blok|muvozanat"],
      ["Impuls", "p", "kg·m/s", "p = m · υ", "Hisob bilan", "impuls|to'qnash|reaktiv"],
      ["Ish va energiya", "A, E", "J (joul)", "A = F · s; E = mυ²/2; E = mgh", "Hisob bilan", "ish|energiya|quvvat"],
      ["Quvvat", "N, P", "W (vatt)", "N = A / t; tokda P = U · I", "Vattmetr", "quvvat|tokning ishi"],
      ["Temperatura", "t, T", "°C, K", "T = t + 273", "Termometr", "temperatura|issiqlik|gaz|termodinam|molekulyar"],
      ["Issiqlik miqdori", "Q", "J", "Q = c · m · Δt", "Kalorimetr", "issiqlik|ichki energiya|yonilg'i|bug'lan|erish"],
      ["Modda miqdori", "ν", "mol", "ν = m / M = N / Nₐ", "Hisob bilan", "modda miqdor|molekulyar|avogadro|mol "],
      ["Elektr zaryad", "q", "C (kulon)", "q = I · t", "Elektrometr", "zaryad|kulon|elektrlan|elektroliz"],
      ["Tok kuchi", "I", "A (amper)", "I = q / t = U / R", "Ampermetr", "tok|om qonun|zanjir|qarshilik"],
      ["Kuchlanish", "U", "V (volt)", "U = A / q = I · R", "Voltmetr", "kuchlanish|om qonun|zanjir|qarshilik|tok manba"],
      ["Qarshilik", "R", "Ω (om)", "R = U / I = ρl / S", "Ommetr", "qarshilik|om qonun|reostat|o'tkazgich"],
      ["Elektr sig'im", "C", "F (farad)", "C = q / U", "Sig'im o'lchagich", "sig'im|kondensator"],
      ["Magnit induksiya", "B", "T (tesla)", "B = F / (I · l)", "Teslametr", "magnit|induksiya|amper kuch|lorens"],
      ["Chastota va davr", "ν, T", "Hz; s", "ν = 1 / T", "Sekundomer, chastotomer", "tebranish|to'lqin|chastota|davr|tovush|o'zgaruvchan tok"],
      ["Optik kuch", "D", "dptr", "D = 1 / F", "Dioptrimetr", "linza|optik|ko'z"]
    ],
    l: [["om", "tok|om qonun|zanjir|qarshilik|kuchlanish|elektr"], ["ulash", "ketma-ket|parallel|zanjir|qarshilik"], ["arximed", "arximed|zichlik|suzish|suyuqlik"], ["mayatnik", "mayatnik|tebranish|erkin tushish|davr"], ["linza", "linza|optik|ko'z|fokus"], ["issiqlik", "issiqlik|ichki energiya|temperatura"], ["holat", "holat|erish|bug'lan|molekula|diffuziya"], ["tovush", "tovush|to'lqin|chastota"]],
    h: [["fizika.html", "⚛️ Fizika laboratoriyasi: birliklar, qonunlar, tajribalar"], ["tarozi.html", "⚖️ Tarozi"], ["zambarak.html", "🎯 Zambarak: otilgan jism"], ["kuprik.html", "🌉 Ko'prik"], ["raketa.html", "🚀 Raketa"]]
  };
  F.kimyo = {
    j: [
      ["🥽", "Himoya ko'zoynagi, xalat, qo'lqop", "Ko'z, kiyim va qo'lni himoya qilish", "O'rnini bosadigan narsa yo'q, busiz tajriba qilinmaydi", "*"],
      ["🧪", "Probirka va shtativ", "Oz miqdordagi moddalar bilan reaksiya o'tkazish", "Shaffof kichik shisha idish", "reaksiya|kislota|asos|tuz|oksid|metall|ion|xossa|laborator|galogen|gidroliz"],
      ["⚗️", "Kolba (konussimon)", "Eritma tayyorlash va titrlash", "Shisha banka", "eritma|titrlash|konsentrat|olinishi|kislota"],
      ["🥛", "Kimyoviy stakan", "Eritish va aralashtirish", "Shisha stakan (keyin ovqatga ishlatilmaydi)", "eritma|aralashma|suv|tuz|erish"],
      ["📏", "O'lchov silindri", "Suyuqlik hajmini o'lchash", "Ignasiz shprits", "hajm|eritma|konsentrat|molyar hajm|gaz"],
      ["⚖️", "Laboratoriya tarozisi", "Modda massasini aniq o'lchash", "Oshxona elektron tarozisi", "massa|mol|eritma|tenglama|ekvivalent|hisob"],
      ["🔥", "Spirt lampasi", "Isitish (faqat o'qituvchi yoqadi)", "Issiq suv hammomi", "yonish|isitish|olinishi|parchalan|termik|kislorod"],
      ["🎨", "Indikatorlar: lakmus, fenolftalein", "Kislota va ishqorni aniqlash", "Qizil karam suvi", "kislota|asos|ishqor|ph|neytral|gidroliz|dissotsi|suv"],
      ["🧻", "Voronka va filtr qog'oz", "Aralashmani ajratish", "Paxta yoki salfetka", "aralashma|filtr|tozalash|cho'kma|ajratish"],
      ["💧", "Tomizgich (pipetka)", "Eritmani tomchilab qo'shish", "Dori tomizgichi", "titrlash|neytral|ion|sifat reaksiya|kislota"],
      ["🧊", "Molekula modellari (shar-sterjen)", "Bog' va fazoviy tuzilishni ko'rsatish", "Plastilin va gugurt cho'pi", "bog'|molekula|tuzilish|izomer|alkan|alken|alkin|organik|atom|kristall"],
      ["📋", "Davriy jadval", "Element massasi, valentligi va guruhini topish", "Telefondagi davriy jadval", "element|davriy|atom|valent|formula|guruh|mol"],
      ["💨", "Gaz yig'ish naychasi", "Hosil bo'lgan gazni yig'ish", "Rezina naycha va suvli idish", "gaz|kislorod|vodorod|ammiak|karbonat|uglerod oksid"]
    ],
    k: [
      ["Modda miqdori", "n (ν)", "mol", "n = m / M", "Hisob bilan", "mol|modda miqdor|tenglama|hisob"],
      ["Massa", "m", "g", "m = n · M", "Tarozi", "massa|mol|eritma|tenglama|hisob"],
      ["Molyar massa", "M", "g/mol", "suv: 2·1 + 16 = 18", "Davriy jadval", "molyar massa|molekulyar massa|mol|formula"],
      ["Gaz hajmi (n.sh.)", "V", "l", "V = 22,4 · n", "O'lchov silindri", "gaz|molyar hajm|hajm"],
      ["Avogadro soni", "Nₐ", "1/mol", "6,02 · 10²³", "O'zgarmas son", "mol|avogadro|molekula"],
      ["Massa ulushi", "w", "%", "w = m(modda) / m(eritma) · 100%", "Tarozi", "ulush|eritma|foiz|aralashma"],
      ["Molyar konsentratsiya", "C", "mol/l", "C = n / V", "Tarozi va o'lchov kolbasi", "konsentrat|eritma|molyar"],
      ["Muhit ko'rsatkichi", "pH", "0–14", "7 — neytral, kichigi — kislotali", "Indikator, pH-metr", "ph|kislota|asos|ishqor|gidroliz|neytral|dissotsi"],
      ["Oksidlanish darajasi", "+n, −n", "—", "birikmada yig'indisi 0", "Hisob bilan", "oksidlanish|qaytaril|elektroliz"],
      ["Valentlik", "I–VIII", "—", "H — I, O — II", "Davriy jadval", "valent|formula|bog'"],
      ["Reaksiya tezligi", "υ", "mol/(l·s)", "υ = ΔC / Δt", "Sekundomer", "tezlig|muvozanat|kataliz"],
      ["Issiqlik effekti", "Q", "kJ", "+Q — issiqlik chiqadi", "Kalorimetr", "yonish|issiqlik|ekzoterm|endoterm|yoqilg'i"]
    ],
    l: [["ph", "kislota|asos|ishqor|ph|neytral|gidroliz|dissotsi|suv"], ["titr", "neytral|titrlash|kislota|asos|konsentrat"], ["metall", "metall|aktivlik|vodorod|kislota|elektrokimyo"], ["mol", "mol|massa|formula|modda miqdor|tenglama|hisob"], ["holat", "agregat|holat|suv"]],
    h: [["aralashma.html", "🧪 Aralashmalar o'yini"]]
  };
  F.biologiya = {
    j: [
      ["🔬", "Mikroskop", "Hujayra va to'qimalarni ko'rish", "Kattalashtiruvchi lupa yoki tayyor mikrofoto", "mikroskop|hujayra|to'qima|bakteriya|zamburug'|qon|sodda|protokt|bo'linish"],
      ["🔍", "Lupa", "Barg, gul va hasharotni kuzatish", "Telefon kamerasi, yaqinlashtirib", "barg|gul|hasharot|urug'|o'simlik|ildiz|meva|umurtqasiz"],
      ["🧫", "Buyum va qoplag'ich oyna", "Preparat tayyorlash", "Tayyor preparat", "mikroskop|preparat|hujayra|to'qima"],
      ["💧", "Tomizgich va yod eritmasi", "Preparatni bo'yash, kraxmalni aniqlash", "Dorixona yodi, suv bilan suyultirilgan", "kraxmal|fotosintez|hujayra|preparat|uglevod"],
      ["✂️", "Pinset va qaychi", "Namunani ajratish", "Kichik toza pinset", "preparat|gul|barg|ildiz|hujayra"],
      ["🌿", "Gerbariy", "O'simlik turlarini solishtirish", "Kitob orasida quritilgan barglar", "o'simlik|gulli|urug'|barg|oila|tasnif|sporali"],
      ["🦴", "Skelet va organlar modeli", "Tuzilish va joylashishni ko'rsatish", "Rasmli plakat yoki 3D ilova", "skelet|suyak|muskul|organ|yurak|nafas|hazm|nerv|miya|qon aylan"],
      ["⏱️", "Sekundomer", "Puls va nafas tezligini sanash", "Telefon", "yurak|puls|nafas|qon aylan|qon oqish|jismoniy"],
      ["🪴", "Tirik o'simlik va urug'lar", "O'sish va nafas olishni kuzatish", "Loviya yoki bug'doy doni", "o'simlik|unib|urug'|fotosintez|o'sish|ildiz|nafas olish|transport"],
      ["🧤", "Qo'lqop va antiseptik", "Gigiyena", "Sovun va suv", "bakteriya|virus|qon|zamburug'|immun|yordam"],
      ["🧬", "DNK modeli", "Irsiyat asosini tushuntirish", "Rangli qog'oz va ip", "dnk|gen|irsiy|xromosoma|oqsil sintez|mendel|nuklein"]
    ],
    k: [
      ["Kattalashtirish", "K", "marta (×)", "K = okulyar × obyektiv", "Mikroskop", "mikroskop|hujayra|to'qima"],
      ["Hujayra o'lchami", "d", "µm", "1 mm = 1000 µm", "Okulyar-mikrometr", "hujayra|bakteriya|mikroskop|virus"],
      ["Puls", "—", "marta/min", "katta odamda tinch holatda 60–100", "Sekundomer", "yurak|puls|qon aylan|qon oqish"],
      ["Qon bosimi", "—", "mm sim. ust.", "yuqori / quyi ko'rinishida yoziladi", "Tonometr", "qon aylan|qon bosim|yurak|qon oqish"],
      ["Nafas tezligi", "—", "marta/min", "katta odamda tinch holatda 12–20", "Sekundomer", "nafas"],
      ["Tana harorati", "t", "°C", "36–37 atrofida", "Termometr", "teri|harorat|issiqlik almash|immun"],
      ["Oziqdagi energiya", "E", "kkal, kJ", "1 kkal ≈ 4,19 kJ", "Kalorimetr", "energiya almash|modda va energiya|hazm|oziq modda|metabol"],
      ["Populyatsiya zichligi", "D", "dona/km²", "D = N / S", "Sanash", "populyatsiya|ekosistema|tur"],
      ["Energiya uzatilishi", "—", "%", "har pog'onaga taxminan 10%", "Hisob bilan", "oziq zanjir|ekosistema|biosfera|ekologik piramida"],
      ["Belgilar nisbati", "—", "nisbat", "Aa × Aa → 3 : 1", "Pannet katagi", "mendel|irsiy|gen|chatishtir|duragay"]
    ],
    l: [["mikroskop", "mikroskop|hujayra|to'qima|qon|bakteriya|barg"], ["fotosintez", "fotosintez|o'simlik|barg|oziqlan"], ["punnet", "mendel|irsiy|gen|chatishtir|duragay|xromosoma"], ["puls", "yurak|puls|qon aylan|qon oqish|muskul"]],
    h: [["yurak.html", "❤️ Pulsni kamera bilan o'lchash"]]
  };
  F.ekologiya = null;
  F.geografiya = {
    j: [
      ["🌍", "Globus", "Yer shakli, o'q va koordinatalar", "To'p va marker", "yer|globus|koordinata|kenglik|uzunlik|aylan|materik|okean"],
      ["🗺️", "Atlas va devor xaritasi", "Joylashuvni topish", "Telefondagi xarita", "*"],
      ["✏️", "Yozuvsiz (kontur) xarita", "Joylarni o'zi belgilash", "Qog'ozga ko'chirilgan chegara", "materik|davlat|viloyat|osiyo|afrika|yevropa|amerika|avstraliya|daryo|relyef|mintaqa"],
      ["🧭", "Kompas", "Ufq tomonlari va azimutni topish", "Telefon kompasi yoki Quyosh va soat", "azimut|ufq|yo'nalish|orientir|joy"],
      ["📏", "Chizg'ich va ip", "Xaritada masofa o'lchash", "Qog'oz tasma", "masshtab|masofa|xarita|uzunlig"],
      ["🌡️", "Termometr", "Havo haroratini o'lchash", "Telefon ob-havo ilovasi", "harorat|iqlim|ob-havo|atmosfera|isish"],
      ["🔽", "Barometr", "Atmosfera bosimini o'lchash", "Banka, shar va naychadan yasama barometr", "bosim|shamol|atmosfera|ob-havo"],
      ["💨", "Flyuger", "Shamol yo'nalishini bilish", "Tayoqchaga bog'langan lenta", "shamol|ob-havo|iqlim|atmosfera"],
      ["🌧️", "Yog'in o'lchagich", "Yog'in miqdorini o'lchash", "Tekis tubli banka va chizg'ich", "yog'in|namlik|iqlim|ob-havo"],
      ["💧", "Gigrometr", "Havo namligini o'lchash", "Ho'l va quruq termometr", "namlik|bulut|yog'in"],
      ["🪨", "Tog' jinslari to'plami", "Jins va minerallarni solishtirish", "Atrofdan terilgan toshlar", "jins|mineral|qazilma|litosfera|relyef|vulqon|tuproq"]
    ],
    k: [
      ["Masshtab", "M", "nisbat", "1 : 100 000 → 1 cm = 1 km", "Chizg'ich", "masshtab|xarita|plan"],
      ["Azimut", "A", "0–360°", "shimol 0°, sharq 90°", "Kompas", "azimut|ufq|yo'nalish|orientir"],
      ["Kenglik va uzunlik", "φ, λ", "°", "Toshkent: 41° shim., 69° sharq.", "GPS, globus", "koordinata|kenglik|uzunlik|globus"],
      ["Mutlaq balandlik", "H", "m", "dengiz sathidan hisoblanadi", "Altimetr, GPS", "balandlik|relyef|tog'|joy balandlig"],
      ["Havo harorati", "t", "°C", "har 1000 m da ~6 °C pasayadi", "Termometr", "harorat|iqlim|atmosfera|ob-havo|tog'"],
      ["Atmosfera bosimi", "p", "mm sim. ust., hPa", "normal: 760 mm = 1013 hPa", "Barometr", "bosim|shamol|atmosfera"],
      ["Shamol tezligi", "υ", "m/s", "bosim farqi katta — shamol kuchli", "Anemometr", "shamol|iqlim|ob-havo"],
      ["Nisbiy namlik", "r", "%", "r = haqiqiy / eng ko'p bug' · 100%", "Gigrometr", "namlik|bulut|yog'in|iqlim"],
      ["Yog'in miqdori", "—", "mm", "1 mm = 1 m² ga 1 litr", "Yog'in o'lchagich", "yog'in|iqlim|ob-havo|daryo"],
      ["Suv sho'rligi", "S", "‰", "okean o'rtachasi 35‰", "Salinometr", "okean|dengiz|sho'r|suv"],
      ["Zilzila magnitudasi", "M", "ball emas, son", "M 1 ga oshsa, energiya ~32 marta", "Seysmograf", "zilzila|vulqon|litosfera"],
      ["Aholi zichligi", "—", "kishi/km²", "aholi soni / maydon", "Hisob bilan", "aholi|demograf|shahar|viloyat"]
    ],
    l: [["quyosh", "aylan|fasl|kenglik|iqlim|quyosh|yer"], ["balandlik", "bosim|balandlik|tog'|atmosfera|harorat|relyef"], ["masshtab", "masshtab|xarita|masofa|plan"], ["azimut", "azimut|ufq|yo'nalish|orientir"]],
    h: [["masshtab.html", "📏 Masshtab"], ["umumiy-bilim.html?k=davlat", "🏳️ Davlatlar"]]
  };
  F.astronomiya = {
    j: [
      ["🔭", "Teleskop", "Oy, sayyora va yulduzlarni kuzatish", "Durbin (Quyoshga hech qachon qaratilmaydi)", "teleskop|astrofizik|planeta|yulduz|galaktika|oy|quyosh sistema"],
      ["🌌", "Surma yulduz xaritasi", "Yulduz turkumlarini topish", "Yulduz xaritasi ilovasi", "*"],
      ["🕶️", "Quyosh filtri", "Quyoshni xavfsiz kuzatish", "Teshikli karton orqali soyasiga qarash", "quyosh|tutilish"],
      ["🌐", "Osmon sferasi yoki globus", "Koordinata va harakatni ko'rsatish", "To'p va fonar", "sfera|koordinata|harakat|kenglama|aylan"],
      ["🧭", "Kompas va burchak o'lchagich", "Yoritgich balandligi va azimuti", "Telefon kompasi, transportir va ip", "koordinata|kenglama|balandlik|yoritgich"],
      ["🔦", "Fonar, to'p va kichik shar", "Oy fazasi va tutilishni ko'rsatish", "Telefon chirog'i va olma", "oy|tutilish|faza|fasl"],
      ["🌈", "Spektroskop", "Yulduz nurini tahlil qilish", "CD diskdan yasama spektroskop", "spektr|astrofizik|yulduz"]
    ],
    k: [
      ["Astronomik birlik", "a.b.", "km", "1 a.b. ≈ 149,6 mln km", "Radar bilan", "masofa|planeta|kepler|quyosh sistema"],
      ["Yorug'lik yili", "y.y.", "km", "≈ 9,46 · 10¹² km", "Hisob bilan", "yulduz|galaktika|masofa|koinot"],
      ["Parsek", "pc", "y.y.", "1 pc ≈ 3,26 y.y.", "Parallaks bilan", "yulduz|galaktika|masofa|parallaks"],
      ["Aylanish davri", "T", "yil, sutka", "T² = a³ (yil va a.b. da)", "Kuzatish", "kepler|planeta|harakat|davr|yo'ldosh"],
      ["Birinchi kosmik tezlik", "υ₁", "km/s", "Yer uchun 7,9", "Hisob bilan", "kosmik tezlik|kosmonavt|raketa|yo'ldosh"],
      ["Ikkinchi kosmik tezlik", "υ₂", "km/s", "Yer uchun 11,2", "Hisob bilan", "kosmik tezlik|kosmonavt|raketa"],
      ["Yulduz kattaligi", "m", "—", "son kichik bo'lsa, yorqinroq", "Fotometr", "yulduz|yorqin"],
      ["Sirt temperaturasi", "T", "K", "Quyosh ≈ 5800 K", "Spektr bo'yicha", "yulduz|quyosh|spektr|astrofizik"],
      ["Og'ish va to'g'ri chiqish", "δ, α", "°; soat", "osmon koordinatalari", "Yulduz xaritasi", "koordinata|sfera"]
    ],
    l: [["kepler", "kepler|planeta|quyosh sistema|harakat|davr"], ["oyfaza", "oy|tutilish|faza"], ["quyosh", "kenglama|koordinata|vaqt|quyosh|sfera"], ["vazn", "planeta|kosmik|yo'ldosh|sayyora"]],
    h: [["raketa.html", "🚀 Raketa"]]
  };
  F.informatika = {
    j: [
      ["💻", "Kompyuter yoki noutbuk", "Dastur va hujjat bilan ishlash", "Planshet, telefon yoki qog'ozdagi algoritm", "*"],
      ["⌨️", "Klaviatura va sichqoncha", "Ma'lumot kiritish", "Ekran klaviaturasi", "klaviatura|sichqoncha|matn|kiritish|qurilma|hujjat"],
      ["🖨️", "Printer", "Hujjatni qog'ozga chiqarish", "PDF qilib saqlash", "chop|chiqarish|hujjat|printer"],
      ["🌐", "Internet va brauzer", "Qidirish va xizmatlardan foydalanish", "Oldindan yuklangan sahifa", "internet|brauzer|qidir|pochta|veb|html|tarmoq|css"],
      ["💾", "Fleshka yoki bulut xotira", "Faylni saqlash va ko'chirish", "Telefon xotirasi", "fayl|saqlash|xotira|papka|zaxira"],
      ["🐱", "Scratch muhiti", "Bloklar bilan dasturlash", "Qog'ozdan qirqilgan bloklar", "scratch|algoritm|harakat|ijrochi"],
      ["🐍", "Python muhiti", "Matnli dasturlash", "Brauzerdagi onlayn Python", "python|dastur|o'zgaruvchi|sikl|shart|funksiya|massiv|ro'yxat"],
      ["📊", "Elektron jadval dasturi", "Hisob va diagramma", "Google Sheets yoki LibreOffice", "jadval|diagramma|formula|funksiya|excel|modellashtir"],
      ["🗄️", "Ma'lumotlar bazasi dasturi", "Jadval, so'rov va hisobot", "Elektron jadvaldagi filtr", "baza|so'rov|sql|access|validatsiya"],
      ["🤖", "Mikrokontroller va datchiklar", "Robot va avtomatika yasash", "Onlayn simulyator", "robot|arduino|datchik|boshqaruv|mikro"]
    ],
    k: [
      ["Bit", "b", "bit", "0 yoki 1", "Hisob bilan", "bit|axborot|ikkilik|kodlash|birlik|raqam"],
      ["Bayt", "B", "bayt", "1 bayt = 8 bit", "Fayl xossalari", "bayt|axborot|xotira|fayl|birlik|kodlash"],
      ["Kilobayt, megabayt", "KB, MB", "bayt", "1 KB = 1024 B, 1 MB = 1024 KB", "Fayl xossalari", "bayt|xotira|fayl|birlik|tasvir|kompyuter"],
      ["Kodlar soni", "N", "dona", "N = 2ⁱ", "Hisob bilan", "kodlash|ikkilik|sanoq|bit|rang"],
      ["Uzatish tezligi", "υ", "Mbit/s", "υ = hajm / vaqt", "Tezlik testi", "tarmoq|internet|uzatish"],
      ["Protsessor chastotasi", "f", "GHz", "sekundiga taktlar soni", "Tizim ma'lumoti", "protsessor|kompyuter tuzil|tizim|qism"],
      ["Tasvir o'lchami", "—", "piksel", "kengligi × balandligi", "Fayl xossalari", "tasvir|grafika|piksel|rasm|rang"],
      ["Rang chuqurligi", "—", "bit", "24 bit → 16 777 216 rang", "Fayl xossalari", "rang|tasvir|grafika|rgb"]
    ],
    l: [["ikkilik", "ikkilik|sanoq|bit|bayt|kodlash|axborot"], ["mantiq", "mantiq|shart|rost|algebra|sxema"], ["rgb", "rang|tasvir|grafika|css|rasm|style"], ["sikl", "algoritm|sikl|takror|ketma-ket|scratch|dastur"]],
    h: [["robototexnika.html", "🤖 Robototexnika"], ["dron.html", "🚁 Dronlar"]]
  };
  F.chizma = {
    j: [
      ["✏️", "Qalamlar: T, TM, M", "Ingichka, asosiy va shriftli chiziqlar", "Oddiy HB qalam", "*"],
      ["📏", "Chizg'ich va reysshina", "Uzun va parallel chiziqlar", "Ikki go'niyani surish", "*"],
      ["📐", "Go'niyalar (45° va 30–60°)", "Tik va qiya chiziqlar", "Transportir va chizg'ich", "proyeksiya|aksonometr|ko'rinish|burchak|geometrik|qirqim|kesim"],
      ["⭕", "Sirkul", "Aylana, yoy va tutashma", "Aylana shabloni", "aylana|tutashma|naqsh|geometrik|silindr|konus|bo'lish"],
      ["🌓", "Transportir", "Burchak qo'yish", "Go'niyalar yig'indisi", "burchak|aksonometr|geometrik"],
      ["📄", "A4 va A3 format, ramka", "Chizmani standart joylash", "Oddiy A4 qog'oz", "format|shrift|chizma|eskiz|ramka"],
      ["🧽", "O'chirgich va qalam o'tkirlagich", "Toza va aniq chiziq", "Mayda qumqog'oz", "*"],
      ["🔧", "Shtangensirkul", "Detalni aniq o'lchash", "Chizg'ich (1 mm aniqlik)", "detal|eskiz|rezba|birikma|o'lcham|yig'ish"],
      ["🖥️", "Kompyuterda chizish dasturi", "Raqamli chizma va 3D model", "Bepul onlayn CAD", "kompyuter|loyiha|qurilish|model"]
    ],
    k: [
      ["Masshtab", "M", "nisbat", "kichraytirish M1:2, kattalashtirish M2:1", "Chizg'ich", "masshtab|format|o'lcham|plan|qurilish"],
      ["O'lcham", "—", "mm", "chizmada mm yozilmaydi", "Chizg'ich, shtangensirkul", "o'lcham|chiziq|detal|eskiz"],
      ["Diametr", "Ø", "mm", "Ø = 2R", "Shtangensirkul", "aylana|silindr|diametr|rezba|bo'lt"],
      ["Radius", "R", "mm", "R = Ø / 2", "Sirkul", "aylana|yoy|tutashma|radius"],
      ["Asosiy chiziq qalinligi", "s", "mm", "0,5–1,4", "Ko'z bilan, qalam turi", "chiziq|format"],
      ["Shrift o'lchami", "h", "mm", "2,5; 3,5; 5; 7; 10; 14", "Chizg'ich", "shrift|yozuv"],
      ["A4 format", "—", "mm", "210 × 297", "Chizg'ich", "format|ramka"],
      ["Rezba", "M", "mm", "M20 — diametri 20 mm metrik rezba", "Rezba o'lchagich", "rezba|bo'lt|shpilka|birikma"]
    ],
    l: [["proyeksiya", "proyeksiya|ko'rinish|aksonometr|eskiz|jism|qirqim|kesim"], ["masshtab", "masshtab|format|plan|qurilish"], ["jism", "yoyilma|jism|silindr|konus|piramida|prizma"]],
    h: [["masshtab.html", "📏 Masshtab"], ["kamera-olchov.html", "📷 Kamera bilan o'lchash"]]
  };
  F.texnologiya = {
    j: [
      ["✂️", "Qaychi", "Qog'oz va mato qirqish", "Uchi to'mtoq bolalar qaychisi", "qog'oz|mato|applikatsiya|tikuv|bichish|gazlama|origami|kashta"],
      ["🧴", "Yelim", "Qismlarni biriktirish", "Un va suvdan yelim", "qog'oz|applikatsiya|yelim|yog'och|yasash|kompozitsiya"],
      ["🟤", "Plastilin va taxtacha", "Shakl yasash", "Tuzli xamir", "plastilin|haykal|yasaymiz|yasash"],
      ["🪡", "Igna, ip, angishvona", "Qo'lda tikish va kashta", "Yo'g'on igna va kanop", "tikuv|tikish|kashta|tugma|ip|zardo'z|mato|qo'l ishlari"],
      ["🧵", "Tikuv mashinasi", "Baxyaqator tikish", "Qo'lda «orqaga igna» choki", "tikuv mashina|baxya|yubka|bichish|kiyim"],
      ["📏", "Santimetr tasma, ruletka", "O'lchov olish", "Ip va chizg'ich", "o'lchash|loyiha|bichish|yog'och|yasash|tikuv"],
      ["🪚", "Arra va lobzik", "Yog'ochni qirqish (kattalar nazoratida)", "Yupqa karton va qaychi", "yog'och|duradgor|lobzik|arra"],
      ["🔨", "Bolg'a, ombir, burama", "Yig'ish va ta'mirlash", "Yelim va gugurt cho'pi", "metall|chilangar|biriktir|ta'mir|santexnik|duradgor|mexanizm|murvat"],
      ["🥽", "Himoya ko'zoynagi va fartuk", "Xavfsizlik", "Busiz stanokda ishlanmaydi", "yog'och|metall|stanok|parma|duradgor|elektr"],
      ["🔪", "Oshxona pichog'i va taxtacha", "Mahsulot to'g'rash", "Plastmassa pichoq", "salat|pazanda|oshxona|taom|nonushta|xamir|buterbrod"],
      ["⚖️", "Oshxona tarozisi", "Masalliq o'lchash", "Stakan va qoshiq o'lchovi", "taom|pazanda|xamir|shirinlik|oziq|qandolat"],
      ["🌱", "Belkurak, xaskash, leyka", "Yer yumshatish va sug'orish", "Kichik qo'l belkurakchasi", "tuproq|ekin|dehqon|agro|urug'|gul|poliz"],
      ["🔌", "Batareya, sim, lampa", "Oddiy elektr zanjir", "Fonar qismlari", "elektr|chiroq|zanjir|robot"]
    ],
    k: [
      ["Uzunlik", "l", "mm, cm", "yog'och va metallda mm da yoziladi", "Ruletka, chizg'ich", "o'lchash|yog'och|metall|loyiha|bichish|yasash"],
      ["Bel va bo'ksa aylanasi", "—", "cm", "o'lcham + erkin harakat haqi", "Santimetr tasma", "yubka|bichish|kiyim|tikuv"],
      ["Yog'och namligi", "W", "%", "W = (m₁ − m₂) / m₂ · 100%", "Tarozi", "namlig|yog'och"],
      ["Uzatish soni", "i", "—", "i = z₂ / z₁ = n₁ / n₂", "Tishlarni sanash", "mexanizm|uzatma|stanok|mashina|texnika"],
      ["Masalliq massasi", "m", "g", "1 osh qoshiq un ≈ 25 g", "Oshxona tarozisi", "taom|pazanda|xamir|salat|qandolat|shirinlik"],
      ["Pishirish harorati", "t", "°C", "suv 100 °C da qaynaydi", "Termometr", "taom|pazanda|xamir|sut"],
      ["Ekish chuqurligi", "h", "cm", "urug' diametridan 2–3 marta chuqur", "Chizg'ich", "urug'|ekin|dehqon|tuproq|gul|poliz"],
      ["Mahsulot tannarxi", "—", "so'm", "ashyo + mehnat + boshqa xarajat", "Kalkulyator", "loyiha|tannarx|biznes|kasb"]
    ],
    l: [["tishli", "mexanizm|uzatma|stanok|mashina|texnika|robot"], ["asbob", "asbob|jihoz|qoida|ustaxona|oshxona"], ["om", "elektr|chiroq|zanjir"], ["masshtab", "loyiha|bichish|o'lchash|yasash"]],
    h: [["tamir.html", "🔧 Ta'mir hisob-kitobi"], ["robototexnika.html", "🤖 Robototexnika"]]
  };
  F.sanat = {
    j: [
      ["✏️", "Qalam (HB, 2B, 4B)", "Eskiz va soya", "Oddiy qalam", "*"],
      ["🎨", "Akvarel", "Shaffof, suvli rang", "Suyultirilgan guash", "akvarel|manzara|rang|bahor|kuz|gul|qish|nam qog'oz"],
      ["🖌️", "Guash", "Zich, yopuvchi rang", "Akril bo'yoq", "guash|rang|bezak|naqsh|puantil|dekorativ|manzara"],
      ["🖌️", "Mo'yqalamlar (yupqa, o'rta, yassi)", "Turli kenglikdagi iz", "Paxta tayoqcha, bo'lak sponj", "akvarel|guash|bo'yoq|rang|puantil|manzara"],
      ["🎛️", "Palitra", "Rang aralashtirish", "Oq likopcha", "rang|akvarel|guash|itten|bo'yoq"],
      ["📄", "Zich qog'oz (A4, A3)", "Bo'yoqda to'lqinlanmaydi", "Karton orqasi", "akvarel|guash|kompozitsiya|manzara|grafika"],
      ["🟤", "Plastilin, loy va stek", "Haykalcha yasash", "Tuzli xamir va tish cho'pi", "haykal|loy|plastika|sopol|relyef"],
      ["⭕", "Sirkul va chizg'ich", "Naqsh va perspektiva", "Yumaloq qopqoq", "naqsh|ornament|perspektiva|simmetr|interyer|me'mor|konstruktiv|ufq"],
      ["🖋️", "Tush va pero", "Grafika va miniatyura", "Qora gelli ruchka", "grafika|gravyura|miniat|shrift|xattot|kitob"]
    ],
    k: [
      ["Asosiy ranglar", "—", "3 ta", "qizil, sariq, ko'k", "Ranglar doirasi", "rang|itten|bo'yoq|akvarel|guash"],
      ["Hosila ranglar", "—", "3 ta", "sariq + ko'k = yashil", "Palitra", "rang|itten|bo'yoq|akvarel"],
      ["Rang doirasidagi qarama-qarshi", "—", "180°", "qizil ↔ yashil, ko'k ↔ to'q sariq", "Itten doirasi", "rang|itten|uyg'un|kontrast"],
      ["Bosh va bo'y nisbati", "—", "1 : 7–8", "katta odam bo'yi 7–8 ta bosh", "Qalam bilan mo'ljallash", "gavda|portret|nisbat|odam"],
      ["Yuz bo'laklari", "—", "3 ta teng", "peshona, burun, iyak qismi", "Qalam bilan mo'ljallash", "portret|yuz"],
      ["Oltin nisbat", "φ", "—", "≈ 1,618", "Chizg'ich", "kompozitsiya|nisbat|me'mor"],
      ["Ufq chizig'i", "—", "—", "ko'z balandligida bo'ladi", "Ko'z bilan", "ufq|perspektiva|interyer|manzara"]
    ],
    l: [["boyoq", "rang|itten|bo'yoq|akvarel|guash|manzara"], ["rgb", "kompyuter|grafika|rang"], ["proyeksiya", "konstruktiv|perspektiva|hajm|natyurmort"]],
    h: [["rang-soz.html", "🎨 Rang va so'z"]]
  };
  F.musiqa = {
    j: [
      ["🎹", "Fortepiano yoki sintezator", "Nota va ohangni ko'rsatish", "Telefondagi piano ilovasi", "nota|gamma|klavish|oktava|tovush|shopen|ohang|kalit"],
      ["🔊", "Kolonka", "Musiqa tinglash", "Telefon", "*"],
      ["🥁", "Doira yoki baraban", "Usul (ritm) chalish", "Stol va kaft", "ritm|usul|doira|zarb|marsh|raqs|temp|takt"],
      ["🪕", "Dutor, rubob, tanbur", "Milliy cholg'uni tanishtirish", "Video yoki yozuv", "dutor|rubob|tanbur|milliy|xalq|maqom|torli|cholg'u|doston"],
      ["🎼", "Nota daftari", "Nota yozish", "5 chiziqli qog'oz", "nota|kalit|takt|pauza|gamma|davomiy"],
      ["⏱️", "Metronom", "Tempni bir xil saqlash", "Bepul metronom ilovasi", "temp|ritm|takt|marsh"],
      ["🔱", "Kamerton", "«Lya» 440 Hz tovushini berish", "Sayt laboratoriyasidagi tovush", "tovush|xor|ovoz|kuylash|nafas"]
    ],
    k: [
      ["Tovush balandligi", "f", "Hz", "lya¹ = 440 Hz", "Tyuner", "tovush|nota|oktava|gamma|baland|cholg'u"],
      ["Oktava", "—", "2 marta", "lya² = 880 Hz", "Tyuner", "oktava|gamma|nota|tovush"],
      ["Temp", "—", "zarba/min (BPM)", "andante ≈ 76–108, allegro ≈ 120–156", "Metronom", "temp|marsh|raqs|ritm|ifoda"],
      ["Takt o'lchovi", "—", "2/4, 3/4, 4/4", "marsh 2/4 yoki 4/4, vals 3/4", "Sanash", "takt|o'lchov|marsh|vals|raqs|ritm"],
      ["Nota davomiyligi", "—", "ulush", "butun = 2 yarim = 4 chorak = 8 nimchorak", "Sanash", "nota|davomiy|pauza|takt"],
      ["Tovush kuchi", "p, f", "dB", "piano — past, forte — kuchli", "Shovqin o'lchagich", "dinamika|ifoda|baland|tovush"]
    ],
    l: [["tovush", "tovush|nota|oktava|gamma|cholg'u|baland"], ["metronom", "temp|ritm|takt|marsh|raqs|usul"], ["cholgu", "cholg'u|orkestr|torli|puflama|zarb"]],
    h: []
  };
  F.tabiiy = {
    j: [
      ["🔍", "Lupa", "Barg, tosh va hasharotni ko'rish", "Telefon kamerasi", "o'simlik|hasharot|barg|urug'|tuproq|jins|gul|hayvon"],
      ["🌡️", "Termometr", "Suv va havo haroratini o'lchash", "Xona termometri", "harorat|ob-havo|suv|issiq|fasl|isit"],
      ["🥛", "Shaffof idish va suv", "Eritma, cho'kish va suzishni kuzatish", "Plastik stakan", "suv|eritma|aralashma|holat|modda|suz"],
      ["🔦", "Fonar", "Soya, kun va tun", "Telefon chirog'i", "nur|soya|yorug'lik|kun|tun|quyosh|oy"],
      ["🧲", "Magnit", "Metallarni ajratish", "Muzlatgich magniti", "magnit|metall|buyum|material|kuch"],
      ["🌍", "Globus", "Yer shakli va aylanishi", "To'p", "yer|kun|fasl|materik|sayyora|xarita"],
      ["🌱", "Urug', tuproq va guldon", "O'sishni kuzatish", "Paxta va loviya", "o'simlik|urug'|daraxt|tuproq|barg"],
      ["📓", "Kuzatish daftari", "Kunlik rasm va yozuv", "Oddiy daftar", "*"],
      ["🧼", "Sovun va salfetka", "Gigiyena", "Suv", "gigiyena|sog'liq|bakteriya|tish|taom|oziq"]
    ],
    k: [
      ["Harorat", "t", "°C", "0 °C muzlaydi, 100 °C qaynaydi", "Termometr", "harorat|ob-havo|suv|issiq|holat|fasl"],
      ["Uzunlik", "l", "cm, m", "1 m = 100 cm", "Chizg'ich", "o'lcha|uzun|o'sish|yer|daraxt"],
      ["Massa", "m", "g, kg", "1 kg = 1000 g", "Tarozi", "massa|og'ir|modda|o'lcha"],
      ["Hajm", "V", "ml, l", "1 l = 1000 ml", "O'lchov idishi", "suv|hajm|suyuq|eritma|idish"],
      ["Vaqt", "t", "soat, sutka, yil", "1 sutka = 24 soat, 1 yil ≈ 365 kun", "Soat, taqvim", "vaqt|kun|yil|fasl|hafta|taqvim|yer"],
      ["Shamol kuchi", "—", "m/s", "barg qimirlasa — yengil shamol", "Flyuger", "shamol|havo|ob-havo|atmosfera"]
    ],
    l: [["holat", "suv|holat|modda|harorat|issiq"], ["quyosh", "kun|fasl|quyosh|yer|soya|nur"], ["oyfaza", "oy |oy$|yo'ldosh|sayyora|kun, tun"], ["jonli", "jonli|tabiat|o'simlik|hayvon"], ["om", "elektr|tok|lampa"]],
    h: []
  };
  F.sport = {
    j: [
      ["👟", "Sport kiyimi va poyabzal", "Xavfsiz harakat", "Qulay, sirpanmaydigan poyabzal", "*"],
      ["⏱️", "Sekundomer", "Vaqt va pulsni o'lchash", "Telefon", "yugurish|estafeta|atletika|puls|suzish|tezlik|chidamlilik"],
      ["📏", "O'lchov tasmasi", "Sakrash va uloqtirish natijasi", "Belgilangan arqon", "sakrash|uloqtir|atletika|maydon"],
      ["⚽", "Futbol to'pi va darvoza", "Uzatish va zarba", "Ikki konus — darvoza", "futbol|to'p"],
      ["🏀", "Basketbol to'pi va savat", "Olib yurish va tashlash", "Devordagi belgi", "basketbol|to'p"],
      ["🏐", "Voleybol to'pi va to'r", "Uzatish va kiritish", "Tortilgan arqon", "voleybol|to'p"],
      ["🤸", "Gimnastika to'shagi", "Umbaloq va yumshoq tushish", "Qalin ko'rpacha", "gimnastika|akrobat|umbaloq|kurash|osilish"],
      ["🪢", "Arg'amchi", "Chidamlilik va muvofiqlik", "Mustahkam arqon", "arg'amchi|sakrash|mashq|arqon|badantarbiya|o'yin"],
      ["🥋", "Kurash yaktagi va gilam", "Milliy kurash", "Gimnastika to'shagi", "kurash|belbog'li|yaktak"],
      ["♟️", "Shaxmat taxtasi", "Shaxmat mashg'uloti", "Saytdagi shaxmat", "shaxmat"],
      ["🩹", "Birinchi yordam qutisi", "Jarohatda yordam", "Toza mato va sovuq suv", "jarohat|yordam|xavfsiz|shikast"]
    ],
    k: [
      ["Yurak urishi (puls)", "—", "marta/min", "taxminiy eng yuqori = 220 − yosh", "Sekundomer, soat", "puls|yugurish|mashq|yurak|chidamlilik|badantarbiya"],
      ["Masofa", "s", "m", "stadion aylanasi 400 m", "O'lchov tasmasi", "yugurish|masofa|atletika|estafeta"],
      ["Vaqt", "t", "s, min", "0,01 s gacha o'lchanadi", "Sekundomer", "yugurish|vaqt|atletika|suzish|kun tartib"],
      ["Tezlik", "υ", "m/s, km/h", "υ = s / t", "Hisob bilan", "yugurish|tezlik|atletika"],
      ["Sakrash uzunligi", "—", "cm", "eng yaqin izgacha o'lchanadi", "O'lchov tasmasi", "sakrash"],
      ["Futbol maydoni", "—", "m", "105 × 68 (xalqaro)", "—", "futbol|maydon"],
      ["Basketbol maydoni", "—", "m", "28 × 15, halqa 3,05 m", "—", "basketbol|maydon"],
      ["Voleybol maydoni", "—", "m", "18 × 9, to'r 2,43 / 2,24 m", "—", "voleybol|maydon"]
    ],
    l: [["puls", "puls|yugurish|mashq|yurak|chidamlilik|badantarbiya"], ["yugur", "yugurish|tezlik|atletika|masofa|estafeta"], ["sportjihoz", "sport|to'p|o'yin|anjom"]],
    h: [["yurak.html", "❤️ Pulsni kamera bilan o'lchash"], ["shaxmat.html", "♟️ Shaxmat"]]
  };
  F.chqbt = {
    j: [
      ["🧭", "Kompas", "Azimut va yo'nalish", "Telefon kompasi, Quyosh va soat", "yo'nalish|azimut|joy|harbiy ish|topograf"],
      ["🗺️", "Topografik xarita", "Joyda mo'ljal olish", "Chop etilgan xarita", "yo'nalish|joy|xarita|harbiy ish"],
      ["🩹", "Bint va steril salfetka", "Jarohatni bog'lash", "Toza mato", "yordam|jarohat|qon"],
      ["🎗️", "Jgut (turniket)", "Kuchli arterial qon ketishini to'xtatish", "Keng bog'lam va tayoqcha", "qon ketish|jarohat|yordam"],
      ["🧍", "Mashq manekeni", "Yurak-o'pka tiklashni mashq qilish", "Qattiq yostiq", "yordam|reanimat|nafas"],
      ["😷", "Niqob va respirator", "Tutun va changdan himoya", "Nam mato", "muhofaza|favqulod|tutun|kimyoviy|texnogen"],
      ["🧯", "O't o'chirgich", "Yong'inning boshida o'chirish", "Qum, qalin mato", "yong'in|favqulod|muhofaza"],
      ["📣", "Hushtak va bayroqcha", "Saf buyruqlari", "Qarsak", "saf|jismoniy|tayyorgarlik"],
      ["📚", "Nizom va qonun matnlari", "Harbiy xizmat asoslari", "lex.uz sayti", "qonun|nizom|xizmat|huquq|mudofaa"]
    ],
    k: [
      ["Azimut", "A", "°", "teskari azimut = A ± 180°", "Kompas", "yo'nalish|azimut|joy|harbiy ish"],
      ["Qadam uzunligi", "—", "m", "juft qadam ≈ 1,5 m", "O'lchov tasmasi", "yo'nalish|joy|masofa|saf"],
      ["Ko'krak bosish tezligi", "—", "marta/min", "100–120, chuqurligi 5–6 cm (kattalarda)", "Sekundomer", "yordam|reanimat"],
      ["Jgut qo'yilgan vaqt", "t", "soat:daqiqa", "vaqti albatta yozib qo'yiladi", "Soat", "qon ketish|jgut|yordam|jarohat"],
      ["Tez yordam", "—", "103", "yong'in 101, militsiya 102, qutqaruv 112", "Telefon", "yordam|favqulod|muhofaza"],
      ["Tovush bo'yicha masofa", "s", "m", "s ≈ 340 · t", "Sekundomer", "masofa|joy|yo'nalish"]
    ],
    l: [["azimut", "yo'nalish|azimut|joy|harbiy ish"], ["yordam", "yordam|jarohat|qon"], ["puls", "jismoniy|tayyorgarlik"]],
    h: [["chqbt-avtomat.html", "🎖️ Avtomat qismlari"]]
  };
  F.iqtisod = {
    j: [
      ["🧮", "Kalkulyator", "Foiz, foyda va soliq hisobi", "Telefon", "*"],
      ["📊", "Elektron jadval", "Byudjet va biznes-reja", "Katakli daftar", "byudjet|biznes|xarajat|foyda|reja|tannarx|moliya"],
      ["🏷️", "Mahsulot va narx kartochkalari", "Bozor o'yini", "Qog'oz bo'laklari", "bozor|narx|talab|taklif|ayirbosh|raqobat"],
      ["💵", "O'quv pullari", "Savdo va ayirboshlash", "Raqam yozilgan qog'oz", "pul|savdo|ayirbosh|daromad|bank"],
      ["📈", "Millimetrli qog'oz", "Talab va taklif grafigi", "Katakli daftar", "talab|taklif|muvozanat|grafik|o'sish"],
      ["📄", "Namuna hujjatlar", "Shartnoma, biznes-reja, chek", "Internetdagi shakl", "hujjat|biznes|ro'yxat|soliq|kredit|firma"]
    ],
    k: [
      ["Narx", "P", "so'm", "muvozanatda talab = taklif", "Bozor kuzatuvi", "narx|bozor|talab|taklif|muvozanat"],
      ["Talab miqdori", "Qd", "dona", "narx oshsa, odatda kamayadi", "So'rovnoma", "talab|muvozanat|bozor"],
      ["Taklif miqdori", "Qs", "dona", "narx oshsa, odatda ko'payadi", "Bozor kuzatuvi", "taklif|muvozanat|bozor"],
      ["Tushum", "TR", "so'm", "TR = P · Q", "Kassa hisobi", "daromad|foyda|tushum|natija|savdo"],
      ["Foyda", "—", "so'm", "foyda = tushum − xarajat", "Hisob-kitob", "foyda|xarajat|natija|biznes|firma"],
      ["Tannarx", "—", "so'm/dona", "xarajat / mahsulot soni", "Hisob-kitob", "tannarx|xarajat|ishlab chiqar"],
      ["Foiz stavkasi", "r", "% yillik", "S = P · (1 + r/100)ⁿ", "Bank shartnomasi", "kredit|bank|foiz|jamg'ar|omonat"],
      ["Inflatsiya", "π", "%", "narxlar darajasining o'sishi", "Rasmiy statistika", "inflats|narx|makro"],
      ["YAIM", "Y", "so'm", "bir yilda ishlab chiqarilgan yakuniy mahsulot", "Rasmiy statistika", "makro|o'sish|yaim|jahon"],
      ["Ishsizlik darajasi", "u", "%", "ishsizlar / ishchi kuchi · 100%", "Rasmiy statistika", "ishsiz|ishchi kuch|mehnat"]
    ],
    l: [["bozor", "talab|taklif|muvozanat|bozor|narx|raqobat"], ["foiz", "kredit|bank|foiz|jamg'ar|omonat|pul"], ["foyda", "foyda|xarajat|tannarx|biznes|firma|natija|tadbirkor"]],
    h: [["dokon.html", "🛒 Do'kon"], ["bozor-oyin.html", "🧺 Bozor o'yini"]]
  };
  F.tarix = {
    j: [
      ["🗺️", "Tarixiy xarita", "Davlat chegarasi va yurishlarni ko'rish", "Darslikdagi xarita", "*"],
      ["⏳", "Vaqt chizig'i tasmasi", "Voqealarni ketma-ket joylash", "Ip va qisqichlar", "asr|davr|davlat|urush|tarix|islohot"],
      ["📜", "Manba nusxalari", "Dalil bilan ishlash", "Darslikdagi parcha", "manba|qonun|asar|hujjat|yozuv|fan"],
      ["🏺", "Topilma rasmlari yoki muzey turi", "Moddiy manbani o'rganish", "Virtual muzey", "madaniyat|arxeolog|ibtidoiy|qadimgi|me'mor|tosh|bronza"],
      ["🪙", "Tanga rasmlari", "Savdo va hukmdorlarni bilish", "Chop etilgan rasm", "savdo|pul|ipak yo'l|xo'jalik|tanga"],
      ["👑", "Shaxslar kartasi", "Hukmdor va allomalarni solishtirish", "Daftar varag'i", "temur|bobur|ulug'bek|alloma|sulola|podsho|amir|hukmdor"]
    ],
    k: [
      ["Asr", "—", "100 yil", "1219-yil → XIII asr", "Hisob bilan", "asr|davr|tarix|davlat"],
      ["Ming yillik", "—", "1000 yil", "2001-yildan III ming yillik", "Hisob bilan", "ming yil|qadimgi|ibtidoiy|asr"],
      ["Miloddan avvalgi yil", "mil. avv.", "yil", "katta son — ertaroq", "Vaqt chizig'i", "qadimgi|ahamoniy|iskandar|yunon|rim|misr|ibtidoiy"],
      ["Yillar farqi", "—", "yil", "mil. avv. 329 → 2026: 329 + 2026 − 1", "Hisob bilan", "yil|qadimgi|asr"],
      ["Hijriy yil", "h.", "yil", "milodiy 622-yildan boshlanadi", "Taqvim", "islom|arab|xalifa|hijr"]
    ],
    l: [["asr", "asr|yil|davr|tarix|davlat"], ["vaqt", "davlat|temur|xonlik|mustaqil|sulola|asr"]],
    h: [["ibrohim-tarix.html", "🏛️ Ibrohim tarix"], ["gipertarix.html", "🌌 Gipertarix"]]
  };
  F.huquq = {
    j: [
      ["📕", "Konstitutsiya matni", "Asosiy huquq va burchlar", "lex.uz sayti", "*"],
      ["⚖️", "Qonun va kodekslar", "Moddani topib tahlil qilish", "lex.uz sayti", "kodeks|jinoyat|mehnat|oila|ma'muriy|fuqaro|javobgar|qonun"],
      ["🗂️", "Vaziyat kartochkalari", "Keys tahlili", "Gazeta xabari", "huquqbuzar|jinoyat|shartnoma|iste'molchi|mehnat|javobgar"],
      ["👩‍⚖️", "Rol yorliqlari", "O'quv sudi: sudya, himoyachi, guvoh", "Qog'oz yorliq", "sud|himoya|advokat|prokuror|jinoyat"],
      ["🗳️", "Saylov qutisi va byulleten", "Saylov jarayonini ko'rsatish", "Karton quti", "saylov|parlament|demokrat|prezident"],
      ["📄", "Shartnoma va ariza namunalari", "Hujjat to'ldirish", "Namunaviy shakl", "shartnoma|ariza|mehnat|mulk|majburiyat"]
    ],
    k: [
      ["Voyaga yetish yoshi", "—", "yosh", "18 (to'liq muomala layoqati)", "Hujjat", "yosh|bola|muomala|fuqaro|oila"],
      ["Saylash huquqi", "—", "yosh", "18 dan", "Konstitutsiya", "saylov|siyosiy|prezident|parlament"],
      ["BHM", "—", "so'm", "jarima shunga bog'lab hisoblanadi, miqdori o'zgarib turadi", "lex.uz", "jarima|ma'muriy|javobgar|jinoyat"],
      ["Da'vo muddati", "—", "yil", "umumiy muddat — 3 yil", "Fuqarolik kodeksi", "da'vo|majburiyat|shartnoma|mulk"],
      ["Jazo muddati", "—", "yil, oy", "kodeks moddasida ko'rsatiladi", "Jinoyat kodeksi", "jinoyat|jazo"]
    ],
    l: [["huquqsoha", "huquq|jinoyat|mehnat|oila|ma'muriy|fuqaro|qonun"], ["hokimiyat", "hokimiyat|parlament|sud|prezident|davlat|konstitut"]],
    h: [["umida-huquq.html", "⚖️ Umida huquq"]]
  };
  F.tarbiya = {
    j: [
      ["🗂️", "Vaziyat kartochkalari", "Hayotiy holatni muhokama qilish", "Daftar varag'i", "*"],
      ["🖍️", "Katta qog'oz va marker", "Guruh plakati", "Yopishtirilgan A4 varaqlar", "do'st|jamoa|oila|vatan|ekolog|kasb|tinch"],
      ["📖", "Hikoya va hikmatlar to'plami", "Namuna orqali tarbiya", "Saytdagi Ezop masallari", "odob|hikmat|halol|sabr|mehr|rost|hurmat"],
      ["📅", "Kun tartibi jadvali", "Vaqtni rejalash", "Daftar", "vaqt|tartib|reja|mas'uliyat|sog'"],
      ["🎭", "Rol kartalari", "Vaziyatni sahnalashtirish", "Ism yozilgan qog'oz", "muomala|do'st|nizo|muloqot|xushmuomala|oila"]
    ],
    k: [
      ["Vaqt", "t", "soat, daqiqa", "1 kun = 24 soat = 1440 daqiqa", "Soat, kundalik", "vaqt|tartib|reja|maqsad"],
      ["Maqsadga yaqinlik", "—", "%", "bajarilgani / hammasi · 100%", "Reja jadvali", "maqsad|reja|muvaffaq|kasb"],
      ["Tejalgan resurs", "—", "so'm, litr, kWh", "oldin − keyin", "Hisoblagich", "teja|suv|energiya|ekolog|isrof"],
      ["Fikrlar taqsimoti", "—", "kishi, %", "ovozlar / jami · 100%", "So'rovnoma", "fikr|jamoa|bahs|demokrat|jamiyat"]
    ],
    l: [["odob", "odob|muomala|hurmat|do'st|mas'ul|halol"], ["vaqtreja", "vaqt|tartib|reja|maqsad|mas'ul"]],
    h: [["ezop-reels.html", "🎞️ Ezop masallari"]]
  };
  F.ona = {
    j: [
      ["📘", "Imlo lug'ati", "To'g'ri yozilishni tekshirish", "Onlayn imlo lug'ati", "imlo|yozilish|so'z|harf|qo'shimcha"],
      ["📗", "Izohli lug'at", "So'z ma'nosini topish", "Onlayn izohli lug'at", "ma'no|leksik|sinonim|antonim|omonim|ibora|atama|so'z"],
      ["🔤", "Harf va bo'g'in kartalari", "So'z tuzish", "Qirqilgan qog'oz", "harf|tovush|bo'g'in|alifbo|unli|undosh"],
      ["🖍️", "Rangli qalamlar", "Gap bo'laklarini ajratib chizish", "Turli chiziq shakllari", "gap|bo'lak|kesim|ega|tahlil|so'z turkum|qo'shimcha"],
      ["🎙️", "Diktofon", "Talaffuz va nutqni tinglash", "Telefon", "nutq|talaffuz|tovush|urg'u|ohang"],
      ["📓", "Daftar", "Yozma ish", "Varaq", "*"]
    ],
    k: [
      ["Harflar soni", "—", "dona", "o'zbek alifbosida 29 ta harf va tutuq belgisi", "Sanash", "alifbo|harf|tovush"],
      ["Unli tovushlar", "—", "6 ta", "a, o, i, e, u, o'", "Eshitish", "unli|tovush|bo'g'in"],
      ["Bo'g'inlar soni", "—", "dona", "unlilar soniga teng", "Unlini sanash", "bo'g'in|unli|tovush|ko'chir"],
      ["O'qish tezligi", "—", "so'z/min", "o'qilgan so'z / vaqt", "Sekundomer", "o'qish|matn|nutq"],
      ["Matn hajmi", "—", "so'z", "insho va bayonda sanaladi", "Sanash", "insho|bayon|matn|xat"]
    ],
    l: [["turkum", "ot|fe'l|sifat|turkum|son|olmosh|ravish|gap"], ["bogin", "bo'g'in|tovush|unli|harf|alifbo|imlo"]],
    h: []
  };
  F.adabiyot = {
    j: [
      ["📚", "Asar matni", "Ifodali o'qish va tahlil", "Elektron kitob", "*"],
      ["🎧", "Audio yozuv", "Ifodali o'qishni eshitish", "O'qituvchi o'qishi", "she'r|doston|ertak|g'azal|hikoya"],
      ["🎭", "Sahna buyumlari", "Parchani sahnalashtirish", "Qog'oz niqob", "drama|ertak|sahna|komediya|masal|qahramon"],
      ["🗂️", "Qahramon kartalari", "Obraz tahlili", "Daftar varag'i", "roman|qissa|hikoya|doston|obraz|qahramon"],
      ["📗", "Mumtoz so'zlar lug'ati", "Eski so'zlarni tushunish", "Darslikdagi izoh", "navoiy|g'azal|mumtoz|bobur|doston|ruboiy|ogahiy|mashrab"]
    ],
    k: [
      ["Bo'g'inlar soni (turoq)", "—", "dona", "barmoq vaznida misralarda teng", "Sanash", "she'r|barmoq|vazn|turoq|qo'shiq"],
      ["Misra va band", "—", "dona", "to'rtlik = 4 misra", "Sanash", "she'r|ruboiy|to'rtlik|g'azal"],
      ["G'azal hajmi", "—", "bayt", "1 bayt = 2 misra", "Sanash", "g'azal|navoiy|mumtoz|bobur|bayt"],
      ["Qofiya tartibi", "—", "a-b", "ruboiy: a-a-b-a; g'azal: a-a, b-a, d-a…", "Belgilab chiqish", "qofiya|ruboiy|g'azal|she'r"]
    ],
    l: [["janr", "janr|she'r|ertak|roman|drama|doston|hikoya|masal"], ["bogin", "she'r|barmoq|vazn|turoq"]],
    h: [["ezop-oyin.html", "🦊 Ezop masallari o'yini"]]
  };
  function til(l, jins) {
    return {
      j: [
        ["📇", "So'z kartalari", "Yangi so'zni rasm bilan yodlash", "Qirqilgan qog'oz", "*"],
        ["🎧", "Quloqchin yoki kolonka", "Tinglab tushunish", "Telefon karnayi", "*"],
        ["🎙️", "Diktofon", "Talaffuzni yozib solishtirish", "Telefon", "suhbat|dialog|sound|talaffuz|speaking|bonjour|guten|разговор"],
        ["📘", "Ikki tilli lug'at", "So'z ma'nosi va turkumi", "Onlayn lug'at", "lug'at|word|text|matn|lesen|lire|читаем"],
        ["🗣️", "Rol kartalari", "Juftlik suhbati", "Daftar varag'i", "shop|market|travel|restaurant|do'kon|магазин|magasin|einkauf"],
        ["📊", "Grammatika jadvali", "Zamon va qo'shimchalar", "Daftardagi jadval", "present|past|future|perfect|zamon|kelishik|падеж|verb|fe'l"]
      ],
      k: [
        ["So'z boyligi", "—", "so'z", "A1 da taxminan 500, A2 da 1000 atrofida", "Lug'at daftari", "*"],
        ["Daraja", "—", "A1–C2", "CEFR shkalasi, 6 ta daraja", "Daraja testi", "*"],
        ["Nutq tezligi", "—", "so'z/min", "o'qilgan so'z / vaqt", "Sekundomer", "text|matn|read|lesen|lire|читаем|suhbat"]
      ],
      l: l, h: jins
    };
  }
  F.ingliz = til([["artikl", "."], ["zamon", "present|past|future|perfect|tense|zamon|."]], [["english/", "🇬🇧 Ingliz tili bo'limi"]]);
  F.rus = til([["rod", "."]], [["rus-tili/", "🇷🇺 Rus tili bo'limi"]]);
  F.nemis = til([["der", "."]], []);
  F.fransuz = til([["le", "."]], []);
  F.mantiq = {
    j: [
      ["📓", "Daftar va qalam", "Jadval va sxema chizish", "Varaq", "*"],
      ["🔲", "Mantiqiy jadval qolipi", "«Kim qaysi?» masalasini yechish", "Katak daftar", "kim|jadval|mantiqiy|detektiv"],
      ["🔥", "Gugurt cho'plari (yoqilmaydi)", "Shakl jumboqlari", "Tish cho'pi", "shakl|gugurt|figura|fazo"],
      ["🃏", "Kartalar va tangalar", "Ehtimollik va tortish masalalari", "Qog'oz doirachalar", "ehtimol|tanga|tarozi|tortish|zakovat"],
      ["⏱️", "Sekundomer", "Tezkor javob", "Telefon", "zakovat|tezkor|iq|son"]
    ],
    k: [
      ["Rostlik qiymati", "—", "1 yoki 0", "rost — 1, yolg'on — 0", "Rostlik jadvali", "rost|mantiq|tasdiq|inkor"],
      ["Holatlar soni", "N", "dona", "n ta mulohaza → 2ⁿ", "Hisob bilan", "mantiq|kombin|holat|rost"],
      ["IQ bali", "IQ", "ball", "o'rtacha 100, standart og'ish 15", "Tasdiqlangan test", "iq|aql"]
    ],
    l: [["mantiq", "rost|mantiq|tasdiq|inkor|."], ["eshik", "ehtimol|zakovat|tanlov|."], ["zar", "ehtimol|tasodif"]],
    h: [["sherlock.html", "🔍 Sherlok"], ["eynshteyn.html", "🦓 Eynshteyn jumbog'i"], ["iq.html", "💡 IQ markazi"]]
  };
  F.avtotest = null; delete F.avtotest; delete F.ekologiya;

  // O'zgartirgich: [bo'lim, [[birlik, asosiy birlikdagi qiymati]]]; temperatura alohida
  var B = [
    ["Uzunlik", [["mm", .001], ["cm", .01], ["dm", .1], ["m", 1], ["km", 1000], ["dyuym", .0254], ["fut", .3048], ["mil", 1609.344]]],
    ["Massa", [["mg", 1e-6], ["g", .001], ["kg", 1], ["s (sentner)", 100], ["t", 1000]]],
    ["Vaqt", [["s", 1], ["min", 60], ["soat", 3600], ["sutka", 86400], ["hafta", 604800]]],
    ["Yuza", [["cm²", 1e-4], ["dm²", .01], ["m²", 1], ["sotix", 100], ["ga", 1e4], ["km²", 1e6]]],
    ["Hajm", [["ml (cm³)", 1e-6], ["l (dm³)", .001], ["m³", 1]]],
    ["Tezlik", [["m/s", 1], ["km/h", 1 / 3.6], ["km/s", 1000]]],
    ["Bosim", [["Pa", 1], ["hPa", 100], ["kPa", 1000], ["mm sim. ust.", 133.322], ["atm", 101325], ["bar", 1e5]]],
    ["Energiya", [["J", 1], ["kJ", 1000], ["kal", 4.1868], ["kkal", 4186.8], ["kWh", 3.6e6]]],
    ["Quvvat", [["W", 1], ["kW", 1000], ["MW", 1e6], ["ot kuchi", 735.5]]],
    ["Temperatura", [["°C", 0], ["K", 0], ["°F", 0]]],
    ["Axborot", [["bit", .125], ["bayt", 1], ["KB", 1024], ["MB", 1048576], ["GB", 1073741824], ["TB", 1099511627776]]],
    ["Burchak", [["°", 1], ["rad", 180 / Math.PI], ["′ (minut)", 1 / 60]]]
  ];
  // Fizik va kimyoviy doimiylar
  var D = [
    ["Erkin tushish tezlanishi", "g", "9,81 m/s² (≈ 10)"], ["Yorug'lik tezligi (vakuum)", "c", "299 792 458 m/s ≈ 3 · 10⁸"], ["Gravitatsion doimiy", "G", "6,67 · 10⁻¹¹ N·m²/kg²"],
    ["Elementar zaryad", "e", "1,602 · 10⁻¹⁹ C"], ["Avogadro soni", "Nₐ", "6,022 · 10²³ 1/mol"], ["Universal gaz doimiysi", "R", "8,31 J/(mol·K)"], ["Bolsman doimiysi", "k", "1,38 · 10⁻²³ J/K"], ["Plank doimiysi", "h", "6,626 · 10⁻³⁴ J·s"],
    ["Suvning solishtirma issiqlik sig'imi", "c", "4200 J/(kg·°C)"], ["Muzning solishtirma erish issiqligi", "λ", "3,34 · 10⁵ J/kg"], ["Suvning solishtirma bug'lanish issiqligi", "L", "2,26 · 10⁶ J/kg"], ["Tovush tezligi (havo, 20 °C)", "υ", "343 m/s"]
  ];
  // Old qo'shimchalar
  var P = [["giga", "G", "10⁹"], ["mega", "M", "10⁶"], ["kilo", "k", "10³"], ["gekto", "h", "10²"], ["deka", "da", "10¹"], ["detsi", "d", "10⁻¹"], ["santi", "c", "10⁻²"], ["milli", "m", "10⁻³"], ["mikro", "µ", "10⁻⁶"], ["nano", "n", "10⁻⁹"]];

  function norm(s) { return String(s || "").toLowerCase().replace(/[‘’ʻʼ`´]/g, "'"); }
  // Mavzuga moslash: nomida uchrasa 5 ball, matnida kamida 2 marta uchrasa 1–3 ball. "*" — har doim (oxirida)
  function mos(L, i, nom, matn, n) {
    return L.map(function (x, t) {
      var r = x[i], b = 0; if (r === "*") b = .5; else { var c = matn ? (matn.match(new RegExp(r, "g")) || []).length : 0; b = new RegExp(r).test(nom) ? 5 : c > 1 ? Math.min(3, c / 2) : 0; }
      return [b, t, x];
    }).filter(function (x) { return x[0]; }).sort(function (a, b) { return b[0] - a[0] || a[1] - b[1]; }).slice(0, n);
  }
  function mavzu(f, nom, matn) {
    var d = F[f]; if (!d) return null; nom = norm(nom); matn = norm(matn);
    var l = d.l.filter(function (x) { return new RegExp(x[1]).test(nom); }); if (!l.length) l = d.l.filter(function (x) { return matn && new RegExp(x[1]).test(matn); });
    function o(x) { return x[2]; } var j = mos(d.j, 4, nom, matn, 7), k = mos(d.k, 5, nom, matn, 6); // ks — slaydga chiqadigan (mavzuga aniq tegishli) kattaliklar
    return { j: j.map(o), k: k.map(o), ks: k.filter(function (x) { return x[0] >= 1.5; }).map(o), l: (l.length ? l : d.l.slice(0, 1)).slice(0, 3).map(function (x) { return x[0]; }), aniq: l.length > 0 };
  }
  window.KA_LAB = { F: F, B: B, D: D, P: P, mavzu: mavzu };
})();
