  /* ============================================================
     v25.0 引擎：20 DAYS ANNIVERSARY
     纪念绶带 / 桌面横幅 / 通知入口 / 里程碑回顾 / 轻量彩带
     不新增应用、不新增常驻定时器，沿用 24.0 的性能约束
     ============================================================ */
  var V25 = {
    seenKey: 'win11_v25_anniv_seen',
    colors: ['#ffd666', '#0067c0', '#d99a18', '#8bd4ff', '#ffffff']
  };

  function v25T(k, ctx) { return _t(k, ctx); }

  function v25Seen() {
    try { return sessionStorage.getItem(V25.seenKey) === '1'; } catch (e) { return false; }
  }
  function v25MarkSeen() {
    try { sessionStorage.setItem(V25.seenKey, '1'); } catch (e) {}
  }

  function v25BuildUI() {
    // 欢迎页纪念绶带
    var sub = $('.welcome__sub');
    if (sub && !$('#v25Ribbon')) {
      sub.insertAdjacentHTML('afterend',
        '<div class="v25-ribbon" id="v25Ribbon"><i></i>' +
        '<span data-i18n="v25_ribbon">20 DAYS ANNIVERSARY</span>' +
        '<em data-i18n="v25_ribbon_sub">2026.11.15 — 11.29</em></div>');
    }

    // 版本徽章纪念样式
    var badge = $('#versionBadge');
    if (badge) badge.classList.add('v25-anniv');

    // 桌面顶部横幅
    if (!$('#v25Banner')) {
      document.body.insertAdjacentHTML('beforeend',
        '<div class="v25-banner" id="v25Banner">' +
          '<span class="v25-badge" data-i18n="v25_badge">20</span>' +
          '<div class="v25-copy"><b data-i18n="v25_banner_title">20 DAYS ANNIVERSARY</b>' +
          '<span data-i18n="v25_banner_sub">20 天持续更新 · 25.0 纪念版</span></div>' +
          '<button type="button" id="v25BannerOpen" data-i18n="v25_banner_open">查看纪念</button>' +
          '<button type="button" class="v25-close" id="v25BannerClose" title="关闭">×</button>' +
        '</div>');
    }

    // 通知中心常驻入口（不属于 .nc-notif，清除全部后仍可打开）
    var ncBody = $('#notifCenter .nc-body');
    if (ncBody && !$('#v25NcOpen')) {
      var link = document.createElement('button');
      link.type = 'button';
      link.id = 'v25NcOpen';
      link.className = 'v25-nc-link';
      link.innerHTML = '<span class="v25-nc-ic">20</span>' +
        '<span class="v25-nc-txt"><b data-i18n="v25_notif_title">20 DAYS ANNIVERSARY</b>' +
        '<span data-i18n="v25_notif_body">回顾 20 天、25.0 与五种语言</span></span>' +
        '<span class="v25-nc-go">›</span>';
      ncBody.insertBefore(link, ncBody.firstChild.nextSibling || null);
    }

    // 里程碑回顾弹层
    if (!$('#v25Overlay')) {
      document.body.insertAdjacentHTML('beforeend',
        '<div class="v8-overlay v25-overlay" id="v25Overlay">' +
          '<div class="v25-card">' +
            '<div class="v25-confetti" id="v25Confetti" aria-hidden="true"></div>' +
            '<div class="v25-mark">20</div>' +
            '<h2 class="v25-title" data-i18n="v25_overlay_title">20 DAYS ANNIVERSARY</h2>' +
            '<p class="v25-sub" data-i18n="v25_overlay_sub">Windows 11 安装模拟器 · 25.0</p>' +
            '<div class="v25-stats">' +
              '<div class="v25-stat"><b data-i18n="v25_stat_days">20</b><span data-i18n="v25_stat_days_l">天持续更新</span></div>' +
              '<div class="v25-stat"><b data-i18n="v25_stat_ver">25.0</b><span data-i18n="v25_stat_ver_l">当前版本</span></div>' +
              '<div class="v25-stat"><b data-i18n="v25_stat_langs">5</b><span data-i18n="v25_stat_langs_l">支持语言</span></div>' +
            '</div>' +
            '<p class="v25-desc" data-i18n="v25_overlay_desc">从 20.0 到 25.0，从系统工具到性能与体验优化。感谢一路同行。</p>' +
            '<div class="v25-actions">' +
              '<button class="btn" type="button" id="v25OverlayMore" data-i18n="v25_overlay_more">查看新功能</button>' +
              '<button class="btn primary" type="button" id="v25OverlayClose" data-i18n="v25_overlay_close">完成</button>' +
            '</div>' +
          '</div>' +
        '</div>');
    }
  }

  function v25ClearConfetti() {
    var host = $('#v25Confetti');
    if (host) host.innerHTML = '';
  }
  function v25Confetti() {
    var host = $('#v25Confetti');
    if (!host) return;
    v25ClearConfetti();
    var still = (typeof v14IsStill === 'function' && v14IsStill()) ||
      (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    if (still) return;
    var pieces = [];
    for (var i = 0; i < 18; i++) {
      var x = Math.round((i % 6 - 2.5) * 34 + (i % 2 ? 12 : -8));
      var delay = (i * 0.11).toFixed(2);
      var rotate = 360 + (i % 5) * 180;
      pieces.push('<i style="left:' + (4 + (i * 11) % 92) + '%;' +
        'background:' + V25.colors[i % V25.colors.length] + ';' +
        'animation-delay:' + delay + 's;' +
        '--v25-x:' + x + 'px;--v25-r:' + rotate + 'deg;"></i>');
    }
    host.innerHTML = pieces.join('');
  }

  function v25OpenOverlay(first) {
    var el = $('#v25Overlay');
    if (!el) return;
    v25Confetti();
    el.classList.add('open');
    if (first) v25MarkSeen();
  }
  function v25CloseOverlay() {
    var el = $('#v25Overlay');
    if (el) el.classList.remove('open');
    v25ClearConfetti();
  }
  function v25HideBanner() {
    var b = $('#v25Banner');
    if (b) b.classList.remove('show');
  }
  function v25OnDesktop() {
    var b = $('#v25Banner');
    if (!b) return;
    b.classList.add('show');
    later(v25HideBanner, 9000);
    if (!v25Seen()) v25OpenOverlay(true);
  }

  /* 包裹 go：桌面进入时触发纪念内容，离开时收起横幅与弹层。
     函数声明已被提升，此处保存原引用后再赋值，避免递归。 */
  var v25BaseGo = go;
  go = function (id) {
    var desk = $('#s-desktop');
    var wasDesktop = !!(desk && desk.classList.contains('active'));
    v25BaseGo(id);
    var isDesktop = !!(desk && desk.classList.contains('active'));
    if (isDesktop && !wasDesktop) v25OnDesktop();
    else if (!isDesktop) { v25HideBanner(); v25CloseOverlay(); }
  };

  (function v25Init() {
    v25BuildUI();

    var bannerOpen = $('#v25BannerOpen');
    if (bannerOpen) bannerOpen.addEventListener('click', function () { v25OpenOverlay(false); });
    var bannerClose = $('#v25BannerClose');
    if (bannerClose) bannerClose.addEventListener('click', v25HideBanner);

    var ncOpen = $('#v25NcOpen');
    if (ncOpen) ncOpen.addEventListener('click', function (e) {
      e.stopPropagation();
      closeNotif();
      v25OpenOverlay(false);
    });

    var close = $('#v25OverlayClose');
    if (close) close.addEventListener('click', v25CloseOverlay);
    var more = $('#v25OverlayMore');
    if (more) more.addEventListener('click', function () {
      v25CloseOverlay();
      go('whatsnew');
    });
    var overlay = $('#v25Overlay');
    if (overlay) overlay.addEventListener('click', function (e) {
      if (e.target === overlay) v25CloseOverlay();
    });
    document.addEventListener('keydown', function (e) {
      var el = $('#v25Overlay');
      if (el && el.classList.contains('open') && e.key === 'Escape') {
        e.preventDefault(); e.stopPropagation(); v25CloseOverlay();
      }
    }, true);

    document.addEventListener('langchange', function () { _apply(); });
    _apply();
  })();
