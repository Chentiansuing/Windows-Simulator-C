  /* ============================================================
     36.0 Build 70a — Thorough Update
     System refresh + shortcut map + settings portability
     ============================================================ */
  var V36M70A = {
    version: '36.0.0-build.70a+1',
    build: '70a',
    types: ['sysrefresh', 'shortcutmap', 'settingsport'],
    key: 'win11_v36m70a_state'
  };
  function v36m70aDefault() {
    return { visual: true, motion: true, focus: true, compact: false, lastRefresh: 0 };
  }
  V36M70A.s = v36m70aDefault();
  try {
    var _v36m70a = JSON.parse(localStorage.getItem(V36M70A.key) || '{}');
    if (_v36m70a && typeof _v36m70a === 'object') {
      Object.keys(V36M70A.s).forEach(function (k) { if (typeof _v36m70a[k] !== 'undefined') V36M70A.s[k] = _v36m70a[k]; });
    }
  } catch (e) {}
  function v36m70aSave() { try { localStorage.setItem(V36M70A.key, JSON.stringify(V36M70A.s)); } catch (e) {} }
  function v36m70aEsc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function v36m70aT(k) { return _t(k) || k; }
  function v36m70aHead(title, sub, extra) {
    return '<div class="v29-head"><div><h2>' + v36m70aEsc(title) + '</h2><p>' + v36m70aEsc(sub) + '</p></div>' + (extra || '') + '</div>';
  }
  function v36m70aApply() {
    var b = document.body;
    b.classList.toggle('v70a-visual', !!V36M70A.s.visual);
    b.classList.toggle('v70a-motion', !!V36M70A.s.motion);
    b.classList.toggle('v70a-focus', !!V36M70A.s.focus);
    b.classList.toggle('v70a-compact', !!V36M70A.s.compact);
  }
  v36m70aApply();

  /* ---------- System Refresh ---------- */
  var V36M70A_ITEMS = [
    ['visual', 'v70a_r_visual', 'v70a_r_visual_d'],
    ['motion', 'v70a_r_motion', 'v70a_r_motion_d'],
    ['focus', 'v70a_r_focus', 'v70a_r_focus_d'],
    ['compact', 'v70a_r_compact', 'v70a_r_compact_d']
  ];
  function v36m70aRenderRefresh(body) {
    if (!body) return;
    body.className = 'v29-app v70a-refresh-app';
    body.innerHTML = v36m70aHead(v36m70aT('app_sysrefresh'), v36m70aT('v70a_refresh_sub'), '<span class="v70a-chip">70a</span>') +
      '<div class="v70a-hero"><div><span>' + v36m70aEsc(v36m70aT('v70a_thorough')) + '</span><b>Build 70a</b><p>' + v36m70aEsc(v36m70aT('v70a_hero_d')) + '</p></div>' +
      '<button data-r="all">' + v36m70aEsc(v36m70aT('v70a_apply_all')) + '</button></div>' +
      '<div class="v70a-items">' + V36M70A_ITEMS.map(function (x) {
        return '<label class="v70a-item"><span><b>' + v36m70aEsc(v36m70aT(x[1])) + '</b><small>' + v36m70aEsc(v36m70aT(x[2])) + '</small></span>' +
          '<input type="checkbox" data-r="' + x[0] + '" ' + (V36M70A.s[x[0]] ? 'checked' : '') + '></label>';
      }).join('') + '</div>' +
      '<div class="v70a-foot">' + v36m70aEsc(v36m70aT('v70a_last')) + ': ' + (V36M70A.s.lastRefresh ? new Date(V36M70A.s.lastRefresh).toLocaleString() : v36m70aT('v70a_never')) + '</div>';
    body.querySelectorAll('[data-r]').forEach(function (b) {
      b.onchange = function () {
        V36M70A.s[b.dataset.r] = b.checked; v36m70aSave(); v36m70aApply();
      };
    });
    var all = body.querySelector('[data-r="all"]');
    if (all) all.onclick = function () {
      V36M70A_ITEMS.forEach(function (x) {
        if (x[0] !== 'compact') V36M70A.s[x[0]] = true;
      });
      V36M70A.s.lastRefresh = Date.now(); v36m70aSave(); v36m70aApply(); v36m70aRenderRefresh(body);
      toast(v36m70aT('v70a_applied'));
    };
  }

  /* ---------- Shortcut Map ---------- */
  var V36M70A_KEYS = [
    ['F11', 'v70a_k_fullscreen'], ['Ctrl + K', 'v70a_k_search'], ['Esc', 'v70a_k_escape'],
    ['Win', 'v70a_k_start'], ['Ctrl + S', 'v70a_k_save']
  ];
  function v36m70aRenderShortcuts(body) {
    if (!body) return;
    body.className = 'v29-app v70a-shortcuts';
    body.innerHTML = v36m70aHead(v36m70aT('app_shortcutmap'), v36m70aT('v70a_shortcuts_sub'), '<span class="v70a-chip">' + V36M70A_KEYS.length + '</span>') +
      '<div class="v70a-keys">' + V36M70A_KEYS.map(function (k) {
        return '<div class="v70a-key"><kbd>' + v36m70aEsc(k[0]) + '</kbd><span>' + v36m70aEsc(v36m70aT(k[1])) + '</span></div>';
      }).join('') + '</div>';
  }

  /* ---------- Settings Portability ---------- */
  function v36m70aSettingsKeys() {
    return Object.keys(localStorage).filter(function (k) { return k.indexOf('win11_') === 0 || k.indexOf('winexplore_') === 0; }).sort();
  }
  function v36m70aRenderPort(body) {
    if (!body) return;
    body.className = 'v29-app v70a-port';
    body.innerHTML = v36m70aHead(v36m70aT('app_settingsport'), v36m70aT('v70a_port_sub'), '<span class="v70a-chip">JSON</span>') +
      '<div class="v70a-toolbar"><button data-port="export">' + v36m70aEsc(v36m70aT('v70a_export')) + '</button>' +
      '<label class="v70a-upload">' + v36m70aEsc(v36m70aT('v70a_import')) + '<input id="v70aImport" type="file" accept="application/json,.json" hidden></label>' +
      '<button data-port="reset">' + v36m70aEsc(v36m70aT('v70a_reset')) + '</button></div>' +
      '<div class="v70a-keys">' + (v36m70aSettingsKeys().map(function (k) {
        return '<div class="v70a-key"><b>' + v36m70aEsc(k) + '</b></div>';
      }).join('') || '<div class="v70a-key">' + v36m70aEsc(v36m70aT('v70a_no_keys')) + '</div>') + '</div>';
    body.querySelector('[data-port="export"]').onclick = function () {
      var data = {}; v36m70aSettingsKeys().forEach(function (k) { data[k] = localStorage.getItem(k); });
      var url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }));
      var a = document.createElement('a'); a.href = url; a.download = 'winexplore-settings.json'; document.body.appendChild(a); a.click(); a.remove();
      toast(v36m70aT('v70a_export_done'));
    };
    var file = body.querySelector('#v70aImport');
    file.onchange = function () {
      var f = file.files && file.files[0]; if (!f) return;
      var reader = new FileReader();
      reader.onload = function () {
        try {
          var data = JSON.parse(reader.result || '{}');
          Object.keys(data).forEach(function (k) { if (k.indexOf('win11_') === 0 || k.indexOf('winexplore_') === 0) localStorage.setItem(k, data[k]); });
          toast(v36m70aT('v70a_import_done')); v36m70aRenderPort(body);
        } catch (e) { toast(v36m70aT('v70a_import_fail')); }
      };
      reader.readAsText(f);
    };
    body.querySelector('[data-port="reset"]').onclick = function () {
      if (!window.confirm(v36m70aT('v70a_reset_confirm'))) return;
      v36m70aSettingsKeys().forEach(function (k) { localStorage.removeItem(k); });
      toast(v36m70aT('v70a_reset_done')); v36m70aRenderPort(body);
    };
  }

  /* ---------- Global shortcuts ---------- */
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (document.getElementById('notificationCenter').getAttribute('aria-hidden') === 'false') document.getElementById('notificationCenter').setAttribute('aria-hidden', 'true');
      if (document.getElementById('startMenu').getAttribute('aria-hidden') === 'false') document.getElementById('startMenu').setAttribute('aria-hidden', 'true');
      return;
    }
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      document.getElementById('startMenu').setAttribute('aria-hidden', 'false');
      var s = document.getElementById('startSearch'); if (s) s.focus();
    }
  });

  /* ---------- 注册 ---------- */
  var v36m70aRenderOld = AppWindows._renderContent;
  AppWindows._renderContent = function (win, type, opts) {
    if (type === 'sysrefresh') return v36m70aRenderRefresh(win.querySelector('.win-body'));
    if (type === 'shortcutmap') return v36m70aRenderShortcuts(win.querySelector('.win-body'));
    if (type === 'settingsport') return v36m70aRenderPort(win.querySelector('.win-body'));
    return v36m70aRenderOld.call(this, win, type, opts);
  };
  var v36m70aTitleOld = AppWindows._defaultTitle;
  AppWindows._defaultTitle = function (type) {
    if (type === 'sysrefresh') return v36m70aT('app_sysrefresh');
    if (type === 'shortcutmap') return v36m70aT('app_shortcutmap');
    if (type === 'settingsport') return v36m70aT('app_settingsport');
    return v36m70aTitleOld.call(this, type);
  };
  var v36m70aIconOld = AppWindows._defaultIcon;
  AppWindows._defaultIcon = function (type) {
    if (type === 'sysrefresh' || type === 'shortcutmap' || type === 'settingsport') {
      var color = type === 'sysrefresh' ? '#0067c0' : type === 'shortcutmap' ? '#f0a500' : '#8b5cf6';
      var glyph = type === 'sysrefresh' ? 'RF' : type === 'shortcutmap' ? 'KEY' : 'CFG';
      return '<svg viewBox="0 0 24 24"><rect x="2.2" y="2.2" width="19.6" height="19.6" rx="5.4" fill="' + color + '"/><text x="12" y="16" text-anchor="middle" font-size="8" font-weight="700" fill="#fff">' + glyph + '</text></svg>';
    }
    return v36m70aIconOld.call(this, type);
  };
  if (typeof V27 !== 'undefined') V27.types = V27.types.concat(V36M70A.types);
  if (typeof V231_CATS !== 'undefined') {
    V231_CATS.sysrefresh = 'system'; V231_CATS.shortcutmap = 'system'; V231_CATS.settingsport = 'system';
  }

  /* ---------- 设置页 ---------- */
  if (typeof V34B2_PAGES !== 'undefined') {
    V34B2_PAGES.splice(1, 0, ['systemupdate', 'set_systemupdate', '<svg viewBox="0 0 16 16"><path d="M8 2v4M8 10v4M2 8h4M10 8h4" stroke="currentColor" stroke-width="1.4"/></svg>']);
  }
  var v36m70aBuildOld = v34b2BuildPage;
  v34b2BuildPage = function (body, page) {
    if (page === 'systemupdate' && typeof v34b2Group === 'function') {
      var h = {}; V34B2.handlers = h;
      h.refresh = function () { AppWindows.open('sysrefresh'); };
      h.keys = function () { AppWindows.open('shortcutmap'); };
      h.port = function () { AppWindows.open('settingsport'); };
      h.visual = function (v) { V36M70A.s.visual = v; v36m70aSave(); v36m70aApply(); };
      h.motion = function (v) { V36M70A.s.motion = v; v36m70aSave(); v36m70aApply(); };
      return [v34b2Group(_t('set_systemupdate'), [
        '<div class="v34b2-card v34b2-row" data-search="build"><div class="v34b2-row-text"><b>' + v36m70aEsc(v36m70aT('v70a_build')) + '</b><span>36.0.0-build.70a+1</span></div><b class="v34b2-value">70a</b></div>',
        v34b2Link('refresh', _t('app_sysrefresh'), _t('v70a_link_refresh_d')),
        v34b2Link('keys', _t('app_shortcutmap'), _t('v70a_link_keys_d')),
        v34b2Link('port', _t('app_settingsport'), _t('v70a_link_port_d')),
        v34b2Switch('visual', _t('v70a_r_visual'), _t('v70a_r_visual_d'), V36M70A.s.visual),
        v34b2Switch('motion', _t('v70a_r_motion'), _t('v70a_r_motion_d'), V36M70A.s.motion)
      ])];
    }
    return v36m70aBuildOld.call(this, body, page);
  };

  /* ---------- 诊断与命令面板 ---------- */
  var v36m70aChecksOld = v34bChecks;
  v34bChecks = function () {
    return v36m70aChecksOld().concat([
      ['v70a_c_refresh', typeof v36m70aRenderRefresh === 'function'],
      ['v70a_c_keys', V36M70A_KEYS.length >= 5],
      ['v70a_c_port', typeof v36m70aRenderPort === 'function']
    ]);
  };
  var v36m70aCmdsOld = v27Commands;
  v27Commands = function () {
    return v36m70aCmdsOld().concat([
      { id: 'app:sysrefresh', group: 'apps', label: _t('app_sysrefresh'), mark: 'RF' },
      { id: 'app:shortcutmap', group: 'apps', label: _t('app_shortcutmap'), mark: 'KEY' },
      { id: 'app:settingsport', group: 'apps', label: _t('app_settingsport'), mark: 'CFG' }
    ]);
  };

  document.addEventListener('langchange', function () {
    $$('.app-window').forEach(function (win) {
      if (V36M70A.types.indexOf(win.dataset.type) >= 0) AppWindows._renderContent(win, win.dataset.type, {});
    });
  });
