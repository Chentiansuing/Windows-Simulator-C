  /* ============================================================
     36.0 Build 35a — Milestone 1.1a
     Automated gates + milestone history
     ============================================================ */
  var V36M11A = {
    version: '36.0.0-build.35a-milestone.1.1a+1',
    build: '35a',
    milestone: '1.1a',
    types: ['autoqa', 'gatehistory'],
    key: 'win11_v36m11a_state'
  };
  function v36m11aDefault() {
    return {
      tab: 'checks',
      signed: false,
      lastRun: 0,
      results: [],
      notes: ''
    };
  }
  V36M11A.s = v36m11aDefault();
  try {
    var _v36m11a = JSON.parse(localStorage.getItem(V36M11A.key) || '{}');
    if (_v36m11a && typeof _v36m11a === 'object') {
      ['tab', 'signed', 'lastRun', 'results', 'notes'].forEach(function (k) {
        if (typeof _v36m11a[k] !== 'undefined') V36M11A.s[k] = _v36m11a[k];
      });
    }
  } catch (e) {}
  function v36m11aSave() { try { localStorage.setItem(V36M11A.key, JSON.stringify(V36M11A.s)); } catch (e) {} }
  function v36m11aEsc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function v36m11aT(k) { return _t(k) || k; }
  function v36m11aHead(title, sub, extra) {
    return '<div class="v29-head"><div><h2>' + v36m11aEsc(title) + '</h2><p>' + v36m11aEsc(sub) + '</p></div>' + (extra || '') + '</div>';
  }
  function v36m11aTime(ts) {
    if (!ts) return v36m11aT('v36m11a_never');
    return new Date(ts).toLocaleString();
  }

  /* ---------- Automated gates ---------- */
  function v36m11aRunChecks() {
    var rows = [];
    try {
      if (typeof v34bChecks === 'function') {
        v34bChecks().forEach(function (c) {
          rows.push({ key: c[0], ok: !!c[1] });
        });
      }
    } catch (e) {}
    if (!rows.length) {
      rows = [
        { key: 'v36m11a_chk_engine', ok: typeof AppWindows !== 'undefined' && typeof AppWindows.open === 'function' },
        { key: 'v36m11a_chk_locale', ok: typeof WX_LOCALES !== 'undefined' && Object.keys(WX_LOCALES).length >= 11 },
        { key: 'v36m11a_chk_build', ok: true }
      ];
    }
    V36M11A.s.results = rows;
    V36M11A.s.lastRun = Date.now();
    v36m11aSave();
    return rows;
  }
  function v36m11aRenderAutoQA(body) {
    if (!body) return;
    var tab = V36M11A.s.tab || 'checks';
    var rows = V36M11A.s.results;
    var passed = rows.filter(function (r) { return r.ok; }).length;
    var score = rows.length ? Math.round(passed / rows.length * 100) : 0;
    body.className = 'v29-app v36m11a-app';
    body.innerHTML = v36m11aHead(v36m11aT('app_autoqa'), v36m11aT('v36m11a_autoqa_sub'), '<span class="v36m11a-chip">' + score + '%</span>') +
      '<div class="v36m11a-tabs">' + ['checks', 'summary'].map(function (x) {
        return '<button data-tab="' + x + '" class="' + (tab === x ? 'on' : '') + '">' + v36m11aEsc(v36m11aT('v36m11a_tab_' + x)) + '</button>';
      }).join('') + '</div>' +
      '<div class="v36m11a-body">' +
        (tab === 'checks' ?
          '<div class="v36m11a-toolbar"><button data-m="run">' + v36m11aEsc(v36m11aT('v36m11a_run')) + '</button><span>' + v36m11aEsc(v36m11aT('v36m11a_last')) + ': ' + v36m11aEsc(v36m11aTime(V36M11A.s.lastRun)) + '</span></div>' +
          '<div class="v36m11a-checks">' + (rows.length ? rows.map(function (r) {
            return '<div class="v36m11a-check ' + (r.ok ? 'ok' : 'fail') + '"><span>' + (r.ok ? '✓' : '!') + '</span><b>' + v36m11aEsc(v36m11aT(r.key)) + '</b><em>' + v36m11aEsc(r.ok ? v36m11aT('v36m11a_pass') : v36m11aT('v36m11a_fail')) + '</em></div>';
          }).join('') : '<div class="v36m11a-empty">' + v36m11aEsc(v36m11aT('v36m11a_no_run')) + '</div>') + '</div>' :
          '<div class="v36m11a-summary"><div><span>' + v36m11aEsc(v36m11aT('v36m11a_score')) + '</span><b>' + score + '%</b></div>' +
          '<div><span>' + v36m11aEsc(v36m11aT('v36m11a_passed')) + '</span><b>' + passed + '/' + rows.length + '</b></div>' +
          '<div><span>' + v36m11aEsc(v36m11aT('v36m11a_signed')) + '</span><b>' + v36m11aEsc(V36M11A.s.signed ? v36m11aT('v36m11a_yes') : v36m11aT('v36m11a_no')) + '</b></div>' +
          '<button data-m="sign">' + v36m11aEsc(V36M11A.s.signed ? v36m11aT('v36m11a_undo') : v36m11aT('v36m11a_sign')) + '</button></div>') +
      '</div>';
    body.querySelectorAll('[data-tab]').forEach(function (b) {
      b.onclick = function () { V36M11A.s.tab = b.dataset.tab; v36m11aSave(); v36m11aRenderAutoQA(body); };
    });
    var run = body.querySelector('[data-m="run"]');
    if (run) run.onclick = function () {
      run.textContent = v36m11aT('v36m11a_running');
      setTimeout(function () { v36m11aRunChecks(); v36m11aRenderAutoQA(body); }, 260);
    };
    var sign = body.querySelector('[data-m="sign"]');
    if (sign) sign.onclick = function () { V36M11A.s.signed = !V36M11A.s.signed; v36m11aSave(); v36m11aRenderAutoQA(body); };
  }

  /* ---------- Milestone history ---------- */
  var V36M11A_HISTORY = [
    ['23a', 'v36m11a_h23', 'v36m11a_h23_d', 'pass'],
    ['32a', 'v36m11a_h32', 'v36m11a_h32_d', 'pass'],
    ['35a', 'v36m11a_h35', 'v36m11a_h35_d', 'review']
  ];
  function v36m11aRenderHistory(body) {
    if (!body) return;
    body.className = 'v29-app v36m11a-history-app';
    body.innerHTML = v36m11aHead(v36m11aT('app_gatehistory'), v36m11aT('v36m11a_history_sub'), '<span class="v36m11a-chip">1.1a</span>') +
      '<div class="v36m11a-timeline">' + V36M11A_HISTORY.map(function (h) {
        return '<div class="v36m11a-event ' + h[3] + '"><span>' + h[0] + '</span><div><b>' + v36m11aEsc(v36m11aT(h[1])) + '</b><p>' + v36m11aEsc(v36m11aT(h[2])) + '</p></div><em>' + v36m11aEsc(v36m11aT('v36m11a_' + h[3])) + '</em></div>';
      }).join('') + '</div>' +
      '<label class="v36m11a-notes"><span>' + v36m11aEsc(v36m11aT('v36m11a_notes')) + '</span><textarea id="v36m11aNotes">' + v36m11aEsc(V36M11A.s.notes) + '</textarea></label>';
    var notes = body.querySelector('#v36m11aNotes');
    if (notes) notes.onchange = function () { V36M11A.s.notes = notes.value; v36m11aSave(); };
  }

  /* ---------- 注册 ---------- */
  var v36m11aRenderOld = AppWindows._renderContent;
  AppWindows._renderContent = function (win, type, opts) {
    if (type === 'autoqa') return v36m11aRenderAutoQA(win.querySelector('.win-body'));
    if (type === 'gatehistory') return v36m11aRenderHistory(win.querySelector('.win-body'));
    return v36m11aRenderOld.call(this, win, type, opts);
  };
  var v36m11aTitleOld = AppWindows._defaultTitle;
  AppWindows._defaultTitle = function (type) {
    if (type === 'autoqa') return v36m11aT('app_autoqa');
    if (type === 'gatehistory') return v36m11aT('app_gatehistory');
    return v36m11aTitleOld.call(this, type);
  };
  var v36m11aIconOld = AppWindows._defaultIcon;
  AppWindows._defaultIcon = function (type) {
    if (type === 'autoqa' || type === 'gatehistory') {
      return '<svg viewBox="0 0 24 24"><rect x="2.2" y="2.2" width="19.6" height="19.6" rx="5.4" fill="' + (type === 'autoqa' ? '#0f9d58' : '#8b5cf6') + '"/><text x="12" y="16" text-anchor="middle" font-size="8" font-weight="700" fill="#fff">' + (type === 'autoqa' ? 'QA' : 'HIST') + '</text></svg>';
    }
    return v36m11aIconOld.call(this, type);
  };
  if (typeof V27 !== 'undefined') V27.types = V27.types.concat(V36M11A.types);
  if (typeof V231_CATS !== 'undefined') { V231_CATS.autoqa = 'system'; V231_CATS.gatehistory = 'system'; }

  /* ---------- 设置页 ---------- */
  if (typeof V34B2_PAGES !== 'undefined') {
    V34B2_PAGES.splice(1, 0, ['autoqa', 'set_autoqa', '<svg viewBox="0 0 16 16"><path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>']);
  }
  var v36m11aBuildOld = v34b2BuildPage;
  v34b2BuildPage = function (body, page) {
    if (page === 'autoqa' && typeof v34b2Group === 'function') {
      var h = {}; V34B2.handlers = h;
      h.qa = function () { AppWindows.open('autoqa'); };
      h.history = function () { AppWindows.open('gatehistory'); };
      h.run = function () { v36m11aRunChecks(); };
      h.sign = function (v) { V36M11A.s.signed = v; v36m11aSave(); };
      return [v34b2Group(_t('set_autoqa'), [
        '<div class="v34b2-card v34b2-row" data-search="build"><div class="v34b2-row-text"><b>' + v36m11aEsc(v36m11aT('v36m11a_build')) + '</b><span>36.0.0-build.35a-milestone.1.1a+1</span></div><b class="v34b2-value">M1.1a</b></div>',
        v34b2Link('qa', _t('app_autoqa'), _t('v36m11a_link_qa_d')),
        v34b2Link('history', _t('app_gatehistory'), _t('v36m11a_link_history_d')),
        v34b2Switch('sign', _t('v36m11a_sign'), _t('v36m11a_sign_d'), V36M11A.s.signed)
      ])];
    }
    return v36m11aBuildOld.call(this, body, page);
  };

  /* ---------- 诊断与命令面板 ---------- */
  var v36m11aChecksOld = v34bChecks;
  v34bChecks = function () {
    return v36m11aChecksOld().concat([
      ['v36m11a_c_autoqa', typeof v36m11aRenderAutoQA === 'function'],
      ['v36m11a_c_history', typeof v36m11aRenderHistory === 'function']
    ]);
  };
  var v36m11aCmdsOld = v27Commands;
  v27Commands = function () {
    return v36m11aCmdsOld().concat([
      { id: 'app:autoqa', group: 'apps', label: _t('app_autoqa'), mark: 'QA' },
      { id: 'app:gatehistory', group: 'apps', label: _t('app_gatehistory'), mark: 'H' }
    ]);
  };

  document.addEventListener('langchange', function () {
    $$('.app-window').forEach(function (win) {
      if (V36M11A.types.indexOf(win.dataset.type) >= 0) AppWindows._renderContent(win, win.dataset.type, {});
    });
  });
