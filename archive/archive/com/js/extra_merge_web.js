  /* ============================================================
     Windows Simulator Tester — merged Beta + Dev + Tester
     ============================================================ */
  var VMERGE = { types: ['mergehub'], version: '36.0.26310.1203' };
  function vMergeT(k) { return _t(k) || k; }
  function vMergeEsc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  var VMERGE_ROWS = [
    ['beta', '36.0.26300.1234', 'Stable'],
    ['dev', '36.0.26320.3104', 'Dev'],
    ['tester', '36.0.26310.1203', 'Tester']
  ];
  var VMERGE_ACTIONS = [
    ['buildinfo', 'merge_open_build'], ['featurehub', 'merge_open_feature'],
    ['realfile', 'merge_open_files'], ['removable', 'merge_open_usb'],
    ['base64', 'merge_open_b64'], ['sniptool', 'merge_open_snip'], ['edge', 'merge_open_web']
  ];
  function vMergeRender(body) {
    if (!body) return;
    body.className = 'v29-app merge-app';
    body.innerHTML = '<div class="v29-head"><div><h2>' + vMergeEsc(vMergeT('app_mergehub')) + '</h2><p>' + vMergeEsc(vMergeT('merge_sub')) + '</p></div><span class="merge-chip">MERGED</span></div>' +
      '<div class="merge-hero"><span>Windows Simulator Tester</span><b>36.0.26310.1203</b><p>' + vMergeEsc(vMergeT('merge_hero_d')) + '</p></div>' +
      '<div class="merge-section"><b>' + vMergeEsc(vMergeT('merge_channels')) + '</b><div class="merge-rows">' + VMERGE_ROWS.map(function (r) {
        return '<div class="merge-row"><span>' + vMergeEsc(vMergeT('merge_' + r[0])) + '</span><b>' + r[1] + '</b><em>' + r[2] + '</em></div>';
      }).join('') + '</div></div>' +
      '<div class="merge-section"><b>' + vMergeEsc(vMergeT('merge_features')) + '</b><div class="merge-actions">' + VMERGE_ACTIONS.map(function (a) {
        return '<button data-open="' + a[0] + '">' + vMergeEsc(vMergeT(a[1])) + '</button>';
      }).join('') + '</div></div>';
    body.querySelectorAll('[data-open]').forEach(function (b) {
      b.onclick = function () { AppWindows.open(b.dataset.open); };
    });
  }
  var vMergeRenderOld = AppWindows._renderContent;
  AppWindows._renderContent = function (win, type, opts) {
    if (type === 'mergehub') return vMergeRender(win.querySelector('.win-body'));
    return vMergeRenderOld.call(this, win, type, opts);
  };
  var vMergeTitleOld = AppWindows._defaultTitle;
  AppWindows._defaultTitle = function (type) {
    if (type === 'mergehub') return vMergeT('app_mergehub');
    return vMergeTitleOld.call(this, type);
  };
  var vMergeIconOld = AppWindows._defaultIcon;
  AppWindows._defaultIcon = function (type) {
    if (type === 'mergehub') return '<svg viewBox="0 0 24 24"><rect x="2.2" y="2.2" width="19.6" height="19.6" rx="5.4" fill="#e3008c"/><text x="12" y="16" text-anchor="middle" font-size="7" font-weight="700" fill="#fff">MERGE</text></svg>';
    return vMergeIconOld.call(this, type);
  };
  if (typeof V27 !== 'undefined') V27.types = V27.types.concat(VMERGE.types);
  if (typeof V231_CATS !== 'undefined') V231_CATS.mergehub = 'system';
  if (typeof V34B2_PAGES !== 'undefined') {
    V34B2_PAGES.splice(1, 0, ['mergehub', 'set_mergehub', '<svg viewBox="0 0 16 16"><path d="M2 4h5l2 4h5M2 12h5l2-4" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>']);
  }
  var vMergeBuildOld = v34b2BuildPage;
  v34b2BuildPage = function (body, page) {
    if (page === 'mergehub' && typeof v34b2Group === 'function') {
      var h = {}; V34B2.handlers = h;
      h.merge = function () { AppWindows.open('mergehub'); };
      return [v34b2Group(_t('set_mergehub'), [
        v34b2Link('merge', _t('app_mergehub'), _t('merge_link_d'))
      ])];
    }
    return vMergeBuildOld.call(this, body, page);
  };
  var vMergeChecksOld = v34bChecks;
  v34bChecks = function () { return vMergeChecksOld().concat([['merge_c_hub', typeof vMergeRender === 'function']]); };
  var vMergeCmdsOld = v27Commands;
  v27Commands = function () { return vMergeCmdsOld().concat([{ id: 'app:mergehub', group: 'apps', label: _t('app_mergehub'), mark: 'MERGE' }]); };
  document.addEventListener('langchange', function () {
    $$('.app-window').forEach(function (win) { if (win.dataset.type === 'mergehub') AppWindows._renderContent(win, 'mergehub', {}); });
  });
