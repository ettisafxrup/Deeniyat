/**
 * Deeniyat — order sheet receiver
 *
 * Paste this file into Extensions > Apps Script of your Google Sheet,
 * run setup() once, then deploy as a Web app. Full steps are in SETUP.md.
 *
 * The website posts JSON to doPost(). Each order becomes one row in "Orders".
 */

var SHEET_NAME = 'Orders';

// Column order in the sheet. Each entry is [header, reader(order)].
var COLUMNS = [
  ['Order ID',       function (o) { return o.orderId; }],
  ['Date (Dhaka)',   function ()  { return Utilities.formatDate(new Date(), 'Asia/Dhaka', 'yyyy-MM-dd HH:mm'); }],
  ['Status',         function ()  { return 'New'; }],
  ['Source',         function (o) { return o.source || 'website'; }],
  ['Name',           function (o) { return o.customerName; }],
  ['Phone',          function (o) { return o.customerPhone; }],
  ['WhatsApp',       function (o) { return o.whatsappNumber; }],
  ['Delivery area',  function (o) { return o.deliveryArea; }],
  ['Address',        function (o) { return o.deliveryAddress; }],
  ['Items',          function (o) { return o.items; }],
  ['Subtotal (BDT)', function (o) { return toNumber_(o.subtotal); }],
  ['Delivery (BDT)', function (o) { return toNumber_(o.deliveryCharge); }],
  ['Total (BDT)',    function (o) { return toNumber_(o.grandTotal); }],
  ['Payment',        function (o) { return o.paymentMethod; }],
  ['Payment status', function (o) { return o.paymentStatus; }],
  ['bKash sender',   function (o) { return o.bkashSender; }],
  ['bKash TrxID',    function (o) { return o.trxId; }],
  ['Note',           function (o) { return o.specialInstruction; }]
];

// Keep these columns as plain text so a leading zero survives (01712345678 must not become 1712345678).
var TEXT_COLUMNS = ['Phone', 'WhatsApp', 'bKash sender', 'bKash TrxID', 'Order ID'];

var STATUSES = ['New', 'Confirmed', 'Packed', 'Shipped', 'Delivered', 'Returned', 'Cancelled'];

/** Run this ONCE from the editor: creates the Orders sheet with headers and formatting. */
function setup() {
  getSheet_();
}

/** Receives an order from the website. */
function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    if (!e || !e.postData || !e.postData.contents) {
      return json_({ ok: false, error: 'Empty request body.' });
    }

    var order = JSON.parse(e.postData.contents);
    var problem = validate_(order);
    if (problem) return json_({ ok: false, error: problem });

    var sheet = getSheet_();
    if (findOrderRow_(sheet, order.orderId) > 0) {
      return json_({ ok: true, orderId: order.orderId, duplicate: true });
    }

    var row = sheet.getLastRow() + 1;

    // Set phone / ID columns to text BEFORE writing, so leading zeros survive.
    COLUMNS.forEach(function (col, i) {
      if (TEXT_COLUMNS.indexOf(col[0]) !== -1) {
        sheet.getRange(row, i + 1).setNumberFormat('@');
      }
    });

    var values = COLUMNS.map(function (col) {
      return safeText_(col[1](order));
    });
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

function validate_(order) {
  if (!order || typeof order !== 'object') return 'Order is not an object.';
  if (!order.orderId) return 'Missing orderId.';
  if (!order.customerName) return 'Missing customerName.';
  if (!order.customerPhone) return 'Missing customerPhone.';
  if (!order.deliveryAddress) return 'Missing deliveryAddress.';
  if (!order.items) return 'Missing items.';
  if (toNumber_(order.grandTotal) <= 0) return 'Order total must be greater than zero.';
  return '';
}

function findOrderRow_(sheet, orderId) {
  var lastRow = sheet.getLastRow();
  if (lastRow < 2) return 0;
  var ids = sheet.getRange(2, 1, lastRow - 1, 1).getDisplayValues();
  for (var i = 0; i < ids.length; i += 1) {
    if (ids[i][0] === orderId) return i + 2;
  }
  return 0;
}

function getSheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) sheet = ss.insertSheet(SHEET_NAME);

  if (sheet.getLastRow() === 0) {
    var headers = COLUMNS.map(function (col) { return col[0]; });
    sheet
      .getRange(1, 1, 1, headers.length)
      .setValues([headers])
      .setFontWeight('bold')
      .setBackground('#123326')
      .setFontColor('#f6f1e7')
      .setVerticalAlignment('middle');
    sheet.setFrozenRows(1);
    sheet.setRowHeight(1, 32);
    sheet.setColumnWidth(8, 170); // Delivery area
    sheet.setColumnWidth(9, 280); // Address
    sheet.setColumnWidth(10, 340); // Items
    sheet.setColumnWidth(18, 220); // Note
    sheet.setTabColor('#a98145');

    // A ready-made status list for the person packing orders.
    var statusRule = SpreadsheetApp.newDataValidation()
      .requireValueInList(STATUSES, true)
      .setAllowInvalid(false)
      .build();
    sheet.getRange(2, 3, Math.max(sheet.getMaxRows() - 1, 1), 1).setDataValidation(statusRule);
  }

  return sheet;
}

// Stops a customer typing "=HYPERLINK(...)" from running as a formula in your sheet.
function safeText_(value) {
  if (typeof value !== 'string') return value === undefined || value === null ? '' : value;
  return /^[=+\-@]/.test(value) ? "'" + value : value;
}

function toNumber_(value) {
  var n = Number(value);
  return isNaN(n) ? 0 : n;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON
  );
}
