  /* ============================================================
     34.0 Beta 2 — Fluent UI 3.0 Settings
     设置页整体替换，不复用旧导航、旧卡片、旧事件
     ============================================================ */
  var V34B2 = {
    version: '34.0.0-beta.2+2',
    key: 'win11_v34b2_settings',
    page: 'home',
    query: '',
    handlers: {},
    s: { snap: true, notify: true, anim: true, diag: true, bt: true, wifi: true, startApps: true, sync: false }
  };
  try {
    var _p = JSON.parse(localStorage.getItem(V34B2.key) || '{}');
    Object.keys(V34B2.s).forEach(function (k) { if (typeof _p[k] === 'boolean') V34B2.s[k] = _p[k]; });
  } catch (e) {}
  function v34b2Save() { try { localStorage.setItem(V34B2.key, JSON.stringify(V34B2.s)); } catch (e) {} }
  function v34b2Esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function v34b2T(k) { return v34b2Esc(_t(k)); }

  var V34B2_PAGES = [
    ['home', 'set_home', '<svg viewBox="0 0 16 16"><path d="M2.5 7.5 8 2.5l5.5 5v6H10v-3.5H6V13.5H2.5v-6Z" fill="none" stroke="currentColor" stroke-width="1.3"/></svg>'],
    ['system', 'set_system', '<svg viewBox="0 0 16 16"><rect x="2" y="3" width="12" height="10" rx="2" fill="none" stroke="currentColor" stroke-width="1.3"/><circle cx="8" cy="8" r="2.4" fill="currentColor"/></svg>'],
    ['personal', 'set_personal', '<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="6" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M5.5 5.5l5 5M10.5 5.5l-5 5" stroke="currentColor" stroke-width="1.2"/></svg>'],
    ['multitask', 'set_multitask', '<svg viewBox="0 0 16 16"><rect x="2" y="3" width="7" height="5" rx="1" fill="none" stroke="currentColor" stroke-width="1.3"/><rect x="6.5" y="8" width="7" height="5" rx="1" fill="none" stroke="currentColor" stroke-width="1.3"/></svg>'],
    ['bt', 'set_bt', '<svg viewBox="0 0 16 16"><path d="M8 2v12M8 4l4 3-4 3M8 7l4 3-4 3" fill="none" stroke="currentColor" stroke-width="1.3"/></svg>'],
    ['net', 'set_net', '<svg viewBox="0 0 16 16"><path d="M2 6.5C3.7 5 5.7 4.2 8 4.2s4.3.8 6 2.3M4 9c1.1-.9 2.5-1.4 4-1.4S10.9 8.1 12 9" fill="none" stroke="currentColor" stroke-width="1.3"/><circle cx="8" cy="11.7" r="1" fill="currentColor"/></svg>'],
    ['apps', 'set_apps', '<svg viewBox="0 0 16 16"><rect x="2.5" y="3" width="11" height="10" rx="2" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M5 7h6M5 10h4" stroke="currentColor" stroke-width="1.2"/></svg>'],
    ['account', 'set_account', '<svg viewBox="0 0 16 16"><circle cx="8" cy="6" r="3.2" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M3 14c.8-2.4 2.8-3.6 5-3.6s4.2 1.2 5 3.6" fill="none" stroke="currentColor" stroke-width="1.3"/></svg>'],
    ['time', 'set_time', '<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="6" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M8 4v4l3 2" stroke="currentColor" stroke-width="1.3" fill="none"/></svg>'],
    ['privacy', 'set_privacy', '<svg viewBox="0 0 16 16"><path d="M8 2l5 2v4c0 3-2.5 5-5 6-2.5-1-5-3-5-6V4l5-2Z" fill="none" stroke="currentColor" stroke-width="1.3"/></svg>'],
    ['update', 'set_update', '<svg viewBox="0 0 16 16"><path d="M13 8a5 5 0 1 1-1.5-3.5" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M13 2.5V5h-2.5" fill="none" stroke="currentColor" stroke-width="1.3"/></svg>'],
    ['about', 'about_title', '<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="6" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M8 7v4.5" stroke="currentColor" stroke-width="1.3"/><circle cx="8" cy="4.8" r=".9" fill="currentColor"/></svg>']
  ];

  function v34b2Seg(id, label, desc, opts, cur) {
    return '<div class="v34b2-card v34b2-row" data-search="' + v34b2Esc(label + ' ' + desc) + '">' +
      '<div class="v34b2-row-text"><b>' + v34b2Esc(label) + '</b><span>' + v34b2Esc(desc) + '</span></div>' +
      '<div class="v34b2-seg">' + opts.map(function (o) {
        return '<button type="button" data-action="seg" data-id="' + id + '" data-value="' + o[0] + '" class="' + (cur === o[0] ? 'on' : '') + '">' + v34b2Esc(o[1]) + '</button>';
      }).join('') + '</div></div>';
  }
  function v34b2Switch(id, label, desc, on) {
    return '<div class="v34b2-card v34b2-row" data-search="' + v34b2Esc(label + ' ' + desc) + '">' +
      '<div class="v34b2-row-text"><b>' + v34b2Esc(label) + '</b><span>' + v34b2Esc(desc) + '</span></div>' +
      '<label class="v34b2-toggle"><input type="checkbox" data-action="switch" data-id="' + id + '" ' + (on ? 'checked' : '') + '><i></i></label></div>';
  }
  function v34b2Slider(id, label, desc, value) {
    return '<div class="v34b2-card v34b2-row" data-search="' + v34b2Esc(label + ' ' + desc) + '">' +
      '<div class="v34b2-row-text"><b>' + v34b2Esc(label) + '</b><span>' + v34b2Esc(desc) + '</span></div>' +
      '<div class="v34b2-slider"><input type="range" min="0" max="60" value="' + value + '" data-action="slider" data-id="' + id + '"><b>' + value + '%</b></div></div>';
  }
  function v34b2Link(id, label, desc) {
    return '<div class="v34b2-card v34b2-row" data-search="' + v34b2Esc(label + ' ' + desc) + '">' +
      '<div class="v34b2-row-text"><b>' + v34b2Esc(label) + '</b><span>' + v34b2Esc(desc) + '</span></div>' +
      '<button type="button" class="v34b2-btn" data-action="link" data-id="' + id + '">' + v34b2T('v34b2_open') + '</button></div>';
  }
  function v34b2Group(title, rows) {
    return '<section class="v34b2-group"><h3>' + v34b2Esc(title) + '</h3>' + rows.join('') + '</section>';
  }
  function v34b2Swatches(id, label, desc, values, current) {
    return '<div class="v34b2-card v34b2-row" data-search="' + v34b2Esc(label + ' ' + desc) + '">' +
      '<div class="v34b2-row-text"><b>' + v34b2Esc(label) + '</b><span>' + v34b2Esc(desc) + '</span></div>' +
      '<div class="v34b2-swatches">' + values.map(function (v) {
        return '<button type="button" data-action="swatch" data-id="' + id + '" data-value="' + v + '" class="' + (current === v ? 'on' : '') + '" style="background:' + v + '"></button>';
      }).join('') + '</div></div>';
  }

  function v34b2BuildPage(body, page) {
    var h = {};
    V34B2.handlers = h;
    var mats = ['glass', 'acrylic', 'mica', 'aurora', 'solid'].map(function (m) { return [m, _t('v34b_' + m)]; });
    var accentList = ['#0067c0', '#8b5cf6', '#e3008c', '#0f7b3f', '#c2410c'];
    var wallList = [1, 2, 3, 4, 5, 6, 7];

    if (page === 'system') {
      h.theme = function (v) { state.theme.mode = v; applyTheme(); savePrefs(); };
      h.shell = function (v) { state.shellStyle = v; applyTheme(); savePrefs(); };
      h.density = function (v) { state.uiDensity = v; applyTheme(); savePrefs(); };
      h.transparency = function (v) { state.aeroGlass = v; applyTheme(); savePrefs(); };
      h.effects = function (v) { document.body.classList.toggle('v14-still', !v); };
      h.material = function (v) { state.aeroGlass = v !== 'solid'; if (typeof V34B !== 'undefined') { V34B.s.material = v; v34bSave(); } applyTheme(); savePrefs(); };
      h.depth = function (v) { if (typeof V34B !== 'undefined') { V34B.s.depth = Number(v); v34bSave(); applyTheme(); } };
      h.tint = function (v) { if (typeof V34B !== 'undefined') { V34B.s.tint = Number(v); v34bSave(); applyTheme(); } };
      return [
        v34b2Group(_t('v34b2_general'), [
          v34b2Seg('theme', _t('v34b2_theme_mode'), _t('v34b2_theme_desc'), [['light', _t('set_theme_light')], ['dark', _t('set_theme_dark')]], state.theme.mode),
          v34b2Seg('shell', _t('v34b2_shell'), _t('v34b2_shell_desc'), [['win11', _t('set_shell_win11')], ['floating', _t('set_shell_floating')]], state.shellStyle),
          v34b2Seg('density', _t('v34b2_density'), _t('v34b2_density_desc'), [['comfortable', _t('set_density_comfortable')], ['compact', _t('set_density_compact')]], state.uiDensity)
        ]),
        v34b2Group(_t('v34b2_appearance'), [
          v34b2Seg('material', _t('v34b2_material'), _t('v34b2_material_d'), mats, state.aeroGlass && typeof V34B !== 'undefined' ? V34B.s.material : 'solid'),
          v34b2Seg('depth', _t('v34b2_depth'), _t('v34b2_depth_d'), [[1, _t('v34b_depth_1')], [2, _t('v34b_depth_2')], [3, _t('v34b_depth_3')]], typeof V34B !== 'undefined' ? String(V34B.s.depth) : '2'),
          v34b2Switch('transparency', _t('v34b2_transparency'), _t('v34b2_transparency_d'), !!state.aeroGlass),
          v34b2Switch('effects', _t('v34b2_effects_row'), _t('v34b2_effects_d'), !document.body.classList.contains('v14-still')),
          v34b2Slider('tint', _t('v34b2_tint'), _t('v34b2_tint_d'), typeof V34B !== 'undefined' ? V34B.s.tint : 18)
        ])
      ];
    }

    if (page === 'personal') {
      h.accent = function (v) { state.theme.accent = v; state.uiPreset = 'custom'; applyTheme(); savePrefs(); };
      h.wall = function (v) { state.theme.wall = Number(v); applyTheme(); savePrefs(); };
      h.aero = function () { AppWindows.open('aerocenter'); };
      return [v34b2Group(_t('v34b2_colors'), [
        v34b2Swatches('accent', _t('v34b2_accent'), _t('v34b2_accent_d'), accentList, state.theme.accent),
        v34b2Swatches('wall', _t('v34b2_wallpaper'), _t('v34b2_wallpaper_d'), wallList.map(String), String(state.theme.wall)),
        v34b2Link('aero', _t('v34b2_aero_link'), _t('v34b2_aero_link_d'))
      ])];
    }

    if (page === 'multitask') {
      h.snap = function (v) { V34B2.s.snap = v; v34b2Save(); };
      h.tabs = function () { AppWindows.open('explorer'); };
      h.history = function () { AppWindows.open('palette'); };
      return [v34b2Group(_t('v34b2_general'), [
        v34b2Switch('snap', _t('v34b2_snap'), _t('v34b2_snap_d'), V34B2.s.snap),
        v34b2Link('tabs', _t('v34b2_tabs_row'), _t('v34b2_tabs_d')),
        v34b2Link('history', _t('v34b2_history_row'), _t('v34b2_history_d'))
      ])];
    }

    if (page === 'privacy') {
      h.diag = function (v) { V34B2.s.diag = v; v34b2Save(); };
      h.diagopen = function () { AppWindows.open('diag'); };
      return [v34b2Group(_t('v34b2_privacy_group'), [
        v34b2Switch('diag', _t('v34b2_diag_row'), _t('v34b2_diag_d'), V34B2.s.diag),
        v34b2Link('diagopen', _t('app_diag'), _t('v34b_diag_sub'))
      ])];
    }

    if (page === 'time') {
      h.clock = function () {};
      return [v34b2Group(_t('v34b2_general'), [
        '<div class="v34b2-card v34b2-row" data-search="' + v34b2Esc(_t('v34b2_time') + ' ' + _t('v34b2_time_d')) + '"><div class="v34b2-row-text"><b>' + v34b2T('v34b2_time') + '</b><span>' + v34b2T('v34b2_time_d') + '</span></div><b class="v34b2-value">' + new Date().toLocaleTimeString() + '</b></div>'
      ])];
    }

    if (page === 'bt') {
      h.bt = function (v) { V34B2.s.bt = v; v34b2Save(); };
      return [v34b2Group(_t('set_bt'), [
        v34b2Switch('bt', _t('v34b2_bt'), _t('v34b2_bt_d'), V34B2.s.bt)
      ])];
    }

    if (page === 'net') {
      h.wifi = function (v) { V34B2.s.wifi = v; v34b2Save(); };
      return [v34b2Group(_t('set_net'), [
        v34b2Switch('wifi', _t('v34b2_wifi'), _t('v34b2_wifi_d'), V34B2.s.wifi)
      ])];
    }

    if (page === 'apps') {
      h.startApps = function (v) { V34B2.s.startApps = v; v34b2Save(); };
      return [v34b2Group(_t('set_apps'), [
        v34b2Switch('startApps', _t('v34b2_start_apps'), _t('v34b2_start_apps_d'), V34B2.s.startApps)
      ])];
    }

    if (page === 'account') {
      h.sync = function (v) { V34B2.s.sync = v; v34b2Save(); };
      return [v34b2Group(_t('set_account'), [
        v34b2Switch('sync', _t('v34b2_sync'), _t('v34b2_sync_d'), V34B2.s.sync)
      ])];
    }

    if (page === 'update') {
      h.check = function () {};
      return [v34b2Group(_t('v34b2_updates_group'), [
        v34b2Link('check', _t('v34b2_update_row'), _t('v34b2_update_d'))
      ])];
    }
    V34B2.handlers.check = function () {};

    if (page === 'about') {
      h.copy = function () {
        var text = V34B2.version;
        try { navigator.clipboard.writeText(text); } catch (e) {}
      };
      return [v34b2Group(_t('v34b2_about_group'), [
        '<div class="v34b2-card v34b2-row" data-search="build"><div class="v34b2-row-text"><b>' + v34b2T('v34b2_build') + '</b><span>' + v34b2Esc(V34B2.version) + '</span></div><button type="button" class="v34b2-btn" data-action="link" data-id="copy">' + v34b2T('v34b2_open') + '</button></div>',
        '<div class="v34b2-card v34b2-row" data-search="device"><div class="v34b2-row-text"><b>' + v34b2T('v34b2_device') + '</b><span>' + v34b2Esc(state.deviceName || 'PC') + '</span></div></div>'
      ])];
    }

    h.stub = function () {};
    var label = _t((V34B2_PAGES.filter(function (p) { return p[0] === page; })[0] || [])[1] || 'set_home');
    return [v34b2Group(label, [
      '<div class="v34b2-card v34b2-row" data-search="' + v34b2Esc(label) + '"><div class="v34b2-row-text"><b>' + v34b2Esc(label) + '</b><span>' + v34b2T('v34b2_general') + '</span></div><span class="v34b2-value">Fluent UI 3.0</span></div>'
    ])];
  }

  function v34b2Status(body, text) {
    var s = $('.v34b2-status', body);
    if (!s) return;
    s.textContent = text;
    s.classList.add('show');
    clearTimeout(V34B2.statusTimer);
    V34B2.statusTimer = setTimeout(function () { s.classList.remove('show'); }, 1400);
  }

  AppWindows._renderSettings = function (body, page) {
    V34B2.page = V34B2_PAGES.some(function (p) { return p[0] === page; }) ? page : 'home';
    body.className = 'v34b2-settings';
    body.dataset.settingsPage = V34B2.page;
    var info = V34B2_PAGES.filter(function (p) { return p[0] === V34B2.page; })[0];
    var groups = v34b2BuildPage(body, V34B2.page);
    var nav = V34B2_PAGES.map(function (p) {
      return '<button type="button" class="v34b2-nav-item' + (p[0] === V34B2.page ? ' on' : '') + '" data-page="' + p[0] + '">' + p[2] + '<span>' + v34b2T(p[1]) + '</span></button>';
    }).join('');
    body.innerHTML =
      '<div class="v34b2-app">' +
        '<header class="v34b2-bar"><div class="v34b2-crumb">' + v34b2T('set_home') + ' <i>›</i> ' + v34b2T(info[1]) + '</div>' +
          '<div class="v34b2-search"><svg viewBox="0 0 16 16"><circle cx="7" cy="7" r="4.5" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M10.5 10.5 14 14" stroke="currentColor" stroke-width="1.3"/></svg>' +
          '<input id="v34b2Search" type="search" placeholder="' + v34b2T('v34b2_search_ph') + '" value="' + v34b2Esc(V34B2.query) + '"></div>' +
        '</header>' +
        '<div class="v34b2-layout"><nav class="v34b2-nav">' + nav + '</nav>' +
          '<main class="v34b2-main"><h1>' + v34b2T(info[1]) + '</h1><div class="v34b2-groups">' + groups.join('') + '</div>' +
            '<div class="v34b2-empty">' + v34b2T('v34b2_no_results') + '</div></main></div>' +
        '<div class="v34b2-status"></div>' +
      '</div>';
    v34b2Filter(body);

    body.onclick = function (e) {
      var n = e.target.closest('[data-page]');
      if (n) { V34B2.query = ''; V34B2.page = n.dataset.page; AppWindows._renderSettings(body, V34B2.page); return; }
      var b = e.target.closest('[data-action]');
      if (!b || b.dataset.action !== 'seg' && b.dataset.action !== 'swatch' && b.dataset.action !== 'link') return;
      var fn = V34B2.handlers[b.dataset.id];
      if (fn) fn(b.dataset.value);
      AppWindows._renderSettings(body, V34B2.page);
      v34b2Status(body, _t('v34b2_applied'));
    };
    body.onchange = function (e) {
      var t = e.target;
      if (t.dataset.action !== 'switch') return;
      var fn = V34B2.handlers[t.dataset.id];
      if (fn) fn(t.checked);
      AppWindows._renderSettings(body, V34B2.page);
      v34b2Status(body, _t('v34b2_applied'));
    };
    body.oninput = function (e) {
      if (e.target.id !== 'v34b2Search') return;
      V34B2.query = e.target.value.trim().toLowerCase();
      v34b2Filter(body);
    };
  };

  function v34b2Filter(body) {
    var empty = $('.v34b2-empty', body);
    var any = false;
    $$('.v34b2-row', body).forEach(function (row) {
      var hit = !V34B2.query || (row.dataset.search || '').toLowerCase().indexOf(V34B2.query) >= 0;
      row.style.display = hit ? '' : 'none';
      if (hit) any = true;
    });
    if (empty) empty.style.display = (V34B2.query && !any) ? '' : 'none';
    $$('.v34b2-group', body).forEach(function (g) {
      var visible = $$('.v34b2-row', g).some(function (r) { return r.style.display !== 'none'; });
      g.style.display = visible ? '' : 'none';
    });
  }

  var v34b2CommandsOld = v27Commands;
  v27Commands = function () {
    return v34b2CommandsOld().concat([
      { id: 'act:fluent', group: 'actions', label: _t('v34b2_open'), mark: '⚙' }
    ]);
  };
  var v34b2RunOld = v27RunCommand;
  v27RunCommand = function (id) {
    if (id === 'act:fluent') { AppWindows.open('settings'); return; }
    return v34b2RunOld(id);
  };

  document.addEventListener('langchange', function () {
    $$('.app-window').forEach(function (win) {
      if (win.dataset.type === 'settings') AppWindows._renderSettings(win.querySelector('.win-body'), V34B2.page);
    });
  });
