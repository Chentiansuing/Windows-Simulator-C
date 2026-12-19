  /* ============================================================
     v27.0 引擎：SUPER FEATURE UPDATE
     命令面板 / 动态照明 / 节能模式 / 工作室效果 / 通行密钥
     全部为静态状态 + 本地偏好，不创建常驻定时器
     ============================================================ */
  var V27 = {
    key: 'win11_v27_state',
    types: ['palette', 'lighting', 'energy', 'studio', 'passkeys']
  };

  function v27Default() {
    return {
      lighting: {
        enabled: true, effect: 'breath', color: '#5aa1e8',
        brightness: 72, speed: 50,
        devices: { keyboard: true, mouse: true, headset: false, strip: true }
      },
      energy: { mode: 'balanced' },
      studio: { blur: true, eye: false, noise: true, framing: false },
      passkeys: {
        sync: true,
        items: [
          { id: 1, site: 'example.com', user: 'alex@example.com', date: '2026-11-29' },
          { id: 2, site: 'github.com', user: 'alex@github.com', date: '2026-11-28' },
          { id: 3, site: 'outlook.com', user: 'alex@outlook.com', date: '2026-11-26' }
        ]
      }
    };
  }

  function v27Load() {
    var s = v27Default();
    try {
      var raw = localStorage.getItem(V27.key);
      if (!raw) return s;
      var p = JSON.parse(raw);
      if (p.lighting) {
        Object.assign(s.lighting, p.lighting);
        s.lighting.devices = Object.assign(s.lighting.devices, p.lighting.devices || {});
      }
      if (p.energy) Object.assign(s.energy, p.energy);
      if (p.studio) Object.assign(s.studio, p.studio);
      if (p.passkeys) Object.assign(s.passkeys, p.passkeys);
    } catch (e) { /* 损坏的偏好直接忽略 */ }
    return s;
  }
  function v27Save() {
    try { localStorage.setItem(V27.key, JSON.stringify(V27.s)); } catch (e) {}
  }
  V27.s = v27Load();

  function v27Esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function v27Switch(on, attrs) {
    return '<button type="button" class="v27-switch' + (on ? ' on' : '') + '" ' + attrs + '><i></i></button>';
  }
  function v27ToggleRow(label, desc, attrs, on) {
    return '<div class="v27-row"><div class="v27-row-txt"><b>' + label + '</b><span>' + desc + '</span></div>' + v27Switch(on, attrs) + '</div>';
  }

  /* ---------- 命令面板 ---------- */
  function v27Commands() {
    return [
      { id: 'app:explorer', group: 'apps', label: _t('app_explorer'), mark: 'E' },
      { id: 'app:settings', group: 'apps', label: _t('app_settings'), mark: 'S' },
      { id: 'app:taskmgr', group: 'apps', label: _t('app_taskmgr'), mark: 'T' },
      { id: 'app:wt', group: 'apps', label: _t('app_wt'), mark: '>' },
      { id: 'app:photos', group: 'apps', label: _t('app_photos'), mark: 'P' },
      { id: 'app:lighting', group: 'apps', label: _t('app_lighting'), mark: 'L' },
      { id: 'app:energy', group: 'apps', label: _t('app_energy'), mark: 'B' },
      { id: 'app:studio', group: 'apps', label: _t('app_studio'), mark: 'V' },
      { id: 'app:passkeys', group: 'apps', label: _t('app_passkeys'), mark: 'K' },
      { id: 'act:desktop', group: 'actions', label: _t('v27_act_desktop'), mark: '⌂' },
      { id: 'act:dark', group: 'actions', label: _t('v27_act_dark'), mark: '◐' },
      { id: 'act:aero', group: 'actions', label: _t('v27_act_aero'), mark: '◇' },
      { id: 'act:whatsnew', group: 'actions', label: _t('v27_act_whatsnew'), mark: '★' }
    ];
  }
  function v27RunCommand(id) {
    if (id.indexOf('app:') === 0) { AppWindows.open(id.slice(4)); return; }
    if (id === 'act:desktop') { go('desktop'); return; }
    if (id === 'act:dark') {
      state.theme.mode = state.theme.mode === 'dark' ? 'light' : 'dark';
      applyTheme(); savePrefs(); toast(_t('set_saved'));
      return;
    }
    if (id === 'act:aero') {
      state.aeroGlass = !state.aeroGlass;
      applyTheme(); savePrefs(); toast(_t('set_saved'));
      return;
    }
    if (id === 'act:whatsnew') { go('whatsnew'); }
  }
  function v27RenderPalette(body, win) {
    body.className = 'v27-app v27-palette';
    body.innerHTML =
      '<div class="v27-palette-head">' +
        '<span class="v27-palette-mark">⌘</span>' +
        '<input id="v27PaletteSearch" type="search" autocomplete="off" placeholder="' + v27Esc(_t('v27_palette_ph')) + '">' +
        '<kbd>↵</kbd>' +
      '</div>' +
      '<div class="v27-palette-list" id="v27PaletteList"></div>' +
      '<div class="v27-palette-foot" data-i18n="v27_palette_hint">' + v27Esc(_t('v27_palette_hint')) + '</div>';

    var input = body.querySelector('#v27PaletteSearch');
    var list = body.querySelector('#v27PaletteList');
    function render() {
      var q = (input.value || '').trim().toLowerCase();
      var items = v27Commands().filter(function (it) {
        return !q || it.label.toLowerCase().indexOf(q) >= 0;
      });
      var html = '', last = '';
      items.forEach(function (it) {
        if (it.group !== last) {
          last = it.group;
          var key = it.group === 'apps' ? 'v27_palette_apps' : 'v27_palette_actions';
          html += '<div class="v27-palette-group" data-i18n="' + key + '">' + v27Esc(_t(key)) + '</div>';
        }
        html += '<button type="button" class="v27-palette-item" data-cmd="' + it.id + '">' +
          '<span class="v27-palette-ico">' + v27Esc(it.mark) + '</span>' +
          '<span>' + v27Esc(it.label) + '</span><kbd>↵</kbd></button>';
      });
      if (!items.length) {
        html = '<div class="v27-empty" data-i18n="v27_palette_empty">' + v27Esc(_t('v27_palette_empty')) + '</div>';
      }
      list.innerHTML = html;
    }
    input.addEventListener('input', render);
    input.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter') return;
      var first = list.querySelector('.v27-palette-item');
      if (first) { e.preventDefault(); v27RunCommand(first.dataset.cmd); if (win) AppWindows.close(win.dataset.id); }
    });
    body.onclick = function (e) {
      var item = e.target.closest('[data-cmd]');
      if (!item) return;
      v27RunCommand(item.dataset.cmd);
      if (win) AppWindows.close(win.dataset.id);
    };
    render();
    input.focus();
  }

  /* ---------- 动态照明 ---------- */
  function v27ApplyLighting(body) {
    var s = V27.s.lighting;
    var preview = body.querySelector('#v27LightPreview');
    if (preview) {
      preview.style.setProperty('--v27-color', s.color);
      preview.style.setProperty('--v27-speed', Math.max(2.5, 12 - Number(s.speed) / 10).toFixed(1) + 's');
      preview.style.opacity = s.enabled ? (0.35 + Number(s.brightness) / 155).toFixed(2) : '0.25';
      preview.className = 'v27-light-preview v27-fx-' + s.effect + (s.enabled ? '' : ' off');
    }
    var master = body.querySelector('[data-light-master]');
    if (master) master.classList.toggle('on', !!s.enabled);
    body.querySelectorAll('[data-light-fx]').forEach(function (b) {
      b.classList.toggle('on', b.dataset.lightFx === s.effect);
    });
    body.querySelectorAll('[data-light-dev]').forEach(function (b) {
      b.classList.toggle('on', !!s.devices[b.dataset.lightDev]);
    });
    var bv = body.querySelector('#v27LightBrightVal');
    if (bv) bv.textContent = s.brightness + '%';
    var sv = body.querySelector('#v27LightSpeedVal');
    if (sv) sv.textContent = s.speed + '%';
    var cv = body.querySelector('#v27LightColorVal');
    if (cv) cv.textContent = String(s.color).toUpperCase();
  }
  function v27RenderLighting(body) {
    var s = V27.s.lighting;
    var effects = ['static', 'breath', 'rainbow', 'wave'];
    var devices = [
      ['keyboard', 'v27_dev_keyboard'], ['mouse', 'v27_dev_mouse'],
      ['headset', 'v27_dev_headset'], ['strip', 'v27_dev_strip']
    ];
    body.className = 'v27-app v27-lighting';
    body.innerHTML =
      '<div class="v27-head">' +
        '<div><h2 data-i18n="app_lighting">' + v27Esc(_t('app_lighting')) + '</h2>' +
        '<p data-i18n="v27_light_master_d">' + v27Esc(_t('v27_light_master_d')) + '</p></div>' +
        v27Switch(s.enabled, 'data-light-master aria-label="' + v27Esc(_t('v27_light_master')) + '"') +
      '</div>' +
      '<div class="v27-light-preview" id="v27LightPreview"><span data-i18n="v27_light_preview">' + v27Esc(_t('v27_light_preview')) + '</span></div>' +
      '<div class="v27-section"><b data-i18n="v27_light_effect">' + v27Esc(_t('v27_light_effect')) + '</b>' +
        '<div class="v27-fx-grid">' + effects.map(function (f) {
          return '<button type="button" class="v27-fx" data-light-fx="' + f + '">' +
            '<span class="v27-fx-dot v27-fx-' + f + '"></span>' +
            '<span data-i18n="v27_light_fx_' + f + '">' + v27Esc(_t('v27_light_fx_' + f)) + '</span></button>';
        }).join('') + '</div></div>' +
      '<div class="v27-section v27-sliders">' +
        '<label><span data-i18n="v27_light_brightness">' + v27Esc(_t('v27_light_brightness')) + '</span>' +
          '<input id="v27LightBrightness" type="range" min="10" max="100" value="' + s.brightness + '"><b id="v27LightBrightVal">' + s.brightness + '%</b></label>' +
        '<label><span data-i18n="v27_light_speed">' + v27Esc(_t('v27_light_speed')) + '</span>' +
          '<input id="v27LightSpeed" type="range" min="10" max="100" value="' + s.speed + '"><b id="v27LightSpeedVal">' + s.speed + '%</b></label>' +
        '<label><span data-i18n="v27_light_color">' + v27Esc(_t('v27_light_color')) + '</span>' +
          '<input id="v27LightColor" type="color" value="' + v27Esc(s.color) + '"><b id="v27LightColorVal">' + v27Esc(s.color) + '</b></label>' +
      '</div>' +
      '<div class="v27-section"><b data-i18n="v27_light_devices">' + v27Esc(_t('v27_light_devices')) + '</b>' +
        devices.map(function (d) {
          return v27ToggleRow(v27Esc(_t(d[1])), '', 'data-light-dev="' + d[0] + '"', !!s.devices[d[0]]);
        }).join('') +
      '</div>';
    v27ApplyLighting(body);
    body.onclick = function (e) {
      var m = e.target.closest('[data-light-master]');
      if (m) { s.enabled = !s.enabled; v27Save(); v27ApplyLighting(body); return; }
      var f = e.target.closest('[data-light-fx]');
      if (f) { s.effect = f.dataset.lightFx; v27Save(); v27ApplyLighting(body); return; }
      var d = e.target.closest('[data-light-dev]');
      if (d) { s.devices[d.dataset.lightDev] = !s.devices[d.dataset.lightDev]; v27Save(); v27ApplyLighting(body); }
    };
    body.oninput = function (e) {
      if (e.target.id === 'v27LightBrightness') { s.brightness = Number(e.target.value); v27Save(); v27ApplyLighting(body); }
      else if (e.target.id === 'v27LightSpeed') { s.speed = Number(e.target.value); v27Save(); v27ApplyLighting(body); }
      else if (e.target.id === 'v27LightColor') { s.color = e.target.value; v27Save(); v27ApplyLighting(body); }
    };
  }

  /* ---------- 节能模式 ---------- */
  function v27ApplyEnergy(body) {
    var s = V27.s.energy;
    body.querySelectorAll('[data-energy-mode]').forEach(function (b) {
      b.classList.toggle('on', b.dataset.energyMode === s.mode);
    });
    var tip = body.querySelector('#v27EnergyTip');
    if (tip) tip.textContent = v27Esc(_t('v27_energy_tip_' + s.mode));
  }
  function v27RenderEnergy(body) {
    var s = V27.s.energy;
    var modes = [
      ['balanced', 'v27_energy_balanced'], ['saver', 'v27_energy_saver'], ['max', 'v27_energy_max']
    ];
    var usage = [['v27_energy_cpu', 42], ['v27_energy_display', 31], ['v27_energy_network', 18]];
    body.className = 'v27-app v27-energy';
    body.innerHTML =
      '<div class="v27-energy-hero">' +
        '<div class="v27-ring" style="--v27-p:78"><b>78<span>%</span></b><small data-i18n="v27_energy_level">' + v27Esc(_t('v27_energy_level')) + '</small></div>' +
        '<div class="v27-energy-meta"><b data-i18n="v27_energy_est">' + v27Esc(_t('v27_energy_est')) + '</b>' +
          '<strong>06:20</strong><span data-i18n="v27_energy_tip" id="v27EnergyTip">' + v27Esc(_t('v27_energy_tip_' + s.mode)) + '</span></div>' +
      '</div>' +
      '<div class="v27-section"><b data-i18n="v27_energy_mode">' + v27Esc(_t('v27_energy_mode')) + '</b>' +
        '<div class="v27-seg">' + modes.map(function (m) {
          return '<button type="button" data-energy-mode="' + m[0] + '" data-i18n="' + m[1] + '">' + v27Esc(_t(m[1])) + '</button>';
        }).join('') + '</div></div>' +
      '<div class="v27-section"><b data-i18n="v27_energy_usage">' + v27Esc(_t('v27_energy_usage')) + '</b>' +
        usage.map(function (u) {
          return '<div class="v27-bar-row"><span data-i18n="' + u[0] + '">' + v27Esc(_t(u[0])) + '</span>' +
            '<div class="v27-bar"><i style="width:' + u[1] + '%"></i></div><b>' + u[1] + '%</b></div>';
        }).join('') +
      '</div>';
    v27ApplyEnergy(body);
    body.onclick = function (e) {
      var b = e.target.closest('[data-energy-mode]');
      if (!b) return;
      s.mode = b.dataset.energyMode;
      v27Save(); v27ApplyEnergy(body);
    };
  }

  /* ---------- 工作室效果 ---------- */
  function v27ApplyStudio(body) {
    var s = V27.s.studio;
    var preview = body.querySelector('#v27StudioPreview');
    if (preview) {
      preview.className = 'v27-studio-preview' +
        (s.blur ? ' blur' : '') + (s.eye ? ' eye' : '') +
        (s.noise ? ' noise' : '') + (s.framing ? ' framing' : '');
    }
    body.querySelectorAll('[data-studio]').forEach(function (b) {
      b.classList.toggle('on', !!s[b.dataset.studio]);
    });
  }
  function v27RenderStudio(body) {
    var s = V27.s.studio;
    var rows = [
      ['blur', 'v27_studio_blur', 'v27_studio_blur_d'],
      ['eye', 'v27_studio_eye', 'v27_studio_eye_d'],
      ['noise', 'v27_studio_noise', 'v27_studio_noise_d'],
      ['framing', 'v27_studio_framing', 'v27_studio_framing_d']
    ];
    body.className = 'v27-app v27-studio';
    body.innerHTML =
      '<div class="v27-studio-preview" id="v27StudioPreview">' +
        '<div class="v27-studio-bg"></div>' +
        '<svg viewBox="0 0 160 160" aria-hidden="true"><circle cx="80" cy="62" r="30" fill="#f0c9a8"/>' +
        '<path d="M50 58c0-22 14-34 30-34s30 12 30 34c-10-8-20-12-30-12s-20 4-30 12Z" fill="#3b2a24"/>' +
        '<path d="M28 160c4-40 24-62 52-62s48 22 52 62" fill="#4a6fa5"/>' +
        '<circle cx="69" cy="62" r="3" fill="#3b2a24"/><circle cx="91" cy="62" r="3" fill="#3b2a24"/>' +
        '<path d="M72 78c5 4 11 4 16 0" stroke="#a45d55" stroke-width="2" fill="none" stroke-linecap="round"/></svg>' +
        '<span data-i18n="v27_studio_preview">' + v27Esc(_t('v27_studio_preview')) + '</span>' +
      '</div>' +
      '<div class="v27-section">' + rows.map(function (r) {
        return v27ToggleRow(v27Esc(_t(r[1])), v27Esc(_t(r[2])), 'data-studio="' + r[0] + '"', !!s[r[0]]);
      }).join('') + '</div>';
    v27ApplyStudio(body);
    body.onclick = function (e) {
      var b = e.target.closest('[data-studio]');
      if (!b) return;
      s[b.dataset.studio] = !s[b.dataset.studio];
      v27Save(); v27ApplyStudio(body);
    };
  }

  /* ---------- 通行密钥 ---------- */
  function v27RenderPasskeys(body) {
    var s = V27.s.passkeys;
    function rows() {
      if (!s.items.length) return '<div class="v27-empty" data-i18n="v27_pass_empty">' + v27Esc(_t('v27_pass_empty')) + '</div>';
      return s.items.map(function (it) {
        return '<div class="v27-pass-item"><span class="v27-pass-ico">K</span>' +
          '<div><b>' + v27Esc(it.site) + '</b><span>' + v27Esc(it.user) + ' · ' + v27Esc(it.date) + '</span></div>' +
          '<button type="button" class="v27-pass-del" data-pass-del="' + it.id + '" data-i18n-title="v27_pass_delete" title="' + v27Esc(_t('v27_pass_delete')) + '">×</button></div>';
      }).join('');
    }
    body.className = 'v27-app v27-passkeys';
    body.innerHTML =
      '<div class="v27-head"><div><h2 data-i18n="app_passkeys">' + v27Esc(_t('app_passkeys')) + '</h2>' +
        '<p data-i18n="v27_pass_sync_d">' + v27Esc(_t('v27_pass_sync_d')) + '</p></div>' +
        v27Switch(s.sync, 'data-pass-sync aria-label="' + v27Esc(_t('v27_pass_sync')) + '"') + '</div>' +
      '<div class="v27-section"><div class="v27-pass-bar"><b data-i18n="v27_pass_sync">' + v27Esc(_t('v27_pass_sync')) + '</b>' +
        '<button type="button" class="btn" id="v27PassAdd" data-i18n="v27_pass_add">' + v27Esc(_t('v27_pass_add')) + '</button></div>' +
        '<div class="v27-pass-list" id="v27PassList">' + rows() + '</div></div>';
    function syncUI() {
      var sw = body.querySelector('[data-pass-sync]');
      if (sw) sw.classList.toggle('on', !!s.sync);
      body.querySelector('#v27PassList').innerHTML = rows();
      _apply();
    }
    body.onclick = function (e) {
      if (e.target.closest('[data-pass-sync]')) { s.sync = !s.sync; v27Save(); syncUI(); return; }
      if (e.target.closest('#v27PassAdd')) {
        var n = s.items.length + 1;
        s.items.push({ id: Date.now(), site: 'passkey-' + n + '.example', user: _t('v27_pass_new', { n: n }), date: '2026-11-29' });
        v27Save(); syncUI(); return;
      }
      var del = e.target.closest('[data-pass-del]');
      if (del) {
        var id = Number(del.dataset.passDel);
        s.items = s.items.filter(function (it) { return it.id !== id; });
        v27Save(); syncUI();
      }
    };
    syncUI();
  }

  /* ---------- 接入 AppWindows ---------- */
  var v27RenderOld = AppWindows._renderContent;
  AppWindows._renderContent = function (win, type, opts) {
    var body = win.querySelector('.win-body');
    if (type === 'palette') return v27RenderPalette(body, win);
    if (type === 'lighting') return v27RenderLighting(body);
    if (type === 'energy') return v27RenderEnergy(body);
    if (type === 'studio') return v27RenderStudio(body);
    if (type === 'passkeys') return v27RenderPasskeys(body);
    return v27RenderOld.call(this, win, type, opts);
  };

  var v27TitleOld = AppWindows._defaultTitle;
  AppWindows._defaultTitle = function (type) {
    var map = {
      palette: _t('app_palette'), lighting: _t('app_lighting'),
      energy: _t('app_energy'), studio: _t('app_studio'), passkeys: _t('app_passkeys')
    };
    return map[type] || v27TitleOld.call(this, type);
  };
  var v27IconOld = AppWindows._defaultIcon;
  AppWindows._defaultIcon = function (type) {
    var ic = {
      palette: '<svg viewBox="0 0 16 16"><rect x="2" y="2" width="12" height="12" rx="3" fill="#5c2d91"/><path d="M5 6h6M5 9h4" stroke="#fff" stroke-width="1.2" stroke-linecap="round"/></svg>',
      lighting: '<svg viewBox="0 0 16 16"><circle cx="8" cy="6" r="3.4" fill="#f5c04a"/><path d="M5 10h6M6 12.5h4" stroke="#8b98aa" stroke-width="1.2"/></svg>',
      energy: '<svg viewBox="0 0 16 16"><path d="M9 1.5L4 9h3l-1 5.5L12 7H9l1-5.5Z" fill="#0f7b3f"/></svg>',
      studio: '<svg viewBox="0 0 16 16"><rect x="1.5" y="3.5" width="13" height="9" rx="2" fill="#2b88d8"/><circle cx="8" cy="8" r="2.6" fill="#fff"/></svg>',
      passkeys: '<svg viewBox="0 0 16 16"><circle cx="5.5" cy="6.5" r="3" fill="none" stroke="#0067c0" stroke-width="1.5"/><path d="M7.8 8.8l5 5M11 11l1.5-1.5" stroke="#0067c0" stroke-width="1.5" stroke-linecap="round"/></svg>'
    };
    return ic[type] || v27IconOld.call(this, type);
  };

  /* 开始菜单分类（v23.1 的分类表在共享作用域内） */
  if (typeof V231_CATS !== 'undefined') {
    V231_CATS.palette = 'system';
    V231_CATS.lighting = 'settings';
    V231_CATS.energy = 'system';
    V231_CATS.studio = 'creative';
    V231_CATS.passkeys = 'settings';
  }

  /* ---------- 全局入口 ---------- */
  document.addEventListener('keydown', function (e) {
    if (!(e.ctrlKey || e.metaKey) || !e.shiftKey) return;
    if (String(e.key || '').toLowerCase() !== 'k') return;
    e.preventDefault(); e.stopPropagation();
    AppWindows.open('palette', { id: 'v27-palette', width: 620, height: 450 });
  }, true);

  (function v27HelpRow() {
    var list = $('#helpOverlay .help-list');
    if (!list || $('#v27HelpRow')) return;
    var row = document.createElement('div');
    row.className = 'help-row';
    row.id = 'v27HelpRow';
    row.innerHTML = '<kbd>Ctrl</kbd><kbd>Shift</kbd><kbd>K</kbd><span data-i18n="help_palette">' + v27Esc(_t('help_palette')) + '</span>';
    list.appendChild(row);
  })();

  document.addEventListener('langchange', function () {
    $$('.app-window').forEach(function (win) {
      if (V27.types.indexOf(win.dataset.type) >= 0) {
        AppWindows._renderContent(win, win.dataset.type, {});
      }
    });
    _apply();
  });
