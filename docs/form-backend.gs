/**
 * OPEN HOMES — Enquiry form backend
 * Paste this into Google Apps Script (Extensions → Apps Script) on your enquiry sheet.
 * Setup instructions: docs/form-setup.md
 */

// ── SETTINGS ────────────────────────────────────────────────
var SHEET_NAME   = 'Enquiries';
var NOTIFY_EMAIL = '';   // e.g. 'hello@openhomes.co.in' — leave '' for no email alert
var DRIVE_FOLDER = 'Open Homes — Floor Plans';
// ────────────────────────────────────────────────────────────

var COLUMNS = [
  'Received',
  'Name',
  'Phone',
  'Email',
  'Location',
  'Property type',
  'Area',
  'New or renovation',
  'Start date',
  'Budget',
  'Package',
  'Reference URL',
  'Floor plan',
  'Preferred contact',
  'Message',
  'Submitted from'
];

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);

    var d = JSON.parse(e.postData.contents);
    var sheet = getSheet_();

    var fileUrl = '';
    if (d.fileData && d.fileName) {
      fileUrl = saveFile_(d.fileData, d.fileName, d.fileType, d.name);
    }

    sheet.appendRow([
      new Date(),
      d.name || '',
      d.phone ? "'" + d.phone : '',
      d.email || '',
      d.location || '',
      d.propertyType || '',
      d.area || '',
      d.nature || '',
      d.startDate || '',
      d.budget || '',
      d.package || '',
      d.referenceUrl || '',
      fileUrl,
      d.contactPreference || '',
      d.message || '',
      d.page || ''
    ]);

    if (NOTIFY_EMAIL) notify_(d, fileUrl);

    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  } finally {
    try { lock.releaseLock(); } catch (ignore) {}
  }
}

function doGet() {
  return json_({ ok: true, message: 'Open Homes enquiry endpoint is live.' });
}

function getSheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) sheet = ss.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(COLUMNS);
    sheet.getRange(1, 1, 1, COLUMNS.length)
         .setFontWeight('bold')
         .setBackground('#1B1D19')
         .setFontColor('#F6F4EF');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function saveFile_(base64, name, type, who) {
  var folders = DriveApp.getFoldersByName(DRIVE_FOLDER);
  var folder = folders.hasNext() ? folders.next() : DriveApp.createFolder(DRIVE_FOLDER);
  var stamp = Utilities.formatDate(new Date(), 'Asia/Kolkata', 'yyyy-MM-dd');
  var safe = (who || 'enquiry').replace(/[^\w\s-]/g, '').trim().replace(/\s+/g, '-');
  var blob = Utilities.newBlob(
    Utilities.base64Decode(base64),
    type || 'application/octet-stream',
    stamp + '_' + safe + '_' + name
  );
  return folder.createFile(blob).getUrl();
}

function notify_(d, fileUrl) {
  var lines = [
    'Name: '     + (d.name || '—'),
    'Phone: '    + (d.phone || '—'),
    'Email: '    + (d.email || '—'),
    'Location: ' + (d.location || '—'),
    'Property: ' + (d.propertyType || '—') + '  ·  Area: ' + (d.area || '—'),
    'Nature: '   + (d.nature || '—'),
    'Start: '    + (d.startDate || '—'),
    'Budget: '   + (d.budget || '—'),
    'Package: '  + (d.package || '—'),
    'Prefers: '  + (d.contactPreference || '—'),
    'Reference: '+ (d.referenceUrl || '—'),
    'Floor plan: ' + (fileUrl || '—'),
    '',
    'Message:',
    d.message || '—'
  ];
  MailApp.sendEmail({
    to: NOTIFY_EMAIL,
    subject: 'New enquiry — ' + (d.name || 'Website') + (d.propertyType ? ' (' + d.propertyType + ')' : ''),
    body: lines.join('\n'),
    replyTo: d.email || undefined
  });
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
