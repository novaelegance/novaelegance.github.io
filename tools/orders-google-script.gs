/**
 * Nova Elegance — receive website orders in Google Sheets + Gmail.
 *
 * Setup (once, ~3 minutes):
 *  1. Create a new Google Sheet (sheets.new), name it "Nova Elegance — Commandes".
 *  2. Extensions > Apps Script. Delete everything and paste this whole file. Save.
 *  3. Deploy > New deployment > type "Web app".
 *       Execute as: Me      Who has access: Anyone
 *     Click Deploy, allow the permissions, copy the "Web app URL" (ends with /exec).
 *  4. Admin > Réglages > Contact > "Lien de réception des commandes": paste the URL, then Publier.
 *
 * Each order is added as a row in the sheet and emailed to the Google account that deployed the script.
 */
// Only needed for a standalone script (not created from the sheet's Extensions menu):
// the ID is the long part of the sheet's URL, between /d/ and /edit.
var SHEET_ID = '';

function doPost(e) {
  try {
    var d = JSON.parse(e.postData.contents);
    var book = SpreadsheetApp.getActiveSpreadsheet() || SpreadsheetApp.openById(SHEET_ID);
    var sheet = book.getSheets()[0];
    var cols = ['Date', 'Name', 'Phone', 'Email', 'Address', 'City', 'Postal code', 'Order', 'Delivery fee', 'Total', 'Notes', 'Channel'];
    if (sheet.getLastRow() === 0) sheet.appendRow(cols);
    sheet.appendRow(cols.map(function (c) { return c === 'Date' ? new Date() : (d[c] || ''); }));

    var body = cols.slice(1).map(function (c) { return c + ': ' + (d[c] || '—'); }).join('\n');
    MailApp.sendEmail(Session.getEffectiveUser().getEmail(), d._subject || 'New website order', body);

    return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: String(err) })).setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet() {
  return ContentService.createTextOutput('Nova Elegance order receiver is running.');
}
