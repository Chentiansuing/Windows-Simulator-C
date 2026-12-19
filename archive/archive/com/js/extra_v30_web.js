  /* ============================================================
     v30.0 — Codename "A plan to become original Windows 11"
     原版全宽任务栏由 06_script + 26/30 CSS 控制；
     本引擎补齐四个标志性系统应用与命令面板入口。
     ============================================================ */
  var V30 = { types: ['xbox', 'gamebar', 'quickassist', 'wintools'] };

  function v30Esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  /* ---------- Xbox ---------- */
  function v30RenderXbox(body) {
    var games = [
      ['Forza Horizon 5', '#107c10', 'F'], ['Microsoft Flight Simulator', '#0078d4', 'M'],
      ['Minecraft', '#0f7b3f', 'M'], ['Halo Infinite', '#c42b1c', 'H'],
      ['Sea of Thieves', '#5c2d91', 'S'], ['Forza Motorsport', '#8a5600', 'R']
    ];
    body.className = 'v29-app v30-xbox';
    body.innerHTML =
      '<div class="v29-head"><div><h2 data-i18n="app_xbox">' + v30Esc(_t('app_xbox')) + '</h2>' +
        '<p data-i18n="v30_xbox_sub">' + v30Esc(_t('v30_xbox_sub')) + '</p></div>' +
        '<button type="button" class="btn primary" id="v30XboxPlay" data-i18n="v30_xbox_play">' + v30Esc(_t('v30_xbox_play')) + '</button></div>' +
      '<div class="v30-home-card"><div><b data-i18n="v30_xbox_home">主页</b>' +
        '<span data-i18n="v30_xbox_home_d">继续你的游戏进度，或浏览库的下一部分。</span></div>' +
        '<span class="v30-xbox-badge">GAME PASS</span></div>' +
      '<div class="v30-section"><b data-i18n="v30_xbox_library">' + v30Esc(_t('v30_xbox_library')) + '</b>' +
        '<div class="v30-game-grid">' + games.map(function (g, i) {
          return '<div class="v30-game"><div class="v30-game-art" style="background:' + g[1] + '">' + g[2] + '</div>' +
            '<b>' + v30Esc(g[0]) + '</b>' +
            '<button type="button" class="btn" data-game="' + i + '" data-i18n="v30_xbox_open">' + v30Esc(_t('v30_xbox_open')) + '</button></div>';
        }).join('') + '</div></div>';
    body.innerHTML += '<div class="v30-xbox-player" id="v30XboxPlayer" hidden><div class="v30-player-art">▶</div>' +
      '<b data-i18n="v30_xbox_playing">' + v30Esc(_t('v30_xbox_playing')) + '</b>' +
      '<button type="button" class="btn" id="v30XboxStop" data-i18n="v30_xbox_stop">' + v30Esc(_t('v30_xbox_stop')) + '</button></div>';
    var player = body.querySelector('#v30XboxPlayer');
    function show(name) {
      player.hidden = false;
      player.querySelector('b').textContent = name + ' · ' + _t('v30_xbox_playing');
    }
    body.onclick = function (e) {
      var g = e.target.closest('[data-game]');
      if (g) {
        var nameEl = g.closest('.v30-game').querySelector('b');
        show(nameEl ? nameEl.textContent : _t('app_xbox'));
        return;
      }
      if (e.target.closest('#v30XboxPlay')) show('Forza Horizon 5');
      if (e.target.closest('#v30XboxStop')) player.hidden = true;
    };
  }

  /* ---------- 游戏栏 ---------- */
  function v30RenderGameBar(body) {
    body.className = 'v29-app v30-gamebar';
    body.innerHTML =
      '<div class="v29-head"><div><h2 data-i18n="app_gamebar">' + v30Esc(_t('app_gamebar')) + '</h2>' +
        '<p data-i18n="v30_gb_sub">' + v30Esc(_t('v30_gb_sub')) + '</p></div><span class="v29-live">LIVE</span></div>' +
      '<div class="v30-gb-stats">' +
        [['v30_gb_fps', '60 FPS'], ['v30_gb_cpu', '24%'], ['v30_gb_gpu', '41%'], ['v30_gb_ram', '8.2 GB']].map(function (s) {
          return '<div><span data-i18n="' + s[0] + '">' + v30Esc(_t(s[0])) + '</span><b>' + s[1] + '</b></div>';
        }).join('') +
      '</div>' +
      '<div class="v30-section"><b data-i18n="v30_gb_capture">' + v30Esc(_t('v30_gb_capture')) + '</b>' +
        '<div class="v30-gb-actions">' +
          '<button type="button" class="btn" data-gb="shot" data-i18n="v30_gb_shot">' + v30Esc(_t('v30_gb_shot')) + '</button>' +
          '<button type="button" class="btn" data-gb="record" data-i18n="v30_gb_record">' + v30Esc(_t('v30_gb_record')) + '</button>' +
          '<button type="button" class="btn" data-gb="mic" data-i18n="v30_gb_mic">' + v30Esc(_t('v30_gb_mic')) + '</button>' +
        '</div></div>' +
      '<div class="v30-gb-log" id="v30GbLog"></div>';
    body.onclick = function (e) {
      var b = e.target.closest('[data-gb]');
      if (!b) return;
      var key = { shot: 'v30_gb_shot_done', record: 'v30_gb_record_done', mic: 'v30_gb_mic_done' }[b.dataset.gb];
      var log = body.querySelector('#v30GbLog');
      var line = document.createElement('div');
      line.textContent = '• ' + _t(key);
      log.insertBefore(line, log.firstChild);
      while (log.children.length > 6) log.removeChild(log.lastChild);
    };
  }

  /* ---------- 快速助手 ---------- */
  function v30RenderQuickAssist(body) {
    body.className = 'v29-app v30-quickassist';
    body.innerHTML =
      '<div class="v29-head"><div><h2 data-i18n="app_quickassist">' + v30Esc(_t('app_quickassist')) + '</h2>' +
        '<p data-i18n="v30_qa_sub">' + v30Esc(_t('v30_qa_sub')) + '</p></div></div>' +
      '<div class="v30-qa-roles">' +
        '<button type="button" class="v30-qa-role on" data-qa-role="get">' + v30Esc(_t('v30_qa_get')) + '</button>' +
        '<button type="button" class="v30-qa-role" data-qa-role="give">' + v30Esc(_t('v30_qa_give')) + '</button>' +
      '</div>' +
      '<div class="v30-qa-panel" id="v30QaPanel"></div>';
    function render(role) {
      var panel = body.querySelector('#v30QaPanel');
      panel.innerHTML = role === 'get'
        ? '<b>' + v30Esc(_t('v30_qa_get')) + '</b><span>' + v30Esc(_t('v30_qa_get_d')) + '</span>' +
          '<div class="v30-code">482 916</div><button type="button" class="btn primary" data-qa-act="request">' + v30Esc(_t('v30_qa_request')) + '</button>'
        : '<b>' + v30Esc(_t('v30_qa_give')) + '</b><span>' + v30Esc(_t('v30_qa_give_d')) + '</span>' +
          '<input id="v30QaCode" inputmode="numeric" placeholder="' + v30Esc(_t('v30_qa_ph')) + '">' +
          '<button type="button" class="btn primary" data-qa-act="connect">' + v30Esc(_t('v30_qa_connect')) + '</button>';
      body.querySelectorAll('[data-qa-role]').forEach(function (b) { b.classList.toggle('on', b.dataset.qaRole === role); });
    }
    body.onclick = function (e) {
      var role = e.target.closest('[data-qa-role]');
      if (role) { render(role.dataset.qaRole); return; }
      var act = e.target.closest('[data-qa-act]');
      if (act) toast(_t(act.dataset.qaAct === 'connect' ? 'v30_qa_connecting' : 'v30_qa_requested'));
    };
    render('get');
  }

  /* ---------- Windows 工具 ---------- */
  function v30RenderWinTools(body) {
    var tools = [
      ['devmgr', 'app_devmgr'], ['diskmgmt', 'app_diskmgmt'],
      ['regedit', 'app_regedit'], ['services', 'app_services'],
      ['eventviewer', 'app_eventviewer'], ['taskmgr', 'app_taskmgr'],
      ['wt', 'app_wt'], ['restore', 'app_restore'],
      ['security', 'app_security'], ['cmd', 'app_terminal']
    ];
    body.className = 'v29-app v30-wintools';
    body.innerHTML =
      '<div class="v29-head"><div><h2 data-i18n="app_wintools">' + v30Esc(_t('app_wintools')) + '</h2>' +
        '<p data-i18n="v30_wt_sub">' + v30Esc(_t('v30_wt_sub')) + '</p></div></div>' +
      '<div class="v30-tools">' + tools.map(function (t) {
        return '<button type="button" class="v30-tool" data-tool="' + t[0] + '">' +
          '<span class="v30-tool-ic">' + v30Esc(t[0].slice(0, 2).toUpperCase()) + '</span>' +
          '<span data-i18n="' + t[1] + '">' + v30Esc(_t(t[1])) + '</span><b>›</b></button>';
      }).join('') + '</div>';
    body.onclick = function (e) {
      var b = e.target.closest('[data-tool]');
      if (b) AppWindows.open(b.dataset.tool);
    };
  }

  /* ---------- 接入 ---------- */
  var v30RenderOld = AppWindows._renderContent;
  AppWindows._renderContent = function (win, type, opts) {
    var body = win.querySelector('.win-body');
    if (type === 'xbox') return v30RenderXbox(body);
    if (type === 'gamebar') return v30RenderGameBar(body);
    if (type === 'quickassist') return v30RenderQuickAssist(body);
    if (type === 'wintools') return v30RenderWinTools(body);
    return v30RenderOld.call(this, win, type, opts);
  };
  var v30TitleOld = AppWindows._defaultTitle;
  AppWindows._defaultTitle = function (type) {
    var map = {
      xbox: _t('app_xbox'), gamebar: _t('app_gamebar'),
      quickassist: _t('app_quickassist'), wintools: _t('app_wintools')
    };
    return map[type] || v30TitleOld.call(this, type);
  };
  var v30IconOld = AppWindows._defaultIcon;
  AppWindows._defaultIcon = function (type) {
    var ic = {
      xbox: '<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="6" fill="#107c10"/><path d="M4 12c3-4 5-4 8 0" stroke="#fff" stroke-width="1.2" fill="none"/></svg>',
      gamebar: '<svg viewBox="0 0 16 16"><rect x="1.5" y="3" width="13" height="10" rx="2" fill="#5c2d91"/><path d="M4 8h2M5 7v2M10 7.5h2" stroke="#fff" stroke-width="1.2"/></svg>',
      quickassist: '<svg viewBox="0 0 16 16"><path d="M8 2v12M2 8h12" stroke="#0078d4" stroke-width="1.5" stroke-linecap="round"/><circle cx="8" cy="8" r="5.5" fill="none" stroke="#0078d4" stroke-width="1.2"/></svg>',
      wintools: '<svg viewBox="0 0 16 16"><rect x="2" y="2" width="5" height="5" fill="#0067c0"/><rect x="9" y="2" width="5" height="5" fill="#0067c0"/><rect x="2" y="9" width="5" height="5" fill="#0067c0"/><rect x="9" y="9" width="5" height="5" fill="#0067c0"/></svg>'
    };
    return ic[type] || v30IconOld.call(this, type);
  };
  if (typeof V231_CATS !== 'undefined') {
    V231_CATS.xbox = 'creative';
    V231_CATS.gamebar = 'creative';
    V231_CATS.quickassist = 'tools';
    V231_CATS.wintools = 'system';
  }

  /* 命令面板 */
  var v30CommandsOld = v27Commands;
  v27Commands = function () {
    return v30CommandsOld().concat([
      { id: 'app:xbox', group: 'apps', label: _t('app_xbox'), mark: 'X' },
      { id: 'app:gamebar', group: 'apps', label: _t('app_gamebar'), mark: 'G' },
      { id: 'app:quickassist', group: 'apps', label: _t('app_quickassist'), mark: '+' },
      { id: 'app:wintools', group: 'apps', label: _t('app_wintools'), mark: 'W' },
      { id: 'act:wintools', group: 'actions', label: _t('v30_act_tools'), mark: '▦' }
    ]);
  };
  var v30RunOld = v27RunCommand;
  v27RunCommand = function (id) {
    if (id === 'act:wintools') { AppWindows.open('wintools'); return; }
    return v30RunOld(id);
  };

  document.addEventListener('langchange', function () {
    $$('.app-window').forEach(function (win) {
      if (V30.types.indexOf(win.dataset.type) >= 0) {
        AppWindows._renderContent(win, win.dataset.type, {});
      }
    });
    _apply();
  });
