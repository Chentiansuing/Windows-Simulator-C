  /* ============================================================
     Windows Simulator Tester 26310.6012
     Reliability & Security Update — Repair Center
     ============================================================ */
  var VTESTER6012 = {
    version: '36.0.26310.6012',
    types: ['repairhub'],
    key: 'win11_tester6012_state'
  };
  var V6012 = { checks: [], badStore: [], last: 0, applied: 0 };

  function v6012T(k, arg) {
    var v = _t(k) || k;
    return arg == null ? v : String(v).replace('{n}', String(arg));
  }
  function v6012Esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function v6012SafeParse(raw, fallback) {
    try {
      var v = JSON.parse(raw);
      return v == null ? fallback : v;
    } catch (e) { return fallback; }
  }
  function v6012Load() {
    var s = v6012SafeParse(localStorage.getItem(VTESTER6012.key) || '{}', {});
    if (s && typeof s === 'object') {
      V6012.last = Number(s.last) || 0;
      V6012.applied = Number(s.applied) || 0;
    }
  }
  function v6012Save() {
    try {
      localStorage.setItem(VTESTER6012.key, JSON.stringify({ last: V6012.last, applied: V6012.applied }));
    } catch (e) {}
  }
  function v6012Download(data, name) {
    try {
      var url = URL.createObjectURL(new Blob([data], { type: 'application/json;charset=utf-8' }));
      var a = document.createElement('a'); a.href = url; a.download = name;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
    } catch (e) {}
  }
  function v6012Toast(msg) { if (typeof toast === 'function') { try { toast(msg); } catch (e) {} } }
  function v6012Head(title, sub, extra) {
    return '<div class="v29-head"><div><h2>' + v6012Esc(title) + '</h2><p>' + v6012Esc(sub) +
      '</p></div>' + (extra || '') + '</div>';
  }
  function v6012Chip(text, cls) {
    return '<span class="v6012-chip' + (cls ? ' ' + cls : '') + '">' + v6012Esc(text) + '</span>';
  }
  function v6012Time(ts) {
    if (!ts) return v6012T('r6_never');
    try { return new Date(ts).toLocaleString(); } catch (e) { return String(ts); }
  }

  /* ---------- 1. Live security / stability audit ---------- */
  function v6012Audit() {
    var checks = [];
    function add(key, ok, detail) {
      checks.push({ key: key, ok: !!ok, detail: String(detail == null ? '' : detail) });
    }

    var safeWatch = typeof t4123SafeEval === 'function' && String(t4123SafeEval).indexOf('eval(') < 0;
    add('r6_c_watch', safeWatch, safeWatch ? v6012T('r6_eval_ok') : v6012T('r6_eval_blocked'));

    var links = document.querySelectorAll('a[target="_blank"]');
    var badRel = 0, badHref = 0;
    Array.prototype.forEach.call(links, function (a) {
      var rel = String(a.getAttribute('rel') || '');
      if (rel.indexOf('noopener') < 0 || rel.indexOf('noreferrer') < 0) badRel++;
      var href = String(a.getAttribute('href') || '');
      if (href && !/^(https?:|mailto:|blob:|#)/i.test(href)) badHref++;
    });
    add('r6_c_link', badRel === 0, v6012T('r6_links', badRel));
    add('r6_c_scheme', badHref === 0, v6012T('r6_href_bad', badHref));

    var safeUrl = typeof v3105SafeHref === 'function' && typeof vDevSafeHref === 'function';
    add('r6_c_url', safeUrl, safeUrl ? v6012T('r6_href_ok') : v6012T('r6_href_bad', 1));

    var frames = document.querySelectorAll('iframe');
    var noSandbox = 0;
    Array.prototype.forEach.call(frames, function (f) { if (!f.hasAttribute('sandbox')) noSandbox++; });
    add('r6_c_frame', noSandbox === 0, v6012T('r6_iframes', noSandbox));

    var bad = [];
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (!k || !/^(win11_|windows11_)/.test(k)) continue;
        var raw = localStorage.getItem(k) || '';
        if (!raw || (raw.charAt(0) !== '{' && raw.charAt(0) !== '[')) continue;
        if (v6012SafeParse(raw, null) === null) bad.push(k);
      }
    } catch (e) {}
    V6012.badStore = bad;
    add('r6_c_storage', bad.length === 0, v6012T('r6_storage_bad', bad.length));

    V6012.checks = checks;
    V6012.last = Date.now();
    v6012Save();
    return checks;
  }

  function v6012Apply() {
    var fixed = 0;
    Array.prototype.forEach.call(document.querySelectorAll('a[target="_blank"]'), function (a) {
      var parts = String(a.getAttribute('rel') || '').split(/\s+/);
      var rel = [];
      for (var i = 0; i < parts.length; i++) { if (parts[i] && rel.indexOf(parts[i]) < 0) rel.push(parts[i]); }
      if (rel.indexOf('noopener') < 0) { rel.push('noopener'); fixed++; }
      if (rel.indexOf('noreferrer') < 0) { rel.push('noreferrer'); fixed++; }
      a.setAttribute('rel', rel.join(' '));
      var href = String(a.getAttribute('href') || '');
      if (href && !/^(https?:|mailto:|blob:|#)/i.test(href)) { a.setAttribute('href', '#'); fixed++; }
    });
    Array.prototype.forEach.call(document.querySelectorAll('iframe'), function (f) {
      if (!f.hasAttribute('sandbox')) { f.setAttribute('sandbox', 'allow-scripts'); fixed++; }
    });
    Array.prototype.forEach.call(V6012.badStore || [], function (k) {
      try {
        var old = localStorage.getItem(k) || '';
        localStorage.setItem(k, old.charAt(0) === '[' ? '[]' : '{}');
        fixed++;
      } catch (e) {}
    });
    V6012.applied += fixed;
    v6012Save();
    v6012Audit();
    return fixed;
  }

  /* ---------- 2. Repair Center window ---------- */
  function v6012Render(body) {
    body.className = 'v29-app tester6012-app';
    var checks = v6012Audit();
    var pass = checks.filter(function (c) { return c.ok; }).length;
    var fail = checks.length - pass;
    var rows = checks.map(function (c) {
      return '<div class="v6012-row"><div><b data-i18n="' + c.key + '_t">' + v6012Esc(v6012T(c.key + '_t')) +
        '</b><div class="v6012-detail">' + v6012Esc(c.detail) + '</div></div><span class="v6012-state ' +
        (c.ok ? 'ok' : 'bad') + '">' + v6012Esc(v6012T(c.ok ? 'r6_pass' : 'r6_fail')) + '</span></div>';
    }).join('');
    var changes = ['r6_change1', 'r6_change2', 'r6_change3', 'r6_change4', 'r6_change5'].map(function (k) {
      return '<li data-i18n="' + k + '">' + v6012Esc(v6012T(k)) + '</li>';
    }).join('');

    body.innerHTML = v6012Head(v6012T('c6_app_repair'), v6012T('r6_sub'),
      v6012Chip(v6012T('r6_chip'), 'green') + v6012Chip(v6012T('r6_last') + ': ' + v6012Time(V6012.last))) +
      '<div class="v6012-stats">' +
      '<div class="v6012-stat"><b>' + pass + '</b><span>' + v6012Esc(v6012T('r6_pass')) + '</span></div>' +
      '<div class="v6012-stat"><b>' + fail + '</b><span>' + v6012Esc(v6012T('r6_fail')) + '</span></div>' +
      '<div class="v6012-stat"><b>' + V6012.applied + '</b><span>' + v6012Esc(v6012T('r6_fixed')) + '</span></div>' +
      '</div>' +
      '<div class="v6012-tools">' +
      '<button class="v6012-btn primary" id="r6Run">' + v6012Esc(v6012T('r6_run')) + '</button>' +
      '<button class="v6012-btn" id="r6Fix">' + v6012Esc(v6012T('r6_fix')) + '</button>' +
      '<button class="v6012-btn" id="r6Export">' + v6012Esc(v6012T('r6_export')) + '</button>' +
      '</div>' +
      '<div class="v6012-grid">' +
      '<div class="v6012-panel wide"><h3>' + v6012Esc(v6012T('r6_checks')) + '</h3><div class="v6012-list">' + rows + '</div></div>' +
      '<div class="v6012-panel"><h3>' + v6012Esc(v6012T('r6_changes')) + '</h3><ul class="v6012-changes">' + changes + '</ul></div>' +
      '<div class="v6012-panel"><h3>' + v6012Esc(v6012T('r6_report')) + '</h3>' +
      '<div class="v6012-row"><span>' + v6012Esc(v6012T('r6_storage_keys')) + '</span><b>' + localStorage.length + '</b></div>' +
      '<div class="v6012-row"><span>' + v6012Esc(v6012T('r6_storage_bad', V6012.badStore.length)) + '</span><b>' + V6012.badStore.length + '</b></div>' +
      '<div class="v6012-note">' + v6012Esc(v6012T('r6_note')) + '</div></div>' +
      '</div>';

    var rerender = function () {
      if (body.isConnected) AppWindows._renderContent(body.closest('.app-window'), 'repairhub');
    };
    body.querySelector('#r6Run').onclick = function () { v6012Audit(); rerender(); v6012Toast(v6012T('r6_clean')); };
    body.querySelector('#r6Fix').onclick = function () {
      var n = v6012Apply(); rerender();
      v6012Toast(v6012T(n ? 'r6_fix_done' : 'r6_fix_none', n));
    };
    body.querySelector('#r6Export').onclick = function () {
      var report = {
        version: VTESTER6012.version,
        generatedAt: new Date().toISOString(),
        appliedFixes: V6012.applied,
        storageKeys: localStorage.length,
        checks: V6012.checks
      };
      v6012Download(JSON.stringify(report, null, 2), 'tester-6012-security-report.json');
      v6012Toast(v6012T('r6_export_done'));
    };
  }

  /* ---------- 3. Shell registration ---------- */
  var v6012RenderOld = AppWindows._renderContent;
  AppWindows._renderContent = function (win, type, opts) {
    if (type === 'repairhub') return v6012Render(win.querySelector('.win-body'));
    return v6012RenderOld.call(this, win, type, opts);
  };
  var v6012TitleOld = AppWindows._defaultTitle;
  AppWindows._defaultTitle = function (type) {
    if (type === 'repairhub') return v6012T('c6_app_repair');
    return v6012TitleOld.call(this, type);
  };
  var v6012IconOld = AppWindows._defaultIcon;
  AppWindows._defaultIcon = function (type) {
    if (type === 'repairhub') {
      return '<svg viewBox="0 0 24 24"><rect x="2.2" y="2.2" width="19.6" height="19.6" rx="5.4" fill="#0f9d58"/>' +
        '<path d="M12 5l6 2.5v5c0 4-2.6 6.2-6 7.5-3.4-1.3-6-3.5-6-7.5v-5L12 5z" fill="none" stroke="#fff" stroke-width="1.5"/>' +
        '<path d="M9 12l2 2 4-4" fill="none" stroke="#fff" stroke-width="1.6"/></svg>';
    }
    return v6012IconOld.call(this, type);
  };
  if (typeof V27 !== 'undefined') V27.types = V27.types.concat(VTESTER6012.types);
  if (typeof V231_CATS !== 'undefined') V231_CATS.repairhub = 'system';
  if (typeof V34B2_PAGES !== 'undefined') {
    V34B2_PAGES.splice(1, 0, ['tester6012', 'set_tester6012',
      '<svg viewBox="0 0 16 16"><path d="M8 1.7l5 2v4.1c0 3.1-2 4.9-5 5.9-3-1-5-2.8-5-5.9V3.7l5-2z" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M5.7 8l1.6 1.6 3-3" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>']);
  }
  var v6012BuildOld = v34b2BuildPage;
  v34b2BuildPage = function (body, page) {
    if (page === 'tester6012' && typeof v34b2Group === 'function') {
      var h = {}; V34B2.handlers = h;
      h.r6 = function () { AppWindows.open('repairhub'); };
      return [v34b2Group(v6012T('set_tester6012'), [
        v34b2Link('r6', v6012T('c6_app_repair'), v6012T('c6_repair_link_d'))
      ])];
    }
    return v6012BuildOld.call(this, body, page);
  };
  var v6012ChecksOld = v34bChecks;
  v34bChecks = function () {
    return v6012ChecksOld().concat([
      ['r6_diag_watch', typeof t4123SafeEval === 'function' && String(t4123SafeEval).indexOf('eval(') < 0],
      ['r6_diag_href', typeof v3105SafeHref === 'function' && typeof vDevSafeHref === 'function'],
      ['r6_diag_storage', (V6012.badStore || []).length === 0],
      ['r6_diag_hub', typeof v6012Render === 'function' && V6012.checks.length === 6]
    ]);
  };
  var v6012CmdsOld = v27Commands;
  v27Commands = function () {
    return v6012CmdsOld().concat([
      { id: 'app:repairhub', group: 'apps', label: v6012T('c6_app_repair'), mark: 'R6' }
    ]);
  };
  document.addEventListener('langchange', function () {
    $$('.app-window').forEach(function (win) {
      if (win.dataset.type === 'repairhub') AppWindows._renderContent(win, 'repairhub');
    });
  });

  v6012Load();
  v6012Audit();
  v6012Apply();
  window.__simulator6012 = {
    version: VTESTER6012.version,
    audit: v6012Audit,
    apply: v6012Apply,
    state: V6012
  };
