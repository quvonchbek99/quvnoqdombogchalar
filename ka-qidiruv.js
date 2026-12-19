/*!
 * Kuvonch Academy — QIDIRUV va MAVZU↔O'YIN bog'lanishi
 * - window.KA_OYINLAR: barcha o'yinlar indeksi (virtual + alohida sahifalar), mavzu teglari bilan
 * - window.KA_MAVZULAR: mavzular indeksi (mashqlar.html)
 * - mashqlar.html: har bir mavzu ichida "shu mavzuga mos o'yinlar" qatori
 * - index.html: #ka-qidiruv konteyneriga mavzu + o'yin qidiruvi
 */
(function () {
  "use strict";
  var OYINLAR = [{"u": "virtual-1.html", "n": "#1 Zarra pufaklari", "e": "🫧", "t": "Qo'shish", "tags": ["a1"], "fan": ""}, {"u": "virtual-2.html", "n": "#2 Ayirish yomg'iri", "e": "🌧️", "t": "Ayirish", "tags": ["a2"], "fan": ""}, {"u": "virtual-3.html", "n": "#3 Ko'paytirish klaviaturasi", "e": "🎹", "t": "Ko'paytirish jadvali", "tags": ["a3", "a7"], "fan": ""}, {"u": "virtual-4.html", "n": "#4 Tenglama klaviaturasi", "e": "🎹", "t": "Tenglamalar", "tags": ["t10"], "fan": ""}, {"u": "virtual-5.html", "n": "#5 Bo'lish klaviaturasi", "e": "🎹", "t": "Bo'lish", "tags": ["a4"], "fan": ""}, {"u": "virtual-6.html", "n": "#6 Foizlar orbitasi", "e": "🪐", "t": "Foizlar", "tags": ["a5", "t56"], "fan": ""}, {"u": "virtual-7.html", "n": "#7 Barmoqda qo'shish", "e": "✋", "t": "10 gacha qo'shish/ayirish", "tags": ["a1", "a2"], "fan": ""}, {"u": "virtual-8.html", "n": "#8 Ko'paytma juftlari", "e": "🃏", "t": "Ko'paytma juftlari", "tags": ["a3", "a7"], "fan": ""}, {"u": "virtual-9.html", "n": "#9 Tub sonlarni kes", "e": "⚔️", "t": "Tub sonlarni kes!", "tags": ["t61", "a8"], "fan": ""}, {"u": "virtual-10.html", "n": "#10 Juft va toq savati", "e": "📦", "t": "Juft yoki toq?", "tags": ["a8", "t61"], "fan": ""}, {"u": "virtual-11.html", "n": "#11 Qisqa ko'paytirish formulalari", "e": "🫧", "t": "Qisqa ko'paytirish formulalari", "tags": ["t51", "t52", "a6"], "fan": ""}, {"u": "virtual-12.html", "n": "#12 Standart shakl orbitasi", "e": "🪐", "t": "Standart shakl a · 10ⁿ", "tags": ["a6", "t62"], "fan": ""}, {"u": "virtual-13.html", "n": "#13 Kvadratlar nishoni", "e": "🎯", "t": "Kvadratlar", "tags": ["a3", "a7"], "fan": ""}, {"u": "virtual-14.html", "n": "#14 Karralilarni tutashtir", "e": "✏️", "t": "Karralilarni tartib bilan tutashtir", "tags": ["t61"], "fan": ""}, {"u": "virtual-15.html", "n": "#15 Barmoqda ildiz", "e": "✋", "t": "Kvadrat ildiz (≤10)", "tags": ["t62", "a8"], "fan": ""}, {"u": "virtual-16.html", "n": "#16 Progressiya klaviaturasi", "e": "🎹", "t": "Progressiyalar", "tags": ["t4", "t54", "t55"], "fan": ""}, {"u": "virtual-17.html", "n": "#17 EKUB orbitasi", "e": "🪐", "t": "EKUB", "tags": ["t61"], "fan": ""}, {"u": "virtual-18.html", "n": "#18 Tub yoki murakkab", "e": "📦", "t": "Tub yoki murakkab?", "tags": ["t61", "a8"], "fan": ""}, {"u": "virtual-19.html", "n": "#19 Kasr pufaklari", "e": "🫧", "t": "Kasrni qisqartirish", "tags": ["a8", "t56"], "fan": ""}, {"u": "virtual-20.html", "n": "#20 O'nli kasrlar son o'qida", "e": "📏", "t": "O'nli kasrlar", "tags": ["a8"], "fan": ""}, {"u": "virtual-21.html", "n": "#21 Kasrlar son o'qida", "e": "📏", "t": "Oddiy kasrlar", "tags": ["a8", "t56"], "fan": ""}, {"u": "virtual-22.html", "n": "#22 Aralash amallar yomg'iri", "e": "🌧️", "t": "Aralash misollar", "tags": ["a1", "a2", "a3", "a4"], "fan": ""}, {"u": "virtual-23.html", "n": "#23 Manfiy sonlarni tut", "e": "🧺", "t": "Faqat manfiy sonlarni ushla!", "tags": ["a8"], "fan": ""}, {"u": "virtual-24.html", "n": "#24 Burchak yasash", "e": "📐", "t": "Burchak yasash", "tags": ["t40", "t41", "t71"], "fan": ""}, {"u": "virtual-25.html", "n": "#25 Butun sonlarni tartibla", "e": "📶", "t": "Kichigidan kattasiga bos!", "tags": ["a8"], "fan": ""}, {"u": "virtual-26.html", "n": "#26 3 ga karralilarni kes", "e": "⚔️", "t": "3 ga bo'linuvchilarni kes!", "tags": ["t61"], "fan": ""}, {"u": "virtual-27.html", "n": "#27 5 ga karralilarni tut", "e": "🧺", "t": "5 ga karrali sonlarni ushla!", "tags": ["t61"], "fan": ""}, {"u": "virtual-28.html", "n": "#28 Tenglamalar sistemasi", "e": "🎯", "t": "Tenglamalar sistemasi", "tags": ["t10"], "fan": ""}, {"u": "virtual-29.html", "n": "#29 Proporsiya pufaklari", "e": "🫧", "t": "Nisbat va proporsiya", "tags": ["t56"], "fan": ""}, {"u": "virtual-30.html", "n": "#30 Viyet yomg'iri", "e": "🌧️", "t": "Kvadrat tenglama (Viyet)", "tags": ["t63", "t1", "t52", "t2"], "fan": ""}, {"u": "virtual-31.html", "n": "#31 Yuza va perimetr", "e": "🫧", "t": "Yuzalar", "tags": ["t41", "t71", "t72", "t73"], "fan": ""}, {"u": "virtual-32.html", "n": "#32 Logarifm orbitasi", "e": "🪐", "t": "Logarifmlar", "tags": ["t20", "t21", "t23", "t67", "t26", "t24", "t28"], "fan": ""}, {"u": "virtual-33.html", "n": "#33 Ketma-ketlik klaviaturasi", "e": "🎹", "t": "Ketma-ketliklar", "tags": ["t4", "t54", "t55"], "fan": ""}, {"u": "virtual-34.html", "n": "#34 Barmoqda ko'paytirish (6–10)", "e": "✋", "t": "Barmoq bilan ko'paytirish", "tags": ["a3", "a7"], "fan": ""}, {"u": "virtual-35.html", "n": "#35 Rim raqamlari", "e": "🫧", "t": "Rim raqamlari", "tags": ["a8"], "fan": ""}, {"u": "virtual-36.html", "n": "#36 Kasrlarni tartibla", "e": "📶", "t": "Kasrlarni o'sish tartibida bos!", "tags": ["a8", "t56"], "fan": ""}, {"u": "virtual-37.html", "n": "#37 Kasrni ½ bilan solishtir", "e": "📦", "t": "½ dan kichik yoki katta?", "tags": ["a8", "t56"], "fan": ""}, {"u": "virtual-38.html", "n": "#38 Daraja nishoni", "e": "🎯", "t": "Darajalar", "tags": ["a6", "t62", "t19", "t22", "t25"], "fan": ""}, {"u": "virtual-39.html", "n": "#39 Kasr va foiz juftlari", "e": "🃏", "t": "Kasr = foiz", "tags": ["a5", "t56", "a8"], "fan": ""}, {"u": "virtual-40.html", "n": "#40 EKUK pufaklari", "e": "🫧", "t": "EKUK", "tags": ["t61"], "fan": ""}, {"u": "virtual-41.html", "n": "#41 Trigonometrik burchak", "e": "📐", "t": "Trigonometriya", "tags": ["t3", "t29", "t30", "t31", "t68", "t33", "t34", "t69"], "fan": ""}, {"u": "virtual-42.html", "n": "#42 Yaxlitlash orbitasi", "e": "🪐", "t": "Yaxlitlash", "tags": ["a8"], "fan": ""}, {"u": "virtual-43.html", "n": "#43 Kvadrat sonlarni kes", "e": "⚔️", "t": "To'liq kvadratlarni kes!", "tags": ["t62", "a6"], "fan": ""}, {"u": "virtual-44.html", "n": "#44 Modul son o'qida", "e": "📏", "t": "Modul son o'qida", "tags": ["t53", "a8"], "fan": ""}, {"u": "virtual-45.html", "n": "#45 Ildiz son o'qida", "e": "📏", "t": "Ildizlarni baholash", "tags": ["t62"], "fan": ""}, {"u": "virtual-46.html", "n": "#46 O'lchov birliklari juftlari", "e": "🃏", "t": "O'lchov birliklari", "tags": ["t10"], "fan": ""}, {"u": "virtual-47.html", "n": "#47 O'nli kasrlarni tartibla", "e": "📶", "t": "O'nli kasrlarni o'sish tartibida bos!", "tags": ["a8"], "fan": ""}, {"u": "virtual-48.html", "n": "#48 Qo'shish-ayirish poygasi", "e": "🏎️", "t": "Qo'shish va ayirish (tezlik)", "tags": ["a1", "a2"], "fan": ""}, {"u": "virtual-49.html", "n": "#49 Grafik doskasi", "e": "📈", "t": "Funksiya grafiklari", "tags": ["t1", "t5", "t6", "t7", "t19", "t20", "t29"], "fan": ""}, {"u": "virtual-50.html", "n": "#50 Raketa: tezlik v = s/t", "e": "🫧", "t": "Fizika: tezlik v = s/t", "tags": ["t8", "t32", "t97", "t98"], "fan": "fizika"}, {"u": "virtual-51.html", "n": "#51 Yo'l: o'lchov birliklari", "e": "🌧️", "t": "Fizika: o'lchov birliklari", "tags": ["t98", "t97", "t32"], "fan": "fizika"}, {"u": "virtual-52.html", "n": "#52 Suv va temir: zichlik", "e": "🪐", "t": "Fizika: zichlik ρ = m/V", "tags": ["t32", "t56", "t97", "t98"], "fan": "fizika"}, {"u": "virtual-53.html", "n": "#53 Nyuton: kuch F = m·a", "e": "🎯", "t": "Fizika: kuch F = m·a", "tags": ["t32", "t97", "t98"], "fan": "fizika"}, {"u": "virtual-54.html", "n": "#54 Elektr zanjiri: Om qonuni", "e": "🎹", "t": "Fizika: Om qonuni I = U/R", "tags": ["t32", "t56", "t97", "t98"], "fan": "fizika"}, {"u": "virtual-55.html", "n": "#55 Mexanik ish A = F·s", "e": "🪐", "t": "Fizika: ish A = F·s", "tags": ["t32", "t97", "t98"], "fan": "fizika"}, {"u": "virtual-56.html", "n": "#56 Quvvat P = A/t", "e": "🫧", "t": "Fizika: quvvat P = A/t", "tags": ["t32", "t97", "t98"], "fan": "fizika"}, {"u": "virtual-57.html", "n": "#57 Bosim p = F/S", "e": "🎹", "t": "Fizika: bosim p = F/S", "tags": ["t32", "t56", "t97", "t98"], "fan": "fizika"}, {"u": "virtual-58.html", "n": "#58 Og'irlik kuchi P = m·g", "e": "🌧️", "t": "Fizika: og'irlik P = m·g (g≈10)", "tags": ["t32", "t97", "t98"], "fan": "fizika"}, {"u": "virtual-59.html", "n": "#59 Issiqlik miqdori Q = cmΔt", "e": "🎯", "t": "Fizika: Q = c·m·Δt", "tags": ["t32", "t97", "t98"], "fan": "fizika"}, {"u": "virtual-60.html", "n": "#60 Ma'bad yo'li: tezlik, masofa, vaqt", "e": "🏃", "t": "Tezlik, masofa, vaqt", "tags": ["t8", "t32", "t97", "t98"], "fan": ""}, {"u": "virtual-61.html", "n": "#61 Xavfli yugurish: uchrashuv va quvish", "e": "🏃", "t": "Uchrashuv va quvish", "tags": ["t8", "t10", "t14"], "fan": ""}, {"u": "virtual-62.html", "n": "#62 Daryo bo'yi: oqim bo'ylab va qarshi", "e": "🏃", "t": "Daryo oqimi bo'ylab va qarshi", "tags": ["t8", "t10"], "fan": ""}, {"u": "virtual-63.html", "n": "#63 Kosmik yugurish: tezlanish", "e": "🏃", "t": "Tezlanish va erkin tushish", "tags": ["t8", "t32", "t97"], "fan": "fizika"}, {"u": "virtual-64.html", "n": "#64 Poyga: foizlar va chegirma", "e": "🏎️", "t": "Foizlar", "tags": ["a3", "a7"], "fan": ""}, {"u": "virtual-65.html", "n": "#65 Poyga: chiziqli funksiya", "e": "🏎️", "t": "Chiziqli funksiya", "tags": ["t10"], "fan": ""}, {"u": "virtual-66.html", "n": "#66 Poyga: nisbat va proporsiya", "e": "🏎️", "t": "Nisbat va proporsiya", "tags": ["a8", "t56"], "fan": ""}, {"u": "virtual-67.html", "n": "#67 Poyga: manfiy sonlar", "e": "🏎️", "t": "Manfiy sonlar", "tags": ["a8"], "fan": ""}, {"u": "tub-sonlar-poygasi.html", "n": "Tub sonlar poygasi", "e": "🏁", "t": "O'yin", "tags": ["t61", "a8"], "fan": ""}, {"u": "matematik-snayper.html", "n": "Matematik snayper", "e": "🎯", "t": "O'yin", "tags": ["a1", "a2", "a3", "a4", "t10"], "fan": ""}, {"u": "shakl-ovchisi.html", "n": "Shakl ovchisi", "e": "📐", "t": "Geometriya o'yini", "tags": ["t40", "t41", "t71", "t72", "t73", "t74", "t86", "t42", "t44"], "fan": ""}, {"u": "savat-oyini.html", "n": "Savat o'yini", "e": "🧺", "t": "O'yin", "tags": ["a1", "a2", "a3", "a7"], "fan": ""}, {"u": "funksiya-ovchisi.html", "n": "Funksiya ovchisi", "e": "📈", "t": "Grafik o'yini", "tags": ["t1", "t5", "t6", "t7", "t19", "t20", "t29", "t30"], "fan": ""}, {"u": "funksiya-ovchisi.html?mode=nature", "n": "Funksiya ovchisi: tabiat", "e": "🌿", "t": "Grafik o'yini", "tags": ["t8", "t27"], "fan": ""}, {"u": "mavzu-oyin.html", "n": "Mavzu o'yini", "e": "🎲", "t": "Mavzuli o'yin", "tags": [], "fan": ""}, {"u": "mavzu-chizish.html", "n": "Grafikni qo'l bilan chizish", "e": "✍️", "t": "Kamera bilan", "tags": ["t1", "t5", "t6", "t7", "t19", "t20", "t29"], "fan": ""}, {"u": "bozor-oyin.html", "n": "Bozor o'yini: foiz va chegirma", "e": "🛒", "t": "O'yin", "tags": ["a5", "t56"], "fan": ""}, {"u": "aqlli-oyin.html", "n": "Aqlli kontrol", "e": "🧠", "t": "O'yin", "tags": [], "fan": ""}, {"u": "ezop-oyin.html", "n": "Ezop masallari", "e": "🦊", "t": "Mantiq o'yini", "tags": [], "fan": ""}, {"u": "arqon.html?mavzu={id}", "n": "Arqon tortish", "e": "🪢", "t": "Sinf o'yini: 1–10 jamoa, har bir mavzu", "tags": ["*"], "fan": ""}, {"u": "viktorina.html?mavzu={id}", "n": "Jonli viktorina (Kahoot uslubida)", "e": "⚡", "t": "Sinf o'yini: telefondan kod bilan", "tags": ["*"], "fan": ""}, {"u": "kataklar.html?mavzu={id}", "n": "Sirli kataklar (Baamboozle uslubida)", "e": "🎁", "t": "Sinf o'yini: jamoalar katak ochadi", "tags": ["*"], "fan": ""}, {"u": "shoh-savol.html?mavzu={id}", "n": "Shoh savol doskasi (Jeopardy)", "e": "👑", "t": "Sinf o'yini: 100–500 ball jadvali", "tags": ["*"], "fan": ""}, {"u": "oltin-sandiq.html?mavzu={id}", "n": "Oltin sandiq (Blooket/Gimkit uslubida)", "e": "💰", "t": "Sinf o'yini: proyektor yoki telefonlar", "tags": ["*"], "fan": ""}, {"u": "mol-ur.html?mavzu={id}", "n": "Mol ur (Wordwall)", "e": "🔨", "t": "Sinf o'yini: to'g'ri javobni ur", "tags": ["*"], "fan": ""}, {"u": "moslashtir.html?mavzu={id}", "n": "Moslashtir: juftlash va xotira (Wordwall)", "e": "🧩", "t": "Sinf o'yini: savol = javob", "tags": ["*"], "fan": ""}, {"u": "omad-gildiragi.html", "n": "Omad g'ildiragi — o'quvchini tanlash", "e": "🎡", "t": "Sinf o'yini: g'ildirak + savol", "tags": [], "fan": ""}, {"u": "reels.html", "n": "Kuvonch Reels — qisqa videolar", "e": "🎬", "t": "Bo'lim: video, reels, Ezop", "tags": [], "fan": ""}, {"u": "reels.html?toifa=matematika", "n": "Matematika videolari", "e": "📐", "t": "Reels: matematika tarixi, Pifagor, IMO", "tags": [], "fan": ""}, {"u": "sinf-oyinlari.html", "n": "Sinf o'yinlari bo'limi", "e": "🎯", "t": "Bo'lim: Arqon tortish, Viktorina, kahoot, blooket, wordwall, baamboozle, jeopardy", "tags": [], "fan": ""}, {"u": "jamoa.html", "n": "Jamoa bo'lib o'ynash", "e": "👥", "t": "Jamoaviy", "tags": [], "fan": ""}, {"u": "chempionat.html", "n": "Chempionat (turnir)", "e": "🏆", "t": "Turnir", "tags": [], "fan": ""}, {"u": "noldan-pigacha.html", "n": "Noldan π gacha", "e": "π", "t": "Kurs", "tags": [], "fan": ""}, {"u": "matematika.html", "n": "Matematika bo'limi", "e": "📐", "t": "Bo'lim", "tags": [], "fan": ""}, {"u": "oyinlar.html", "n": "Barcha o'yinlar", "e": "🎮", "t": "Bo'lim", "tags": [], "fan": ""}, {"u": "fizika.html", "n": "Fizika laboratoriyasi: birliklar, qonunlar, tajribalar", "e": "⚛️", "t": "Fizika", "tags": ["t32", "t97", "t98"], "fan": "fizika"}, {"u": "tarozi.html", "n": "Tarozi laboratoriyasi: tortish, taqqoslash, tenglama", "e": "⚖️", "t": "Fizika va matematika", "tags": ["t10", "t14", "t32"], "fan": "fizika"}, {"u": "sudoku.html", "n": "Sudoku", "e": "🧩", "t": "Mantiq o'yini", "tags": [], "fan": ""}, {"u": "shaxmat.html", "n": "Shaxmat", "e": "♟️", "t": "Mantiq o'yini", "tags": [], "fan": ""}, {"u": "royale.html", "n": "Math Royale (battle royale)", "e": "⚔️", "t": "O'yinlar bo'limi", "tags": [], "fan": ""}, {"u": "royale-orol.html", "n": "Math Royale: Orol jangi", "e": "🏝️", "t": "Battle royale", "tags": ["a1", "a2", "a3", "a4", "a5", "t10"], "fan": ""}, {"u": "royale-airdrop.html", "n": "Math Royale: Airdrop ovchisi", "e": "🪂", "t": "O'yin", "tags": ["a1", "a2", "a3", "a4"], "fan": ""}, {"u": "ai-slayd.html", "n": "AI slayd — bepul", "e": "🤖", "t": "Vosita", "tags": [], "fan": ""}, {"u": "viktorina.html?aralash=1", "n": "Hamma fandan aralash viktorina", "e": "🔀", "t": "Sinf o'yini: 200+ fan va bo'lim, 30 savol", "tags": [], "fan": ""}, {"u": "ai-work/", "n": "AI work — sun'iy intellekt bilan o'qitish (master-klass)", "e": "🧠", "t": "Ustozlar uchun: slaydlar va materiallar", "tags": [], "fan": ""}, {"u": "vs.html", "n": "VS — narxlarni taqqoslash", "e": "🆚", "t": "Vosita", "tags": [], "fan": ""}, {"u": "english/", "n": "Ingliz tili (English)", "e": "🇬🇧", "t": "Bo'lim", "tags": [], "fan": ""}, {"u": "english/index.html#ielts", "n": "IELTS tayyorlov", "e": "🎓", "t": "Ingliz tili", "tags": [], "fan": ""}, {"u": "sat-english.html", "n": "SAT English — Reading & Writing", "e": "📝", "t": "SAT", "tags": [], "fan": ""}, {"u": "sertifikat.html#sat", "n": "SAT Math sinovi", "e": "📐", "t": "SAT", "tags": [], "fan": ""}];
  var MAVZULAR = [{"id": "t1", "n": "1. Kvadrat funksiya va uning grafigi"}, {"id": "t2", "n": "2. Kvadrat tengsizlik va uning yechimi"}, {"id": "t3", "n": "3. Trigonometrik ayniyatlar"}, {"id": "t4", "n": "4. Arifmetik va geometrik progressiya"}, {"id": "t5", "n": "5. Funksiya tushunchasi"}, {"id": "t6", "n": "6. Funksiya xossalari"}, {"id": "t7", "n": "7. Funksiya grafiklarini sodda almashtirish"}, {"id": "t8", "n": "8. Chiziqli va kvadratik modellashtirish"}, {"id": "t9", "n": "9. Loyiha ishi. Munosabatlar va funksiyalar"}, {"id": "t10", "n": "10. Sodda ratsional tenglamalar"}, {"id": "t11", "n": "11. Sodda ratsional tenglamalar sistemasi"}, {"id": "t12", "n": "12. Sodda ratsional tengsizliklar"}, {"id": "t13", "n": "13. Sodda ratsional tengsizliklar sistemasi"}, {"id": "t14", "n": "14. Ratsional tenglamalarga doir misollar yechish"}, {"id": "t15", "n": "15. Sodda irratsional tenglamalar"}, {"id": "t16", "n": "16. Irratsional tenglamalarga doir misollar yechish"}, {"id": "t17", "n": "17. Sodda irratsional tenglamalar sistemasi"}, {"id": "t18", "n": "18. Ratsional va irratsional ifodalarga doir misollar"}, {"id": "t19", "n": "19. Ko'rsatkichli funksiya"}, {"id": "t20", "n": "20. Logarifmik funksiya"}, {"id": "t21", "n": "21. Ko'rsatkichli va logarifmik ifodalarni soddalashtirish"}, {"id": "t22", "n": "22. Sodda ko'rsatkichli tenglamalar"}, {"id": "t23", "n": "23. Sodda logarifmik tenglamalar"}, {"id": "t24", "n": "24. Ko'rsatkichli va logarifmik tenglamalar sistemasi"}, {"id": "t25", "n": "25. Sodda ko'rsatkichli tengsizliklar"}, {"id": "t26", "n": "26. Sodda logarifmik tengsizliklar"}, {"id": "t27", "n": "27. Ko'rsatkichli modellashtirish"}, {"id": "t28", "n": "28. Ko'rsatkichli va logarifmik ifodalarga doir misollar"}, {"id": "t29", "n": "29. Trigonometrik funksiyalar"}, {"id": "t30", "n": "30. Teskari trigonometrik funksiyalar"}, {"id": "t31", "n": "31. Trigonometrik funksiyalarga doir misollar"}, {"id": "t32", "n": "32. STEM topshiriq"}, {"id": "t33", "n": "33. sin x = a, cos x = a trigonometrik tenglamalar"}, {"id": "t34", "n": "34. tg x = a, ctg x = a trigonometrik tenglamalar"}, {"id": "t35", "n": "35. Trigonometrik tenglamalarni yechish"}, {"id": "t36", "n": "36. Eng sodda trigonometrik tengsizliklar"}, {"id": "t37", "n": "37. Tasodifiy hodisalar"}, {"id": "t38", "n": "38. Ehtimollikni hisoblashda kombinatorika formulalaridan foydalanish"}, {"id": "t39", "n": "39. Teng ehtimolli hodisalar"}, {"id": "t40", "n": "40. Planimetriyaning mantiqiy tuzilishi"}, {"id": "t41", "n": "41. Geometrik masalalar va ularni yechish usullari"}, {"id": "t42", "n": "42. Stereometriyaning asosiy tushunchalari"}, {"id": "t43", "n": "43. Fazoda to'g'ri chiziqlar va tekisliklar"}, {"id": "t44", "n": "44. Fazoviy geometrik shakllar. Ko'pyoqlar"}, {"id": "t45", "n": "45. Ko'pyoqlarni tasvirlash va modelini yasash"}, {"id": "t46", "n": "46. Fazoda to'g'ri chiziqlarning o'zaro joylashuvi"}, {"id": "t47", "n": "47. Ayqash to'g'ri chiziqlar"}, {"id": "t48", "n": "48. Fazoda to'g'ri chiziqlar va tekisliklarning o'zaro joylashuvi"}, {"id": "t49", "n": "49. Fazoda tekisliklarning o'zaro joylashuvi"}, {"id": "t50", "n": "50. Fazoda parallel proyeksiyalash"}, {"id": "a1", "n": "A1. Qo'shish amali"}, {"id": "a2", "n": "A2. Ayirish amali"}, {"id": "a3", "n": "A3. Ko'paytirish amali"}, {"id": "a4", "n": "A4. Bo'lish amali"}, {"id": "a5", "n": "A5. Foizlar bilan amallar"}, {"id": "a6", "n": "A6. Darajaga ko'tarish amali"}, {"id": "a7", "n": "A7. Ko'paytirish (karra) jadvali"}, {"id": "a8", "n": "A8. Sonlar"}, {"id": "t51", "n": "51. Qisqa ko'paytirish formulalari"}, {"id": "t52", "n": "52. Ko'phadni ko'paytuvchilarga ajratish"}, {"id": "t53", "n": "53. Modulli tenglamalar va tengsizliklar"}, {"id": "t54", "n": "54. Arifmetik progressiya"}, {"id": "t55", "n": "55. Geometrik progressiya"}, {"id": "t56", "n": "56. Nisbat, proporsiya va foizli masalalar"}, {"id": "t57", "n": "57. O'rta qiymatlar (arifmetik, geometrik, garmonik)"}, {"id": "t58", "n": "58. Determinantlar va Kramer usuli"}, {"id": "t59", "n": "59. Funksiyaning limiti asoslari"}, {"id": "t60", "n": "60. Hosila va uning tatbiqlari (asosiy formulalar)"}, {"id": "t61", "n": "61. Bo'linish belgilari, EKUB va EKUK"}, {"id": "t62", "n": "62. Kvadrat ildiz va ratsional ko'rsatkichli daraja"}, {"id": "t63", "n": "63. Vyet teoremasi"}, {"id": "t64", "n": "64. Irratsional tenglamalar"}, {"id": "t65", "n": "65. Funksiyaning aniqlanish sohasi"}, {"id": "t66", "n": "66. Gorner sxemasi va Bezu teoremasi"}, {"id": "t67", "n": "67. Logarifm xossalari va sodda logarifmik tenglamalar"}, {"id": "t68", "n": "68. Asosiy trigonometrik ayniyatlar va keltirish formulalari"}, {"id": "t69", "n": "69. Sodda trigonometrik tenglamalar (sin x = a, cos x = a)"}, {"id": "t70", "n": "70. Aniqmas integral asoslari"}, {"id": "t71", "n": "71. Uchburchak va uning xossalari"}, {"id": "t72", "n": "72. To'rtburchaklar va ularning xossalari"}, {"id": "t73", "n": "73. Aylana va doira"}, {"id": "t74", "n": "74. Muntazam ko'pburchaklar"}, {"id": "t75", "n": "75. Prizma va parallelepiped"}, {"id": "t76", "n": "76. Piramida"}, {"id": "t77", "n": "77. Silindr"}, {"id": "t78", "n": "78. Konus"}, {"id": "t79", "n": "79. Shar va sfera"}, {"id": "t80", "n": "80. Ichki va tashqi chizilgan shakllar"}, {"id": "t81", "n": "81. Jismlar kombinatsiyasi (shar, silindr, konus, prizma)"}, {"id": "t82", "n": "82. Dekart koordinatalari (tekislikda)"}, {"id": "t83", "n": "83. Vektorlar (tekislikda)"}, {"id": "t84", "n": "84. Fazoda koordinatalar va vektorlar"}, {"id": "t85", "n": "85. Sinuslar va kosinuslar teoremalari"}, {"id": "t86", "n": "86. Shakllar o'xshashligi"}, {"id": "t87", "n": "87. Fazoda burchak va masofalar"}, {"id": "t88", "n": "88. Jismlarning kesimlari"}, {"id": "t89", "n": "89. Faktorial"}, {"id": "t90", "n": "90. Kombinatorikaning asosiy qoidalari"}, {"id": "t91", "n": "91. O'rin almashtirish, o'rinlashtirish va guruhlash"}, {"id": "t92", "n": "92. Ehtimollik: klassik ta'rif"}, {"id": "t93", "n": "93. Ehtimollik qoidalari"}, {"id": "t94", "n": "94. To'plamlar nazariyasi asoslari"}, {"id": "t95", "n": "95. Eyler–Venn doiralari va kiritish-chiqarish formulasi"}, {"id": "t96", "n": "96. Nyuton binomi"}, {"id": "t97", "n": "97. Fizika uchun matematika: formulalar bilan ishlash"}, {"id": "t98", "n": "98. O'lchov birliklari va shkala"}, {"id": "t99", "n": "99. O'rtacha kvadratik chetlanish, tanlanma va xatolik chegarasi"}, {"id": "t100", "n": "100. Diagrammalar: nuqtali, quti diagrammasi, gistogramma"}, {"id": "t101", "n": "101. Sochilma diagramma va eng yaxshi moslik chizig'i"}, {"id": "t102", "n": "102. Kompleks sonlar"}];
  // 2026-12-20: aniq nomlar faqat o'zbekchada — asl nom ka-til.js tarjima kaliti, o'zgartirilmaydi
  var ANIQ = {"t10": "Sodda ratsional va chiziqli tenglamalar", "t62": "Sonlar, kvadrat ildiz va ratsional ko'rsatkichli daraja", "t63": "Kvadrat tenglama va Vyet teoremasi", "t64": "Irratsional tenglama va tengsizliklar", "t65": "Funksiyaning aniqlanish sohasi, murakkab va teskari funksiya", "t70": "Aniqmas va aniq integral asoslari", "t94": "To'plamlar va mulohazalar asoslari", "t100": "Diagrammalar: nuqtali, quti, doiraviy, ustunli, gistogramma"};
  if ((function () { try { var q = /[?&]til=(uz|ru|en|kk|ky)\b/.exec(location.search); return ((q && q[1]) || localStorage.getItem("ka.til") || "uz") === "uz"; } catch (e) { return true; } })()) MAVZULAR.forEach(function (t) { if (ANIQ[t.id]) t.n = t.id.slice(1) + ". " + ANIQ[t.id]; });
  window.KA_OYINLAR = OYINLAR; window.KA_MAVZULAR = MAVZULAR;
  function norm(s) { return String(s).toLowerCase().replace(/[ʻʼ‘’`]/g, "'").replace(/\s+/g, " ").trim(); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  var css = document.createElement("style");
  css.textContent = [
    ".ka-q{margin:14px 0 0;position:relative}",
    ".ka-q input{width:100%;box-sizing:border-box;padding:13px 16px;border-radius:14px;border:1px solid rgba(124,155,255,.35);background:rgba(11,18,32,.85);color:#eef2ff;font:600 15px/1.2 inherit;outline:none}",
    ".ka-q input:focus{border-color:#5ee6c7;box-shadow:0 0 0 3px rgba(94,230,199,.15)}",
    ".ka-q-res{display:none;margin-top:8px;border:1px solid rgba(124,155,255,.25);border-radius:14px;background:#0e1628;max-height:380px;overflow:auto;text-align:left}",
    ".ka-q-res.on{display:block}",
    ".ka-q-res .h{padding:8px 12px 2px;font:700 11px/1 inherit;color:#9fb0d0;text-transform:uppercase;letter-spacing:.05em}",
    ".ka-q-res a{display:flex;gap:10px;align-items:center;padding:9px 12px;color:#eef2ff;text-decoration:none;font-size:14px;border-top:1px solid rgba(255,255,255,.05)}",
    ".ka-q-res a:hover{background:rgba(94,230,199,.1)}",
    ".ka-q-res a small{margin-left:auto;color:#9fb0d0;font-size:12px;white-space:nowrap}",
    ".ka-q-res .no{padding:12px;color:#9fb0d0;font-size:14px}",
    ".ka-toyin{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:10px 0 14px;padding:10px 12px;border:1px dashed rgba(94,230,199,.45);border-radius:12px;background:rgba(94,230,199,.06)}",
    ".ka-toyin b{font-size:13px;color:#5ee6c7;margin-right:4px}",
    ".ka-toyin a{display:inline-flex;gap:6px;align-items:center;padding:7px 11px;border-radius:999px;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.05);color:#eef2ff;text-decoration:none;font-size:13px;line-height:1}",
    ".ka-toyin a:hover{border-color:#5ee6c7}",
    ".ka-toyin a.fz{border-color:rgba(255,212,121,.5)}"
  ].join("");
  document.head.appendChild(css);

  // data-fan="boshqa" (bosh sahifa): matematika mavzulari va o'yinlari chiqmaydi, ular Matematika bo'limida
  var BOSHQA = /^(aqlli-oyin|ezop-oyin|arqon|viktorina|kataklar|shoh-savol|oltin-sandiq|mol-ur|moslashtir|omad-gildiragi|sinf-oyinlari|matematika|oyinlar|fizika|tarozi|sudoku|shaxmat|ai-slayd|vs|sat-english)\.html|^reels\.html$|^(ai-work|english)\//;
  function boshqa(g) { return g.fan === "fizika" || BOSHQA.test(g.u); }
  function matUrl(g) { return /^(omad-gildiragi|sinf-oyinlari|aqlli-oyin)\.html$/.test(g.u) ? g.u + "?fan=mat" : g.u.replace("mavzu={id}", "fan=mat"); }
  function search(q, um) {
    q = norm(q); if (q.length < 1) return { t: [], g: [] };
    var ts = um ? [] : MAVZULAR.filter(function (m) { return norm(m.n).indexOf(q) > -1; }).slice(0, 12);
    var gs = OYINLAR.filter(um ? boshqa : function (g) { return g.u !== "viktorina.html?aralash=1"; }).filter(function (g) { return norm(g.n + " " + g.t + " " + (g.fan || "")).indexOf(q) > -1; }).slice(0, 12);
    return { t: ts, g: gs };
  }
  /* ---------- Kuchli qidiruv (Matematika bo'limi): bo'limlar, mavzular, elektron kitob, kurslar, o'yinlar ---------- */
  var CYR = { "а":"a","б":"b","в":"v","г":"g","д":"d","е":"e","ё":"yo","ж":"j","з":"z","и":"i","й":"y","к":"k","л":"l","м":"m","н":"n","о":"o","п":"p","р":"r","с":"s","т":"t","у":"u","ф":"f","х":"x","ц":"s","ч":"ch","ш":"sh","щ":"sh","ъ":"","ы":"i","ь":"","э":"e","ю":"yu","я":"ya","ў":"o","қ":"q","ғ":"g","ҳ":"h" };
  function nz(s) {
    return String(s).toLowerCase().replace(/[а-яёўқғҳ]/g, function (c) { return CYR[c] != null ? CYR[c] : c; })
      .replace(/(\d+)\s*-?\s*(sinf|синф)/g, " sinf$1 ").replace(/π/g, " pi ").replace(/√/g, " ildiz ").replace(/[ʻʼ‘’`'´]/g, "").replace(/[^a-z0-9\s]+/g, " ").replace(/\s+/g, " ").trim();
  }
  function lev1(a, b) { // a va b orasidagi farq ≤ 1 harfmi (almashtirish/qo'shish/tushirib qoldirish)
    if (a === b) return true; var la = a.length, lb = b.length; if (Math.abs(la - lb) > 1) return false;
    if (la === lb) { var k = 0; while (k < la && a[k] === b[k]) k++; if (k < la - 1 && a[k] === b[k + 1] && a[k + 1] === b[k] && a.slice(k + 2) === b.slice(k + 2)) return true; } // yonma-yon harflar almashgan
    var i = 0, j = 0, d = 0;
    while (i < la && j < lb) { if (a[i] === b[j]) { i++; j++; continue; } if (++d > 1) return false; if (la > lb) i++; else if (lb > la) j++; else { i++; j++; } }
    return d + (la - i) + (lb - j) <= 1;
  }
  var TUR = { b: ["🧭", "Bo'limlar va vositalar"], m: ["📘", "Mavzular (mashq va testlar)"], k: ["📖", "Elektron kitob 1–11-sinf"], n: ["π", "Noldan π gacha"], g: ["🎮", "O'yinlar"], d: ["🚁", "Dron va robototexnika"] };
  var DOCS = null, idxP = null;
  function mk(t, nom, url, iz, kw, ic) { var nn = nz(nom), xx = nz((iz || "") + " " + (kw || "")); return { t: t, nom: nom, url: url, iz: iz || "", ic: ic, nn: nn, xx: xx, ww: (nn + " " + xx).split(" ") }; }
  function buildDocs() {
    var d = [];
    (window.KA_MAT_INDEKS || []).forEach(function (r) { d.push(mk(r[0], r[1], r[2], r[3], r[4])); });
    if (!window.KA_MAT_INDEKS) MAVZULAR.forEach(function (m) { d.push(mk("m", m.n, "mashqlar.html#" + m.id, "", "")); });
    OYINLAR.forEach(function (g) {
      if (g.u === "viktorina.html?aralash=1" || boshqa(g) && !/arqon|viktorina|kataklar|shoh-savol|oltin-sandiq|mol-ur|moslashtir/.test(g.u)) return;
      d.push(mk("g", g.n, matUrl(g), g.t, g.fan, g.e));
    });
    return d;
  }
  function loadIdx() {
    if (window.KA_MAT_INDEKS) return Promise.resolve();
    if (!idxP) idxP = new Promise(function (ok) {
      var sc = document.createElement("script"); sc.src = "ka-mat-indeks.js?v=20261208"; sc.async = true;
      sc.onload = sc.onerror = function () { DOCS = null; ok(); }; document.head.appendChild(sc);
    });
    return idxP;
  }
  function find(q) {
    var toks = nz(q).split(" ").filter(Boolean); if (!toks.length) return [];
    if (!DOCS) DOCS = buildDocs();
    var out = [];
    DOCS.forEach(function (d) {
      var sc = 0;
      for (var i = 0; i < toks.length; i++) {
        var t = toks[i], p = d.nn.indexOf(t);
        if (p > -1) { sc += 10 + (p === 0 || d.nn[p - 1] === " " ? 6 : 0) + (d.nn === t ? 20 : 0); continue; }
        if (d.xx.indexOf(t) > -1) { sc += 3; continue; }
        if (t.length >= 4 && !/\d/.test(t) && d.ww.some(function (w) { return w.length >= 3 && (lev1(t, w) || lev1(t, w.slice(0, t.length))); })) { sc += 2; continue; }
        return;
      }
      sc += d.t === "b" ? 4 : d.t === "m" ? 3 : 0;
      out.push({ d: d, s: sc - d.nn.length / 200 });
    });
    out.sort(function (a, b) { return b.s - a.s; });
    return out;
  }
  function hl(text, q) {
    var h = esc(text), toks = nz(q).split(" ").filter(function (t) { return t.length > 1; });
    if (!toks.length) return h;
    var src = text.toLowerCase().replace(/[ʻʼ‘’`'´]/g, "'"), marks = [];
    toks.forEach(function (t) { var re = new RegExp(t.split("").join("'?"), "g"), m; while ((m = re.exec(src))) marks.push([m.index, m.index + m[0].length]); });
    if (!marks.length) return h;
    marks.sort(function (a, b) { return a[0] - b[0]; });
    var r = "", pos = 0;
    marks.forEach(function (m) { if (m[0] < pos) return; r += esc(text.slice(pos, m[0])) + "<mark>" + esc(text.slice(m[0], m[1])) + "</mark>"; pos = m[1]; });
    return r + esc(text.slice(pos));
  }
  var CSS2 = ".ka-q mark{background:rgba(255,212,121,.28);color:inherit;border-radius:3px;padding:0 1px}.ka-q-res a.act{background:rgba(94,230,199,.16);outline:1px solid rgba(94,230,199,.5)}" +
    ".ka-q-res a .nm{display:flex;flex-direction:column;gap:2px;min-width:0}.ka-q-res a .nm i{font-style:normal;font-size:12px;color:#9fb0d0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}" +
    ".ka-q-res a .ic{width:24px;text-align:center;flex:0 0 24px}.ka-q-res .more{display:block;width:100%;text-align:left;background:none;border:0;border-top:1px solid rgba(255,255,255,.05);color:#5ee6c7;font:600 13px/1 inherit;padding:9px 12px;cursor:pointer}" +
    ".ka-q-res .cnt{padding:8px 12px;font-size:12px;color:#9fb0d0;border-bottom:1px solid rgba(255,255,255,.06)}.ka-q-chips{display:flex;flex-wrap:wrap;gap:6px;padding:10px 12px}" +
    ".ka-q-chips button{border:1px solid rgba(124,155,255,.35);background:rgba(124,155,255,.08);color:#eef2ff;border-radius:999px;padding:6px 11px;font:600 13px/1 inherit;cursor:pointer}" +
    ".ka-q .kbd{position:absolute;right:12px;top:12px;font:700 11px/1 ui-monospace,monospace;color:#9fb0d0;border:1px solid rgba(159,176,208,.4);border-radius:6px;padding:4px 6px;pointer-events:none}" +
    ".ka-q input:focus+.kbd,.ka-q.has .kbd{display:none}@media(pointer:coarse){.ka-q .kbd{display:none}}.ka-q-res{max-height:min(460px,65vh)}";
  var MASHHUR = ["Kalkulyator", "Kvadrat tenglama", "Logarifm", "Trigonometriya", "Foiz", "Pifagor", "Kasrlar", "Hosila", "Ehtimollik", "Progressiya"];

  function renderBox(host, base) {
    var um = host.getAttribute("data-fan") === "boshqa";
    if (!um) return renderPro(host);
    host.innerHTML = '<div class="ka-q"><input type="search" placeholder="🔎 O\'yin yoki bo\'lim qidiring: sudoku, shaxmat, fizika, Om…" aria-label="Qidiruv"><div class="ka-q-res"></div></div>';
    var inp = host.querySelector("input"), res = host.querySelector(".ka-q-res");
    inp.addEventListener("input", function () {
      var q = inp.value.trim();
      if (!q) { res.className = "ka-q-res"; res.innerHTML = ""; return; }
      var r = search(q, um), html = "";
      if (r.g.length) html += '<div class="h">🎮 O\'yinlar</div>' + r.g.map(function (g) { return '<a href="' + g.u.replace(/[?&]mavzu=\{id\}/, "") + '"><span>' + g.e + '</span><span>' + esc(g.n) + '</span><small>' + esc(g.t) + '</small></a>'; }).join("");
      if (!html) html = '<div class="no">Hech narsa topilmadi. Boshqa so\'z bilan urinib ko\'ring.</div>';
      res.innerHTML = html; res.className = "ka-q-res on";
    });
    document.addEventListener("click", function (e) { if (!host.contains(e.target)) res.className = "ka-q-res"; });
    inp.addEventListener("focus", function () { if (inp.value.trim()) res.className = "ka-q-res on"; });
  }
  function renderPro(host) {
    var st = document.createElement("style"); st.textContent = CSS2; document.head.appendChild(st);
    host.innerHTML = '<div class="ka-q"><input type="search" enterkeyhint="search" autocomplete="off" placeholder="🔎 Matematikadan qidiring: mavzu, sinf, formula, o\'yin, kalkulyator…" aria-label="Matematika bo\'yicha qidiruv"><span class="kbd">/</span><div class="ka-q-res" role="listbox"></div></div>';
    var box = host.querySelector(".ka-q"), inp = host.querySelector("input"), res = host.querySelector(".ka-q-res"), open = {}, act = -1, tm = 0;
    function links() { return res.querySelectorAll("a"); }
    function setAct(i) { var L = links(); if (!L.length) return; act = (i + L.length) % L.length; L.forEach(function (a, j) { a.classList.toggle("act", j === act); }); L[act].scrollIntoView({ block: "nearest" }); }
    function chips() {
      res.innerHTML = '<div class="h">🔥 Ko\'p qidiriladi</div><div class="ka-q-chips">' + MASHHUR.map(function (m) { return "<button type=\"button\">" + esc(m) + "</button>"; }).join("") + "</div>";
      res.className = "ka-q-res on";
    }
    function show() {
      var q = inp.value.trim(); act = -1; box.classList.toggle("has", !!q);
      if (!q) { chips(); return; }
      var r = find(q);
      if (!r.length) { res.innerHTML = '<div class="no">«' + esc(q) + '» bo\'yicha hech narsa topilmadi. Qisqaroq yoki boshqa so\'z yozib ko\'ring (masalan: <b>logarifm</b>, <b>7-sinf</b>, <b>EKUK</b>).</div>'; res.className = "ka-q-res on"; return; }
      var g = {}, ord = []; r.forEach(function (x) { if (!g[x.d.t]) { g[x.d.t] = []; ord.push(x.d.t); } g[x.d.t].push(x.d); }); // guruhlar eng mos natijasi bo'yicha tartiblanadi
      var html = '<div class="cnt">' + r.length + " ta natija</div>";
      ord.forEach(function (t) {
        var L = g[t]; if (!L) return;
        var lim = open[t] ? 60 : t === "b" ? 5 : 6;
        html += '<div class="h">' + TUR[t][0] + " " + TUR[t][1] + " · " + L.length + "</div>";
        html += L.slice(0, lim).map(function (d) {
          return '<a href="' + esc(d.url) + '"><span class="ic">' + (d.ic || TUR[t][0]) + '</span><span class="nm"><span>' + hl(d.nom, q) + "</span>" + (d.iz ? "<i>" + esc(d.iz) + "</i>" : "") + "</span></a>";
        }).join("");
        if (L.length > lim) html += '<button type="button" class="more" data-t="' + t + '">Yana ' + (L.length - lim) + " ta ko'rsatish ↓</button>";
      });
      res.innerHTML = html; res.className = "ka-q-res on";
    }
    inp.addEventListener("input", function () { open = {}; clearTimeout(tm); tm = setTimeout(show, 60); });
    inp.addEventListener("focus", function () { loadIdx().then(function () { if (document.activeElement === inp || inp.value) show(); }); show(); });
    inp.addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown") { e.preventDefault(); setAct(act + 1); }
      else if (e.key === "ArrowUp") { e.preventDefault(); setAct(act - 1); }
      else if (e.key === "Enter") { var L = links(); var a = L[act > -1 ? act : 0]; if (a) { e.preventDefault(); location.href = a.href; } }
      else if (e.key === "Escape") { res.className = "ka-q-res"; inp.blur(); }
    });
    res.addEventListener("click", function (e) {
      var m = e.target.closest(".more"); if (m) { open[m.dataset.t] = 1; show(); return; }
      var c = e.target.closest(".ka-q-chips button"); if (c) { inp.value = c.textContent; show(); inp.focus(); }
    });
    document.addEventListener("click", function (e) { if (!host.contains(e.target)) res.className = "ka-q-res"; });
    document.addEventListener("keydown", function (e) {
      if (e.key !== "/" || e.ctrlKey || e.metaKey) return;
      var a = document.activeElement; if (a && (/INPUT|TEXTAREA|SELECT/.test(a.tagName) || a.isContentEditable)) return;
      e.preventDefault(); inp.focus(); inp.scrollIntoView({ block: "center", behavior: "smooth" });
    });
    // ?q=… bilan kelinsa — darrov qidiramiz
    var q0 = (location.search.match(/[?&]q=([^&]+)/) || [])[1];
    if (q0) { inp.value = decodeURIComponent(q0.replace(/\+/g, " ")); loadIdx().then(show); }
  }

  function init() {
    var box = document.getElementById("ka-qidiruv");
    if (box) renderBox(box, box.getAttribute("data-base") || "mashqlar.html");
    // Mavzu ichida mos o'yinlar
    var secs = document.querySelectorAll("section.topic[id]");
    // mashqlar.html: "Virtual o'yinlar" havolalari matematika rejimida ochiladi (fizika qatoridagi "barchasi" — fizika)
    if (secs.length) Array.prototype.forEach.call(document.querySelectorAll("a[href=\"virtual.html\"]"), function (a) { a.href = "virtual.html?fan=" + (a.textContent === "barchasi" ? "fizika" : "mat"); });
    Array.prototype.forEach.call(secs, function (sec) {
      var id = sec.id;
      var all = OYINLAR.filter(function (g) { return g.tags.indexOf("*") > -1; });
      // avval mavzuning o'ziga bog'langan o'yinlar, keyin shu mavzu savollari bilan qo'l o'yini, oxirida umumiy sinf o'yinlari
      var list = OYINLAR.filter(function (g) { return g.tags.indexOf(id) > -1; }).slice(0, 6)
        .concat([{ u: "mavzu-oyin.html?mavzu={id}", n: "Mavzu o'yini (qo'l bilan)", e: "🖐", t: "Kamera", tags: [], fan: "" }], all);
      var row = document.createElement("div"); row.className = "ka-toyin";
      row.innerHTML = "<b>🎮 Shu mavzuga mos o'yinlar:</b>" + list.map(function (g) {
        return '<a href="' + g.u.replace("{id}", id) + '" class="' + (g.fan === "fizika" ? "fz" : "") + '"><span>' + g.e + '</span>' + esc(g.n) + '</a>';
      }).join("");
      var h2 = sec.querySelector("h2");
      if (h2 && h2.parentNode === sec) { if (h2.nextSibling) sec.insertBefore(row, h2.nextSibling); else sec.appendChild(row); }
      else sec.insertBefore(row, sec.firstChild);
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
