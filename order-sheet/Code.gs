/**
 * Deeniyat — order sheet receiver (hardened)
 *
 * Paste this whole file into Extensions > Apps Script of the "Deeniyat Orders" sheet,
 * replacing what is there. Then Deploy > Manage deployments > Edit (pencil) >
 * Version: New version > Deploy. The web-app link stays the same.
 *
 * The website posts JSON to doPost(). Each valid order becomes one row in "Orders".
 * The column order below matches the live sheet — do not reorder it.
 */

var SHEET_NAME = 'Orders';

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
  ['Note',            function (o) { return o.specialInstruction; }],
  ['Promo code',      function (o) { return o.promoCode ? normalizePromo_(o.promoCode) : ''; }],
  ['Discount (BDT)',  function (o) { return toNumber_(o.discount); }]
];

/**
 * Promo codes. Keep this list the same as src/data/promos.ts on the website.
 * percent = % off the item subtotal (not delivery). until = last moment, Dhaka time.
 */
var PROMOS = {
  'TUSHAR10': { percent: 10, until: '2026-12-31T23:59:59+06:00' }
};
var PROMO_GRACE_MS = 30 * 60 * 1000; // accept an order placed just before the deadline that arrives a little late

// Keep these as plain text so a leading zero survives (01712345678 must not become 1712345678).
var TEXT_COLUMNS = ['Phone', 'WhatsApp', 'bKash sender', 'bKash TrxID', 'Order ID'];

var MAX_BODY_BYTES = 20000;          // a real order is ~1 KB
var MAX_ORDERS_PER_PHONE = 5;        // per RATE_WINDOW_SECONDS
var RATE_WINDOW_SECONDS = 600;       // 10 minutes
var SEEN_ORDER_SECONDS = 21600;      // remember order IDs for 6 hours (makes retries safe)
var ALLOWED_DELIVERY_CHARGES = [0, 60, 120];

/** Run once from the editor to create the Orders tab (not needed if it already exists). */
function setup() {
  getSheet_();
}

/** Receives an order from the website. Always answers with JSON. */
function doPost(e) {
  var lock = LockService.getScriptLock();
  var locked = false;
  try {
    var body = e && e.postData && e.postData.contents;
    if (!body) return json_({ ok: false, error: 'Empty request.' });
    if (body.length > MAX_BODY_BYTES) return json_({ ok: false, error: 'Request too large.' });

    var order;
    try {
      order = JSON.parse(body);
    } catch (parseError) {
      return json_({ ok: false, error: 'Request is not valid JSON.' });
    }

    // Bots that fill the hidden "company" field get a polite yes and nothing is saved.
    if (order && order.company) return json_({ ok: true, orderId: String(order.orderId || '') });

    var problem = validate_(order);
    if (problem) return json_({ ok: false, error: problem });

    var cache = CacheService.getScriptCache();

    // Same order sent twice (e.g. the website retried after a dropped connection): answer yes, save once.
    if (cache.get('order:' + order.orderId)) {
      return json_({ ok: true, orderId: order.orderId, duplicate: true });
    }

    // Simple flood guard: at most a few orders per phone number every 10 minutes.
    var phoneKey = 'phone:' + digits_(order.customerPhone);
    var recent = Number(cache.get(phoneKey) || 0);
    if (recent >= MAX_ORDERS_PER_PHONE) {
      return json_({ ok: false, error: 'Too many orders from this number. Please message us on WhatsApp.' });
    }

    locked = lock.tryLock(20000);
    if (!locked) return json_({ ok: false, error: 'The sheet is busy. Please try again.' });

    var sheet = getSheet_();
    if (findOrderRow_(sheet, order.orderId) > 0) {
      cache.put('order:' + order.orderId, '1', SEEN_ORDER_SECONDS);
      return json_({ ok: true, orderId: order.orderId, duplicate: true });
    }

    var row = sheet.getLastRow() + 1;
    COLUMNS.forEach(function (col, i) {
      if (TEXT_COLUMNS.indexOf(col[0]) !== -1) sheet.getRange(row, i + 1).setNumberFormat('@');
    });
    var values = COLUMNS.map(function (col) { return safeText_(col[1](order)); });
    sheet.getRange(row, 1, 1, values.length).setValues([values]);
    SpreadsheetApp.flush();

    cache.put('order:' + order.orderId, '1', SEEN_ORDER_SECONDS);
    cache.put(phoneKey, String(recent + 1), RATE_WINDOW_SECONDS);

    return json_({ ok: true, orderId: order.orderId });
  } catch (err) {
    console.error(err);
    return json_({ ok: false, error: 'Could not save the order.' });
  } finally {
    if (locked) lock.releaseLock();
  }
}

