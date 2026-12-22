/**
 * Google Apps Script for:
 * Dr. Sonal Gupta — Advanced Mentorship in Maternal and Fetal Medicine
 *
 * Connected Google Sheet:
 * https://docs.google.com/spreadsheets/d/1kOeB1go_1NftyCuv9pyT3QPzItdZ79OqXGTZYIlu03E/edit?gid=0#gid=0
 *
 * SETUP INSTRUCTIONS:
 * 1. Open the Google Sheet link above.
 * 2. Click Extensions -> Apps Script.
 * 3. Delete any default code in Code.gs and paste ALL code from this file.
 * 4. Click Save (Ctrl+S), then run `setupSheetHeaders` once (or skip — `doPost` adds headers automatically).
 * 5. Click Deploy -> New deployment -> Select type: "Web app".
 *    - Description: Mentorship Enrollment Form
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 6. Authorize permissions and copy the Web App URL (ends with /exec).
 * 7. Paste that Web App URL into `.env` as:
 *      VITE_GOOGLE_SCRIPT_URL=https://script.google.com/macros/s/YOUR_ID/exec
 *    OR directly in `src/config/googleSheet.js`.
 */

var SPREADSHEET_ID = '1kOeB1go_1NftyCuv9pyT3QPzItdZ79OqXGTZYIlu03E';
var TARGET_GID = 0;

var HEADERS = [
  'Timestamp (IST)',
  'Doctor Full Name',
  'Email Address',
  'WhatsApp / Contact Number',
  'PCPNDT Registration Number',
  'Ultrasound Experience',
  'City & Practice / Center',
  'PCPNDT Confirmed',
  'Program Name',
  'Source Page',
];

function getTargetSheet() {
  var ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  var sheets = ss.getSheets();
  var targetSheet = null;

  for (var i = 0; i < sheets.length; i++) {
    if (sheets[i].getSheetId() === TARGET_GID) {
      targetSheet = sheets[i];
      break;
    }
  }

  if (!targetSheet) {
    targetSheet = sheets[0];
  }

  if (targetSheet.getLastRow() === 0) {
    targetSheet.appendRow(HEADERS);

    var headerRange = targetSheet.getRange(1, 1, 1, HEADERS.length);
    headerRange.setFontWeight('bold');
    headerRange.setBackground('#041A42');
    headerRange.setFontColor('#FFFFFF');
    targetSheet.setFrozenRows(1);
  }

  return targetSheet;
}

function setupSheetHeaders() {
  getTargetSheet();
}

function parsePayload(e) {
  var data = {};

  if (e && e.parameter) {
    for (var key in e.parameter) {
      if (Object.prototype.hasOwnProperty.call(e.parameter, key)) {
        data[key] = e.parameter[key];
      }
    }
  }

  if (e && e.postData && e.postData.contents) {
    try {
      var jsonData = JSON.parse(e.postData.contents);
      for (var jsonKey in jsonData) {
        if (Object.prototype.hasOwnProperty.call(jsonData, jsonKey)) {
          data[jsonKey] = jsonData[jsonKey];
        }
      }
    } catch (err) {
      // Ignore non-JSON body; URL-encoded parameters are already in e.parameter
    }
  }

  return data;
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(15000);

  try {
    var sheet = getTargetSheet();
    var data = parsePayload(e);

    var timestamp = Utilities.formatDate(
      new Date(),
      'Asia/Kolkata',
      'dd-MMM-yyyy hh:mm:ss a'
    );

    sheet.appendRow([
      timestamp,
      data.docName || '',
      data.docEmail || '',
      data.docPhone ? "'" + data.docPhone : '',
      data.pcpndtNumber || '',
      data.yearsExperience || '',
      data.docCity || '',
      data.pcpndtConfirm || 'Yes',
      data.programName || 'Advanced Mentorship in Maternal and Fetal Medicine',
      data.sourceUrl || '',
    ]);

    return ContentService.createTextOutput(
      JSON.stringify({ status: 'success', message: 'Enrollment saved to Google Sheet' })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService.createTextOutput(
      JSON.stringify({ status: 'error', message: error.toString() })
    ).setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return ContentService.createTextOutput(
    JSON.stringify({
      status: 'ok',
      spreadsheetId: SPREADSHEET_ID,
      targetGid: TARGET_GID,
      message: 'Advanced Mentorship Google Sheet endpoint is active.',
    })
  ).setMimeType(ContentService.MimeType.JSON);
}
