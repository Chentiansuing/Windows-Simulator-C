  /* ============================================================
     v32.0 — Aero 2.0
     四种材质模式 / Aero Studio 实时预览 / 更多视觉元素
     ============================================================ */
  var V32 = { key: 'win11_v32_state', types: ['aerostudio'] };

  function v32Default() { return { tint: 18, glow: true }; }
  function v32Load() {
    var s = v32Default();
    try {
      var p = JSON.parse(localStorage.getItem(V32.key) || '{}');
      if (typeof p.tint === 'number') s.tint = Math.max(0, Math.min(60, p.tint));
      if (typeof p.glow === 'boolean') s.glow = p.glow;
    } catch (e) {}
    return s;
  }
  function v32Save() {
    try { localStorage.setItem(V32.key, JSON.stringify(V32.s)); } catch (e) {}
  }
  V32.s = v32Load();

  function v32Esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function v32Apply() {
    document.documentElement.style.setProperty('--aero-tint-alpha', String(V32.s.tint / 100));
    document.body.classList.toggle('v32-glow-on', !!V32.s.glow);
  }
  v32Apply();

  function v32RenderStudio(body) {
    var modes = ['glass', 'acrylic', 'mica', 'solid'];
    body.className = 'v29-app v32-studio';
    body.innerHTML =
      '<div class="v29-head"><div><h2 data-i18n="app_aerostudio">' + v32Esc(_t('app_aerostudio')) + '</h2>' +
        '<p data-i18n="v32_studio_sub">' + v32Esc(_t('v32_studio_sub')) + '</p></div></div>' +
      '<div class="v32-section"><b data-i18n="v32_materials">' + v32Esc(_t('v32_materials')) + '</b>' +
        '<div class="v32-materials">' + modes.map(function (m) {
          return '<button type="button" class="v32-material v32-' + m + '" data-aero-mode="' + m + '">' +
            '<span class="v32-material-card"></span><b data-i18n="v32_mode_' + m + '">' + v32Esc(_t('v32_mode_' + m)) + '</b>' +
            '<small data-i18n="v32_desc_' + m + '">' + v32Esc(_t('v32_desc_' + m)) + '</small></button>';
        }).join('') + '</div></div>' +
      '<div class="v32-section"><b data-i18n="v32_tune">' + v32Esc(_t('v32_tune')) + '</b>' +
        '<div class="v32-tune-row"><label>' + v32Esc(_t('v32_tint')) + '</label>' +
          '<input id="v32Tint" type="range" min="0" max="60" value="' + V32.s.tint + '">' +
          '<b id="v32TintVal">' + V32.s.tint + '%</b></div>' +
        '<label class="v32-switch"><input type="checkbox" id="v32Glow" ' + (V32.s.glow ? 'checked' : '') + '><span>' + v32Esc(_t('v32_glow')) + '</span></label></div>' +
      '<div class="v32-section"><b data-i18n="v32_samples">' + v32Esc(_t('v32_samples')) + '</b>' +
        '<div class="v32-samples"><div class="v32-sample-card v32-acrylic"><b>' + v32Esc(_t('v32_sample_window')) + '</b><span>' + v32Esc(_t('v32_sample_window_d')) + '</span></div>' +
          '<div class="v32-sample-pill">' + v32Esc(_t('v32_sample_pill')) + '</div>' +
          '<button type="button" class="btn primary">' + v32Esc(_t('v32_sample_button')) + '</button>' +
          '<span class="v32-sample-badge">AERO 2.0</span></div></div>';

    function paint() {
      document.querySelectorAll('.v32-material').forEach(function (b) {
        b.classList.toggle('on', state.aeroGlass && b.dataset.aeroMode === state.aeroMode);
      });
    }
    body.querySelector('#v32Tint').addEventListener('input', function () {
      V32.s.tint = Number(this.value);
      body.querySelector('#v32TintVal').textContent = V32.s.tint + '%';
      v32Apply(); v32Save();
    });
    body.querySelector('#v32Glow').addEventListener('change', function () {
      V32.s.glow = this.checked; v32Apply(); v32Save();
    });
    body.onclick = function (e) {
      var b = e.target.closest('[data-aero-mode]');
      if (!b) return;
      state.aeroMode = b.dataset.aeroMode;
      state.aeroGlass = state.aeroMode !== 'solid';
      state.uiPreset = 'custom';
      applyTheme(); savePrefs(); toast(_t('set_saved')); paint();
    };
    paint();
  }

  var v32RenderOld = AppWindows._renderContent;
  AppWindows._renderContent = function (win, type, opts) {
    if (type === 'aerostudio') return v32RenderStudio(win.querySelector('.win-body'));
    return v32RenderOld.call(this, win, type, opts);
  };
  var v32TitleOld = AppWindows._defaultTitle;
  AppWindows._defaultTitle = function (type) {
    return type === 'aerostudio' ? _t('app_aerostudio') : v32TitleOld.call(this, type);
  };
  var v32IconOld = AppWindows._defaultIcon;
  AppWindows._defaultIcon = function (type) {
    if (type === 'aerostudio') return '<svg viewBox="0 0 16 16"><defs><linearGradient id="v32g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#65b8ff"/><stop offset="1" stop-color="#b06bff"/></linearGradient></defs><rect x="1.5" y="1.5" width="13" height="13" rx="4" fill="url(#v32g)"/><path d="M4 10c2-3 6-3 8 0" stroke="#fff" stroke-width="1.2" fill="none"/></svg>';
    return v32IconOld.call(this, type);
  };
  if (typeof V231_CATS !== 'undefined') V231_CATS.aerostudio = 'creative';

  var v32CommandsOld = v27Commands;
  v27Commands = function () {
    return v32CommandsOld().concat([
      { id: 'app:aerostudio', group: 'apps', label: _t('app_aerostudio'), mark: '◈' },
      { id: 'act:aero_glass', group: 'actions', label: _t('v32_act_glass'), mark: '◇' },
      { id: 'act:aero_mica', group: 'actions', label: _t('v32_act_mica'), mark: '◉' }
    ]);
  };
  var v32RunOld = v27RunCommand;
  v27RunCommand = function (id) {
    if (id === 'act:aero_glass' || id === 'act:aero_mica') {
      state.aeroMode = id === 'act:aero_glass' ? 'glass' : 'mica';
      state.aeroGlass = true; state.uiPreset = 'custom';
      applyTheme(); savePrefs(); toast(_t('set_saved')); return;
    }
    return v32RunOld(id);
  };

  document.addEventListener('langchange', function () {
    $$('.app-window').forEach(function (win) {
      if (win.dataset.type === 'aerostudio') AppWindows._renderContent(win, 'aerostudio', {});
    });
    _apply();
  });
