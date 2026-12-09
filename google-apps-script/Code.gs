/**
 * Butterslate website forms -> Google Sheet.
 *
 * Paste this into the "Butterslate Website Leads" sheet:
 * Extensions > Apps Script, replace everything, Save, then
 * Deploy > New deployment > Web app
 *   Execute as: Me
 *   Who has access: Anyone
 * Copy the Web app URL (ends in /exec) into src/data/site.ts (contact.formEndpoint).
 */

// Every new submission is also emailed here. Leave empty to turn emails off.
const NOTIFY_EMAIL = 'hello@butterslate.com';

const TABS = {
  application: {
    name: 'Call applications',
    fields: ['name', 'email', 'phone', 'company', 'role', 'industry', 'teamSize', 'service', 'budget', 'timeline', 'problem', 'website', 'page', 'plan'],
    subject: 'New call application: ',
  },
  consult: { name: 'Enquiries', fields: ['name', 'email', 'phone', 'company', 'service', 'message', 'form', 'page'], subject: 'New website enquiry: ' },
  contact: { name: 'Enquiries', fields: ['name', 'email', 'phone', 'company', 'service', 'message', 'form', 'page'], subject: 'New website enquiry: ' },
  kpi: { name: 'KPI requests', fields: ['name', 'email', 'phone', 'company', 'industry', 'kpis', 'page'], subject: 'New KPI dashboard request: ' },
};

function doPost(e) {
  const p = (e && e.parameter) || {};

  // Bots fill the hidden field; real visitors never see it.
  if (p._gotcha) return json({ ok: true });

  const tab = TABS[p.form] || TABS.consult;
  if (!p.name || !p.email) return json({ ok: false, error: 'Name and email are required.' });

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(tab.name);
    const row = [new Date()].concat(tab.fields.map((f) => clean(p[f])));
    sheet.appendRow(row);
  } finally {
    lock.releaseLock();
  }

  if (NOTIFY_EMAIL) {
    const lines = tab.fields.map((f) => f + ': ' + (p[f] || '')).join('\n');
    MailApp.sendEmail({
      to: NOTIFY_EMAIL,
      replyTo: p.email,
      subject: tab.subject + p.name + (p.company ? ' (' + p.company + ')' : ''),
      body: lines,
    });
  }

  return json({ ok: true });
}

// Lets you open the URL in a browser to check the deployment is live.
function doGet() {
  return json({ ok: true, service: 'butterslate-forms' });
}

// Stops values like "+91..." or "=..." from being read as formulas, and caps length.
function clean(value) {
  const v = String(value || '').trim().slice(0, 5000);
  return /^[=+\-@]/.test(v) ? "'" + v : v;
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
