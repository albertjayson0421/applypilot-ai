// Google Sheet log: after a confirmed submission one row (job description URL, resume name, job title) is added to the user's own Sheet.
// Sign-in uses the user's own Google OAuth client ID. The access token is kept in memory only, never stored.
const SHEET_HEADER = ['Job description URL', 'Resume name', 'Job title'];
const SHEET_SCOPE = 'https://www.googleapis.com/auth/spreadsheets';
let sheetConfig = { url: '', clientId: '', queue: [] },
  sheetAuth = { token: '', expires: 0 };

// Spreadsheet id and tab id (gid) from a normal Google Sheets address.
function sheetTarget(url) {
  const m = String(url || '').match(/^https:\/\/docs\.google\.com\/spreadsheets\/d\/([A-Za-z0-9_-]{20,})/);
  if (!m) return null;
  const g = String(url).match(/[#?&]gid=(\d+)/);
  return { id: m[1], gid: g ? Number(g[1]) : null };
}
// The row for one application. A job description read with "Scan job description" starts with the page title and its address.
function sheetRow({ jd, formUrl, resume, title, pageTitle }) {
  const lines = String(jd || '')
    .split('\n')
    .map((x) => x.trim());
  const jdUrl = /^https?:\/\/\S+$/.test(lines[1] || '') ? lines[1] : '';
  const clean = (v) =>
    String(v || '')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, 300);
  return [jdUrl || String(formUrl || ''), clean(resume), clean(title || (jdUrl ? lines[0] : '') || pageTitle)];
}
// Text typed into a Sheet cell must not be read as a formula.
const sheetCell = (v) => (/^[=+\-@]/.test(String(v)) ? "'" + v : String(v));

async function sheetToken(interactive) {
  if (sheetAuth.token && Date.now() < sheetAuth.expires - 60000) return sheetAuth.token;
  if (!sheetConfig.clientId) throw Error('no Google client ID saved');
  if (!chrome.identity?.launchWebAuthFlow) throw Error('Google sign-in is not available in this browser');
  const url =
    'https://accounts.google.com/o/oauth2/v2/auth?' +
    new URLSearchParams({
      client_id: sheetConfig.clientId,
      response_type: 'token',
      redirect_uri: chrome.identity.getRedirectURL(),
      scope: SHEET_SCOPE,
      ...(interactive ? {} : { prompt: 'none' }),
    });
  let back;
  try {
    back = await chrome.identity.launchWebAuthFlow({ url, interactive });
  } catch (e) {
    throw Error(interactive ? 'Google sign-in did not finish (' + String(e.message).slice(0, 120) + ')' : 'Google sign-in is needed');
  }
  const p = new URLSearchParams(String(back || '').split('#')[1] || '');
  if (!p.get('access_token')) throw Error('Google sign-in gave no access' + (p.get('error') ? ' (' + p.get('error') + ')' : ''));
  sheetAuth = { token: p.get('access_token'), expires: Date.now() + (Number(p.get('expires_in')) || 3000) * 1000 };
  return sheetAuth.token;
}
async function sheetCall(token, path, body) {
  const r = await fetch('https://sheets.googleapis.com/v4/spreadsheets/' + path, {
    method: body ? 'POST' : 'GET',
    headers: { Authorization: 'Bearer ' + token, ...(body ? { 'Content-Type': 'application/json' } : {}) },
    ...(body ? { body: JSON.stringify(body) } : {}),
  });
  let data = null;
  try {
    data = await r.json();
  } catch {}
  if (!r.ok) {
    if (r.status === 401) sheetAuth = { token: '', expires: 0 };
    throw Error(
      r.status === 404
        ? 'Sheet not found: check the Sheet URL'
        : r.status === 403
          ? 'Google refused access: ' + String(data?.error?.message || 'the signed-in account cannot edit this Sheet').slice(0, 160)
          : 'Google Sheets error ' + r.status + (data?.error?.message ? ': ' + String(data.error.message).slice(0, 160) : ''),
    );
  }
  return data;
}
// Adds rows below the last row of the tab named in the URL (its first tab without a gid). An empty tab gets the header row first.
async function sheetAppend(rows, interactive) {
  const target = sheetTarget(sheetConfig.url);
  if (!target) throw Error('no valid Google Sheet URL saved');
  const token = await sheetToken(interactive);
  const meta = await sheetCall(token, target.id + '?fields=' + encodeURIComponent('sheets.properties(sheetId,title)'));
  const tabs = (meta?.sheets || []).map((s) => s.properties);
  const tabInfo = target.gid == null ? tabs[0] : tabs.find((s) => s.sheetId === target.gid);
  if (!tabInfo) throw Error('the tab in the Sheet URL was not found');
  const range = "'" + String(tabInfo.title).replace(/'/g, "''") + "'";
  const head = await sheetCall(token, target.id + '/values/' + encodeURIComponent(range + '!A1:C1'));
  const values = [...(head?.values?.length ? [] : [SHEET_HEADER]), ...rows].map((r) => r.map(sheetCell));
  await sheetCall(
    token,
    target.id + '/values/' + encodeURIComponent(range + '!A:C') + ':append?valueInputOption=RAW&insertDataOption=INSERT_ROWS',
    { values },
  );
  return values.length;
}
// Called after a confirmed submission. Never throws: a row that could not be written waits in the queue. Returns a sentence for the status line.
async function logApplication(row, interactive = false) {
  if (!sheetConfig.url) return '';
  if (row) sheetConfig.queue = [...(sheetConfig.queue || []), row].slice(-200);
  const rows = sheetConfig.queue || [];
  if (!rows.length) return '';
  await chrome.storage.local.set({ sheet: sheetConfig });
  try {
    await sheetAppend(rows, interactive);
    sheetConfig.queue = [];
    await chrome.storage.local.set({ sheet: sheetConfig });
    showSheet();
    return rows.length === 1 ? 'Row added to your Google Sheet.' : rows.length + ' rows added to your Google Sheet.';
  } catch (e) {
    showSheet();
    return (
      'Google Sheet row not written (' +
      e.message +
      '). It is kept: open Settings and click Connect Google to send ' +
      (rows.length === 1 ? 'it' : 'the ' + rows.length + ' waiting rows') +
      '.'
    );
  }
}
function showSheet(text) {
  const out = document.getElementById('sheetStatus');
  if (!out) return;
  const n = (sheetConfig.queue || []).length;
  out.textContent =
    text ||
    (!sheetConfig.url
      ? 'Off: no Sheet URL saved.'
      : (sheetAuth.token ? 'Connected for this session.' : 'Saved. Google is asked for access when a row is written.') +
        (n ? ' ' + n + ' row' + (n === 1 ? ' is' : 's are') + ' waiting to be sent.' : ''));
}
if (typeof document !== 'undefined' && document.getElementById('sheetConnect')) {
  const el = (id) => document.getElementById(id);
  el('sheetRedirect').value = chrome.identity?.getRedirectURL ? chrome.identity.getRedirectURL() : '';
  chrome.storage.local.get('sheet').then(({ sheet }) => {
    if (sheet) sheetConfig = { url: sheet.url || '', clientId: sheet.clientId || '', queue: sheet.queue || [] };
    el('sheetUrl').value = sheetConfig.url;
    el('sheetClient').value = sheetConfig.clientId;
    showSheet();
  });
  const save = async () => {
    const url = el('sheetUrl').value.trim(),
      clientId = el('sheetClient').value.trim();
    if (url && !sheetTarget(url)) throw Error('That is not a Google Sheet URL. Copy the address of the Sheet from the browser (https://docs.google.com/spreadsheets/d/…).');
    if (clientId !== sheetConfig.clientId) sheetAuth = { token: '', expires: 0 };
    sheetConfig = { ...sheetConfig, url, clientId };
    await chrome.storage.local.set({ sheet: sheetConfig });
  };
  el('sheetSave').onclick = guard(async () => {
    await save();
    showSheet();
    status(sheetConfig.url ? 'Google Sheet settings saved.' : 'Google Sheet log switched off.');
  });
  el('sheetConnect').onclick = guard(async () => {
    await save();
    if (!sheetConfig.url || !sheetConfig.clientId) throw Error('Enter the Sheet URL and the Google client ID first.');
    await sheetToken(true);
    const target = sheetTarget(sheetConfig.url);
    await sheetCall(sheetAuth.token, target.id + '?fields=spreadsheetId');
    const sent = await logApplication(null, true);
    showSheet();
    status('Google connected: the Sheet can be reached.' + (sent ? ' ' + sent : ''));
  });
}
if (typeof module !== 'undefined') module.exports = { sheetTarget, sheetRow, sheetCell, SHEET_HEADER };
