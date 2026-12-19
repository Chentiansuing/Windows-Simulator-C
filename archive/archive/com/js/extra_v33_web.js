  /* ============================================================
     v33.0 — More like original, act like real
     桌面/任务栏 Windows 11 右键菜单、最大化按钮悬停贴靠布局
     ============================================================ */
  var V33 = { menu: null, hideTimer: 0, snapTimer: 0, locked: false };

  function v33Esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function v33Menu() {
    if (V33.menu) return V33.menu;
    V33.menu = document.createElement('div');
    V33.menu.id = 'v33ContextMenu';
    V33.menu.className = 'v33-menu';
    V33.menu.innerHTML = '<div class="v33-menu-inner"></div>';
    document.body.appendChild(V33.menu);
    V33.menu.addEventListener('click', function (e) {
      var b = e.target.closest('[data-cmd]');
      if (!b) return;
      v33Run(b.dataset.cmd);
      v33CloseMenu();
    });
    V33.menu.addEventListener('mouseenter', function () { clearTimeout(V33.hideTimer); });
    V33.menu.addEventListener('mouseleave', v33ScheduleHide);
    return V33.menu;
  }
  function v33Sub(label, items) {
    return '<div class="v33-sub-wrap"><button type="button" class="v33-item">' + v33Esc(label) + '<span>›</span></button>' +
      '<div class="v33-sub">' + items.map(function (it) {
        return '<button type="button" class="v33-item" data-cmd="' + it[0] + '">' + v33Esc(it[1]) + '</button>';
      }).join('') + '</div></div>';
  }
  function v33OpenMenu(x, y, html) {
    var m = v33Menu();
    clearTimeout(V33.hideTimer);
    m.querySelector('.v33-menu-inner').innerHTML = html;
    m.classList.add('open');
    var r = m.getBoundingClientRect();
    m.style.left = Math.max(8, Math.min(x, window.innerWidth - r.width - 8)) + 'px';
    m.style.top = Math.max(8, Math.min(y, window.innerHeight - r.height - 8)) + 'px';
  }
  function v33CloseMenu() { if (V33.menu) V33.menu.classList.remove('open'); }
  function v33ScheduleHide() { clearTimeout(V33.hideTimer); V33.hideTimer = setTimeout(v33CloseMenu, 260); }

  function v33DesktopMenu() {
    return '<div class="v33-menu-title">' + v33Esc(_t('v33_desktop')) + '</div>' +
      v33Sub(_t('v33_view'), [['view-large', _t('v33_large')], ['view-medium', _t('v33_medium')], ['view-small', _t('v33_small')]]) +
      v33Sub(_t('v33_sort'), [['sort-name', _t('v33_name')], ['sort-type', _t('v33_type')], ['sort-size', _t('v33_size')]]) +
      v33Sub(_t('v33_new'), [['new-folder', _t('v33_folder')], ['new-text', _t('v33_text')]]) +
      '<div class="v33-sep"></div>' +
      '<button type="button" class="v33-item" data-cmd="refresh">' + v33Esc(_t('v33_refresh')) + '</button>' +
      '<button type="button" class="v33-item" data-cmd="settings">' + v33Esc(_t('v33_display_settings')) + '</button>' +
      '<button type="button" class="v33-item" data-cmd="settings">' + v33Esc(_t('set_personal')) + '</button>';
  }
  function v33TaskbarMenu() {
    return '<div class="v33-menu-title">' + v33Esc(_t('v33_taskbar')) + '</div>' +
      '<button type="button" class="v33-item" data-cmd="settings">' + v33Esc(_t('v33_taskbar_settings')) + '</button>' +
      '<button type="button" class="v33-item" data-cmd="taskmgr">' + v33Esc(_t('app_taskmgr')) + '</button>' +
      '<div class="v33-sep"></div>' +
      '<button type="button" class="v33-item" data-cmd="lock">' + v33Esc(V33.locked ? _t('v33_unlock') : _t('v33_lock')) + '</button>' +
      '<button type="button" class="v33-item" data-cmd="desktop">' + v33Esc(_t('v33_show_desktop')) + '</button>';
  }

  function v33Run(cmd) {
    if (cmd.indexOf('view-') === 0) {
      var icons = $('#deskIcons');
      if (icons) icons.dataset.size = cmd.slice(5);
      toast(_t('set_saved')); return;
    }
    if (cmd.indexOf('sort-') === 0) {
      var box = $('#deskIcons');
      if (box) {
        var items = Array.prototype.slice.call(box.querySelectorAll('.dicon'));
        items.sort(function (a, b) {
          var an = a.textContent.trim(), bn = b.textContent.trim();
          return cmd === 'sort-size' ? an.length - bn.length : an.localeCompare(bn);
        });
        items.forEach(function (it) { box.appendChild(it); });
      }
      toast(_t('set_saved')); return;
    }
    if (cmd === 'new-folder' || cmd === 'new-text') {
      var host = $('#deskIcons');
      if (!host) return;
      var d = document.createElement('div');
      d.className = 'dicon v33-new-item';
      d.innerHTML = '<span class="v33-new-ic">' + (cmd === 'new-folder' ? 'F' : 'T') + '</span>' +
        '<span>' + v33Esc(_t(cmd === 'new-folder' ? 'v33_folder' : 'v33_text')) + '</span>';
      host.appendChild(d);
      toast(_t('set_saved')); return;
    }
    if (cmd === 'refresh') {
      var desk = $('#deskIcons');
      if (desk) { desk.classList.remove('v33-refresh'); void desk.offsetWidth; desk.classList.add('v33-refresh'); }
      toast(_t('v33_refreshed')); return;
    }
    if (cmd === 'settings') {
      AppWindows.open('settings');
      if (typeof openSettingsPage === 'function') openSettingsPage('personal');
      return;
    }
    if (cmd === 'taskmgr') { AppWindows.open('taskmgr'); return; }
    if (cmd === 'desktop') { go('desktop'); return; }
    if (cmd === 'lock') { V33.locked = !V33.locked; document.body.classList.toggle('v33-locked', V33.locked); toast(_t('set_saved')); }
  }

  /* 桌面与任务栏右键 */
  document.addEventListener('contextmenu', function (e) {
    if (e.target.closest('.app-window, .start-menu, .quick-panel, .notif-center, .widgets-panel')) return;
    var tb = e.target.closest('.taskbar');
    if (tb) {
      e.preventDefault(); v33OpenMenu(e.clientX, e.clientY, v33TaskbarMenu()); return;
    }
    if (e.target.closest('#s-desktop')) {
      e.preventDefault(); v33OpenMenu(e.clientX, e.clientY, v33DesktopMenu());
    }
  });
  document.addEventListener('click', function (e) {
    if (!e.target.closest('#v33ContextMenu')) v33CloseMenu();
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') v33CloseMenu(); });

  /* 最大化按钮：悬停显示贴靠布局，点击真正最大化 */
  document.addEventListener('mouseover', function (e) {
    var b = e.target.closest('.win-btn.max');
    if (!b) return;
    clearTimeout(V33.snapTimer);
    V33.snapTimer = setTimeout(function () {
      var win = b.closest('.app-window');
      if (win && typeof AppWindows._showSnapPicker === 'function') AppWindows._showSnapPicker(win.dataset.id, b);
    }, 320);
  }, true);
  document.addEventListener('mouseout', function (e) {
    if (!e.target.closest('.win-btn.max')) return;
    clearTimeout(V33.snapTimer); v33ScheduleHide();
    var sp = $('#snapPicker'); if (sp) sp.addEventListener('mouseenter', function () { clearTimeout(V33.hideTimer); });
  }, true);
  document.addEventListener('click', function (e) {
    var b = e.target.closest('.win-btn.max');
    if (!b) return;
    e.preventDefault(); e.stopPropagation();
    var win = b.closest('.app-window');
    clearTimeout(V33.snapTimer);
    var sp = $('#snapPicker'); if (sp) sp.classList.remove('open');
    if (win && typeof AppWindows.toggleMax === 'function') AppWindows.toggleMax(win.dataset.id);
  }, true);

  /* 命令面板 */
  var v33CommandsOld = v27Commands;
  v27Commands = function () {
    return v33CommandsOld().concat([
      { id: 'act:desktop_menu', group: 'actions', label: _t('act_desktop_menu'), mark: '▦' },
      { id: 'act:taskbar_menu', group: 'actions', label: _t('act_taskbar_menu'), mark: '▤' }
    ]);
  };
  var v33RunOld = v27RunCommand;
  v27RunCommand = function (id) {
    if (id === 'act:desktop_menu' || id === 'act:taskbar_menu') {
      v33OpenMenu(Math.min(360, window.innerWidth - 230), Math.min(240, window.innerHeight - 320),
        id === 'act:desktop_menu' ? v33DesktopMenu() : v33TaskbarMenu());
      return;
    }
    return v33RunOld(id);
  };

  document.addEventListener('langchange', function () { v33CloseMenu(); _apply(); });
