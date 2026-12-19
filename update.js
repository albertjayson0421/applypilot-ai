// Update from GitHub: checks the public repository for a newer version and, after the user picked the extension's own folder once,
// writes the new files into it. A Chrome extension cannot change its own files by itself, so the folder access is asked from the user.
// Settings, API keys, profile and answers live in Chrome's storage and are not touched.
const ApplyPilotUpdate = (() => {
  const REPO = 'albertjayson0421/applypilot-ai',
    BRANCH = 'main',
    NAME = 'ApplyPilot AI';
  const parts = (v) =>
    String(v || '')
      .trim()
      .replace(/^v/i, '')
      .split('.')
      .map((x) => Number(x));
  const valid = (v) => {
    const p = parts(v);
    return p.length >= 1 && p.length <= 4 && p.every((n) => Number.isInteger(n) && n >= 0);
  };
  // True when version a is newer than version b.
  const newer = (a, b) => {
    if (!valid(a) || !valid(b)) return false;
    const x = parts(a),
      y = parts(b);
    for (let i = 0; i < Math.max(x.length, y.length); i++) {
      if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) > (y[i] || 0);
    }
    return false;
  };
  const get = async (fetcher, url, kind) => {
    let r;
    try {
      r = await fetcher(url, { cache: 'no-store' });
    } catch {
      throw Error('GitHub could not be reached. Check the internet connection and try again.');
    }
    if (r.status === 403 || r.status === 429) throw Error('GitHub is limiting requests right now. Try again in an hour.');
    if (!r.ok) throw Error('GitHub answered HTTP ' + r.status + ' for ' + url.split('/').pop().split('?')[0]);
    return kind === 'json' ? r.json() : kind === 'text' ? r.text() : r.arrayBuffer();
  };
  // The version on GitHub and the part of the change log that is newer than the installed version.
  async function latest(fetcher, current) {
    const raw = 'https://raw.githubusercontent.com/' + REPO + '/' + BRANCH + '/';
    const m = JSON.parse(await get(fetcher, raw + 'manifest.json?t=' + Date.now(), 'text'));
    if (m.name !== NAME || !valid(m.version)) throw Error('The repository does not hold a valid ApplyPilot version.');
    let notes = '';
    if (newer(m.version, current)) {
      try {
        const log = await get(fetcher, raw + 'CHANGELOG.md?t=' + Date.now(), 'text');
        notes = log
          .split(/^### /m)
          .slice(1)
          .filter((s) => newer(s.split(/\s/)[0], current))
          .map((s) => '### ' + s.trim())
          .reverse()
          .join('\n\n')
          .slice(0, 6000);
      } catch {}
    }
    return { version: m.version, newer: newer(m.version, current), notes };
  }
  const readText = async (dir, name) => (await (await dir.getFileHandle(name)).getFile()).text();
  // The picked folder must be the folder this extension runs from: same name and same version in its manifest.
  async function checkFolder(dir, current) {
    let m;
    try {
      m = JSON.parse(await readText(dir, 'manifest.json'));
    } catch {
      throw Error('This folder has no manifest.json. Choose the ApplyPilot folder that is loaded in chrome://extensions.');
    }
    if (m.name !== NAME) throw Error('This folder holds another extension ("' + String(m.name).slice(0, 40) + '"). Choose the ApplyPilot folder.');
    if (current && m.version !== current && !newer(m.version, current))
      throw Error('This folder holds ApplyPilot v' + m.version + ', but v' + current + ' is running. Choose the folder that is loaded in chrome://extensions.');
    return m.version;
  }
  const safePath = (p) => /^[\w .()-]+(?:\/[\w .()-]+)*$/.test(p) && !p.split('/').some((s) => s.startsWith('.') || s === '..');
  // Downloads every file of one commit first, then writes them; manifest.json is written last, so a stopped update keeps the old version number.
  async function apply(dir, fetcher, current, progress = () => {}) {
    await checkFolder(dir, current);
    const tree = await get(fetcher, 'https://api.github.com/repos/' + REPO + '/git/trees/' + BRANCH + '?recursive=1', 'json');
    if (!tree?.sha || !Array.isArray(tree.tree) || tree.truncated) throw Error('GitHub returned an incomplete file list. Try again.');
    const files = tree.tree.filter((f) => f.type === 'blob' && safePath(f.path));
    if (!files.some((f) => f.path === 'manifest.json') || !files.some((f) => f.path === 'panel.js') || files.length > 300)
      throw Error('The repository does not look like ApplyPilot. Nothing was changed.');
    const base = 'https://raw.githubusercontent.com/' + REPO + '/' + tree.sha + '/';
    const data = new Map();
    let n = 0;
    for (const f of files) {
      progress('Downloading ' + ++n + ' of ' + files.length + '…');
      const buf = await get(fetcher, base + f.path.split('/').map(encodeURIComponent).join('/'), 'bytes');
      if (Number.isFinite(f.size) && buf.byteLength !== f.size) throw Error('Download of ' + f.path + ' was incomplete. Nothing was changed.');
      data.set(f.path, buf);
    }
    const m = JSON.parse(new TextDecoder().decode(data.get('manifest.json')));
    if (m.name !== NAME || !valid(m.version)) throw Error('The downloaded version is not valid. Nothing was changed.');
    if (!newer(m.version, current)) return { version: m.version, written: 0 };
    const order = [...data.keys()].filter((p) => p !== 'manifest.json').concat('manifest.json');
    n = 0;
    for (const p of order) {
      progress('Writing ' + ++n + ' of ' + order.length + '…');
      const seg = p.split('/');
      let d = dir;
      for (const s of seg.slice(0, -1)) d = await d.getDirectoryHandle(s, { create: true });
      const w = await (await d.getFileHandle(seg[seg.length - 1], { create: true })).createWritable();
      await w.write(data.get(p));
      await w.close();
    }
    return { version: m.version, written: order.length };
  }
  return { newer, latest, apply, checkFolder, REPO };
})();
// Panel wiring (Settings → Updates).
(() => {
  if (typeof document === 'undefined' || typeof chrome === 'undefined') return;
  const $u = (id) => document.getElementById(id);
  const box = $u('updateStatus');
  if (!box) return;
  const current = chrome.runtime.getManifest().version;
  const say = (t) => {
    box.textContent = t;
  };
  $u('updateInstalled').textContent = 'Installed: v' + current;
  // The folder handle is kept in the browser's own database, so the folder is picked only once.
  const db = () =>
    new Promise((res, rej) => {
      const r = indexedDB.open('applypilot-update', 1);
      r.onupgradeneeded = () => r.result.createObjectStore('kv');
      r.onsuccess = () => res(r.result);
      r.onerror = () => rej(r.error);
    });
  const kv = async (mode, fn) => {
    const d = await db();
    return new Promise((res, rej) => {
      const t = d.transaction('kv', mode),
        q = fn(t.objectStore('kv'));
      t.oncomplete = () => res(q?.result);
      t.onerror = () => rej(t.error);
    });
  };
  const savedFolder = () => kv('readonly', (s) => s.get('folder')).catch(() => null);
  const busy = (on) => ['updateCheck', 'updateNow', 'updateFolder'].forEach((id) => ($u(id).disabled = on));
  let found = null;
  const show = (l) => {
    found = l;
    $u('updateNow').hidden = !l.newer;
    $u('updateNotes').hidden = !l.newer || !l.notes;
    $u('updateNotes').textContent = l.newer ? l.notes : '';
    const v = document.querySelector('header .version');
    if (v && l.newer) {
      v.textContent = 'v' + current + ' → v' + l.version;
      v.title = 'A newer version is on GitHub. Open Settings → Updates.';
    }
    say(l.newer ? 'Version v' + l.version + ' is available.' : 'You have the newest version (v' + current + ').');
  };
  async function check(quiet) {
    if (!quiet) {
      busy(true);
      say('Checking GitHub…');
    }
    try {
      const l = await ApplyPilotUpdate.latest(fetch.bind(globalThis), current);
      await chrome.storage.local.set({ updateCheck: { at: Date.now(), version: l.version } });
      if (!quiet || l.newer) show(l);
    } catch (e) {
      if (!quiet) say(e.message);
    } finally {
      if (!quiet) busy(false);
    }
  }
  async function folder(pick) {
    let dir = pick ? null : await savedFolder();
    if (!dir) {
      if (typeof showDirectoryPicker !== 'function') throw Error('This browser cannot give folder access here. Update the folder yourself (git pull or download from GitHub), then click Reload extension.');
      dir = await showDirectoryPicker({ id: 'applypilot', mode: 'readwrite' });
    }
    if ((await dir.queryPermission?.({ mode: 'readwrite' })) !== 'granted' && (await dir.requestPermission?.({ mode: 'readwrite' })) !== 'granted')
      throw Error('Folder access was not allowed. Nothing was changed.');
    await ApplyPilotUpdate.checkFolder(dir, current);
    await kv('readwrite', (s) => s.put(dir, 'folder'));
    return dir;
  }
  $u('updateCheck').onclick = () => check(false);
  $u('updateFolder').onclick = async () => {
    try {
      const dir = await folder(true);
      say('Folder "' + dir.name + '" is set for updates.');
    } catch (e) {
      if (e.name !== 'AbortError') say(e.message);
    }
  };
  $u('updateNow').onclick = async () => {
    busy(true);
    try {
      const dir = await folder(false);
      const r = await ApplyPilotUpdate.apply(dir, fetch.bind(globalThis), current, say);
      if (!r.written) say('You have the newest version (v' + current + ').');
      else {
        say('Version v' + r.version + ' was written to the folder (' + r.written + ' files). Click Reload extension, then open ApplyPilot again.');
        $u('updateNow').hidden = true;
        $u('updateReload').hidden = false;
      }
    } catch (e) {
      say(e.name === 'AbortError' ? 'No folder was chosen. Nothing was changed.' : e.message);
    } finally {
      busy(false);
    }
  };
  $u('updateReload').onclick = () => chrome.runtime.reload();
  // One quiet check when the panel opens, at most every 6 hours. Only the version file is read; nothing about the user is sent.
  chrome.storage.local
    .get('updateCheck')
    .then((r) => {
      const c = r?.updateCheck;
      if (c && Date.now() - c.at < 6 * 3600000) {
        if (ApplyPilotUpdate.newer(c.version, current)) show({ version: c.version, newer: true, notes: '' });
      } else check(true);
    })
    .catch(() => {});
})();
