  /* ============================================================
     Windows Simulator Tester 26310.2102
     File management + Debugging API
     ============================================================ */
  var VTESTER2102 = {
    version: '36.0.26310.2102',
    types: ['filemanager', 'debugtools'],
    key: 'win11_tester2102_state',
    files: [],
    logs: [],
    launched: false,
    b64Seed: ''
  };
  var VTESTER2102_ARGS = [
    'changeUI', 'clickON', 'newFile', 'LocalhostStarting', 'ChangeLocalhost',
    'disconnectLocalhost', 'base64Test', 'merge', 'editionChange', 'ver',
    'openGithub', 'base64', 'testbuild', 'mergeNewestFile', 'buildmulti'
  ];
  VTESTER2102.s = { localhostPort: '8765', edition: 'Tester', offline: false, clickOn: false };
  try {
    var _t2102 = JSON.parse(localStorage.getItem(VTESTER2102.key) || '{}');
    if (_t2102 && typeof _t2102 === 'object') {
      Object.keys(VTESTER2102.s).forEach(function (k) { if (typeof _t2102[k] !== 'undefined') VTESTER2102.s[k] = _t2102[k]; });
    }
  } catch (e) {}
  function t2102Save() { try { localStorage.setItem(VTESTER2102.key, JSON.stringify(VTESTER2102.s)); } catch (e) {} }
  function t2102T(k) { return _t(k) || k; }
  function t2102Esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function t2102Size(n) {
    if (n < 1024) return n + ' B';
    if (n < 1048576) return (n / 1024).toFixed(1) + ' KB';
    return (n / 1048576).toFixed(1) + ' MB';
  }
  function t2102Head(title, sub, extra) {
    return '<div class="v29-head"><div><h2>' + t2102Esc(title) + '</h2><p>' + t2102Esc(sub) + '</p></div>' + (extra || '') + '</div>';
  }
  function t2102Log(msg, level) {
    VTESTER2102.logs.unshift({ t: new Date().toLocaleTimeString(), msg: String(msg), level: level || 'info' });
    VTESTER2102.logs = VTESTER2102.logs.slice(0, 60);
  }
  function t2102Download(data, name, type) {
    var url = URL.createObjectURL(new Blob([data], { type: type || 'application/octet-stream' }));
    var a = document.createElement('a'); a.href = url; a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
  }

  /* ---------- File management ---------- */
  function t2102AddFiles(files, handles) {
    var list = Array.prototype.slice.call(files || []);
    list.forEach(function (f, i) {
      VTESTER2102.files.unshift({ name: f.name, size: f.size, type: f.type, file: f, handle: handles && handles[i] });
    });
    VTESTER2102.files = VTESTER2102.files.slice(0, 100);
  }
  function t2102RenderFiles(body) {
    if (!body) return;
    var filter = (body.querySelector('#t2102Search') && body.querySelector('#t2102Search').value || '').toLowerCase();
    var rows = VTESTER2102.files.filter(function (f) { return !filter || f.name.toLowerCase().indexOf(filter) >= 0; });
    body.className = 'v29-app t2102-app';
    body.innerHTML = t2102Head(t2102T('app_filemanager'), t2102T('fm_sub'), '<span class="t2102-chip">FILE MGMT</span>') +
      '<div class="t2102-tools"><label class="t2102-btn">' + t2102Esc(t2102T('fm_open_files')) + '<input id="t2102Files" type="file" multiple hidden></label>' +
      '<label class="t2102-btn">' + t2102Esc(t2102T('fm_open_folder')) + '<input id="t2102Folder" type="file" webkitdirectory multiple hidden></label>' +
      (window.showDirectoryPicker ? '<button id="t2102Dir">' + t2102Esc(t2102T('fm_system_dir')) + '</button>' : '') +
      '<button id="t2102New">' + t2102Esc(t2102T('fm_new')) + '</button>' +
      '<input id="t2102Search" placeholder="' + t2102Esc(t2102T('fm_search')) + '"></div>' +
      '<div class="t2102-list">' + (rows.length ? rows.map(function (f) {
        var i = VTESTER2102.files.indexOf(f);
        return '<div class="t2102-row"><span class="t2102-icon">' + (f.handle ? 'DIR' : 'FILE') + '</span>' +
          '<div><b>' + t2102Esc(f.name) + '</b><small>' + t2102Size(f.size) + ' · ' + t2102Esc(f.type || t2102T('fm_file')) + '</small></div>' +
          '<button data-act="view" data-i="' + i + '">' + t2102Esc(t2102T('fm_view')) + '</button>' +
          '<button data-act="rename" data-i="' + i + '">' + t2102Esc(t2102T('fm_rename')) + '</button>' +
          '<button data-act="delete" data-i="' + i + '">' + t2102Esc(t2102T('fm_delete')) + '</button></div>';
      }).join('') : '<div class="t2102-empty">' + t2102Esc(t2102T('fm_empty')) + '</div>') + '</div>' +
      '<textarea id="t2102Text" class="t2102-text" placeholder="' + t2102Esc(t2102T('fm_content')) + '"></textarea>' +
      '<div class="t2102-tools"><button id="t2102Save">' + t2102Esc(t2102T('fm_save')) + '</button><span id="t2102Status" class="t2102-status"></span></div>';
    var fi = body.querySelector('#t2102Files');
    fi.onchange = function () { t2102AddFiles(fi.files); t2102RenderFiles(body); };
    var fo = body.querySelector('#t2102Folder');
    fo.onchange = function () {
      var arr = Array.prototype.slice.call(fo.files || []).map(function (f) {
        return { name: f.webkitRelativePath || f.name, size: f.size, type: f.type, file: f };
      });
      VTESTER2102.files = arr.concat(VTESTER2102.files).slice(0, 100);
      t2102RenderFiles(body);
    };
    var dir = body.querySelector('#t2102Dir');
    if (dir) dir.onclick = function () {
      window.showDirectoryPicker().then(async function (handle) {
        var files = [], handles = [];
        for await (var entry of handle.values()) {
          if (entry.kind === 'file') { files.push(await entry.getFile()); handles.push(entry); }
        }
        t2102AddFiles(files, handles); t2102RenderFiles(body);
        t2102Log('showDirectoryPicker: ' + files.length, 'ok');
      }).catch(function () {});
    };
    var search = body.querySelector('#t2102Search');
    search.oninput = function () {
      var pos = search.selectionStart, val = search.value;
      t2102RenderFiles(body);
      var s = body.querySelector('#t2102Search'); s.value = val; s.focus(); s.setSelectionRange(pos, pos);
    };
    body.querySelector('#t2102New').onclick = function () {
      var name = window.prompt(t2102T('fm_new_name'), 'new-file.txt'); if (!name) return;
      VTESTER2102.files.unshift({ name: name, size: 0, type: 'text/plain', file: new File([''], name, { type: 'text/plain' }) });
      t2102RenderFiles(body);
    };
    body.querySelectorAll('[data-act]').forEach(function (b) {
      b.onclick = function () {
        var f = VTESTER2102.files[Number(b.dataset.i)]; if (!f) return;
        if (b.dataset.act === 'view') {
          var r = new FileReader();
          r.onload = function () { body.querySelector('#t2102Text').value = String(r.result || '').slice(0, 200000); };
          r.readAsText(f.file);
        } else if (b.dataset.act === 'rename') {
          var name = window.prompt(t2102T('fm_new_name'), f.name); if (!name) return;
          if (f.handle && f.handle.rename) { f.handle.rename(name).then(function () { f.name = name; t2102RenderFiles(body); }).catch(function () {}); }
          else { f.name = name; t2102RenderFiles(body); }
        } else if (b.dataset.act === 'delete') {
          if (!window.confirm(t2102T('fm_delete_confirm'))) return;
          if (f.handle && f.handle.remove) f.handle.remove().catch(function () {});
          VTESTER2102.files.splice(Number(b.dataset.i), 1); t2102RenderFiles(body);
        }
      };
    });
    body.querySelector('#t2102Save').onclick = function () {
      var text = body.querySelector('#t2102Text').value || '';
      var name = window.prompt(t2102T('fm_save_name'), 'winexplore-note.txt'); if (!name) return;
      if (window.showSaveFilePicker) {
        window.showSaveFilePicker({ suggestedName: name, types: [{ description: 'Text', accept: { 'text/plain': ['.txt'] } }] }).then(function (h) {
          return h.createWritable().then(function (w) { return w.write(text).then(function () { return w.close(); }); });
        }).then(function () { body.querySelector('#t2102Status').textContent = t2102T('fm_saved'); }).catch(function () {});
      } else { t2102Download(text, name, 'text/plain;charset=utf-8'); body.querySelector('#t2102Status').textContent = t2102T('fm_saved'); }
    };
    if (VTESTER2102.newFilePending) {
      VTESTER2102.newFilePending = false;
      VTESTER2102.files.unshift({ name: 'new-file.txt', size: 0, type: 'text/plain', file: new File([''], 'new-file.txt', { type: 'text/plain' }) });
      t2102RenderFiles(body);
    }
  }

  /* ---------- Debugging API ---------- */
  function t2102ArgsFromUrl() {
    try {
      var p = new URLSearchParams(location.search);
      var devtools = p.get('devtools') || '';
      var raw = p.get('debug') || p.get('args') || '';
      if (!raw && devtools) raw = 'testbuild';
      return raw.split(/[,\s]+/).filter(Boolean);
    } catch (e) { return []; }
  }
  function t2102RenderDebug(body) {
    if (!body) return;
    body.className = 'v29-app t2102-app';
    body.innerHTML = t2102Head(t2102T('app_debugtools'), t2102T('dbg_sub'), '<span class="t2102-chip">DEBUG API</span>') +
      '<div class="t2102-tools"><button id="t2102RunAll">' + t2102Esc(t2102T('dbg_run_all')) + '</button>' +
      '<label class="t2102-btn">' + t2102Esc(t2102T('dbg_merge_file')) + '<input id="t2102MergeInput" type="file" accept="application/json,.json" hidden></label></div>' +
      '<div class="t2102-grid">' + VTESTER2102_ARGS.map(function (a) {
        return '<button data-arg="' + a + '">' + t2102Esc(a) + '</button>';
      }).join('') + '</div>' +
      '<div class="t2102-console" id="t2102Console">' + VTESTER2102.logs.map(function (l) {
        return '<div class="' + l.level + '"><span>' + t2102Esc(l.t) + '</span>' + t2102Esc(l.msg) + '</div>';
      }).join('') + '</div>';
    body.querySelectorAll('[data-arg]').forEach(function (b) {
      b.onclick = function () { t2102RunArg(b.dataset.arg, body); };
    });
    body.querySelector('#t2102RunAll').onclick = function () {
      VTESTER2102_ARGS.forEach(function (a) { t2102RunArg(a, body); });
    };
    body.querySelector('#t2102MergeInput').onchange = function () {
      var f = this.files && this.files[0]; if (!f) return;
      var r = new FileReader();
      r.onload = function () {
        try {
          var data = JSON.parse(r.result || '{}');
          Object.keys(data).forEach(function (k) { if (k.indexOf('win11_') === 0 || k.indexOf('winexplore_') === 0) localStorage.setItem(k, data[k]); });
          t2102Log('mergeNewestFile: ok', 'ok');
        } catch (e) { t2102Log('mergeNewestFile: invalid JSON', 'err'); }
        t2102RenderDebug(body);
      };
      r.readAsText(f);
    };
  }
  function t2102RunArg(arg, body) {
    t2102Log('> ' + arg);
    if (arg === 'changeUI') {
      document.body.classList.toggle('v70a-visual');
      document.body.classList.toggle('v70a-focus');
      t2102Log('changeUI: toggled visual/focus layer', 'ok');
    } else if (arg === 'clickON') {
      VTESTER2102.s.clickOn = !VTESTER2102.s.clickOn; t2102Save();
      document.body.classList.toggle('t2102-clickon', VTESTER2102.s.clickOn);
      t2102Log('clickON: ' + VTESTER2102.s.clickOn, 'ok');
    } else if (arg === 'newFile') {
      VTESTER2102.newFilePending = true; AppWindows.open('filemanager');
      t2102Log('newFile: file manager opened', 'ok');
    } else if (arg === 'LocalhostStarting') {
      t2102Log('LocalhostStarting: http://localhost:' + VTESTER2102.s.localhostPort + ' — run python serve.py', 'ok');
    } else if (arg === 'ChangeLocalhost') {
      var port = window.prompt(t2102T('dbg_port'), VTESTER2102.s.localhostPort);
      if (port) { VTESTER2102.s.localhostPort = port; t2102Save(); t2102Log('ChangeLocalhost: ' + port, 'ok'); }
    } else if (arg === 'disconnectLocalhost') {
      VTESTER2102.s.offline = true; t2102Save();
      t2102Log('disconnectLocalhost: offline flag set', 'warn');
    } else if (arg === 'base64Test' || arg === 'base64') {
      VTESTER2102.b64Seed = arg === 'base64Test' ? 'V2luZXhwbG9yZSAyMTAy' : '';
      AppWindows.open('base64');
      t2102Log(arg + ': base64 tool opened', 'ok');
    } else if (arg === 'merge') {
      AppWindows.open('mergehub'); t2102Log('merge: merge hub opened', 'ok');
    } else if (arg === 'editionChange') {
      var ed = window.prompt(t2102T('dbg_edition'), VTESTER2102.s.edition);
      if (ed) { VTESTER2102.s.edition = ed; t2102Save(); t2102Log('editionChange: ' + ed, 'ok'); }
    } else if (arg === 'ver') {
      AppWindows.open('buildinfo'); t2102Log('ver: ' + VTESTER2102.version, 'ok');
    } else if (arg === 'openGithub') {
      window.open('https://github.com/Chentiansuing/Windows-Simulator-Tester', '_blank');
      t2102Log('openGithub: launched', 'ok');
    } else if (arg === 'testbuild') {
      var checks = typeof v34bChecks === 'function' ? v34bChecks() : [];
      var pass = checks.filter(function (c) { return c[1]; }).length;
      t2102Log('testbuild: ' + pass + '/' + checks.length + ' checks passed', pass === checks.length ? 'ok' : 'warn');
    } else if (arg === 'mergeNewestFile') {
      var input = document.querySelector('#t2102MergeInput'); if (input) input.click();
      t2102Log('mergeNewestFile: choose a JSON file', 'warn');
    } else if (arg === 'buildmulti') {
      t2102Log('buildmulti: source pipeline ready — work/build_multi.py', 'ok');
      AppWindows.open('settings');
    } else {
      t2102Log('unknown parameter: ' + arg, 'err');
    }
    if (body) t2102RenderDebug(body);
  }

  /* ---------- Register ---------- */
  var t2102RenderOld = AppWindows._renderContent;
  AppWindows._renderContent = function (win, type, opts) {
    var body = win.querySelector('.win-body');
    if (type === 'filemanager') return t2102RenderFiles(body);
    if (type === 'debugtools') return t2102RenderDebug(body);
    if (type === 'base64' && VTESTER2102.b64Seed) {
      var r = t2102RenderOld.call(this, win, type, opts);
      setTimeout(function () { var i = body.querySelector('#devB64In'); if (i) i.value = VTESTER2102.b64Seed; }, 0);
      return r;
    }
    return t2102RenderOld.call(this, win, type, opts);
  };
  var t2102TitleOld = AppWindows._defaultTitle;
  AppWindows._defaultTitle = function (type) {
    if (type === 'filemanager') return t2102T('app_filemanager');
    if (type === 'debugtools') return t2102T('app_debugtools');
    return t2102TitleOld.call(this, type);
  };
  var t2102IconOld = AppWindows._defaultIcon;
  AppWindows._defaultIcon = function (type) {
    if (type === 'filemanager') return t2102Icon('#0f9d58', 'FILE');
    if (type === 'debugtools') return t2102Icon('#e3008c', 'DBG');
    return t2102IconOld.call(this, type);
  };
  function t2102Icon(color, glyph) {
    return '<svg viewBox="0 0 24 24"><rect x="2.2" y="2.2" width="19.6" height="19.6" rx="5.4" fill="' + color + '"/><text x="12" y="16" text-anchor="middle" font-size="7" font-weight="700" fill="#fff">' + glyph + '</text></svg>';
  }
  if (typeof V27 !== 'undefined') V27.types = V27.types.concat(VTESTER2102.types);
  if (typeof V231_CATS !== 'undefined') { V231_CATS.filemanager = 'system'; V231_CATS.debugtools = 'system'; }

  /* ---------- Settings / diagnostics / commands ---------- */
  if (typeof V34B2_PAGES !== 'undefined') {
    V34B2_PAGES.splice(1, 0, ['tester2102', 'set_tester2102', '<svg viewBox="0 0 16 16"><path d="M3 4h10v8H3zM5 10h6" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>']);
  }
  var t2102BuildOld = v34b2BuildPage;
  v34b2BuildPage = function (body, page) {
    if (page === 'tester2102' && typeof v34b2Group === 'function') {
      var h = {}; V34B2.handlers = h;
      h.files = function () { AppWindows.open('filemanager'); };
      h.debug = function () { AppWindows.open('debugtools'); };
      return [v34b2Group(_t('set_tester2102'), [
        v34b2Link('files', _t('app_filemanager'), _t('fm_link_d')),
        v34b2Link('debug', _t('app_debugtools'), _t('dbg_link_d'))
      ])];
    }
    return t2102BuildOld.call(this, body, page);
  };
  var t2102ChecksOld = v34bChecks;
  v34bChecks = function () {
    return t2102ChecksOld().concat([
      ['t2102_c_files', typeof t2102RenderFiles === 'function'],
      ['t2102_c_debug', VTESTER2102_ARGS.length >= 15]
    ]);
  };
  var t2102CmdsOld = v27Commands;
  v27Commands = function () {
    return t2102CmdsOld().concat([
      { id: 'app:filemanager', group: 'apps', label: _t('app_filemanager'), mark: 'FILE' },
      { id: 'app:debugtools', group: 'apps', label: _t('app_debugtools'), mark: 'DBG' }
    ]);
  };

  /* ---------- Launch by parameters ---------- */
  document.addEventListener('click', function (e) {
    if (!VTESTER2102.s.clickOn) return;
    t2102Log('click: ' + (e.target && e.target.tagName || 'unknown') + ' @' + e.clientX + ',' + e.clientY);
  });
  setTimeout(function () {
    if (VTESTER2102.launched) return;
    VTESTER2102.launched = true;
    var args = t2102ArgsFromUrl();
    if (!args.length) return;
    AppWindows.open('debugtools');
    setTimeout(function () {
      args.forEach(function (a) { t2102Log('startup: ' + a); });
      args.forEach(function (a) { t2102RunArg(a, document.querySelector('.app-window[data-type="debugtools"] .win-body')); });
    }, 120);
  }, 80);
