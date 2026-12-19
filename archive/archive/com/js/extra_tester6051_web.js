  /* ============================================================
     Windows Simulator Tester 26310.6051
     Important & Extensive Fixes — Fix Verification Panel
     ============================================================ */
  var VTESTER6051 = {
    version: '36.0.26310.6051',
    types: ['fixverify'],
    key: 'win11_tester6051_state'
  };
  var V6051 = { checks: [], last: 0 };

  function v6051T(k, arg) {
    var v = _t(k) || k;
    return arg == null ? v : String(v).replace('{n}', String(arg));
  }
  function v6051Esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function v6051Source(fn) {
    try { return typeof fn === 'function' ? String(fn) : ''; } catch (e) { return ''; }
  }
  function v6051Load() {
    try {
      var s = JSON.parse(localStorage.getItem(VTESTER6051.key) || '{}');
      if (s && typeof s === 'object') V6051.last = Number(s.last) || 0;
    } catch (e) {}
  }
  function v6051Save() {
    try { localStorage.setItem(VTESTER6051.key, JSON.stringify({ last: V6051.last })); } catch (e) {}
  }

  /* ---------- The eight fixes shipped in 6051 ----------
     通过读取渲染函数的运行时源码文本做自检：所有 extra_*.js 在同一作用域，
     这些函数均为具名顶层函数，可安全访问。 */
  function v6051CheckStatus() {
    var all = {};
    function src(name, fn) { try { all[name] = typeof fn === 'function' ? String(fn) : ''; } catch (e) { all[name] = ''; } }
    src('snip', typeof vDevRenderSnip === 'function' ? vDevRenderSnip : null);
    src('files', typeof vDevRenderFiles === 'function' ? vDevRenderFiles : null);
    src('b64', typeof vDevRenderBase64 === 'function' ? vDevRenderBase64 : null);
    src('fetch', typeof w2FetchJson === 'function' ? w2FetchJson : null);
    src('city', typeof w2LoadCity === 'function' ? w2LoadCity : null);
    src('tick', typeof i2Tick === 'function' ? i2Tick : null);
    src('save', typeof v5647Save === 'function' ? v5647Save : null);
    var fileSrc = all.files + all.b64;
    var errCount = (fileSrc.match(/onerror/g) || []).length;
    var sim5647 = window.__simulator5647 || {};
    var fix = sim5647.fix6051 || {};
    return [
      { id: 'f1', ok: /\.stop\(\)/.test(all.snip) && /setTimeout/.test(all.snip) && /onerror/.test(all.snip), detail: v6051T('f6051_1_d') },
      { id: 'f2', ok: errCount >= 2, detail: v6051T('f6051_2_d', errCount) },
      { id: 'f3', ok: /AbortController/.test(all.fetch) && /abort\(\)/.test(all.fetch), detail: v6051T('f6051_3_d') },
      { id: 'f4', ok: /Math\.min\(/.test(all.city) && /Array\.isArray/.test(all.city), detail: v6051T('f6051_4_d') },
      { id: 'f5', ok: /clearInterval/.test(all.tick) && /win-body/.test(all.tick), detail: v6051T('f6051_5_d') },
      { id: 'f6', ok: fix.chatMsgLimit === 200 && fix.chatSessionLimit === 30 && /splice\(/.test(fix.srcTrim || ''), detail: v6051T('f6051_6_d') },
      { id: 'f7', ok: !!fix.sendReplyTargetGuard && !!sim5647.actions && typeof sim5647.actions.copilot === 'function', detail: v6051T('f6051_7_d') },
      { id: 'f8', ok: /Array\.isArray/.test(fix.srcClean || '') && /\.filter\(/.test(fix.srcClean || ''), detail: v6051T('f6051_8_d') }
    ];
  }

  function v6051Render(body) {
    if (!body) return;
    body.className = 'v29-app tester6051-app';
    var checks = v6051CheckStatus();
    var passed = checks.filter(function (c) { return c.ok; }).length;
    body.innerHTML =
      '<div class="v6051-head"><div><h2>' + v6051Esc(v6051T('app_fixverify')) + '</h2>' +
      '<p>' + v6051Esc(v6051T('fix_verify_sub')) + '</p></div>' +
      '<span class="v6051-chip">6051</span></div>' +
      '<div class="v6051-stats">' +
      '<div class="v6051-stat"><b>' + passed + '/' + checks.length + '</b><span>' + v6051Esc(v6051T('fix_pass')) + '</span></div>' +
      '<div class="v6051-stat"><b>' + (checks.length - passed) + '</b><span>' + v6051Esc(v6051T('fix_action')) + '</span></div>' +
      '<div class="v6051-stat"><b>' + VTESTER6051.version + '</b><span>' + v6051Esc(v6051T('fix_build')) + '</span></div></div>' +
      '<div class="v6051-tools"><button class="v6051-btn primary" id="v6051Rerun">' + v6051Esc(v6051T('fix_rerun')) + '</button>' +
      '<button class="v6051-btn" id="v6051Export">' + v6051Esc(v6051T('fix_export')) + '</button></div>' +
      '<div class="v6051-grid">' + checks.map(function (c) {
        return '<div class="v6051-panel"><div class="v6051-check"><b>' + v6051Esc(v6051T('f6051_' + c.id)) + '</b>' +
          '<span class="v6051-badge ' + (c.ok ? 'ok' : 'bad') + '">' + v6051Esc(v6051T(c.ok ? 'fix_ok' : 'fix_fail')) + '</span></div>' +
          '<p>' + v6051Esc(c.detail) + '</p></div>';
      }).join('') + '</div>' +
      '<div class="v6051-note">' + v6051Esc(v6051T('fix_note')) + '</div>';
    var rerun = body.querySelector('#v6051Rerun');
    if (rerun) rerun.onclick = function () { v6051Render(body); v6051Toast(v6051T('fix_rerun_done')); };
    var exp = body.querySelector('#v6051Export');
    if (exp) exp.onclick = function () {
      var report = { version: VTESTER6051.version, checkedAt: new Date().toISOString(),
                     checks: v6051CheckStatus().map(function (c) { return { id: c.id, ok: c.ok }; }) };
      v6051Download(JSON.stringify(report, null, 2), 'tester-6051-fix-report.json');
      v6051Toast(v6051T('fix_export_done'));
    };
  }
  function v6051Download(data, name) {
    try {
      var url = URL.createObjectURL(new Blob([data], { type: 'application/json;charset=utf-8' }));
      var a = document.createElement('a'); a.href = url; a.download = name;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
    } catch (e) {}
  }
  function v6051Toast(msg) { if (typeof toast === 'function') { try { toast(msg); } catch (e) {} } }

  /* ---------- App window / Settings / Diagnostics / Commands ---------- */
  if (typeof AppWindows !== 'undefined') {
    var v6051RenderOld = AppWindows._renderContent;
    AppWindows._renderContent = function (win, type, opts) {
      if (type === 'fixverify') return v6051Render(win.querySelector('.win-body'));
      return v6051RenderOld.call(this, win, type, opts);
    };
    var v6051TitleOld = AppWindows._defaultTitle;
    AppWindows._defaultTitle = function (type) {
      if (type === 'fixverify') return v6051T('app_fixverify');
      return v6051TitleOld.call(this, type);
    };
    var v6051IconOld = AppWindows._defaultIcon;
    AppWindows._defaultIcon = function (type) {
      if (type === 'fixverify') {
        return '<svg viewBox="0 0 24 24"><rect x="2.2" y="2.2" width="19.6" height="19.6" rx="5.4" fill="#7c3aed"/>' +
          '<path d="M12 4v16M4 12h16" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/></svg>';
      }
      return v6051IconOld.call(this, type);
    };
  }
  if (typeof V27 !== 'undefined') V27.types = V27.types.concat(VTESTER6051.types);
  if (typeof V231_CATS !== 'undefined') V231_CATS.fixverify = 'system';
  if (typeof V34B2_PAGES !== 'undefined') {
    V34B2_PAGES.splice(1, 0, ['tester6051', 'set_tester6051',
      '<svg viewBox="0 0 16 16"><path d="M8 1.7l5 2v4.1c0 3.1-2 4.9-5 5.9-3-1-5-2.8-5-5.9V3.7l5-2z" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M5.7 8l1.6 1.6 3-3" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>']);
  }
  var v6051BuildOld = v34b2BuildPage;
  v34b2BuildPage = function (body, page) {
    if (page === 'tester6051' && typeof v34b2Group === 'function') {
      var h = {}; V34B2.handlers = h;
      h.fv = function () { AppWindows.open('fixverify'); };
      return [v34b2Group(v6051T('set_tester6051'), [
        v34b2Link('fv', v6051T('app_fixverify'), v6051T('fix_verify_link_d'))
      ])];
    }
    return v6051BuildOld.call(this, body, page);
  };
  var v6051ChecksOld = v34bChecks;
  v34bChecks = function () {
    var status = v6051CheckStatus();
    return v6051ChecksOld().concat([
      ['f6051_diag_media', status[0].ok],
      ['f6051_diag_reader', status[1].ok],
      ['f6051_diag_fetch', status[2].ok],
      ['f6051_diag_chat', status[6].ok && status[7].ok]
    ]);
  };
  var v6051CmdsOld = v27Commands;
  v27Commands = function () {
    return v6051CmdsOld().concat([
      { id: 'app:fixverify', group: 'apps', label: v6051T('app_fixverify'), mark: 'F1' }
    ]);
  };
  document.addEventListener('langchange', function () {
    $$('.app-window').forEach(function (win) {
      if (win.dataset.type === 'fixverify') AppWindows._renderContent(win, 'fixverify');
    });
  });

  v6051Load();
  window.__simulator6051 = {
    version: VTESTER6051.version,
    audit: v6051CheckStatus,
    state: V6051
  };
