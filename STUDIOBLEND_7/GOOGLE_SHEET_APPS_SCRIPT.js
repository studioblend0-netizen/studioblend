/**
 * StudioBlend — Google Sheets Live Reviews Backend (Apps Script)
 * Target Sheet ID : 1zD6KbtOoz5TglqWlGTf6ypxh4xwMrRc_WhUPBzP4L1E
 * Target Tab GID  : 638936995
 *
 * EXACT SHEET COLUMNS (0-indexed):
 *   0  (A) Timestamp
 *   1  (B) Name
 *   2  (C) Mobile Number  <-- NEVER returned in doGet() for client privacy!
 *   3  (D) Services Used
 *   4..10  Service breakdown checkboxes (left empty by web form)
 *   11 (L) How satisfied were you with our service? (1–5)
 *   12 (M) What did you like most about our service?
 *   13 (N) What can we improve?
 *   14 (O) Would you recommend us to others? (YES / NO)
 *   15 (P) Any other comments or suggestions? (stores City when posted from website)
 *
 * SETUP (~2 minutes):
 * 1. Open your Google Sheet -> Extensions -> Apps Script.
 * 2. Delete default code in Code.gs, paste ALL of this file, and click Save.
 * 3. Click Deploy -> New deployment -> Web app:
 *      Execute as      : Me
 *      Who has access  : Anyone
 * 4. Click Deploy -> Authorize -> Copy the Web app URL (ends with /exec).
 * 5. Paste that URL into REVIEWS_SHEET_API_URL inside script.js.
 * 6. PRIVACY TIP: Once deployed, switch Sheet sharing back to "Restricted" —
 *    Apps Script runs as you and NEVER exposes Mobile Numbers publicly.
 */

const SHEET_ID = '1zD6KbtOoz5TglqWlGTf6ypxh4xwMrRc_WhUPBzP4L1E';
const TARGET_GID = 638936995;

function getReviewsSheet_() {
  const ss = SpreadsheetApp.openById(SHEET_ID);
  const sheets = ss.getSheets();
  for (let i = 0; i < sheets.length; i++) {
    if (sheets[i].getSheetId() === TARGET_GID) return sheets[i];
  }
  return sheets[0];
}

// Prevent spreadsheet formula injection from untrusted form input
function safeCell_(val) {
  const s = String(val == null ? '' : val).trim().slice(0, 1000);
  if (/^[=+\-@\t\r]/.test(s)) return "'" + s;
  return s;
}

function parseRating_(raw) {
  const s = String(raw == null ? '5' : raw).trim();
  const starCount = (s.match(/★/g) || []).length;
  if (starCount >= 1 && starCount <= 5) return starCount;
  const num = parseFloat(s);
  if (!isNaN(num)) return Math.min(5, Math.max(1, Math.round(num)));
  return 5;
}

function cleanText_(val) {
  const s = String(val == null ? '' : val).trim();
  if (!s || /^(na|n\/a|none|nothing|not needed|nil|-)$/i.test(s)) return '';
  return s;
}

function jsonOut_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

/**
 * GET: Returns all public review fields as JSON (explicitly excludes Mobile Number col C).
 */
function doGet() {
  try {
    const sheet = getReviewsSheet_();
    const values = sheet.getDataRange().getValues();
    if (!values || values.length < 2) {
      return jsonOut_({ ok: true, count: 0, reviews: [] });
    }

    const reviews = [];
    for (let r = 1; r < values.length; r++) {
      const row = values[r];
      const name = String(row[1] || '').trim();
      const ratingRaw = row[11];
      if (!name || (ratingRaw === '' || ratingRaw == null)) continue;

      const service = String(row[3] || 'Creative Service').trim().replace(/,\s*$/, '');
      const liked = cleanText_(row[12]);
      const extra = cleanText_(row[15]);
      let city = '';
      let comment = extra;
      const cityMatch = extra.match(/^City:\s*([^|(]+)(?:\s*\|\s*(.*))?$/i);
      if (cityMatch) {
        city = cityMatch[1].trim();
        comment = (cityMatch[2] || '').trim();
      }
      const text = [liked, comment].filter(Boolean).join(' ').trim();

      reviews.push({
        ts: row[0] ? new Date(row[0]).getTime() || Date.now() : Date.now(),
        name: name,
        city: city || 'Verified Client',
        service: service || 'Creative Service',
        rating: parseRating_(ratingRaw),
        text: text,
      });
    }

    return jsonOut_({ ok: true, count: reviews.length, reviews: reviews });
  } catch (err) {
    return jsonOut_({ ok: false, error: String(err) });
  }
}

/**
 * POST: Appends a new website review into the exact 16-column Google Form layout.
 * Accepts JSON (including text/plain to bypass CORS preflight) or form-encoded params.
 */
function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    let data = {};
    if (e && e.postData && e.postData.contents) {
      try {
        data = JSON.parse(e.postData.contents);
      } catch (_) {
        data = e.parameter || {};
      }
    } else if (e && e.parameter) {
      data = e.parameter;
    }

    const name = safeCell_(data.name);
    const text = safeCell_(data.text);
    const city = safeCell_(data.city || 'Jolarpettai, Tamil Nadu');
    const service = safeCell_(data.service || 'UI/UX Design');
    const rating = parseRating_(data.rating);
    const ts = new Date();

    if (!name || !text) {
      return jsonOut_({ ok: false, error: 'Name and review text are required.' });
    }

    const sheet = getReviewsSheet_();
    const row = new Array(16).fill('');
    row[0] = ts;                                     // Timestamp
    row[1] = name;                                   // Name
    row[2] = '';                                     // Mobile Number (kept private/empty)
    row[3] = service;                                // Services Used
    row[11] = rating;                                // Satisfaction (1–5)
    row[12] = text;                                  // What did you like most / Review
    row[14] = rating >= 4 ? 'YES' : 'NO';            // Would you recommend us?
    row[15] = 'City: ' + city + ' | via Website';    // City tag + source

    sheet.appendRow(row);

    return jsonOut_({
      ok: true,
      saved: true,
      review: { ts: ts.getTime(), name: name, city: city, service: service, rating: rating, text: text },
    });
  } catch (err) {
    return jsonOut_({ ok: false, error: String(err) });
  } finally {
    try { lock.releaseLock(); } catch (_) {}
  }
}
