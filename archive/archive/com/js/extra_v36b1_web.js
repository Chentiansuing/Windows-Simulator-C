  /* ============================================================
     36.0 Beta 1 — public beta
     Beta center + feedback + known issues + channels
     ============================================================ */
  var V36B1 = {
    version: '36.0.0-beta.1-1',
    build: 'B1',
    types: ['betacenter', 'feedback', 'knownissues', 'channels'],
    key: 'win11_v36b1_state'
  };
  function v36b1Default() {
    return {
      channel: 'beta',
      signed: false,
      includeDiagnostics: true,
      feedback: [
        { id: 'fb1', cat: 'feature', title: 'Video trim export', body: 'Keep the in/out trim flow in the Beta build.', votes: 12, status: 'triaged' },
        { id: 'fb2', cat: 'ui', title: 'Unified corners', body: 'The 70a visual refresh looks consistent.', votes: 8, status: 'new' }
      ]
    };
  }
  V36B1.s = v36b1Default();
  try {
    var _v36b1 = JSON.parse(localStorage.getItem(V36B1.key) || '{}');
    if (_v36b1 && typeof _v36b1 === 'object') {
      ['channel', 'signed', 'includeDiagnostics', 'feedback'].forEach(function (k) {
        if (typeof _v36b1[k] !== 'undefined') V36B1.s[k] = _v36b1[k];
      });
    }
  } catch (e) {}
  function v36b1Save() { try { localStorage.setItem(V36B1.key, JSON.stringify(V36B1.s)); } catch (e) {} }
  function v36b1Esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function v36b1T(k) { return _t(k) || k; }
  function v36b1Head(title, sub, extra) {
    return '<div class="v29-head"><div><h2>' + v36b1Esc(title) + '</h2><p>' + v36b1Esc(sub) + '</p></div>' + (extra || '') + '</div>';
  }
  function v36b1Uid(p) { return p + Date.now() + Math.floor(Math.random() * 999); }

  /* ---------- Beta Center ---------- */
  function v36b1RenderCenter(body) {
    if (!body) return;
    body.className = 'v29-app v36b1-app';
    body.innerHTML = v36b1Head(v36b1T('app_betacenter'), v36b1T('v36b1_center_sub'), '<span class="v36b1-chip">BETA 1</span>') +
      '<div class="v36b1-hero"><div><span>' + v36b1Esc(v36b1T('v36b1_channel')) + '</span><b>36.0 Beta 1</b>' +
      '<p>' + v36b1Esc(v36b1T('v36b1_hero_d')) + '</p></div><button data-b="feedback">' + v36b1Esc(v36b1T('v36b1_send_feedback')) + '</button></div>' +
      '<div class="v36b1-cards">' +
        '<button class="v36b1-card" data-b="feedback"><b>' + v36b1Esc(v36b1T('app_feedback')) + '</b><span>' + V36B1.s.feedback.length + '</span></button>' +
        '<button class="v36b1-card" data-b="issues"><b>' + v36b1Esc(v36b1T('app_knownissues')) + '</b><span>4</span></button>' +
        '<button class="v36b1-card" data-b="channels"><b>' + v36b1Esc(v36b1T('app_channels')) + '</b><span>' + v36b1Esc(V36B1.s.channel) + '</span></button>' +
      '</div>' +
      '<div class="v36b1-sign' + (V36B1.s.signed ? ' on' : '') + '"><div><b>' + v36b1Esc(v36b1T('v36b1_signoff')) + '</b><p>' + v36b1Esc(v36b1T(V36B1.s.signed ? 'v36b1_signed_d' : 'v36b1_unsigned_d')) + '</p></div>' +
      '<button data-b="sign">' + v36b1Esc(v36b1T(V36B1.s.signed ? 'v36b1_undo' : 'v36b1_sign')) + '</button></div>';
    body.querySelectorAll('[data-b]').forEach(function (b) {
      b.onclick = function () {
        if (b.dataset.b === 'sign') { V36B1.s.signed = !V36B1.s.signed; v36b1Save(); v36b1RenderCenter(body); return; }
        AppWindows.open(b.dataset.b);
      };
    });
  }

  /* ---------- Feedback Hub ---------- */
  var V36B1_CATS = ['bug', 'feature', 'ui', 'other'];
  function v36b1RenderFeedback(body) {
    if (!body) return;
    body.className = 'v29-app v36b1-feedback';
    body.innerHTML = v36b1Head(v36b1T('app_feedback'), v36b1T('v36b1_feedback_sub'), '<span class="v36b1-chip">' + V36B1.s.feedback.length + '</span>') +
      '<div class="v36b1-form"><select id="v36b1Cat">' + V36B1_CATS.map(function (c) { return '<option value="' + c + '">' + v36b1Esc(v36b1T('v36b1_cat_' + c)) + '</option>'; }).join('') + '</select>' +
      '<input id="v36b1Title" placeholder="' + v36b1Esc(v36b1T('v36b1_fb_title')) + '">' +
      '<textarea id="v36b1Body" placeholder="' + v36b1Esc(v36b1T('v36b1_fb_body')) + '"></textarea>' +
      '<button data-f="submit">' + v36b1Esc(v36b1T('v36b1_submit')) + '</button></div>' +
      '<div class="v36b1-list">' + V36B1.s.feedback.map(function (f) {
        return '<article class="v36b1-fb"><div><b>' + v36b1Esc(f.title) + '</b><small>' + v36b1Esc(v36b1T('v36b1_cat_' + f.cat)) + ' · ' + v36b1Esc(v36b1T('v36b1_' + f.status)) + '</small><p>' + v36b1Esc(f.body) + '</p></div>' +
          '<button data-vote="' + f.id + '">▲ ' + f.votes + '</button></article>';
      }).join('') + '</div>';
    body.querySelector('[data-f="submit"]').onclick = function () {
      var title = body.querySelector('#v36b1Title').value.trim();
      var text = body.querySelector('#v36b1Body').value.trim();
      if (!title) { toast(v36b1T('v36b1_fb_title')); return; }
      V36B1.s.feedback.unshift({ id: v36b1Uid('fb-'), cat: body.querySelector('#v36b1Cat').value, title: title, body: text, votes: 1, status: 'new' });
      v36b1Save(); v36b1RenderFeedback(body); toast(v36b1T('v36b1_submitted'));
    };
    body.querySelectorAll('[data-vote]').forEach(function (b) {
      b.onclick = function () {
        var f = V36B1.s.feedback.filter(function (x) { return x.id === b.dataset.vote; })[0];
        if (f) { f.votes++; v36b1Save(); v36b1RenderFeedback(body); }
      };
    });
  }

  /* ---------- Known Issues ---------- */
  var V36B1_ISSUES = [
    ['v36b1_i1', 'v36b1_i1_d', 'high'], ['v36b1_i2', 'v36b1_i2_d', 'medium'],
    ['v36b1_i3', 'v36b1_i3_d', 'medium'], ['v36b1_i4', 'v36b1_i4_d', 'low']
  ];
  function v36b1RenderIssues(body) {
    if (!body) return;
    body.className = 'v29-app v36b1-issues';
    body.innerHTML = v36b1Head(v36b1T('app_knownissues'), v36b1T('v36b1_issues_sub'), '<span class="v36b1-chip">4</span>') +
      '<div class="v36b1-issues">' + V36B1_ISSUES.map(function (x) {
        return '<article class="v36b1-issue ' + x[2] + '"><b>' + v36b1Esc(v36b1T(x[0])) + '</b><p>' + v36b1Esc(v36b1T(x[1])) + '</p><em>' + v36b1Esc(v36b1T('v36b1_' + x[2])) + '</em></article>';
      }).join('') + '</div>';
  }

  /* ---------- Channels ---------- */
  var V36B1_CHANNELS = ['releasepreview', 'beta', 'dev'];
  function v36b1RenderChannels(body) {
    if (!body) return;
    body.className = 'v29-app v36b1-channels';
    body.innerHTML = v36b1Head(v36b1T('app_channels'), v36b1T('v36b1_channels_sub'), '<span class="v36b1-chip">' + v36b1Esc(V36B1.s.channel) + '</span>') +
      '<div class="v36b1-channels">' + V36B1_CHANNELS.map(function (c) {
        return '<button class="v36b1-channel' + (V36B1.s.channel === c ? ' on' : '') + '" data-ch="' + c + '"><b>' + v36b1Esc(v36b1T('v36b1_ch_' + c)) + '</b><span>' + v36b1Esc(v36b1T('v36b1_ch_' + c + '_d')) + '</span></button>';
      }).join('') + '</div>' +
      '<label class="v36b1-set"><span>' + v36b1Esc(v36b1T('v36b1_diag')) + '</span><input type="checkbox" id="v36b1Diag" ' + (V36B1.s.includeDiagnostics ? 'checked' : '') + '></label>';
    body.querySelectorAll('[data-ch]').forEach(function (b) {
      b.onclick = function () { V36B1.s.channel = b.dataset.ch; v36b1Save(); v36b1RenderChannels(body); toast(v36b1T('v36b1_channel_saved')); };
    });
    body.querySelector('#v36b1Diag').onchange = function () { V36B1.s.includeDiagnostics = this.checked; v36b1Save(); };
  }

  /* ---------- 注册 ---------- */
  var v36b1RenderOld = AppWindows._renderContent;
  AppWindows._renderContent = function (win, type, opts) {
    if (type === 'betacenter') return v36b1RenderCenter(win.querySelector('.win-body'));
    if (type === 'feedback') return v36b1RenderFeedback(win.querySelector('.win-body'));
    if (type === 'knownissues') return v36b1RenderIssues(win.querySelector('.win-body'));
    if (type === 'channels') return v36b1RenderChannels(win.querySelector('.win-body'));
    return v36b1RenderOld.call(this, win, type, opts);
  };
  var v36b1TitleOld = AppWindows._defaultTitle;
  AppWindows._defaultTitle = function (type) {
    if (type === 'betacenter') return v36b1T('app_betacenter');
    if (type === 'feedback') return v36b1T('app_feedback');
    if (type === 'knownissues') return v36b1T('app_knownissues');
    if (type === 'channels') return v36b1T('app_channels');
    return v36b1TitleOld.call(this, type);
  };
  var v36b1IconOld = AppWindows._defaultIcon;
  AppWindows._defaultIcon = function (type) {
    if (V36B1.types.indexOf(type) >= 0) {
      var map = { betacenter: ['#0067c0', 'B1'], feedback: ['#0f9d58', 'FB'], knownissues: ['#c2410c', '!'], channels: ['#8b5cf6', 'CH'] };
      var d = map[type];
      return '<svg viewBox="0 0 24 24"><rect x="2.2" y="2.2" width="19.6" height="19.6" rx="5.4" fill="' + d[0] + '"/><text x="12" y="16" text-anchor="middle" font-size="8" font-weight="700" fill="#fff">' + d[1] + '</text></svg>';
    }
    return v36b1IconOld.call(this, type);
  };
  if (typeof V27 !== 'undefined') V27.types = V27.types.concat(V36B1.types);
  if (typeof V231_CATS !== 'undefined') V36B1.types.forEach(function (t) { V231_CATS[t] = 'system'; });

  /* ---------- 设置页 ---------- */
  if (typeof V34B2_PAGES !== 'undefined') {
    V34B2_PAGES.splice(1, 0, ['beta', 'set_beta', '<svg viewBox="0 0 16 16"><path d="M8 2a6 6 0 1 0 0 12 6 6 0 0 0 0-12Z" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M8 5v6" stroke="currentColor" stroke-width="1.2"/></svg>']);
  }
  var v36b1BuildOld = v34b2BuildPage;
  v34b2BuildPage = function (body, page) {
    if (page === 'beta' && typeof v34b2Group === 'function') {
      var h = {}; V34B2.handlers = h;
      h.center = function () { AppWindows.open('betacenter'); };
      h.feedback = function () { AppWindows.open('feedback'); };
      h.issues = function () { AppWindows.open('knownissues'); };
      h.channels = function () { AppWindows.open('channels'); };
      h.sign = function (v) { V36B1.s.signed = v; v36b1Save(); };
      return [v34b2Group(_t('set_beta'), [
        '<div class="v34b2-card v34b2-row" data-search="build"><div class="v34b2-row-text"><b>' + v36b1Esc(v36b1T('v36b1_build')) + '</b><span>36.0.0-beta.1-1</span></div><b class="v34b2-value">B1</b></div>',
        v34b2Link('center', _t('app_betacenter'), _t('v36b1_link_center_d')),
        v34b2Link('feedback', _t('app_feedback'), _t('v36b1_link_feedback_d')),
        v34b2Link('issues', _t('app_knownissues'), _t('v36b1_link_issues_d')),
        v34b2Link('channels', _t('app_channels'), _t('v36b1_link_channels_d')),
        v34b2Switch('sign', _t('v36b1_signoff'), _t('v36b1_signoff_d'), V36B1.s.signed)
      ])];
    }
    return v36b1BuildOld.call(this, body, page);
  };

  /* ---------- 诊断与命令面板 ---------- */
  var v36b1ChecksOld = v34bChecks;
  v34bChecks = function () {
    return v36b1ChecksOld().concat([
      ['v36b1_c_center', typeof v36b1RenderCenter === 'function'],
      ['v36b1_c_feedback', Array.isArray(V36B1.s.feedback)],
      ['v36b1_c_channels', V36B1_CHANNELS.indexOf(V36B1.s.channel) >= 0]
    ]);
  };
  var v36b1CmdsOld = v27Commands;
  v27Commands = function () {
    return v36b1CmdsOld().concat(V36B1.types.map(function (t) {
      return { id: 'app:' + t, group: 'apps', label: _t('app_' + t), mark: t === 'betacenter' ? 'B1' : t === 'feedback' ? 'FB' : t === 'knownissues' ? '!' : 'CH' };
    }));
  };

  document.addEventListener('langchange', function () {
    $$('.app-window').forEach(function (win) {
      if (V36B1.types.indexOf(win.dataset.type) >= 0) AppWindows._renderContent(win, win.dataset.type, {});
    });
  });
