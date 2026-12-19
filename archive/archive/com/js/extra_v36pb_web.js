  /* ============================================================
     36.0 Pre-Beta Build 23a — mainline
     Pre-beta dashboard + stability center
     ============================================================ */
  var V36PB = {
    version: '36.0.0-pre-beta.23a+1',
    build: '23a',
    channel: 'pre-beta',
    types: ['prebeta', 'stability'],
    key: 'win11_v36pb_state'
  };
  function v36pbDefault() {
    return {
      tab: 'overview',
      feedback: true,
      flags: { winui: true, icons: true, mailhub: true, notifyhub: true, anniversary: true, hardwareScale: false }
    };
  }
  V36PB.s = v36pbDefault();
  try {
    var _v36pb = JSON.parse(localStorage.getItem(V36PB.key) || '{}');
    if (_v36pb && typeof _v36pb === 'object') {
      ['tab', 'feedback'].forEach(function (k) { if (typeof _v36pb[k] !== 'undefined') V36PB.s[k] = _v36pb[k]; });
      if (_v36pb.flags && typeof _v36pb.flags === 'object') {
        Object.keys(V36PB.s.flags).forEach(function (k) {
          if (typeof _v36pb.flags[k] === 'boolean') V36PB.s.flags[k] = _v36pb.flags[k];
        });
      }
    }
  } catch (e) {}
  function v36pbSave() { try { localStorage.setItem(V36PB.key, JSON.stringify(V36PB.s)); } catch (e) {} }
  function v36pbEsc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function v36pbT(k) { return _t(k) || k; }
  function v36pbHead(title, sub, extra) {
    return '<div class="v29-head"><div><h2>' + v36pbEsc(title) + '</h2><p>' + v36pbEsc(sub) + '</p></div>' + (extra || '') + '</div>';
  }

  /* ---------- Pre-Beta Dashboard ---------- */
  var V36PB_CHANGES = [
    ['v36pb_ch1', 'v36pb_ch1_d'], ['v36pb_ch2', 'v36pb_ch2_d'], ['v36pb_ch3', 'v36pb_ch3_d'], ['v36pb_ch4', 'v36pb_ch4_d']
  ];
  var V36PB_CHECKS = [
    ['v36pb_r1', 'v36pb_r1_d'], ['v36pb_r2', 'v36pb_r2_d'], ['v36pb_r3', 'v36pb_r3_d'], ['v36pb_r4', 'v36pb_r4_d']
  ];
  function v36pbRender(body) {
    if (!body) return;
    var tab = V36PB.s.tab || 'overview';
    body.className = 'v29-app v36pb-app';
    body.innerHTML = v36pbHead(v36pbT('app_prebeta'), v36pbT('v36pb_sub'), '<span class="v36pb-chip">' + v36pbEsc(V36PB.build) + '</span>') +
      '<div class="v36pb-tabs">' + ['overview', 'flags', 'changes'].map(function (x) {
        return '<button data-tab="' + x + '" class="' + (tab === x ? 'on' : '') + '">' + v36pbEsc(v36pbT('v36pb_tab_' + x)) + '</button>';
      }).join('') + '</div>' +
      '<div class="v36pb-body">' + (tab === 'overview' ? v36pbOverview() : tab === 'flags' ? v36pbFlags() : v36pbChanges()) + '</div>';
    body.querySelectorAll('[data-tab]').forEach(function (b) {
      b.onclick = function () { V36PB.s.tab = b.dataset.tab; v36pbSave(); v36pbRender(body); };
    });
    body.querySelectorAll('[data-flag]').forEach(function (b) {
      b.onchange = function () { V36PB.s.flags[b.dataset.flag] = b.checked; v36pbSave(); };
    });
    var stability = body.querySelector('[data-pb="stability"]');
    if (stability) stability.onclick = function () { AppWindows.open('stability'); };
  }
  function v36pbOverview() {
    return '<div class="v36pb-hero"><div><span>' + v36pbEsc(v36pbT('v36pb_channel')) + '</span><b>36.0 Pre-Beta</b><p>Build ' + v36pbEsc(V36PB.build) + ' · ' + v36pbEsc(v36pbT('v36pb_ready')) + '</p></div>' +
      '<button data-pb="stability">' + v36pbEsc(v36pbT('v36pb_open_stability')) + '</button></div>' +
      '<div class="v36pb-checks">' + V36PB_CHECKS.map(function (c) {
        return '<div class="v36pb-check"><span>✓</span><div><b>' + v36pbEsc(v36pbT(c[0])) + '</b><p>' + v36pbEsc(v36pbT(c[1])) + '</p></div></div>';
      }).join('') + '</div>';
  }
  function v36pbFlags() {
    return '<div class="v36pb-flags">' + Object.keys(V36PB.s.flags).map(function (k) {
      return '<label class="v36pb-flag"><span><b>' + v36pbEsc(v36pbT('v36pb_flag_' + k)) + '</b><small>' + v36pbEsc(v36pbT('v36pb_flag_' + k + '_d')) + '</small></span>' +
        '<input type="checkbox" data-flag="' + k + '" ' + (V36PB.s.flags[k] ? 'checked' : '') + '></label>';
    }).join('') + '</div>';
  }
  function v36pbChanges() {
    return '<div class="v36pb-changes">' + V36PB_CHANGES.map(function (c, i) {
      return '<div class="v36pb-change"><span>' + (i + 1) + '</span><div><b>' + v36pbEsc(v36pbT(c[0])) + '</b><p>' + v36pbEsc(v36pbT(c[1])) + '</p></div></div>';
    }).join('') + '</div>';
  }

  /* ---------- Stability Center ---------- */
  function v36pbRenderStability(body) {
    if (!body) return;
    var wins = Object.keys(state.openWindows || {}).length;
    var notices = (V36PB.s.flags.notifyhub && typeof V36A3 !== 'undefined') ? V36A3.s.notices.filter(function (n) { return !n.read; }).length : 0;
    var metrics = [
      [v36pbT('v36pb_windows'), wins],
      [v36pbT('v36pb_notices'), notices],
      [v36pbT('v36pb_uptime'), Math.round(performance.now() / 1000) + 's'],
      [v36pbT('v36pb_build'), V36PB.build]
    ];
    body.className = 'v29-app v36pb-stability';
    body.innerHTML = v36pbHead(v36pbT('app_stability'), v36pbT('v36pb_stab_sub'), '<span class="v36pb-chip">OK</span>') +
      '<div class="v36pb-metrics">' + metrics.map(function (m) {
        return '<div><span>' + v36pbEsc(m[0]) + '</span><b>' + v36pbEsc(m[1]) + '</b></div>';
      }).join('') + '</div>' +
      '<div class="v36pb-log"><b>' + v36pbEsc(v36pbT('v36pb_log')) + '</b>' +
        '<div>[pre-beta] channel = ' + V36PB.channel + '</div>' +
        '<div>[pre-beta] build = ' + V36PB.build + '</div>' +
        '<div>[pre-beta] flags = ' + Object.keys(V36PB.s.flags).filter(function (k) { return V36PB.s.flags[k]; }).length + '/' + Object.keys(V36PB.s.flags).length + '</div>' +
        '<div>[pre-beta] status = READY</div></div>';
  }

  /* ---------- 注册 ---------- */
  var v36pbRenderOld = AppWindows._renderContent;
  AppWindows._renderContent = function (win, type, opts) {
    if (type === 'prebeta') return v36pbRender(win.querySelector('.win-body'));
    if (type === 'stability') return v36pbRenderStability(win.querySelector('.win-body'));
    return v36pbRenderOld.call(this, win, type, opts);
  };
  var v36pbTitleOld = AppWindows._defaultTitle;
  AppWindows._defaultTitle = function (type) {
    if (type === 'prebeta') return v36pbT('app_prebeta');
    if (type === 'stability') return v36pbT('app_stability');
    return v36pbTitleOld.call(this, type);
  };
  var v36pbIconOld = AppWindows._defaultIcon;
  AppWindows._defaultIcon = function (type) {
    if (type === 'prebeta' || type === 'stability') {
      return '<svg viewBox="0 0 24 24"><rect x="2.2" y="2.2" width="19.6" height="19.6" rx="5.4" fill="' + (type === 'prebeta' ? '#0067c0' : '#0f9d58') + '"/><text x="12" y="16" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">' + (type === 'prebeta' ? 'PB' : 'OK') + '</text></svg>';
    }
    return v36pbIconOld.call(this, type);
  };
  if (typeof V27 !== 'undefined') V27.types = V27.types.concat(V36PB.types);
  if (typeof V231_CATS !== 'undefined') { V231_CATS.prebeta = 'system'; V231_CATS.stability = 'system'; }

  /* ---------- 设置页 ---------- */
  if (typeof V34B2_PAGES !== 'undefined') {
    V34B2_PAGES.splice(1, 0, ['prebeta', 'set_prebeta', '<svg viewBox="0 0 16 16"><rect x="2" y="3" width="12" height="10" rx="2" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M4 12h8" stroke="currentColor" stroke-width="1.2"/></svg>']);
  }
  var v36pbBuildOld = v34b2BuildPage;
  v34b2BuildPage = function (body, page) {
    if (page === 'prebeta' && typeof v34b2Group === 'function') {
      var h = {}; V34B2.handlers = h;
      h.dash = function () { AppWindows.open('prebeta'); };
      h.stability = function () { AppWindows.open('stability'); };
      h.feedback = function (v) { V36PB.s.feedback = v; v36pbSave(); };
      return [v34b2Group(_t('set_prebeta'), [
        '<div class="v34b2-card v34b2-row" data-search="build"><div class="v34b2-row-text"><b>' + v36pbEsc(v36pbT('v36pb_build')) + '</b><span>36.0.0-pre-beta.23a+1</span></div><b class="v34b2-value">23a</b></div>',
        v34b2Link('dash', _t('app_prebeta'), _t('v36pb_link_dash_d')),
        v34b2Link('stability', _t('app_stability'), _t('v36pb_link_stability_d')),
        v34b2Switch('feedback', _t('v36pb_feedback'), _t('v36pb_feedback_d'), V36PB.s.feedback)
      ])];
    }
    return v36pbBuildOld.call(this, body, page);
  };

  /* ---------- 诊断与命令面板 ---------- */
  var v36pbChecksOld = v34bChecks;
  v34bChecks = function () {
    return v36pbChecksOld().concat([
      ['v36pb_c_dash', typeof v36pbRender === 'function'],
      ['v36pb_c_stab', typeof v36pbRenderStability === 'function']
    ]);
  };
  var v36pbCmdsOld = v27Commands;
  v27Commands = function () {
    return v36pbCmdsOld().concat([
      { id: 'app:prebeta', group: 'apps', label: _t('app_prebeta'), mark: 'PB' },
      { id: 'app:stability', group: 'apps', label: _t('app_stability'), mark: 'OK' }
    ]);
  };

  document.addEventListener('langchange', function () {
    $$('.app-window').forEach(function (win) {
      if (V36PB.types.indexOf(win.dataset.type) >= 0) AppWindows._renderContent(win, win.dataset.type, {});
    });
  });
