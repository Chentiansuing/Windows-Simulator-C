  /* ============================================================
     Windows Simulator Tester 26311.0123
     Second Developer Release | December, 2026
     Icon Pack 3.0 + Lucent Fluent UI + detail micro-interactions
     ============================================================ */
  var VTESTER0123 = {
    version: '36.0.26311.0123',
    release: 'Second Developer Release | December, 2026',
    types: ['fluent3'],
    key: 'win11_tester0123_state'
  };

  /* ---------- Icon Pack 3.0: one coherent 36-glyph set ---------- */
  var I3_ICONS = {
    app: '<rect x="4" y="4" width="16" height="16" rx="5"/><path d="M8 12h8M12 8v8"/>',
    edge: '<circle cx="12" cy="12" r="8"/><path d="M4.5 9.5h15M12 4c4 4 4 12 0 16M12 4c-4 4-4 12 0 16"/>',
    files: '<path d="M4 6h6l2 2h8v11H4z"/><path d="M7 13h10M7 16h7"/>',
    settings: '<circle cx="12" cy="12" r="3.2"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M3.5 7l8.5 6 8.5-6"/>',
    calculator: '<rect x="5" y="3" width="14" height="18" rx="3"/><path d="M8 7h8M8 11h2M14 11h2M8 15h2M14 15h2M8 18h8"/>',
    photos: '<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="8.5" cy="9" r="1.6"/><path d="M4 17l5-5 4 4 3-3 4 4"/>',
    weather: '<circle cx="9" cy="9" r="3.3"/><path d="M9 2v2M9 15v2M2 9h2M15 9h2M4 4l1.4 1.4M13.6 13.6L15 15"/><path d="M8 19h9a3 3 0 0 0 0-6 4.5 4.5 0 0 0-8.6 1A2.5 2.5 0 0 0 8 19z"/>',
    copilot: '<path d="M12 3c1.4 4.4 3.2 6.2 7.5 7.5-4.3 1.3-6.1 3.1-7.5 7.5-1.4-4.4-3.2-6.2-7.5-7.5C8.8 9.2 10.6 7.4 12 3z"/><path d="M18.5 17c.5 1.5 1.2 2.2 2.7 2.7-1.5.5-2.2 1.2-2.7 2.7"/>',
    maps: '<path d="M9 3L3 5v16l6-2 6 2 6-2V3l-6 2-6-2z"/><path d="M9 3v16M15 5v16"/>',
    recorder: '<rect x="6" y="3" width="12" height="18" rx="3"/><circle cx="12" cy="12" r="3.4"/>',
    taskmgr: '<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M3 9h18M8 13h8M8 16h5"/>',
    terminal: '<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M7 9l3 3-3 3M13 15h4"/>',
    notepad: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 3v2h8V3M8 9h8M8 13h8M8 17h5"/>',
    player: '<circle cx="12" cy="12" r="9"/><path d="M10 8l7 4-7 4V8z"/>',
    store: '<path d="M4 8h16l-1 12H5L4 8z"/><path d="M8 9V6a4 4 0 0 1 8 0v3"/>',
    feedback: '<path d="M4 5h16v11H9l-5 3V5z"/><path d="M8 9h8M8 12h5"/>',
    fixverify: '<path d="M12 3l7 3v5c0 4-2.7 6.5-7 8-4.3-1.5-7-4-7-8V6l7-3z"/><path d="M9 12l2 2 4-4"/>',
    repairhub: '<path d="M14.5 4.5a5 5 0 0 0-6 6L4 15v5h5l4.5-4.5a5 5 0 0 0 6-6L16 12l-3-3 1.5-4.5z"/>',
    devrelease: '<path d="M8 7l-4 5 4 5M16 7l4 5-4 5M13.5 4l-3 16"/>',
    epic9001: '<path d="M12 3l2.2 5.8L20 11l-5.8 2.2L12 19l-2.2-5.8L4 11l5.8-2.2z"/><circle cx="12" cy="11" r="1.6"/>',
    notify2: '<path d="M6 17V10a6 6 0 0 1 12 0v7l2 1H4l2-1z"/><path d="M10 20h4"/>',
    quick2: '<path d="M3 8h18M3 16h18"/><circle cx="8" cy="8" r="2.2"/><circle cx="16" cy="16" r="2.2"/>',
    desk2: '<rect x="2.5" y="4" width="19" height="13" rx="2.5"/><path d="M7 20h10"/>',
    files3: '<path d="M3 7h7l2 2h9v10H3z"/><path d="M6 13h12M6 16h8"/>',
    sysmon: '<path d="M3 18h4l3-8 3 11 3-7 4 4"/>',
    theme2: '<circle cx="12" cy="12" r="8.5"/><circle cx="9" cy="9" r="1.3"/><circle cx="14.5" cy="8" r="1.3"/><circle cx="15.5" cy="14" r="1.3"/><path d="M6 16a7 7 0 0 0 9 2"/>',
    keymap9001: '<rect x="2.5" y="6" width="19" height="12" rx="3"/><path d="M6 10h1M10 10h1M14 10h1M18 10h1M8 14h8"/>',
    tasks9001: '<path d="M5 5l3 3 5-6"/><path d="M5 15h14M5 19h9"/>',
    fluent3: '<path d="M12 2l9 5v10l-9 5-9-5V7l9-5z"/><path d="M3 7l9 5 9-5M12 12v10"/>',
    weather2: '<circle cx="9" cy="8" r="3"/><path d="M9 2v2M3 8h2M14 8h2"/><path d="M7 18h10a3 3 0 0 0 0-6 4.5 4.5 0 0 0-8.5 1A2.5 2.5 0 0 0 7 18z"/>',
    datehub: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/><circle cx="8" cy="14" r="1"/><circle cx="12" cy="14" r="1"/>',
    browser: '<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M3 9h18M7 6.5h.01M10 6.5h.01"/>',
    install: '<path d="M12 3v12M8 11l4 4 4-4"/><path d="M4 18v2h16v-2"/>',
    camera: '<rect x="3" y="6" width="18" height="14" rx="3"/><circle cx="12" cy="13" r="3.5"/><path d="M8 6l1.5-2h5L16 6"/>',
    security: '<path d="M12 3l8 3v5c0 5-3.3 8-8 10-4.7-2-8-5-8-10V6l8-3z"/><path d="M9 12l2 2 4-4"/>',
    onedrive: '<path d="M4 17h8a4 4 0 0 0 1-7.9A5 5 0 0 0 4 9.5 3.8 3.8 0 0 0 4 17z"/><path d="M15 12h2a3.5 3.5 0 0 1 0 7h-2"/>'
  };
  var I3_STYLES = ['fluent', 'outline', 'soft', 'mono'];
  var I3_MATERIALS = ['acrylic', 'mica', 'frosted', 'clear'];

  var V0123_GROUP = ['i3Enabled', 'i3Tiles', 'i3Fluent', 'i3Acrylic', 'i3Shadow', 'i3Radius',
                     'i3Ripple', 'i3Focus', 'i3Skeleton', 'i3Smooth', 'i3Reduced', 'i3Audit'];
  var V0123_DEFAULT = {};
  V0123_GROUP.forEach(function (k) { V0123_DEFAULT[k] = true; });
  var V0123 = {
    s: {
      flags: {}, tab: 'icons', style: 'fluent', material: 'acrylic',
      radius: 13, blur: 22, shadow: 16
    }
  };

  function v0123T(k, ctx) {
    var v = _t(k, ctx) || k;
    if (ctx && typeof ctx === 'object') {
      Object.keys(ctx).forEach(function (key) { v = String(v).split('{' + key + '}').join(String(ctx[key])); });
    }
    return v;
  }
  function v0123Esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function v0123Toast(msg) { if (typeof toast === 'function') { try { toast(msg); } catch (e) {} } }
  function v0123Flag(k) {
    return Object.prototype.hasOwnProperty.call(V0123.s.flags, k) ? V0123.s.flags[k] === true : V0123_DEFAULT[k] === true;
  }
  function v0123SetFlag(k, on) {
    if (V0123_GROUP.indexOf(k) < 0) return false;
    V0123.s.flags[k] = !!on;
    v0123Save(); v0123Apply();
    return true;
  }
  function v0123OnCount() { return V0123_GROUP.filter(v0123Flag).length; }
  function v0123Save() { try { localStorage.setItem(VTESTER0123.key, JSON.stringify(V0123.s)); } catch (e) {} }
  function v0123Load() {
    V0123.s = { flags: {}, tab: 'icons', style: 'fluent', material: 'acrylic', radius: 13, blur: 22, shadow: 16 };
    V0123_GROUP.forEach(function (k) { V0123.s.flags[k] = true; });
    try {
      var raw = JSON.parse(localStorage.getItem(VTESTER0123.key) || '{}');
      if (raw && typeof raw === 'object') {
        V0123_GROUP.forEach(function (k) {
          if (raw.flags && typeof raw.flags[k] === 'boolean') V0123.s.flags[k] = raw.flags[k];
        });
        if (I3_STYLES.indexOf(raw.style) >= 0) V0123.s.style = raw.style;
        if (I3_MATERIALS.indexOf(raw.material) >= 0) V0123.s.material = raw.material;
        if (['icons', 'materials', 'details'].indexOf(raw.tab) >= 0) V0123.s.tab = raw.tab;
        ['radius', 'blur', 'shadow'].forEach(function (k) {
          if (typeof raw[k] === 'number' && isFinite(raw[k])) V0123.s[k] = Math.max(0, Math.min(60, raw[k]));
        });
      }
    } catch (e) {}
    v0123Save();
  }
  function v0123Download(data, name) {
    try {
      var url = URL.createObjectURL(new Blob([data], { type: 'application/json;charset=utf-8' }));
      var a = document.createElement('a'); a.href = url; a.download = name;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
    } catch (e) {}
  }

  /* ---------- Icon sprite + application ---------- */
  function v0123Sprite() {
    try {
      if (document.getElementById('i3-sprite')) return document.getElementById('i3-sprite');
      var ns = 'http://www.w3.org/2000/svg';
      var svg = document.createElementNS ? document.createElementNS(ns, 'svg') : document.createElement('svg');
      svg.setAttribute('id', 'i3-sprite');
      svg.setAttribute('aria-hidden', 'true');
      svg.setAttribute('style', 'position:absolute;width:0;height:0;overflow:hidden;pointer-events:none');
      svg.innerHTML = Object.keys(I3_ICONS).map(function (k) {
        return '<symbol id="i3-' + k + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
          'stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' + I3_ICONS[k] + '</symbol>';
      }).join('');
      document.body.appendChild(svg);
      return svg;
    } catch (e) { return null; }
  }
  function v0123ApplyIcons() {
    if (!v0123Flag('i3Enabled') || !v0123Flag('i3Tiles')) return;
    v0123Sprite();
    try {
      $$('.sm-app').forEach(function (el) {
        var host = el.querySelector('.i14');
        if (!host || host.querySelector('.i3-icon')) return;
        var type = el.getAttribute('data-open') || 'app';
        var key = Object.prototype.hasOwnProperty.call(I3_ICONS, type) ? type : 'app';
        var ns = 'http://www.w3.org/2000/svg';
        var svg = document.createElementNS ? document.createElementNS(ns, 'svg') : document.createElement('svg');
        svg.setAttribute('class', 'i3-icon');
        svg.setAttribute('viewBox', '0 0 24 24');
        var use = document.createElementNS ? document.createElementNS(ns, 'use') : document.createElement('use');
        use.setAttribute('href', '#i3-' + key);
        svg.appendChild(use);
        host.appendChild(svg);
      });
    } catch (e) {}
  }
  function v0123Apply() {
    var s = V0123.s, body = document.body, root = document.documentElement;
    try {
      I3_STYLES.forEach(function (x) { body.classList.remove('i3-style-' + x); });
      I3_MATERIALS.forEach(function (x) { body.classList.remove('i3-mat-' + x); });
      body.classList.add('i3-style-' + s.style);
      body.classList.add('i3-mat-' + s.material);
      body.classList.toggle('i3-enabled', v0123Flag('i3Enabled'));
      body.classList.toggle('i3-ripple', v0123Flag('i3Ripple'));
      body.classList.toggle('i3-focus', v0123Flag('i3Focus'));
      body.classList.toggle('i3-skeleton', v0123Flag('i3Skeleton'));
      body.classList.toggle('i3-smooth', v0123Flag('i3Smooth'));
      body.classList.toggle('i3-reduced', v0123Flag('i3Reduced'));
      body.classList.toggle('i3-fluent', v0123Flag('i3Fluent'));
      root.style.setProperty('--i3-radius', String(s.radius) + 'px');
      root.style.setProperty('--i3-blur', String(s.blur) + 'px');
      root.style.setProperty('--i3-shadow', String(s.shadow) + 'px');
    } catch (e) {}
    v0123ApplyIcons();
  }
  function v0123Ripple(e) {
    if (!v0123Flag('i3Ripple') || !e.target || typeof e.target.closest !== 'function') return;
    var host = e.target.closest('button, .sm-app, .v9001-card, .v7130-module');
    if (!host) return;
    try {
      var dot = document.createElement('span');
      dot.className = 'i3-ripple-dot';
      host.appendChild(dot);
      setTimeout(function () { dot.remove(); }, 620);
    } catch (err) {}
  }

  /* ---------- Developer app ---------- */
  function v0123Head(title, sub) {
    return '<div class="v0123-head"><div><h2>' + v0123Esc(title) + '</h2><p>' + v0123Esc(sub) + '</p></div>' +
      '<span class="v0123-chip">3.0</span></div>';
  }
  function v0123Render(body) {
    if (!body) return;
    body.className = 'v29-app tester0123-app v0123-app';
    var tab = V0123.s.tab;
    body.innerHTML = v0123Head(v0123T('app_fluent3'), VTESTER0123.release) +
      '<div class="v0123-tabs">' + ['icons', 'materials', 'details'].map(function (x) {
        return '<button data-tab="' + x + '" class="' + (tab === x ? 'on' : '') + '">' +
          v0123Esc(v0123T('v0123_tab_' + x)) + '</button>';
      }).join('') + '</div>' +
      '<div class="v0123-body">' +
      (tab === 'icons' ? v0123IconsView() : tab === 'materials' ? v0123MaterialsView() : v0123DetailsView()) +
      '</div>';
    body.querySelectorAll('[data-tab]').forEach(function (b) {
      b.onclick = function () { V0123.s.tab = b.dataset.tab; v0123Save(); v0123Render(body); };
    });
    body.querySelectorAll('[data-style]').forEach(function (b) {
      b.onclick = function () { V0123.s.style = b.dataset.style; v0123Save(); v0123Apply(); v0123Render(body); };
    });
    body.querySelectorAll('[data-material]').forEach(function (b) {
      b.onclick = function () { V0123.s.material = b.dataset.material; v0123Save(); v0123Apply(); v0123Render(body); };
    });
    body.querySelectorAll('[data-detail]').forEach(function (b) {
      b.onchange = function () { v0123SetFlag(b.dataset.detail, b.checked); v0123Render(body); };
    });
    body.querySelectorAll('[data-glyph]').forEach(function (b) {
      b.onclick = function () {
        v0123Toast(v0123T('v0123_glyph', { n: b.dataset.glyph }));
        try { if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText('<use href="#i3-' + b.dataset.glyph + '"/>'); } catch (e) {}
      };
    });
    [['#v0123Radius', 'radius'], ['#v0123Blur', 'blur'], ['#v0123Shadow', 'shadow']].forEach(function (p) {
      var el = body.querySelector(p[0]);
      if (el) el.oninput = function () { V0123.s[p[1]] = Number(el.value); v0123Save(); v0123Apply(); };
    });
    var exp = body.querySelector('#v0123Export');
    if (exp) exp.onclick = function () {
      v0123Download(JSON.stringify(v0123Audit(), null, 2), 'tester-0123-design-report.json');
      v0123Toast(v0123T('v0123_exported'));
    };
  }
  function v0123IconsView() {
    var keys = Object.keys(I3_ICONS);
    return '<div class="v0123-summary"><b>' + keys.length + '</b><span>' + v0123T('v0123_icon_count') + '</span>' +
      '<button id="v0123Export">' + v0123T('v0123_export') + '</button></div>' +
      '<h3>' + v0123T('v0123_style') + '</h3><div class="v0123-chips">' + I3_STYLES.map(function (s) {
        return '<button data-style="' + s + '" class="' + (V0123.s.style === s ? 'on' : '') + '">' +
          v0123Esc(v0123T('v0123_style_' + s)) + '</button>';
      }).join('') + '</div>' +
      '<div class="v0123-glyphs">' + keys.map(function (k) {
        return '<button data-glyph="' + v0123Esc(k) + '" title="' + v0123Esc(k) + '">' +
          '<svg viewBox="0 0 24 24"><use href="#i3-' + v0123Esc(k) + '"/></svg><span>' + v0123Esc(k) + '</span></button>';
      }).join('') + '</div>' +
      '<p class="v0123-note">' + v0123Esc(v0123T('v0123_icons_note')) + '</p>';
  }
  function v0123MaterialsView() {
    return '<h3>' + v0123T('v0123_material') + '</h3><div class="v0123-chips">' + I3_MATERIALS.map(function (m) {
      return '<button data-material="' + m + '" class="' + (V0123.s.material === m ? 'on' : '') + '">' +
        v0123Esc(v0123T('v0123_mat_' + m)) + '</button>';
    }).join('') + '</div>' +
      '<div class="v0123-params">' +
      '<label>' + v0123T('v0123_radius') + '<input type="range" id="v0123Radius" min="6" max="24" value="' + V0123.s.radius + '"><b>' + V0123.s.radius + 'px</b></label>' +
      '<label>' + v0123T('v0123_blur') + '<input type="range" id="v0123Blur" min="4" max="48" value="' + V0123.s.blur + '"><b>' + V0123.s.blur + 'px</b></label>' +
      '<label>' + v0123T('v0123_shadow') + '<input type="range" id="v0123Shadow" min="0" max="40" value="' + V0123.s.shadow + '"><b>' + V0123.s.shadow + 'px</b></label></div>' +
      '<div class="v0123-sample"><div class="v0123-sample-card"><b>' + v0123T('v0123_sample_title') + '</b>' +
      '<p>' + v0123T('v0123_sample_d') + '</p></div></div>' +
      '<div class="v0123-actions"><button id="v0123Export">' + v0123T('v0123_export') + '</button></div>' +
      '<p class="v0123-note">' + v0123Esc(v0123T('v0123_material_note')) + '</p>';
  }
  function v0123DetailsView() {
    var keys = V0123_GROUP.slice(0, 11);
    return '<div class="v0123-details">' + keys.map(function (k) {
      return '<label><input type="checkbox" data-detail="' + k + '" ' + (v0123Flag(k) ? 'checked' : '') + '> ' +
        v0123Esc(v0123T('v0123_detail_' + k)) + '</label>';
    }).join('') + '</div>' +
      '<h3>' + v0123T('v0123_skeleton_demo') + '</h3><div class="v0123-skeleton"><i></i><i></i><i></i></div>' +
      '<div class="v0123-actions"><button id="v0123Export">' + v0123T('v0123_export') + '</button></div>' +
      '<p class="v0123-note">' + v0123Esc(v0123T('v0123_details_note')) + '</p>';
  }
  function v0123Audit() {
    var prev = window.__simulator9001 && typeof window.__simulator9001.audit === 'function'
      ? window.__simulator9001.audit() : null;
    var sprite = null;
    try { sprite = !!document.getElementById('i3-sprite'); } catch (e) {}
    return {
      build: VTESTER0123.version,
      release: VTESTER0123.release,
      icons: Object.keys(I3_ICONS).length,
      flags: { total: V0123_GROUP.length, enabled: v0123OnCount(), states: JSON.parse(JSON.stringify(V0123.s.flags)) },
      design: { style: V0123.s.style, material: V0123.s.material, radius: V0123.s.radius, blur: V0123.s.blur, shadow: V0123.s.shadow },
      sprite: sprite,
      appRegistered: typeof V27 !== 'undefined' && V27.types.indexOf('fluent3') >= 0,
      previousBuild: prev ? prev.build : '36.0.26310.9001',
      hooks: {
        icons: typeof v0123ApplyIcons === 'function' && /v0123Sprite/.test(String(v0123ApplyIcons)),
        ripple: typeof v0123Ripple === 'function'
      }
    };
  }

  /* ---------- Registration ---------- */
  if (typeof AppWindows !== 'undefined') {
    var v0123RenderOld = AppWindows._renderContent;
    AppWindows._renderContent = function (win, type, opts) {
      if (type === 'fluent3') return v0123Render(win.querySelector('.win-body'));
      return v0123RenderOld.call(this, win, type, opts);
    };
    var v0123TitleOld = AppWindows._defaultTitle;
    AppWindows._defaultTitle = function (type) {
      if (type === 'fluent3') return v0123T('app_fluent3');
      return v0123TitleOld.call(this, type);
    };
    var v0123IconOld = AppWindows._defaultIcon;
    AppWindows._defaultIcon = function (type) {
      if (type === 'fluent3') {
        return '<svg viewBox="0 0 24 24"><rect x="2.2" y="2.2" width="19.6" height="19.6" rx="5.4" fill="#0ea5e9"/>' +
          '<path d="M12 4l8 4v8l-8 4-8-4V8l8-4z" fill="none" stroke="#fff" stroke-width="1.7"/></svg>';
      }
      return v0123IconOld.call(this, type);
    };
  }
  if (typeof V27 !== 'undefined') V27.types = V27.types.concat(VTESTER0123.types);
  if (typeof V231_CATS !== 'undefined') V231_CATS.fluent3 = 'personalization';
  if (typeof V34B2_PAGES !== 'undefined') {
    V34B2_PAGES.splice(1, 0, ['fluent3', 'set_fluent3',
      '<svg viewBox="0 0 16 16"><path d="M8 1.5l6 3v7l-6 3-6-3v-7l6-3z" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M2 4.5l6 3 6-3M8 7.5v7" stroke="currentColor" stroke-width="1.1"/></svg>']);
  }
  var v0123BuildOld = v34b2BuildPage;
  v34b2BuildPage = function (body, page) {
    if (page === 'fluent3' && typeof v34b2Group === 'function') {
      var h = {}; V34B2.handlers = h;
      h.fluent = function () { AppWindows.open('fluent3'); };
      return [v34b2Group(v0123T('set_fluent3'), [
        v34b2Link('fluent', v0123T('app_fluent3'), v0123T('v0123_link_d'))
      ])];
    }
    return v0123BuildOld.call(this, body, page);
  };
  var v0123ChecksOld = v34bChecks;
  v34bChecks = function () {
    var a = v0123Audit();
    return v0123ChecksOld().concat([
      ['v0123_diag_flags', a.flags.total === 12 && a.flags.enabled === 12],
      ['v0123_diag_icons', a.icons === 37 && a.hooks.icons],
      ['v0123_diag_sprite', a.sprite === true],
      ['v0123_diag_style', a.appRegistered && a.design.style === V0123.s.style]
    ]);
  };
  var v0123CmdsOld = v27Commands;
  v27Commands = function () {
    return v0123CmdsOld().concat([
      { id: 'app:fluent3', group: 'apps', label: v0123T('app_fluent3'), mark: 'I3' }
    ]);
  };
  document.addEventListener('langchange', function () {
    $$('.app-window').forEach(function (win) {
      if (win.dataset.type === 'fluent3') AppWindows._renderContent(win, 'fluent3');
    });
  });
  document.addEventListener('click', v0123Ripple, true);

  v0123Load();
  v0123Apply();
  window.__simulator0123 = {
    version: VTESTER0123.version,
    release: VTESTER0123.release,
    icons: Object.keys(I3_ICONS),
    apply: v0123Apply,
    audit: v0123Audit,
    flags: { all: V0123_GROUP.slice(), is: v0123Flag, set: v0123SetFlag, count: v0123OnCount },
    state: V0123
  };
