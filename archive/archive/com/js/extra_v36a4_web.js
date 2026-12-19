  /* ============================================================
     36.0 Alpha 4 — 16 DAYS ANNIVERSARY
     ============================================================ */
  var V36A4 = {
    version: '36.0.0-alpha.4+1',
    build: '1',
    types: ['anniversary'],
    key: 'win11_v36a4_state'
  };
  function v36a4Default() {
    return { anniversaryOn: true, confettiOn: true, visited: false, tab: 'overview' };
  }
  V36A4.s = v36a4Default();
  try {
    var _v36a4 = JSON.parse(localStorage.getItem(V36A4.key) || '{}');
    if (_v36a4 && typeof _v36a4 === 'object') {
      ['anniversaryOn', 'confettiOn', 'visited', 'tab'].forEach(function (k) {
        if (typeof _v36a4[k] !== 'undefined') V36A4.s[k] = _v36a4[k];
      });
    }
  } catch (e) {}
  function v36a4Save() { try { localStorage.setItem(V36A4.key, JSON.stringify(V36A4.s)); } catch (e) {} }
  function v36a4Esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function v36a4T(k, vars) {
    var v = _t(k);
    if (vars) Object.keys(vars).forEach(function (x) { v = v.replace(new RegExp('\\{' + x + '\\}', 'g'), vars[x]); });
    return v36a4Esc(v);
  }
  function v36a4ApplyTheme() {
    document.body.classList.toggle('v36a4-anniversary', !!V36A4.s.anniversaryOn);
  }
  v36a4ApplyTheme();

  var V36A4_MILESTONES = [
    ['v36a4_m1', 'v36a4_m1_d'], ['v36a4_m2', 'v36a4_m2_d'], ['v36a4_m3', 'v36a4_m3_d'],
    ['v36a4_m4', 'v36a4_m4_d'], ['v36a4_m5', 'v36a4_m5_d'], ['v36a4_m6', 'v36a4_m6_d']
  ];
  var V36A4_BADGES = [
    ['16', 'v36a4_b1'], ['36', 'v36a4_b2'], ['11', 'v36a4_b3'], ['∞', 'v36a4_b4']
  ];

  function v36a4Render(body) {
    if (!body) return;
    var tab = V36A4.s.tab || 'overview';
    body.className = 'v29-app v36a4-app';
    var head =
      '<div class="v36a4-hero"><div class="v36a4-hero-top"><span class="v36a4-kicker">' + v36a4T('v36a4_kicker') + '</span><span class="v36a4-chip">α4</span></div>' +
      '<h2>16 <span>' + v36a4T('v36a4_days') + '</span></h2><p>' + v36a4T('v36a4_hero_sub') + '</p>' +
      '<div class="v36a4-stats">' +
        '<div><b>16</b><span>' + v36a4T('v36a4_days') + '</span></div>' +
        '<div><b>36</b><span>' + v36a4T('v36a4_versions') + '</span></div>' +
        '<div><b>11</b><span>' + v36a4T('v36a4_langs') + '</span></div>' +
        '<div><b>∞</b><span>' + v36a4T('v36a4_ideas') + '</span></div>' +
      '</div></div>' +
      '<div class="v36a4-tabs">' + ['overview', 'timeline', 'badges', 'share'].map(function (x) {
        return '<button data-tab="' + x + '" class="' + (tab === x ? 'on' : '') + '">' + v36a4T('v36a4_tab_' + x) + '</button>';
      }).join('') + '</div>';

    var content = '';
    if (tab === 'overview') {
      content = '<div class="v36a4-cards">' +
        '<div class="v36a4-card"><b>' + v36a4T('v36a4_hl1') + '</b><p>' + v36a4T('v36a4_hl1_d') + '</p></div>' +
        '<div class="v36a4-card"><b>' + v36a4T('v36a4_hl2') + '</b><p>' + v36a4T('v36a4_hl2_d') + '</p></div>' +
        '<div class="v36a4-card"><b>' + v36a4T('v36a4_hl3') + '</b><p>' + v36a4T('v36a4_hl3_d') + '</p></div>' +
        '<div class="v36a4-card"><b>' + v36a4T('v36a4_hl4') + '</b><p>' + v36a4T('v36a4_hl4_d') + '</p></div>' +
        '</div>';
    } else if (tab === 'timeline') {
      content = '<div class="v36a4-timeline">' + V36A4_MILESTONES.map(function (m, i) {
        return '<div class="v36a4-mile"><span>' + ('0' + (i + 1)).slice(-2) + '</span><div><b>' + v36a4T(m[0]) + '</b><p>' + v36a4T(m[1]) + '</p></div></div>';
      }).join('') + '</div>';
    } else if (tab === 'badges') {
      content = '<div class="v36a4-badges">' + V36A4_BADGES.map(function (b) {
        return '<div class="v36a4-badge"><span>' + b[0] + '</span><b>' + v36a4T(b[1]) + '</b></div>';
      }).join('') + '</div>';
    } else {
      content = '<div class="v36a4-share"><p>' + v36a4T('v36a4_share_d') + '</p><pre id="v36a4ShareText">' + v36a4Esc(v36a4T('v36a4_share_text')) + '</pre>' +
        '<div class="v36a4-share-ops"><button data-a4="copy">' + v36a4T('v36a4_copy') + '</button>' +
        '<button data-a4="confetti">' + v36a4T('v36a4_confetti') + '</button></div></div>';
    }
    body.innerHTML = head + content;

    body.querySelectorAll('[data-tab]').forEach(function (b) {
      b.onclick = function () { V36A4.s.tab = b.dataset.tab; V36A4.s.visited = true; v36a4Save(); v36a4Render(body); };
    });
    var copy = body.querySelector('[data-a4="copy"]');
    if (copy) copy.onclick = function () {
      var text = body.querySelector('#v36a4ShareText').textContent;
      try { navigator.clipboard.writeText(text); } catch (e) {}
      toast(v36a4T('v36a4_copied'));
    };
    var conf = body.querySelector('[data-a4="confetti"]');
    if (conf) conf.onclick = function () { v36a4Confetti(); };
  }

  function v36a4Confetti() {
    var host = document.getElementById('s-desktop') || document.body;
    var colors = ['#0067c0', '#8b5cf6', '#0f9d58', '#f0a500', '#e3008c'];
    for (var i = 0; i < 40; i++) {
      var p = document.createElement('i');
      p.className = 'v36a4-confetti';
      p.style.left = Math.random() * 100 + '%';
      p.style.background = colors[i % colors.length];
      p.style.animationDelay = (Math.random() * .6) + 's';
      host.appendChild(p);
      (function (node) { setTimeout(function () { node.remove(); }, 2600); })(p);
    }
  }

  /* ---------- 应用注册 ---------- */
  var v36a4RenderOld = AppWindows._renderContent;
  AppWindows._renderContent = function (win, type, opts) {
    if (type === 'anniversary') return v36a4Render(win.querySelector('.win-body'));
    return v36a4RenderOld.call(this, win, type, opts);
  };
  var v36a4TitleOld = AppWindows._defaultTitle;
  AppWindows._defaultTitle = function (type) {
    if (type === 'anniversary') return _t('app_anniversary');
    return v36a4TitleOld.call(this, type);
  };
  var v36a4IconOld = AppWindows._defaultIcon;
  AppWindows._defaultIcon = function (type) {
    if (type === 'anniversary') {
      return '<svg viewBox="0 0 24 24"><rect x="3" y="7" width="18" height="13" rx="2" fill="#8b5cf6"/><path d="M3 11h18" stroke="#fff" stroke-width="1.2"/><path d="M12 7V4M9 4h6" stroke="#f0a500" stroke-width="1.8"/></svg>';
    }
    return v36a4IconOld.call(this, type);
  };
  if (typeof V27 !== 'undefined') V27.types = V27.types.concat(V36A4.types);
  if (typeof V231_CATS !== 'undefined') V231_CATS.anniversary = 'system';

  /* ---------- 设置页 ---------- */
  if (typeof V34B2_PAGES !== 'undefined') {
    V34B2_PAGES.splice(1, 0, ['celebration', 'set_celebration', '<svg viewBox="0 0 16 16"><rect x="2.5" y="6" width="11" height="7" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M8 6V3M5.5 3h5" stroke="currentColor" stroke-width="1.2"/></svg>']);
  }
  var v36a4BuildOld = v34b2BuildPage;
  v34b2BuildPage = function (body, page) {
    if (page === 'celebration' && typeof v34b2Group === 'function') {
      var h = {}; V34B2.handlers = h;
      h.anniversary = function () { AppWindows.open('anniversary'); };
      h.theme = function (v) { V36A4.s.anniversaryOn = v; v36a4Save(); v36a4ApplyTheme(); };
      h.confetti = function (v) { V36A4.s.confettiOn = v; v36a4Save(); };
      return [v34b2Group(_t('set_celebration'), [
        v34b2Switch('theme', _t('v36a4_set_theme'), _t('v36a4_set_theme_d'), V36A4.s.anniversaryOn),
        v34b2Switch('confetti', _t('v36a4_set_confetti'), _t('v36a4_set_confetti_d'), V36A4.s.confettiOn),
        v34b2Link('anniversary', _t('app_anniversary'), _t('v36a4_link_d'))
      ])];
    }
    return v36a4BuildOld.call(this, body, page);
  };

  /* ---------- 诊断 ---------- */
  var v36a4ChecksOld = v34bChecks;
  v34bChecks = function () {
    return v36a4ChecksOld().concat([['v36a4_c', typeof v36a4Render === 'function']]);
  };

  /* ---------- 命令面板 ---------- */
  var v36a4CmdsOld = v27Commands;
  v27Commands = function () {
    return v36a4CmdsOld().concat([
      { id: 'app:anniversary', group: 'apps', label: _t('app_anniversary'), mark: '🎂' }
    ]);
  };

  /* ---------- 启动横幅与首启彩纸 ---------- */
  function v36a4InjectBanner() {
    var start = document.getElementById('startMenu');
    if (!start || start.querySelector('.v36a4-banner')) return;
    var banner = document.createElement('div');
    banner.className = 'v36a4-banner';
    banner.innerHTML = '<b>16 DAYS ANNIVERSARY</b><span>' + v36a4T('v36a4_banner_sub') + '</span>';
    banner.setAttribute('data-open', 'anniversary');
    start.insertBefore(banner, start.querySelector('.start-section'));
  }
  function v36a4Boot() {
    v36a4InjectBanner();
    if (!V36A4.s.visited && V36A4.s.confettiOn) {
      V36A4.s.visited = true; v36a4Save();
      setTimeout(v36a4Confetti, 700);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', v36a4Boot);
  else v36a4Boot();
  document.addEventListener('langchange', function () { v36a4InjectBanner(); });
