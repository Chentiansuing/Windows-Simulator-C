  /* ============================================================
     36.0 Alpha 5 — WinUI rewrite + Icon Pack 2.0
     ============================================================ */
  var V36A5 = {
    version: '36.0.0-alpha.5+1',
    build: '1',
    types: ['winui', 'icongallery'],
    key: 'win11_v36a5_state',
    icons: {}
  };
  function v36a5Default() {
    return { winuiOn: true, iconPackOn: true, icons: 'all', tab: 'controls', preview: 42 };
  }
  V36A5.s = v36a5Default();
  try {
    var _v36a5 = JSON.parse(localStorage.getItem(V36A5.key) || '{}');
    if (_v36a5 && typeof _v36a5 === 'object') {
      ['winuiOn', 'iconPackOn', 'icons', 'tab', 'preview'].forEach(function (k) {
        if (typeof _v36a5[k] !== 'undefined') V36A5.s[k] = _v36a5[k];
      });
    }
  } catch (e) {}
  function v36a5Save() { try { localStorage.setItem(V36A5.key, JSON.stringify(V36A5.s)); } catch (e) {} }
  function v36a5Esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function v36a5T(k) { return _t(k) || k; }

  /* ---------- Icon Pack 2.0 ---------- */
  function v36a5Svg(color, glyph) {
    return '<svg viewBox="0 0 24 24" aria-hidden="true">' +
      '<rect x="2.2" y="2.2" width="19.6" height="19.6" rx="5.4" fill="' + color + '"/>' +
      '<path d="M2.2 7.6h19.6v9.8H2.2z" fill="rgba(255,255,255,.10)"/>' +
      '<text x="12" y="16.2" text-anchor="middle" font-family="Segoe UI Symbol, Segoe UI" font-size="11.5" font-weight="700" fill="#fff">' + v36a5Esc(glyph) + '</text></svg>';
  }
  var V36A5_ICONS = {
    explorer: ['#f0a500', '▤'], edge: ['#0f6cbd', '◎'], settings: ['#0067c0', '⚙'],
    mail: ['#0f6cbd', '✉'], store: ['#8b5cf6', '▦'], photos: ['#0f9d58', '◇'],
    calc: ['#5c2d91', '＝'], notepad: ['#5c2d91', '▤'], paint: ['#e3008c', '✎'],
    clock: ['#2b6cb0', '◷'], cmd: ['#20242b', '>_'], player: ['#c4312b', '▶'],
    camera: ['#44546a', '◎'], weather: ['#0f6cbd', '☀'], printers: ['#5a6779', '▣'],
    bluetooth: ['#0067c0', 'ᛒ'], scheduler: ['#0f9d58', '◴'], eventviewer: ['#44546a', '≡'],
    sandbox: ['#8b5cf6', '◇'], devmgr: ['#0f9d58', '⌘'], diskmgmt: ['#2f6fbf', '▤'],
    regedit: ['#c2410c', '▧'], wt: ['#20242b', '>_'], services: ['#5a6779', '⚙'],
    taskmgr: ['#0067c0', '▥'], calendar: ['#c4312b', '▦'], todo: ['#0f9d58', '✓'],
    personalize: ['#8b5cf6', '❖'], update: ['#0f6cbd', '↻'], sticky: ['#f0a500', '▧'],
    focus: ['#c2410c', '◷'], power: ['#c4312b', '⏻'], restore: ['#5a6779', '↶'],
    phone: ['#0f9d58', '▯'], snip: ['#e3008c', '✂'], security: ['#0f9d58', '◈'],
    onedrive: ['#0067c0', '☁'], maps: ['#0f9d58', '⌖'], recorder: ['#c4312b', '●'],
    assistant: ['#8b5cf6', '✦'], clipboard: ['#0f6cbd', '▣'], notifications: ['#0f9d58', '♢'],
    stickies: ['#f0a500', '▧'], workspaces: ['#0067c0', '▦'], snaplab: ['#0067c0', '⊞'],
    windowgroups: ['#8b5cf6', '▥'], mailhub: ['#0f6cbd', '✉'], notifyhub: ['#0f9d58', '♢'],
    anniversary: ['#e3008c', '★'], winui: ['#0067c0', 'W'], icongallery: ['#8b5cf6', '◆']
  };
  Object.keys(V36A5_ICONS).forEach(function (k) {
    V36A5.icons[k] = v36a5Svg(V36A5_ICONS[k][0], V36A5_ICONS[k][1]);
  });

  function v36a5ApplyIcons() {
    var body = document.body;
    body.classList.toggle('v36a5-winui', !!V36A5.s.winuiOn);
    body.classList.toggle('v36a5-icons', !!V36A5.s.iconPackOn);
  }
  v36a5ApplyIcons();

  function v36a5PatchStatic(root) {
    if (!V36A5.s.iconPackOn) return;
    root = root || document;
    var nodes = root.querySelectorAll ? root.querySelectorAll('[data-open],[data-app]') : [];
    Array.prototype.forEach.call(nodes, function (el) {
      var type = el.dataset.open || el.dataset.app;
      if (!type || !V36A5.icons[type]) return;
      var host = el.querySelector('.win-icon') || el.querySelector('span.i14') || el.firstElementChild;
      if (host && host.tagName !== 'SPAN' && !host.querySelector) return;
      if (host && host.innerHTML !== undefined) host.innerHTML = V36A5.icons[type];
    });
  }

  /* ---------- WinUI Showcase ---------- */
  function v36a5RenderWinUI(body) {
    if (!body) return;
    var tab = V36A5.s.tab || 'controls';
    body.className = 'v29-app v36a5-app';
    body.innerHTML =
      '<div class="v29-head"><div><h2>' + v36a5Esc(v36a5T('app_winui')) + '</h2><p>' + v36a5Esc(v36a5T('v36a5_winui_sub')) + '</p></div><span class="v36a5-chip">WinUI 2.0</span></div>' +
      '<div class="v36a5-tabs">' + ['controls', 'materials', 'typography'].map(function (x) {
        return '<button data-tab="' + x + '" class="' + (tab === x ? 'on' : '') + '">' + v36a5Esc(v36a5T('v36a5_tab_' + x)) + '</button>';
      }).join('') + '</div>' +
      '<div class="v36a5-content">' + (tab === 'controls' ? v36a5ControlsHtml() : tab === 'materials' ? v36a5MaterialsHtml() : v36a5TypeHtml()) + '</div>';
    body.querySelectorAll('[data-tab]').forEach(function (b) {
      b.onclick = function () { V36A5.s.tab = b.dataset.tab; v36a5Save(); v36a5RenderWinUI(body); };
    });
    body.querySelectorAll('[data-demo]').forEach(function (b) {
      b.onclick = function () { toast(v36a5T('v36a5_demo') + ': ' + b.dataset.demo); };
    });
  }
  function v36a5ControlsHtml() {
    return '<div class="v36a5-card"><b>' + v36a5T('v36a5_buttons') + '</b>' +
      '<div class="v36a5-row"><button class="v36a5-btn primary" data-demo="primary">' + v36a5T('v36a5_primary') + '</button>' +
      '<button class="v36a5-btn" data-demo="secondary">' + v36a5T('v36a5_secondary') + '</button>' +
      '<button class="v36a5-btn subtle" data-demo="subtle">' + v36a5T('v36a5_subtle') + '</button></div></div>' +
      '<div class="v36a5-card"><b>' + v36a5T('v36a5_inputs') + '</b><div class="v36a5-row"><input placeholder="' + v36a5Esc(v36a5T('v36a5_input_ph')) + '"><select><option>Option 1</option><option>Option 2</option></select></div>' +
      '<label class="v36a5-switch"><span>' + v36a5T('v36a5_switch') + '</span><input type="checkbox" checked></label></div>' +
      '<div class="v36a5-card"><b>' + v36a5T('v36a5_progress') + '</b><div class="v36a5-progress"><i style="width:68%"></i></div><div class="v36a5-progress"><i style="width:34%"></i></div></div>' +
      '<div class="v36a5-card info"><b>' + v36a5T('v36a5_infobar') + '</b><p>' + v36a5T('v36a5_infobar_d') + '</p></div>';
  }
  function v36a5MaterialsHtml() {
    return '<div class="v36a5-materials">' +
      '<div class="v36a5-mat mica"><b>Mica</b><span>' + v36a5T('v36a5_mica_d') + '</span></div>' +
      '<div class="v36a5-mat acrylic"><b>Acrylic</b><span>' + v36a5T('v36a5_acrylic_d') + '</span></div>' +
      '<div class="v36a5-mat card"><b>Card</b><span>' + v36a5T('v36a5_card_d') + '</span></div>' +
      '</div>';
  }
  function v36a5TypeHtml() {
    return '<div class="v36a5-type"><h1>Segoe UI Variable Display</h1><h2>W weight 600 · 20px</h2><p>Segoe UI Variable Text · 13px · regular body copy for readable long-form information.</p><code>Segoe UI Variable / 11px / caption</code></div>';
  }

  /* ---------- Icon Gallery ---------- */
  function v36a5RenderGallery(body) {
    if (!body) return;
    var q = V36A5.s.icons === 'all' ? '' : V36A5.s.icons;
    body.className = 'v29-app v36a5-gallery';
    var list = Object.keys(V36A5.icons).filter(function (k) {
      return !q || q === 'all' || k.indexOf(q) >= 0;
    });
    body.innerHTML =
      '<div class="v29-head"><div><h2>' + v36a5Esc(v36a5T('app_icongallery')) + '</h2><p>' + v36a5Esc(v36a5T('v36a5_gallery_sub')) + '</p></div><span class="v36a5-chip">' + list.length + '</span></div>' +
      '<div class="v36a5-gallery-tools"><input id="v36a5IconSearch" placeholder="' + v36a5Esc(v36a5T('v36a5_icon_search')) + '" value="' + v36a5Esc(V36A5.s.icons === 'all' ? '' : V36A5.s.icons) + '">' +
      '<label>' + v36a5T('v36a5_size') + '<input id="v36a5Size" type="range" min="24" max="72" value="' + V36A5.s.preview + '"></label></div>' +
      '<div class="v36a5-icon-grid">' + list.map(function (k) {
        return '<button class="v36a5-icon-item" data-copy="' + k + '"><span style="width:' + V36A5.s.preview + 'px;height:' + V36A5.s.preview + 'px">' + V36A5.icons[k] + '</span><b>' + v36a5Esc(k) + '</b></button>';
      }).join('') + '</div>';
    var search = body.querySelector('#v36a5IconSearch');
    if (search) search.oninput = function () { V36A5.s.icons = search.value.trim() || 'all'; v36a5Save(); v36a5RenderGallery(body); var n = body.querySelector('#v36a5IconSearch'); if (n) { n.focus(); n.setSelectionRange(n.value.length, n.value.length); } };
    var size = body.querySelector('#v36a5Size');
    if (size) size.oninput = function () { V36A5.s.preview = Number(size.value); v36a5Save(); v36a5RenderGallery(body); };
    body.querySelectorAll('[data-copy]').forEach(function (b) {
      b.onclick = function () {
        try { navigator.clipboard.writeText(V36A5.icons[b.dataset.copy]); } catch (e) {}
        toast(v36a5T('v36a5_copied') + ': ' + b.dataset.copy);
      };
    });
  }

  /* ---------- 应用接入 ---------- */
  var v36a5RenderOld = AppWindows._renderContent;
  AppWindows._renderContent = function (win, type, opts) {
    if (type === 'winui') return v36a5RenderWinUI(win.querySelector('.win-body'));
    if (type === 'icongallery') return v36a5RenderGallery(win.querySelector('.win-body'));
    return v36a5RenderOld.call(this, win, type, opts);
  };
  var v36a5TitleOld = AppWindows._defaultTitle;
  AppWindows._defaultTitle = function (type) {
    if (type === 'winui') return v36a5T('app_winui');
    if (type === 'icongallery') return v36a5T('app_icongallery');
    return v36a5TitleOld.call(this, type);
  };
  var v36a5IconOld = AppWindows._defaultIcon;
  AppWindows._defaultIcon = function (type) {
    if (V36A5.s.iconPackOn && V36A5.icons[type]) return V36A5.icons[type];
    return v36a5IconOld.call(this, type);
  };
  if (typeof V27 !== 'undefined') V27.types = V27.types.concat(V36A5.types);
  if (typeof V231_CATS !== 'undefined') { V231_CATS.winui = 'system'; V231_CATS.icongallery = 'creative'; }

  /* ---------- 设置页 ---------- */
  if (typeof V34B2_PAGES !== 'undefined') {
    V34B2_PAGES.splice(1, 0, ['winui', 'set_winui', '<svg viewBox="0 0 16 16"><rect x="2" y="2" width="12" height="12" rx="3" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M2 6h12M6 6v8" stroke="currentColor" stroke-width="1.2"/></svg>']);
  }
  var v36a5BuildOld = v34b2BuildPage;
  v34b2BuildPage = function (body, page) {
    if (page === 'winui' && typeof v34b2Group === 'function') {
      var h = {}; V34B2.handlers = h;
      h.winui = function (v) { V36A5.s.winuiOn = v; v36a5Save(); v36a5ApplyIcons(); };
      h.icons = function (v) { V36A5.s.iconPackOn = v; v36a5Save(); v36a5ApplyIcons(); };
      h.showcase = function () { AppWindows.open('winui'); };
      h.gallery = function () { AppWindows.open('icongallery'); };
      return [v34b2Group(_t('set_winui'), [
        v34b2Switch('winui', _t('v36a5_set_winui'), _t('v36a5_set_winui_d'), V36A5.s.winuiOn),
        v34b2Switch('icons', _t('v36a5_set_icons'), _t('v36a5_set_icons_d'), V36A5.s.iconPackOn),
        v34b2Link('showcase', _t('app_winui'), _t('v36a5_link_showcase_d')),
        v34b2Link('gallery', _t('app_icongallery'), _t('v36a5_link_gallery_d'))
      ])];
    }
    return v36a5BuildOld.call(this, body, page);
  };

  /* ---------- 诊断与命令面板 ---------- */
  var v36a5ChecksOld = v34bChecks;
  v34bChecks = function () {
    return v36a5ChecksOld().concat([
      ['v36a5_c_winui', typeof v36a5RenderWinUI === 'function'],
      ['v36a5_c_icons', Object.keys(V36A5.icons).length >= 40]
    ]);
  };
  var v36a5CmdsOld = v27Commands;
  v27Commands = function () {
    return v36a5CmdsOld().concat([
      { id: 'app:winui', group: 'apps', label: _t('app_winui'), mark: 'W' },
      { id: 'app:icongallery', group: 'apps', label: _t('app_icongallery'), mark: '◆' }
    ]);
  };

  /* ---------- 启动补丁 ---------- */
  function v36a5Boot() {
    v36a5ApplyIcons();
    v36a5PatchStatic(document);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', v36a5Boot);
  else v36a5Boot();
  document.addEventListener('click', function (e) {
    if (e.target.closest('#startBtn')) setTimeout(function () { v36a5PatchStatic(document.getElementById('startMenu')); }, 0);
  });
  document.addEventListener('langchange', function () {
    v36a5PatchStatic(document);
    $$('.app-window').forEach(function (win) {
      if (V36A5.types.indexOf(win.dataset.type) >= 0) AppWindows._renderContent(win, win.dataset.type, {});
    });
  });
