  /* ============================================================
     v31.0 — Windows 11 Restoration Complete
     Bloom 壁纸已由 27_v31.css 接管；本引擎补齐运行对话框与 Win 键操作。
     ============================================================ */
  var V31 = { types: ['run'] };

  function v31Esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  var V31_COMMANDS = [
    ['notepad', 'app_notepad', 'notepad'], ['calc', 'app_calc', 'calc'],
    ['explorer', 'app_explorer', 'explorer'], ['settings', 'app_settings', 'settings'],
    ['cmd', 'app_terminal', 'cmd'], ['wt', 'app_wt', 'wt'],
    ['taskmgr', 'app_taskmgr', 'taskmgr'], ['control', 'app_wintools', 'wintools'],
    ['msconfig', 'app_wintools', 'wintools'], ['msinfo32', 'app_sysmon', 'sysmon'],
    ['dxdiag', 'app_devmgr', 'devmgr'], ['cleanmgr', 'app_diskmgmt', 'diskmgmt'],
    ['store', 'app_store', 'store'], ['photos', 'app_photos', 'photos'],
    ['weather', 'app_weather', 'weather'], ['xbox', 'app_xbox', 'xbox'],
    ['gamebar', 'app_gamebar', 'gamebar'], ['clipboard', 'app_clipvault', 'clipvault'],
    ['magnify', 'app_colorstudio', 'colorstudio'], ['services', 'app_services', 'services']
  ];

  function v31RunCommand(cmd, win) {
    var hit = null;
    V31_COMMANDS.forEach(function (c) { if (c[0] === cmd || _t(c[1]).toLowerCase() === cmd) hit = c; });
    if (!hit) { toast(_t('v31_run_not_found')); return; }
    AppWindows.open(hit[2]);
    if (win) AppWindows.close(win.dataset.id);
  }

  /* ---------- 运行对话框 ---------- */
  function v31RenderRun(body, win) {
    body.className = 'v31-run';
    body.innerHTML =
      '<h2 data-i18n="app_run">' + v31Esc(_t('app_run')) + '</h2>' +
      '<p data-i18n="v31_run_sub">' + v31Esc(_t('v31_run_sub')) + '</p>' +
      '<div class="v31-run-row"><input id="v31RunInput" autocomplete="off" spellcheck="false" placeholder="' + v31Esc(_t('v31_run_ph')) + '">' +
        '<button type="button" class="btn primary" id="v31RunGo" data-i18n="v31_run_go">' + v31Esc(_t('v31_run_go')) + '</button></div>' +
      '<div class="v31-run-list" id="v31RunList"></div>';
    var input = body.querySelector('#v31RunInput');
    var list = body.querySelector('#v31RunList');
    function render() {
      var q = (input.value || '').trim().toLowerCase();
      var items = V31_COMMANDS.filter(function (c) {
        return !q || c[0].indexOf(q) >= 0 || _t(c[1]).toLowerCase().indexOf(q) >= 0;
      }).slice(0, 10);
      list.innerHTML = items.length ? items.map(function (c, i) {
        return '<button type="button" class="v31-run-item' + (i === 0 ? ' on' : '') + '" data-run="' + c[0] + '">' +
          '<span>' + v31Esc(c[0]) + '</span><kbd>' + v31Esc(_t(c[1])) + '</kbd></button>';
      }).join('') : '<div class="v28-empty" data-i18n="v31_run_empty">' + v31Esc(_t('v31_run_empty')) + '</div>';
    }
    input.addEventListener('input', render);
    input.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter') return;
      e.preventDefault();
      var first = list.querySelector('[data-run]');
      if (first) v31RunCommand(first.dataset.run, win);
      else if (input.value.trim()) v31RunCommand(input.value.trim(), win);
    });
    body.querySelector('#v31RunGo').onclick = function () {
      var first = list.querySelector('[data-run]');
      v31RunCommand(first ? first.dataset.run : (input.value || '').trim(), win);
    };
    body.onclick = function (e) {
      var b = e.target.closest('[data-run]');
      if (b) v31RunCommand(b.dataset.run, win);
    };
    render();
    input.focus();
  }

  /* ---------- 接入 ---------- */
  var v31RenderOld = AppWindows._renderContent;
  AppWindows._renderContent = function (win, type, opts) {
    if (type === 'run') return v31RenderRun(win.querySelector('.win-body'), win);
    return v31RenderOld.call(this, win, type, opts);
  };
  var v31TitleOld = AppWindows._defaultTitle;
  AppWindows._defaultTitle = function (type) {
    return type === 'run' ? _t('app_run') : v31TitleOld.call(this, type);
  };
  var v31IconOld = AppWindows._defaultIcon;
  AppWindows._defaultIcon = function (type) {
    if (type === 'run') return '<svg viewBox="0 0 16 16"><rect x="1.5" y="2.5" width="13" height="11" rx="2" fill="#f3f4f6" stroke="#0067c0"/><path d="M4 7l2 1-2 1M8 9.5h4" stroke="#0067c0" stroke-width="1.2" fill="none"/></svg>';
    return v31IconOld.call(this, type);
  };
  if (typeof V231_CATS !== 'undefined') V231_CATS.run = 'system';

  /* ---------- Win 键（或 Ctrl+Alt）快捷操作 ---------- */
  document.addEventListener('keydown', function (e) {
    var winKey = e.metaKey || (e.ctrlKey && e.altKey);
    if (!winKey || e.shiftKey) return;
    var k = String(e.key || '').toLowerCase();
    var map = {
      e: 'explorer', i: 'settings', r: 'run', v: 'clipvault',
      g: 'gamebar', x: 'wintools', s: 'search'
    };
    if (k === 'd') {
      e.preventDefault(); closeStart(); closeNotif(); closeQuick(); closeWidgets(); go('desktop'); return;
    }
    if (k === 'a') {
      e.preventDefault(); closeNotif(); var qs = $('#qsBtn'); if (qs) qs.click(); return;
    }
    if (k === 'n') {
      e.preventDefault(); closeQuick(); var nb = $('#notifBtn'); if (nb) nb.click(); return;
    }
    if (k === 'w') {
      e.preventDefault(); toggleWidgets(); return;
    }
    if (k === 's') {
      e.preventDefault(); if (typeof openStartSearch === 'function') openStartSearch(); return;
    }
    if (map[k]) {
      e.preventDefault(); AppWindows.open(map[k]);
    }
  }, true);

  (function v31HelpRow() {
    var list = $('#helpOverlay .help-list');
    if (!list || $('#v31HelpRow')) return;
    var row = document.createElement('div');
    row.className = 'help-row';
    row.id = 'v31HelpRow';
    row.innerHTML = '<kbd>Win</kbd><span data-i18n="v31_help_win">' + v31Esc(_t('v31_help_win')) + '</span>';
    list.appendChild(row);
    _apply();
  })();

  /* ---------- 命令面板 ---------- */
  var v31CommandsOld = v27Commands;
  v27Commands = function () {
    return v31CommandsOld().concat([
      { id: 'app:run', group: 'apps', label: _t('app_run'), mark: '⊞' },
      { id: 'act:run', group: 'actions', label: _t('v31_act_run'), mark: '▶' }
    ]);
  };
  var v31RunOld = v27RunCommand;
  v27RunCommand = function (id) {
    if (id === 'act:run') { AppWindows.open('run'); return; }
    return v31RunOld(id);
  };

  document.addEventListener('langchange', function () {
    $$('.app-window').forEach(function (win) {
      if (V31.types.indexOf(win.dataset.type) >= 0) AppWindows._renderContent(win, win.dataset.type, {});
    });
    _apply();
  });
