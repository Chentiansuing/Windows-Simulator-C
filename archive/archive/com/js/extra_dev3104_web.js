  /* ============================================================
     Windows Simulator Dev 26320.3104 — Feature Update
     ============================================================ */
  var VDEV3104 = {
    version: '36.0.26320.3104',
    types: ['featurehub'],
    key: 'win11_dev3104_state'
  };
  function v3104T(k) { return _t(k) || k; }
  function v3104Esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  VDEV3104.s = { tab: 'overview', preview: true };
  try {
    var _v3104 = JSON.parse(localStorage.getItem(VDEV3104.key) || '{}');
    if (_v3104 && typeof _v3104 === 'object') {
      if (_v3104.tab) VDEV3104.s.tab = _v3104.tab;
      if (typeof _v3104.preview === 'boolean') VDEV3104.s.preview = _v3104.preview;
    }
  } catch (e) {}
  function v3104Save() { try { localStorage.setItem(VDEV3104.key, JSON.stringify(VDEV3104.s)); } catch (e) {} }

  var VDEV3104_FEATURES = [
    ['realfile', 'f3104_files', 'f3104_files_d', 'pass'],
    ['removable', 'f3104_removable', 'f3104_removable_d', 'pass'],
    ['sniptool', 'f3104_snip', 'f3104_snip_d', 'pass'],
    ['base64', 'f3104_b64', 'f3104_b64_d', 'pass'],
    ['edge', 'f3104_web', 'f3104_web_d', 'review']
  ];
  function v3104Render(body) {
    if (!body) return;
    var tab = VDEV3104.s.tab || 'overview';
    body.className = 'v29-app f3104-app';
    body.innerHTML = '<div class="v29-head"><div><h2>' + v3104Esc(v3104T('app_featurehub')) + '</h2><p>' + v3104Esc(v3104T('f3104_sub')) + '</p></div><span class="f3104-chip">3104</span></div>' +
      '<div class="f3104-tabs">' + ['overview', 'features', 'rollout'].map(function (x) {
        return '<button data-tab="' + x + '" class="' + (tab === x ? 'on' : '') + '">' + v3104Esc(v3104T('f3104_tab_' + x)) + '</button>';
      }).join('') + '</div><div class="f3104-body">' +
      (tab === 'overview' ? v3104Overview() : tab === 'features' ? v3104Features() : v3104Rollout()) + '</div>';
    body.querySelectorAll('[data-tab]').forEach(function (b) {
      b.onclick = function () { VDEV3104.s.tab = b.dataset.tab; v3104Save(); v3104Render(body); };
    });
    body.querySelectorAll('[data-open-feature]').forEach(function (b) {
      b.onclick = function () { AppWindows.open(b.dataset.openFeature); };
    });
    var preview = body.querySelector('#f3104Preview');
    if (preview) preview.onchange = function () { VDEV3104.s.preview = preview.checked; v3104Save(); };
  }
  function v3104Overview() {
    return '<div class="f3104-hero"><span>FEATURE UPDATE</span><b>26320.3104</b><p>' + v3104Esc(v3104T('f3104_hero_d')) + '</p></div>' +
      '<div class="f3104-grid">' + VDEV3104_FEATURES.map(function (f) {
        return '<button class="f3104-card" data-open-feature="' + f[0] + '"><b>' + v3104Esc(v3104T(f[1])) + '</b><span>' + v3104Esc(v3104T(f[2])) + '</span><em class="' + f[3] + '">' + v3104Esc(v3104T(f[3] === 'pass' ? 'f3104_pass' : 'f3104_review')) + '</em></button>';
      }).join('') + '</div>';
  }
  function v3104Features() {
    return '<div class="f3104-list">' + VDEV3104_FEATURES.map(function (f, i) {
      return '<article><span>' + (i + 1) + '</span><div><b>' + v3104Esc(v3104T(f[1])) + '</b><p>' + v3104Esc(v3104T(f[2])) + '</p></div><button data-open-feature="' + f[0] + '">' + v3104Esc(v3104T('f3104_open')) + '</button></article>';
    }).join('') + '</div>';
  }
  function v3104Rollout() {
    return '<div class="f3104-rollout"><div><span>' + v3104Esc(v3104T('f3104_channel')) + '</span><b>Dev</b></div>' +
      '<div><span>' + v3104Esc(v3104T('f3104_build')) + '</span><b>' + VDEV3104.version + '</b></div>' +
      '<div><span>' + v3104Esc(v3104T('f3104_status')) + '</span><b>' + v3104Esc(v3104T('f3104_rolling')) + '</b></div>' +
      '<label class="f3104-switch"><span>' + v3104Esc(v3104T('f3104_preview')) + '</span><input id="f3104Preview" type="checkbox" ' + (VDEV3104.s.preview ? 'checked' : '') + '></label></div>';
  }

  var v3104RenderOld = AppWindows._renderContent;
  AppWindows._renderContent = function (win, type, opts) {
    if (type === 'featurehub') return v3104Render(win.querySelector('.win-body'));
    return v3104RenderOld.call(this, win, type, opts);
  };
  var v3104TitleOld = AppWindows._defaultTitle;
  AppWindows._defaultTitle = function (type) {
    if (type === 'featurehub') return v3104T('app_featurehub');
    return v3104TitleOld.call(this, type);
  };
  var v3104IconOld = AppWindows._defaultIcon;
  AppWindows._defaultIcon = function (type) {
    if (type === 'featurehub') return '<svg viewBox="0 0 24 24"><rect x="2.2" y="2.2" width="19.6" height="19.6" rx="5.4" fill="#0067c0"/><text x="12" y="16" text-anchor="middle" font-size="7" font-weight="700" fill="#fff">FEAT</text></svg>';
    return v3104IconOld.call(this, type);
  };
  if (typeof V27 !== 'undefined') V27.types = V27.types.concat(VDEV3104.types);
  if (typeof V231_CATS !== 'undefined') V231_CATS.featurehub = 'system';
  if (typeof V34B2_PAGES !== 'undefined') {
    V34B2_PAGES.splice(1, 0, ['featurehub', 'set_featurehub', '<svg viewBox="0 0 16 16"><path d="M2 12l4-4 3 3 5-6" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>']);
  }
  var v3104BuildOld = v34b2BuildPage;
  v34b2BuildPage = function (body, page) {
    if (page === 'featurehub' && typeof v34b2Group === 'function') {
      var h = {}; V34B2.handlers = h;
      h.feature = function () { AppWindows.open('featurehub'); };
      return [v34b2Group(_t('set_featurehub'), [
        '<div class="v34b2-card v34b2-row" data-search="build"><div class="v34b2-row-text"><b>' + v3104Esc(v3104T('f3104_build')) + '</b><span>36.0.26320.3104</span></div><b class="v34b2-value">3104</b></div>',
        v34b2Link('feature', _t('app_featurehub'), _t('f3104_link_d'))
      ])];
    }
    return v3104BuildOld.call(this, body, page);
  };
  var v3104ChecksOld = v34bChecks;
  v34bChecks = function () { return v3104ChecksOld().concat([['f3104_c_hub', typeof v3104Render === 'function']]); };
  var v3104CmdsOld = v27Commands;
  v27Commands = function () { return v3104CmdsOld().concat([{ id: 'app:featurehub', group: 'apps', label: _t('app_featurehub'), mark: 'FEAT' }]); };
  document.addEventListener('langchange', function () {
    $$('.app-window').forEach(function (win) { if (win.dataset.type === 'featurehub') AppWindows._renderContent(win, 'featurehub', {}); });
  });
