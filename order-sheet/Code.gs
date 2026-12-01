/**
 * Deeniyat Essence — order sheet receiver
 *
 * Paste this whole file into Extensions > Apps Script of your Google Sheet,
 * run setup() once, then deploy as a Web app. Full steps are in SETUP.md.
 *
 * Every order placed on the website arrives here (doPost) and becomes one new row.
 */

var SHEET_NAME = 'Orders';

// Column order in the sheet. Each entry: [header, function that reads the value from the order]
var COLUMNS = [
  ['Order ID',        function (o) { return o.orderId; }],
  ['Date (Dhaka)',    function ()  { return Utilities.formatDate(new Date(), 'Asia/Dhaka', 'yyyy-MM-dd HH:mm'); }],
  ['Status',          function ()  { return 'New'; }],
  ['Name',            function (o) { return o.customerName; }],
  ['Phone',           function (o) { return o.customerPhone; }],
  ['WhatsApp',        function (o) { return o.whatsappNumber; }],
  ['Delivery area',   function (o) { return o.deliveryArea; }],
  ['Address',         function (o) { return o.deliveryAddress; }],
  ['Items',           function (o) { return o.items; }],
  ['Subtotal (BDT)',  function (o) { return toNumber_(o.subtotal); }],
  ['Delivery (BDT)',  function (o) { return toNumber_(o.deliveryCharge); }],
  ['Total (BDT)',     function (o) { return toNumber_(o.grandTotal); }],
  ['Payment',         function (o) { return o.paymentMethod; }],
  ['Payment status',  function (o) { return o.paymentStatus; }],
  ['bKash sender',    function (o) { return o.bkashSender; }],
  ['bKash TrxID',     function (o) { return o.trxId; }],
  ['Note',            function (o) { return o.specialInstruction; }]
];

// Columns that must stay text so a leading zero is never lost (01712345678 must not become 1712345678)
var TEXT_COLUMNS = ['Phone', 'WhatsApp', 'bKash sender', 'bKash TrxID', 'Order ID'];

/** Run this ONCE from the editor: creates the Orders sheet with headers. */
function setup() {
  getSheet_();
}

/** Receives an order from the website. */
function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(15000); // two orders at the same moment must not overwrite each other
  try {
    var order = JSON.parse(e.postData.contents);
    var sheet = getSheet_();
    var row = sheet.getLastRow() + 1;

    // Make phone / ID columns plain text BEFORE writing, so leading zeros survive
    COLUMNS.forEach(function (col, i) {
      if (TEXT_COLUMNS.indexOf(col[0]) !== -1) sheet.getRange(row, i + 1).setNumberFormat('@');
    });

    var values = COLUMNS.map(function (col) { return safeText_(col[1](order)); });
    sheet.getRange(row, 1, 1, values.length).setValues([values]);

    return json_({ ok: true, orderId: order.orderId });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

/** Opening the web-app link in a browser shows this, so you can check it is live. */
function doGet() {
  return json_({ ok: true, message: 'Deeniyat order endpoint is running.' });
}

/* ---------------------------- helpers ---------------------------- */

function getSheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) sheet = ss.insertSheet(SHEET_NAME);

  if (sheet.getLastRow() === 0) {
    var headers = COLUMNS.map(function (col) { return col[0]; });
    sheet.getRange(1, 1, 1, headers.length)
      .setValues([headers])
      .setFontWeight('bold')
      .setBackground('#0f3a20')
      .setFontColor('#ffffff');
    sheet.setFrozenRows(1);
    sheet.setColumnWidth(8, 260); // Address
    sheet.setColumnWidth(9, 320); // Items
  }
  return sheet;
}

// Stops a customer typing "=HYPERLINK(...)" or similar from running as a formula in your sheet
function safeText_(value) {
  if (typeof value !== 'string') return value === undefined || value === null ? '' : value;
  return /^[=+\-@]/.test(value) ? "'" + value : value;
}

function toNumber_(value) {
  var n = Number(value);
  return isNaN(n) ? 0 : n;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
