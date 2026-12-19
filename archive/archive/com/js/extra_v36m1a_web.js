  /* ============================================================
     36.0 Build 32a — Milestone 1a
     Milestone center + release gates
     ============================================================ */
  var V36M1A = {
    version: '36.0.0-build.32a-milestone.1a+1',
    build: '32a',
    milestone: '1a',
    types: ['milestone', 'gates'],
    key: 'win11_v36m1a_state'
  };
  function v36m1aDefault() {
    return {
      tab: 'overview',
      signed: false,
      notes: '',
      gates: {
        build: 'pass', ui: 'pass', locale: 'pass', mail: 'pass', notify: 'pass', perf: 'review', docs: 'review'
      }
    };
  }
  V36M1A.s = v36m1aDefault();
  try {
    var _v36m1a = JSON.parse(localStorage.getItem(V36M1A.key) || '{}');
    if (_v36m1a && typeof _v36m1a === 'object') {
      ['tab', 'signed', 'notes'].forEach(function (k) { if (typeof _v36m1a[k] !== 'undefined') V36M1A.s[k] = _v36m1a[k]; });
      if (_v36m1a.gates && typeof _v36m1a.gates === 'object') {
        Object.keys(V36M1A.s.gates).forEach(function (k) {
          if (_v36m1a.gates[k]) V36M1A.s.gates[k] = _v36m1a.gates[k];
        });
      }
    }
  } catch (e) {}
  function v36m1aSave() { try { localStorage.setItem(V36M1A.key, JSON.stringify(V36M1A.s)); } catch (e) {} }
  function v36m1aEsc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function v36m1aT(k) { return _t(k) || k; }
  function v36m1aHead(title, sub, extra) {
    return '<div class="v29-head"><div><h2>' + v36m1aEsc(title) + '</h2><p>' + v36m1aEsc(sub) + '</p></div>' + (extra || '') + '</div>';
  }
  function v36m1aGateList() {
    var g = V36M1A.s.gates;
    return [
      ['build', g.build], ['ui', g.ui], ['locale', g.locale], ['mail', g.mail],
      ['notify', g.notify], ['perf', g.perf], ['docs', g.docs]
    ];
  }
  function v36m1aProgress() {
    var list = v36m1aGateList();
    var passed = list.filter(function (x) { return x[1] === 'pass'; }).length;
    return Math.round(passed / list.length * 100);
  }
  function v36m1aStatus(s) {
    if (s === 'pass') return v36m1aT('v36m1a_pass');
    if (s === 'block') return v36m1aT('v36m1a_block');
    return v36m1aT('v36m1a_review');
  }

  /* ---------- Milestone Center ---------- */
  function v36m1aRender(body) {
    if (!body) return;
    var tab = V36M1A.s.tab || 'overview';
    body.className = 'v29-app v36m1a-app';
    body.innerHTML = v36m1aHead(v36m1aT('app_milestone'), v36m1aT('v36m1a_sub'), '<span class="v36m1a-chip">M1a</span>') +
      '<div class="v36m1a-tabs">' + ['overview', 'gateslist', 'changes'].map(function (x) {
        return '<button data-tab="' + x + '" class="' + (tab === x ? 'on' : '') + '">' + v36m1aEsc(v36m1aT('v36m1a_tab_' + x)) + '</button>';
      }).join('') + '</div>' +
      '<div class="v36m1a-body">' + (tab === 'overview' ? v36m1aOverview() : tab === 'gateslist' ? v36m1aGateSummary() : v36m1aChanges()) + '</div>';
    body.querySelectorAll('[data-tab]').forEach(function (b) {
      b.onclick = function () { V36M1A.s.tab = b.dataset.tab; v36m1aSave(); v36m1aRender(body); };
    });
    var sign = body.querySelector('[data-m="sign"]');
    if (sign) sign.onclick = function () {
      V36M1A.s.signed = !V36M1A.s.signed; v36m1aSave(); v36m1aRender(body);
    };
    var review = body.querySelector('[data-m="review"]');
    if (review) review.onclick = function () { AppWindows.open('gates'); };
  }
  function v36m1aOverview() {
    var p = v36m1aProgress();
    return '<div class="v36m1a-hero"><div><span>' + v36m1aEsc(v36m1aT('v36m1a_build')) + '</span><b>32a · Milestone 1a</b>' +
      '<p>' + v36m1aEsc(v36m1aT('v36m1a_hero_d')) + '</p></div><button data-m="review">' + v36m1aEsc(v36m1aT('v36m1a_open_gates')) + '</button></div>' +
      '<div class="v36m1a-progress"><span>' + v36m1aEsc(v36m1aT('v36m1a_gate_progress')) + '</span><div><i style="width:' + p + '%"></i></div><b>' + p + '%</b></div>' +
      '<div class="v36m1a-sign' + (V36M1A.s.signed ? ' on' : '') + '"><div><b>' + v36m1aEsc(v36m1aT('v36m1a_signoff')) + '</b><p>' + v36m1aEsc(v36m1aT(V36M1A.s.signed ? 'v36m1a_signed_d' : 'v36m1a_unsigned_d')) + '</p></div>' +
      '<button data-m="sign">' + v36m1aEsc(v36m1aT(V36M1A.s.signed ? 'v36m1a_undo' : 'v36m1a_sign')) + '</button></div>';
  }
  function v36m1aGateSummary() {
    return '<div class="v36m1a-gates">' + v36m1aGateList().map(function (x) {
      return '<div class="v36m1a-gate"><b>' + v36m1aEsc(v36m1aT('v36m1a_gate_' + x[0])) + '</b><span class="' + x[1] + '">' + v36m1aEsc(v36m1aStatus(x[1])) + '</span></div>';
    }).join('') + '</div>';
  }
  function v36m1aChanges() {
    var changes = [
      ['v36m1a_c1', 'v36m1a_c1_d'], ['v36m1a_c2', 'v36m1a_c2_d'],
      ['v36m1a_c3', 'v36m1a_c3_d'], ['v36m1a_c4', 'v36m1a_c4_d']
    ];
    return '<div class="v36m1a-changes">' + changes.map(function (c, i) {
      return '<div class="v36m1a-change"><span>' + (i + 1) + '</span><div><b>' + v36m1aEsc(v36m1aT(c[0])) + '</b><p>' + v36m1aEsc(v36m1aT(c[1])) + '</p></div></div>';
    }).join('') + '</div>';
  }

  /* ---------- Gate Review ---------- */
  function v36m1aRenderGates(body) {
    if (!body) return;
    body.className = 'v29-app v36m1a-gates-app';
    var p = v36m1aProgress();
    body.innerHTML = v36m1aHead(v36m1aT('app_gates'), v36m1aT('v36m1a_gates_sub'), '<span class="v36m1a-chip">' + p + '%</span>') +
      '<div class="v36m1a-gate-grid">' + v36m1aGateList().map(function (x) {
        return '<div class="v36m1a-gate-card"><div><b>' + v36m1aEsc(v36m1aT('v36m1a_gate_' + x[0])) + '</b><p>' + v36m1aEsc(v36m1aT('v36m1a_gate_' + x[0] + '_d')) + '</p></div>' +
          '<div class="v36m1a-gate-ops">' + ['pass', 'review', 'block'].map(function (s) {
            return '<button data-gate="' + x[0] + '" data-state="' + s + '" class="' + (x[1] === s ? 'on' : '') + '">' + v36m1aEsc(v36m1aT('v36m1a_' + s)) + '</button>';
          }).join('') + '</div></div>';
      }).join('') + '</div>' +
      '<label class="v36m1a-notes"><span>' + v36m1aEsc(v36m1aT('v36m1a_notes')) + '</span><textarea id="v36m1aNotes">' + v36m1aEsc(V36M1A.s.notes) + '</textarea></label>';
    body.querySelectorAll('[data-gate]').forEach(function (b) {
      b.onclick = function () { V36M1A.s.gates[b.dataset.gate] = b.dataset.state; v36m1aSave(); v36m1aRenderGates(body); };
    });
    var notes = body.querySelector('#v36m1aNotes');
    if (notes) notes.onchange = function () { V36M1A.s.notes = notes.value; v36m1aSave(); };
  }

  /* ---------- 注册 ---------- */
  var v36m1aRenderOld = AppWindows._renderContent;
  AppWindows._renderContent = function (win, type, opts) {
    if (type === 'milestone') return v36m1aRender(win.querySelector('.win-body'));
    if (type === 'gates') return v36m1aRenderGates(win.querySelector('.win-body'));
    return v36m1aRenderOld.call(this, win, type, opts);
  };
  var v36m1aTitleOld = AppWindows._defaultTitle;
  AppWindows._defaultTitle = function (type) {
    if (type === 'milestone') return v36m1aT('app_milestone');
    if (type === 'gates') return v36m1aT('app_gates');
    return v36m1aTitleOld.call(this, type);
  };
  var v36m1aIconOld = AppWindows._defaultIcon;
  AppWindows._defaultIcon = function (type) {
    if (type === 'milestone' || type === 'gates') {
      return '<svg viewBox="0 0 24 24"><rect x="2.2" y="2.2" width="19.6" height="19.6" rx="5.4" fill="' + (type === 'milestone' ? '#8b5cf6' : '#0f9d58') + '"/><text x="12" y="16" text-anchor="middle" font-size="8" font-weight="700" fill="#fff">' + (type === 'milestone' ? 'M1a' : 'GATE') + '</text></svg>';
    }
    return v36m1aIconOld.call(this, type);
  };
  if (typeof V27 !== 'undefined') V27.types = V27.types.concat(V36M1A.types);
  if (typeof V231_CATS !== 'undefined') { V231_CATS.milestone = 'system'; V231_CATS.gates = 'system'; }

  /* ---------- 设置页 ---------- */
  if (typeof V34B2_PAGES !== 'undefined') {
    V34B2_PAGES.splice(1, 0, ['milestone', 'set_milestone', '<svg viewBox="0 0 16 16"><path d="M2 13h12M4 10V6M8 10V3M12 10V8" stroke="currentColor" stroke-width="1.4"/></svg>']);
  }
  var v36m1aBuildOld = v34b2BuildPage;
  v34b2BuildPage = function (body, page) {
    if (page === 'milestone' && typeof v34b2Group === 'function') {
      var h = {}; V34B2.handlers = h;
      h.milestone = function () { AppWindows.open('milestone'); };
      h.gates = function () { AppWindows.open('gates'); };
      h.sign = function (v) { V36M1A.s.signed = v; v36m1aSave(); };
      return [v34b2Group(_t('set_milestone'), [
        '<div class="v34b2-card v34b2-row" data-search="build"><div class="v34b2-row-text"><b>' + v36m1aEsc(v36m1aT('v36m1a_build')) + '</b><span>36.0.0-build.32a-milestone.1a+1</span></div><b class="v34b2-value">M1a</b></div>',
        v34b2Link('milestone', _t('app_milestone'), _t('v36m1a_link_milestone_d')),
        v34b2Link('gates', _t('app_gates'), _t('v36m1a_link_gates_d')),
        v34b2Switch('sign', _t('v36m1a_signoff'), _t('v36m1a_signoff_d'), V36M1A.s.signed)
      ])];
    }
    return v36m1aBuildOld.call(this, body, page);
  };

  /* ---------- 诊断与命令面板 ---------- */
  var v36m1aChecksOld = v34bChecks;
  v34bChecks = function () {
    return v36m1aChecksOld().concat([
      ['v36m1a_c_milestone', typeof v36m1aRender === 'function'],
      ['v36m1a_c_gates', typeof v36m1aRenderGates === 'function']
    ]);
  };
  var v36m1aCmdsOld = v27Commands;
  v27Commands = function () {
    return v36m1aCmdsOld().concat([
      { id: 'app:milestone', group: 'apps', label: _t('app_milestone'), mark: 'M' },
      { id: 'app:gates', group: 'apps', label: _t('app_gates'), mark: '✓' }
    ]);
  };

  document.addEventListener('langchange', function () {
    $$('.app-window').forEach(function (win) {
      if (V36M1A.types.indexOf(win.dataset.type) >= 0) AppWindows._renderContent(win, win.dataset.type, {});
    });
  });
