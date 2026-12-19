  /* ============================================================
     34.0 Beta 1 — A large update
     基于 33.0，不改动核心设置处理逻辑
     Aero 3.0 / Explorer 标签 / 命令历史 / 诊断中心
     ============================================================ */
  var V34B = {
    key: 'win11_v34b1_state',
    version: '34.0.0-beta.1+1',
    build: '1',
    types: ['aerocenter', 'diag'],
    materials: ['glass', 'acrylic', 'mica', 'aurora', 'solid']
  };

  function v34bDefault() {
    return { material: 'aurora', depth: 2, tint: 18, glow: true };
  }
  function v34bLoad() {
    var s = v34bDefault();
    try {
      var p = JSON.parse(localStorage.getItem(V34B.key) || '{}');
      if (V34B.materials.indexOf(p.material) >= 0) s.material = p.material;
      if (p.depth >= 1 && p.depth <= 3) s.depth = p.depth;
      if (typeof p.tint === 'number') s.tint = Math.max(0, Math.min(60, p.tint));
      if (typeof p.glow === 'boolean') s.glow = p.glow;
    } catch (e) {}
    return s;
  }
  V34B.s = v34bLoad();
  function v34bSave() { try { localStorage.setItem(V34B.key, JSON.stringify(V34B.s)); } catch (e) {} }
  function v34bEsc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function v34bFeedback() {
    var p = $('.set-live-preview');
    if (p) { p.classList.remove('v34b-pulse'); void p.offsetWidth; p.classList.add('v34b-pulse'); }
  }
  function v34bApply() {
    document.body.dataset.aeroMode = state.aeroGlass ? V34B.s.material : 'solid';
    document.body.classList.remove('v34b-depth-1', 'v34b-depth-2', 'v34b-depth-3');
    document.body.classList.add('v34b-depth-' + V34B.s.depth);
    document.body.classList.toggle('v34b-glow', !!V34B.s.glow);
    document.documentElement.style.setProperty('--aero-tint-alpha', String(V34B.s.tint / 100));
  }
  var v34bThemeOld = applyTheme;
  applyTheme = function () { v34bThemeOld(); v34bApply(); };
  v34bApply();

  /* ---------- Aero Center ---------- */
  function v34bRenderAeroCenter(body) {
    body.className = 'v29-app v34b-center';
    body.innerHTML =
      '<div class="v29-head"><div><h2 data-i18n="app_aerocenter">' + v34bEsc(_t('app_aerocenter')) + '</h2>' +
        '<p data-i18n="v34b_sub">' + v34bEsc(_t('v34b_sub')) + '</p></div><span class="v34b-channel">BETA 1</span></div>' +
      '<div class="v34b-build"><span data-i18n="v34b_build">构建</span><b>' + v34bEsc(V34B.version) + '</b></div>' +
      '<div class="v34b-section"><b data-i18n="v34b_materials">' + v34bEsc(_t('v34b_materials')) + '</b>' +
        '<div class="v34b-materials">' + V34B.materials.map(function (m) {
          return '<button type="button" class="v34b-material v34b-' + m + '" data-material="' + m + '">' +
            '<span class="v34b-mat-card"></span><b data-i18n="v34b_' + m + '">' + v34bEsc(_t('v34b_' + m)) + '</b></button>';
        }).join('') + '</div></div>' +
      '<div class="v34b-section"><b data-i18n="v34b_depth_label">' + v34bEsc(_t('v34b_depth_label')) + '</b>' +
        '<div class="v34b-depth">' + [1, 2, 3].map(function (n) {
          return '<button type="button" data-depth="' + n + '" class="' + (V34B.s.depth === n ? 'on' : '') + '">' + _t('v34b_depth_' + n) + '</button>';
        }).join('') + '</div></div>' +
      '<div class="v34b-section"><b data-i18n="v34b_tune">' + v34bEsc(_t('v34b_tune')) + '</b>' +
        '<div class="v34b-tune"><label>' + v34bEsc(_t('v34b_tint')) + '</label>' +
          '<input id="v34bTint" type="range" min="0" max="60" value="' + V34B.s.tint + '"><b id="v34bTintVal">' + V34B.s.tint + '%</b></div>' +
        '<label class="v34b-switch"><input type="checkbox" id="v34bGlow" ' + (V34B.s.glow ? 'checked' : '') + '><span>' + v34bEsc(_t('v34b_glow')) + '</span></label></div>';

    function paint() {
      $$('.v34b-material', body).forEach(function (b) {
        b.classList.toggle('on', state.aeroGlass && b.dataset.material === V34B.s.material);
      });
      $$('[data-depth]', body).forEach(function (b) { b.classList.toggle('on', Number(b.dataset.depth) === V34B.s.depth); });
    }
    body.querySelector('#v34bTint').oninput = function () {
      V34B.s.tint = Number(this.value);
      body.querySelector('#v34bTintVal').textContent = V34B.s.tint + '%';
      v34bSave(); v34bApply(); v34bFeedback();
    };
    body.querySelector('#v34bGlow').onchange = function () {
      V34B.s.glow = this.checked; v34bSave(); v34bApply(); v34bFeedback();
    };
    body.onclick = function (e) {
      var m = e.target.closest('[data-material]');
      if (m) {
        V34B.s.material = m.dataset.material; state.aeroGlass = V34B.s.material !== 'solid';
        v34bSave(); applyTheme(); savePrefs(); paint(); v34bFeedback(); return;
      }
      var d = e.target.closest('[data-depth]');
      if (d) { V34B.s.depth = Number(d.dataset.depth); v34bSave(); v34bApply(); paint(); v34bFeedback(); }
    };
    paint();
  }

  /* ---------- Diagnostics ---------- */
  function v34bChecks() {
    var wall = $('#wall');
    var bg = wall ? String(getComputedStyle(wall).backgroundImage || '') : '';
    return [
      ['v34b_c_shell', !!document.querySelector('.taskbar')],
      ['v34b_c_start', !!$('#startMenu')],
      ['v34b_c_settings', typeof AppWindows._renderSettings === 'function' && (typeof V34B2 !== 'undefined' || !!$('.v34b2-settings, .s-item'))],
      ['v34b_c_context', typeof v33DesktopMenu === 'function'],
      ['v34b_c_snap', typeof AppWindows._showSnapPicker === 'function'],
      ['v34b_c_aero', !!document.body.dataset.aeroMode],
      ['v34b_c_wall', bg.indexOf('data:image/svg+xml') >= 0],
      ['v34b_c_tabs', typeof v34bInjectTabs === 'function'],
      ['v34b_c_cmd', typeof v27Commands === 'function'],
      ['v34b_c_locales', !!(window.__i18n && window.__i18n.supported && window.__i18n.supported.length === 11) || document.querySelectorAll('.set-lang, [data-setlang]').length === 11]
    ];
  }
  function v34bRenderDiag(body) {
    body.className = 'v29-app v34b-diag';
    var rows = v34bChecks();
    var ok = rows.filter(function (r) { return r[1]; }).length;
    body.innerHTML =
      '<div class="v29-head"><div><h2 data-i18n="app_diag">' + v34bEsc(_t('app_diag')) + '</h2>' +
        '<p data-i18n="v34b_diag_sub">' + v34bEsc(_t('v34b_diag_sub')) + '</p></div><span class="v34b-score">' + ok + ' / ' + rows.length + '</span></div>' +
      '<div class="v34b-list">' + rows.map(function (r) {
        return '<div class="v34b-row"><i class="' + (r[1] ? 'ok' : 'bad') + '"></i><span>' + v34bEsc(_t(r[0])) + '</span><b>' + (r[1] ? _t('v34b_ok') : _t('v34b_fail')) + '</b></div>';
      }).join('') + '</div>';
  }

  /* ---------- 渲染接入 ---------- */
  var v34bRenderOld = AppWindows._renderContent;
  AppWindows._renderContent = function (win, type, opts) {
    if (type === 'aerocenter') return v34bRenderAeroCenter(win.querySelector('.win-body'));
    if (type === 'diag') return v34bRenderDiag(win.querySelector('.win-body'));
    v34bRenderOld.call(this, win, type, opts);
    if (type === 'explorer') v34bInjectTabs(win, opts);
  };
  var v34bTitleOld = AppWindows._defaultTitle;
  AppWindows._defaultTitle = function (type) {
    if (type === 'aerocenter') return _t('app_aerocenter');
    if (type === 'diag') return _t('app_diag');
    return v34bTitleOld.call(this, type);
  };
  var v34bIconOld = AppWindows._defaultIcon;
  AppWindows._defaultIcon = function (type) {
    if (type === 'aerocenter') return '<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="6" fill="#8b5cf6"/><path d="M4 10c2-3 6-3 8 0" stroke="#fff" fill="none"/></svg>';
    if (type === 'diag') return '<svg viewBox="0 0 16 16"><path d="M8 2l5 2v4c0 3-2 5-5 6-3-1-5-3-5-6V4l5-2Z" fill="none" stroke="#0f7b3f" stroke-width="1.3"/></svg>';
    return v34bIconOld.call(this, type);
  };
  if (typeof V231_CATS !== 'undefined') { V231_CATS.aerocenter = 'personal'; V231_CATS.diag = 'system'; }

  /* ---------- Explorer 标签页 ---------- */
  function v34bInjectTabs(win, opts) {
    var body = win.querySelector('.win-body');
    if (!body) return;
    if (!win._v34bTabs) { win._v34bTabs = [{ opts: opts || {}, label: _t('exp_quick') }]; win._v34bTabIndex = 0; }
    if (body.querySelector('.v34b-tabs')) return;
    var kids = Array.prototype.slice.call(body.children);
    var tabs = document.createElement('div'); tabs.className = 'v34b-tabs';
    var wrap = document.createElement('div'); wrap.className = 'v34b-explorer-wrap';
    kids.forEach(function (k) { wrap.appendChild(k); });
    body.appendChild(tabs); body.appendChild(wrap);
    function activate(i) {
      if (i < 0 || i >= win._v34bTabs.length) return;
      win._v34bTabIndex = i;
      AppWindows._renderContent(win, 'explorer', win._v34bTabs[i].opts);
    }
    function paint() {
      tabs.innerHTML = win._v34bTabs.map(function (t, i) {
        return '<button type="button" class="v34b-tab' + (i === win._v34bTabIndex ? ' on' : '') + '" data-tab="' + i + '"><span>' + v34bEsc(t.label) + '</span>' +
          '<i data-close="' + i + '">×</i></button>';
      }).join('') + '<button type="button" class="v34b-new" data-new title="' + v34bEsc(_t('v34b_new_tab')) + '">+</button>';
    }
    tabs.onclick = function (e) {
      var c = e.target.closest('[data-close]');
      if (c) {
        e.stopPropagation();
        var i = Number(c.dataset.close);
        if (win._v34bTabs.length <= 1) return;
        win._v34bTabs.splice(i, 1);
        if (win._v34bTabIndex >= win._v34bTabs.length) win._v34bTabIndex = win._v34bTabs.length - 1;
        activate(win._v34bTabIndex); return;
      }
      if (e.target.closest('[data-new]')) {
        win._v34bTabs.push({ opts: { path: 'quick' }, label: _t('exp_quick') });
        win._v34bTabIndex = win._v34bTabs.length - 1;
        activate(win._v34bTabIndex); return;
      }
      var t = e.target.closest('[data-tab]'); if (t) activate(Number(t.dataset.tab));
    };
    paint();
  }
  document.addEventListener('keydown', function (e) {
    if (!(e.ctrlKey && !e.shiftKey && !e.altKey)) return;
    if (String(e.key || '').toLowerCase() !== 't') return;
    var id = AppWindows._focusedId, win = id && state.openWindows[id];
    if (!win || win.dataset.type !== 'explorer') return;
    e.preventDefault();
    win._v34bTabs.push({ opts: { path: 'quick' }, label: _t('exp_quick') });
    win._v34bTabIndex = win._v34bTabs.length - 1;
    AppWindows._renderContent(win, 'explorer', win._v34bTabs[win._v34bTabIndex].opts);
  }, true);

  /* ---------- 命令面板历史 ---------- */
  var V34B_RECMD = [];
  var v34bCommandsOld = v27Commands;
  v27Commands = function () {
    var base = v34bCommandsOld(), byId = {};
    base.forEach(function (c) { byId[c.id] = c; });
    var recent = V34B_RECMD.map(function (id) { return byId[id]; }).filter(Boolean).map(function (c) {
      return { id: c.id, group: 'recent', label: _t('v34b_recent') + ' · ' + c.label, mark: c.mark };
    });
    return recent.concat(base);
  };
  var v34bRunOld = v27RunCommand;
  v27RunCommand = function (id) {
    if (id.indexOf('app:') === 0 || id.indexOf('act:') === 0) {
      V34B_RECMD = [id].concat(V34B_RECMD.filter(function (x) { return x !== id; })).slice(0, 5);
    }
    return v34bRunOld(id);
  };

  /* ---------- 命令面板入口 ---------- */
  var v34bCommands2Old = v27Commands;
  v27Commands = function () {
    return v34bCommands2Old().concat([
      { id: 'app:aerocenter', group: 'apps', label: _t('app_aerocenter'), mark: '◐' },
      { id: 'app:diag', group: 'apps', label: _t('app_diag'), mark: '✓' },
      { id: 'act:aurora', group: 'actions', label: _t('v34b_act_aurora'), mark: '✦' }
    ]);
  };
  var v34bRun2Old = v27RunCommand;
  v27RunCommand = function (id) {
    if (id === 'act:aurora') {
      V34B.s.material = 'aurora'; state.aeroGlass = true;
      v34bSave(); applyTheme(); savePrefs(); v34bFeedback(); return;
    }
    return v34bRun2Old(id);
  };

  document.addEventListener('langchange', function () {
    $$('.app-window').forEach(function (win) {
      if (win.dataset.type === 'aerocenter') AppWindows._renderContent(win, 'aerocenter', {});
      if (win.dataset.type === 'diag') AppWindows._renderContent(win, 'diag', {});
      if (win.dataset.type === 'explorer' && win._v34bTabs) AppWindows._renderContent(win, 'explorer', win._v34bTabs[win._v34bTabIndex].opts);
    });
    _apply();
  });
