/*! Kuvonch Academy — "Bugun" bloki (bosh sahifa)
 *  Sana va hafta kuni, yilning nechanchi kuni, yil tugashiga qolgan vaqt (jonli),
 *  oxirgi va keyingi tengkunlik (Meeus, "Astronomical Algorithms", 27-bob — xatolik bir necha daqiqa),
 *  shu kuni tug'ilgan matematik, fizik va boshqa olimlar (olimlar/MM.json, Wikidata asosida).
 *  Joylar: #bugun-chip (hero ichidagi qisqa qator) va #bugun (to'liq blok).
 */
(function () {
  "use strict";
  if (window.kaBugun) return;

  /* ---------------- Tillar ---------------- */
  var L = {
    uz: {
      mon: ["yanvar", "fevral", "mart", "aprel", "may", "iyun", "iyul", "avgust", "sentabr", "oktabr", "noyabr", "dekabr"],
      wd: ["Yakshanba", "Dushanba", "Seshanba", "Chorshanba", "Payshanba", "Juma", "Shanba"],
      date: function (d, m, y) { return d + "-" + m + (y ? ", " + y + "-yil" : ""); },
      today: "Bugun", doy: "Yilning {n}-kuni", week: "{n}-hafta", left: "Yil tugashiga", passed: "Yilning {p}% o'tdi",
      u: ["kun", "soat", "daqiqa", "soniya"], newYear: "Yangi yil muborak! 🎉",
      lastEq: "Oxirgi tengkunlik", next: "Keyingi", ago: "{n} kun oldin", inN: "{n} kun qoldi", todayEv: "bugun",
      ev: ["Bahorgi tengkunlik", "Yozgi quyosh turishi", "Kuzgi tengkunlik", "Qishki quyosh turishi"],
      eqNote: "Tengkunlikda kun va tun deyarli teng bo'ladi — taxminan 12 soatdan. Vaqt sizning soat mintaqangizda.",
      sci: "Shu kuni tug'ilgan olimlar", tabs: ["Hammasi", "Matematiklar", "Fiziklar", "Boshqa olimlar"],
      yearsAgo: "{n} yil oldin", anniv: "{n} yilligi", more: "Batafsil", prev: "Oldingi kun", nextDay: "Keyingi kun", back: "Bugunga qaytish",
      empty: "Bu kun uchun ma'lumot hozircha yo'q.", loadErr: "Ma'lumotni yuklab bo'lmadi. Internetni tekshiring.",
      src: "Manba: Wikidata va Vikipediya", chipLeft: "yil tugashiga {n} kun",
      role: { mat: "matematik", fiz: "fizik", ast: "astronom", kim: "kimyogar", bio: "biolog", inf: "informatik", ixt: "ixtirochi", geo: "geolog", bot: "botanik", gen: "genetik", bk: "biokimyogar", tab: "tabiatshunos", zoo: "zoolog", olim: "olim", muh: "muhandis", sta: "statistik", fay: "faylasuf", tab2: "shifokor" }
    },
    ru: {
      mon: ["января", "февраля", "марта", "апреля", "мая", "июня", "июля", "августа", "сентября", "октября", "ноября", "декабря"],
      wd: ["Воскресенье", "Понедельник", "Вторник", "Среда", "Четверг", "Пятница", "Суббота"],
      date: function (d, m, y) { return d + " " + m + (y ? " " + y + " г." : ""); },
      today: "Сегодня", doy: "{n}-й день года", week: "{n}-я неделя", left: "До конца года", passed: "Прошло {p}% года",
      u: ["дн", "ч", "мин", "с"], newYear: "С Новым годом! 🎉",
      lastEq: "Последнее равноденствие", next: "Следующее", ago: "{n} дн. назад", inN: "через {n} дн.", todayEv: "сегодня",
      ev: ["Весеннее равноденствие", "Летнее солнцестояние", "Осеннее равноденствие", "Зимнее солнцестояние"],
      eqNote: "В равноденствие день и ночь почти равны — примерно по 12 часов. Время указано в вашем часовом поясе.",
      sci: "Учёные, родившиеся в этот день", tabs: ["Все", "Математики", "Физики", "Другие учёные"],
      yearsAgo: "{n} назад", anniv: "{n}-летие", more: "Подробнее", prev: "Предыдущий день", nextDay: "Следующий день", back: "Вернуться к сегодня",
      empty: "Для этого дня пока нет данных.", loadErr: "Не удалось загрузить данные. Проверьте интернет.",
      src: "Источник: Викиданные и Википедия", chipLeft: "до конца года {n} дн.",
      role: { mat: "математик", fiz: "физик", ast: "астроном", kim: "химик", bio: "биолог", inf: "информатик", ixt: "изобретатель", geo: "геолог", bot: "ботаник", gen: "генетик", bk: "биохимик", tab: "естествоиспытатель", zoo: "зоолог", olim: "учёный", muh: "инженер", sta: "статистик", fay: "философ", tab2: "врач" }
    },
    en: {
      mon: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
      wd: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      date: function (d, m, y) { return m + " " + d + (y ? ", " + y : ""); },
      today: "Today", doy: "Day {n} of the year", week: "Week {n}", left: "Until the end of the year", passed: "{p}% of the year has passed",
      u: ["d", "h", "min", "s"], newYear: "Happy New Year! 🎉",
      lastEq: "Last equinox", next: "Next", ago: "{n} days ago", inN: "in {n} days", todayEv: "today",
      ev: ["Spring equinox", "Summer solstice", "Autumn equinox", "Winter solstice"],
      eqNote: "At an equinox day and night are almost equal — about 12 hours each. Times are in your time zone.",
      sci: "Scientists born on this day", tabs: ["All", "Mathematicians", "Physicists", "Other scientists"],
      yearsAgo: "{n} years ago", anniv: "{n}th anniversary", more: "Read more", prev: "Previous day", nextDay: "Next day", back: "Back to today",
      empty: "No data for this day yet.", loadErr: "Could not load the data. Check your connection.",
      src: "Source: Wikidata and Wikipedia", chipLeft: "{n} days left this year",
      role: { mat: "mathematician", fiz: "physicist", ast: "astronomer", kim: "chemist", bio: "biologist", inf: "computer scientist", ixt: "inventor", geo: "geologist", bot: "botanist", gen: "geneticist", bk: "biochemist", tab: "naturalist", zoo: "zoologist", olim: "scientist", muh: "engineer", sta: "statistician", fay: "philosopher", tab2: "physician" }
    },
    kk: {
      mon: ["қаңтар", "ақпан", "наурыз", "сәуір", "мамыр", "маусым", "шілде", "тамыз", "қыркүйек", "қазан", "қараша", "желтоқсан"],
      wd: ["Жексенбі", "Дүйсенбі", "Сейсенбі", "Сәрсенбі", "Бейсенбі", "Жұма", "Сенбі"],
      date: function (d, m, y) { return (y ? y + " жылғы " : "") + d + " " + m; },
      today: "Бүгін", doy: "Жылдың {n}-күні", week: "{n}-апта", left: "Жыл соңына дейін", passed: "Жылдың {p}% өтті",
      u: ["күн", "сағ", "мин", "сек"], newYear: "Жаңа жылыңызбен! 🎉",
      lastEq: "Соңғы күн мен түннің теңелуі", next: "Келесі", ago: "{n} күн бұрын", inN: "{n} күн қалды", todayEv: "бүгін",
      ev: ["Көктемгі күн мен түннің теңелуі", "Жазғы күн тоқырауы", "Күзгі күн мен түннің теңелуі", "Қысқы күн тоқырауы"],
      eqNote: "Бұл күні күн мен түн шамамен тең — 12 сағаттан. Уақыт сіздің уақыт белдеуіңізде.",
      sci: "Осы күні туған ғалымдар", tabs: ["Барлығы", "Математиктер", "Физиктер", "Басқа ғалымдар"],
      yearsAgo: "{n} жыл бұрын", anniv: "{n} жылдығы", more: "Толығырақ", prev: "Алдыңғы күн", nextDay: "Келесі күн", back: "Бүгінге оралу",
      empty: "Бұл күн үшін әзірге дерек жоқ.", loadErr: "Деректі жүктеу мүмкін болмады.",
      src: "Дереккөз: Уикидеректер және Уикипедия", chipLeft: "жыл соңына {n} күн",
      role: { mat: "математик", fiz: "физик", ast: "астроном", kim: "химик", bio: "биолог", inf: "информатик", ixt: "өнертапқыш", geo: "геолог", bot: "ботаник", gen: "генетик", bk: "биохимик", tab: "жаратылыстанушы", zoo: "зоолог", olim: "ғалым", muh: "инженер", sta: "статистик", fay: "философ", tab2: "дәрігер" }
    },
    ky: {
      mon: ["январь", "февраль", "март", "апрель", "май", "июнь", "июль", "август", "сентябрь", "октябрь", "ноябрь", "декабрь"],
      wd: ["Жекшемби", "Дүйшөмбү", "Шейшемби", "Шаршемби", "Бейшемби", "Жума", "Ишемби"],
      date: function (d, m, y) { return (y ? y + "-жылдын " : "") + d + "-" + m; },
      today: "Бүгүн", doy: "Жылдын {n}-күнү", week: "{n}-жума", left: "Жылдын аягына чейин", passed: "Жылдын {p}% өттү",
      u: ["күн", "саат", "мүн", "сек"], newYear: "Жаңы жылыңыз менен! 🎉",
      lastEq: "Акыркы күн менен түндүн теңелиши", next: "Кийинки", ago: "{n} күн мурун", inN: "{n} күн калды", todayEv: "бүгүн",
      ev: ["Жазгы күн менен түндүн теңелиши", "Жайкы күн токтоосу", "Күзгү күн менен түндүн теңелиши", "Кышкы күн токтоосу"],
      eqNote: "Бул күнү күн менен түн дээрлик бирдей — 12 сааттан. Убакыт сиздин убакыт алкагыңызда.",
      sci: "Ушул күнү туулган окумуштуулар", tabs: ["Баары", "Математиктер", "Физиктер", "Башка окумуштуулар"],
      yearsAgo: "{n} жыл мурун", anniv: "{n} жылдыгы", more: "Кененирээк", prev: "Мурунку күн", nextDay: "Кийинки күн", back: "Бүгүнгө кайтуу",
      empty: "Бул күн үчүн азырынча маалымат жок.", loadErr: "Маалыматты жүктөө мүмкүн болгон жок.",
      src: "Булак: Уикимаалыматтар жана Уикипедия", chipLeft: "жылдын аягына {n} күн",
      role: { mat: "математик", fiz: "физик", ast: "астроном", kim: "химик", bio: "биолог", inf: "информатик", ixt: "ойлоп табуучу", geo: "геолог", bot: "ботаник", gen: "генетик", bk: "биохимик", tab: "табият таануучу", zoo: "зоолог", olim: "окумуштуу", muh: "инженер", sta: "статистик", fay: "философ", tab2: "дарыгер" }
    }
  };
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  function lang() {
    var l = window.kaTil && window.kaTil.get ? window.kaTil.get() : null;
    if (!l) { var q = /[?&]til=(uz|ru|en|kk|ky)\b/.exec(location.search); l = (q && q[1]) || store("ka.til") || "uz"; }
    return L[l] ? l : "uz";
  }
  function fmt(s, o) { return String(s).replace(/\{(\w+)\}/g, function (_, k) { return o[k] != null ? o[k] : ""; }); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function ruYears(n) { var a = n % 10, b = n % 100; return n + " " + (a === 1 && b !== 11 ? "год" : a >= 2 && a <= 4 && (b < 12 || b > 14) ? "года" : "лет"); }

  /* ---------------- Kalendar hisoblari ---------------- */
  function startOfDay(d) { return new Date(d.getFullYear(), d.getMonth(), d.getDate()); }
  function dayOfYear(d) { return Math.round((startOfDay(d) - new Date(d.getFullYear(), 0, 1)) / 864e5) + 1; }
  function isoWeek(d) {
    var t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())), wd = t.getUTCDay() || 7;
    t.setUTCDate(t.getUTCDate() + 4 - wd);
    return Math.ceil(((t - Date.UTC(t.getUTCFullYear(), 0, 1)) / 864e5 + 1) / 7);
  }
  function daysBetween(a, b) { return Math.round((startOfDay(b) - startOfDay(a)) / 864e5); }
  // Sinov uchun: ?sana=2026-12-08 — blok o'sha kunni "bugun" deb ko'rsatadi (soat hozirgisi)
  var SURISH = (function () {
    var m = /[?&]sana=(\d{4})-(\d{2})-(\d{2})\b/.exec(location.search); if (!m) return 0;
    var n = new Date(), t = new Date(+m[1], +m[2] - 1, +m[3], n.getHours(), n.getMinutes(), n.getSeconds());
    return isNaN(t) ? 0 : t - n;
  })();
  function nowD() { return new Date(Date.now() + SURISH); }

  /* ---------------- Tengkunlik va quyosh turishi (Meeus) ---------------- */
  var TERMS = [[485, 324.96, 1934.136], [203, 337.23, 32964.467], [199, 342.08, 20.186], [182, 27.85, 445267.112], [156, 73.14, 45036.886], [136, 171.52, 22518.443], [77, 222.54, 65928.934], [74, 296.72, 3034.906], [70, 243.58, 9037.513], [58, 119.81, 33718.147], [52, 297.17, 150.678], [50, 21.02, 2281.226], [45, 247.54, 29929.562], [44, 325.15, 31555.956], [29, 60.93, 4443.417], [18, 155.12, 67555.328], [17, 288.79, 4562.452], [16, 198.04, 62894.029], [14, 199.76, 31436.921], [12, 95.39, 14577.848], [12, 287.11, 31931.756], [12, 320.81, 34777.259], [9, 227.73, 1222.114], [8, 15.45, 16859.074]];
  var BASE = [
    [2451623.80984, 365242.37404, 0.05169, -0.00411, -0.00057],
    [2451716.56767, 365241.62603, 0.00325, 0.00888, -0.00030],
    [2451810.21715, 365242.01767, -0.11575, 0.00337, 0.00078],
    [2451900.05952, 365242.74049, -0.06223, -0.00823, 0.00032]
  ];
  var RAD = Math.PI / 180;
  // k: 0 — bahorgi tengkunlik, 1 — yozgi quyosh turishi, 2 — kuzgi tengkunlik, 3 — qishki quyosh turishi
  function season(year, k) {
    var Y = (year - 2000) / 1000, c = BASE[k];
    var jde0 = c[0] + c[1] * Y + c[2] * Y * Y + c[3] * Y * Y * Y + c[4] * Y * Y * Y * Y;
    var T = (jde0 - 2451545) / 36525, W = (35999.373 * T - 2.47) * RAD;
    var dl = 1 + 0.0334 * Math.cos(W) + 0.0007 * Math.cos(2 * W), S = 0;
    for (var i = 0; i < TERMS.length; i++) S += TERMS[i][0] * Math.cos((TERMS[i][1] + TERMS[i][2] * T) * RAD);
    var jde = jde0 + 0.00001 * S / dl;
    var t = year - 2000, dT = 62.92 + 0.32217 * t + 0.005589 * t * t;   // ΔT (soniya), 2005–2050 yillar uchun yaqinlashma
    return new Date((jde - dT / 86400 - 2440587.5) * 864e5);
  }
  function seasons(now) {
    var y = now.getFullYear(), list = [];
    [y - 1, y, y + 1].forEach(function (yy) { for (var k = 0; k < 4; k++) list.push({ k: k, t: season(yy, k) }); });
    return list;
  }

  /* ---------------- Bayramlar va unutilmas sanalar (O'zbekiston) ---------------- */
  // d — har yili "OO-KK"; y — faqat ko'rsatilgan yillarda (hayitlar: sanani har yili O'zbekiston musulmonlari idorasi e'lon qiladi);
  // tx — o'sha yil sanasi taxminiy; dam — rasmiy dam olish kuni; s — boshlangan yil (yillik uchun); v — rang mavzusi
  var BAYRAM = [
    { id: "yy", d: "01-01", dam: 1, e: "🎄", v: "yy",
      n: { uz: "Yangi yil", ru: "Новый год", en: "New Year's Day", kk: "Жаңа жыл", ky: "Жаңы жыл" },
      t: { uz: "Yil boshi — archa, sovg'alar va yangi orzular bayrami. Yangi yilingiz baxtli, ilm-ma'rifatga boy bo'lsin!", ru: "Начало года — праздник ёлки, подарков и новых надежд.", en: "The start of the year — a celebration of the tree, gifts and new hopes." } },
    { id: "vh", d: "01-14", s: 1992, e: "🛡️", v: "vt",
      n: { uz: "Vatan himoyachilari kuni", ru: "День защитников Родины", en: "Defenders of the Motherland Day", kk: "Отан қорғаушылар күні", ky: "Мекенди коргоочулар күнү" },
      t: { uz: "1992-yil 14-yanvarda O'zbekiston Qurolli Kuchlari tashkil topgan. Shu kuni yurt tinchligini qo'riqlayotganlar qutlanadi.", ru: "14 января 1992 года созданы Вооружённые силы Узбекистана.", en: "Uzbekistan's Armed Forces were founded on 14 January 1992." } },
    { id: "xq", d: "03-08", dam: 1, e: "💐", v: "gl",
      n: { uz: "Xalqaro xotin-qizlar kuni", ru: "Международный женский день", en: "International Women's Day", kk: "Халықаралық әйелдер күні", ky: "Эл аралык аялдар күнү" },
      t: { uz: "Onalar, opa-singillar, ustozlar va barcha xotin-qizlar bayrami.", ru: "Праздник мам, сестёр, учительниц и всех женщин.", en: "A day to honour mothers, sisters, teachers and all women." } },
    { id: "rh", y: { 2026: "03-20", 2027: "03-10" }, tx: { 2027: 1 }, dam: 1, e: "🌙", v: "hy",
      n: { uz: "Ramazon hayiti", ru: "Рамазан хайит", en: "Eid al-Fitr (Ramazon Hayit)", kk: "Ораза айт", ky: "Орозо айт" },
      t: { uz: "Ramazon oyi yakunida nishonlanadigan hayit: mehr-oqibat, ziyorat va xayr-ehson kuni.", ru: "Праздник окончания месяца Рамадан: милосердие, визиты к близким.", en: "The festival at the end of Ramadan: a day of kindness, visits and charity." } },
    { id: "nv", d: "03-21", dam: 1, e: "🌷", v: "nv",
      n: { uz: "Navro'z bayrami", ru: "Навруз", en: "Navruz", kk: "Наурыз", ky: "Нооруз" },
      t: { uz: "Bahor va yangilanish bayrami: kun va tun tenglashadi, sumalak pishiriladi, tabiat uyg'onadi.", ru: "Праздник весны и обновления: день и ночь равны, варят сумаляк.", en: "The spring festival of renewal: day equals night, sumalak is cooked." } },
    { id: "yk", d: "04-30", s: 2023, e: "📘", v: "uz",
      k: { uz: "Yangi Konstitutsiya kuni", ru: "День новой Конституции", en: "Renewed Constitution Day", kk: "Жаңа Конституция күні", ky: "Жаңы Конституция күнү" },
      n: { uz: "Yangi tahrirdagi Konstitutsiya qabul qilingan kun", ru: "День принятия Конституции в новой редакции", en: "Day the renewed Constitution was adopted", kk: "Жаңа редакциядағы Конституция қабылданған күн", ky: "Жаңы редакциядагы Конституция кабыл алынган күн" },
      t: { uz: "2023-yil 30-aprelda umumxalq referendumida Konstitutsiyaning yangi tahriri qabul qilindi.", ru: "30 апреля 2023 года на референдуме принята новая редакция Конституции.", en: "On 30 April 2023 a referendum adopted the renewed Constitution." } },
    { id: "xt", d: "05-09", dam: 1, s: 1999, e: "🕯️", v: "vt",
      n: { uz: "Xotira va qadrlash kuni", ru: "День памяти и почестей", en: "Day of Remembrance and Honour", kk: "Еске алу және құрмет күні", ky: "Эскерүү жана урматтоо күнү" },
      t: { uz: "Urushda halok bo'lganlar xotirasi yod etiladi, faxriylar qadrlanadi.", ru: "День памяти павших и уважения ветеранов.", en: "A day to remember the fallen and honour veterans." } },
    { id: "qh", y: { 2026: "05-27", 2027: "05-16" }, tx: { 2027: 1 }, dam: 1, e: "🕌", v: "hy",
      n: { uz: "Qurbon hayiti", ru: "Курбан хайит", en: "Eid al-Adha (Qurbon Hayit)", kk: "Құрбан айт", ky: "Курман айт" },
      t: { uz: "Qurbonlik, saxovat va yaqinlarni yo'qlash bayrami.", ru: "Праздник жертвоприношения, щедрости и заботы о близких.", en: "The festival of sacrifice, generosity and caring for loved ones." } },
    { id: "dg", d: "07-02", s: 1992, e: "🦅", v: "uz",
      k: { uz: "Davlat gerbi kuni", ru: "День герба", en: "State Emblem Day", kk: "Елтаңба күні", ky: "Герб күнү" },
      n: { uz: "Davlat gerbi qabul qilingan kun", ru: "День принятия Государственного герба", en: "State Emblem Day", kk: "Мемлекеттік елтаңба қабылданған күн", ky: "Мамлекеттик герб кабыл алынган күн" },
      t: { uz: "1992-yil 2-iyulda O'zbekiston Respublikasining Davlat gerbi qabul qilingan. Unda Humo qushi — baxt va erkinlik ramzi.", ru: "2 июля 1992 года принят Государственный герб с птицей Хумо.", en: "The State Emblem with the Humo bird was adopted on 2 July 1992." } },
    { id: "mk", d: "09-01", dam: 1, s: 1991, e: "UZ", v: "uz",
      n: { uz: "Mustaqillik kuni", ru: "День независимости", en: "Independence Day", kk: "Тәуелсіздік күні", ky: "Көз карандысыздык күнү" },
      t: { uz: "1991-yil 31-avgustda O'zbekiston davlat mustaqilligi e'lon qilindi, 1-sentabr Mustaqillik kuni deb belgilandi. Eng ulug' bayramimiz!", ru: "31 августа 1991 года провозглашена независимость; 1 сентября — День независимости.", en: "Independence was declared on 31 August 1991; 1 September is Independence Day." } },
    { id: "om", d: "10-01", dam: 1, e: "🍎", v: "gl",
      n: { uz: "O'qituvchi va murabbiylar kuni", ru: "День учителей и наставников", en: "Teachers' and Mentors' Day", kk: "Мұғалімдер мен тәлімгерлер күні", ky: "Мугалимдер жана насаатчылар күнү" },
      t: { uz: "Bilim bergan ustozlarga rahmat aytadigan kun. Kuvonch Academy barcha ustozlarni qutlaydi!", ru: "День благодарности учителям. Kuvonch Academy поздравляет всех учителей!", en: "A day to thank teachers. Kuvonch Academy congratulates every teacher!" } },
    { id: "tb", d: "10-21", s: 1989, e: "🔤", v: "nv",
      n: { uz: "O'zbek tili bayrami", ru: "Праздник узбекского языка", en: "Uzbek Language Day", kk: "Өзбек тілі мерекесі", ky: "Өзбек тили майрамы" },
      t: { uz: "1989-yil 21-oktabrda o'zbek tiliga davlat tili maqomi berilgan.", ru: "21 октября 1989 года узбекскому языку придан статус государственного.", en: "On 21 October 1989 Uzbek became the state language." } },
    { id: "db", d: "11-18", s: 1991, e: "🏳️", v: "uz",
      k: { uz: "Davlat bayrog'i kuni", ru: "День флага", en: "State Flag Day", kk: "Ту күні", ky: "Желек күнү" },
      n: { uz: "Davlat bayrog'i qabul qilingan kun", ru: "День принятия Государственного флага", en: "State Flag Day", kk: "Мемлекеттік ту қабылданған күн", ky: "Мамлекеттик желек кабыл алынган күн" },
      t: { uz: "1991-yil 18-noyabrda Davlat bayrog'i qabul qilingan: moviy — osmon va suv, oq — tinchlik, yashil — tabiat, qizil chiziqlar — hayot kuchi.", ru: "18 ноября 1991 года принят Государственный флаг.", en: "The State Flag was adopted on 18 November 1991." } },
    { id: "kn", d: "12-08", dam: 1, s: 1992, e: "📜", v: "uz",
      k: { uz: "Konstitutsiya kuni", ru: "День Конституции", en: "Constitution Day", kk: "Конституция күні", ky: "Конституция күнү" },
      n: { uz: "O'zbekiston Respublikasi Konstitutsiyasi kuni", ru: "День Конституции Республики Узбекистан", en: "Constitution Day of the Republic of Uzbekistan", kk: "Өзбекстан Республикасы Конституциясы күні", ky: "Өзбекстан Республикасынын Конституция күнү" },
      t: { uz: "Asosiy Qonunimiz — davlat va jamiyat hayotining poydevori. Inson, uning hayoti, erkinligi, sha'ni va qadr-qimmati — oliy qadriyat.", ru: "Основной закон — фундамент жизни государства и общества.", en: "The Basic Law is the foundation of the state and society." },
      f: {
        uz: ["1992-yil 8-dekabr — Oliy Kengashning XI sessiyasida qabul qilingan: muqaddima, 6 bo'lim, 26 bob, 128 modda.", "2023-yil 30-aprel — umumxalq referendumi: ishtirok 84,54 %, «ha» — 90,21 %.", "Yangi tahrir: 155 modda, normalar 275 tadan 434 taga oshdi.", "8-dekabr — dam olish kuni."],
        ru: ["8 декабря 1992 года — принята на XI сессии Верховного Совета: преамбула, 6 разделов, 26 глав, 128 статей.", "30 апреля 2023 года — всенародный референдум: явка 84,54 %, «за» — 90,21 %.", "Новая редакция: 155 статей, число норм выросло с 275 до 434.", "8 декабря — выходной день."],
        en: ["8 December 1992 — adopted at the 11th session of the Supreme Council: preamble, 6 parts, 26 chapters, 128 articles.", "30 April 2023 — national referendum: turnout 84.54 %, \"yes\" 90.21 %.", "Renewed edition: 155 articles; the number of norms rose from 275 to 434.", "8 December is a day off."]
      },
      a: "https://lex.uz/uz/docs/6445145" },
    { id: "dm", d: "12-10", s: 1992, e: "🎶", v: "uz",
      k: { uz: "Davlat madhiyasi kuni", ru: "День гимна", en: "State Anthem Day", kk: "Әнұран күні", ky: "Гимн күнү" },
      n: { uz: "Davlat madhiyasi qabul qilingan kun", ru: "День принятия Государственного гимна", en: "State Anthem Day", kk: "Мемлекеттік әнұран қабылданған күн", ky: "Мамлекеттик гимн кабыл алынган күн" },
      t: { uz: "1992-yil 10-dekabrda Davlat madhiyasi qabul qilingan: so'zi Abdulla Oripovniki, musiqasi Mutal Burhonovniki.", ru: "10 декабря 1992 года принят Государственный гимн (слова А. Арипова, музыка М. Бурханова).", en: "The State Anthem was adopted on 10 December 1992 (lyrics by Abdulla Oripov, music by Mutal Burhonov)." } },
    { id: "ya", d: "12-31", e: "🎆", v: "yy",
      n: { uz: "Yangi yil arafasi", ru: "Канун Нового года", en: "New Year's Eve", kk: "Жаңа жыл қарсаңы", ky: "Жаңы жыл алдындагы түн" },
      t: { uz: "Yilning so'nggi kuni: archa yonida yig'ilib, yangi yilni kutib olamiz!", ru: "Последний день года: встречаем Новый год у ёлки!", en: "The last day of the year: we welcome the New Year by the tree!" } }
  ];
  var BT = {
    uz: { yoy: "Kengaytirish", yig: "Qisqartirish", hol: "Bayramlar va unutilmas sanalar", today: "Bugun bayram!", greet: "Bayramingiz muborak!", soon: "Yaqinlashmoqda", inN: "{n} kun qoldi", tmr: "Ertaga", off: "dam olish kuni", approx: "taxminan", approxNote: "Hayit sanasini O'zbekiston musulmonlari idorasi e'lon qiladi; «taxminan» belgisi — astronomik hisob.", ny: "🎄 Yangi yilgacha", anniv: "{n} yilligi", read: "Konstitutsiya matni (lex.uz)", chipSoon: "{x}gacha {n} kun", dayHol: "Bu kun: {x}" },
    ru: { yoy: "Развернуть", yig: "Свернуть", hol: "Праздники и памятные даты", today: "Сегодня праздник!", greet: "С праздником!", soon: "Скоро", inN: "через {n} дн.", tmr: "Завтра", off: "выходной", approx: "примерно", approxNote: "Дату хайита объявляет Управление мусульман Узбекистана; «примерно» — по астрономическому расчёту.", ny: "🎄 До Нового года", anniv: "{n}-летие", read: "Текст Конституции (lex.uz)", chipSoon: "{x} — через {n} дн.", dayHol: "В этот день: {x}" },
    en: { yoy: "Expand", yig: "Collapse", hol: "Holidays and memorable dates", today: "Today is a holiday!", greet: "Happy holiday!", soon: "Coming up", inN: "in {n} days", tmr: "Tomorrow", off: "day off", approx: "approx.", approxNote: "Eid dates are announced by the Muslim Board of Uzbekistan; \"approx.\" is an astronomical estimate.", ny: "🎄 Until New Year", anniv: "{n} years", read: "Text of the Constitution (lex.uz)", chipSoon: "{x} in {n} days", dayHol: "On this day: {x}" },
    kk: { yoy: "Жаю", yig: "Жинау", hol: "Мерекелер мен атаулы күндер", today: "Бүгін мереке!", greet: "Мерекеңіз құтты болсын!", soon: "Жақында", inN: "{n} күн қалды", tmr: "Ертең", off: "демалыс күні", approx: "шамамен", approxNote: "Айт күнін Өзбекстан мұсылмандары басқармасы жариялайды.", ny: "🎄 Жаңа жылға дейін", anniv: "{n} жылдығы", read: "Конституция мәтіні (lex.uz)", chipSoon: "{x} — {n} күн", dayHol: "Бұл күні: {x}" },
    ky: { yoy: "Жаюу", yig: "Жыюу", hol: "Майрамдар жана эсте калуучу даталар", today: "Бүгүн майрам!", greet: "Майрамыңыз куттуу болсун!", soon: "Жакында", inN: "{n} күн калды", tmr: "Эртең", off: "дем алыш күнү", approx: "болжол менен", approxNote: "Айт күнүн Өзбекстан мусулмандар башкармасы жарыялайт.", ny: "🎄 Жаңы жылга чейин", anniv: "{n} жылдыгы", read: "Конституциянын тексти (lex.uz)", chipSoon: "{x} — {n} күн", dayHol: "Бул күнү: {x}" }
  };
  var BAYROQ = '<svg class="bg-flag" viewBox="0 0 30 20" aria-hidden="true"><rect width="30" height="20" fill="#1eb53a"/><rect width="30" height="13.7" fill="#ce1126"/><rect width="30" height="13.1" fill="#fff"/><rect width="30" height="6.9" fill="#ce1126"/><rect width="30" height="6.3" fill="#0099b5"/><circle cx="5.2" cy="3.15" r="2.2" fill="#fff"/><circle cx="6.1" cy="3.15" r="1.9" fill="#0099b5"/></svg>';
  function bE(b) { return b.e === "UZ" ? BAYROQ : b.e; }   // emoji yoki bayroq (HTML)
  function bQisqa(b, l) { return bTxt(b.k || b.n, l); }
  function bTxt(o, l) { return o ? o[l] || (l === "kk" || l === "ky" ? o.ru : null) || o.uz : ""; }
  // y yildagi sanasi (yoki null)
  function bSana(b, y) {
    var s = b.d || (b.y && b.y[y]); if (!s) return null;
    var p = s.split("-"); return new Date(y, +p[0] - 1, +p[1]);
  }
  function bKun(d) { // shu kundagi bayramlar
    return BAYRAM.filter(function (b) { var t = bSana(b, d.getFullYear()); return t && t.getMonth() === d.getMonth() && t.getDate() === d.getDate(); });
  }
  function bKeyingi(now) { // bugundan boshlab 12 oy ichidagilar, sana bo'yicha
    var y = now.getFullYear(), bugun = startOfDay(now), out = [];
    [y, y + 1].forEach(function (yy) {
      BAYRAM.forEach(function (b) {
        var t = bSana(b, yy); if (!t) return;
        var n = daysBetween(bugun, t);
        if (n >= 0 && n < 365) out.push({ b: b, t: t, n: n, tx: !!(b.tx && b.tx[yy]) });
      });
    });
    return out.sort(function (a, c) { return a.n - c.n; });
  }
  function yangiYilMavsumi(d) { var m = d.getMonth(), k = d.getDate(); return m === 11 || (m === 0 && k <= 14); }

  // 🎄 Yangi yil archasi (chiroqlari miltillaydi; harakat kamaytirilsa — jim turadi)
  var ARCHA = '<svg class="bg-archa" viewBox="0 0 120 150" role="img" aria-label="🎄">' +
    '<defs><linearGradient id="bga1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3ddc84"/><stop offset="1" stop-color="#0d7a45"/></linearGradient></defs>' +
    '<rect x="53" y="122" width="14" height="16" rx="3" fill="#7a4a24"/>' +
    '<path d="M60 22 26 64h14L18 96h18L8 128h104L84 96h18L80 64h14Z" fill="url(#bga1)"/>' +
    '<path d="M32 66c18 8 38 8 56-4M22 98c26 10 52 10 78-6M14 128" fill="none" stroke="#ffe08a" stroke-width="2" stroke-dasharray="3 5" opacity=".8"/>' +
    '<g class="bg-chiroq">' +
    '<circle cx="44" cy="70" r="4" fill="#ff5e8e"/><circle cx="64" cy="74" r="4" fill="#35f0c4"/><circle cx="82" cy="66" r="4" fill="#ffc23d"/>' +
    '<circle cx="34" cy="102" r="4.5" fill="#7c9bff"/><circle cx="56" cy="108" r="4.5" fill="#ff5e8e"/><circle cx="78" cy="104" r="4.5" fill="#ffc23d"/><circle cx="96" cy="98" r="4" fill="#35f0c4"/>' +
    '<circle cx="28" cy="124" r="4.5" fill="#ffc23d"/><circle cx="50" cy="126" r="4.5" fill="#35f0c4"/><circle cx="72" cy="126" r="4.5" fill="#7c9bff"/><circle cx="94" cy="124" r="4.5" fill="#ff5e8e"/>' +
    '<circle cx="58" cy="46" r="3.5" fill="#ffc23d"/><circle cx="48" cy="56" r="3" fill="#7c9bff"/><circle cx="70" cy="56" r="3" fill="#ff5e8e"/></g>' +
    '<path class="bg-yulduz" d="m60 4 4.4 9 9.9 1.4-7.2 7 1.7 9.8L60 26.6l-8.8 4.6 1.7-9.8-7.2-7 9.9-1.4Z" fill="#ffd34d" stroke="#fff3c4" stroke-width="1"/>' +
    '<rect x="18" y="132" width="20" height="14" rx="2" fill="#ff5e8e"/><rect x="26" y="132" width="4" height="14" fill="#ffe08a"/>' +
    '<rect x="84" y="134" width="18" height="12" rx="2" fill="#7c9bff"/><rect x="91" y="134" width="4" height="12" fill="#ffe08a"/></svg>';

  // bayram bloki: o — {b, t, n, tx}; bosh — bugungi bayram (yuqorida, kattaroq)
  function bayramHTML(o, l, bosh) {
    var T = BT[l] || BT.uz, b = o.b, y = o.t.getFullYear(), yil = b.s ? y - b.s : 0;
    var kick = o.n === 0 ? T.today : o.n === 1 ? T.tmr : T.soon + " · " + fmt(T.inN, { n: o.n });
    var f = b.f ? (b.f[l] || (l === "kk" || l === "ky" ? b.f.ru : null) || b.f.uz) : null;
    return '<div class="bg-bay v-' + b.v + (bosh ? " bosh" : "") + '">' +
      (b.v === "yy" ? ARCHA : '<span class="bg-bay-e" aria-hidden="true">' + bE(b) + "</span>") +
      '<div class="bg-bay-t"><span class="bg-kick">' + esc(kick) + "</span>" +
      "<h3>" + esc(bTxt(b.n, l)) + (yil > 0 ? ' <span class="an">🎉 ' + esc(l === "ru" ? yil + "-летие" : fmt(T.anniv, { n: yil })) + "</span>" : "") + "</h3>" +
      '<p class="bg-bay-d">' + esc(L[l].date(o.t.getDate(), L[l].mon[o.t.getMonth()], y)) + (o.tx ? " (" + esc(T.approx) + ")" : "") + (b.dam ? ' · <b class="off">' + esc(T.off) + "</b>" : "") + "</p>" +
      "<p>" + esc(bTxt(b.t, l)) + "</p>" +
      (f ? '<ul class="bg-bay-f">' + f.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>" : "") +
      (b.a ? '<a class="bg-bay-a" href="' + esc(b.a) + '" target="_blank" rel="noopener noreferrer">📖 ' + esc(T.read) + " ↗</a>" : "") +
      (o.n === 0 ? '<p class="bg-bay-g">' + esc(T.greet) + " 🎉</p>" : "") +
      "</div></div>";
  }
  // Bo'lim ochiq/yig'iq holati qurilmada saqlanadi; bosh sahifada boshida yig'iq, bugun.html'da ochiq
  var HOL_K = "ka.bayram.ochiq", holMem = null;
  function holOchiq() {
    var v = holMem; if (v == null) try { v = localStorage.getItem(HOL_K); } catch (e) {}
    return v == null ? /\/bugun(\.html)?$/.test(location.pathname) : v === "1";
  }
  function holBos(btn) {
    var card = btn.closest(".bg-hol"), on = !card.classList.contains("ochiq"), T = BT[lang()] || BT.uz;
    holMem = on ? "1" : "0"; try { localStorage.setItem(HOL_K, holMem); } catch (e) {}
    card.classList.toggle("ochiq", on); btn.setAttribute("aria-expanded", on);
    btn.querySelector(".bg-hol-s").textContent = on ? T.yig : T.yoy;
  }
  function bayramlarHTML(now, l) {
    var T = BT[l] || BT.uz, list = bKeyingi(now), bugun = list.filter(function (o) { return o.n === 0; });
    // bugun bayram bo'lmasa — 30 kun ichidagi eng yaqin bayram to'liq ko'rinadi
    var yaqin = bugun.length ? null : list.filter(function (o) { return o.n <= 30; })[0];
    var tx = list.some(function (o) { return o.tx; });
    var ochiq = holOchiq(), ol = list[0];
    return '<div class="bg-card bg-hol' + (ochiq ? " ochiq" : "") + '"><h3 class="bg-hol-h"><button type="button" class="bg-hol-b" aria-expanded="' + ochiq + '" aria-controls="bgHolIch"><span class="bg-hol-n">' + BAYROQ + ' ' + esc(T.hol) + "</span>" +
      (ol ? '<span class="bg-hol-y">' + bE(ol.b) + " " + esc(bTxt(ol.b.n, l)) + " · <b>" + esc(ol.n === 0 ? T.today : ol.n === 1 ? T.tmr : fmt(T.inN, { n: ol.n })) + "</b></span>" : "") +
      '<span class="bg-hol-t"><span class="bg-hol-s">' + esc(ochiq ? T.yig : T.yoy) + '</span><svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 6l4.5 4.5L12.5 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span></button></h3>' +
      '<div class="bg-hol-w" id="bgHolIch"><div class="bg-hol-i">' +
      (yaqin ? bayramHTML(yaqin, l, false) : "") +
      '<ol class="bg-hl">' + list.map(function (o) {
        var b = o.b;
        return '<li class="' + (o.n === 0 ? "bugun" : "") + '"><span class="dt"><b>' + o.t.getDate() + "</b>" + esc(L[l].mon[o.t.getMonth()].slice(0, 3)) + "</span>" +
          '<span class="bnm"><i aria-hidden="true">' + bE(b) + "</i>" + esc(bTxt(b.n, l)) + (o.tx ? ' <small>(' + esc(T.approx) + ")</small>" : "") + (b.dam ? ' <small class="off">' + esc(T.off) + "</small>" : "") + "</span>" +
          "<em>" + esc(o.n === 0 ? T.today : o.n === 1 ? T.tmr : fmt(T.inN, { n: o.n })) + "</em></li>";
      }).join("") + "</ol>" +
      (tx ? '<p class="bg-note">' + esc(T.approxNote) + "</p>" : "") + "</div></div></div>";
  }

  /* ---------------- Ko'rinish ---------------- */
  var CSS = [
    ".bg-chip{display:inline-flex;align-items:center;gap:10px;flex-wrap:nowrap;max-width:100%;padding:10px 16px 10px 12px;border-radius:999px;text-decoration:none;color:var(--chalk,#f3f5ff);background:rgba(16,26,58,.72);border:1px solid var(--line,#1d2850);font:500 15px/1.3 var(--body,system-ui);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);transition:border-color .2s,transform .2s}",
    ".bg-chip:hover{border-color:var(--teal,#35f0c4);transform:translateY(-2px)}",
    ".bg-chip .bg-ci{width:34px;height:34px;border-radius:11px;display:grid;place-items:center;font:800 15px/1 var(--display,system-ui);color:#060a1a;background:linear-gradient(135deg,var(--teal,#35f0c4),var(--violet,#a27bff))}",
    ".bg-chip>span:last-child{min-width:0}.bg-chip .bg-ci{flex:none}.bg-chip b{font-weight:700}.bg-chip span.dim{color:var(--haze,#93a3cc)}",
    ".bugun{max-width:1180px;margin:0 auto;padding:40px 20px 6px}",
    ".bugun h2{font:700 clamp(22px,2.6vw,30px)/1.15 var(--display,system-ui);letter-spacing:-.02em;margin:0 0 6px}",
    ".bg-grid{display:grid;grid-template-columns:minmax(0,.95fr) minmax(0,1.25fr);gap:16px}",
    ".bg-card{position:relative;border-radius:22px;padding:22px;background:linear-gradient(180deg,rgba(53,240,196,.07),rgba(12,19,48,.7) 45%),rgba(8,13,34,.8);border:1px solid var(--line,#1d2850);overflow:hidden}",
    ".bg-card.sci{background:linear-gradient(180deg,rgba(162,123,255,.09),rgba(12,19,48,.7) 45%),rgba(8,13,34,.8)}",
    ".bg-kick{display:inline-block;font:700 12px/1 var(--body,system-ui);letter-spacing:.12em;text-transform:uppercase;color:var(--teal,#35f0c4);margin-bottom:12px}",
    ".bg-date{display:flex;align-items:flex-end;gap:14px;flex-wrap:wrap}",
    ".bg-num{font:800 clamp(64px,9vw,96px)/.85 var(--display,system-ui);letter-spacing:-.05em;background:linear-gradient(160deg,#fff 30%,#b9a6ff);-webkit-background-clip:text;background-clip:text;color:transparent}",
    ".bg-my{display:flex;flex-direction:column;gap:4px;padding-bottom:4px}",
    ".bg-my b{font:700 clamp(20px,2.4vw,26px)/1.1 var(--display,system-ui);letter-spacing:-.02em}",
    ".bg-my span{color:var(--haze,#93a3cc);font-size:15px}",
    ".bg-wd{margin:14px 0 4px;font:700 20px/1.2 var(--body,system-ui);color:var(--amber,#ffc23d)}",
    ".bg-meta{display:flex;flex-wrap:wrap;gap:6px 14px;color:#c5cef0;font-size:14.5px;margin:0 0 18px}",
    ".bg-meta span::before{content:'•';margin-right:6px;color:var(--line,#3a4878)}.bg-meta span:first-child::before{content:none}",
    ".bg-left{font-size:14px;color:var(--haze,#93a3cc);margin:0 0 8px}",
    ".bg-cd{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin:0 0 10px}",
    ".bg-cd div{border-radius:14px;padding:10px 6px 8px;text-align:center;background:rgba(6,10,26,.6);border:1px solid var(--line,#1d2850)}",
    ".bg-cd b{display:block;font:700 clamp(22px,3vw,30px)/1 var(--display,system-ui);font-variant-numeric:tabular-nums;letter-spacing:-.02em}",
    ".bg-cd small{display:block;margin-top:5px;color:var(--haze,#93a3cc);font-size:12px}",
    ".bg-bar{position:relative;height:10px;border-radius:999px;background:rgba(6,10,26,.7);border:1px solid var(--line,#1d2850);overflow:hidden}",
    ".bg-bar i{position:absolute;top:0;right:auto;bottom:0;left:0;border-radius:inherit;background:linear-gradient(90deg,var(--teal,#35f0c4),var(--violet,#a27bff),var(--rose,#ff5e8e))}",
    ".bg-pct{margin:6px 0 18px;font-size:13px;color:var(--haze,#93a3cc)}",
    ".bg-eq{display:grid;grid-template-columns:auto 1fr;gap:4px 14px;align-items:center;padding:14px;border-radius:16px;background:rgba(255,194,61,.06);border:1px solid rgba(255,194,61,.28)}",
    ".bg-eq .ico{grid-row:span 3;width:52px;height:52px}",
    ".bg-eq small{color:var(--amber,#ffc23d);font-weight:700;font-size:12.5px;letter-spacing:.04em;text-transform:uppercase}",
    ".bg-eq b{font:700 16px/1.3 var(--body,system-ui)}",
    ".bg-eq span{color:#c5cef0;font-size:14px}",
    ".bg-nx{margin:10px 0 0;padding:0;list-style:none;display:grid;gap:6px;font-size:14px;color:#c5cef0}",
    ".bg-nx li{display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;border-top:1px dashed var(--line,#1d2850);padding-top:6px}",
    ".bg-nx li em{font-style:normal;color:var(--haze,#93a3cc)}",
    ".bg-note{margin:10px 0 0;color:var(--haze,#93a3cc);font-size:12.5px}",
    ".bg-head{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:12px}",
    ".bg-head h3{margin:0;font:700 19px/1.2 var(--display,system-ui);letter-spacing:-.01em}",
    ".bg-nav{display:flex;align-items:center;gap:6px}",
    ".bg-nav button{min-width:40px;height:40px;padding:0 12px;border-radius:12px;border:1px solid var(--line,#1d2850);background:#0f1834;color:var(--chalk,#f3f5ff);font:600 14px/1 var(--body,system-ui);cursor:pointer}",
    ".bg-nav button:hover{border-color:var(--violet,#a27bff)}",
    ".bg-nav button[hidden]{display:none}",
    ".bg-day{font:600 14px/1.2 var(--body,system-ui);color:var(--haze,#93a3cc);min-width:7.5em;text-align:center}",
    ".bg-tabs{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;margin:0 -4px 12px;padding:2px 4px}",
    ".bg-tabs::-webkit-scrollbar{display:none}",
    ".bg-tabs button{flex:0 0 auto;height:36px;padding:0 13px;border-radius:999px;border:1px solid var(--line,#1d2850);background:transparent;color:var(--haze,#93a3cc);font:600 13.5px/1 var(--body,system-ui);cursor:pointer}",
    ".bg-tabs button[aria-pressed=true]{color:#081019;background:linear-gradient(135deg,var(--teal,#35f0c4),var(--violet,#a27bff));border-color:transparent}",
    ".bg-tabs button .n{opacity:.7;margin-left:4px;font-weight:500}",
    ".bg-list{list-style:none;margin:0;padding:0;display:grid;gap:10px}",
    ".bg-item{--c:var(--teal,#35f0c4);display:grid;grid-template-columns:auto 1fr;gap:4px 14px;padding:14px;border-radius:16px;background:rgba(6,10,26,.55);border:1px solid var(--line,#1d2850);border-left:3px solid var(--c)}",
    ".bg-item.fiz{--c:var(--violet,#a27bff)}.bg-item.bosh{--c:var(--amber,#ffc23d)}",
    ".bg-item .yr{grid-row:span 3;align-self:start;min-width:58px;text-align:center;padding:8px 6px;border-radius:12px;background:color-mix(in srgb,var(--c) 14%,transparent);border:1px solid color-mix(in srgb,var(--c) 40%,transparent);font:700 17px/1 var(--display,system-ui);letter-spacing:-.02em}",
    ".bg-item .yr small{display:block;margin-top:5px;font:500 11px/1.2 var(--body,system-ui);color:var(--haze,#93a3cc);letter-spacing:0}",
    ".bg-item .bnm{font:700 16.5px/1.3 var(--body,system-ui)}",
    ".bg-item .bnm .an{display:inline-block;margin-left:6px;font-size:11.5px;font-weight:700;color:#1b1200;background:var(--amber,#ffc23d);border-radius:999px;padding:2px 8px;vertical-align:2px}",
    ".bg-item .rl{color:var(--c);font-size:13px;font-weight:600}",
    ".bg-item p{margin:2px 0 0;color:#c5cef0;font-size:14px;line-height:1.45}",
    ".bg-item a{color:var(--teal,#35f0c4);font-size:13px;font-weight:600;text-decoration:none;white-space:nowrap}",
    ".bg-item a:hover{text-decoration:underline}",
    ".bg-item .ju{display:block;color:var(--haze,#93a3cc);font-size:12.5px;margin-top:2px}",
    ".bg-msg{color:var(--haze,#93a3cc);padding:14px;border-radius:14px;border:1px dashed var(--line,#1d2850)}",
    ".bg-src{margin:10px 0 0;color:var(--haze,#93a3cc);font-size:12px}",
    ".bg-more{margin-top:10px;width:100%;height:42px;border-radius:12px;border:1px solid var(--line,#1d2850);background:#0f1834;color:var(--chalk,#f3f5ff);font:600 14px/1 var(--body,system-ui);cursor:pointer}",
    ".bg-more:hover{border-color:var(--teal,#35f0c4)}",
    // bayramlar
    ".bg-card.cal{position:relative}",
    ".bg-card.cal .bg-archa{position:absolute;top:14px;right:14px;width:78px;height:98px;pointer-events:none}",
    ".bg-archa{display:block;filter:drop-shadow(0 6px 18px rgba(53,240,196,.25))}",
    ".bg-chiroq circle{animation:bgMil 1.8s ease-in-out infinite}",
    ".bg-chiroq circle:nth-child(3n+1){animation-delay:.6s}.bg-chiroq circle:nth-child(3n+2){animation-delay:1.2s}",
    ".bg-yulduz{transform-origin:60px 18px;animation:bgYul 2.6s ease-in-out infinite}",
    "@keyframes bgMil{0%,100%{opacity:1}50%{opacity:.3}}",
    "@keyframes bgYul{0%,100%{transform:scale(1);filter:drop-shadow(0 0 2px #ffd34d)}50%{transform:scale(1.12);filter:drop-shadow(0 0 8px #ffd34d)}}",
    "@media (prefers-reduced-motion:reduce){.bg-chiroq circle,.bg-yulduz{animation:none}}",
    ".bg-bays{display:grid;gap:14px;margin:0 0 18px}",
    ".bg-bay{--bc:var(--teal,#35f0c4);position:relative;display:grid;grid-template-columns:auto 1fr;gap:6px 20px;align-items:start;padding:20px 20px 20px 26px;border-radius:20px;border:1px solid color-mix(in srgb,var(--bc) 40%,var(--line,#1d2850));background:linear-gradient(135deg,color-mix(in srgb,var(--bc) 16%,transparent),rgba(6,10,26,.6) 55%);overflow:hidden;text-align:left}",
    ".bg-bay::before{content:'';position:absolute;left:0;top:0;bottom:0;width:6px;background:var(--bc)}",
    ".bg-bay.v-uz{--bc:#0099b5}.bg-bay.v-uz::before{background:linear-gradient(#0099b5 0 31%,#ce1126 31% 34%,#fff 34% 66%,#ce1126 66% 69%,#1eb53a 69%)}",
    ".bg-bay.v-yy{--bc:#ff5e8e}.bg-bay.v-yy::before{background:repeating-linear-gradient(#ff5e8e 0 10px,#fff 10px 20px,#1eb53a 20px 30px)}",
    ".bg-bay.v-hy{--bc:#ffc23d}.bg-bay.v-nv{--bc:#3ddc84}.bg-bay.v-gl{--bc:#ff7ab6}.bg-bay.v-vt{--bc:#9fb0d8}",
    ".bg-bay.bosh{padding:26px 26px 26px 32px;box-shadow:0 18px 50px color-mix(in srgb,var(--bc) 22%,transparent)}",
    ".bg-bay-e{font-size:48px;line-height:1;filter:drop-shadow(0 6px 14px rgba(0,0,0,.35))}",
    ".bg-bay.bosh .bg-bay-e{font-size:64px}",
    ".bg-bay .bg-archa{width:96px;height:120px}",
    ".bg-bay .bg-kick{color:var(--bc)}",
    ".bg-bay h3{margin:4px 0 6px;font:700 22px/1.25 var(--display,system-ui);letter-spacing:-.01em;color:var(--chalk,#f3f5ff)}",
    ".bg-bay.bosh h3{font-size:clamp(24px,3.2vw,32px)}",
    ".bg-bay h3 .an{display:inline-block;margin-left:6px;font:700 12.5px/1 var(--body,system-ui);color:#1b1200;background:var(--amber,#ffc23d);border-radius:999px;padding:5px 10px;vertical-align:4px}",
    ".bg-bay p{margin:0;color:#c5cef0;font-size:15px;line-height:1.55}",
    ".bg-bay p.bg-bay-d{margin:0 0 8px;color:var(--haze,#93a3cc);font-size:14px}",
    ".bg-bay .off,.bg-hl .off{color:var(--teal,#35f0c4);font-weight:700}",
    ".bg-bay-f{margin:12px 0 0;padding:0;list-style:none;display:grid;gap:7px;color:#dfe5ff;font-size:14.5px;line-height:1.5}",
    ".bg-bay-f li{position:relative;padding-left:20px}.bg-bay-f li::before{content:'';position:absolute;left:4px;top:.6em;width:7px;height:7px;border-radius:50%;background:var(--bc)}",
    ".bg-bay-a{display:inline-block;margin-top:14px;padding:10px 15px;border-radius:12px;background:color-mix(in srgb,var(--bc) 16%,transparent);border:1px solid color-mix(in srgb,var(--bc) 55%,transparent);color:var(--chalk,#f3f5ff);font:700 14px/1.2 var(--body,system-ui);text-decoration:none}",
    ".bg-bay-a:hover{background:color-mix(in srgb,var(--bc) 28%,transparent)}",
    ".bg-bay p.bg-bay-g{margin-top:12px;font:700 19px/1.3 var(--display,system-ui);color:var(--amber,#ffc23d)}",
    ".bg-dhol{margin:0 0 12px;padding:10px 14px;border-radius:14px;background:rgba(255,194,61,.08);border:1px solid rgba(255,194,61,.35);color:var(--amber,#ffc23d);font-weight:700;font-size:14.5px}",
    ".bg-dhol[hidden]{display:none}",
    ".bg-card.bg-hol{margin-top:18px;padding:0}",
    ".bg-hol-h{margin:0;font:inherit}",
    ".bg-hol-b{display:grid;grid-template-columns:1fr auto;align-items:center;gap:6px 16px;width:100%;min-height:64px;padding:18px 22px;border:0;background:none;color:var(--chalk,#f3f5ff);text-align:left;cursor:pointer}",
    ".bg-hol-b:hover .bg-hol-t{border-color:var(--teal,#35f0c4)}.bg-hol-b:focus-visible{outline:2px solid var(--teal,#35f0c4);outline-offset:-4px;border-radius:20px}",
    ".bg-hol-n{font:700 19px/1.25 var(--display,system-ui);letter-spacing:-.01em}",
    ".bg-hol-y{grid-column:1;color:#c5cef0;font:500 14.5px/1.4 var(--body,system-ui)}.bg-hol-y b{color:var(--amber,#ffc23d)}",
    ".bg-hol-t{grid-column:2;grid-row:1/span 2;display:inline-flex;align-items:center;gap:7px;min-height:40px;padding:0 14px;border-radius:12px;border:1px solid var(--line,#1d2850);background:#0f1834;font:600 14px/1 var(--body,system-ui);transition:border-color .2s}",
    ".bg-hol-t svg{transition:transform .45s cubic-bezier(.16,1,.3,1)}.bg-hol.ochiq .bg-hol-t svg{transform:rotate(180deg)}",
    ".bg-hol-w{display:grid;grid-template-rows:0fr;visibility:hidden;opacity:0;transition:grid-template-rows .55s cubic-bezier(.16,1,.3,1),opacity .35s,visibility 0s .55s}",
    ".bg-hol.ochiq .bg-hol-w{grid-template-rows:1fr;visibility:visible;opacity:1;transition:grid-template-rows .55s cubic-bezier(.16,1,.3,1),opacity .45s .08s,visibility 0s}",
    ".bg-hol-i{min-height:0;overflow:hidden;padding:0 22px}.bg-hol-i>:last-child{margin-bottom:22px}",
    "@media (max-width:560px){.bg-hol-b{padding:16px}.bg-hol-s{display:none}.bg-hol-t{padding:0;width:40px;justify-content:center}.bg-hol-i{padding:0 16px}}",
    "@media (prefers-reduced-motion:reduce){.bg-hol-w,.bg-hol.ochiq .bg-hol-w,.bg-hol-t svg{transition:none}}",
    ".bg-flag{display:inline-block;width:1.35em;height:.9em;vertical-align:-.08em;border-radius:2px;box-shadow:0 0 0 1px rgba(255,255,255,.25)}",
    ".bg-bay-e .bg-flag{width:1.2em;height:.8em}",
    ".bg-hol .bg-bay{margin-bottom:14px}",
    ".bg-hl{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(min(380px,100%),1fr));gap:8px}",
    ".bg-hl li{display:grid;grid-template-columns:auto 1fr auto;align-items:center;gap:6px 14px;padding:10px 14px;border-radius:14px;background:rgba(6,10,26,.55);border:1px solid var(--line,#1d2850)}",
    ".bg-hl li.bugun{border-color:var(--amber,#ffc23d);background:rgba(255,194,61,.08)}",
    ".bg-hl .dt{min-width:46px;text-align:center;color:var(--haze,#93a3cc);font-size:11.5px;text-transform:uppercase;letter-spacing:.04em}",
    ".bg-hl .dt b{display:block;font:700 20px/1.05 var(--display,system-ui);color:var(--chalk,#f3f5ff);letter-spacing:-.02em}",
    ".bg-hl .bnm{font-weight:600;font-size:15px;line-height:1.35}",
    ".bg-hl .bnm i{font-style:normal;margin-right:7px}",
    ".bg-hl small{font-size:12px;font-weight:600;color:var(--haze,#93a3cc)}",
    ".bg-hl em{font-style:normal;color:var(--haze,#93a3cc);font-size:13px;white-space:nowrap}",
    "@media (max-width:980px){.bg-grid{grid-template-columns:1fr}}",
    "@media (max-width:560px){.bugun{padding:30px 16px 4px}.bg-card{padding:16px;border-radius:18px}.bg-cd{gap:6px}.bg-cd div{padding:9px 2px 7px}.bg-item{padding:12px;gap:4px 10px}.bg-item .yr{min-width:50px;font-size:15px}.bg-chip{font-size:14px}" +
      ".bg-card.cal .bg-archa{width:58px;height:74px;top:12px;right:12px}.bg-bay,.bg-bay.bosh{grid-template-columns:1fr;padding:18px 16px 18px 22px;gap:4px}.bg-bay-e,.bg-bay.bosh .bg-bay-e{font-size:42px}.bg-bay .bg-archa{width:70px;height:88px}.bg-bay h3{font-size:19px}" +
      ".bg-hl li{grid-template-columns:auto 1fr;padding:10px 12px}.bg-hl em{grid-column:2}}"
  ].join("\n");

  // Tengkunlik belgisi: yarmi yorug', yarmi qorong'i doira
  var EQ_SVG = '<svg class="ico" viewBox="0 0 52 52" aria-hidden="true"><defs><linearGradient id="bgq" x1="0" x2="1"><stop offset=".5" stop-color="#ffc23d"/><stop offset=".5" stop-color="#1d2850"/></linearGradient></defs><circle cx="26" cy="26" r="17" fill="url(#bgq)" stroke="#ffc23d" stroke-width="2"/><g stroke="#ffc23d" stroke-width="2.4" stroke-linecap="round"><path d="M26 2v5M26 45v5M2 26h5M45 26h5M9 9l3.5 3.5M39.5 39.5L43 43M9 43l3.5-3.5M39.5 12.5L43 9"/></g></svg>';

  document.addEventListener("click", function (e) { var b = e.target.closest && e.target.closest(".bg-hol-b"); if (b) holBos(b); });

  var root, chip, state = { off: 0, tab: "all", all: false, data: {}, tick: null };

  function render() {
    var l = lang(), T = L[l], now = nowD(), y = now.getFullYear();
    var doy = dayOfYear(now), len = (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0 ? 366 : 365;
    var mon = T.mon[now.getMonth()], wd = T.wd[now.getDay()];
    var left = Math.ceil((new Date(y + 1, 0, 1) - startOfDay(now)) / 864e5) - 1;

    var BTl = BT[l] || BT.uz, bayKun = bKun(now), bayList = bKeyingi(now);
    var bayYaqin = bayList.filter(function (o) { return o.n >= 1 && o.n <= 7; })[0];
    if (chip) {
      var dim = bayKun.length ? "🎉 " + bayKun.map(function (b) { return bQisqa(b, l); }).join(", ")
        : bayYaqin ? (bayYaqin.b.e === "UZ" ? "🎉" : bayYaqin.b.e) + " " + fmt(BTl.chipSoon, { x: bQisqa(bayYaqin.b, l), n: bayYaqin.n })
        : fmt(T.chipLeft, { n: left });
      chip.innerHTML = '<span class="bg-ci" aria-hidden="true">' + now.getDate() + '</span><span><b>' + esc(wd) + "</b>, " + esc(T.date(now.getDate(), mon)) + ' <span class="dim">· ' + esc(dim) + "</span></span>";
      chip.setAttribute("aria-label", T.today + ": " + wd + ", " + T.date(now.getDate(), mon, y));
    }
    if (!root) return;

    // tengkunliklar
    var ss = seasons(now), lastEq = null, nextEq = null, nextAny = null;
    ss.forEach(function (s) {
      if (s.t <= now && (s.k === 0 || s.k === 2)) lastEq = s;
      if (s.t > now && !nextEq && (s.k === 0 || s.k === 2)) nextEq = s;
      if (s.t > now && !nextAny) nextAny = s;
    });
    function when(t) { return T.date(t.getDate(), T.mon[t.getMonth()], t.getFullYear()) + ", " + ("0" + t.getHours()).slice(-2) + ":" + ("0" + t.getMinutes()).slice(-2); }
    function rel(t) { var d = daysBetween(now, t); return d === 0 ? T.todayEv : d < 0 ? fmt(T.ago, { n: -d }) : fmt(T.inN, { n: d }); }
    var nx = [nextAny];
    if (nextEq && nextEq !== nextAny) nx.push(nextEq);

    var h = (bayKun.length ? '<div class="bg-bays">' + bayKun.map(function (b) {
        return bayramHTML({ b: b, t: startOfDay(now), n: 0, tx: !!(b.tx && b.tx[y]) }, l, true);
      }).join("") + "</div>" : "") +
      '<div class="bg-grid">' +
      '<div class="bg-card cal' + (yangiYilMavsumi(now) ? " ny" : "") + '">' +
      (yangiYilMavsumi(now) ? ARCHA : "") +
      '<span class="bg-kick">' + esc(T.today) + "</span>" +
      '<div class="bg-date"><span class="bg-num">' + now.getDate() + '</span><span class="bg-my"><b>' + esc(l === "uz" ? mon.charAt(0).toUpperCase() + mon.slice(1) : mon) + "</b><span>" + y + "</span></span></div>" +
      '<div class="bg-wd">' + esc(wd) + "</div>" +
      '<p class="bg-meta"><span>' + esc(fmt(T.doy, { n: doy })) + " / " + len + "</span><span>" + esc(fmt(T.week, { n: isoWeek(now) })) + "</span></p>" +
      '<p class="bg-left">' + esc(now.getMonth() === 11 ? BTl.ny : T.left) + ":</p>" +
      '<div class="bg-cd" id="bg-cd" aria-live="off"></div>' +
      '<div class="bg-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" id="bg-bar"><i></i></div><p class="bg-pct" id="bg-pct"></p>' +
      (lastEq ? '<div class="bg-eq">' + EQ_SVG + "<small>" + esc(T.lastEq) + "</small><b>" + esc(T.ev[lastEq.k]) + " — " + esc(when(lastEq.t)) + "</b><span>" + esc(rel(lastEq.t)) + "</span></div>" : "") +
      '<ul class="bg-nx">' + nx.map(function (s) { return "<li><span>" + esc(T.next) + ": <b>" + esc(T.ev[s.k]) + "</b></span><em>" + esc(when(s.t)) + " · " + esc(rel(s.t)) + "</em></li>"; }).join("") + "</ul>" +
      '<p class="bg-note">' + esc(T.eqNote) + "</p>" +
      "</div>" +
      '<div class="bg-card sci"><div class="bg-head"><h3>' + esc(T.sci) + '</h3><div class="bg-nav"><button type="button" data-d="-1" aria-label="' + esc(T.prev) + '">‹</button><span class="bg-day" id="bg-day"></span><button type="button" data-d="1" aria-label="' + esc(T.nextDay) + '">›</button><button type="button" data-d="0" id="bg-back" title="' + esc(T.back) + '" hidden>↺</button></div></div>' +
      '<p class="bg-dhol" id="bg-dhol" hidden></p><div class="bg-tabs" role="group" id="bg-tabs"></div><div id="bg-sci"></div><p class="bg-src">' + esc(T.src) + "</p></div>" +
      "</div>" + bayramlarHTML(now, l);
    root.innerHTML = h;
    root.querySelectorAll(".bg-nav button").forEach(function (b) {
      b.addEventListener("click", function () { var d = +b.getAttribute("data-d"); state.off = d === 0 ? 0 : state.off + d; state.all = false; sci(); });
    });
    tick();
    sci();
  }

  function tick() {
    var cd = document.getElementById("bg-cd"); if (!cd) return;
    var l = lang(), T = L[l], now = nowD(), y = now.getFullYear();
    var start = new Date(y, 0, 1), end = new Date(y + 1, 0, 1), ms = end - now;
    var p = (now - start) / (end - start) * 100;
    if (ms <= 1000) { cd.innerHTML = '<div style="grid-column:1/-1"><b>' + esc(T.newYear) + "</b></div>"; return; }
    var s = Math.floor(ms / 1000), d = Math.floor(s / 86400); s -= d * 86400;
    var hh = Math.floor(s / 3600); s -= hh * 3600; var mm = Math.floor(s / 60); s -= mm * 60;
    var v = [d, hh, mm, s];
    cd.innerHTML = v.map(function (x, i) { return "<div><b>" + (i ? ("0" + x).slice(-2) : x) + "</b><small>" + esc(T.u[i]) + "</small></div>"; }).join("");
    var bar = document.getElementById("bg-bar"); if (bar) { bar.firstChild.style.width = p.toFixed(2) + "%"; bar.setAttribute("aria-valuenow", p.toFixed(1)); }
    var pc = document.getElementById("bg-pct"); if (pc) pc.textContent = fmt(T.passed, { p: p.toFixed(1).replace(".", l === "en" ? "." : ",") });
  }

  /* ---------------- Olimlar ---------------- */
  var CAT = { all: 0, mat: 1, fiz: 2, bosh: 3 };
  // Bir olim bir nechta bo'limda bo'lishi mumkin (masalan, Nyuton — ham matematik, ham fizik)
  function inCat(p, c) {
    var f = p.f || [], m = f.indexOf("mat") >= 0 || f.indexOf("sta") >= 0, z = f.indexOf("fiz") >= 0;
    return c === "mat" ? m : c === "fiz" ? z : !m && !z;
  }
  function shownDate() { var d = nowD(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + state.off); return d; }
  function load(mm) {
    if (state.data[mm]) return state.data[mm];
    state.data[mm] = fetch("olimlar/" + mm + ".json", { cache: "default" }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); });
    state.data[mm].catch(function () { delete state.data[mm]; });
    return state.data[mm];
  }
  function sci() {
    var box = document.getElementById("bg-sci"); if (!box) return;
    var l = lang(), T = L[l], d = shownDate(), mm = ("0" + (d.getMonth() + 1)).slice(-2), key = mm + "-" + ("0" + d.getDate()).slice(-2);
    var dl = document.getElementById("bg-day"); if (dl) dl.textContent = state.off === 0 ? T.today : T.date(d.getDate(), T.mon[d.getMonth()]);
    var back = document.getElementById("bg-back"); if (back) back.hidden = state.off === 0;
    var dh = document.getElementById("bg-dhol"), hb = bKun(d);
    if (dh) { dh.hidden = !hb.length; dh.textContent = hb.length ? hb.map(function (b) { return b.e === "UZ" ? "🎉" : b.e; }).join(" ") + " " + fmt((BT[l] || BT.uz).dayHol, { x: hb.map(function (b) { return bTxt(b.n, l); }).join(", ") }) : ""; }
    load(mm).then(function (data) {
      if (shownDate().getMonth() !== d.getMonth() || shownDate().getDate() !== d.getDate()) return;   // foydalanuvchi boshqa kunga o'tib bo'lgan
      var list = (data[key] || []).slice();
      var cnt = { all: list.length, mat: 0, fiz: 0, bosh: 0 };
      list.forEach(function (p) { ["mat", "fiz", "bosh"].forEach(function (c) { if (inCat(p, c)) cnt[c]++; }); });
      var tabs = document.getElementById("bg-tabs");
      if (tabs) {
        tabs.innerHTML = ["all", "mat", "fiz", "bosh"].map(function (c) { return '<button type="button" data-c="' + c + '" aria-pressed="' + (state.tab === c) + '">' + esc(T.tabs[CAT[c]]) + '<span class="n">' + cnt[c] + "</span></button>"; }).join("");
        tabs.querySelectorAll("button").forEach(function (b) { b.addEventListener("click", function () { state.tab = b.getAttribute("data-c"); state.all = false; sci(); }); });
      }
      var items = list.filter(function (p) { return state.tab === "all" || inCat(p, state.tab); });
      if (!items.length) { box.innerHTML = '<p class="bg-msg">' + esc(T.empty) + "</p>"; return; }
      var LIM = 6, more = items.length > LIM && !state.all;
      var yNow = nowD().getFullYear();
      box.innerHTML = '<ol class="bg-list">' + items.slice(0, more ? LIM : items.length).map(function (p) {
        var ago = yNow - p.y, an = ago > 0 && ago % 25 === 0;
        var name = l === "uz" ? p.n : l === "en" ? (p.e || p.n) : (p.r || p.n);
        var roles = (p.f || [p.c === "bosh" ? "olim" : p.c]).map(function (r) { return T.role[r] || r; }).join(", ");
        var desc = l === "uz" ? p.t : l === "en" ? p.d : "";
        var agoTxt = l === "ru" ? ruYears(ago) + " назад" : fmt(T.yearsAgo, { n: ago });
        var url = l === "uz" ? (p.wu || p.we) : l === "ru" ? (p.wr || p.we) : p.we;
        return '<li class="bg-item ' + esc(p.c) + '"><span class="yr">' + p.y + "<small>" + (p.dy ? "– " + p.dy : "") + "</small></span>" +
          '<span class="bnm">' + esc(name) + (an ? '<span class="an">🎉 ' + esc(l === "ru" ? ago + "-летие" : fmt(T.anniv, { n: ago })) + "</span>" : "") + "</span>" +
          '<span class="rl">' + esc(roles) + " · " + esc(agoTxt) + "</span>" +
          "<p>" + (desc ? esc(desc) + " " : "") + (url ? '<a href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">' + esc(T.more) + " ↗</a>" : "") +
          (p.j && l === "uz" ? '<span class="ju">' + esc(p.j) + "</span>" : "") + "</p></li>";
      }).join("") + "</ol>" + (more ? '<button type="button" class="bg-more" id="bg-more">+ ' + (items.length - LIM) + "</button>" : "");
      var mb = document.getElementById("bg-more"); if (mb) mb.addEventListener("click", function () { state.all = true; sci(); });
    }).catch(function () { box.innerHTML = '<p class="bg-msg">' + esc(T.loadErr) + "</p>"; });
  }

  function init() {
    root = document.getElementById("bugun"); chip = document.getElementById("bugun-chip");
    if (!root && !chip) return;
    if (!document.getElementById("ka-bugun-css")) { var st = document.createElement("style"); st.id = "ka-bugun-css"; st.textContent = CSS; document.head.appendChild(st); }
    render();
    var day = nowD().getDate();
    state.tick = setInterval(function () {
      if (document.hidden) return;
      if (nowD().getDate() !== day) { day = nowD().getDate(); state.off = 0; render(); return; }   // yarim tunda yangi kun
      tick();
    }, 1000);
    window.addEventListener("ka-til", function () { render(); });
  }
  window.kaBugun = { season: season, render: render };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
