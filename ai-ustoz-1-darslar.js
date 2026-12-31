// AI Ustoz 1.0: kurs mazmuni. Narx va ro'yxatlar 2026-yil 31-dekabrda rasmiy sahifalardan tekshirilgan.
// Dars: t sarlavha, v daqiqa, b matn, p tayyor so'rovlar, x xatolar [xato, to'g'risi], m topshiriq, q test [savol, javoblar, to'g'ri indeks, izoh]
window.DARSLAR = [
{t:`Claude nima va uni qanday o'rnatamiz`, v:45,
b:`<p>Claude sun'iy intellekt yordamchisi. Unga oddiy tilda yozasiz, u esa matn yozadi, hujjat o'qiydi, hisoblaydi, jadval va taqdimot tayyorlaydi, dastur kodini yozadi. O'zbek tilida ham ishlaydi.</p>
<h3>Kim yaratgan</h3>
<p>Claude'ni AQShning <b>Anthropic</b> kompaniyasi yaratgan. Kompaniyaga 2021-yilda OpenAI'ning sobiq xodimlari asos solgan. Ular orasida Dario Amodei (bosh direktor), Daniela Amodei (prezident), Jared Kaplan, Tom Brown, Chris Olah, Jack Clark va Sam McCandlish bor.</p>
<ol class="yol"><li><b>2021</b>Anthropic tashkil topdi</li><li><b>2023, mart</b>Birinchi Claude chiqdi</li><li><b>2024, mart</b>Claude 3: Opus, Sonnet, Haiku</li><li><b>2025, may</b>Claude 4</li><li><b>2026</b>Claude 5 avlodi</li></ol>
<h3>Qanday muammoni hal qiladi</h3>
<ul><li><b>Vaqt:</b> soatlab yoziladigan hujjat, reja yoki xatning birinchi nusxasini daqiqalarda beradi.</li><li><b>Tushunish:</b> uzun hujjat yoki murakkab mavzuni sizning darajangizda tushuntiradi.</li><li><b>Yaratish:</b> dasturchi bo'lmagan odam ham test, kalkulyator yoki kichik sayt yasay oladi.</li></ul>
<h3>Ustun tomonlari</h3>
<ul><li>Bitta suhbatda matn, jadval, taqdimot va ishlaydigan sahifa yasaydi.</li><li>Kompyuteringizdagi papkalar bilan ishlay oladi (pullik tarifda).</li><li>Claude Code orqali katta dasturiy loyihalarni yuritadi.</li><li>Claude Academy'da bepul kurs va nishonlar bor.</li></ul>
<p>Kamchiligi ham bor: u ishonch bilan xato gapirishi mumkin. Muhim faktni doim tekshiring.</p>
<h3>O'rnatish</h3>
<ol><li>Brauzerda <a href="https://claude.ai">claude.ai</a> ni oching va email yoki Google orqali kiring. O'zbekiston rasmiy ro'yxatda bor, VPN kerak emas.</li><li>Kompyuter uchun <a href="https://claude.com/download">claude.com/download</a> sahifasidan ilovani yuklang.</li><li>Yuklangan faylni oching, o'rnating va o'sha akkaunt bilan kiring.</li><li>Telefonda App Store yoki Google Play'dan "Claude by Anthropic" ni o'rnating.</li></ol>
<div class="scroll"><table><thead><tr><th>Qurilma</th><th>Talab</th></tr></thead><tbody><tr><td>Windows</td><td>Windows 10 (2004-versiya) yoki yangisi</td></tr><tr><td>Mac</td><td>macOS 13 yoki yangisi</td></tr><tr><td>Linux (beta)</td><td>Ubuntu 22.04+ yoki Debian 12+</td></tr><tr><td>Brauzer</td><td>Internet va yangi brauzer, o'rnatish shart emas</td></tr></tbody></table></div>`,
p:[`Salom! Men [kasbingiz]man. Sen menga kundalik ishimda qanday 5 ta yordam bera olasan? Har biriga bittadan aniq misol keltir.`],
x:[[`Ilovani notanish sayt yoki Telegram kanaldan yuklash`,`Faqat claude.com/download yoki rasmiy do'kondan yuklang`],[`Claude'ni Google kabi ikki so'z bilan ishlatish`,`Vazifani to'liq gap bilan yozing`]],
m:`Akkaunt oching, ilovani o'rnating va yuqoridagi so'rovni o'z kasbingiz bilan yuboring. Beshta taklifdan bittasini tanlab, shu bugun bajartiring.`,
q:[[`Claude'ni qaysi kompaniya yaratgan?`,[`Google`,`Anthropic`,`Microsoft`],1,`Claude'ni 2021-yilda tashkil topgan Anthropic yaratgan.`],[`Ilovani qayerdan yuklash xavfsiz?`,[`claude.com/download`,`Telegram kanaldagi fayl`,`Istalgan torrent sayt`],0,`Faqat rasmiy sahifa yoki rasmiy ilovalar do'koni.`],[`Claude aytgan muhim fakt bilan nima qilamiz?`,[`Darhol ishonamiz`,`Umuman ishlatmaymiz`,`Boshqa manbadan tekshiramiz`],2,`Claude xato qilishi mumkin, shuning uchun muhim fakt tekshiriladi.`]]},

{t:`Menyular va ko'rinish`, v:40,
b:`<p>Quyida Claude oynasining o'quv chizmasi. Raqamni bossangiz, o'sha joy nima qilishini ko'rasiz. Haqiqiy oynada nomlar tarif va versiyaga qarab biroz farq qilishi mumkin.</p><div id="oyna"></div>
<h3>+ menyusida nimalar bor</h3>
<ul><li><b>Fayl yoki rasm:</b> hujjat, rasm, jadval biriktirasiz.</li><li><b>Connectors:</b> pochta, taqvim, Drive kabi xizmatlarni ulaydi.</li><li><b>Web search:</b> internetdan yangi ma'lumot qidiradi. Shaxsiy tariflarda odatda yoqilgan.</li><li><b>Research:</b> ko'p manbani o'qib, havolali hisobot beradi (pullik).</li><li><b>Skills:</b> bir xil ishni har safar bir xil usulda bajarish uchun saqlangan ko'rsatma.</li><li><b>Add folder:</b> kompyuterdagi papka bilan ishlaydi (ilovada, pullik).</li></ul>
<h3>Qaysi modelni tanlash</h3>
<div class="scroll"><table><thead><tr><th>Model</th><th>Qachon</th><th>Tarif</th></tr></thead><tbody><tr><td>Haiku</td><td>Tez va oddiy savol</td><td>Bepul</td></tr><tr><td>Sonnet</td><td>Kundalik ish</td><td>Bepul</td></tr><tr><td>Opus</td><td>Ko'pchilik jiddiy ishlar uchun tavsiya</td><td>Pullik</td></tr><tr><td>Fable</td><td>Eng qiyin, uzoq ishlar</td><td>Max, Ultra. Pro'da alohida kredit bilan</td></tr></tbody></table></div>
<p><b>Effort</b> model menyusida turadi va Claude qancha qattiq o'ylashini belgilaydi. Javob yuzaki bo'lsa, avval so'rovni aniqlashtiring, keyin effort'ni oshiring, shundan keyingina modelni almashtiring.</p>`,
p:[`Shu rasmdagi oynani menga tushuntir: har bir tugma nima qiladi? Yangi boshlovchi uchun ro'yxat qil.`],
x:[[`Hamma mavzuni bitta uzun suhbatda yuritish`,`Yangi mavzuga yangi suhbat oching`],[`Oddiy savolga ham eng kuchli model va eng yuqori effort`,`Standart sozlamadan boshlang, kerak bo'lsa oshiring`]],
m:`Claude'da shu to'rt joyni toping: yangi suhbat, Projects, model menyusi, + menyusi. Oynangizni rasmga olib, Claude'dan tugmalarni tushuntirib berishni so'rang.`,
q:[[`Yangi mavzu boshlansa nima qilgan ma'qul?`,[`Yangi suhbat ochish`,`Eski suhbatga yozaverish`,`Akkauntni almashtirish`],0,`Eski mavzu yangi javobga xalal beradi va limitni tezroq sarflaydi.`],[`Effort nimani belgilaydi?`,[`Oyna rangini`,`Obuna narxini`,`Claude qancha chuqur ishlashini`],2,`Effort oshsa, Claude ko'proq o'ylaydi va ko'proq limit sarflaydi.`],[`Bir loyihaning fayllari doim qo'l ostida bo'lishi uchun nima kerak?`,[`Research`,`Projects`,`Haiku`],1,`Project ichidagi har bir suhbat o'sha fayl va ko'rsatmalarni biladi.`]]},

{t:`Limitlar va tariflar`, v:35,
b:`<p>Claude'da xabar soni emas, <b>sarf</b> hisoblanadi. Uzun suhbat, katta fayl, kuchli model va yuqori effort limitni tezroq tugatadi.</p>
<h3>Limit qanday ishlaydi</h3>
<ul><li><b>5 soatlik limit:</b> birinchi xabaringizdan boshlab hisoblanadi va besh soatdan keyin to'liq tiklanadi.</li><li><b>Haftalik limit:</b> har hafta akkauntingizga belgilangan bir xil vaqtda tiklanadi.</li><li>Sayt, ilova va Claude Code bitta umumiy limitdan foydalanadi.</li></ul>
<h3>Shaxsiy tariflar</h3>
<div class="tarif"><div><b>Free</b><strong>$0</strong><span>Sonnet va Haiku, qidiruv, fayl yaratish, Artifacts. Limit kam. Claude Code yo'q.</span></div><div><b>Pro</b><strong>$20</strong><span>Oyiga. Yillik to'lansa $200, ya'ni oyiga taxminan $17. Opus, Research, Projects, Claude Code.</span></div><div><b>Max</b><strong>$100</strong><span>Oyiga. Pro'dan 5 barobar ko'p. Fable haftalik limitning yarmigacha.</span></div><div><b>Ultra</b><strong>$200</strong><span>Oyiga. Haftalik limit Pro'dan 10 barobar ko'p. Tasdiqlangan akkauntda 5 soatlik limit yo'q.</span></div></div>
<p class="man">Manba: claude.com/pricing, 2026-yil 31-dekabr. Soliq qo'shilishi mumkin.</p>
<p>Jamoa uchun Team tarifi bor: 2 dan 150 kishigacha, standart o'rin yillik to'lovda oyiga $20, oylik to'lovda $25.</p>
<h3>Kimga qaysi biri</h3>
<ul><li><b>O'rganayotgan bo'lsangiz:</b> Free. Nishonlarni olishga ham yetadi.</li><li><b>Har kuni ishlatsangiz:</b> bir oy Pro'ni sinang.</li><li><b>Pro limiti har hafta tugasa:</b> shundagina Max.</li></ul>
<h3>Limitni tejash</h3>
<ul><li>Yangi ishga yangi suhbat oching.</li><li>Bitta xabarda hamma shartni yozing, mayda-mayda yubormang.</li><li>300 betlik fayl o'rniga kerakli betlarni bering.</li><li>Avval effort'ni pasaytiring, bu modelni almashtirishdan foydaliroq.</li></ul>`,
p:[`Menga 5 ta alohida xabarda so'ramoqchi bo'lgan narsalarimni bitta aniq so'rovga birlashtirib ber: [savollaringiz]`],
x:[[`Limit tugagach yangi akkaunt ochib aylanib o'tish`,`Tiklanishni kuting yoki tarifni oshiring`],[`Bir hafta ishlatmay turib Max olish`,`Free, keyin Pro, kerak bo'lsa Max`]],
m:`Claude sozlamalarida sarf (Usage) bo'limini toping va qachon tiklanishini yozib oling. Keyin bir hafta davomida limit necha marta tugaganini belgilang.`,
q:[[`5 soatlik hisob qachon boshlanadi?`,[`Yarim tunda`,`Birinchi xabaringizdan`,`Har dushanba`],1,`Birinchi xabardan boshlanadi va besh soatdan keyin tiklanadi.`],[`Claude Code qaysi tarifda yo'q?`,[`Free`,`Pro`,`Max`],0,`Claude Code Pro va undan yuqori tariflarda bor.`],[`Limitni nima tezroq tugatadi?`,[`Qisqa savol`,`Past effort`,`Katta fayl va uzun suhbat`],2,`Claude har javobda suhbat va fayllarni qayta hisobga oladi.`]]},

{t:`Qanday yozish: yaxshi so'rov sirlari`, v:60,
b:`<p>Yaxshi javobning yarmi yaxshi so'rovda. Beshta savolga javob bersangiz, yetarli:</p>
<ol class="yol besh"><li><b>Kim</b>Siz kimsiz, natija kimga</li><li><b>Nima</b>Aniq vazifa</li><li><b>Nimadan</b>Fayl, matn, ma'lumot</li><li><b>Qanday</b>Hajm, til, ko'rinish</li><li><b>Tekshiruv</b>Yaxshi natija belgisi</li></ol>
<h3>Bir vazifa, ikki so'rov</h3>
<div class="juft"><div><b>Yomon</b><p>Kasrlar haqida test tuz.</p><span>Sinf, soni, qiyinligi va ko'rinishi noma'lum. Claude taxmin qiladi.</span></div><div><b>Yaxshi</b><p>Men 5-sinf matematika o'qituvchisiman. Oddiy kasrlarni qo'shish bo'yicha 10 ta test tuz. 4 ta oson, 4 ta o'rta, 2 ta qiyin bo'lsin. Har birida 4 ta javob. Oxirida javoblar kaliti va har biriga bir qatorli izoh ber. Berishdan oldin har bir javobni qayta hisobla.</p><span>Natijani deyarli tuzatmasdan ishlatsa bo'ladi.</span></div></div>
<h3>Kuchaytiradigan usullar</h3>
<ul><li><b>Namuna bering:</b> "Mana shu uslubda yoz" deb bitta tayyor misol qo'ying.</li><li><b>Savol so'rating:</b> "Boshlashdan oldin yetishmayotgan narsani mendan so'ra".</li><li><b>Bosqichlang:</b> avval reja, siz tasdiqlaysiz, keyin to'liq matn.</li><li><b>Aniq tuzating:</b> "yoqmadi" emas, "ikkinchi bandni ikki gapga qisqartir".</li><li><b>Sababini ayting:</b> "ota-onalar telefonda o'qiydi, shuning uchun qisqa yoz".</li></ul>`,
p:[`Men [kimligingiz]man. [Kim] uchun [nima] tayyorla. Asos: [ma'lumot yoki fayl]. Talab: [hajm, til, ko'rinish]. Yaxshi natija belgisi: [mezon]. Boshlashdan oldin yetishmayotgan ma'lumotni so'ra.`,`Yuqoridagi javobingni qattiqqo'l tekshiruvchi kabi ko'rib chiq: 3 ta eng zaif joyini top va tuzatilgan nusxasini ber.`],
x:[[`"Zo'r qilib yoz"`,`"Zo'r" nima ekanini mezon bilan yozing`],[`Bitta so'rovda o'nta har xil vazifa`,`Bog'liq bo'lmagan vazifalarni ajrating`],[`Birinchi javobni o'zgartirmasdan ishlatish`,`Kamida bir marta aniq tuzatish bering`]],
m:`Oxirgi haftada yozgan bitta so'rovingizni beshta savol bo'yicha qayta yozing. Eski va yangi javobni yonma-yon qo'ying va farqini uch gapda yozing.`,
q:[[`Qaysi so'rov yaxshiroq?`,[`Insho yoz`,`7-sinf uchun Navoiy haqida 200 so'zli insho yoz, 3 qismli bo'lsin`,`Zo'r insho kerak, tez`],1,`Kim uchun, nima, hajm va tuzilishi aniq.`],[`Javob yoqmasa eng foydali tuzatish qaysi?`,[`"Yomon"`,`"Boshqatdan"`,`"Kirishni ikki gapga qisqartir, misol qo'sh"`],2,`Aniq tuzatish aniq natija beradi.`],[`Claude yetishmayotgan narsani taxmin qilmasligi uchun nima deymiz?`,[`"Avval mendan savol so'ra"`,`"Tezroq yoz"`,`"Uzunroq yoz"`],0,`Shunda noaniq joy oldindan oydinlashadi.`]]},

{t:`Claude Academy nishonlarini olish`, v:45,
b:`<p>Anthropic'ning bepul <a href="https://academy.claude.com/courses">Claude Academy</a> saytida <b>32 ta kurs</b> bor. Ulardan <b>27 tasi testli va nishon beradi</b>, qolgan 5 tasida test yo'q, shuning uchun nishon ham yo'q.</p>
<h3>Nishon olish tartibi</h3>
<ol><li>academy.claude.com'da "Sign in" ni bosib, Claude akkauntingiz bilan kiring. Bepul akkaunt yetadi.</li><li>Kursni ochib, "Start course" ni bosing.</li><li>Darslarni o'qing. Videolar inglizcha, ammo ko'pida matni bor. Bir nechta kursning <a href="https://kuvonch.uz/claude-academy.html">o'zbekcha konspekti</a> saytimizda bor.</li><li>Hamma testlarni topshiring. Nishonni darsni tugatish emas, testdan o'tish beradi.</li><li>"Your journey" sahifasida nishonni oching va "Download PDF" yoki "Add to LinkedIn" ni tanlang.</li></ol>
<h3>Bilib qo'ying</h3>
<ul><li>Testni xohlagancha qayta topshirish mumkin.</li><li>Bir kunda olinadigan nishon soni cheklangan. Limitga yetsangiz, testlar ertasi kuni Toshkent vaqti bilan soat 13:00 da ochiladi (yozda 12:00).</li><li>Nishon muddatsiz va uning ochiq tekshiruv havolasi bor.</li><li>Ismingiz xato bo'lsa, nishonni ochib "Edit name" ni bosing.</li><li>Bu nishon Anthropic'ning pullik sertifikat imtihonidan boshqa narsa.</li></ul>
<p>32 ta kursning hammasi, vaqti va sizning tugatish sanangiz <a href="#nishonlar">Nishonlar jadvali</a> bo'limida.</p>
<h3>Misol: birinchi nishon</h3>
<p>"Claude 101" kursidan boshlang: 9 dars, 1 test, 1,5 soat. Bugun 45 daqiqa o'qing, ertaga qolganini tugatib testni topshiring. Ikki kunda birinchi nishon qo'lingizda.</p>
<h3>O'zbekistonda: bepul davlat loyihasi sertifikatlari</h3>
<p><a href="https://aileaders.uz">aileaders.uz</a> "Besh million sun'iy intellekt yetakchilari" loyihasining platformasi. U "Bir million dasturchi" loyihasining davomi, eski uzbekcoders.uz manzili ham endi shu yerga olib boradi.</p>
<ol><li>aileaders.uz'da "Kirish", keyin "Ro'yxatdan o'tish" ni bosing. Email bilan yoki OneID orqali kirish mumkin.</li><li>"Kurslar" bo'limidan birini tanlang. DataCamp, Coursera, Oracle, Huawei, Mohirdev va boshqa platformalar kurslari bor.</li><li>Kurs sahifasida sertifikat shartini o'qing, u har kursda boshqacha bo'lishi mumkin.</li><li>Kursni o'qib, yakuniy testdan o'ting va sertifikatingizni saqlang.</li></ol>
<ul><li><b>Yangi boshlovchiga:</b> Mohirdev kurslari o'zbek tilida, masalan "AyTi sohasiga ilk qadam" yoki "Dasturlash asoslari. Python".</li><li><b>Milliy tanlov:</b> faol o'quvchi, o'qituvchi va muassasalar taqdirlanadi. Shartlari platformaning "Milliy tanlov" bo'limida.</li><li><b>Talabalarga:</b> platforma bosh sahifasida Google AI Plus'ni 1 yilga bepul olish taklifi e'lon qilingan. Faollashtirishdan oldin yosh va to'lov shartlarini Google sahifasida o'qing.</li></ul>
<p>Claude Academy nishoni Claude bilan ishlashni, aileaders.uz sertifikati esa tanlagan kursingizni tasdiqlaydi. Ikkalasini ham olish mumkin.</p>
<p class="man">Manba: aileaders.uz va gazeta.uz, 2026-yil 31-dekabr.</p>`,
p:[`Men Claude Academy'dagi "[kurs nomi]" kursini o'qiyapman. Mana dars matni: [matn]. Uni o'zbekcha sodda tilda tushuntir, 5 ta asosiy fikrni ajrat va meni 5 ta yangi savol bilan sinab ko'r. Javobni men yozganimdan keyin ayt.`],
x:[[`Test javobini birovdan ko'chirish`,`Qayta topshirish cheksiz, o'zingiz o'rganing`],[`Darsni tugatib, testni unutish`,`Nishonni faqat test beradi`],[`Boshqa akkaunt bilan kirib qolish`,`Nishon akkauntga bog'lanadi, doim bittasini ishlating`]],
m:`"Claude 101" kursini tugating, testidan o'ting va nishon PDF'ini saqlang. Keyin jadvalda uni belgilang.`,
q:[[`Nishonni nima beradi?`,[`Videoni oxirigacha ko'rish`,`Kurs testlaridan o'tish`,`Pullik obuna`],1,`Faqat testlar hisobga olinadi, bepul akkaunt ham yetadi.`],[`32 kursdan nechtasi nishon beradi?`,[`32`,`20`,`27`],2,`Beshta kursda test yo'q, shuning uchun nishon ham yo'q.`],[`Kunlik nishon limiti tugasa?`,[`Ertasi kuni davom etamiz`,`Kurs o'chib ketadi`,`Qaytadan to'laymiz`],0,`Testlar AQSh Tinch okeani vaqti bilan yarim tunda qayta ochiladi.`]]},

{t:`Fayl, Projects va Artifacts`, v:50,
b:`<p>Claude faqat gapirmaydi, tayyor ish ham beradi. Uchta tushunchani ajrating:</p>
<div class="uch"><div><b>Fayl</b><span>Yuklab olinadigan Word, Excel, PDF yoki PowerPoint. "Word fayl qilib ber" deng.</span></div><div><b>Artifact</b><span>Suhbat yonida ochiladigan ish: sahifa, test, kalkulyator, taqdimot. Havola bilan ulashasiz.</span></div><div><b>Project</b><span>Bitta doimiy ish uchun joy: fayllar va qoidalar bir marta qo'yiladi, har suhbatda ishlaydi.</span></div></div>
<h3>Misol: o'qituvchining Project'i</h3>
<ol><li>Projects bo'limida "5-sinf matematika" ni yarating.</li><li>Darslik mavzulari va yillik rejani yuklang.</li><li>Ko'rsatma yozing: "Doim o'zbek lotin yozuvida, 5-sinf darajasida yoz. Har testda javob kaliti bo'lsin."</li><li>Endi "12-mavzuga test" deyish kifoya, qolganini Claude biladi.</li></ol>
<h3>Skills va Connectors</h3>
<ul><li><b>Skill:</b> takrorlanadigan ish usuli. Masalan, "bildirgi yozish" uslubingiz.</li><li><b>Connector:</b> Gmail, Drive yoki taqvimni ulaydi. Faqat kerakligini ulang, ruxsatini o'qing.</li></ul>`,
p:[`5-sinf uchun kasrlar bo'yicha interaktiv test sahifasini artifact qilib yasa: 10 savol, har javobdan keyin izoh, oxirida ball. Telefonda qulay bo'lsin.`,`Shu Excel fayldagi baholarni tahlil qil: o'rtacha ball, eng qiyin mavzu, yordam kerak bo'lgan o'quvchilar. Natijani yangi Excel qilib ber.`],
x:[[`Bir xil faylni har suhbatga qayta yuklash`,`Project oching`],[`Jadvaldagi hisobni tekshirmasdan topshirish`,`2-3 qatorni o'zingiz hisoblab solishtiring`]],
m:`Ishingiz uchun bitta Project yarating, kamida 2 ta fayl va 3 qatorli ko'rsatma qo'shing. Ichida bitta interaktiv artifact yasab, tanishingizga ulashing.`,
q:[[`Interaktiv testni havola bilan ulashish uchun nima kerak?`,[`Artifact`,`Effort`,`Haiku`],0,`Artifact brauzerda ochiladi va ulashiladi.`],[`Project'ning asosiy foydasi?`,[`Obunani arzonlashtiradi`,`Internetni tezlashtiradi`,`Fayl va qoidalarni har suhbatda eslab turadi`],2,`Bir marta qo'yasiz, har suhbatda ishlaydi.`],[`Connector ulashdan oldin nima qilamiz?`,[`Hammasini yoqamiz`,`Ruxsatlarini o'qib, kerakligini ulaymiz`,`Parolni suhbatga yozamiz`],1,`Claude'ga faqat ish uchun kerakli ruxsatni bering.`]]},

{t:`Claude ilovasi va Claude Code bilan ishlash`, v:60,
b:`<p>Chat maslahat beradi, <b>Claude Code</b> esa ishni o'zi bajaradi: papkadagi fayllarni o'qiydi, o'zgartiradi, dastur va sayt quradi. Pro yoki undan yuqori tarif kerak.</p>
<h3>Boshlash</h3>
<ol><li>Claude ilovasida <b>Code</b> bo'limini oching.</li><li>Ish uchun alohida, bo'sh papka tanlang.</li><li>Nima qurmoqchi ekaningizni yozing va avval reja so'rang.</li><li>Rejani o'qing, ma'qul bo'lsa tasdiqlang.</li><li>Natijani ochib ko'ring, xatosini ayting, qayta tuzattiring.</li></ol>
<h3>To'rt qadamli tartib</h3>
<ol class="yol"><li><b>O'rganish</b>Claude fayllarni o'qiydi</li><li><b>Reja</b>Siz tasdiqlaysiz</li><li><b>Bajarish</b>Claude quradi</li><li><b>Tekshirish</b>Birga sinaysiz</li></ol>
<h3>Ruxsatlar</h3>
<p>Claude fayl o'zgartirish yoki buyruq bajarishdan oldin ruxsat so'rashi mumkin. O'chirish, pul, parol va internetga joylash haqidagi har bir so'rovni diqqat bilan o'qing. Muhim papkaning nusxasini oldindan saqlang.</p>
<h3>Claude nimalarni qila oladi, nimani siz qilasiz</h3>
<div class="juft"><div><b>Claude</b><span>Ssenariy, matn, sayt, test, bot kodi, hujjat, tahlil, xatoni topish.</span></div><div><b>Siz</b><span>Maqsad, qaror, parol va to'lov, natijani tekshirish, odamlarga javobgarlik.</span></div></div>`,
p:[`Shu papkada mening kasbim haqida bir sahifali sayt qur. Avval reja tuz va menga ko'rsat, tasdiqlaganimdan keyin boshla. Ish tugagach brauzerda tekshirib, topgan xatolaringni ayt.`],
x:[[`Butun diskni ochib berish`,`Faqat bitta ish papkasini bering`],[`Rejasiz "hammasini qil" deyish`,`Avval reja, keyin bajarish`],[`Ruxsat oynasini o'qimay bosish`,`Nima o'zgarishini o'qib, keyin ruxsat bering`]],
m:`Bo'sh papkada o'zingiz haqingizda bir sahifali sayt qurdiring. Reja so'rang, bitta narsani o'zgartiring va natijani telefonda ko'ring.`,
q:[[`Claude Code'da birinchi qadam?`,[`Darhol kod yozdirish`,`O'rganish va reja`,`Internetga joylash`],1,`Reja bosqichida xatoni tuzatish eng oson.`],[`Papka tanlashda qaysi biri to'g'ri?`,[`Butun C diskni berish`,`Parollar papkasi`,`Alohida ish papkasi`],2,`Claude faqat kerakli joyni ko'rsin.`],[`Kim javobgar?`,[`Natijani ishlatgan odam`,`Hech kim`,`Internet provayder`],0,`Claude yordamchi, qaror va javobgarlik sizda.`]]},

{t:`Ko'p uchraydigan xatolar va xavfsizlik`, v:45,
b:`<p>Claude noto'g'ri narsani ham ravon va ishonchli yozishi mumkin. Buni <b>gallyutsinatsiya</b> deyiladi. Ko'proq uchraydigan joylari: aniq sana, raqam, iqtibos, qonun moddasi, kitob nomi va juda yangi voqea.</p>
<h3>Uch bosqichli tekshiruv</h3>
<ol class="yol"><li><b>Manba</b>"Bu qayerdan?" deb so'rang va havolani oching</li><li><b>Hisob</b>Raqamni o'zingiz qayta hisoblang</li><li><b>Mutaxassis</b>Sog'liq, qonun, pul bo'lsa odamga ko'rsating</li></ol>
<h3>Suhbatga yozilmaydigan narsalar</h3>
<ul><li>Parol, SMS kod, bank kartasi raqami.</li><li>Birovning pasporti, PINFL, tashxisi.</li><li>O'quvchilarning to'liq ismi bilan bahosi: ism o'rniga "1-o'quvchi" yozing.</li></ul>
<h3>Halol foydalanish</h3>
<p>Claude yozgan ishni to'liq o'ziniki deb topshirish o'rganishni to'xtatadi. Claude'dan reja, izoh va tekshiruv oling, fikr esa sizniki bo'lsin. Qoida bo'lsa, AI ishlatganingizni ayting.</p>`,
p:[`Javobingdagi har bir fakt yonida yoz: "manbadan" yoki "taxmin". Manbadan olinganlariga havola ber. Bilmasang, "bilmayman" deb yoz.`],
x:[[`"Manbasi bor" degan gapga ishonish`,`Havolani ochib, o'sha gap borligini ko'ring`],[`Maxfiy hujjatni to'liq yuklash`,`Ism va raqamlarni o'chirib yuklang`],[`Claude rozi bo'ldi, demak to'g'ri`,`"Bunga qarshi eng kuchli dalil nima?" deb so'rang`]],
m:`O'zingiz yaxshi biladigan mavzuda Claude'ga 10 ta savol bering. Nechta javobda xato yoki noaniqlik borligini sanang va bittasini manba bilan isbotlang.`,
q:[[`Gallyutsinatsiya nima?`,[`Ishonchli ko'ringan noto'g'ri javob`,`Sekin internet`,`Ilova yangilanishi`],0,`Ravon yozilgani to'g'riligini bildirmaydi.`],[`Qaysi biri suhbatga yozilmaydi?`,[`Dars mavzusi`,`SMS kod`,`Insho rejasi`],1,`Parol va kodlar hech kimga, Claude'ga ham berilmaydi.`],[`Tashxis yoki qonun masalasida?`,[`Claude yetarli`,`Ikki marta so'rash yetarli`,`Mutaxassisga ko'rsatamiz`],2,`Claude savol tayyorlashga yordam beradi, qarorni mutaxassis beradi.`]]},

{t:`Claude, ChatGPT va Gemini taqqoslash`, v:50,
b:`<p>Uchalasi ham kuchli va tez o'zgaradi. "Eng zo'ri" vazifaga bog'liq, shuning uchun reklamaga emas, o'z sinovingizga ishoning.</p>
<div class="scroll"><table class="stack"><thead><tr><th></th><th>Claude</th><th>ChatGPT</th><th>Gemini</th></tr></thead><tbody>
<tr><td>Kompaniya</td><td>Anthropic</td><td>OpenAI</td><td>Google</td></tr>
<tr><td>Bepul</td><td>Bor, Claude Code'siz</td><td>Bor, vositalar cheklangan</td><td>Bor, 15 GB xotira bilan</td></tr>
<tr><td>Eng arzon pullik</td><td>Pro, $20 (yillikda taxminan $17)</td><td>Go, $5 (reklama bo'lishi mumkin)</td><td>AI Plus, 59 880 so'm</td></tr>
<tr><td>Asosiy pullik</td><td>Pro, $20</td><td>Plus, $20</td><td>AI Pro, 239 880 so'm</td></tr>
<tr><td>Eng katta</td><td>Ultra, $200</td><td>Pro, $100 dan</td><td>AI Ultra, 1 199 880 so'mdan</td></tr>
<tr><td>Ajralib turadi</td><td>Artifacts, Claude Code, bepul Academy</td><td>Rasm, ovoz va jonli video suhbat, Codex</td><td>Google xizmatlari, 400 GB dan 20 TB gacha xotira</td></tr></tbody></table></div>
<p class="man">Oylik narxlar. Manba: claude.com, chatgpt.com va gemini.google narx sahifalari, 2026-yil 31-dekabr.</p>
<h3>O'zingiz sinang</h3>
<p>Quyidagi bir xil so'rovni uchalasiga yuboring va natijani 1 dan 5 gacha baholang. Jami ball o'zi hisoblanadi.</p><div id="sinov"></div>`,
p:[`8-sinf o'quvchisiga kvadrat tenglamani tushuntir: 1) hayotiy misol, 2) uch qadamli yechim, 3) x² − 5x + 6 = 0 ni yech va tekshir, 4) javobsiz 3 ta mashq. 250 so'zdan oshmasin, o'zbek lotin yozuvida.`],
x:[[`Bitta savol bilan g'olibni e'lon qilish`,`Kamida 3 xil vazifada sinang`],[`Har biriga har xil so'rov berish`,`Aynan bir xil matn yuboring`]],
m:`Uchta AI'ni o'z ishingizdan olingan 3 ta vazifada sinang, ballarni jadvalga kiriting va "menga qaysi biri qaysi ishga" degan uch qatorli xulosa yozing.`,
q:[[`Adolatli taqqoslash qanday bo'ladi?`,[`Har biriga boshqa savol`,`Faqat reklamani o'qish`,`Bir xil so'rov, bir xil mezon`],2,`Shart bir xil bo'lsagina natijani solishtirsa bo'ladi.`],[`ChatGPT'ni kim yaratgan?`,[`OpenAI`,`Google`,`Anthropic`],0,`Gemini Google'niki, Claude Anthropic'niki.`],[`Narxlar haqida nima to'g'ri?`,[`Hech qachon o'zgarmaydi`,`O'zgaradi, rasmiy sahifadan tekshiramiz`,`Telegramdan so'raymiz`],1,`To'lashdan oldin rasmiy narx sahifasini oching.`]]},

{t:`Yakuniy loyiha va bonus: obunani tejash`, v:60,
b:`<p>Oxirgi darsda bitta haqiqiy ishni boshidan oxirigacha Claude bilan bajarasiz. Bittasini tanlang:</p>
<ul><li><b>O'qituvchi:</b> bitta mavzu uchun dars rejasi, taqdimot, interaktiv test va baholash mezoni.</li><li><b>Tadbirkor:</b> mahsulot sahifasi, 7 kunlik post rejasi va mijoz savollariga javoblar.</li><li><b>Talaba:</b> tekshirilgan manbali referat rejasi, konspekt va o'zini sinash testi.</li></ul>
<h3>Baholash</h3>
<div class="scroll"><table><thead><tr><th>Mezon</th><th>Ball</th></tr></thead><tbody><tr><td>So'rovlar beshta savolga javob beradi</td><td>25</td></tr><tr><td>Natija haqiqiy ishda ishlatiladi</td><td>30</td></tr><tr><td>Faktlar tekshirilgan, manba ko'rsatilgan</td><td>25</td></tr><tr><td>Nimani o'zingiz o'zgartirganingiz yozilgan</td><td>20</td></tr></tbody></table></div>
<h3>Bonus: AI obunasini halol yo'l bilan tejash</h3>
<ol><li><b>Avval bepulini to'liq ishlating.</b> Uchta AI'ning bepul tarifi birga ko'p ishga yetadi. Claude Academy ham bepul.</li><li><b>Claude Pro'ni yillik oling:</b> 12 oy uchun $240 o'rniga $200, ya'ni $40 tejaladi. Avval bir oy sinab ko'ring.</li><li><b>Arzon tarifdan boshlang:</b> ChatGPT Go $5, Google AI Plus 59 880 so'm.</li><li><b>Faqat kerakli oyda to'lang:</b> bekor qilsangiz, to'langan muddat oxirigacha ishlaydi. Taqvimga eslatma qo'ying.</li><li><b>Bittasini tanlang:</b> uchta obuna o'rniga 9-darsdagi sinovda yutganini oling.</li><li><b>Muassasangizdan so'rang:</b> Claude'ning ta'lim muassasalari uchun chegirmali tarifi, nodavlat notijorat tashkilotlar uchun ham chegirmasi bor. Shaxsiy tariflarda doimiy chegirma yo'q.</li></ol>
<p><b>Ehtiyot bo'ling:</b> Telegramda sotiladigan "umumiy akkaunt" va "yarim narxga Pro" xizmatlari qoidani buzadi. Akkaunt bloklanishi, suhbatlaringizni begonalar o'qishi va pulingiz kuyishi mumkin.</p>`,
p:[`Mening yakuniy loyiham: [tavsif]. Uni 4 mezon bo'yicha bahola: so'rov sifati 25, amaliy foyda 30, tekshirilgan faktlar 25, shaxsiy hissam 20. Har biriga sabab va bitta yaxshilash taklifini yoz. Yumshatma.`],
x:[[`Arzon "umumiy akkaunt" sotib olish`,`Rasmiy saytdan, o'z akkauntingizga to'lang`],[`Loyihani tekshirmay topshirish`,`Avval Claude'ga, keyin odamga ko'rsating`]],
m:`Loyihani bajaring, yuqoridagi so'rov bilan baholating, kamida ikkita kamchiligini tuzating va ustozingizga yuboring. Hamma testdan o'tgach sertifikatingizni oling.`,
q:[[`Claude Pro yillik to'lovda qancha tejaydi?`,[`$40`,`$100`,`Hech qancha`],0,`Oylik to'lovda yiliga $240, yillikda $200.`],[`"Yarim narxga umumiy akkaunt" taklifi?`,[`Olamiz`,`Rad etamiz`,`Do'stlarga ulashamiz`],1,`Qoidabuzarlik, ma'lumot va pul yo'qotish xavfi bor.`],[`Yaxshi yakuniy loyiha belgisi?`,[`Juda uzun`,`To'liq Claude yozgan`,`Haqiqiy ishda ishlatiladi va tekshirilgan`],2,`Foydasi va ishonchliligi uzunlikdan muhim.`]]}
];

