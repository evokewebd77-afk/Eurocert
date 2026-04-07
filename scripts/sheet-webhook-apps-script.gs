/**
 * Copy into Google Apps Script (Code.gs), bind to the same spreadsheet as FormData.
 * Critical: read payload from e.postData.contents — e.parameter.payload is truncated for large bodies (attachments).
 */

function extractPayloadJsonString_(e) {
  try {
    if (e.postData && e.postData.contents) {
      var type = (e.postData.type || '').toLowerCase();
      if (type.indexOf('application/x-www-form-urlencoded') !== -1) {
        var contents = e.postData.contents;
        var key = 'payload=';
        if (contents.indexOf(key) === 0) {
          return decodeURIComponent(contents.substring(key.length).replace(/\+/g, ' '));
        }
        var idx = contents.indexOf(key);
        if (idx !== -1) {
          return decodeURIComponent(contents.substring(idx + key.length).replace(/\+/g, ' '));
        }
      }
    }
    if (e.parameter && e.parameter.payload) {
      return e.parameter.payload;
    }
  } catch (err) { /* fallthrough */ }
  return '{}';
}

function doGet() {
  return ContentService.createTextOutput('Eurocert form webhook OK (POST only for submissions).')
    .setMimeType(ContentService.MimeType.TEXT);
}

function doPost(e) {
  // MailApp accepts multiple recipients as one comma-separated string (no spaces after commas).
  var NOTIFY_EMAIL = 'aditimehra0298@gmail.com,damnart.seo@gmail.com';

  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName('FormData') || ss.insertSheet('FormData');

  var raw = extractPayloadJsonString_(e);
  var body;
  try {
    body = JSON.parse(raw);
  } catch (err) {
    body = { parseError: String(err), rawSnippet: String(raw).substring(0, 500) };
  }

  var attachmentLink = '';
  if (body.attachmentUrl && String(body.attachmentUrl).indexOf('data:') === 0) {
    var str = String(body.attachmentUrl);
    var m = str.match(/^data:([^;]+);base64,(.+)$/);
    if (m) {
      var mimeType = m[1];
      var b64 = m[2];
      var bytes = Utilities.base64Decode(b64);
      var blob = Utilities.newBlob(bytes, mimeType, body.attachmentName || 'attachment');
      var file = DriveApp.createFile(blob);
      file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
      attachmentLink = file.getUrl();
    }
  }

  delete body.attachmentUrl;
  body.attachmentLink = attachmentLink;
  body.timestamp = new Date().toISOString();

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(Object.keys(body));
  }

  var headerRow = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
  var missing = Object.keys(body).filter(function (k) {
    return headerRow.indexOf(k) === -1;
  });
  if (missing.length) {
    sheet.getRange(1, headerRow.length + 1, 1, missing.length).setValues([missing]);
  }

  var finalHeaders = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
  sheet.appendRow(finalHeaders.map(function (h) {
    var v = body[h];
    return v !== undefined && v !== null ? v : '';
  }));

  try {
    var formLabel = body.formName || 'Form';
    var subject = '[Eurocert] ' + formLabel + ' — ' + (body.name || body.email || body.phone || 'submission');
    var lines = [];
    for (var i = 0; i < finalHeaders.length; i++) {
      var h = finalHeaders[i];
      var val = body[h];
      lines.push(h + ': ' + String(val !== undefined && val !== null ? val : ''));
    }
    MailApp.sendEmail(NOTIFY_EMAIL, subject, lines.join('\n'));
  } catch (mailErr) { /* optional: log */ }

  return ContentService.createTextOutput('ok');
}
