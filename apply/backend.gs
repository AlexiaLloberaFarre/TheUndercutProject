// Receives the applications from /apply/ and saves them in a private Google Sheet.
// 1. script.google.com > New project > paste this file > Save.
// 2. Run "preparar" once and accept the permissions.
// 3. Deploy > New deployment > Web app. Execute as: Me. Who has access: Anyone.
// 4. Copy the web app URL into CONFIG.endpoint in apply/index.html.
var ABRE = '2027-01-19T13:00:00+01:00';
var CIERRA = '2027-01-26T00:05:00+01:00'; // five minutes of grace for forms already being sent

function preparar() {
  var p = PropertiesService.getScriptProperties();
  if (p.getProperty('HOJA')) { Logger.log('Already created: ' + SpreadsheetApp.openById(p.getProperty('HOJA')).getUrl()); return; }
  var s = SpreadsheetApp.create('Candidaturas becas 2027');
  s.getSheets()[0].setName('Candidaturas').appendRow(['Fecha', 'Nombre', 'Apellidos', 'Email', 'País', '¿Qué la frena?', '¿Qué quiere en 2027?', 'Newsletter', 'Idioma']);
  p.setProperty('HOJA', s.getId());
  Logger.log('Sheet: ' + s.getUrl());
}

// Opening the web app URL in a browser says whether it is ready.
function doGet() {
  var ok = !!PropertiesService.getScriptProperties().getProperty('HOJA');
  return ContentService.createTextOutput(ok ? 'Conectado. Ya puede recibir candidaturas.' : 'Falta ejecutar la función "preparar".');
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    var d = JSON.parse(e.postData.contents);
    if (d.web) return out({ok: true}); // a robot filled in the hidden field
    var now = new Date();
    if (now > new Date(CIERRA)) return out({ok: false, closed: true});
    if (now < new Date(ABRE) && !/\+test@/.test(d.email || '')) return out({ok: false});
    var need = ['first', 'last', 'email', 'country', 'held', 'goal'];
    for (var i = 0; i < need.length; i++) if (!String(d[need[i]] || '').trim()) return out({ok: false});
    if (d.adult !== true || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(d.email).trim())) return out({ok: false});
    lock.waitLock(20000);
    SpreadsheetApp.openById(PropertiesService.getScriptProperties().getProperty('HOJA')).getSheetByName('Candidaturas')
      .appendRow([now, clean(d.first), clean(d.last), clean(d.email), clean(d.country), clean(d.held), clean(d.goal), d.news === true ? 'Sí' : 'No', d.lang === 'es' ? 'es' : 'en']);
    return out({ok: true});
  } catch (x) {
    return out({ok: false});
  } finally {
    lock.releaseLock();
  }
}

// Limits the length and stops text that starts like a formula from running in the sheet.
function clean(v) { v = String(v).trim().slice(0, 1500); return /^[=+\-@]/.test(v) ? "'" + v : v; }
function out(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