// Claude Academy: [nomi, manzil, dars soni, soat, nishon beradimi]
window.AKADEMIYA = [
[`Boshlang'ich`,[[`Claude 101`,`claude-101`,9,1.5,1],[`Claude Code 101`,`claude-code-101`,12,1.5,1],[`Introduction to Claude Cowork`,`introduction-to-claude-cowork`,14,2.5,1],[`Introduction to Claude Tag`,`introduction-to-claude-tag`,11,2.5,1],[`Claude Platform 101`,`claude-platform-101`,13,1.5,1]]],
[`AI savodxonligi`,[[`AI Fluency: Framework and foundations`,`ai-fluency-framework-foundations`,14,4,1],[`AI capabilities and limitations`,`ai-capabilities-and-limitations`,13,3.5,1],[`Building effective human-agent teams`,`building-effective-human-agent-teams`,5,.75,1],[`AI Fluency for educators`,`ai-fluency-for-educators`,4,1.5,1],[`AI Fluency for students`,`ai-fluency-for-students`,5,3,1],[`AI Fluency for pK–12 educators`,`ai-fluency-for-k-12-educators`,10,3,1],[`Teaching AI Fluency`,`teaching-ai-fluency`,7,4.5,1],[`AI Fluency for builders`,`ai-fluency-for-builders`,9,3,1],[`AI Fluency for creative work`,`ai-fluency-for-creative-work`,8,5,1],[`AI Fluency for nonprofits`,`ai-fluency-for-nonprofits`,9,4,1],[`AI Fluency for small businesses`,`ai-fluency-for-small-businesses`,8,3.5,1],[`AI Fluency for scientists`,`ai-fluency-for-scientists`,40,3,0],[`AI Fluency for pK–12 Train the Trainer`,`ai-fluency-for-pk-12-train-the-trainer`,4,.75,0]]],
[`Mahsulotlar`,[[`Claude Code in action`,`claude-code-in-action`,9,1,1],[`Introduction to Model Context Protocol`,`introduction-to-model-context-protocol`,10,1,1],[`Build an MCP server`,`build-an-mcp-server`,13,2.5,1],[`Model Context Protocol: Advanced topics`,`model-context-protocol-advanced-topics`,11,1.5,1],[`Deploying Claude Enterprise with confidence`,`deploying-claude-enterprise-with-confidence`,14,2.5,1],[`Introduction to subagents`,`introduction-to-subagents`,4,.5,0],[`Introduction to agent skills`,`introduction-to-agent-skills`,6,1,0],[`The AI-native SDLC playbook`,`ai-native-sdlc-playbook`,14,1.5,0]]],
[`Dasturchilar uchun API`,[[`Introduction to evals`,`introduction-to-evals`,4,1,1],[`Tool use with the Messages API`,`tool-use-with-the-messages-api`,9,1.5,1],[`Give Claude the right context`,`give-claude-the-right-context`,11,2,1],[`Building with the Claude API`,`building-with-the-claude-api`,67,9,1],[`Claude with Amazon Bedrock`,`claude-with-amazon-bedrock`,65,8,1],[`Claude on Google Cloud`,`claude-with-google-cloud-s-vertex-ai`,66,8.5,1]]]
];
