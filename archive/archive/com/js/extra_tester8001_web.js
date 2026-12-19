  /* ============================================================
     Windows Simulator Tester 26330.8001 — Settings Unified Edition
     Font Studio (family/size/weight/spacing + presets + live preview
     + persisted CSS variables) and a unified Settings Hub that folds
     the scattered standalone settings apps into one categorized place.
     Everything is injected without replacing the existing engines.
     ============================================================ */
  var VTESTER8001 = {
    version: '36.0.26330.8001',
    release: 'Settings Unified Edition',
    types: ['fontlab', 'settingshub', 'superhub8001'],
    key: 'win11_tester8001_state'
  };

  var V8001_GROUPS = {
    fonts: ['fontFamily', 'fontSize', 'fontWeight', 'lineSpacing', 'letterSpacing', 'fontPresets', 'fontPreview', 'fontPersist'],
    hub: ['groupAppearance', 'groupSystem', 'groupProductivity', 'groupAdvanced', 'hubSearch', 'hubFavorites', 'hubLaunch'],
    settings: ['fontsPage', 'unifiedHub', 'migrateV2']
  };
  var V8001_ORDER = ['fonts', 'hub', 'settings'];
  var V8001_DEFAULT = {};
  V8001_ORDER.forEach(function (g) {
    V8001_GROUPS[g].forEach(function (k) { V8001_DEFAULT[k] = true; });
  });
  var V8001_KEYS = Object.keys(V8001_DEFAULT);

  /* Font families: key -> CSS stack. */
  var V8001_FAMILIES = [
    ['segoe', 'Segoe UI Variable Text', '"Segoe UI Variable Text","Segoe UI","Microsoft YaHei UI",system-ui,sans-serif'],
    ['yahei', 'Microsoft YaHei', '"Microsoft YaHei UI","Microsoft YaHei","Segoe UI",system-ui,sans-serif'],
    ['consolas', 'Consolas', 'Consolas,"Cascadia Mono","Courier New",monospace'],
    ['georgia', 'Georgia', 'Georgia,"Times New Roman","Songti SC",serif'],
    ['arial', 'Arial', 'Arial,Helvetica,"Microsoft YaHei",sans-serif'],
    ['system', 'System UI', 'system-ui,-apple-system,"Segoe UI",sans-serif']
  ];
  var V8001_SIZES = [12, 13, 14, 15, 16, 18, 20];
  var V8001_WEIGHTS = [[300, 'Light'], [400, 'Regular'], [500, 'Medium'], [600, 'Semibold'], [700, 'Bold']];
  var V8001_PRESETS = [
    ['default', 'Default', 'segoe', 14, 400, 1.5, 0],
    ['compact', 'Compact', 'segoe', 12, 400, 1.3, 0],
    ['comfortable', 'Comfortable', 'segoe', 15, 400, 1.7, 0.2],
    ['large', 'Large print', 'segoe', 18, 400, 1.6, 0],
    ['mono', 'Code', 'consolas', 13, 400, 1.5, 0],
    ['serif', 'Serif', 'georgia', 15, 400, 1.6, 0.3]
  ];

  /* Standalone settings apps folded into the unified Settings Hub. */
  var V8001_MERGE = [
    ['personalize', 'appearance', 'Personalization'],
    ['theme2', 'appearance', 'Theme Workshop 2.0'],
    ['colorstudio', 'appearance', 'Color Studio'],
    ['night2', 'appearance', 'Dark Mode 2.0'],
    ['lighting', 'appearance', 'Dynamic Lighting'],
    ['wallpaperlab', 'appearance', 'Wallpaper Studio'],
    ['iconstudio', 'appearance', 'Icon Pack 4.0'],
    ['bioslab', 'system', 'Simulated BIOS'],
    ['layoutlab', 'system', 'Fullscreen Layouts'],
    ['energy', 'system', 'Energy Saver'],
    ['sysrefresh', 'system', 'System Refresh'],
    ['stability', 'system', 'Stability Center'],
    ['securityhub', 'system', 'Security Hub'],
    ['keymap', 'productivity', 'Shortcut Guide'],
    ['keymap9001', 'productivity', 'Shortcut Center'],
    ['shortcutmap', 'productivity', 'Shortcut Overview'],
    ['run2', 'productivity', 'Run 2.0'],
    ['texttools', 'productivity', 'Text Tools'],
    ['award', 'productivity', 'W11SIM-Award'],
    ['settingsport', 'advanced', 'Settings Migration'],
    ['bridgehub', 'advanced', 'Bridge Hub'],
    ['debugapi', 'advanced', 'Debugging API'],
    ['devrelease', 'advanced', 'Release Channels']
  ];
  var V8001_HUB_GROUPS = ['appearance', 'system', 'productivity', 'advanced'];
  var V8001_HUB_FLAG = {
    appearance: 'groupAppearance', system: 'groupSystem',
    productivity: 'groupProductivity', advanced: 'groupAdvanced'
  };

  function v8001Blank() {
    return {
      flags: {},
      font: {
        family: 'segoe', size: 14, weight: 400, lineHeight: 1.5, letterSpacing: 0,
        preset: 'default', applied: 0, history: []
      },
      hub: { favorites: [], launches: {}, visits: 0, last: '', search: '' },
      settings: { changes: [], last: '' }
    };
  }
  var V8001 = {
    s: v8001Blank(),
    style: null,
    hub: { hooked: false },
    settings: { hooked: false },
    renderWrapper: false
  };

  function v8001T(k, ctx, fallback) {
    var v = (typeof _t === 'function' ? _t(k) : '') || k;
    if (fallback && v === k) v = fallback;
    if (ctx && typeof ctx === 'object') {
      Object.keys(ctx).forEach(function (key) {
        v = String(v).split('{' + key + '}').join(String(ctx[key]));
      });
    }
    return v;
  }
  function v8001Esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function v8001Toast(msg) { if (typeof toast === 'function') { try { toast(msg); } catch (e) {} } }
  function v8001Log(msg, kind) {
    if (typeof t4123Log === 'function') { try { t4123Log(msg, kind || 'ok'); } catch (e) {} }
  }
  function v8001Flag(k) {
    return Object.prototype.hasOwnProperty.call(V8001.s.flags, k)
      ? V8001.s.flags[k] === true : V8001_DEFAULT[k] === true;
  }
  function v8001SetFlag(k, on) {
    if (V8001_KEYS.indexOf(k) < 0) return false;
    V8001.s.flags[k] = !!on;
    v8001Save();
    v8001ApplyFont();
    return true;
  }
  function v8001OnCount() { return V8001_KEYS.filter(v8001Flag).length; }
  function v8001Save() { try { localStorage.setItem(VTESTER8001.key, JSON.stringify(V8001.s)); } catch (e) {} }
  function v8001Load() {
    V8001.s = v8001Blank();
    V8001_KEYS.forEach(function (k) { V8001.s.flags[k] = true; });
    try {
      var raw = JSON.parse(localStorage.getItem(VTESTER8001.key) || '{}');
      if (raw && typeof raw === 'object') {
        V8001_KEYS.forEach(function (k) {
          if (raw.flags && typeof raw.flags[k] === 'boolean') V8001.s.flags[k] = raw.flags[k];
        });
        if (raw.font && typeof raw.font === 'object') {
          Object.keys(V8001.s.font).forEach(function (k) {
            var got = raw.font[k], want = V8001.s.font[k];
            if (Array.isArray(want) && Array.isArray(got)) V8001.s.font[k] = got.slice(0, 40);
            else if (typeof got === typeof want) V8001.s.font[k] = got;
          });
        }
        if (raw.hub && typeof raw.hub === 'object') {
          Object.keys(V8001.s.hub).forEach(function (k) {
            var got = raw.hub[k], want = V8001.s.hub[k];
            if (Array.isArray(want) && Array.isArray(got)) V8001.s.hub[k] = got.slice(0, 40);
            else if (want && typeof want === 'object' && got && typeof got === 'object') {
              Object.keys(want).forEach(function (sub) {
                if (typeof got[sub] === typeof want[sub]) want[sub] = got[sub];
              });
            } else if (typeof got === typeof want) V8001.s.hub[k] = got;
          });
        }
      }
    } catch (e) {}
    v8001ValidateFont();
  }

  function v8001FamilyStack(key) {
    for (var i = 0; i < V8001_FAMILIES.length; i++) {
      if (V8001_FAMILIES[i][0] === key) return V8001_FAMILIES[i][2];
    }
    return V8001_FAMILIES[0][2];
  }
  function v8001ValidateFont() {
    var f = V8001.s.font;
    if (!V8001_FAMILIES.some(function (x) { return x[0] === f.family; })) f.family = 'segoe';
    if (V8001_SIZES.indexOf(Number(f.size)) < 0) f.size = 14;
    if (!V8001_WEIGHTS.some(function (x) { return x[0] === Number(f.weight); })) f.weight = 400;
    f.lineHeight = Math.min(2, Math.max(1.1, Number(f.lineHeight) || 1.5));
    f.letterSpacing = Math.min(3, Math.max(0, Number(f.letterSpacing) || 0));
  }
  function v8001FontCss(f) {
    return 'html{--font:' + v8001FamilyStack(f.family) + ';--v8001-size:' + f.size + 'px;' +
      '--v8001-weight:' + f.weight + ';--v8001-lh:' + f.lineHeight + ';' +
      '--v8001-ls:' + f.letterSpacing + 'px}' +
      'body{font-family:var(--font);font-size:var(--v8001-size);font-weight:var(--v8001-weight);' +
      'line-height:var(--v8001-lh);letter-spacing:var(--v8001-ls)}';
  }
  function v8001ApplyFont() {
    v8001ValidateFont();
    if (typeof document === 'undefined') return '';
    if (!V8001.style || !V8001.style.parentNode) {
      V8001.style = document.getElementById('v8001-font-style');
      if (!V8001.style) {
        V8001.style = document.createElement('style');
        V8001.style.id = 'v8001-font-style';
        var head = document.head || document.documentElement;
        if (head && head.appendChild) head.appendChild(V8001.style);
      }
    }
    var css = v8001FontCss(V8001.s.font);
    try { V8001.style.textContent = css; } catch (e) {}
    return css;
  }
  function v8001SetFont(partial, silent) {
    var f = V8001.s.font;
    Object.keys(partial || {}).forEach(function (k) {
      if (Object.prototype.hasOwnProperty.call(f, k)) f[k] = partial[k];
    });
    v8001ValidateFont();
    f.applied++;
    f.history.unshift({ t: Date.now(), family: f.family, size: f.size, weight: f.weight, preset: f.preset });
    f.history = f.history.slice(0, 30);
    v8001ApplyFont();
    v8001Save();
    if (!silent) v8001Log('8001: font ' + f.family + ' ' + f.size + 'px/' + f.weight);
    return { family: f.family, size: f.size, weight: f.weight, lineHeight: f.lineHeight, letterSpacing: f.letterSpacing, preset: f.preset };
  }
  function v8001ApplyPreset(id, silent) {
    for (var i = 0; i < V8001_PRESETS.length; i++) {
      var p = V8001_PRESETS[i];
      if (p[0] === id) {
        var res = v8001SetFont({ preset: p[0], family: p[2], size: p[3], weight: p[4], lineHeight: p[5], letterSpacing: p[6] }, true);
        if (!silent) {
          v8001Toast(v8001T('v8001_font_applied', { n: p[1] }));
          v8001Log('8001: preset ' + p[0]);
        }
        return res;
      }
    }
    return null;
  }
  function v8001ResetFont(silent) {
    var res = v8001ApplyPreset('default', true);
    if (!silent) { v8001Toast(v8001T('v8001_font_reset')); v8001Log('8001: font reset'); }
    return res;
  }

  function v8001Open(type) {
    if (typeof AppWindows !== 'undefined' && typeof AppWindows.open === 'function') return AppWindows.open(type);
    if (typeof openAppType === 'function') return openAppType(type);
    return false;
  }
  function v8001OpenSettings(page) {
    if (typeof openSettingsPage === 'function') return openSettingsPage(page);
    if (typeof AppWindows !== 'undefined' && typeof AppWindows.open === 'function') return AppWindows.open('settings');
    return false;
  }
  function v8001HubIds(group) {
    return V8001_MERGE.filter(function (m) {
      return (!group || m[1] === group) && v8001Flag(V8001_HUB_FLAG[m[1]]);
    }).map(function (m) { return m[0]; });
  }
  function v8001IsFavorite(id) { return V8001.s.hub.favorites.indexOf(id) >= 0; }
  function v8001ToggleFavorite(id) {
    var i = V8001.s.hub.favorites.indexOf(id);
    if (i >= 0) V8001.s.hub.favorites.splice(i, 1);
    else V8001.s.hub.favorites.push(id);
    v8001Save();
    return V8001.s.hub.favorites.indexOf(id) >= 0;
  }
  function v8001Launch(id) {
    V8001.s.hub.launches[id] = (V8001.s.hub.launches[id] || 0) + 1;
    V8001.s.hub.visits++;
    V8001.s.hub.last = id;
    v8001Save();
    v8001Log('8001: hub launched ' + id);
    return v8001Open(id);
  }
  function v8001SettingsChange(what, silent) {
    V8001.s.settings.changes.unshift({ what: what, t: Date.now() });
    V8001.s.settings.changes = V8001.s.settings.changes.slice(0, 40);
    V8001.s.settings.last = what;
    v8001Save();
    if (!silent) v8001Log('8001: settings ' + what);
  }

  /* ---------------- App renderers ---------------- */
  function v8001Head(title, sub, tag) {
    return '<div class="v8001-head"><div><h2>' + v8001Esc(title) + '</h2><p>' + v8001Esc(sub) + '</p></div>' +
      '<span class="v8001-tag">' + v8001Esc(tag) + '</span></div>';
  }
  function v8001Section(title, inner) {
    return '<section class="v8001-section"><h3>' + v8001Esc(title) + '</h3>' + inner + '</section>';
  }
  function v8001Btn(id, label, cls) {
    return '<button type="button" class="v8001-btn ' + (cls || '') + '" data-v8001="' + id + '">' + v8001Esc(label) + '</button>';
  }

  function v8001FontPreview() {
    var f = V8001.s.font;
    return '<div class="v8001-preview" id="v8001Preview" style="font-family:' + v8001FamilyStack(f.family) +
      ';font-size:' + Math.max(14, f.size + 2) + 'px;font-weight:' + f.weight +
      ';line-height:' + f.lineHeight + ';letter-spacing:' + f.letterSpacing + 'px">' +
      '<b>Windows Simulator Tester</b><br>' +
      '<span>' + v8001Esc(v8001T('v8001_preview_line')) + '</span><br>' +
      '<code>Aa Bb Cc 0123456789 — 字体预览</code></div>';
  }

  function v8001RenderFontLab(body) {
    if (!body) return '';
    var f = V8001.s.font;
    var famRows = V8001_FAMILIES.map(function (x) {
      return '<button type="button" class="v8001-choice ' + (f.family === x[0] ? 'on' : '') +
        '" data-v8001="family" data-value="' + x[0] + '" style="font-family:' + x[2] + '">' + v8001Esc(x[1]) + '</button>';
    }).join('');
    var sizeRows = V8001_SIZES.map(function (n) {
      return '<button type="button" class="v8001-choice ' + (Number(f.size) === n ? 'on' : '') +
        '" data-v8001="size" data-value="' + n + '">' + n + ' px</button>';
    }).join('');
    var weightRows = V8001_WEIGHTS.map(function (w) {
      return '<button type="button" class="v8001-choice ' + (Number(f.weight) === w[0] ? 'on' : '') +
        '" data-v8001="weight" data-value="' + w[0] + '" style="font-weight:' + w[0] + '">' + v8001Esc(w[1]) + '</button>';
    }).join('');
    var presetRows = V8001_PRESETS.map(function (p) {
      return '<button type="button" class="v8001-preset ' + (f.preset === p[0] ? 'on' : '') +
        '" data-v8001="preset" data-value="' + p[0] + '"><b>' + v8001Esc(p[1]) + '</b><span>' +
        p[3] + 'px · ' + p[4] + '</span></button>';
    }).join('');
    var lh = Math.round(f.lineHeight * 10) / 10;
    var ls = Math.round(f.letterSpacing * 10) / 10;
    var html = v8001Head(v8001T('app_fontlab'), v8001T('v8001_fontlab_d'), '8001') +
      v8001Section(v8001T('v8001_font_preview'), v8001FontPreview()) +
      v8001Section(v8001T('v8001_font_family'), '<div class="v8001-choices">' + famRows + '</div>') +
      v8001Section(v8001T('v8001_font_size'), '<div class="v8001-choices">' + sizeRows + '</div>') +
      v8001Section(v8001T('v8001_font_weight'), '<div class="v8001-choices">' + weightRows + '</div>') +
      v8001Section(v8001T('v8001_font_spacing'),
        '<div class="v8001-range-row"><label>' + v8001Esc(v8001T('v8001_line_height')) + '</label>' +
        '<input type="range" min="11" max="20" value="' + Math.round(f.lineHeight * 10) + '" data-v8001="lineHeight">' +
        '<b>' + lh + '</b></div>' +
        '<div class="v8001-range-row"><label>' + v8001Esc(v8001T('v8001_letter_spacing')) + '</label>' +
        '<input type="range" min="0" max="30" value="' + Math.round(f.letterSpacing * 10) + '" data-v8001="letterSpacing">' +
        '<b>' + ls + ' px</b></div>') +
      v8001Section(v8001T('v8001_font_presets'), '<div class="v8001-presets">' + presetRows + '</div>') +
      v8001Section(v8001T('v8001_font_actions'),
        v8001Btn('apply', v8001T('v8001_apply'), 'primary') +
        v8001Btn('reset', v8001T('v8001_reset')) +
        v8001Btn('settings', v8001T('v8001_open_font_settings'))) +
      '<div class="v8001-meta">' + v8001Esc(v8001T('v8001_font_meta', {
        n: f.family + ' / ' + f.size + 'px / ' + f.weight + ' / ' + lh + ' / ' + ls + 'px',
        c: f.applied
      })) + '</div>';
    body.innerHTML = html;
    v8001BindFontLab(body);
    return body.innerHTML;
  }

  function v8001RefreshPreview(body) {
    var pv = body && body.querySelector ? body.querySelector('#v8001Preview') : null;
    if (!pv) return;
    var f = V8001.s.font;
    pv.style.fontFamily = v8001FamilyStack(f.family);
    pv.style.fontSize = Math.max(14, f.size + 2) + 'px';
    pv.style.fontWeight = String(f.weight);
    pv.style.lineHeight = String(f.lineHeight);
    pv.style.letterSpacing = f.letterSpacing + 'px';
  }
  function v8001RefreshChoices(body, attr, value) {
    if (!body || !body.querySelectorAll) return;
    var nodes = body.querySelectorAll('[data-v8001="' + attr + '"]');
    for (var i = 0; i < nodes.length; i++) {
      if (nodes[i].classList && nodes[i].classList.toggle) {
        nodes[i].classList.toggle('on', String(nodes[i].getAttribute('data-value')) === String(value));
      }
    }
  }
  function v8001BindFontLab(body) {
    if (!body || body.__v8001FontBound) return;
    body.__v8001FontBound = true;
    body.addEventListener('click', function (e) {
      var t = e.target && e.target.closest ? e.target.closest('[data-v8001]') : null;
      if (!t) return;
      var a = t.getAttribute('data-v8001');
      var v = t.getAttribute('data-value');
      if (a === 'family' || a === 'size' || a === 'weight') {
        var patch = {};
        patch[a] = (a === 'size' || a === 'weight') ? Number(v) : v;
        patch.preset = 'custom';
        v8001SetFont(patch, true);
        v8001RefreshChoices(body, a, v);
        v8001RefreshChoices(body, 'preset', 'custom');
        v8001RefreshPreview(body);
        v8001SettingsChange('font:' + a + ':' + v, true);
      } else if (a === 'preset') {
        v8001ApplyPreset(v, true);
        v8001RefreshChoices(body, 'preset', v);
        ['family', 'size', 'weight'].forEach(function (k) {
          v8001RefreshChoices(body, k, V8001.s.font[k]);
        });
        var ranges = body.querySelectorAll ? body.querySelectorAll('input[data-v8001]') : [];
        for (var i = 0; i < ranges.length; i++) {
          var rk = ranges[i].getAttribute('data-v8001');
          if (rk === 'lineHeight') ranges[i].value = Math.round(V8001.s.font.lineHeight * 10);
          if (rk === 'letterSpacing') ranges[i].value = Math.round(V8001.s.font.letterSpacing * 10);
        }
        v8001RefreshPreview(body);
        v8001Toast(v8001T('v8001_font_applied', { n: v }));
        v8001SettingsChange('preset:' + v, true);
      } else if (a === 'apply') {
        v8001ApplyFont();
        v8001Toast(v8001T('v8001_font_applied_global'));
        v8001Log('8001: font applied globally');
      } else if (a === 'reset') {
        v8001ResetFont(true);
        v8001RenderFontLab(body);
        v8001Toast(v8001T('v8001_font_reset'));
      } else if (a === 'settings') {
        v8001OpenSettings('fonts');
      }
    }, true);
    body.addEventListener('input', function (e) {
      var t = e.target;
      if (!t || !t.getAttribute) return;
      var a = t.getAttribute('data-v8001');
      if (a === 'lineHeight') {
        v8001SetFont({ lineHeight: Number(t.value) / 10, preset: 'custom' }, true);
        v8001RefreshPreview(body);
      } else if (a === 'letterSpacing') {
        v8001SetFont({ letterSpacing: Number(t.value) / 10, preset: 'custom' }, true);
        v8001RefreshPreview(body);
      }
    }, true);
  }

  function v8001RenderHub(body) {
    if (!body) return '';
    V8001.s.hub.visits++;
    var groupsHtml = V8001_HUB_GROUPS.filter(function (g) { return v8001Flag(V8001_HUB_FLAG[g]); }).map(function (g) {
      var rows = V8001_MERGE.filter(function (m) { return m[1] === g; }).map(function (m) {
        var fav = v8001IsFavorite(m[0]);
        return '<div class="v8001-hub-item" data-v8001-app="' + m[0] + '">' +
          '<div class="v8001-hub-txt"><b>' + v8001Esc(v8001T('app_' + m[0], {}, m[2])) + '</b>' +
          '<span>' + v8001Esc(v8001T('v8001_hub_' + g)) + '</span></div>' +
          '<button type="button" class="v8001-fav ' + (fav ? 'on' : '') + '" data-v8001="fav" data-value="' + m[0] + '">★</button>' +
          '<button type="button" class="v8001-launch" data-v8001="launch" data-value="' + m[0] + '">' +
          v8001Esc(v8001T('v8001_open')) + '</button></div>';
      }).join('');
      return v8001Section(v8001T('v8001_group_' + g), '<div class="v8001-hub-list">' + rows + '</div>');
    }).join('');
    var favIds = V8001.s.hub.favorites.filter(function (id) {
      return V8001_MERGE.some(function (m) { return m[0] === id; });
    });
    var favHtml = favIds.length
      ? '<div class="v8001-favbar">' + favIds.map(function (id) {
          return '<button type="button" class="v8001-favchip" data-v8001="launch" data-value="' + id + '">' +
            v8001Esc(v8001T('app_' + id, {}, id)) + '</button>';
        }).join('') + '</div>'
      : '<div class="v8001-empty">' + v8001Esc(v8001T('v8001_hub_no_fav')) + '</div>';
    var html = v8001Head(v8001T('app_settingshub'), v8001T('v8001_hub_d'), '8001') +
      '<div class="v8001-hub-search"><input type="search" id="v8001HubSearch" placeholder="' +
      v8001Esc(v8001T('v8001_hub_search')) + '"></div>' +
      v8001Section(v8001T('v8001_hub_favorites'), favHtml) +
      groupsHtml +
      '<div class="v8001-meta">' + v8001Esc(v8001T('v8001_hub_meta', {
        n: v8001HubIds().length, c: V8001.s.hub.visits
      })) + '</div>';
    body.innerHTML = html;
    v8001BindHub(body);
    v8001Save();
    return body.innerHTML;
  }
  function v8001BindHub(body) {
    if (!body || body.__v8001HubBound) return;
    body.__v8001HubBound = true;
    body.addEventListener('click', function (e) {
      var t = e.target && e.target.closest ? e.target.closest('[data-v8001]') : null;
      if (!t) return;
      var a = t.getAttribute('data-v8001');
      var v = t.getAttribute('data-value');
      if (a === 'fav') {
        var on = v8001ToggleFavorite(v);
        if (t.classList && t.classList.toggle) t.classList.toggle('on', on);
        v8001Toast(v8001T(on ? 'v8001_fav_added' : 'v8001_fav_removed'));
      } else if (a === 'launch') {
        v8001Launch(v);
      }
    }, true);
    body.addEventListener('input', function (e) {
      var t = e.target;
      if (!t || t.id !== 'v8001HubSearch' || !body.querySelectorAll) return;
      var q = String(t.value || '').trim().toLowerCase();
      V8001.s.hub.search = q;
      var items = body.querySelectorAll('.v8001-hub-item');
      for (var i = 0; i < items.length; i++) {
        items[i].style.display = (!q || (items[i].textContent || '').toLowerCase().indexOf(q) >= 0) ? '' : 'none';
      }
    }, true);
  }

  function v8001RenderHubHome(body) {
    if (!body) return '';
    var stats = v8001FullAudit();
    var html = v8001Head(v8001T('app_superhub8001'), v8001T('v8001_hub_home_d'), '8001') +
      v8001Section(v8001T('v8001_hub_home_cards'),
        '<div class="v8001-cards">' +
        v8001Btn('open-fontlab', v8001T('app_fontlab'), 'primary') +
        v8001Btn('open-hub', v8001T('app_settingshub'), 'primary') +
        v8001Btn('open-fontsettings', v8001T('v8001_open_font_settings')) +
        '</div>') +
      v8001Section(v8001T('v8001_audit_title'),
        '<div class="v8001-audit">' +
        '<div><b>' + stats.flags.enabled + '/' + stats.flags.total + '</b><span>' + v8001Esc(v8001T('v8001_audit_flags')) + '</span></div>' +
        '<div><b>' + stats.hub.total + '</b><span>' + v8001Esc(v8001T('v8001_audit_apps')) + '</span></div>' +
        '<div><b>' + stats.font.family + ' ' + stats.font.size + '</b><span>' + v8001Esc(v8001T('v8001_audit_font')) + '</span></div>' +
        '<div><b>' + stats.settings.changes + '</b><span>' + v8001Esc(v8001T('v8001_audit_changes')) + '</span></div>' +
        '</div>') +
      v8001Section(v8001T('v8001_hub_home_actions'),
        v8001Btn('audit-export', v8001T('v8001_export')) +
        v8001Btn('open-settings', v8001T('v8001_open_settings'))) +
      '<div class="v8001-meta">' + v8001Esc(v8001T('v8001_hub_home_meta', { v: VTESTER8001.version })) + '</div>';
    body.innerHTML = html;
    if (!body.__v8001HomeBound) {
      body.__v8001HomeBound = true;
      body.addEventListener('click', function (e) {
        var t = e.target && e.target.closest ? e.target.closest('[data-v8001]') : null;
        if (!t) return;
        var a = t.getAttribute('data-v8001');
        if (a === 'open-fontlab') v8001Open('fontlab');
        else if (a === 'open-hub') v8001Open('settingshub');
        else if (a === 'open-fontsettings') v8001OpenSettings('fonts');
        else if (a === 'open-settings') v8001OpenSettings('home');
        else if (a === 'audit-export') {
          v8001Toast(v8001T('v8001_export_done'));
          v8001Log('8001: audit exported\n' + v8001Export());
        }
      }, true);
    }
    return body.innerHTML;
  }

  var V8001_RENDER = {
    fontlab: function (body) { return v8001RenderFontLab(body); },
    settingshub: function (body) { return v8001RenderHub(body); },
    superhub8001: function (body) { return v8001RenderHubHome(body); }
  };
  var V8001_ICONS = {
    fontlab: '<svg viewBox="0 0 24 24"><rect x="2.2" y="2.2" width="19.6" height="19.6" rx="5.4" fill="#be185d"/><text x="12" y="16.5" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">Aa</text></svg>',
    settingshub: '<svg viewBox="0 0 24 24"><rect x="2.2" y="2.2" width="19.6" height="19.6" rx="5.4" fill="#475569"/><circle cx="12" cy="12" r="3.4" fill="#fff"/><path d="M12 3v2.4M12 18.6V21M3 12h2.4M18.6 12H21M5.8 5.8l1.7 1.7M16.5 16.5l1.7 1.7M18.2 5.8l-1.7 1.7M7.5 16.5l-1.7 1.7" stroke="#fff" stroke-width="1.1"/></svg>',
    superhub8001: '<svg viewBox="0 0 24 24"><rect x="2.2" y="2.2" width="19.6" height="19.6" rx="5.4" fill="#7c3aed"/><circle cx="12" cy="12" r="2.6" fill="#fff"/><circle cx="6" cy="6" r="1.7" fill="none" stroke="#fff" stroke-width="1.3"/><circle cx="18" cy="6" r="1.7" fill="none" stroke="#fff" stroke-width="1.3"/><circle cx="6" cy="18" r="1.7" fill="none" stroke="#fff" stroke-width="1.3"/><circle cx="18" cy="18" r="1.7" fill="none" stroke="#fff" stroke-width="1.3"/></svg>'
  };

  /* ---------------- Settings integration ---------------- */
  function v8001BuildFontsPage() {
    var f = V8001.s.font;
    if (typeof v34b2Group !== 'function' || typeof v34b2Seg !== 'function' || typeof v34b2Link !== 'function') return null;
    var famOpts = V8001_FAMILIES.map(function (x) { return [x[0], x[1]]; });
    var sizeOpts = V8001_SIZES.map(function (n) { return [String(n), n + 'px']; });
    var weightOpts = V8001_WEIGHTS.map(function (w) { return [String(w[0]), w[1]]; });
    var presetOpts = V8001_PRESETS.map(function (p) { return [p[0], p[1]]; });
    var h = {};
    if (typeof V34B2 !== 'undefined') V34B2.handlers = h;
    h.fontFamilySeg = function (v) { v8001SetFont({ family: v, preset: 'custom' }); };
    h.fontSizeSeg = function (v) { v8001SetFont({ size: Number(v), preset: 'custom' }); };
    h.fontWeightSeg = function (v) { v8001SetFont({ weight: Number(v), preset: 'custom' }); };
    h.fontPresetSeg = function (v) { v8001ApplyPreset(v); };
    h.fontOpenStudio = function () { v8001Open('fontlab'); };
    h.hubOpenHub = function () { v8001Open('settingshub'); };
    return [
      v34b2Group(v8001T('v8001_settings_font_group'), [
        v34b2Seg('fontPresetSeg', v8001T('v8001_font_presets'), v8001T('v8001_settings_preset_desc'), presetOpts, f.preset),
        v34b2Seg('fontFamilySeg', v8001T('v8001_font_family'), v8001T('v8001_settings_family_desc'), famOpts, f.family),
        v34b2Seg('fontSizeSeg', v8001T('v8001_font_size'), v8001T('v8001_settings_size_desc'), sizeOpts, String(f.size)),
        v34b2Seg('fontWeightSeg', v8001T('v8001_font_weight'), v8001T('v8001_settings_weight_desc'), weightOpts, String(f.weight)),
        v34b2Link('fontOpenStudio', v8001T('v8001_open_font_studio'), v8001T('v8001_open_font_studio_desc'))
      ]),
      v34b2Group(v8001T('v8001_settings_hub_group'), [
        v34b2Link('hubOpenHub', v8001T('app_settingshub'), v8001T('v8001_settings_hub_desc'))
      ])
    ];
  }

  function v8001SettingsToolbar() {
    return '<div class="v8001-toolbar">' +
      '<button type="button" data-v8001-settings="fonts">' + v8001Esc(v8001T('v8001_open_font_settings')) + '</button>' +
      '<button type="button" data-v8001-settings="hub">' + v8001Esc(v8001T('app_settingshub')) + '</button>' +
      '<button type="button" data-v8001-settings="fontlab">' + v8001Esc(v8001T('app_fontlab')) + '</button>' +
      '</div>';
  }
  function v8001PatchSettingsBody(body) {
    if (!body) return;
    if (body.insertAdjacentHTML && !body.querySelector('.v8001-toolbar')) {
      body.insertAdjacentHTML('afterbegin', v8001SettingsToolbar());
    }
    if (!body.__v8001SettingsBound) {
      body.__v8001SettingsBound = true;
      body.addEventListener('click', function (e) {
        var t = e.target && e.target.closest ? e.target.closest('[data-v8001-settings]') : null;
        if (!t) return;
        e.preventDefault(); e.stopPropagation();
        var a = t.getAttribute('data-v8001-settings');
        v8001SettingsChange('toolbar:' + a, true);
        if (a === 'fonts') v8001OpenSettings('fonts');
        else if (a === 'hub') v8001Open('settingshub');
        else if (a === 'fontlab') v8001Open('fontlab');
      }, true);
    }
  }

  /* ---------------- Audit / export ---------------- */
  function v8001FullAudit() {
    return {
      version: VTESTER8001.version,
      flags: { total: V8001_KEYS.length, enabled: v8001OnCount() },
      apps: { registered: VTESTER8001.types.every(function (t) { return (typeof V27 !== 'undefined' && (V27.types || []).indexOf(t) >= 0); }), total: VTESTER8001.types.length },
      font: {
        family: V8001.s.font.family, size: V8001.s.font.size, weight: V8001.s.font.weight,
        lineHeight: V8001.s.font.lineHeight, letterSpacing: V8001.s.font.letterSpacing,
        preset: V8001.s.font.preset, applied: V8001.s.font.applied,
        css: v8001FontCss(V8001.s.font)
      },
      hub: { total: v8001HubIds().length, favorites: V8001.s.hub.favorites.length, visits: V8001.s.hub.visits, groups: V8001_HUB_GROUPS.slice() },
      settings: { changes: V8001.s.settings.changes.length, last: V8001.s.settings.last, fontsPage: typeof V34B2_PAGES !== 'undefined' && V34B2_PAGES.some(function (p) { return p[0] === 'fonts'; }) }
    };
  }
  function v8001Export() {
    try { return JSON.stringify({ version: VTESTER8001.version, state: V8001.s, audit: v8001FullAudit() }, null, 2); }
    catch (e) { return '{}'; }
  }

  /* ---------------- Wiring ---------------- */
  if (typeof AppWindows !== 'undefined' && typeof AppWindows._renderContent === 'function') {
    var v8001ContentOld = AppWindows._renderContent;
    AppWindows._renderContent = function (win, type, opts) {
      var body = win && win.querySelector ? win.querySelector('.win-body') : null;
      if (body && V8001_RENDER[type]) {
        var fn = V8001_RENDER[type];
        fn.call(AppWindows, body, win, opts);
        return;
      }
      return v8001ContentOld.apply(this, arguments);
    };
    V8001.renderWrapper = true;
  }
  if (typeof AppWindows !== 'undefined' && typeof AppWindows._renderSettings === 'function') {
    var v8001SettingsOld = AppWindows._renderSettings;
    AppWindows._renderSettings = function (body, page) {
      var r = v8001SettingsOld.apply(this, arguments);
      try { v8001PatchSettingsBody(body); } catch (e) {}
      return r;
    };
    V8001.settings.hooked = true;
  }
  if (typeof V27 !== 'undefined') V27.types = V27.types.concat(VTESTER8001.types);
  if (typeof V231_CATS !== 'undefined') {
    VTESTER8001.types.forEach(function (t) {
      V231_CATS[t] = t === 'superhub8001' ? 'system' : 'personalization';
    });
  }
  if (typeof V34B2_PAGES !== 'undefined' && !V34B2_PAGES.some(function (p) { return p[0] === 'fonts'; })) {
    V34B2_PAGES.push(['fonts', 'v8001_page_fonts', V8001_ICONS.fontlab]);
  }
  if (typeof v34b2BuildPage === 'function') {
    var v8001BuildOld = v34b2BuildPage;
    v34b2BuildPage = function (body, page) {
      if (page === 'fonts' && v8001Flag('fontsPage')) {
        var sections = v8001BuildFontsPage();
        if (sections) return sections;
      }
      if (VTESTER8001.types.indexOf(page) >= 0 && typeof v34b2Group === 'function' && typeof v34b2Link === 'function') {
        var h = {}; if (typeof V34B2 !== 'undefined') V34B2.handlers = h;
        h[page] = function () { v8001Open(page); };
        return [v34b2Group(v8001T('app_' + page), [v34b2Link(page, v8001T('app_' + page), v8001T('v8001_link_' + page))])];
      }
      return v8001BuildOld.apply(this, arguments);
    };
  }
  if (typeof v34bChecks === 'function') {
    var v8001ChecksOld = v34bChecks;
    v34bChecks = function () {
      var a = v8001FullAudit();
      return v8001ChecksOld.apply(this, arguments).concat([
        ['v8001_diag_flags', a.flags.total === 18 && a.flags.enabled === 18],
        ['v8001_diag_apps', a.apps.registered && a.apps.total === 3],
        ['v8001_diag_font', a.font.css.indexOf('--v8001-size') >= 0 && a.font.applied >= 0],
        ['v8001_diag_hub', a.hub.total === 23 && a.hub.groups.length === 4],
        ['v8001_diag_settings', a.settings.fontsPage && a.settings.changes >= 0]
      ]);
    };
  }
  if (typeof v27Commands === 'function') {
    var v8001CmdsOld = v27Commands;
    v27Commands = function () {
      return v8001CmdsOld.apply(this, arguments).concat(VTESTER8001.types.map(function (t) {
        return { id: 'app:' + t, group: 'apps', label: v8001T('app_' + t), mark: '80' };
      }));
    };
  }

  /* ---------------- Debugging API ---------------- */
  var V8001_ARGS = [
    'fontLab', 'fontApply', 'fontPreset', 'fontProbe',
    'settingsHub', 'hubLaunch', 'hubProbe', 'mergeAudit'
  ];
  if (typeof C4_GROUPS !== 'undefined') {
    C4_GROUPS.super8001 = V8001_ARGS.slice();
    if (typeof C4_GROUP_LABEL !== 'undefined') C4_GROUP_LABEL.super8001 = 'c4_g_super8001';
  }
  if (typeof C4_ARGS !== 'undefined') {
    V8001_ARGS.forEach(function (a) { if (C4_ARGS.indexOf(a) < 0) C4_ARGS.push(a); });
  }
  if (typeof t4123RunArg === 'function') {
    var v8001ArgOld = t4123RunArg;
    t4123RunArg = function (cmd, value) {
      var c = String(cmd || '');
      var apps = { fontLab: 'fontlab', settingsHub: 'settingshub' };
      if (apps[c]) { v8001Open(apps[c]); v8001Log('8001: opened ' + apps[c]); return; }
      if (c === 'fontApply') {
        v8001ApplyFont();
        v8001Log('8001: font applied ' + V8001.s.font.family + '/' + V8001.s.font.size);
        return;
      }
      if (c === 'fontPreset') {
        var r = v8001ApplyPreset(String(value || 'default'), true);
        v8001Log('8001: preset ' + String(value || 'default') + ' -> ' + (r ? 'ok' : 'unknown'));
        return;
      }
      if (c === 'fontProbe') {
        var f = V8001.s.font;
        v8001Log('8001 font: ' + f.family + ' ' + f.size + 'px/' + f.weight + ' lh=' + f.lineHeight + ' ls=' + f.letterSpacing + ' applied=' + f.applied);
        return;
      }
      if (c === 'hubLaunch') {
        var id = String(value || V8001.s.hub.last || 'personalize');
        var ok = v8001HubIds().indexOf(id) >= 0 ? v8001Launch(id) : false;
        v8001Log('8001: hub launch ' + id + ' -> ' + (ok ? 'ok' : 'missing'));
        return;
      }
      if (c === 'hubProbe') {
        v8001Log('8001 hub: apps=' + v8001HubIds().length + ' fav=' + V8001.s.hub.favorites.length + ' visits=' + V8001.s.hub.visits);
        return;
      }
      if (c === 'mergeAudit') {
        var a = v8001FullAudit();
        v8001Log('8001 audit: flags=' + a.flags.enabled + '/' + a.flags.total + ' apps=' + a.apps.total +
          ' hub=' + a.hub.total + ' font=' + a.font.family + '/' + a.font.size + ' page=' + (a.settings.fontsPage ? 'on' : 'off'));
        return;
      }
      return v8001ArgOld.apply(this, arguments);
    };
  }

  /* ---------------- Boot & expose ---------------- */
  v8001Load();
  v8001ApplyFont();
  window.__simulator8001 = {
    version: VTESTER8001.version,
    release: VTESTER8001.release,
    apps: VTESTER8001.types.slice(),
    render: V8001_RENDER,
    flags: { all: V8001_KEYS.slice(), groups: V8001_ORDER.slice(), is: v8001Flag, set: v8001SetFlag, count: v8001OnCount },
    audit: v8001FullAudit,
    export: v8001Export,
    font: {
      css: function () { return v8001FontCss(V8001.s.font); },
      apply: v8001ApplyFont,
      set: v8001SetFont,
      preset: v8001ApplyPreset,
      reset: v8001ResetFont,
      families: V8001_FAMILIES.map(function (x) { return x[0]; }),
      sizes: V8001_SIZES.slice(),
      weights: V8001_WEIGHTS.map(function (w) { return w[0]; }),
      presets: V8001_PRESETS.map(function (p) { return p[0]; }),
      current: function () { return JSON.parse(JSON.stringify(V8001.s.font)); }
    },
    hub: {
      ids: v8001HubIds,
      groups: V8001_HUB_GROUPS.slice(),
      launch: v8001Launch,
      favorite: v8001ToggleFavorite,
      favorites: function () { return V8001.s.hub.favorites.slice(); },
      render: v8001RenderHub
    },
    settings: { renderFontsPage: v8001BuildFontsPage, changes: function () { return V8001.s.settings.changes.slice(); } },
    state: V8001
  };
