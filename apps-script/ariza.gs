// Kuvonch Academy: ariza.html dan kelgan arizalar. Alohida Apps Script loyihasi, alohida yopiq jadval.
// O'rnatish: sozla() ni bir marta ishga tushiring, so'ng Web app: Execute as Me, Access Anyone.
var XIZMAT = { sayt: 'Shaxsiy sayt', pro: "O'qituvchi Pro", markaz: 'Maktab yoki markaz', klass: 'AI master-klass' };
var USTUN = ['Vaqt', 'Holat', 'Xizmat', 'Ism va familiya', 'Telefon', 'Fan va ish joyi', 'Manba', 'ID'];

function sozla() {
  var p = PropertiesService.getScriptProperties();
  if (!p.getProperty('SHEET')) {
    var ss = SpreadsheetApp.create('Kuvonch Academy arizalar'), sh = ss.getSheets()[0];
    sh.setName('Arizalar'); sh.appendRow(USTUN); sh.setFrozenRows(1);
    sh.getRange('C:H').setNumberFormat('@'); sh.getRange('1:1').setFontWeight('bold');
    sh.getRange('B2:B1000').setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(['Yangi', "Bog'lanildi", 'Kelishildi', "To'ladi", 'Rad etdi']).build());
    p.setProperty('SHEET', ss.getId());
  }
  p.setProperty('POCHTA', Session.getEffectiveUser().getEmail());
  Logger.log(SpreadsheetApp.openById(p.getProperty('SHEET')).getUrl());
}

function matn(v, n) { return String(v == null ? '' : v).replace(/\u0000/g, '').trim().slice(0, n); }
function xavfsiz(v) { return /^[=+\-@\t\r]/.test(v) ? "'" + v : v; }
function javob(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function doGet() { return javob({ ok: true, xizmat: 'ariza' }); }

function doPost(e) {
  try {
    var raw = (e && e.postData && e.postData.contents) || '';
    if (raw.length > 5000) return javob({ ok: false });
    var d = JSON.parse(raw);
    if (d.veb) return javob({ ok: true }); // spam-bot tuzog'i
    var a = { x: XIZMAT.hasOwnProperty(d.xizmat) ? XIZMAT[d.xizmat] : '', ism: matn(d.ism, 80), tel: matn(d.telefon, 16), fan: matn(d.fan, 140), manba: matn(d.manba, 30), id: matn(d.id, 30) };
    if (!a.x || !a.ism || !a.id || d.rozi !== true || !/^\+\d{10,15}$/.test(a.tel)) return javob({ ok: false });
    var p = PropertiesService.getScriptProperties(), c = CacheService.getScriptCache(), lock = LockService.getScriptLock();
    lock.waitLock(15000);
    try {
      if (c.get('id:' + a.id)) return javob({ ok: true }); // ikki marta bosilgan
      var n = Number(c.get('soat') || 0);
      if (n >= 60) return javob({ ok: false });
      SpreadsheetApp.openById(p.getProperty('SHEET')).getSheetByName('Arizalar')
        .appendRow([new Date(), 'Yangi'].concat([a.x, a.ism, a.tel, a.fan, a.manba, a.id].map(xavfsiz)));
      c.put('id:' + a.id, '1', 21600); c.put('soat', String(n + 1), 3600);
    } finally { lock.releaseLock(); }
    try {
      MailApp.sendEmail(p.getProperty('POCHTA'), 'Yangi ariza: ' + a.x, a.ism + '\n' + a.tel + '\nFan va ish joyi: ' + a.fan + '\nManba: ' + a.manba);
    } catch (x) {}
    return javob({ ok: true });
  } catch (err) { return javob({ ok: false }); }
}