/** Opening the web-app link in a browser shows this, so you can check it is live. */
function doGet() {
  return json_({ ok: true, message: 'Deeniyat order endpoint is running.' });
}

/* ---------------------------- validation ---------------------------- */

function validate_(o) {
  if (!o || typeof o !== 'object' || Array.isArray(o)) return 'Order is not an object.';

  if (!isText_(o.orderId, 6, 32) || !/^DE-[A-Z0-9-]+$/.test(o.orderId)) return 'Invalid order ID.';
  if (!isText_(o.customerName, 2, 80)) return 'Invalid name.';
  if (!isBdPhone_(o.customerPhone)) return 'Invalid phone number.';
  if (o.whatsappNumber && !isText_(o.whatsappNumber, 6, 60)) return 'Invalid WhatsApp number.';
  if (!isText_(o.deliveryAddress, 5, 300)) return 'Invalid address.';
  if (!isText_(o.deliveryArea, 2, 80)) return 'Invalid delivery area.';
  if (!isText_(o.items, 3, 3000)) return 'Invalid items.';
  if (o.specialInstruction && !isText_(o.specialInstruction, 0, 300)) return 'Note is too long.';

  var subtotal = toNumber_(o.subtotal);
  var delivery = toNumber_(o.deliveryCharge);
  var total = toNumber_(o.grandTotal);
  if (subtotal <= 0 || subtotal > 100000) return 'Invalid subtotal.';
  if (ALLOWED_DELIVERY_CHARGES.indexOf(delivery) === -1) return 'Invalid delivery charge.';

  var discount = toNumber_(o.discount);
  if (o.promoCode) {
    var promo = PROMOS[normalizePromo_(o.promoCode)];
    if (!promo) return 'Invalid promo code.';
    if (Date.now() > new Date(promo.until).getTime() + PROMO_GRACE_MS) return 'This promo code has expired.';
    if (discount !== Math.round(subtotal * promo.percent / 100)) return 'Promo discount does not match.';
  } else if (discount !== 0) {
    return 'Discount without a promo code.';
  }
  if (total !== subtotal - discount + delivery) return 'Total does not add up.';

  if (!isText_(o.paymentMethod, 2, 40)) return 'Invalid payment method.';
  if (/bkash/i.test(o.paymentMethod)) {
    if (!isBdPhone_(o.bkashSender)) return 'Invalid bKash sender number.';
    if (!/^[A-Za-z0-9]{8,14}$/.test(String(o.trxId || ''))) return 'Invalid bKash TrxID.';
  }
  return '';
}

function isText_(value, min, max) {
  if (typeof value !== 'string') return false;
  var v = value.trim();
  return v.length >= min && v.length <= max;
}

function normalizePromo_(value) {
  return String(value || '').trim().toUpperCase().slice(0, 24);
}

function digits_(value) {
  return String(value || '').replace(/[^0-9]/g, '');
}

function isBdPhone_(value) {
  var d = digits_(value);
  if (d.indexOf('880') === 0) d = '0' + d.slice(3);
  else if (d.indexOf('88') === 0) d = '0' + d.slice(2);
  return /^01[3-9][0-9]{8}$/.test(d);
}

/* ---------------------------- sheet helpers ---------------------------- */

function findOrderRow_(sheet, orderId) {
  var lastRow = sheet.getLastRow();
  if (lastRow < 2) return 0;
  // Only look at the most recent 500 rows; duplicates only happen within minutes.
  var start = Math.max(2, lastRow - 499);
  var ids = sheet.getRange(start, 1, lastRow - start + 1, 1).getDisplayValues();
  for (var i = ids.length - 1; i >= 0; i -= 1) {
    if (ids[i][0] === orderId) return start + i;
  }
  return 0;
}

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
  } else {
    // Older sheets: add any header that is missing at the end (e.g. Promo code, Discount).
    var lastCol = sheet.getLastColumn();
    var existing = sheet.getRange(1, 1, 1, lastCol).getDisplayValues()[0];
    COLUMNS.forEach(function (col, i) {
      if (i >= existing.length || existing[i] === '') {
        sheet.getRange(1, i + 1).setValue(col[0])
          .setFontWeight('bold').setBackground('#0f3a20').setFontColor('#ffffff');
      }
    });
  }
  return sheet;
}

// Stops a customer typing "=HYPERLINK(...)" (or similar) from running as a formula in the sheet.
function safeText_(value) {
  if (value === undefined || value === null) return '';
  if (typeof value !== 'string') return value;
  var v = value.trim();
  return /^[=+\-@\t\r]/.test(v) ? "'" + v : v;
}

function toNumber_(value) {
  var n = Number(value);
  return isNaN(n) ? 0 : n;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
