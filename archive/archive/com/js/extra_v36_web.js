  /* ============================================================
     36.0 Alpha 1 — Multitasking Foundation
     工作区管理 / 贴靠实验室 / 窗口分组
     ============================================================ */
  var V36 = {
    version: '36.0.0-alpha.1+1',
    build: '1',
    types: ['workspaces', 'snaplab', 'windowgroups'],
    key: 'win11_v36_state'
  };
  function v36Default() {
    return {
      deskNames: {},
      groups: {},
      lastPreset: 'left'
    };
  }
  V36.s = v36Default();
  try {
    var _v36 = JSON.parse(localStorage.getItem(V36.key) || '{}');
    if (_v36 && typeof _v36 === 'object') {
      if (_v36.deskNames && typeof _v36.deskNames === 'object') V36.s.deskNames = _v36.deskNames;
      if (_v36.groups && typeof _v36.groups === 'object') V36.s.groups = _v36.groups;
      if (_v36.lastPreset) V36.s.lastPreset = _v36.lastPreset;
    }
  } catch (e) {}
  function v36Save() { try { localStorage.setItem(V36.key, JSON.stringify(V36.s)); } catch (e) {} }
  function v36Esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function v36Head(title, sub, extra) {
    return '<div class="v29-head"><div><h2>' + v36Esc(title) + '</h2><p>' + v36Esc(sub) + '</p></div>' + (extra || '') + '</div>';
  }
  function v36DeskName(d, i) { return V36.s.deskNames[d.id] || _t('v36_desk', { n: i + 1 }); }
  function v36WindowsOn(id) {
    return Object.keys(state.openWindows || {}).filter(function (wid) {
      return String(state.openWindows[wid].dataset.desk || 1) === String(id);
    });
  }
  function v36WindowTitle(w) {
    var t = w.querySelector('.win-title');
    return t ? t.textContent : (AppWindows._defaultTitle(w.dataset.type) || w.dataset.type);
  }

  /* ---------- Workspaces ---------- */
  function v36RenderWorkspaces(body) {
    body.className = 'v29-app v36-workspaces';
    var desks = state.desktops || [];
    body.innerHTML = v36Head(_t('app_workspaces'), _t('v36_work_sub'),
      '<button type="button" class="v36-btn" data-act="add">' + v36Esc(_t('v36_add_desk')) + '</button>') +
      '<div class="v36-desks">' + desks.map(function (d, i) {
        var n = v36WindowsOn(d.id).length;
        return '<div class="v36-desk' + (d.id === state.currentDesk ? ' on' : '') + '" data-desk="' + d.id + '">' +
          '<div class="v36-desk-top"><b>' + v36Esc(v36DeskName(d, i)) + '</b><span>' + n + ' ' + v36Esc(_t('v36_windows')) + '</span></div>' +
          '<div class="v36-desk-act"><button data-act="switch" data-id="' + d.id + '">' + v36Esc(_t('v36_switch')) + '</button>' +
          (desks.length > 1 ? '<button data-act="close" data-id="' + d.id + '">' + v36Esc(_t('v36_close')) + '</button>' : '') + '</div>' +
          '<input data-name="' + d.id + '" value="' + v36Esc(v36DeskName(d, i)) + '" placeholder="' + v36Esc(_t('v36_rename')) + '">' +
          '</div>';
      }).join('') + '</div>' +
      '<div class="v36-section"><b>' + v36Esc(_t('v36_move_windows')) + '</b>' +
        (v36WindowsOn(state.currentDesk).map(function (wid) {
          var w = state.openWindows[wid];
          return '<div class="v36-move"><span>' + v36Esc(v36WindowTitle(w)) + '</span><select data-move="' + wid + '">' +
            desks.map(function (d, i) { return '<option value="' + d.id + '" ' + (d.id === state.currentDesk ? 'selected' : '') + '>' + v36Esc(v36DeskName(d, i)) + '</option>'; }).join('') +
            '</select><button data-act="focus" data-id="' + wid + '">' + v36Esc(_t('v36_focus')) + '</button></div>';
        }).join('') || '<div class="v36-empty">' + v36Esc(_t('v36_no_windows')) + '</div>') + '</div>';

    body.onclick = function (e) {
      var b = e.target.closest('[data-act]'); if (!b) return;
      var act = b.dataset.act;
      if (act === 'add') { createDesktop(); }
      else if (act === 'switch') { switchDesktop(Number(b.dataset.id)); }
      else if (act === 'close') { closeDesktop(Number(b.dataset.id)); }
      else if (act === 'focus') { AppWindows.focus(b.dataset.id); closeTaskView(); }
      else return;
      v36RenderWorkspaces(body);
    };
    body.onchange = function (e) {
      var t = e.target;
      if (t.dataset.name) { V36.s.deskNames[t.dataset.name] = t.value.trim(); v36Save(); return; }
      if (t.dataset.move) {
        var w = state.openWindows[t.dataset.move];
        if (w) { w.dataset.desk = t.value; AppWindows._onWindowChange(); }
        v36RenderWorkspaces(body);
      }
    };
  }

  /* ---------- Snap Lab ---------- */
  var V36_PRESETS = [
    ['left', 'v36_left'], ['right', 'v36_right'], ['tl', 'v36_tl'],
    ['tr', 'v36_tr'], ['bl', 'v36_bl'], ['br', 'v36_br']
  ];
  function v36RenderSnapLab(body) {
    body.className = 'v29-app v36-snaplab';
    body.innerHTML = v36Head(_t('app_snaplab'), _t('v36_snap_sub'), '<span class="v36-chip">' + v36Esc(V36.s.lastPreset) + '</span>') +
      '<div class="v36-presets">' + V36_PRESETS.map(function (p) {
        return '<button type="button" class="v36-preset ' + (V36.s.lastPreset === p[0] ? 'on' : '') + '" data-preset="' + p[0] + '">' +
          '<span class="v36-mini ' + p[0] + '"></span><b>' + v36Esc(_t(p[1])) + '</b></button>';
      }).join('') + '</div>' +
      '<div class="v36-snap-status">' + v36Esc(_t('v36_snap_hint')) + '</div>';
    body.onclick = function (e) {
      var b = e.target.closest('[data-preset]'); if (!b) return;
      var id = AppWindows._focusedId;
      if (!id || !state.openWindows[id]) {
        var ids = v36WindowsOn(state.currentDesk);
        id = ids[0];
      }
      if (!id) return;
      V36.s.lastPreset = b.dataset.preset;
      v36Save();
      AppWindows.snap(id, V36.s.lastPreset);
      v36RenderSnapLab(body);
    };
  }

  /* ---------- Window Groups ---------- */
  var V36_COLORS = [
    ['', 'v36_none'], ['blue', 'v36_blue'], ['green', 'v36_green'], ['purple', 'v36_purple'], ['orange', 'v36_orange']
  ];
  function v36ApplyGroups() {
    Object.keys(state.openWindows || {}).forEach(function (id) {
      var w = state.openWindows[id];
      var g = V36.s.groups[w.dataset.type] || '';
      V36_COLORS.forEach(function (c) { w.classList.remove('v36-group-' + c[0]); });
      if (g) w.classList.add('v36-group-' + g);
    });
  }
  v36ApplyGroups();
  function v36RenderGroups(body) {
    body.className = 'v29-app v36-groups';
    var ids = v36WindowsOn(state.currentDesk);
    body.innerHTML = v36Head(_t('app_windowgroups'), _t('v36_group_sub')) +
      '<div class="v36-rows">' + (ids.map(function (id) {
        var w = state.openWindows[id];
        var g = V36.s.groups[w.dataset.type] || '';
        return '<div class="v36-row"><span>' + v36Esc(v36WindowTitle(w)) + '</span><select data-group="' + w.dataset.type + '">' +
          V36_COLORS.map(function (c) { return '<option value="' + c[0] + '" ' + (g === c[0] ? 'selected' : '') + '>' + v36Esc(_t(c[1])) + '</option>'; }).join('') +
          '</select></div>';
      }).join('') || '<div class="v36-empty">' + v36Esc(_t('v36_no_windows')) + '</div>') + '</div>' +
      '<div class="v36-group-actions">' + ['blue', 'green', 'purple', 'orange'].map(function (g) {
        return '<button data-hide="' + g + '">' + v36Esc(_t('v36_hide')) + ' · ' + v36Esc(_t('v36_' + g)) + '</button>';
      }).join('') + '<button data-hide="all">' + v36Esc(_t('v36_show_all')) + '</button></div>';
    body.onchange = function (e) {
      var t = e.target;
      if (!t.dataset.group) return;
      V36.s.groups[t.dataset.group] = t.value;
      v36Save(); v36ApplyGroups();
    };
    body.onclick = function (e) {
      var b = e.target.closest('[data-hide]'); if (!b) return;
      var g = b.dataset.hide;
      Object.keys(state.openWindows).forEach(function (id) {
        var w = state.openWindows[id];
        var wg = V36.s.groups[w.dataset.type] || '';
        if (g === 'all' || wg === g) {
          if (g === 'all') AppWindows.focus(id);
          else AppWindows.minimize(id);
        }
      });
    };
  }

  /* ---------- 渲染与标题接入 ---------- */
  var v36RenderOld = AppWindows._renderContent;
  AppWindows._renderContent = function (win, type, opts) {
    var body = win && win.querySelector('.win-body');
    if (type === 'workspaces') return v36RenderWorkspaces(body);
    if (type === 'snaplab') return v36RenderSnapLab(body);
    if (type === 'windowgroups') return v36RenderGroups(body);
    return v36RenderOld.call(this, win, type, opts);
  };
  var v36TitleOld = AppWindows._defaultTitle;
  AppWindows._defaultTitle = function (type) {
    var map = { workspaces: 'app_workspaces', snaplab: 'app_snaplab', windowgroups: 'app_windowgroups' };
    return map[type] ? _t(map[type]) : v36TitleOld.call(this, type);
  };
  var v36IconOld = AppWindows._defaultIcon;
  AppWindows._defaultIcon = function (type) {
    if (typeof V34B3 !== 'undefined' && V34B3.icons[type]) return V34B3.icons[type];
    return v36IconOld.call(this, type);
  };
  if (typeof V34B3 !== 'undefined') {
    V34B3.icons.workspaces = '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="8" height="6" rx="1.5" fill="#0067c0"/><rect x="13" y="4" width="8" height="6" rx="1.5" fill="#8b5cf6"/><rect x="3" y="13" width="8" height="6" rx="1.5" fill="#0f9d58"/><rect x="13" y="13" width="8" height="6" rx="1.5" fill="#f5c04a"/></svg>';
    V34B3.icons.snaplab = '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2" fill="none" stroke="#0067c0" stroke-width="1.6"/><path d="M12 4v16M3 12h9" stroke="#0067c0" stroke-width="1.4"/></svg>';
    V34B3.icons.windowgroups = '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="11" height="8" rx="1.5" fill="#0067c0"/><rect x="9" y="11" width="11" height="8" rx="1.5" fill="#8b5cf6"/></svg>';
  }
  if (typeof V27 !== 'undefined') V27.types = V27.types.concat(V36.types);
  if (typeof V231_CATS !== 'undefined') {
    V231_CATS.workspaces = 'system'; V231_CATS.snaplab = 'system'; V231_CATS.windowgroups = 'system';
  }

  /* ---------- 设置页 ---------- */
  if (typeof V34B2_PAGES !== 'undefined') {
    V34B2_PAGES.splice(3, 0, ['workspace', 'set_workspace', '<svg viewBox="0 0 16 16"><rect x="2" y="3" width="5" height="4" rx="1" fill="none" stroke="currentColor" stroke-width="1.2"/><rect x="9" y="3" width="5" height="4" rx="1" fill="none" stroke="currentColor" stroke-width="1.2"/><rect x="2" y="9" width="5" height="4" rx="1" fill="none" stroke="currentColor" stroke-width="1.2"/><rect x="9" y="9" width="5" height="4" rx="1" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>']);
  }
  var v36BuildOld = v34b2BuildPage;
  v34b2BuildPage = function (body, page) {
    if (page === 'workspace' && typeof v34b2Group === 'function') {
      var h = {}; V34B2.handlers = h;
      h.work = function () { AppWindows.open('workspaces'); };
      h.snap = function () { AppWindows.open('snaplab'); };
      h.groups = function () { AppWindows.open('windowgroups'); };
      return [v34b2Group(_t('set_workspace'), [
        v34b2Link('work', _t('app_workspaces'), _t('v36_link_work_d')),
        v34b2Link('snap', _t('app_snaplab'), _t('v36_link_snap_d')),
        v34b2Link('groups', _t('app_windowgroups'), _t('v36_link_groups_d'))
      ])];
    }
    return v36BuildOld.call(this, body, page);
  };

  /* ---------- 诊断 ---------- */
  var v36ChecksOld = v34bChecks;
  v34bChecks = function () {
    return v36ChecksOld().concat([
      ['v36_c_work', typeof v36RenderWorkspaces === 'function'],
      ['v36_c_snap', typeof v36RenderSnapLab === 'function'],
      ['v36_c_groups', typeof v36RenderGroups === 'function']
    ]);
  };

  /* ---------- 命令面板 ---------- */
  var v36CmdsOld = v27Commands;
  v27Commands = function () {
    return v36CmdsOld().concat(V36.types.map(function (t) {
      return { id: 'app:' + t, group: 'apps', label: _t('app_' + t), mark: '▦' };
    }));
  };

  document.addEventListener('langchange', function () {
    $$('.app-window').forEach(function (win) {
      if (V36.types.indexOf(win.dataset.type) >= 0) AppWindows._renderContent(win, win.dataset.type, {});
    });
  });
