  /* ============================================================
     Windows Simulator Tester 26330.6012
     Wallpaper Plus + Widget Lab.
     Wallpaper effects are applied to the existing #wall element;
     user widgets are injected into the existing Windows 11 widgets
     panel without replacing the built-in v18 widget engine.
     ============================================================ */
  var VTESTER6012N = {
    version: '36.0.26330.6012',
    release: 'Wallpaper Plus · Widget Lab',
    types: ['wallpaperlab', 'widgetlab', 'superhub6012'],
    key: 'win11_tester6012n_state'
  };

  var V6012N_GROUPS = {
    wall: ['wallLibrary', 'wallEffects', 'wallSlideshow', 'wallImport', 'wallExport'],
    widget: ['wgCatalog', 'wgBoard', 'wgPanel', 'wgLive', 'wgExport'],
    hub: ['hubAudit', 'hubFlags']
  };
  var V6012N_ORDER = ['wall', 'widget', 'hub'];
  var V6012N_DEFAULT = {};
  V6012N_ORDER.forEach(function (g) {
    V6012N_GROUPS[g].forEach(function (k) { V6012N_DEFAULT[k] = true; });
  });
  var V6012N_KEYS = Object.keys(V6012N_DEFAULT);

  /* 1-7 = shipped Bloom SVGs, 8-12 = generated gradient wallpapers. */
  var V6012N_WALLS = [
    ['1', 'v6012n_wall_1', 'url(assets/wallpapers/bloom-1.svg)'],
    ['2', 'v6012n_wall_2', 'url(assets/wallpapers/bloom-2.svg)'],
    ['3', 'v6012n_wall_3', 'url(assets/wallpapers/bloom-3.svg)'],
    ['4', 'v6012n_wall_4', 'url(assets/wallpapers/bloom-4.svg)'],
    ['5', 'v6012n_wall_5', 'url(assets/wallpapers/bloom-5.svg)'],
    ['6', 'v6012n_wall_6', 'url(assets/wallpapers/bloom-6.svg)'],
    ['7', 'v6012n_wall_7', 'url(assets/wallpapers/bloom-7.svg)'],
    ['8', 'v6012n_wall_8', 'linear-gradient(135deg,#0f172a 0%,#1d4ed8 48%,#38bdf8 100%)'],
    ['9', 'v6012n_wall_9', 'linear-gradient(160deg,#1e1b4b 0%,#7c3aed 52%,#f472b6 100%)'],
    ['10', 'v6012n_wall_10', 'linear-gradient(125deg,#052e16 0%,#047857 55%,#a3e635 100%)'],
    ['11', 'v6012n_wall_11', 'linear-gradient(145deg,#431407 0%,#c2410c 50%,#fbbf24 100%)'],
    ['12', 'v6012n_wall_12', 'linear-gradient(200deg,#0c4a6e 0%,#0f766e 45%,#0f172a 100%)']
  ];
  var V6012N_WIDGETS = [
    ['clock', 'v6012n_wg_t_clock'],
    ['weather', 'v6012n_wg_t_weather'],
    ['notes', 'v6012n_wg_t_notes'],
    ['system', 'v6012n_wg_t_system'],
    ['calendar', 'v6012n_wg_t_calendar'],
    ['countdown', 'v6012n_wg_t_countdown'],
    ['launcher', 'v6012n_wg_t_launcher'],
    ['tip', 'v6012n_wg_t_tip']
  ];
  var V6012N_TIPS = [
    'v6012n_tip_1', 'v6012n_tip_2', 'v6012n_tip_3', 'v6012n_tip_4', 'v6012n_tip_5'
  ];

  function v6012nBlank() {
    return {
      flags: {},
      wall: {
        current: '1', fit: 'cover', blur: 0, bright: 100, saturate: 100, hue: 0,
        overlay: 'none', tint: '#2563eb', slideshow: false, interval: 15,
        custom: null, history: [], lastProbe: '', lastSlide: 0, lastSynced: 0
      },
      widget: {
        items: [
          { id: 1, type: 'clock', size: 'normal', data: { text: '', target: '', city: '', apps: '' } },
          { id: 2, type: 'weather', size: 'normal', data: { text: '', target: '', city: '', apps: '' } },
          { id: 3, type: 'notes', size: 'wide', data: { text: '把今天最重要的事写在这里。', target: '', city: '', apps: '' } },
          { id: 4, type: 'system', size: 'normal', data: { text: '', target: '', city: '', apps: '' } }
        ],
        nextId: 5, history: [], lastProbe: '', system: ''
      }
    };
  }
  var V6012N = { s: v6012nBlank(), slideshow: null, ticker: null, dragging: null, panelReady: false };

  function v6012nT(k, ctx) {
    var v = (typeof _t === 'function' ? _t(k) : '') || k;
    if (ctx && typeof ctx === 'object') {
      Object.keys(ctx).forEach(function (key) {
        v = String(v).split('{' + key + '}').join(String(ctx[key]));
      });
    }
    return v;
  }
  function v6012nEsc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function v6012nToast(msg) { if (typeof toast === 'function') { try { toast(msg); } catch (e) {} } }
  function v6012nFlag(k) {
    return Object.prototype.hasOwnProperty.call(V6012N.s.flags, k)
      ? V6012N.s.flags[k] === true : V6012N_DEFAULT[k] === true;
  }
  function v6012nSetFlag(k, on) {
    if (V6012N_KEYS.indexOf(k) < 0) return false;
    V6012N.s.flags[k] = !!on;
    v6012nSave();
    v6012nApplyWall();
    v6012nInjectPanel();
    return true;
  }
  function v6012nOnCount() { return V6012N_KEYS.filter(v6012nFlag).length; }
  function v6012nSave() { try { localStorage.setItem(VTESTER6012N.key, JSON.stringify(V6012N.s)); } catch (e) {} }
  function v6012nLoad() {
    V6012N.s = v6012nBlank();
    V6012N_KEYS.forEach(function (k) { V6012N.s.flags[k] = true; });
    try {
      var raw = JSON.parse(localStorage.getItem(VTESTER6012N.key) || '{}');
      if (raw && typeof raw === 'object') {
        V6012N_KEYS.forEach(function (k) {
          if (raw.flags && typeof raw.flags[k] === 'boolean') V6012N.s.flags[k] = raw.flags[k];
        });
        Object.keys(V6012N.s).forEach(function (g) {
          if (g === 'flags' || !raw[g] || typeof raw[g] !== 'object') return;
          Object.keys(V6012N.s[g]).forEach(function (k) {
            var want = V6012N.s[g][k];
            var got = raw[g][k];
            if (Array.isArray(want) && Array.isArray(got)) V6012N.s[g][k] = got;
            else if (want && typeof want === 'object' && got && typeof got === 'object') {
              Object.keys(want).forEach(function (x) { if (got[x] !== undefined) want[x] = got[x]; });
            } else if (typeof got === typeof want) V6012N.s[g][k] = got;
          });
        });
      }
    } catch (e) {}
    v6012nSave();
  }
  function v6012nDownload(data, name) {
    try {
      var url = URL.createObjectURL(new Blob([data], { type: 'application/octet-stream;charset=utf-8' }));
      var a = document.createElement('a'); a.href = url; a.download = name;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
    } catch (e) {}
  }
  function v6012nApi(path, data, cb) {
    if (typeof fetch !== 'function') { cb({ ok: false, error: 'fetch unavailable' }); return; }
    var opts = {};
    if (data) {
      opts.method = 'POST';
      opts.headers = { 'Content-Type': 'application/json' };
      opts.body = JSON.stringify(data);
    }
    try {
      fetch(path, opts).then(function (r) { return r.json(); })
        .then(function (j) { cb(j || { ok: false, error: 'empty response' }); })
        .catch(function (e) { cb({ ok: false, error: String(e) }); });
    } catch (e) { cb({ ok: false, error: String(e) }); }
  }
  function v6012nHead(title, sub, chip) {
    return '<div class="v6012n-head"><div><h2>' + v6012nEsc(title) + '</h2><p>' +
      v6012nEsc(sub) + '</p></div><span class="v6012n-chip">' + v6012nEsc(chip || '6012') + '</span></div>';
  }
  function v6012nBody(body, cls, html) {
    if (!body) return;
    body.className = 'v29-app tester6012n-app ' + cls;
    body.innerHTML = html;
  }
  function v6012nRows(items, empty) {
    if (!items || !items.length) return '<p class="v6012n-empty">' + v6012nEsc(empty || v6012nT('v6012n_empty')) + '</p>';
    return items.map(function (x) {
      return '<div class="v6012n-row"><b>' + v6012nEsc(x.a) + '</b><span>' + v6012nEsc(x.b || '') +
        '</span><em>' + v6012nEsc(x.c || '') + '</em></div>';
    }).join('');
  }
  function v6012nBind(body, id, fn) {
    var el = body && body.querySelector ? body.querySelector(id) : null;
    if (el) el.onclick = fn;
  }
  function v6012nExport(body, id, fn, name) {
    v6012nBind(body, id, function () {
      v6012nDownload(JSON.stringify(fn(), null, 2), 'tester-6012-' + name + '.json');
      v6012nToast(v6012nT('v6012n_exported'));
    });
  }
  function v6012nRgba(hex, alpha) {
    var h = String(hex || '#2563eb').replace('#', '');
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    var r = parseInt(h.slice(0, 2), 16) || 0;
    var g = parseInt(h.slice(2, 4), 16) || 0;
    var b = parseInt(h.slice(4, 6), 16) || 0;
    return 'rgba(' + r + ',' + g + ',' + b + ',' + alpha + ')';
  }

  /* ============================================================
     1. Wallpaper Plus — 12 presets, filters, overlays, slideshow, import
     ============================================================ */
  function v6012nWallImage(id) {
    var w = V6012N.s.wall;
    if (w.custom && v6012nFlag('wallImport')) return w.custom;
    for (var i = 0; i < V6012N_WALLS.length; i++) {
      if (V6012N_WALLS[i][0] === String(id)) return V6012N_WALLS[i][2];
    }
    return V6012N_WALLS[0][2];
  }
  function v6012nWallLayers() {
    var w = V6012N.s.wall;
    var layers = [];
    if (w.overlay === 'tint') {
      layers.push('linear-gradient(120deg,' + v6012nRgba(w.tint, 0.28) + ',' + v6012nRgba(w.tint, 0.04) + ')');
    } else if (w.overlay === 'vignette') {
      layers.push('radial-gradient(circle at 50% 45%,transparent 32%,rgba(2,6,23,.62) 100%)');
    } else if (w.overlay === 'aurora') {
      layers.push('linear-gradient(200deg,rgba(56,189,248,.26),transparent 42%,rgba(168,85,247,.24))');
    }
    layers.push(v6012nWallImage(w.current));
    return layers.join(',');
  }
  function v6012nWallFilter() {
    var w = V6012N.s.wall;
    var f = [];
    if (Number(w.blur)) f.push('blur(' + Number(w.blur) + 'px)');
    if (Number(w.bright) !== 100) f.push('brightness(' + Number(w.bright) + '%)');
    if (Number(w.saturate) !== 100) f.push('saturate(' + Number(w.saturate) + '%)');
    if (Number(w.hue)) f.push('hue-rotate(' + Number(w.hue) + 'deg)');
    return f.length ? f.join(' ') : 'none';
  }
  function v6012nWallFit() {
    var fit = V6012N.s.wall.fit || 'cover';
    if (fit === 'stretch') return '100% 100%';
    if (fit === 'tile') return 'auto';
    if (fit === 'contain') return 'contain';
    return 'cover';
  }
  function v6012nApplyWall() {
    var wall = typeof document !== 'undefined' && document.querySelector ? document.querySelector('#wall') : null;
    if (!wall || !wall.style || !wall.style.setProperty) return;
    var w = V6012N.s.wall;
    try {
      wall.dataset.v6012n = '1';
      wall.style.setProperty('background-image', v6012nWallLayers(), 'important');
      wall.style.setProperty('background-size', v6012nWallFit(), 'important');
      wall.style.setProperty('background-position', 'center', 'important');
      wall.style.setProperty('background-repeat', w.fit === 'tile' ? 'repeat' : 'no-repeat', 'important');
      wall.style.setProperty('filter', v6012nWallFilter(), 'important');
    } catch (e) {}
  }
  function v6012nSyncBuiltin() {
    var w = V6012N.s.wall;
    var n = (typeof state !== 'undefined' && state.theme && Number(state.theme.wall)) || 1;
    if (n === Number(w.lastSynced)) return;
    w.lastSynced = n;
    if (n >= 1 && n <= 7) {
      w.current = String(n);
      w.custom = null;
      v6012nSave();
    }
  }
  function v6012nSetWall(id, body) {
    if (!v6012nFlag('wallLibrary')) { v6012nToast(v6012nT('v6012n_off')); return; }
    var w = V6012N.s.wall;
    w.current = String(id);
    if (String(id) !== 'custom') w.custom = null;
    w.history.unshift({
      a: String(id) === 'custom' ? v6012nT('v6012n_wall_custom') : v6012nT(v6012nWallNameKey(id)),
      b: new Date().toLocaleString(), c: w.fit
    });
    w.history = w.history.slice(0, 30);
    if (Number(id) >= 1 && Number(id) <= 7 && typeof state !== 'undefined' && state.theme) {
      state.theme.wall = Number(id);
      w.lastSynced = Number(id);
      if (typeof savePrefs === 'function') { try { savePrefs(); } catch (e) {} }
    }
    v6012nApplyWall(); v6012nSave();
    if (body && typeof v6012nRenderWall === 'function' && body.classList && body.classList.contains('v6012n-wall')) {
      v6012nRenderWall(body);
    }
  }
  function v6012nWallNameKey(id) {
    for (var i = 0; i < V6012N_WALLS.length; i++) {
      if (V6012N_WALLS[i][0] === String(id)) return V6012N_WALLS[i][1];
    }
    return 'v6012n_wall_custom';
  }
  function v6012nWallCss() {
    var w = V6012N.s.wall;
    return '/* Windows Simulator Tester ' + VTESTER6012N.version + ' — wallpaper export */\n' +
      '#wall{\n' +
      '  background-image:' + v6012nWallLayers() + ' !important;\n' +
      '  background-size:' + v6012nWallFit() + ' !important;\n' +
      '  background-position:center !important;\n' +
      '  background-repeat:' + (w.fit === 'tile' ? 'repeat' : 'no-repeat') + ' !important;\n' +
      '  filter:' + v6012nWallFilter() + ' !important;\n' +
      '}\n';
  }
  function v6012nImportWall(input) {
    var f = input && input.files && input.files[0];
    if (!f) return;
    if (!v6012nFlag('wallImport')) { v6012nToast(v6012nT('v6012n_off')); return; }
    if (f.size > 1800000) { v6012nToast(v6012nT('v6012n_wall_too_big')); return; }
    try {
      var reader = new FileReader();
      reader.onload = function () {
        if (typeof reader.result !== 'string') return;
        V6012N.s.wall.custom = reader.result;
        V6012N.s.wall.current = 'custom';
        v6012nApplyWall(); v6012nSave();
        v6012nToast(v6012nT('v6012n_wall_imported'));
        var body = document.querySelector('.tester6012n-app.v6012n-wall .win-body');
        if (body && typeof v6012nRenderWall === 'function') v6012nRenderWall(body);
      };
      reader.readAsDataURL(f);
    } catch (e) {}
  }
  function v6012nRenderWall(body) {
    if (!body) return;
    var w = V6012N.s.wall;
    var cells = V6012N_WALLS.map(function (x) {
      return '<button class="v6012n-wall-cell' + (w.current === x[0] ? ' on' : '') +
        '" data-v6012n-wall="' + x[0] + '" style="background-image:' + x[2] + '" title="' +
        v6012nEsc(v6012nT(x[1])) + '"><span>' + v6012nEsc(v6012nT(x[1])) + '</span></button>';
    }).join('');
    v6012nBody(body, 'v6012n-wall',
      v6012nHead(v6012nT('app_wallpaperlab'), v6012nT('v6012n_note_wall'), 'WALLPAPER PLUS') +
      '<div class="v6012n-stats"><div><b>' + V6012N_WALLS.length + '</b><span>' + v6012nEsc(v6012nT('v6012n_wall_count')) + '</span></div>' +
      '<div><b>' + v6012nEsc(v6012nT(v6012nWallNameKey(w.current))) + '</b><span>' + v6012nEsc(v6012nT('v6012n_wall_current')) + '</span></div>' +
      '<div><b>' + (w.slideshow ? 'ON' : 'OFF') + '</b><span>' + v6012nEsc(v6012nT('v6012n_wall_slideshow')) + '</span></div></div>' +
      '<section class="v6012n-card"><h3>' + v6012nEsc(v6012nT('v6012n_wall_gallery')) + '</h3>' +
      '<div class="v6012n-wall-grid">' + cells + '</div>' +
      '<div class="v6012n-input"><button id="v6012nWallApply">' + v6012nEsc(v6012nT('v6012n_apply')) + '</button>' +
      '<button id="v6012nWallSlide">' + v6012nEsc(v6012nT(w.slideshow ? 'v6012n_slide_off' : 'v6012n_slide_on')) + '</button>' +
      '<button id="v6012nWallCss">' + v6012nEsc(v6012nT('v6012n_wall_export_css')) + '</button>' +
      '<button id="v6012nWallJson">' + v6012nEsc(v6012nT('v6012n_export')) + '</button>' +
      '<label class="v6012n-file"><input type="file" id="v6012nWallFile" accept="image/*" />' +
      v6012nEsc(v6012nT('v6012n_wall_import')) + '</label></div>' +
      '<p class="v6012n-note">' + v6012nEsc(v6012nT('v6012n_wall_import_note')) + '</p></section>' +
      '<div class="v6012n-grid2"><section class="v6012n-card"><h3>' + v6012nEsc(v6012nT('v6012n_wall_effects')) + '</h3>' +
      '<div class="v6012n-fields">' +
      '<label><span>' + v6012nEsc(v6012nT('v6012n_wall_fit')) + '</span><select id="v6012nFit">' +
      ['cover', 'contain', 'stretch', 'tile'].map(function (f) {
        return '<option value="' + f + '"' + (w.fit === f ? ' selected' : '') + '>' + f + '</option>';
      }).join('') + '</select></label>' +
      '<label><span>' + v6012nEsc(v6012nT('v6012n_wall_blur')) + '</span><input type="range" id="v6012nBlur" min="0" max="12" value="' + Number(w.blur) + '" /></label>' +
      '<label><span>' + v6012nEsc(v6012nT('v6012n_wall_bright')) + '</span><input type="range" id="v6012nBright" min="50" max="150" value="' + Number(w.bright) + '" /></label>' +
      '<label><span>' + v6012nEsc(v6012nT('v6012n_wall_saturate')) + '</span><input type="range" id="v6012nSat" min="0" max="200" value="' + Number(w.saturate) + '" /></label>' +
      '<label><span>' + v6012nEsc(v6012nT('v6012n_wall_hue')) + '</span><input type="range" id="v6012nHue" min="0" max="360" value="' + Number(w.hue) + '" /></label>' +
      '<label><span>' + v6012nEsc(v6012nT('v6012n_wall_overlay')) + '</span><select id="v6012nOverlay">' +
      ['none', 'tint', 'vignette', 'aurora'].map(function (o) {
        return '<option value="' + o + '"' + (w.overlay === o ? ' selected' : '') + '>' + v6012nEsc(v6012nT('v6012n_wall_overlay_' + o)) + '</option>';
      }).join('') + '</select></label>' +
      '<label><span>' + v6012nEsc(v6012nT('v6012n_wall_tint')) + '</span><input type="color" id="v6012nTint" value="' + v6012nEsc(w.tint) + '" /></label>' +
      '<label><span>' + v6012nEsc(v6012nT('v6012n_wall_interval')) + '</span><input type="range" id="v6012nInterval" min="5" max="120" value="' + Number(w.interval) + '" /></label>' +
      '</div></section>' +
      '<section class="v6012n-card"><h3>' + v6012nEsc(v6012nT('v6012n_history')) + '</h3>' +
      v6012nRows(w.history) + '<pre class="v6012n-out">' + v6012nEsc(v6012nWallCss()) + '</pre></section></div>');
    var cells2 = body.querySelectorAll ? body.querySelectorAll('[data-v6012n-wall]') : [];
    for (var i = 0; i < cells2.length; i++) {
      cells2[i].onclick = function () { v6012nSetWall(this.getAttribute('data-v6012n-wall'), body); };
    }
    v6012nBind(body, '#v6012nWallApply', function () { v6012nApplyWall(); v6012nToast(v6012nT('v6012n_wall_applied')); });
    v6012nBind(body, '#v6012nWallSlide', function () {
      if (!v6012nFlag('wallSlideshow')) { v6012nToast(v6012nT('v6012n_off')); return; }
      w.slideshow = !w.slideshow; w.lastSlide = Date.now();
      v6012nSave(); v6012nRenderWall(body);
    });
    v6012nBind(body, '#v6012nWallCss', function () {
      if (!v6012nFlag('wallExport')) { v6012nToast(v6012nT('v6012n_off')); return; }
      v6012nDownload(v6012nWallCss(), 'wallpaper-6012.css');
      v6012nToast(v6012nT('v6012n_exported'));
    });
    v6012nExport(body, '#v6012nWallJson', function () {
      return { build: VTESTER6012N.version, wall: V6012N.s.wall, css: v6012nWallCss() };
    }, 'wallpaper');
    var file = body.querySelector ? body.querySelector('#v6012nWallFile') : null;
    if (file) file.onchange = function () { v6012nImportWall(file); };
    var controls = [
      ['#v6012nFit', 'fit', 'value'], ['#v6012nBlur', 'blur', 'value'],
      ['#v6012nBright', 'bright', 'value'], ['#v6012nSat', 'saturate', 'value'],
      ['#v6012nHue', 'hue', 'value'], ['#v6012nOverlay', 'overlay', 'value'],
      ['#v6012nTint', 'tint', 'value'], ['#v6012nInterval', 'interval', 'value']
    ];
    controls.forEach(function (c) {
      var el = body.querySelector ? body.querySelector(c[0]) : null;
      if (!el) return;
      el.onchange = function () {
        if (!v6012nFlag('wallEffects')) { v6012nToast(v6012nT('v6012n_off')); return; }
        w[c[1]] = c[2] === 'value' ? el.value : el.value;
        v6012nApplyWall(); v6012nSave(); v6012nRenderWall(body);
      };
    });
  }
  function v6012nSlideshowTick() {
    var w = V6012N.s.wall;
    if (!v6012nFlag('wallSlideshow') || !w.slideshow || w.custom) return;
    var now = Date.now();
    var wait = Math.max(5, Number(w.interval) || 15) * 1000;
    if (!w.lastSlide) { w.lastSlide = now; v6012nSave(); return; }
    if (now - w.lastSlide < wait) return;
    w.lastSlide = now;
    var ids = V6012N_WALLS.map(function (x) { return x[0]; });
    var idx = ids.indexOf(String(w.current));
    v6012nSetWall(ids[(idx + 1 + ids.length) % ids.length]);
  }

  /* ============================================================
     2. Widget Lab — eight widget types, drag board, panel injection
     ============================================================ */
  function v6012nWidgetLabel(type) {
    for (var i = 0; i < V6012N_WIDGETS.length; i++) {
      if (V6012N_WIDGETS[i][0] === type) return v6012nT(V6012N_WIDGETS[i][1]);
    }
    return type;
  }
  function v6012nNewItem(type) {
    return {
      id: V6012N.s.widget.nextId++, type: type, size: 'normal',
      data: { text: '', target: '', city: '', apps: '' }
    };
  }
  function v6012nCountdown(target) {
    if (!target) return v6012nT('v6012n_wg_cd_set');
    var t = new Date(target + 'T00:00:00').getTime();
    if (!t || isNaN(t)) return v6012nT('v6012n_wg_cd_set');
    var d = Math.ceil((t - Date.now()) / 86400000);
    return v6012nT(d >= 0 ? 'v6012n_wg_cd_days' : 'v6012n_wg_cd_past', { n: Math.abs(d) });
  }
  function v6012nWidgetContent(item) {
    var d = item.data || {};
    var now = new Date();
    if (item.type === 'clock') {
      return '<b class="v6012n-wg-value" data-v6012n-clock>' + v6012nEsc(now.toLocaleTimeString()) + '</b>' +
        '<span>' + v6012nEsc(now.toLocaleDateString()) + '</span>';
    }
    if (item.type === 'weather') {
      var codes = ['sunny', 'cloudy', 'rain', 'windy'];
      var code = codes[now.getDate() % codes.length];
      return '<b class="v6012n-wg-value">' + (18 + (now.getDate() % 11)) + '°C</b>' +
        '<span>' + v6012nEsc(v6012nT('v6012n_wg_weather_' + code)) + ' · ' +
        v6012nEsc(d.city || v6012nT('v6012n_wg_city_default')) + '</span>';
    }
    if (item.type === 'notes') {
      return '<div class="v6012n-note">' + v6012nEsc(d.text || v6012nT('v6012n_wg_note_default')) + '</div>';
    }
    if (item.type === 'system') {
      return '<div class="v6012n-wg-sys">' + v6012nEsc(V6012N.s.widget.system || v6012nT('v6012n_wg_sys_sim')) + '</div>';
    }
    if (item.type === 'calendar') {
      var start = new Date(now.getFullYear(), now.getMonth(), 1).getDay();
      var days = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
      var cells = '';
      for (var i = 0; i < start; i++) cells += '<i></i>';
      for (var day = 1; day <= days; day++) {
        cells += '<i' + (day === now.getDate() ? ' class="today"' : '') + '>' + day + '</i>';
      }
      return '<b class="v6012n-wg-value">' + (now.getMonth() + 1) + ' / ' + now.getFullYear() + '</b>' +
        '<div class="v6012n-mini-cal">' + cells + '</div>';
    }
    if (item.type === 'countdown') {
      return '<b class="v6012n-wg-value" data-v6012n-countdown="' + v6012nEsc(d.target || '') + '">' +
        v6012nEsc(v6012nCountdown(d.target)) + '</b><span>' + v6012nEsc(d.target || v6012nT('v6012n_wg_cd_set')) + '</span>';
    }
    if (item.type === 'launcher') {
      var apps = String(d.apps || 'wallpaperlab,widgetlab,settings').split(',').map(function (a) { return a.trim(); }).filter(Boolean);
      return '<div class="v6012n-wg-launch">' + apps.slice(0, 4).map(function (a) {
        return '<button data-v6012n-open="' + v6012nEsc(a) + '">' + v6012nEsc(a) + '</button>';
      }).join('') + '</div>';
    }
    return '<div class="v6012n-note">' + v6012nEsc(v6012nT(V6012N_TIPS[now.getDate() % V6012N_TIPS.length])) + '</div>';
  }
  function v6012nWidgetCard(item, panel) {
    var acts = panel
      ? '<button data-v6012n-act="up" title="' + v6012nEsc(v6012nT('v6012n_wg_up')) + '">↑</button>' +
        '<button data-v6012n-act="down" title="' + v6012nEsc(v6012nT('v6012n_wg_down')) + '">↓</button>' +
        '<button data-v6012n-act="remove" title="' + v6012nEsc(v6012nT('v6012n_wg_remove')) + '">×</button>'
      : '<button data-v6012n-act="size" title="' + v6012nEsc(v6012nT('v6012n_wg_size')) + '">↔</button>' +
        '<button data-v6012n-act="edit" title="' + v6012nEsc(v6012nT('v6012n_wg_edit')) + '">✎</button>' +
        '<button data-v6012n-act="up" title="' + v6012nEsc(v6012nT('v6012n_wg_up')) + '">↑</button>' +
        '<button data-v6012n-act="down" title="' + v6012nEsc(v6012nT('v6012n_wg_down')) + '">↓</button>' +
        '<button data-v6012n-act="remove" title="' + v6012nEsc(v6012nT('v6012n_wg_remove')) + '">×</button>';
    return '<div class="v6012n-wg v6012n-wg-' + v6012nEsc(item.type) + (item.size === 'wide' ? ' wide' : '') +
      '" data-v6012n-id="' + Number(item.id) + '"' + (panel ? '' : ' draggable="true"') + '>' +
      '<div class="v6012n-wg-top"><b>' + v6012nEsc(v6012nWidgetLabel(item.type)) + '</b>' +
      '<div class="v6012n-wg-ctl">' + acts + '</div></div>' +
      '<div class="v6012n-wg-body">' + v6012nWidgetContent(item) + '</div></div>';
  }
  function v6012nBindWidgetCards(root, panel, body) {
    if (!root || !root.querySelectorAll) return;
    var cards = root.querySelectorAll('[data-v6012n-id]');
    for (var i = 0; i < cards.length; i++) {
      cards[i].onclick = function (e) {
        var b = e.target && e.target.closest ? e.target.closest('[data-v6012n-act]') : null;
        if (!b) return;
        e.stopPropagation();
        v6012nWidgetAction(Number(this.getAttribute('data-v6012n-id')), b.getAttribute('data-v6012n-act'), panel, body);
      };
      var opens = cards[i].querySelectorAll('[data-v6012n-open]');
      for (var j = 0; j < opens.length; j++) {
        opens[j].onclick = function (e) {
          e.stopPropagation();
          var app = this.getAttribute('data-v6012n-open');
          if (typeof AppWindows !== 'undefined') AppWindows.open(app);
        };
      }
    }
  }
  function v6012nWidgetAction(id, act, panel, body) {
    var items = V6012N.s.widget.items;
    var idx = -1;
    for (var i = 0; i < items.length; i++) { if (Number(items[i].id) === Number(id)) { idx = i; break; } }
    if (idx < 0) return;
    if (!v6012nFlag('wgBoard')) { v6012nToast(v6012nT('v6012n_off')); return; }
    var item = items[idx];
    if (act === 'up' && idx > 0) { items[idx] = items[idx - 1]; items[idx - 1] = item; }
    else if (act === 'down' && idx < items.length - 1) { items[idx] = items[idx + 1]; items[idx + 1] = item; }
    else if (act === 'remove') { items.splice(idx, 1); }
    else if (act === 'size') { item.size = item.size === 'wide' ? 'normal' : 'wide'; }
    else if (act === 'edit') {
      if (item.type === 'notes') item.data.text = window.prompt(v6012nT('v6012n_wg_edit'), item.data.text || '') || item.data.text;
      else if (item.type === 'countdown') item.data.target = window.prompt(v6012nT('v6012n_wg_cd_set'), item.data.target || '') || item.data.target;
      else if (item.type === 'weather') item.data.city = window.prompt(v6012nT('v6012n_wg_city'), item.data.city || '') || item.data.city;
      else if (item.type === 'launcher') item.data.apps = window.prompt(v6012nT('v6012n_wg_apps'), item.data.apps || '') || item.data.apps;
    }
    V6012N.s.widget.history.unshift({ a: act, b: v6012nWidgetLabel(item.type), c: new Date().toLocaleTimeString() });
    V6012N.s.widget.history = V6012N.s.widget.history.slice(0, 30);
    v6012nSave();
    if (!panel && body && typeof v6012nRenderWidgets === 'function') v6012nRenderWidgets(body);
    else if (panel) v6012nInjectPanel();
  }
  function v6012nAddWidget(type, body) {
    if (!v6012nFlag('wgCatalog')) { v6012nToast(v6012nT('v6012n_off')); return; }
    var item = v6012nNewItem(type);
    V6012N.s.widget.items.push(item);
    v6012nSave();
    if (typeof v6012nRenderWidgets === 'function') v6012nRenderWidgets(body);
    v6012nInjectPanel();
    v6012nToast(v6012nT('v6012n_wg_added'));
  }
  function v6012nInjectPanel() {
    var grid = typeof document !== 'undefined' && document.querySelector ? document.querySelector('#widgetsPanel .wg-grid') : null;
    if (!grid) return false;
    var olds = grid.querySelectorAll('.v6012n-wg');
    for (var i = 0; i < olds.length; i++) olds[i].remove();
    V6012N.panelReady = true;
    if (!v6012nFlag('wgPanel')) return true;
    var addRow = grid.querySelector('.wg-add-row');
    V6012N.s.widget.items.forEach(function (item) {
      var wrap = document.createElement('div');
      wrap.innerHTML = v6012nWidgetCard(item, true);
      var card = wrap.firstChild;
      grid.insertBefore(card, addRow || null);
      v6012nBindWidgetCards(card, true, null);
    });
    if (typeof _apply === 'function') { try { _apply(); } catch (e) {} }
    return true;
  }
  function v6012nBindDrag(board, body) {
    if (!board) return;
    board.ondragstart = function (e) {
      var c = e.target && e.target.closest ? e.target.closest('[data-v6012n-id]') : null;
      if (!c) return;
      V6012N.dragging = Number(c.getAttribute('data-v6012n-id'));
      if (e.dataTransfer) e.dataTransfer.effectAllowed = 'move';
    };
    board.ondragover = function (e) { e.preventDefault(); };
    board.ondrop = function (e) {
      e.preventDefault();
      var c = e.target && e.target.closest ? e.target.closest('[data-v6012n-id]') : null;
      if (!c || !V6012N.dragging) return;
      var items = V6012N.s.widget.items;
      var from = -1, to = -1;
      for (var i = 0; i < items.length; i++) {
        if (Number(items[i].id) === Number(V6012N.dragging)) from = i;
        if (Number(items[i].id) === Number(c.getAttribute('data-v6012n-id'))) to = i;
      }
      if (from >= 0 && to >= 0 && from !== to) {
        var moved = items.splice(from, 1)[0];
        items.splice(to, 0, moved);
        v6012nSave();
        v6012nToast(v6012nT('v6012n_wg_moved'));
        if (typeof v6012nRenderWidgets === 'function') v6012nRenderWidgets(body);
        v6012nInjectPanel();
      }
      V6012N.dragging = null;
    };
  }
  function v6012nProbeSystem(body) {
    var info = body && body.querySelector ? body.querySelector('#v6012nSysInfo') : null;
    if (info) info.textContent = v6012nT('v6012n_loading');
    v6012nApi('/api/bridge/status', null, function (j) {
      var ok = !!(j && j.ok);
      V6012N.s.widget.system = ok ? JSON.stringify(j).slice(0, 240) : v6012nT('v6012n_wg_sys_sim');
      V6012N.s.widget.lastProbe = new Date().toLocaleString();
      v6012nSave();
      if (info) info.textContent = V6012N.s.widget.system;
      if (body && typeof v6012nRenderWidgets === 'function') v6012nRenderWidgets(body);
      v6012nInjectPanel();
    });
  }
  function v6012nRenderWidgets(body) {
    if (!body) return;
    var w = V6012N.s.widget;
    var board = w.items.map(function (item) { return v6012nWidgetCard(item, false); }).join('');
    v6012nBody(body, 'v6012n-widgets',
      v6012nHead(v6012nT('app_widgetlab'), v6012nT('v6012n_note_widget'), 'WIDGET LAB') +
      '<div class="v6012n-stats"><div><b>' + w.items.length + '</b><span>' + v6012nEsc(v6012nT('v6012n_wg_count')) + '</span></div>' +
      '<div><b>' + V6012N_WIDGETS.length + '</b><span>' + v6012nEsc(v6012nT('v6012n_wg_types')) + '</span></div>' +
      '<div><b>' + (v6012nFlag('wgPanel') ? 'ON' : 'OFF') + '</b><span>' + v6012nEsc(v6012nT('v6012n_wg_panel')) + '</span></div></div>' +
      '<section class="v6012n-card"><h3>' + v6012nEsc(v6012nT('v6012n_wg_catalog')) + '</h3>' +
      '<div class="v6012n-chips">' + V6012N_WIDGETS.map(function (x) {
        return '<button class="v6012n-chip" data-v6012n-add="' + x[0] + '">+ ' + v6012nEsc(v6012nT(x[1])) + '</button>';
      }).join('') + '</div>' +
      '<div class="v6012n-input"><button id="v6012nWgProbe">' + v6012nEsc(v6012nT('v6012n_wg_probe')) + '</button>' +
      '<button id="v6012nWgPanel">' + v6012nEsc(v6012nT('v6012n_wg_refresh_panel')) + '</button>' +
      '<button id="v6012nWgExport">' + v6012nEsc(v6012nT('v6012n_export')) + '</button></div>' +
      '<pre class="v6012n-out" id="v6012nSysInfo">' + v6012nEsc(w.system || v6012nT('v6012n_idle')) + '</pre>' +
      '<p class="v6012n-note">' + v6012nEsc(v6012nT('v6012n_wg_last', { t: w.lastProbe || '-' })) + '</p></section>' +
      '<section class="v6012n-card"><h3>' + v6012nEsc(v6012nT('v6012n_wg_board')) + '</h3>' +
      '<div class="v6012n-wg-board">' + (board || '<p class="v6012n-empty">' + v6012nEsc(v6012nT('v6012n_empty')) + '</p>') + '</div></section>' +
      '<section class="v6012n-card"><h3>' + v6012nEsc(v6012nT('v6012n_history')) + '</h3>' +
      v6012nRows(w.history) + '</section>');
    var adds = body.querySelectorAll ? body.querySelectorAll('[data-v6012n-add]') : [];
    for (var i = 0; i < adds.length; i++) {
      adds[i].onclick = function () { v6012nAddWidget(this.getAttribute('data-v6012n-add'), body); };
    }
    v6012nBindWidgetCards(body.querySelector('.v6012n-wg-board'), false, body);
    v6012nBindDrag(body.querySelector('.v6012n-wg-board'), body);
    v6012nBind(body, '#v6012nWgProbe', function () { v6012nProbeSystem(body); });
    v6012nBind(body, '#v6012nWgPanel', function () { v6012nInjectPanel(); v6012nToast(v6012nT('v6012n_wg_panel_note')); });
    v6012nExport(body, '#v6012nWgExport', function () {
      return { build: VTESTER6012N.version, widgets: V6012N.s.widget };
    }, 'widgets');
  }
  function v6012nTick() {
    if (!v6012nFlag('wgLive')) return;
    var clocks = document.querySelectorAll ? document.querySelectorAll('[data-v6012n-clock]') : [];
    for (var i = 0; i < clocks.length; i++) clocks[i].textContent = new Date().toLocaleTimeString();
    var cds = document.querySelectorAll ? document.querySelectorAll('[data-v6012n-countdown]') : [];
    for (var j = 0; j < cds.length; j++) {
      cds[j].textContent = v6012nCountdown(cds[j].getAttribute('data-v6012n-countdown'));
    }
  }

  /* ============================================================
     3. Super Hub — module cards, flags, live audit
     ============================================================ */
  var V6012N_MODULES = [
    ['wallpaperlab', 'v6012n_card_wall'], ['widgetlab', 'v6012n_card_widget'],
    ['superhub6012', 'v6012n_card_hub']
  ];
  function v6012nFullAudit() {
    return {
      build: VTESTER6012N.version,
      flags: { total: V6012N_KEYS.length, enabled: v6012nOnCount() },
      apps: VTESTER6012N.types.slice(),
      registered: VTESTER6012N.types.every(function (t) {
        return typeof V27 !== 'undefined' && V27.types.indexOf(t) >= 0;
      }),
      wall: {
        current: V6012N.s.wall.current,
        presets: V6012N_WALLS.length,
        effects: v6012nFlag('wallEffects'),
        slideshow: !!V6012N.s.wall.slideshow && v6012nFlag('wallSlideshow'),
        custom: !!V6012N.s.wall.custom
      },
      widget: {
        count: V6012N.s.widget.items.length,
        types: V6012N_WIDGETS.length,
        panel: v6012nFlag('wgPanel') && V6012N.panelReady,
        live: v6012nFlag('wgLive')
      },
      hooks: {
        wall: typeof v6012nApplyWall === 'function',
        widget: typeof v6012nInjectPanel === 'function',
        theme: !!document.querySelector && !!document.querySelector('#wall'),
        ticker: !!V6012N.ticker
      }
    };
  }
  function v6012nRenderHub(body) {
    if (!body) return;
    var a = v6012nFullAudit();
    var cards = V6012N_MODULES.map(function (m) {
      return '<button class="v6012n-tile" data-v6012n-open="' + m[0] + '"><b>' + v6012nEsc(v6012nT(m[1])) +
        '</b><span>' + v6012nEsc(v6012nT(m[1] + '_d')) + '</span></button>';
    }).join('');
    var flagHtml = V6012N_ORDER.map(function (grp) {
      return '<section><h3>' + v6012nEsc(v6012nT('v6012n_group_' + grp)) + '</h3><div class="v6012n-flags">' +
        V6012N_GROUPS[grp].map(function (k) {
          return '<button class="v6012n-chip' + (v6012nFlag(k) ? ' on' : '') + '" data-v6012n-flag="' + k + '">' +
            v6012nEsc(v6012nT('v6012n_flag_' + k)) + '</button>';
        }).join('') + '</div></section>';
    }).join('');
    v6012nBody(body, 'v6012n-hub',
      v6012nHead(v6012nT('app_superhub6012'), v6012nT('v6012n_note_hub'), 'SUPER HUB') +
      '<div class="v6012n-summary"><b>' + a.flags.enabled + '/' + a.flags.total + '</b><span>' +
      v6012nEsc(v6012nT('v6012n_flags')) + '</span>' +
      '<button id="v6012nAllOn">' + v6012nEsc(v6012nT('v6012n_all_on')) + '</button>' +
      '<button id="v6012nHubExport">' + v6012nEsc(v6012nT('v6012n_export')) + '</button></div>' +
      '<div class="v6012n-cards">' + cards + '</div><div class="v6012n-flagwrap">' + flagHtml + '</div>' +
      '<section class="v6012n-card"><h3>' + v6012nEsc(v6012nT('v6012n_audit_title')) + '</h3>' +
      '<div class="v6012n-audit"><div><span>' + v6012nEsc(v6012nT('v6012n_build')) + '</span><b>' + a.build + '</b></div>' +
      '<div><span>' + v6012nEsc(v6012nT('v6012n_registered')) + '</span><b>' + (a.registered ? 'OK' : 'ERR') + '</b></div>' +
      '<div><span>WALL</span><b>' + a.wall.presets + '</b></div>' +
      '<div><span>WIDGET</span><b>' + a.widget.count + '</b></div>' +
      '<div><span>PANEL</span><b>' + (a.widget.panel ? 'OK' : 'OFF') + '</b></div></div></section>' +
      '<p class="v6012n-note">' + v6012nEsc(v6012nT('v6012n_local_note')) + '</p>');
    var openers = body.querySelectorAll ? body.querySelectorAll('[data-v6012n-open]') : [];
    for (var i = 0; i < openers.length; i++) {
      openers[i].onclick = function () { if (typeof AppWindows !== 'undefined') AppWindows.open(this.getAttribute('data-v6012n-open')); };
    }
    var flagEls = body.querySelectorAll ? body.querySelectorAll('[data-v6012n-flag]') : [];
    for (var j = 0; j < flagEls.length; j++) {
      flagEls[j].onclick = function () {
        var k = this.getAttribute('data-v6012n-flag');
        v6012nSetFlag(k, !v6012nFlag(k));
        v6012nRenderHub(body);
      };
    }
    v6012nBind(body, '#v6012nAllOn', function () {
      V6012N_KEYS.forEach(function (k) { V6012N.s.flags[k] = true; });
      v6012nSave(); v6012nApplyWall(); v6012nInjectPanel(); v6012nRenderHub(body);
    });
    v6012nExport(body, '#v6012nHubExport', v6012nFullAudit, 'audit');
  }

  /* ============================================================
     Debugging API — 8 new commands on the same console
     ============================================================ */
  var V6012N_ARGS = [
    'wallpaperLab', 'widgetLab', 'superHub6012', 'api6012',
    'wallProbe', 'wallExport', 'widgetProbe', 'widgetExport'
  ];
  if (typeof C4_GROUPS !== 'undefined') {
    C4_GROUPS.super6012 = V6012N_ARGS.slice();
    if (typeof C4_GROUP_LABEL !== 'undefined') C4_GROUP_LABEL.super6012 = 'c4_g_super6012';
  }
  if (typeof C4_ARGS !== 'undefined') {
    V6012N_ARGS.forEach(function (a) { if (C4_ARGS.indexOf(a) < 0) C4_ARGS.push(a); });
  }
  function v6012nLog(msg, kind) {
    if (typeof t4123Log === 'function') { try { t4123Log(msg, kind || 'ok'); } catch (e) {} }
  }
  var v6012nArgOld = typeof t4123RunArg === 'function' ? t4123RunArg : function () { return null; };
  t4123RunArg = function (cmd, value) {
    var c = String(cmd || '');
    var map = {
      wallpaperLab: 'wallpaperlab', widgetLab: 'widgetlab', superHub6012: 'superhub6012'
    };
    if (map[c]) {
      if (typeof AppWindows !== 'undefined') AppWindows.open(map[c]);
      v6012nLog('6012: opened ' + map[c], 'ok');
      return;
    }
    if (c === 'api6012') {
      v6012nLog('6012 audit: ' + JSON.stringify(v6012nFullAudit()), 'ok');
      return;
    }
    if (c === 'wallProbe') {
      v6012nApplyWall();
      v6012nLog('wall: ' + V6012N.s.wall.current + ' / ' + v6012nWallFilter(), 'ok');
      return;
    }
    if (c === 'wallExport') {
      v6012nDownload(v6012nWallCss(), 'wallpaper-6012.css');
      v6012nLog('wall CSS exported', 'ok');
      return;
    }
    if (c === 'widgetProbe') {
      v6012nProbeSystem(null);
      v6012nLog('widgets: ' + V6012N.s.widget.items.length + ' items', 'ok');
      return;
    }
    if (c === 'widgetExport') {
      v6012nDownload(JSON.stringify({ build: VTESTER6012N.version, widgets: V6012N.s.widget }, null, 2), 'tester-6012-widgets.json');
      v6012nLog('widgets exported', 'ok');
      return;
    }
    return v6012nArgOld.call(this, cmd, value);
  };

  /* ============================================================
     Registration — non-invasive wrappers
     ============================================================ */
  var V6012N_PAGES = [
    ['wallpaperlab', 'set_wallpaperlab', '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="15" rx="3" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="8.5" cy="9" r="1.7" fill="currentColor"/><path d="M4 17l5-4.5 3.5 3 3-2.5 4.5 4" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>'],
    ['widgetlab', 'set_widgetlab', '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="8" height="8" rx="2" fill="none" stroke="currentColor" stroke-width="1.5"/><rect x="13" y="3" width="8" height="5" rx="2" fill="none" stroke="currentColor" stroke-width="1.5"/><rect x="13" y="10" width="8" height="11" rx="2" fill="none" stroke="currentColor" stroke-width="1.5"/><rect x="3" y="13" width="8" height="8" rx="2" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>'],
    ['superhub6012', 'set_superhub6012', '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="2.4" fill="currentColor"/><circle cx="5" cy="5" r="1.8" fill="none" stroke="currentColor" stroke-width="1.3"/><circle cx="19" cy="5" r="1.8" fill="none" stroke="currentColor" stroke-width="1.3"/><circle cx="5" cy="19" r="1.8" fill="none" stroke="currentColor" stroke-width="1.3"/><circle cx="19" cy="19" r="1.8" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M6.4 6.4l3.8 3.8M17.6 6.4l-3.8 3.8M6.4 17.6l3.8-3.8M17.6 17.6l-3.8-3.8" stroke="currentColor" stroke-width="1.1"/></svg>']
  ];
  var V6012N_RENDER = {
    wallpaperlab: v6012nRenderWall, widgetlab: v6012nRenderWidgets, superhub6012: v6012nRenderHub
  };
  if (typeof AppWindows !== 'undefined') {
    var v6012nRenderOld = AppWindows._renderContent;
    AppWindows._renderContent = function (win, type, opts) {
      var body = win && win.querySelector ? win.querySelector('.win-body') : null;
      if (V6012N_RENDER[type]) return V6012N_RENDER[type](body);
      return v6012nRenderOld.call(this, win, type, opts);
    };
    var v6012nTitleOld = AppWindows._defaultTitle;
    AppWindows._defaultTitle = function (type) {
      var page = V6012N_PAGES.filter(function (p) { return p[0] === type; })[0];
      if (page) return v6012nT('app_' + type);
      return v6012nTitleOld.call(this, type);
    };
    var v6012nIconOld = AppWindows._defaultIcon;
    AppWindows._defaultIcon = function (type) {
      var page = V6012N_PAGES.filter(function (p) { return p[0] === type; })[0];
      if (page) return page[2];
      return v6012nIconOld.call(this, type);
    };
  }
  if (typeof V27 !== 'undefined') V27.types = V27.types.concat(VTESTER6012N.types);
  if (typeof V231_CATS !== 'undefined') {
    V6012N_PAGES.forEach(function (p) { V231_CATS[p[0]] = p[0] === 'widgetlab' ? 'media' : 'personalization'; });
  }
  if (typeof V34B2_PAGES !== 'undefined') {
    V6012N_PAGES.forEach(function (p, i) { V34B2_PAGES.splice(1 + i, 0, p); });
  }
  var v6012nBuildOld = v34b2BuildPage;
  v34b2BuildPage = function (body, page) {
    var found = V6012N_PAGES.filter(function (p) { return p[0] === page; })[0];
    if (found && typeof v34b2Group === 'function') {
      var h = {}; V34B2.handlers = h;
      h[page] = function () { if (typeof AppWindows !== 'undefined') AppWindows.open(page); };
      return [v34b2Group(v6012nT(found[1]), [v34b2Link(page, v6012nT('app_' + page), v6012nT('v6012n_link_' + page))])];
    }
    return v6012nBuildOld.call(this, body, page);
  };
  var v6012nChecksOld = v34bChecks;
  v34bChecks = function () {
    var a = v6012nFullAudit();
    return v6012nChecksOld().concat([
      ['v6012n_diag_flags', a.flags.total === 12 && a.flags.enabled === 12],
      ['v6012n_diag_apps', a.registered],
      ['v6012n_diag_wall', a.hooks.wall && a.wall.presets === 12],
      ['v6012n_diag_effects', a.wall.effects],
      ['v6012n_diag_widgets', a.widget.count >= 4 && a.widget.types === 8],
      ['v6012n_diag_panel', a.hooks.widget && a.widget.live]
    ]);
  };
  var v6012nCmdsOld = v27Commands;
  v27Commands = function () {
    return v6012nCmdsOld().concat(VTESTER6012N.types.map(function (t) {
      return { id: 'app:' + t, group: 'apps', label: v6012nT('app_' + t), mark: '68' };
    }));
  };
  if (typeof applyTheme === 'function') {
    var v6012nThemeOld = applyTheme;
    applyTheme = function () {
      var r = v6012nThemeOld.apply(this, arguments);
      v6012nSyncBuiltin();
      v6012nApplyWall();
      return r;
    };
  }
  if (typeof v18SyncWidgets === 'function') {
    var v6012nWgOld = v18SyncWidgets;
    v18SyncWidgets = function () {
      var r = v6012nWgOld.apply(this, arguments);
      v6012nInjectPanel();
      return r;
    };
  }
  document.addEventListener('langchange', function () {
    $$('.app-window').forEach(function (win) {
      var t = win.dataset.type;
      if (V6012N_RENDER[t]) AppWindows._renderContent(win, t);
    });
    v6012nInjectPanel();
  });

  v6012nLoad();
  v6012nSyncBuiltin();
  v6012nApplyWall();
  v6012nInjectPanel();
  V6012N.ticker = setInterval(v6012nTick, 1000);
  V6012N.slideshow = setInterval(v6012nSlideshowTick, 1000);
  window.__simulator6012n = {
    version: VTESTER6012N.version,
    flags: { all: V6012N_KEYS.slice(), is: v6012nFlag, set: v6012nSetFlag, count: v6012nOnCount },
    audit: v6012nFullAudit,
    api: v6012nApi,
    wall: {
      presets: V6012N_WALLS.map(function (x) { return x[0]; }),
      image: v6012nWallImage, layers: v6012nWallLayers, css: v6012nWallCss,
      apply: v6012nApplyWall, set: v6012nSetWall, fit: v6012nWallFit, filter: v6012nWallFilter
    },
    widgets: {
      types: V6012N_WIDGETS.map(function (x) { return x[0]; }),
      add: v6012nAddWidget, inject: v6012nInjectPanel, action: v6012nWidgetAction,
      card: v6012nWidgetCard, tick: v6012nTick, probe: v6012nProbeSystem
    },
    export: v6012nDownload,
    render: V6012N_RENDER,
    state: V6012N
  };
