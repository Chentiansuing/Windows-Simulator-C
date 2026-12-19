  /* ============================================================
     Windows Simulator Tester 26310.9001 — MEGA UPDATE
     Nine subsystems: notifications, quick settings, virtual desks,
     file manager, system monitor, theme studio, key map, automations
     and the epic overview. All new flags are ON by default.
     ============================================================ */
  var VTESTER9001 = {
    version: '36.0.26310.9001',
    release: 'Mega Update',
    types: ['notify2', 'quick2', 'desk2', 'files3', 'sysmon', 'theme2', 'keymap9001', 'tasks9001', 'epic9001'],
    key: 'win11_tester9001_state'
  };
  var V9001_GROUPS = {
    shell: ['notifyGroups', 'notifyDnd', 'notifySearch', 'quickTiles', 'quickSliders', 'deskSwitch', 'deskNames', 'deskBadge'],
    files: ['fileCrud', 'filePreview', 'fileSort', 'fileRecycle', 'fileImport', 'fileExport'],
    system: ['sysmonLive', 'sysmonGraph', 'sysmonHistory', 'themeAccent', 'themeWallpaper', 'themeContrast'],
    poweruser: ['keyCustom', 'keyConflict', 'keyDispatch', 'taskRules', 'taskLog', 'taskEvents', 'epicAudit', 'epicExport']
  };
  var V9001_GROUP_ORDER = ['shell', 'files', 'system', 'poweruser'];
  var V9001_DEFAULT = {};
  V9001_GROUP_ORDER.forEach(function (g) {
    V9001_GROUPS[g].forEach(function (k) { V9001_DEFAULT[k] = true; });
  });
  var V9001_KEYS = Object.keys(V9001_DEFAULT);
  var V9001 = {
    s: {
      flags: {},
      notices: [], quick: {}, desks: [], files: [], recycled: [],
      sys: { running: false, history: [], fps: 0 }, theme: {},
      keys: [], rules: [], logs: []
    },
    running: false,
    timers: {}
  };

  function v9001T(k, ctx) {
    var v = _t(k, ctx) || k;
    if (ctx && typeof ctx === 'object') {
      Object.keys(ctx).forEach(function (key) { v = String(v).split('{' + key + '}').join(String(ctx[key])); });
    }
    return v;
  }
  function v9001Esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function v9001Toast(msg) { if (typeof toast === 'function') { try { toast(msg); } catch (e) {} } }
  function v9001Flag(k) {
    return Object.prototype.hasOwnProperty.call(V9001.s.flags, k) ? V9001.s.flags[k] === true : V9001_DEFAULT[k] === true;
  }
  function v9001SetFlag(k, on) {
    if (V9001_KEYS.indexOf(k) < 0) return false;
    V9001.s.flags[k] = !!on;
    v9001Save();
    return true;
  }
  function v9001OnCount() { return V9001_KEYS.filter(v9001Flag).length; }
  function v9001Save() { try { localStorage.setItem(VTESTER9001.key, JSON.stringify(V9001.s)); } catch (e) {} }
  function v9001Uid(prefix) { return prefix + '-' + Date.now().toString(36) + '-' + Math.floor(Math.random() * 100000).toString(36); }
  function v9001Download(data, name) {
    try {
      var url = URL.createObjectURL(new Blob([data], { type: 'application/json;charset=utf-8' }));
      var a = document.createElement('a'); a.href = url; a.download = name;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
    } catch (e) {}
  }
  function v9001WindowLive(type) {
    try { return !!document.querySelector('[data-type="' + type + '"]'); } catch (e) { return false; }
  }
  function v9001DefaultState() {
    var now = new Date().toLocaleString();
    return {
      flags: {},
      notices: [
        { id: v9001Uid('nt'), app: 'system', title: v9001T('v9001_welcome'), body: v9001T('v9001_welcome_d'), at: now, read: false, pinned: true },
        { id: v9001Uid('nt'), app: 'update', title: v9001T('v9001_upd'), body: v9001T('v9001_upd_d'), at: now, read: false, pinned: false },
        { id: v9001Uid('nt'), app: 'app', title: v9001T('v9001_appmsg'), body: v9001T('v9001_appmsg_d'), at: now, read: true, pinned: false }
      ],
      quick: { wifi: true, bt: true, airplane: false, night: false, focus: false, hotspot: false, flashlight: false },
      desks: [
        { id: 1, name: '', windows: ['Edge', 'File Explorer'] },
        { id: 2, name: '', windows: ['Settings'] }
      ],
      currentDesk: 1,
      files: [
        { id: v9001Uid('f'), name: '欢迎.txt', kind: 'text', size: 42, content: v9001T('v9001_welcome_d'), at: now, folder: '' }
      ],
      recycled: [],
      sys: { running: false, history: [], fps: 0 },
      theme: { accent: '#0067c0', wall: 1, contrast: false, fontScale: 100, autoWall: 0 },
      keys: [
        { id: v9001Uid('k'), combo: 'Ctrl+Alt+N', action: 'notify', label: v9001T('v9001_key_notify'), on: true },
        { id: v9001Uid('k'), combo: 'Ctrl+Alt+D', action: 'desk:next', label: v9001T('v9001_key_desk'), on: true },
        { id: v9001Uid('k'), combo: 'Ctrl+Alt+T', action: 'open:theme2', label: v9001T('v9001_key_theme'), on: true }
      ],
      rules: [], logs: []
    };
  }
  function v9001Load() {
    var defaults = v9001DefaultState();
    V9001.s = defaults;
    try {
      var raw = JSON.parse(localStorage.getItem(VTESTER9001.key) || '{}');
      if (raw && typeof raw === 'object') {
        V9001_KEYS.forEach(function (k) { if (typeof raw.flags === 'object' && raw.flags && typeof raw.flags[k] === 'boolean') V9001.s.flags[k] = raw.flags[k]; });
        ['notices', 'desks', 'files', 'recycled', 'keys', 'rules', 'logs'].forEach(function (k) {
          if (Array.isArray(raw[k])) V9001.s[k] = raw[k].slice(0, 200).filter(function (x) { return x && typeof x === 'object'; });
        });
        if (raw.quick && typeof raw.quick === 'object') V9001.s.quick = raw.quick;
        if (raw.theme && typeof raw.theme === 'object') {
          Object.keys(V9001.s.theme).forEach(function (k) {
            if (typeof raw.theme[k] === typeof V9001.s.theme[k]) V9001.s.theme[k] = raw.theme[k];
          });
        }
        if (raw.currentDesk) V9001.s.currentDesk = Number(raw.currentDesk) || 1;
      }
    } catch (e) {}
    v9001Save();
  }
  function v9001Emit(event) {
    if (V9001.running) return;
    if (!v9001Flag('taskEvents')) return;
    V9001.running = true;
    try {
      V9001.s.rules.forEach(function (r) {
        if (!r || r.enabled !== true || r.event !== event) return;
        v9001RunAction(r.action, r.payload);
      });
      v9001Save();
    } finally { V9001.running = false; }
  }
  function v9001RunAction(action, payload) {
    var msg = String(action || '');
    if (msg === 'toast') v9001Toast(v9001T('v9001_auto_ran', { a: msg }));
    else if (msg === 'sound' && typeof SimEngine !== 'undefined') SimEngine.FX.sound(String(payload || 'search'));
    else if (msg === 'notify') v9001NotifyAdd('automation', v9001T('v9001_auto_title'), String(payload || v9001T('v9001_auto_d')));
    else if (msg.indexOf('open:') === 0) { try { AppWindows.open(msg.slice(5)); } catch (e) {} }
    else if (msg === 'wall:next') { v9001SetWall(((V9001.s.theme.wall || 1) % 8) + 1); }
    else if (msg === 'desk:next') { v9001SwitchDesk(((V9001.s.currentDesk || 1) % V9001.s.desks.length) + 1); }
    V9001.s.logs.unshift({ at: new Date().toLocaleTimeString(), event: String(payload || ''), action: msg });
    V9001.s.logs = V9001.s.logs.slice(0, 60);
  }
  function v9001NotifyAdd(app, title, body) {
    V9001.s.notices.unshift({ id: v9001Uid('nt'), app: String(app || 'app'), title: String(title || ''), body: String(body || ''), at: new Date().toLocaleString(), read: false, pinned: false });
    V9001.s.notices = V9001.s.notices.slice(0, 80);
    v9001Save();
    v9001Emit('notify');
  }
  function v9001FindNotice(id) {
    return V9001.s.notices.filter(function (n) { return n.id === id; })[0];
  }
  function v9001Head(title, sub, chip) {
    return '<div class="v9001-head"><div><h2>' + v9001Esc(title) + '</h2><p>' + v9001Esc(sub) + '</p></div><span class="v9001-chip">' + v9001Esc(chip || '9001') + '</span></div>';
  }
  function v9001Body(body, className, html) {
    if (!body) return;
    body.className = 'v29-app tester9001-app ' + className;
    body.innerHTML = html;
  }
  function v9001BindExport(body, id, data) {
    var b = body.querySelector(id);
    if (b) b.onclick = function () { v9001Download(JSON.stringify(data(), null, 2), 'tester-9001-' + id.slice(1) + '.json'); v9001Toast(v9001T('v9001_exported')); };
  }

  /* ============================================================
     1. Notification Center 2.0
     ============================================================ */
  var V9001_NOTICE_FILTER = 'all';
  function v9001NoticeRows() {
    var q = String((document.querySelector('#v9001NoticeSearch') || {}).value || '').trim().toLowerCase();
    return V9001.s.notices.filter(function (n) {
      if (v9001Flag('notifyGroups') && V9001_NOTICE_FILTER !== 'all' && n.app !== V9001_NOTICE_FILTER) return false;
      if (q && (String(n.title) + String(n.body)).toLowerCase().indexOf(q) < 0) return false;
      return true;
    });
  }
  function v9001RenderNotify(body) {
    var unread = V9001.s.notices.filter(function (n) { return !n.read; }).length;
    var rows = v9001NoticeRows().map(function (n) {
      return '<div class="v9001-row"><div class="v9001-rowtop"><b>' + v9001Esc(n.title) + '</b>' +
        '<span class="v9001-tag">' + v9001Esc(n.app) + '</span></div>' +
        '<p>' + v9001Esc(n.body) + '</p><small>' + v9001Esc(n.at) + ' · ' +
        (n.read ? v9001T('v9001_read') : v9001T('v9001_unread')) + '</small>' +
        '<div class="v9001-mini"><button data-read="' + v9001Esc(n.id) + '">' + v9001T('v9001_markread') + '</button>' +
        '<button data-pin="' + v9001Esc(n.id) + '">' + (n.pinned ? v9001T('v9001_unpin') : v9001T('v9001_pin')) + '</button>' +
        '<button data-del="' + v9001Esc(n.id) + '">' + v9001T('v9001_delete') + '</button></div></div>';
    }).join('') || '<div class="v9001-empty">' + v9001T('v9001_empty') + '</div>';
    var tabs = ['all', 'system', 'app', 'update'].map(function (g) {
      return '<button data-filter="' + g + '" class="' + (V9001_NOTICE_FILTER === g ? 'on' : '') + '">' +
        v9001Esc(v9001T('v9001_filter_' + g)) + '</button>';
    }).join('');
    v9001Body(body, 'v9001-notify',
      v9001Head(v9001T('app_notify2'), v9001T('v9001_notify_sub'), unread + '/' + V9001.s.notices.length) +
      '<div class="v9001-toolbar">' + (v9001Flag('notifyGroups') ? tabs : '') +
      (v9001Flag('notifySearch') ? '<input id="v9001NoticeSearch" placeholder="' + v9001Esc(v9001T('v9001_search')) + '">' : '') + '</div>' +
      '<div class="v9001-actions"><button id="v9001ReadAll">' + v9001T('v9001_readall') + '</button>' +
      '<button id="v9001ClearRead">' + v9001T('v9001_clearread') + '</button>' +
      '<button id="v9001Dnd">' + v9001T('v9001_dnd') + ' ' + (V9001.s.quick.dnd ? v9001T('v9001_on') : v9001T('v9001_off')) + '</button>' +
      '<button id="v9001NoticeExport">' + v9001T('v9001_export') + '</button></div>' +
      '<div class="v9001-list">' + rows + '</div>');
    var search = body.querySelector('#v9001NoticeSearch');
    if (search) search.oninput = function () { v9001RenderNotify(body); var n = body.querySelector('#v9001NoticeSearch'); if (n) { n.focus(); n.setSelectionRange(n.value.length, n.value.length); } };
    body.querySelectorAll('[data-filter]').forEach(function (b) { b.onclick = function () { V9001_NOTICE_FILTER = b.dataset.filter; v9001RenderNotify(body); }; });
    body.querySelectorAll('[data-read],[data-pin],[data-del]').forEach(function (b) {
      b.onclick = function () {
        var n = v9001FindNotice(b.dataset.read || b.dataset.pin || b.dataset.del);
        if (!n) return;
        if (b.dataset.read) n.read = true;
        else if (b.dataset.pin) n.pinned = !n.pinned;
        else V9001.s.notices = V9001.s.notices.filter(function (x) { return x.id !== n.id; });
        v9001Save(); v9001RenderNotify(body);
      };
    });
    var ra = body.querySelector('#v9001ReadAll');
    if (ra) ra.onclick = function () { V9001.s.notices.forEach(function (n) { n.read = true; }); v9001Save(); v9001RenderNotify(body); };
    var cr = body.querySelector('#v9001ClearRead');
    if (cr) cr.onclick = function () { V9001.s.notices = V9001.s.notices.filter(function (n) { return !n.read || n.pinned; }); v9001Save(); v9001RenderNotify(body); };
    var dnd = body.querySelector('#v9001Dnd');
    if (dnd) dnd.onclick = function () { V9001.s.quick.dnd = !V9001.s.quick.dnd; v9001Save(); v9001RenderNotify(body); };
    v9001BindExport(body, '#v9001NoticeExport', function () { return { build: VTESTER9001.version, notices: V9001.s.notices }; });
  }

  /* ============================================================
     2. Quick Settings 2.0
     ============================================================ */
  var V9001_TILE_IDS = ['wifi', 'bt', 'airplane', 'night', 'focus', 'hotspot', 'flashlight', 'dnd'];
  function v9001RenderQuick(body) {
    var tiles = V9001_TILE_IDS.map(function (id, i) {
      var on = !!V9001.s.quick[id];
      return '<div class="v9001-tile ' + (on ? 'on' : '') + '"><button data-tile="' + id + '">' +
        v9001Esc(v9001T('v9001_tile_' + id)) + '<small>' + (on ? v9001T('v9001_on') : v9001T('v9001_off')) + '</small></button>' +
        '<div class="v9001-mini"><button data-up="' + i + '">↑</button><button data-down="' + i + '">↓</button></div></div>';
    }).join('');
    var sliders = v9001Flag('quickSliders') ?
      '<div class="v9001-sliders"><label>' + v9001T('v9001_brightness') + '<input type="range" id="v9001Bright" min="0" max="100" value="' + (state.brightness || 80) + '"></label>' +
      '<label>' + v9001T('v9001_volume') + '<input type="range" id="v9001Vol" min="0" max="100" value="' + (state.volume || 62) + '"></label></div>' : '';
    v9001Body(body, 'v9001-quick',
      v9001Head(v9001T('app_quick2'), v9001T('v9001_quick_sub'), v9001OnCount() + ' FLAGS') +
      '<div class="v9001-tiles">' + tiles + '</div>' + sliders +
      '<div class="v9001-actions"><button id="v9001QuickSave">' + v9001T('v9001_save') + '</button>' +
      '<button id="v9001QuickExport">' + v9001T('v9001_export') + '</button></div>' +
      '<p class="v9001-note">' + v9001Esc(v9001T('v9001_quick_note')) + '</p>');
    body.querySelectorAll('[data-tile]').forEach(function (b) {
      b.onclick = function () { V9001.s.quick[b.dataset.tile] = !V9001.s.quick[b.dataset.tile]; v9001Save(); v9001ApplyQuick(); v9001RenderQuick(body); };
    });
    function move(idx, delta) {
      var a = V9001_TILE_IDS, j = idx + delta;
      if (j < 0 || j >= a.length) return;
      var t = a[idx]; a[idx] = a[j]; a[j] = t;
      v9001RenderQuick(body);
    }
    body.querySelectorAll('[data-up]').forEach(function (b) { b.onclick = function () { move(+b.dataset.up, -1); }; });
    body.querySelectorAll('[data-down]').forEach(function (b) { b.onclick = function () { move(+b.dataset.down, 1); }; });
    function slider(id, key) {
      var el = body.querySelector(id);
      if (el) el.oninput = function () { state[key] = Number(el.value); if (typeof _apply === 'function') _apply(); };
    }
    slider('#v9001Bright', 'brightness');
    slider('#v9001Vol', 'volume');
    var save = body.querySelector('#v9001QuickSave');
    if (save) save.onclick = function () { v9001ApplyQuick(); v9001Save(); v9001Toast(v9001T('v9001_saved')); };
    v9001BindExport(body, '#v9001QuickExport', function () { return { build: VTESTER9001.version, quick: V9001.s.quick }; });
  }
  function v9001ApplyQuick() {
    try {
      ['wifi', 'bt', 'airplane', 'night', 'focus'].forEach(function (k) {
        if (typeof state !== 'undefined' && state.quickTiles && typeof state.quickTiles[k] === 'boolean') state.quickTiles[k] = !!V9001.s.quick[k];
      });
      if (typeof savePrefs === 'function') savePrefs();
    } catch (e) {}
  }

  /* ============================================================
     3. Virtual Desktops 2.0
     ============================================================ */
  function v9001RenderDesks(body) {
    var cards = V9001.s.desks.map(function (d, i) {
      return '<div class="v9001-desk ' + (d.id === V9001.s.currentDesk ? 'current' : '') + '"><b>' +
        v9001Esc(v9001Flag('deskNames') && d.name ? d.name : v9001T('v9001_desk') + ' ' + (i + 1)) + '</b>' +
        '<p>' + v9001Esc((d.windows || []).join(', ') || v9001T('v9001_empty')) + '</p>' +
        '<div class="v9001-mini"><button data-open-desk="' + d.id + '">' + v9001T('v9001_open') + '</button>' +
        '<button data-rename="' + d.id + '">' + v9001T('v9001_rename') + '</button>' +
        '<button data-del-desk="' + d.id + '">' + v9001T('v9001_delete') + '</button></div></div>';
    }).join('');
    v9001Body(body, 'v9001-desks',
      v9001Head(v9001T('app_desk2'), v9001T('v9001_desk_sub'), V9001.s.desks.length + '/6') +
      '<div class="v9001-actions"><button id="v9001NewDesk">' + v9001T('v9001_newdesk') + '</button>' +
      '<button id="v9001DeskExport">' + v9001T('v9001_export') + '</button></div>' +
      '<div class="v9001-deskgrid">' + cards + '</div>' +
      '<p class="v9001-note">' + v9001Esc(v9001T('v9001_desk_note')) + '</p>');
    var add = body.querySelector('#v9001NewDesk');
    if (add) add.onclick = function () {
      if (V9001.s.desks.length >= 6) { v9001Toast(v9001T('v9001_deskmatch')); return; }
      var id = Math.max.apply(null, V9001.s.desks.map(function (d) { return Number(d.id) || 0; })) + 1;
      V9001.s.desks.push({ id: id, name: '', windows: [] });
      v9001Save(); v9001RenderDesks(body); v9001Emit('desk');
    };
    body.querySelectorAll('[data-open-desk]').forEach(function (b) {
      b.onclick = function () { v9001SwitchDesk(Number(b.dataset.openDesk)); v9001RenderDesks(body); };
    });
    body.querySelectorAll('[data-rename]').forEach(function (b) {
      b.onclick = function () {
        var d = V9001.s.desks.filter(function (x) { return x.id === Number(b.dataset.rename); })[0];
        if (!d) return;
        var name = window.prompt(v9001T('v9001_rename'), d.name || '');
        if (name !== null) { d.name = String(name).slice(0, 40); v9001Save(); v9001RenderDesks(body); }
      };
    });
    body.querySelectorAll('[data-del-desk]').forEach(function (b) {
      b.onclick = function () {
        if (V9001.s.desks.length <= 1) return;
        var id = Number(b.dataset.delDesk);
        V9001.s.desks = V9001.s.desks.filter(function (d) { return d.id !== id; });
        if (V9001.s.currentDesk === id) V9001.s.currentDesk = V9001.s.desks[0].id;
        v9001Save(); v9001RenderDesks(body);
      };
    });
    v9001BindExport(body, '#v9001DeskExport', function () { return { build: VTESTER9001.version, desks: V9001.s.desks }; });
  }
  function v9001SwitchDesk(id) {
    var desk = V9001.s.desks.filter(function (d) { return d.id === id; })[0];
    if (!desk) return false;
    V9001.s.currentDesk = id;
    v9001Save();
    if (typeof go === 'function') go('desktop');
    v9001Toast(v9001T('v9001_desk_switched', { d: desk.name || String(id) }));
    v9001Emit('desk');
    return true;
  }

  /* ============================================================
     4. File Manager 3.0 (local sandbox + real text import/export)
     ============================================================ */
  var V9001_FILE_FOLDER = '';
  var V9001_FILE_SORT = 'name';
  var V9001_FILE_VIEW = 'list';
  function v9001FileRows() {
    var q = String((document.querySelector('#v9001FileSearch') || {}).value || '').trim().toLowerCase();
    var rows = V9001.s.files.filter(function (f) {
      if ((f.folder || '') !== V9001_FILE_FOLDER) return false;
      return !q || String(f.name).toLowerCase().indexOf(q) >= 0;
    });
    rows.sort(function (a, b) {
      if (V9001_FILE_SORT === 'size') return (Number(b.size) || 0) - (Number(a.size) || 0);
      if (V9001_FILE_SORT === 'time') return String(b.at || '').localeCompare(String(a.at || ''));
      return String(a.name).localeCompare(String(b.name));
    });
    return rows;
  }
  function v9001RenderFiles(body) {
    var folders = [];
    V9001.s.files.forEach(function (f) { if (f.kind === 'folder' && folders.indexOf(f.name) < 0) folders.push(f.name); });
    var rows = v9001FileRows().map(function (f) {
      return '<div class="v9001-row"><div class="v9001-rowtop"><b>' + v9001Esc(f.name) + '</b>' +
        '<span class="v9001-tag">' + v9001Esc(f.kind) + '</span></div>' +
        '<p>' + v9001Esc(String(f.content || '').slice(0, 90)) + '</p><small>' +
        v9001Esc(String(f.size || 0)) + ' B · ' + v9001Esc(f.at || '') + '</small>' +
        '<div class="v9001-mini"><button data-view-file="' + v9001Esc(f.id) + '">' + v9001T('v9001_open') + '</button>' +
        '<button data-edit-file="' + v9001Esc(f.id) + '">' + v9001T('v9001_edit') + '</button>' +
        '<button data-del-file="' + v9001Esc(f.id) + '">' + v9001T('v9001_delete') + '</button></div></div>';
    }).join('') || '<div class="v9001-empty">' + v9001T('v9001_empty') + '</div>';
    var crumb = V9001_FILE_FOLDER ? v9001T('v9001_root') + ' / ' + v9001Esc(V9001_FILE_FOLDER) : v9001T('v9001_root');
    v9001Body(body, 'v9001-files',
      v9001Head(v9001T('app_files3'), v9001T('v9001_files_sub'), V9001.s.files.length + ' FILES') +
      '<div class="v9001-crumb">' + crumb + '</div>' +
      '<div class="v9001-toolbar"><input id="v9001FileSearch" placeholder="' + v9001Esc(v9001T('v9001_search')) + '">' +
      '<select id="v9001FileSort"><option value="name"' + (V9001_FILE_SORT === 'name' ? ' selected' : '') + '>' + v9001T('v9001_name') + '</option>' +
      '<option value="size"' + (V9001_FILE_SORT === 'size' ? ' selected' : '') + '>' + v9001T('v9001_size') + '</option>' +
      '<option value="time"' + (V9001_FILE_SORT === 'time' ? ' selected' : '') + '>' + v9001T('v9001_time') + '</option></select>' +
      '<button id="v9001ViewToggle">' + (V9001_FILE_VIEW === 'list' ? v9001T('v9001_grid') : v9001T('v9001_list')) + '</button></div>' +
      '<div class="v9001-actions"><button id="v9001NewFile">' + v9001T('v9001_newfile') + '</button>' +
      '<button id="v9001NewFolder">' + v9001T('v9001_newfolder') + '</button>' +
      '<label class="v9001-filebtn">' + v9001T('v9001_import') + '<input type="file" id="v9001Import" hidden></label>' +
      '<button id="v9001FilesExport">' + v9001T('v9001_export') + '</button></div>' +
      '<div class="v9001-list ' + V9001_FILE_VIEW + '">' + rows + '</div>' +
      '<div class="v9001-note">' + (folders.length ? v9001T('v9001_folders') + ': ' + folders.map(v9001Esc).join(' · ') + '<br>' : '') +
      v9001Esc(v9001T('v9001_recycle_count', { n: V9001.s.recycled.length })) + ' · ' +
      '<button id="v9001Restore">' + v9001T('v9001_restore') + '</button></div>');
    var search = body.querySelector('#v9001FileSearch');
    if (search) search.oninput = function () { v9001RenderFiles(body); var n = body.querySelector('#v9001FileSearch'); if (n) { n.focus(); n.setSelectionRange(n.value.length, n.value.length); } };
    var sort = body.querySelector('#v9001FileSort');
    if (sort) sort.onchange = function () { V9001_FILE_SORT = sort.value; v9001RenderFiles(body); };
    var toggle = body.querySelector('#v9001ViewToggle');
    if (toggle) toggle.onclick = function () { V9001_FILE_VIEW = V9001_FILE_VIEW === 'list' ? 'grid' : 'list'; v9001RenderFiles(body); };
    var nf = body.querySelector('#v9001NewFile');
    if (nf) nf.onclick = function () {
      var name = window.prompt(v9001T('v9001_newfile'), '新建文本.txt');
      if (!name) return;
      V9001.s.files.unshift({ id: v9001Uid('f'), name: String(name).slice(0, 120), kind: 'text', size: 0, content: '', at: new Date().toLocaleString(), folder: V9001_FILE_FOLDER });
      v9001Save(); v9001RenderFiles(body); v9001Emit('file');
    };
    var nfo = body.querySelector('#v9001NewFolder');
    if (nfo) nfo.onclick = function () {
      var name = window.prompt(v9001T('v9001_newfolder'), '新文件夹');
      if (!name) return;
      V9001.s.files.unshift({ id: v9001Uid('f'), name: String(name).slice(0, 120), kind: 'folder', size: 0, content: '', at: new Date().toLocaleString(), folder: V9001_FILE_FOLDER });
      v9001Save(); v9001RenderFiles(body); v9001Emit('file');
    };
    var imp = body.querySelector('#v9001Import');
    if (imp) imp.onchange = function () {
      var file = imp.files && imp.files[0];
      if (!file || typeof FileReader === 'undefined') return;
      var reader = new FileReader();
      reader.onload = function () {
        V9001.s.files.unshift({ id: v9001Uid('f'), name: String(file.name).slice(0, 120), kind: 'text', size: String(file.size || 0), content: String(reader.result || '').slice(0, 200000), at: new Date().toLocaleString(), folder: V9001_FILE_FOLDER });
        v9001Save(); v9001RenderFiles(body); v9001Toast(v9001T('v9001_imported')); v9001Emit('file');
      };
      reader.onerror = function () { v9001Toast(v9001T('v9001_import_fail')); };
      try { reader.readAsText(file); } catch (e) { v9001Toast(v9001T('v9001_import_fail')); }
    };
    body.querySelectorAll('[data-view-file]').forEach(function (b) {
      b.onclick = function () {
        var f = V9001.s.files.filter(function (x) { return x.id === b.dataset.viewFile; })[0];
        if (f) v9001Toast(v9001T('v9001_file_view', { n: f.name }));
      };
    });
    body.querySelectorAll('[data-edit-file]').forEach(function (b) {
      b.onclick = function () {
        var f = V9001.s.files.filter(function (x) { return x.id === b.dataset.editFile; })[0];
        if (!f) return;
        var text = window.prompt(v9001T('v9001_edit'), f.content || '');
        if (text === null) return;
        f.content = String(text).slice(0, 200000); f.size = f.content.length; f.at = new Date().toLocaleString();
        v9001Save(); v9001RenderFiles(body); v9001Emit('file');
      };
    });
    body.querySelectorAll('[data-del-file]').forEach(function (b) {
      b.onclick = function () {
        var f = V9001.s.files.filter(function (x) { return x.id === b.dataset.delFile; })[0];
        if (!f) return;
        V9001.s.files = V9001.s.files.filter(function (x) { return x.id !== f.id; });
        V9001.s.recycled.unshift(f); V9001.s.recycled = V9001.s.recycled.slice(0, 50);
        v9001Save(); v9001RenderFiles(body);
      };
    });
    var restore = body.querySelector('#v9001Restore');
    if (restore) restore.onclick = function () {
      if (!V9001.s.recycled.length) return;
      var f = V9001.s.recycled.shift();
      V9001.s.files.unshift(f); v9001Save(); v9001RenderFiles(body);
    };
    v9001BindExport(body, '#v9001FilesExport', function () { return { build: VTESTER9001.version, files: V9001.s.files, recycled: V9001.s.recycled }; });
  }

  /* ============================================================
     5. System Monitor 2.0
     ============================================================ */
  function v9001MetricSnapshot() {
    var heap = null, nodes = null;
    try { if (performance && performance.memory) heap = Math.round(performance.memory.usedJSHeapSize / 1048576); } catch (e) {}
    try { nodes = document.querySelectorAll('*').length; } catch (e) {}
    return {
      fps: Number(V9001.s.sys.fps) || 0,
      heap: heap,
      nodes: nodes,
      windows: (typeof state !== 'undefined' && state.openWindows) ? Object.keys(state.openWindows).length : 0,
      files: V9001.s.files.length,
      at: new Date().toLocaleTimeString()
    };
  }
  function v9001RenderSysmon(body) {
    var m = v9001MetricSnapshot();
    var hist = V9001.s.sys.history.slice(-24);
    var bars = hist.map(function (h) {
      return '<div class="v9001-bar" style="height:' + Math.max(4, Math.min(100, Number(h.fps) || 0)) + '%" title="' + v9001Esc(h.fps + ' fps') + '"></div>';
    }).join('') || '<div class="v9001-empty">' + v9001T('v9001_empty') + '</div>';
    var metrics = [
      ['v9001_m_fps', m.fps], ['v9001_m_heap', m.heap == null ? v9001T('v9001_unavailable') : m.heap + ' MB'],
      ['v9001_m_nodes', m.nodes], ['v9001_m_windows', m.windows], ['v9001_m_files', m.files]
    ];
    v9001Body(body, 'v9001-sysmon',
      v9001Head(v9001T('app_sysmon'), v9001T('v9001_sysmon_sub'), m.fps + ' FPS') +
      '<div class="v9001-metrics">' + metrics.map(function (x) {
        return '<div><b>' + v9001Esc(String(x[1])) + '</b><span>' + v9001Esc(v9001T(x[0])) + '</span></div>';
      }).join('') + '</div>' +
      (v9001Flag('sysmonGraph') ? '<h3>' + v9001Esc(v9001T('v9001_graph')) + '</h3><div class="v9001-bars">' + bars + '</div>' : '') +
      '<div class="v9001-actions"><button id="v9001MonToggle">' + (V9001.s.sys.running ? v9001T('v9001_stop') : v9001T('v9001_start')) + '</button>' +
      '<button id="v9001MonExport">' + v9001T('v9001_export') + '</button></div>' +
      '<p class="v9001-note">' + v9001Esc(v9001T('v9001_sysmon_note')) + '</p>');
    var toggle = body.querySelector('#v9001MonToggle');
    if (toggle) toggle.onclick = function () {
      if (V9001.s.sys.running) v9001StopMonitor(); else v9001StartMonitor(body);
      v9001RenderSysmon(body);
    };
    v9001BindExport(body, '#v9001MonExport', function () { return { build: VTESTER9001.version, samples: V9001.s.sys.history }; });
  }
  function v9001StartMonitor(body) {
    if (!v9001Flag('sysmonLive') || V9001.s.sys.running) return;
    V9001.s.sys.running = true;
    var frames = 0, last = Date.now(), raf = 0;
    function loop() { frames++; if (typeof requestAnimationFrame === 'function') raf = requestAnimationFrame(loop); }
    if (typeof requestAnimationFrame === 'function') loop();
    var timer = setInterval(function () {
      if (!v9001WindowLive('sysmon')) { v9001StopMonitor(); return; }
      var now = Date.now();
      V9001.s.sys.fps = Math.round(frames * 1000 / Math.max(1, now - last));
      frames = 0; last = now;
      if (v9001Flag('sysmonHistory')) {
        var snap = v9001MetricSnapshot();
        V9001.s.sys.history.push(snap);
        V9001.s.sys.history = V9001.s.sys.history.slice(-60);
        v9001Save();
      }
      v9001RenderSysmon(body);
    }, 900);
    V9001.timers.sysmon = { interval: timer, raf: raf };
  }
  function v9001StopMonitor() {
    var t = V9001.timers.sysmon;
    if (t) {
      try { clearInterval(t.interval); } catch (e) {}
      try { if (t.raf && typeof cancelAnimationFrame === 'function') cancelAnimationFrame(t.raf); } catch (e) {}
      V9001.timers.sysmon = null;
    }
    V9001.s.sys.running = false;
    v9001Save();
  }

  /* ============================================================
     6. Theme Studio 2.0
     ============================================================ */
  function v9001SetWall(n) {
    V9001.s.theme.wall = Math.max(1, Math.min(8, Number(n) || 1));
    v9001ApplyTheme();
  }
  function v9001ApplyTheme() {
    var t = V9001.s.theme;
    try {
      if (typeof state !== 'undefined' && state.theme) {
        state.theme.accent = t.accent;
        state.theme.wall = t.wall;
        if (state.v8 && state.v8.access) state.v8.access.contrast = !!t.contrast;
      }
      document.documentElement.style.fontSize = Math.max(80, Math.min(140, Number(t.fontScale) || 100)) + '%';
      if (typeof applyTheme === 'function') applyTheme();
      if (typeof savePrefs === 'function') savePrefs();
      if (typeof _apply === 'function') _apply();
    } catch (e) {}
    v9001Save();
    v9001Emit('theme');
  }
  function v9001RenderTheme(body) {
    var t = V9001.s.theme;
    var presets = ['#0067c0', '#7c3aed', '#0f9d58', '#c2410c', '#0369a1', '#be185d'];
    var walls = [1, 2, 3, 4, 5, 6, 7, 8];
    v9001Body(body, 'v9001-theme',
      v9001Head(v9001T('app_theme2'), v9001T('v9001_theme_sub'), t.accent) +
      '<div class="v9001-field"><b>' + v9001T('v9001_accent') + '</b><input type="color" id="v9001Accent" value="' + v9001Esc(t.accent) + '">' +
      '<div class="v9001-mini">' + presets.map(function (c) {
        return '<button data-accent="' + c + '" style="background:' + c + '" title="' + c + '"></button>';
      }).join('') + '</div></div>' +
      '<div class="v9001-field"><b>' + v9001T('v9001_wallpaper') + '</b><div class="v9001-mini">' +
      walls.map(function (w) {
        return '<button data-wall="' + w + '" class="' + (Number(t.wall) === w ? 'on' : '') + '">' + w + '</button>';
      }).join('') + '</div></div>' +
      '<div class="v9001-field"><b>' + v9001T('v9001_contrast') + '</b><label><input type="checkbox" id="v9001Contrast" ' + (t.contrast ? 'checked' : '') + '> ' + v9001T('v9001_on') + '</label></div>' +
      '<div class="v9001-field"><b>' + v9001T('v9001_fontscale') + '</b><input type="range" id="v9001Font" min="80" max="140" value="' + (t.fontScale || 100) + '"></div>' +
      '<div class="v9001-field"><b>' + v9001T('v9001_autowall') + '</b><select id="v9001AutoWall">' +
      [[0, 'v9001_off'], [30, 'v9001_30s'], [60, 'v9001_60s']].map(function (o) {
        return '<option value="' + o[0] + '" ' + (Number(t.autoWall) === o[0] ? 'selected' : '') + '>' + v9001T(o[1]) + '</option>';
      }).join('') + '</select></div>' +
      '<div class="v9001-actions"><button id="v9001ThemeApply">' + v9001T('v9001_apply') + '</button>' +
      '<button id="v9001ThemeExport">' + v9001T('v9001_export') + '</button></div>' +
      '<p class="v9001-note">' + v9001Esc(v9001T('v9001_theme_note')) + '</p>');
    var color = body.querySelector('#v9001Accent');
    if (color) color.onchange = function () { t.accent = color.value; v9001ApplyTheme(); };
    body.querySelectorAll('[data-accent]').forEach(function (b) { b.onclick = function () { t.accent = b.dataset.accent; v9001ApplyTheme(); v9001RenderTheme(body); }; });
    body.querySelectorAll('[data-wall]').forEach(function (b) { b.onclick = function () { v9001SetWall(b.dataset.wall); v9001RenderTheme(body); }; });
    var contrast = body.querySelector('#v9001Contrast');
    if (contrast) contrast.onchange = function () { t.contrast = contrast.checked; v9001ApplyTheme(); };
    var font = body.querySelector('#v9001Font');
    if (font) font.oninput = function () { t.fontScale = Number(font.value); v9001ApplyTheme(); };
    var auto = body.querySelector('#v9001AutoWall');
    if (auto) auto.onchange = function () { t.autoWall = Number(auto.value); v9001StartWallpaper(); v9001Save(); };
    var apply = body.querySelector('#v9001ThemeApply');
    if (apply) apply.onclick = function () { v9001ApplyTheme(); v9001Toast(v9001T('v9001_saved')); };
    v9001BindExport(body, '#v9001ThemeExport', function () { return { build: VTESTER9001.version, theme: t }; });
  }
  function v9001StartWallpaper() {
    try { clearInterval(V9001.timers.wallpaper); } catch (e) {}
    V9001.timers.wallpaper = null;
    var sec = Number(V9001.s.theme.autoWall) || 0;
    if (!sec) return;
    V9001.timers.wallpaper = setInterval(function () {
      if (!v9001WindowLive('theme2')) { try { clearInterval(V9001.timers.wallpaper); } catch (e) {} return; }
      v9001SetWall(((V9001.s.theme.wall || 1) % 8) + 1);
    }, sec * 1000);
  }

  /* ============================================================
     7. Key Map 2.0
     ============================================================ */
  function v9001Combo(e) {
    var parts = [];
    if (e.ctrlKey) parts.push('Ctrl');
    if (e.altKey) parts.push('Alt');
    if (e.shiftKey) parts.push('Shift');
    var key = String(e.key || '').toLowerCase();
    if (['control', 'alt', 'shift', 'meta'].indexOf(key) >= 0) return '';
    parts.push(key.length === 1 ? key.toUpperCase() : key.charAt(0).toUpperCase() + key.slice(1));
    return parts.join('+');
  }
  function v9001DispatchKey(e) {
    if (!v9001Flag('keyDispatch')) return;
    var combo = v9001Combo(e);
    if (!combo) return;
    var hit = V9001.s.keys.filter(function (k) { return k.on && String(k.combo).toLowerCase() === combo.toLowerCase(); })[0];
    if (!hit) return;
    e.preventDefault();
    v9001RunAction(hit.action, hit.label);
  }
  function v9001RenderKeys(body) {
    var counts = {};
    V9001.s.keys.forEach(function (k) { if (k.on) counts[String(k.combo)] = (counts[String(k.combo)] || 0) + 1; });
    var rows = V9001.s.keys.map(function (k) {
      var conflict = v9001Flag('keyConflict') && counts[String(k.combo)] > 1;
      return '<div class="v9001-row"><div class="v9001-rowtop"><b>' + v9001Esc(k.combo) + '</b>' +
        (conflict ? '<span class="v9001-tag bad">' + v9001T('v9001_conflict') + '</span>' : '') + '</div>' +
        '<p>' + v9001Esc(k.label) + ' → ' + v9001Esc(k.action) + '</p>' +
        '<div class="v9001-mini"><button data-key-on="' + v9001Esc(k.id) + '">' + (k.on ? v9001T('v9001_on') : v9001T('v9001_off')) + '</button>' +
        '<button data-key-test="' + v9001Esc(k.id) + '">' + v9001T('v9001_test') + '</button>' +
        '<button data-key-del="' + v9001Esc(k.id) + '">' + v9001T('v9001_delete') + '</button></div></div>';
    }).join('') || '<div class="v9001-empty">' + v9001T('v9001_empty') + '</div>';
    v9001Body(body, 'v9001-keys',
      v9001Head(v9001T('app_keymap9001'), v9001T('v9001_keys_sub'), V9001.s.keys.length + ' KEYS') +
      '<div class="v9001-actions"><button id="v9001KeyAdd">' + v9001T('v9001_add') + '</button>' +
      '<button id="v9001KeysExport">' + v9001T('v9001_export') + '</button></div>' +
      '<div class="v9001-list">' + rows + '</div>' +
      '<p class="v9001-note">' + v9001Esc(v9001T('v9001_keys_note')) + '</p>');
    var add = body.querySelector('#v9001KeyAdd');
    if (add) add.onclick = function () {
      var combo = window.prompt(v9001T('v9001_combo'), 'Ctrl+Alt+K');
      if (!combo) return;
      var action = window.prompt(v9001T('v9001_action'), 'toast') || 'toast';
      V9001.s.keys.push({ id: v9001Uid('k'), combo: String(combo).slice(0, 40), action: String(action).slice(0, 80), label: String(combo), on: true });
      v9001Save(); v9001RenderKeys(body);
    };
    body.querySelectorAll('[data-key-on],[data-key-test],[data-key-del]').forEach(function (b) {
      b.onclick = function () {
        var k = V9001.s.keys.filter(function (x) { return x.id === (b.dataset.keyOn || b.dataset.keyTest || b.dataset.keyDel); })[0];
        if (!k) return;
        if (b.dataset.keyOn) k.on = !k.on;
        else if (b.dataset.keyTest) { v9001RunAction(k.action, k.label); v9001Toast(v9001T('v9001_tested')); }
        else V9001.s.keys = V9001.s.keys.filter(function (x) { return x.id !== k.id; });
        v9001Save(); v9001RenderKeys(body);
      };
    });
    v9001BindExport(body, '#v9001KeysExport', function () { return { build: VTESTER9001.version, keys: V9001.s.keys }; });
  }

  /* ============================================================
     8. Task Automation 2.0
     ============================================================ */
  var V9001_EVENTS = ['notify', 'desk', 'power', 'file', 'open', 'theme', 'startup'];
  var V9001_ACTIONS = ['toast', 'sound', 'notify', 'wall:next', 'desk:next', 'open:epic9001'];
  function v9001RenderTasks(body) {
    var rows = V9001.s.rules.map(function (r) {
      return '<div class="v9001-row"><div class="v9001-rowtop"><b>' + v9001Esc(r.name) + '</b>' +
        '<span class="v9001-tag">' + v9001Esc(r.event) + ' → ' + v9001Esc(r.action) + '</span></div>' +
        '<p>' + v9001Esc(r.payload || '') + '</p><div class="v9001-mini">' +
        '<button data-rule-on="' + v9001Esc(r.id) + '">' + (r.enabled ? v9001T('v9001_on') : v9001T('v9001_off')) + '</button>' +
        '<button data-rule-test="' + v9001Esc(r.id) + '">' + v9001T('v9001_test') + '</button>' +
        '<button data-rule-del="' + v9001Esc(r.id) + '">' + v9001T('v9001_delete') + '</button></div></div>';
    }).join('') || '<div class="v9001-empty">' + v9001T('v9001_empty') + '</div>';
    var log = V9001.s.logs.slice(0, 8).map(function (l) {
      return '<div>' + v9001Esc(l.at) + ' · ' + v9001Esc(l.event) + ' → ' + v9001Esc(l.action) + '</div>';
    }).join('') || v9001T('v9001_empty');
    v9001Body(body, 'v9001-tasks',
      v9001Head(v9001T('app_tasks9001'), v9001T('v9001_tasks_sub'), V9001.s.rules.length + ' RULES') +
      '<div class="v9001-field"><b>' + v9001T('v9001_rulename') + '</b><input id="v9001RuleName" placeholder="' + v9001Esc(v9001T('v9001_rulename')) + '"></div>' +
      '<div class="v9001-field"><b>' + v9001T('v9001_event') + '</b><select id="v9001RuleEvent">' +
      V9001_EVENTS.map(function (e) { return '<option value="' + e + '">' + e + '</option>'; }).join('') + '</select>' +
      '<b>' + v9001T('v9001_action') + '</b><select id="v9001RuleAction">' +
      V9001_ACTIONS.map(function (a) { return '<option value="' + a + '">' + a + '</option>'; }).join('') + '</select>' +
      '<input id="v9001RulePayload" placeholder="' + v9001Esc(v9001T('v9001_payload')) + '"></div>' +
      '<div class="v9001-actions"><button id="v9001RuleAdd">' + v9001T('v9001_add') + '</button>' +
      '<button id="v9001TasksExport">' + v9001T('v9001_export') + '</button></div>' +
      '<div class="v9001-list">' + rows + '</div>' +
      '<h3>' + v9001T('v9001_log') + '</h3><div class="v9001-log">' + log + '</div>');
    var add = body.querySelector('#v9001RuleAdd');
    if (add) add.onclick = function () {
      var name = String((body.querySelector('#v9001RuleName') || {}).value || '').trim();
      if (!name) { v9001Toast(v9001T('v9001_need_name')); return; }
      V9001.s.rules.push({
        id: v9001Uid('r'), name: name.slice(0, 80),
        event: String(body.querySelector('#v9001RuleEvent').value),
        action: String(body.querySelector('#v9001RuleAction').value),
        payload: String((body.querySelector('#v9001RulePayload') || {}).value || '').slice(0, 120),
        enabled: true
      });
      v9001Save(); v9001RenderTasks(body);
    };
    body.querySelectorAll('[data-rule-on],[data-rule-test],[data-rule-del]').forEach(function (b) {
      b.onclick = function () {
        var id = b.dataset.ruleOn || b.dataset.ruleTest || b.dataset.ruleDel;
        var r = V9001.s.rules.filter(function (x) { return x.id === id; })[0];
        if (!r) return;
        if (b.dataset.ruleOn) r.enabled = !r.enabled;
        else if (b.dataset.ruleTest) v9001RunAction(r.action, r.payload);
        else V9001.s.rules = V9001.s.rules.filter(function (x) { return x.id !== id; });
        v9001Save(); v9001RenderTasks(body);
      };
    });
    v9001BindExport(body, '#v9001TasksExport', function () { return { build: VTESTER9001.version, rules: V9001.s.rules, logs: V9001.s.logs }; });
  }

  /* ============================================================
     9. Epic overview + audit
     ============================================================ */
  var V9001_MODULES = [
    ['notify2', 'v9001_card_notify', 'v9001_card_notify_d'],
    ['quick2', 'v9001_card_quick', 'v9001_card_quick_d'],
    ['desk2', 'v9001_card_desk', 'v9001_card_desk_d'],
    ['files3', 'v9001_card_files', 'v9001_card_files_d'],
    ['sysmon', 'v9001_card_sys', 'v9001_card_sys_d'],
    ['theme2', 'v9001_card_theme', 'v9001_card_theme_d'],
    ['keymap9001', 'v9001_card_keys', 'v9001_card_keys_d'],
    ['tasks9001', 'v9001_card_tasks', 'v9001_card_tasks_d'],
    ['epic9001', 'v9001_card_epic', 'v9001_card_epic_d']
  ];
  function v9001Audit() {
    var prev = window.__simulator7130 && typeof window.__simulator7130.audit === 'function'
      ? window.__simulator7130.audit() : null;
    return {
      build: VTESTER9001.version,
      flags: { total: V9001_KEYS.length, enabled: v9001OnCount(), states: JSON.parse(JSON.stringify(V9001.s.flags)) },
      modules: VTESTER9001.types.slice(),
      registered: VTESTER9001.types.every(function (t) { return typeof V27 !== 'undefined' && V27.types.indexOf(t) >= 0; }),
      counts: { notices: V9001.s.notices.length, files: V9001.s.files.length, desks: V9001.s.desks.length, keys: V9001.s.keys.length, rules: V9001.s.rules.length },
      hooks: {
        notify: typeof v9001NotifyAdd === 'function' && /v9001Emit\('notify'\)/.test(String(v9001NotifyAdd)),
        desk: typeof v9001SwitchDesk === 'function' && /v9001Emit\('desk'\)/.test(String(v9001SwitchDesk)),
        file: typeof v9001RenderFiles === 'function' && /v9001Emit\('file'\)/.test(String(v9001RenderFiles)),
        keys: typeof document.addEventListener === 'function'
      },
      previousBuild: prev ? prev.build : '36.0.26310.7130',
      previousFlags: prev ? prev.flags : null
    };
  }
  function v9001RenderEpic(body) {
    var audit = v9001Audit();
    var cards = V9001_MODULES.map(function (m) {
      return '<button class="v9001-card" data-open-app="' + m[0] + '"><b>' + v9001Esc(v9001T(m[1])) + '</b>' +
        '<span>' + v9001Esc(v9001T(m[2])) + '</span></button>';
    }).join('');
    v9001Body(body, 'v9001-epic',
      v9001Head(v9001T('app_epic9001'), v9001T('v9001_epic_sub'), 'MEGA') +
      '<div class="v9001-summary"><b>' + audit.flags.enabled + '/' + audit.flags.total + '</b><span>' + v9001T('v9001_on_count') + '</span>' +
      '<button id="v9001FlagsAll">' + v9001T('v9001_all_on') + '</button>' +
      '<button id="v9001FlagsReset">' + v9001T('v9001_reset') + '</button>' +
      '<button id="v9001EpicExport">' + v9001T('v9001_export') + '</button></div>' +
      '<div class="v9001-cards">' + cards + '</div>' +
      '<div class="v9001-audit"><div><span>' + v9001T('v9001_a_build') + '</span><b>' + audit.build + '</b></div>' +
      '<div><span>' + v9001T('v9001_a_prev') + '</span><b>' + audit.previousBuild + '</b></div>' +
      '<div><span>' + v9001T('v9001_a_registered') + '</span><b>' + (audit.registered ? v9001T('v9001_ok') : v9001T('v9001_fail')) + '</b></div>' +
      '<div><span>' + v9001T('v9001_a_counts') + '</span><b>' + audit.counts.notices + '/' + audit.counts.files + '/' + audit.counts.keys + '</b></div></div>');
    body.querySelectorAll('[data-open-app]').forEach(function (b) { b.onclick = function () { AppWindows.open(b.dataset.openApp); }; });
    var all = body.querySelector('#v9001FlagsAll');
    if (all) all.onclick = function () { V9001_KEYS.forEach(function (k) { V9001.s.flags[k] = true; }); v9001Save(); v9001RenderEpic(body); };
    var reset = body.querySelector('#v9001FlagsReset');
    if (reset) reset.onclick = function () { V9001_KEYS.forEach(function (k) { V9001.s.flags[k] = true; }); v9001Save(); v9001RenderEpic(body); };
    v9001BindExport(body, '#v9001EpicExport', v9001Audit);
  }

  /* ============================================================
     Registration
     ============================================================ */
  var V9001_PAGES = [
    ['notify2', 'set_notify2', '<svg viewBox="0 0 16 16"><path d="M3 11V6a5 5 0 0 1 10 0v5l2 1H1z" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>'],
    ['quick2', 'set_quick2', '<svg viewBox="0 0 16 16"><path d="M2 5h12M2 11h12" stroke="currentColor" stroke-width="1.2"/><circle cx="6" cy="5" r="2" fill="currentColor"/><circle cx="11" cy="11" r="2" fill="currentColor"/></svg>'],
    ['desk2', 'set_desk2', '<svg viewBox="0 0 16 16"><rect x="1.5" y="3" width="13" height="9" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M6 12v1M10 12v1" stroke="currentColor" stroke-width="1.2"/></svg>'],
    ['files3', 'set_files3', '<svg viewBox="0 0 16 16"><path d="M2 4h4l2 2h6v6H2z" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>'],
    ['sysmon', 'set_sysmon', '<svg viewBox="0 0 16 16"><path d="M2 12h3l2-6 2 8 2-5 3 3" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>'],
    ['theme2', 'set_theme2', '<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="6" fill="none" stroke="currentColor" stroke-width="1.2"/><circle cx="5.5" cy="6" r="1" fill="currentColor"/><circle cx="9" cy="5" r="1" fill="currentColor"/><circle cx="10" cy="9" r="1" fill="currentColor"/></svg>'],
    ['keymap9001', 'set_keymap9001', '<svg viewBox="0 0 16 16"><rect x="1" y="4" width="14" height="8" rx="2" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M4 7h1M7 7h1M10 7h1M4 10h8" stroke="currentColor" stroke-width="1.1"/></svg>'],
    ['tasks9001', 'set_tasks9001', '<svg viewBox="0 0 16 16"><path d="M5 4l3 3 4-5M4 10h8" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>'],
    ['epic9001', 'set_epic9001', '<svg viewBox="0 0 16 16"><path d="M8 1l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>']
  ];
  if (typeof AppWindows !== 'undefined') {
    var v9001RenderOld = AppWindows._renderContent;
    AppWindows._renderContent = function (win, type, opts) {
      if (type === 'notify2') return v9001RenderNotify(win.querySelector('.win-body'));
      if (type === 'quick2') return v9001RenderQuick(win.querySelector('.win-body'));
      if (type === 'desk2') return v9001RenderDesks(win.querySelector('.win-body'));
      if (type === 'files3') return v9001RenderFiles(win.querySelector('.win-body'));
      if (type === 'sysmon') return v9001RenderSysmon(win.querySelector('.win-body'));
      if (type === 'theme2') return v9001RenderTheme(win.querySelector('.win-body'));
      if (type === 'keymap9001') return v9001RenderKeys(win.querySelector('.win-body'));
      if (type === 'tasks9001') return v9001RenderTasks(win.querySelector('.win-body'));
      if (type === 'epic9001') return v9001RenderEpic(win.querySelector('.win-body'));
      return v9001RenderOld.call(this, win, type, opts);
    };
    var v9001TitleOld = AppWindows._defaultTitle;
    AppWindows._defaultTitle = function (type) {
      var page = V9001_PAGES.filter(function (p) { return p[0] === type; })[0];
      if (page) return v9001T('app_' + type);
      return v9001TitleOld.call(this, type);
    };
    var v9001IconOld = AppWindows._defaultIcon;
    AppWindows._defaultIcon = function (type) {
      var page = V9001_PAGES.filter(function (p) { return p[0] === type; })[0];
      if (page) return page[2];
      return v9001IconOld.call(this, type);
    };
  }
  if (typeof V27 !== 'undefined') V27.types = V27.types.concat(VTESTER9001.types);
  if (typeof V231_CATS !== 'undefined') {
    V231_CATS.notify2 = 'system'; V231_CATS.quick2 = 'system'; V231_CATS.desk2 = 'system';
    V231_CATS.files3 = 'files'; V231_CATS.sysmon = 'system'; V231_CATS.theme2 = 'personalization';
    V231_CATS.keymap9001 = 'system'; V231_CATS.tasks9001 = 'system'; V231_CATS.epic9001 = 'system';
  }
  if (typeof V34B2_PAGES !== 'undefined') {
    V9001_PAGES.forEach(function (p, i) { V34B2_PAGES.splice(1 + i, 0, p); });
  }
  var v9001BuildOld = v34b2BuildPage;
  v34b2BuildPage = function (body, page) {
    var found = V9001_PAGES.filter(function (p) { return p[0] === page; })[0];
    if (found && typeof v34b2Group === 'function') {
      var h = {}; V34B2.handlers = h;
      h[page] = function () { AppWindows.open(page); };
      return [v34b2Group(v9001T(found[1]), [v34b2Link(page, v9001T('app_' + page), v9001T('v9001_link_' + page))])];
    }
    return v9001BuildOld.call(this, body, page);
  };
  var v9001ChecksOld = v34bChecks;
  v34bChecks = function () {
    var a = v9001Audit();
    return v9001ChecksOld().concat([
      ['v9001_diag_flags', a.flags.total === 28 && a.flags.enabled === 28],
      ['v9001_diag_apps', a.registered],
      ['v9001_diag_notify', a.hooks.notify],
      ['v9001_diag_desk', a.hooks.desk],
      ['v9001_diag_files', a.hooks.file],
      ['v9001_diag_keys', a.hooks.keys]
    ]);
  };
  var v9001CmdsOld = v27Commands;
  v27Commands = function () {
    return v9001CmdsOld().concat(VTESTER9001.types.map(function (t) {
      return { id: 'app:' + t, group: 'apps', label: v9001T('app_' + t), mark: '9K' };
    }));
  };
  document.addEventListener('langchange', function () {
    $$('.app-window').forEach(function (win) {
      if (VTESTER9001.types.indexOf(win.dataset.type) >= 0) AppWindows._renderContent(win, win.dataset.type);
    });
  });
  document.addEventListener('keydown', v9001DispatchKey, true);

  v9001Load();
  v9001ApplyQuick();
  v9001StartWallpaper();
  v9001Emit('startup');
  window.__simulator9001 = {
    version: VTESTER9001.version,
    modules: VTESTER9001.types,
    flags: { all: V9001_KEYS.slice(), is: v9001Flag, set: v9001SetFlag, count: v9001OnCount },
    audit: v9001Audit,
    emit: v9001Emit,
    notify: v9001NotifyAdd,
    switchDesk: v9001SwitchDesk,
    keyDispatch: v9001DispatchKey,
    state: V9001
  };
