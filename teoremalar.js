/* Kuvonch Academy — teoremalar ro'yxati (teorema-oyini.html va viktorina). O'zgartirsangiz: node tools/teorema-savollar.js, keyin node tools/bolimlar.js. Geometriyaning asosiy qismi pogorelov-1.js dan olinadi (POG_DATA[].x),
   aksioma, yasash usuli va takrorlar chiqarib tashlanadi; qolgan bo'limlar shu yerda yozilgan. */
(function(){
"use strict";
var AKS={"1.1":1,"1.2":1,"1.3":1,"1.4":1,"1.5":1,"1.6":1,"15.1":1,"15.2":1,"15.3":1,"15.4":1};
var USUL={"5.7":1,"5.8":1,"12.7":1,"13.6":1,"14.1":1,"21.1":1,"8.6":1,"18.5":1};
var TAKROR={"16.2":1};
var NOM={"1.7":"Ikki to'g'ri chiziqning kesishishi","3.1":"Uchburchaklar tengligining 1-alomati (TBT)","3.2":"Uchburchaklar tengligining 2-alomati (BTB)","3.3":"Uchburchaklar tengligining 3-alomati (TTT)","3.6":"Teng yonli uchburchakda asosga mediana","3.7":"Teng tomonli uchburchak burchaklari","4.2":"To'g'ri chiziqlarning parallellik alomatlari","4.3":"Parallel chiziqlar va kesuvchi burchaklari","4.4":"Uchburchak burchaklarining yig'indisi","4.5":"Uchburchakdagi o'tkir burchaklar soni","4.6":"Uchburchakning tashqi burchagi","4.9":"Tushirilgan perpendikulyarning yagonaligi","4.10":"Parallel chiziqlarning teng uzoqligi","5.5":"O'rta perpendikulyar xossasi","5.6":"Burchak bissektrisasi — geometrik o'rin","6.3":"To'g'ri to'rtburchak diagonallari","6.4":"Romb diagonallari","6.5":"Kvadrat xossalari","7.1":"Kosinus faqat burchakka bog'liq","7.3":"Pifagor teoremasiga teskari teorema","7.4":"Katet va gipotenuza","7.8":"To'ldiruvchi burchaklar formulalari","7.9":"sin, cos, tg ning o'sishi va kamayishi","8.1":"Kesma o'rtasining koordinatalari","8.5":"To'g'ri chiziqning o'qlarga nisbatan holati","8.7":"Burchak koeffitsiyentlari alomati","8.8":"To'g'ri chiziq va aylananing o'zaro holati","8.9":"180° − α uchun keltirish formulalari","9.3":"Markaziy simmetriya","9.4":"O'q simmetriyasi","9.6":"Parallel ko'chirishning yagonaligi","9.9":"Tenglik va harakat","10.2":"Vektorlarni qo'shish xossalari","10.3":"Vektorlarni qo'shishning uchburchak qoidasi","10.4":"Vektorni songa ko'paytirish","10.5":"Vektorlarning kollinearlik alomati","10.6":"Vektorni ikki vektorga yoyish","10.8":"Vektorlarning perpendikulyarlik alomati","11.2":"Uchburchaklar o'xshashligining 1-alomati","11.3":"Uchburchaklar o'xshashligining 2-alomati","11.4":"Uchburchaklar o'xshashligining 3-alomati","11.5":"To'g'ri burchakli uchburchaklar o'xshashligi","11.6":"Katet va balandlik — o'rta proporsional","11.8":"Ichki chizilgan burchak teoremasi","11.9":"Diametrga tiralgan burchak","11.10":"Kesishuvchi vatarlar teoremasi","11.11":"Kesuvchi va urinma teoremasi","12.2":"Uchburchak turini tomonlardan aniqlash","12.4":"Sinuslar teoremasi va tashqi aylana","12.5":"Tomon va qarshi burchak munosabati","12.6":"Parallelogramm diagonallari teoremasi","13.2":"Ko'pburchak ichki burchaklari yig'indisi","13.3":"Ko'pburchak tashqi burchaklari yig'indisi","13.5":"Muntazam ko'pburchaklar o'xshashligi","13.8":"Ichki va tashqi chizilgan to'rtburchak","14.6":"Tashqi va ichki aylana radiuslari","14.7":"O'xshash shakllar yuzlari","15.5":"Tekislik: chiziq va nuqta orqali","15.7":"To'g'ri chiziq va tekislikning kesishishi","15.8":"Tekislik: uch nuqta orqali","15.9":"Tekislik fazoni ajratadi","16.1":"Fazoda parallel chiziqning yagonaligi","16.3":"Chiziq va tekislikning parallellik alomati","16.4":"Tekisliklarning parallellik alomati","16.5":"Parallel tekislikning yagonaligi","16.8":"Proyeksiyada kesma o'rtasi","17.1":"Perpendikulyarlarga parallel chiziqlar","17.2":"Chiziq va tekislikning perpendikulyarlik alomati","17.3":"Perpendikulyar chiziq va tekislikning yagonaligi","17.4":"Parallellik va perpendikulyarlik bog'lanishi","17.5":"Tekislikka og'malar xossasi","17.6":"Uch perpendikulyar teoremasi","17.8":"Perpendikulyar tekisliklar xossasi","17.9":"Ayqash chiziqlarning umumiy perpendikulyari","18.1":"Fazoda masofa va kesma o'rtasi","18.3":"Fazoda parallel ko'chirish","18.6":"Fazoda vektorlar perpendikulyarligi","18.9":"Tekisliklarning normal vektorlari","19.1":"Uch yoqli burchak xossalari","19.4":"Parallelepiped xossalari","19.9":"Ko'pyoqlar uchun Eyler formulasi","20.8":"Muntazam piramida va shar","21.2":"To'g'ri burchakli parallelepiped hajmi","21.3":"Prizma hajmi","21.4":"Og'ma prizma hajmi","21.7":"Tengdosh piramidalar","22.2":"Konus hajmi","22.8":"Arximed teoremasi (shar va silindr)"};
// boshqalar: [bo'lim, nom, ta'rif, izoh]
var Q=[
["pl","Menelay teoremasi","To'g'ri chiziq ABC uchburchakning AB, BC tomonlarini va CA ning davomini F, D, E nuqtalarda kessa, [[AF//FB]] · [[BD//DC]] · [[CE//EA]] = 1 bo'ladi (kesmalar uzunliklari).","Uchlardan shu chiziqqa perpendikulyarlar tushirib, o'xshash uchburchaklar nisbatlari ko'paytiriladi."],
["pl","Cheva teoremasi","AD, BE, CF kesmalar (D, E, F — tomonlardagi nuqtalar) bitta nuqtada kesishishi uchun [[AF//FB]] · [[BD//DC]] · [[CE//EA]] = 1 bo'lishi zarur va yetarli.","Har nisbat umumiy balandlikli uchburchaklar yuzlari nisbatiga almashtiriladi."],
["pl","Styuart teoremasi","D nuqta BC da yotib, BD = m, DC = n, AD = d, BC = a bo'lsa, b²m + c²n = a(d² + mn) bo'ladi.","ABD va ACD uchburchaklarda kosinuslar teoremasi yoziladi."],
["pl","Karno teoremasi","P nuqtadan BC, CA, AB tomonlarga (yoki davomiga) D, E, F asosli perpendikulyarlar tushirilsa, BD² + CE² + AF² = DC² + EA² + FB².","PB² − PC² = BD² − DC² va shunga o'xshash uch tenglik qo'shiladi."],
["pl","Viviani teoremasi","Teng tomonli uchburchak ichidagi istalgan nuqtadan tomonlargacha masofalar yig'indisi uchburchak balandligiga teng.","Uchburchak yuzi uchta kichik uchburchak yuzlari yig'indisi: ½a(x + y + z) = ½ah."],
["pl","Ptolemey teoremasi","Aylanaga ichki chizilgan to'rtburchakda diagonallar ko'paytmasi qarama-qarshi tomonlar ko'paytmalarining yig'indisiga teng.","AC · BD = AB · CD + BC · AD. To'g'ri to'rtburchakda bu Pifagor teoremasiga aylanadi."],
["pl","Mediana uzunligi formulasi","a tomonga o'tkazilgan mediana uchun 4m² = 2b² + 2c² − a².","Uchburchakni parallelogrammga to'ldirib, diagonallar teoremasi qo'llanadi."],
["pl","Bissektrisa uzunligi formulasi","A uchidan chiqqan bissektrisa qarshi tomonni m va n ga bo'lsa, uning kvadrati bc − mn ga teng.","Styuart teoremasi va bissektrisa xossasidan kelib chiqadi."],
["pl","Eyler teoremasi (aylanalar markazlari)","Uchburchakning tashqi va ichki aylanalari markazlari orasidagi masofa uchun d² = R² − 2Rr.","Natija: har qanday uchburchakda R ≥ 2r."],
["pl","Eyler to'g'ri chizig'i","Uchburchakda balandliklar kesishgan H, medianalar kesishgan G va tashqi aylana markazi O bitta to'g'ri chiziqda yotadi, HG = 2GO.","G markazli, koeffitsiyenti −½ bo'lgan gomotetiya H ni O ga o'tkazadi."],
["pl","Varinyon teoremasi","Istalgan to'rtburchak tomonlarining o'rtalari parallelogramm uchlari bo'ladi.","Uning tomonlari — diagonallarga parallel o'rta chiziqlar."],
["pl","Simson to'g'ri chizig'i","Uchburchakning tashqi aylanasidagi nuqtadan tomonlarga (yoki davomiga) tushirilgan perpendikulyarlar asoslari bitta to'g'ri chiziqda yotadi.","Hosil bo'lgan ichki chizilgan to'rtburchaklarda burchaklar tengligi ishlatiladi."],
["pl","Gippokrat oychalari","To'g'ri burchakli uchburchak katetlariga yasalgan oychalar yuzlarining yig'indisi uchburchak yuziga teng.","Yarim doiralar yuzlari uchun Pifagor teoremasi qo'llanadi."],
["pl","Brahmagupta formulasi","Aylanaga ichki chizilgan, yarim perimetri p bo'lgan to'rtburchak yuzi √{(p − a)(p − b)(p − c)(p − d)} ga teng.","d = 0 bo'lsa, Geron formulasi chiqadi."],
["pl","Pik teoremasi","Uchlari katak tugunlarida bo'lgan ko'pburchak yuzi S = I + [[B//2]] − 1 (I — ichkaridagi, B — chegaradagi tugunlar soni).","Birlik kvadratda I = 0, B = 4: S = 0 + 2 − 1 = 1."],
["al","Arifmetikaning asosiy teoremasi","1 dan katta har bir natural son tub sonlar ko'paytmasiga yoyiladi va bu yoyilma ko'paytuvchilar tartibigacha yagona.","360 = 2³ · 3² · 5."],
["al","Tub sonlar cheksizligi (Evklid)","Tub sonlar cheksiz ko'p.","Hamma tub sonlar p₁, …, pₙ desak, p₁p₂…pₙ + 1 ularning hech biriga bo'linmaydi."],
["al","√2 ning irratsionalligi","Kvadrati 2 ga teng ratsional son mavjud emas.","√2 = m/n qisqarmas kasr desak, m ham, n ham juft chiqadi — ziddiyat."],
["al","Qoldiqli bo'lish teoremasi","Har qanday butun a va natural b uchun a = bq + r, 0 ≤ r &lt; b bo'ladigan yagona q va r butun sonlar bor.","−7 = 3 · (−3) + 2."],
["al","EKUB va EKUK bog'lanishi","Ikki natural sonning EKUBi bilan EKUKi ko'paytmasi shu sonlar ko'paytmasiga teng.","12 va 18: 6 · 36 = 216 = 12 · 18."],
["al","9 ga bo'linish alomati","Son 9 ga bo'linishi uchun raqamlari yig'indisi 9 ga bo'linishi zarur va yetarli.","10ⁿ − 1 = 99…9 doim 9 ga bo'linadi."],
["al","Fermaning kichik teoremasi","p tub son va a unga bo'linmasa, aᵖ⁻¹ − 1 son p ga bo'linadi.","p = 5, a = 2: 2⁴ − 1 = 15."],
["al","Vilson teoremasi","1 dan katta p soni tub bo'lishi uchun (p − 1)! + 1 ning p ga bo'linishi zarur va yetarli.","p = 5: 4! + 1 = 25."],
["al","Xitoy qoldiqlar teoremasi","Juft-juft o'zaro tub modullar bo'yicha qoldiqlar berilsa, shartni qanoatlantiruvchi son bor va u modullar ko'paytmasi bo'yicha yagona.","3 ga bo'lsa 2, 5 ga bo'lsa 3 qoldiq: 8, 23, 38, …"],
["al","Kvadrat tenglama ildizlari formulasi","ax² + bx + c = 0 (a ≠ 0) tenglamada D = b² − 4ac ≥ 0 bo'lsa, ildizlar x = [[−b ± √D//2a]].","To'la kvadrat ajratiladi."],
["al","Viyet teoremasi","Keltirilgan x² + px + q = 0 tenglama ildizlarining yig'indisi −p ga, ko'paytmasi q ga teng.","(x − x₁)(x − x₂) ni ochib, koeffitsiyentlar taqqoslanadi."],
["al","Viyet teoremasiga teskari teorema","m va n sonlar uchun m + n = −p, mn = q bo'lsa, ular x² + px + q = 0 tenglamaning ildizlari bo'ladi.","x² − (m + n)x + mn = (x − m)(x − n)."],
["al","Bezu teoremasi","P(x) ko'phadni x − a ga bo'lgandagi qoldiq P(a) ga teng.","P(x) = (x − a)Q(x) + R da x = a qo'yiladi."],
["al","Bezu teoremasining natijasi","a son P(x) ning ildizi bo'lishi uchun P(x) ning x − a ga qoldiqsiz bo'linishi zarur va yetarli.","Qoldiq P(a) = 0 bo'ladi."],
["al","Ratsional ildizlar teoremasi","Butun koeffitsiyentli ko'phadning qisqarmas [[p//q]] ildizida p ozod hadning, q bosh koeffitsiyentning bo'luvchisi.","2x² − 3x + 1: nomzodlar ±1, ±½."],
["al","Algebraning asosiy teoremasi","Darajasi n ≥ 1 bo'lgan har qanday kompleks koeffitsiyentli ko'phad kamida bitta kompleks ildizga ega.","Natija: karraligi bilan hisoblaganda ildizlar soni roppa-rosa n ta."],
["al","Nyuton binomi","(a + b)ⁿ yoyilmasida aⁿ⁻ᵏbᵏ oldidagi koeffitsiyent n elementdan k tadan guruhlashlar soniga teng.","n ta qavsdan b ni qaysi k tasidan olishni tanlaymiz."],
["al","Arifmetik progressiya yig'indisi","Qo'shni hadlari ayirmasi o'zgarmas ketma-ketlikda dastlabki n ta had yig'indisi [[(a₁ + aₙ)n//2]] ga teng.","Yig'indini teskari tartibda yozib qo'shamiz."],
["al","Geometrik progressiya yig'indisi","Birinchi hadi b₁, maxraji q ≠ 1 bo'lsa, dastlabki n ta had yig'indisi [[b₁(qⁿ − 1)//q − 1]].","S va qS ayiriladi."],
["al","Cheksiz kamayuvchi progressiya yig'indisi","|q| &lt; 1 bo'lsa, b₁ + b₁q + b₁q² + … yig'indi [[b₁//1 − q]] ga teng.","n o'sganda qⁿ nolga intiladi."],
["al","Koshi tengsizligi (o'rta qiymatlar)","Manfiy bo'lmagan sonlarning o'rta arifmetigi ularning o'rta geometrigidan kichik emas.","Ikki son uchun: (√a − √b)² ≥ 0."],
["al","Koshi–Bunyakovskiy tengsizligi","(a₁b₁ + … + aₙbₙ)² ≤ (a₁² + … + aₙ²)(b₁² + … + bₙ²).","(a₁t + b₁)² + … ≥ 0 kvadrat uchhadning diskriminanti musbat emas."],
["al","Bernulli tengsizligi","x ≥ −1 va n natural bo'lsa, (1 + x)ⁿ ≥ 1 + nx.","Matematik induksiya bilan isbotlanadi."],
["al","Modul uchun uchburchak tengsizligi","Istalgan a va b uchun |a + b| ≤ |a| + |b|.","Tenglik ab ≥ 0 da bajariladi."],
["al","Ko'paytmaning logarifmi","Musbat b va c uchun logₐ(bc) = logₐb + logₐc (a &gt; 0, a ≠ 1).","aˣ · aʸ = aˣ⁺ʸ xossasidan."],
["al","Logarifmda yangi asosga o'tish","logₐb logarifm b ning va a ning yangi c asosdagi logarifmlari nisbatiga teng.","log₄8 = [[log₂8//log₂4]] = [[3//2]]."],
["al","Sinus uchun qo'shish teoremasi","sin(α + β) = sin α cos β + cos α sin β.","β = α bo'lsa: sin 2α = 2 sin α cos α."],
["al","Muavr formulasi","(cos φ + i sin φ)ⁿ = cos nφ + i sin nφ.","Kompleks sonlar ko'paytirilganda argumentlar qo'shiladi."],
["al","Dirixle prinsipi","n ta katakka n tadan ortiq buyum joylansa, kamida bitta katakda ikki yoki undan ko'p buyum bo'ladi.","13 kishidan kamida ikkitasi bir oyda tug'ilgan."],
["an","Differensiallanuvchi funksiyaning uzluksizligi","Funksiya nuqtada hosilaga ega bo'lsa, u shu nuqtada uzluksiz.","Teskarisi noto'g'ri: y = |x| nolda uzluksiz, lekin hosilasi yo'q."],
["an","Ferma teoremasi (ekstremum)","Funksiya ichki nuqtada ekstremumga ega va shu nuqtada hosilasi mavjud bo'lsa, bu hosila nolga teng.","Shart faqat zaruriy: y = x³ da f′(0) = 0, lekin ekstremum yo'q."],
["an","Roll teoremasi","f funksiya [a; b] da uzluksiz, (a; b) da hosilasi bor va f(a) = f(b) bo'lsa, (a; b) da hosilasi nolga teng nuqta topiladi.","Veyershtrass va Ferma teoremalaridan kelib chiqadi."],
["an","Lagranj teoremasi","f funksiya [a; b] da uzluksiz va (a; b) da hosilasi bor bo'lsa, f(b) − f(a) = f′(c)(b − a) bo'ladigan c ∈ (a; b) topiladi.","Vatarga parallel urinma mavjud."],
["an","Veyershtrass teoremasi","Kesmada uzluksiz funksiya shu kesmada o'zining eng katta va eng kichik qiymatiga erishadi.","Ochiq oraliqda noto'g'ri: y = x, (0; 1)."],
["an","Boltsano–Koshi teoremasi","Kesmada uzluksiz funksiya uchlarida turli ishorali qiymat qabul qilsa, kesma ichida nolga aylanadi.","Tenglama ildizini kesmani teng ikkiga bo'lib topish shunga asoslanadi."],
["an","Hosila va monotonlik","Oraliqda f′(x) &gt; 0 bo'lsa, funksiya shu oraliqda o'sadi; f′(x) &lt; 0 bo'lsa, kamayadi.","Lagranj teoremasidan kelib chiqadi."],
["an","Ekstremumning yetarli sharti","Uzluksiz funksiya hosilasi nuqtadan o'tishda ishorasini musbatdan manfiyga o'zgartirsa, bu nuqta maksimum bo'ladi.","Manfiydan musbatga o'zgarsa — minimum."],
["an","Murakkab funksiya hosilasi","f(g(x)) ning hosilasi f′(g(x)) · g′(x) ga teng.","(sin x²)′ = 2x cos x²."],
["an","Nyuton–Leybnis formulasi","F funksiya uzluksiz f ning boshlang'ichi bo'lsa, a dan b gacha aniq integral F(b) − F(a) ga teng.","0 dan 1 gacha x² ning integrali [[1//3]]."],
["an","Ikki militsioner teoremasi","g ≤ f ≤ h va g bilan h bitta A limitga intilsa, f ham A ga intiladi.","Siqilgan funksiya haqidagi teorema deb ham ataladi."],
["an","Birinchi ajoyib limit","x nolga intilganda [[sin x//x]] nisbat 1 ga intiladi.","cos x &lt; [[sin x//x]] &lt; 1 tengsizligidan."],
["an","Lopital qoidasi","Ikki funksiya ham 0 ga (yoki cheksizlikka) intilib, hosilalari nisbatining limiti mavjud bo'lsa, funksiyalar nisbatining limiti ham shunga teng (nuqta atrofida maxraj hosilasi noldan farqli).","[[eˣ − 1//x]] → [[eˣ//1]] → 1."],
["eh","Ehtimollarni qo'shish teoremasi","Istalgan A va B hodisalar uchun P(A + B) = P(A) + P(B) − P(AB).","Birgalikda bo'lmasa, oxirgi had nol."],
["eh","Ehtimollarni ko'paytirish teoremasi","Ikki hodisaning birga ro'y berish ehtimoli birining ehtimoli bilan ikkinchisining shartli ehtimoli ko'paytmasiga teng.","Mustaqil hodisalarda P(AB) = P(A) · P(B)."],
["eh","To'la ehtimollik formulasi","H₁, …, Hₙ gipotezalardan bittasi albatta ro'y bersa, P(A) = P(H₁)P(A|H₁) + … + P(Hₙ)P(A|Hₙ).","A hodisa har bir gipoteza orqali alohida hisoblanadi."],
["eh","Bayes formulasi","A ro'y bergan bo'lsa, H gipotezaning ehtimoli [[P(H)P(A|H)//P(A)]] ga teng.","Natijadan sababga qaytish."],
["eh","Bernulli formulasi","Ehtimoli p bo'lgan hodisa n ta mustaqil sinovda roppa-rosa k marta ro'y berish ehtimoli guruhlashlar soni · pᵏ(1 − p)ⁿ⁻ᵏ ga teng.","Tanga 3 marta tashlansa, 2 marta gerb: 3 · [[1//8]]."],
["eh","Katta sonlar qonuni (Bernulli)","Mustaqil sinovlar soni cheksiz ortganda hodisaning nisbiy chastotasi ehtimol bo'yicha uning ehtimoliga yaqinlashadi.","Tanga ko'p tashlansa, gerblar ulushi 0,5 ga yaqinlashadi."],
["eh","Guruhlashlar soni formulasi","n elementdan k tadan tartibsiz tanlashlar soni [[n!//k!(n − k)!]] ga teng.","5 kishidan 2 tasini tanlash: 10 usul."]
];
// "Isbotni yig'" — to'g'ri tartibdagi qadamlar
var ISBOT=[
["Pifagor teoremasi",["To'g'ri burchak uchi C dan gipotenuzaga CD balandlik tushiramiz.","ACD va ABC uchburchaklar o'xshash, demak AC² = AB · AD.","Xuddi shunday BC² = AB · BD.","Ikki tenglikni qo'shamiz: AC² + BC² = AB · (AD + BD).","AD + BD = AB, demak AC² + BC² = AB²."]],
["Uchburchak burchaklarining yig'indisi",["B uchdan AC ga parallel to'g'ri chiziq o'tkazamiz.","A burchak B uchdagi almashinuvchi burchakka teng.","C burchak ham B uchdagi ikkinchi almashinuvchi burchakka teng.","B uchdagi uchta burchak birga yoyiq burchak hosil qiladi.","Demak, A + B + C = 180°."]],
["Vertikal burchaklar xossasi",["α va γ vertikal burchaklar bo'lsin, β ularning ikkalasiga qo'shni.","Qo'shni burchaklar: α + β = 180°.","Xuddi shunday γ + β = 180°.","Tengliklardan α = 180° − β = γ."]],
["√2 ning irratsionalligi",["Faraz qilaylik, √2 = m/n va bu qisqarmas kasr.","Kvadratga oshiramiz: m² = 2n², demak m juft.","m = 2k deb olamiz: 4k² = 2n².","n² = 2k², demak n ham juft.","Kasr 2 ga qisqaradi — bu farazga zid."]],
["Tub sonlar cheksizligi (Evklid)",["Faraz qilaylik, tub sonlar chekli: p₁, p₂, …, pₙ.","N = p₁p₂…pₙ + 1 sonini tuzamiz.","N ni istalgan pᵢ ga bo'lsak, 1 qoldiq qoladi.","N ning tub bo'luvchisi bor, lekin u ro'yxatda yo'q.","Ziddiyat: tub sonlar cheksiz ko'p."]],
["Kosinuslar teoremasi",["A ni koordinatalar boshiga, AB ni Ox o'qiga joylaymiz.","Uchlar: B(c; 0), C(b cos A; b sin A).","Masofa formulasi: a² = (b cos A − c)² + (b sin A)².","Qavsni ochamiz: a² = b²(cos²A + sin²A) − 2bc cos A + c².","Demak, a² = b² + c² − 2bc cos A."]],
["Viyet teoremasi",["x₁ va x₂ — x² + px + q = 0 ning ildizlari.","U holda x² + px + q = (x − x₁)(x − x₂).","O'ng tomonni ochamiz: x² − (x₁ + x₂)x + x₁x₂.","Koeffitsiyentlarni taqqoslaymiz.","x₁ + x₂ = −p, x₁x₂ = q."]],
["Bezu teoremasi",["P(x) ni x − a ga bo'lamiz: P(x) = (x − a)Q(x) + R.","Bo'luvchi birinchi darajali, shuning uchun R — son.","x = a ni qo'yamiz: P(a) = (a − a)Q(a) + R.","Birinchi qo'shiluvchi nolga teng.","Demak, R = P(a)."]],
["Koshi tengsizligi (o'rta qiymatlar)",["a ≥ 0, b ≥ 0 bo'lsin. (√a − √b)² ≥ 0 — doim to'g'ri.","Qavsni ochamiz: a − 2√(ab) + b ≥ 0.","2√(ab) ni o'ngga o'tkazamiz: a + b ≥ 2√(ab).","2 ga bo'lamiz: (a + b)/2 ≥ √(ab)."]],
["Arifmetik progressiya yig'indisi",["S = a₁ + a₂ + … + aₙ deb yozamiz.","Teskari tartibda: S = aₙ + aₙ₋₁ + … + a₁.","Ustma-ust qo'shsak, har bir juftlik a₁ + aₙ ga teng.","Juftliklar n ta: 2S = n(a₁ + aₙ).","S = n(a₁ + aₙ)/2."]],
["Geometrik progressiya yig'indisi",["S = b₁ + b₁q + … + b₁qⁿ⁻¹.","q ga ko'paytiramiz: qS = b₁q + b₁q² + … + b₁qⁿ.","Ayiramiz: qS − S = b₁qⁿ − b₁.","S(q − 1) = b₁(qⁿ − 1).","q ≠ 1 bo'lgani uchun S = b₁(qⁿ − 1)/(q − 1)."]],
["Viviani teoremasi",["P nuqtani uchlar bilan tutashtiramiz: uchta uchburchak hosil bo'ladi.","Ularning asoslari a, balandliklari x, y, z.","Yuzlar yig'indisi: ½ax + ½ay + ½az = ½a(x + y + z).","Bu butun uchburchak yuzi ½ah ga teng.","Demak, x + y + z = h."]],
["Teng yonli uchburchak xossasi",["ABC da CA = CB bo'lsin.","CAB va CBA uchburchaklarni solishtiramiz: CA = CB, CB = CA.","C burchak umumiy.","TBT alomati bo'yicha bu uchburchaklar teng.","Mos burchaklar teng: ∠A = ∠B."]],
["Varinyon teoremasi",["ABCD to'rtburchak tomonlari o'rtalari K, L, M, N bo'lsin.","ABC uchburchakda KL — o'rta chiziq: KL ∥ AC, KL = ½AC.","ADC uchburchakda NM — o'rta chiziq: NM ∥ AC, NM = ½AC.","Demak, KL va NM parallel va teng.","Shuning uchun KLMN — parallelogramm."]]
];
// bir-biriga juda yaqin teoremalar bitta savolda variant bo'lib chiqmaydi
var YAQIN=[["p3.1","p3.2","p3.3","p9.9"],["p11.2","p11.3","p11.4","p11.5"],["p11.2","p3.1"],["p11.2","p3.2"],["p11.2","p3.3"],["p7.5","p17.5"],["p8.1","p8.2","p18.1"],["p12.3","p12.4"],["p5.9","p7.6","p13.1"],["p10.8","p18.6"],["p9.5","p9.6","p18.3"],["p6.3","p6.4","p6.5","p6.1","p6.2"],["p4.9","p2.4"],["p6.6","p6.7"],["p10.2","p10.3"],["p11.8","p11.9"],["p4.2","p4.3","p4.1"],["p9.3","p9.7"],["p7.2","p7.3","p12.2"]];
// ---- chizmalar ----
function S(b,w,h){return '<svg class="sv" viewBox="0 0 '+(w||240)+' '+(h||170)+'" fill="none" stroke="#f1f4ff" stroke-width="2" font-family="system-ui,sans-serif" font-size="14" role="img" aria-label="Teorema chizmasi">'+b+'</svg>'}
function t(x,y,s){return '<text x="'+x+'" y="'+y+'" fill="#f1f4ff" stroke="none">'+s+'</text>'}
var Y='stroke="#fbbf24"';
var CH={
"p7.2":S('<path d="M95 100H155V60H95z" stroke="none"/><path d="M90 105L140 105L90 65z"/><path d="M90 105h50v50h-50z"/><path d="M90 65v40h-40v-40z"/><path '+Y+' d="M90 65L140 105L180 55L130 15z"/>'+t(108,136,"b²")+t(60,91,"a²")+t(128,66,"c²")),
"p6.6":S('<path d="M20 150H225M20 150L190 15"/><path '+Y+' d="M70 150L63 116M120 150L106 82M170 150L149 48"/>'+t(38,166,"a")+t(90,166,"a")+t(140,166,"a")+t(28,126,"b")+t(70,92,"b")+t(113,58,"b")),
"p6.10":S('<path d="M20 145H220L100 20z"/><path '+Y+' d="M20 145L160 82M220 145L60 82M100 20L120 145"/>'+t(118,98,"G")),
"p6.8":S('<path d="M20 145H220L100 20z"/><path '+Y+' d="M60 82H160"/>'+t(104,76,"a")+t(110,163,"2a")),
"p6.9":S('<path d="M20 140H220L170 30H75z"/><path '+Y+' d="M47 85H195"/>'+t(118,24,"a")+t(118,158,"b")+t(100,79,"(a + b) : 2")),
"p5.4":S('<circle cx="165" cy="85" r="55"/><path '+Y+' d="M15 85L145 34M15 85L145 136"/>'+t(4,78,"P")+t(142,26,"A")+t(142,154,"B")),
"p5.3":S('<circle cx="120" cy="85" r="70"/><path d="M64 127H176"/><path '+Y+' d="M120 15V155"/><path d="M120 117h10v10"/><circle cx="120" cy="85" r="2.5" fill="#f1f4ff"/><path d="M90 122v10M150 122v10"/>'),
"p11.8":S('<circle cx="120" cy="88" r="70"/><path d="M59 122L112 18L181 122"/><path '+Y+' d="M59 122L120 88L181 122"/>'+t(108,42,"α")+t(112,112,"2α")),
"p11.9":S('<circle cx="120" cy="88" r="70"/><path d="M50 88H190"/><path '+Y+' d="M50 88L155 27L190 88"/><path d="M146 32l5 9l9-5"/><circle cx="120" cy="88" r="2.5" fill="#f1f4ff"/>'),
"p11.10":S('<circle cx="120" cy="85" r="70"/><path '+Y+' d="M53 65L187 105M95 20L140 152"/>'+t(38,62,"A")+t(193,112,"B")+t(82,16,"C")+t(140,168,"D")+t(122,80,"S")),
"p11.11":S('<circle cx="165" cy="85" r="55"/><path '+Y+' d="M12 85L145 34"/><path d="M12 85L217 104"/>'+t(2,78,"P")+t(140,26,"T")+t(98,108,"A")+t(222,110,"B")),
"p2.3":S('<path d="M30 30L210 140M30 140L210 30"/><path '+Y+' d="M95 70a30 30 0 0 0 0 30M145 70a30 30 0 0 1 0 30"/>'+t(76,90,"α")+t(156,90,"α")),
"p4.6":S('<path d="M20 135H230M20 135L100 25L170 135"/><path '+Y+' d="M192 135a22 22 0 0 0-34-18"/>'+t(42,129,"α")+t(96,52,"β")+t(172,112,"α + β")),
"p11.7":S('<path d="M20 140H220L90 20z"/><path '+Y+' d="M90 20L104 140"/>'+t(40,75,"b")+t(162,75,"c")+t(56,158,"m")+t(158,158,"n")),
"p13.8":S('<circle cx="120" cy="85" r="70"/><path '+Y+' d="M56 57L150 22L187 105L87 147z"/>'+t(66,72,"α")+t(145,46,"β")+t(98,96,"180° − α")),
"q1":S('<path d="M20 145H220L100 20z"/><path '+Y+' d="M100 20L117 145M20 145L152 74M220 145L64 76"/>'+t(96,14,"A")+t(6,150,"B")+t(224,150,"C")+t(112,163,"D")+t(158,72,"E")+t(48,74,"F")),
"q0":S('<path d="M20 120H140L70 15z"/><path d="M140 120H225" stroke-dasharray="5 4"/><path '+Y+' d="M25 40L230 125"/>',240,150),
"q4":S('<path d="M20 145H200L110 -11z" transform="translate(5 12) scale(.95)"/><circle cx="118" cy="105" r="3" fill="#fbbf24"/><path '+Y+' d="M118 105V150M118 105L68 76M118 105L155 84"/>'+t(124,134,"x")+t(84,100,"y")+t(134,86,"z")),
"q5":S('<circle cx="120" cy="85" r="70"/><path d="M56 57L150 22L187 105L87 147z"/><path '+Y+' d="M56 57L187 105M150 22L87 147"/>'+t(40,55,"A")+t(152,17,"B")+t(193,112,"C")+t(76,163,"D")),
"q10":S('<path d="M20 60L110 15L220 70L90 155z"/><path '+Y+' d="M65 37L165 42L155 112L55 107z"/>'),
"q12":S('<path d="M40 130H200L98 55z"/><path '+Y+' d="M40 130A47.4 47.4 0 0 1 98 55A63.3 63.3 0 0 1 200 130"/><path d="M40 130A80 80 0 0 1 200 130"/>'),
"p17.6":S('<path d="M20 130L75 85H230L180 130z"/><path d="M95 105V20"/><path '+Y+' d="M95 20L160 112M95 105L160 112"/><path d="M152 128L170 92"/>',250,150),
"p22.8":S('<ellipse cx="120" cy="25" rx="58" ry="12"/><path d="M62 25V143M178 25V143"/><path d="M62 143a58 12 0 0 0 116 0"/><circle '+Y+' cx="120" cy="84" r="58"/>')
};
function dav(x){if(/^p(3\.5|8\.5|17\.6|18\.9)$/.test(x.id))return null;var m=/^(.{12,200}?sa,) (.{4,130})$/.exec(x.t);return m&&!/<|\[\[/.test(m[1].slice(-3))?{a:m[1],b:m[2]}:null}
function yasa(){
  var out=[],aks=[],usul=0;
  (window.POG_DATA||[]).forEach(function(p,i){p.x.forEach(function(z,j){var k=(i+1)+"."+(j+1);
    if(AKS[k]){aks.push({n:z[0],t:z[1]});return}if(USUL[k]||TAKROR[k]){usul++;return}
    out.push({id:"p"+k,b:i<14?"pl":"st",s:i+1,n:NOM[k]||z[0],t:z[1],i:z[2]||""})})});
  Q.forEach(function(q,i){out.push({id:"q"+i,b:q[0],s:100+i,n:q[1],t:q[2],i:q[3]})});
  return {yaqin:YAQIN,chizma:CH,davomi:dav,t:out,aks:aks,isbot:ISBOT,atama:(window.POG_DATA||[]).reduce(function(a,p){return a.concat(p.a.map(function(z){return {n:z[0],ru:z[1],en:z[2],t:z[3]}}))},[])};
}
window.TEOREMALAR=yasa;
})();
