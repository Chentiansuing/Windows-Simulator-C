  /* ============================================================
     Windows Simulator Tester — Beta 26310.2102
     ============================================================ */
  var SPLIT_INFO = {
    name: 'Windows Simulator Tester', channel: 'Tester', version: '26310.2102',
    full: '36.0.26310.2102', remote: 'Windows-Simulator-Tester', types: ['buildinfo'],
    key: 'win11_split_state'
  };
  function vSplitT(k) { return _t(k) || k; }
  function vSplitEsc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function vSplitRender(body) {
    if (!body) return;
    body.className = 'v29-app v-split-app';
    body.innerHTML = '<div class="v29-head"><div><h2>' + vSplitEsc(vSplitT('app_buildinfo')) + '</h2><p>' + vSplitEsc(vSplitT('v split_sub')) + '</p></div><span class="v-split-chip">' + vSplitEsc(SPLIT_INFO.channel) + '</span></div>' +
      '<div class="v-split-hero"><span>' + vSplitEsc(SPLIT_INFO.name) + '</span><b>' + vSplitEsc(SPLIT_INFO.version) + '</b><p>' + vSplitEsc(SPLIT_INFO.full) + '</p></div>' +
      '<div class="v-split-grid">' +
        '<div><span>' + vSplitEsc(vSplitT('v split_channel')) + '</span><b>' + vSplitEsc(SPLIT_INFO.channel) + '</b></div>' +
        '<div><span>' + vSplitEsc(vSplitT('v split_build')) + '</span><b>' + vSplitEsc(SPLIT_INFO.full) + '</b></div>' +
        '<div><span>' + vSplitEsc(vSplitT('v split_repo')) + '</span><b>' + vSplitEsc(SPLIT_INFO.remote) + '</b></div>' +
      '</div>';
  }
  var vSplitRenderOld = AppWindows._renderContent;
  AppWindows._renderContent = function (win, type, opts) {
    if (type === 'buildinfo') return vSplitRender(win.querySelector('.win-body'));
    return vSplitRenderOld.call(this, win, type, opts);
  };
  var vSplitTitleOld = AppWindows._defaultTitle;
  AppWindows._defaultTitle = function (type) {
    if (type === 'buildinfo') return vSplitT('app_buildinfo');
    return vSplitTitleOld.call(this, type);
  };
  var vSplitIconOld = AppWindows._defaultIcon;
  AppWindows._defaultIcon = function (type) {
    if (type === 'buildinfo') return '<svg viewBox="0 0 24 24"><rect x="2.2" y="2.2" width="19.6" height="19.6" rx="5.4" fill="#0067c0"/><text x="12" y="16" text-anchor="middle" font-size="8" font-weight="700" fill="#fff">INFO</text></svg>';
    return vSplitIconOld.call(this, type);
  };
  if (typeof V27 !== 'undefined') V27.types = V27.types.concat(SPLIT_INFO.types);
  if (typeof V231_CATS !== 'undefined') V231_CATS.buildinfo = 'system';
  if (typeof V34B2_PAGES !== 'undefined') {
    V34B2_PAGES.splice(1, 0, ['buildinfo', 'set_buildinfo', '<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="6" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M8 7v5M8 4.5v.5" stroke="currentColor" stroke-width="1.2"/></svg>']);
  }
  var vSplitBuildOld = v34b2BuildPage;
  v34b2BuildPage = function (body, page) {
    if (page === 'buildinfo' && typeof v34b2Group === 'function') {
      var h = {}; V34B2.handlers = h;
      h.info = function () { AppWindows.open('buildinfo'); };
      return [v34b2Group(_t('set_buildinfo'), [
        '<div class="v34b2-card v34b2-row" data-search="build"><div class="v34b2-row-text"><b>' + vSplitEsc(vSplitT('v split_build')) + '</b><span>' + vSplitEsc(SPLIT_INFO.full) + '</span></div><b class="v34b2-value">' + vSplitEsc(SPLIT_INFO.channel) + '</b></div>',
        v34b2Link('info', _t('app_buildinfo'), _t('v split_info_d'))
      ])];
    }
    return vSplitBuildOld.call(this, body, page);
  };
  var vSplitChecksOld = v34bChecks;
  v34bChecks = function () { return vSplitChecksOld().concat([['v split_c_build', typeof vSplitRender === 'function']]); };
  var vSplitCmdsOld = v27Commands;
  v27Commands = function () { return vSplitCmdsOld().concat([{ id: 'app:buildinfo', group: 'apps', label: _t('app_buildinfo'), mark: 'INFO' }]); };
