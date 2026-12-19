  /* ============================================================
     35.0 — AI & Productivity
     本地智能、剪贴板历史、通知中心、专注时段、便签
     ============================================================ */
  var V35 = {
    version: '35.0.0',
    types: ['assistant', 'clipboard', 'notifications', 'focus', 'stickies'],
    key: 'win11_v35_state'
  };
  function v35Default() {
    return {
      assistantOn: true,
      notifyOn: true,
      focusMinutes: 25,
      focusEnd: 0,
      chat: [{ me: false, text: 'v35_hello' }],
      clip: [],
      notes: [{ text: 'v35_note_sample', color: 'yellow' }],
      notices: [
        { text: 'v35_notice_welcome', read: false },
        { text: 'v35_notice_release', read: false }
      ]
    };
  }
  V35.s = v35Default();
  try {
    var _v35 = JSON.parse(localStorage.getItem(V35.key) || '{}');
    Object.keys(V35.s).forEach(function (k) { if (typeof _v35[k] !== 'undefined') V35.s[k] = _v35[k]; });
  } catch (e) {}
  function v35Save() { try { localStorage.setItem(V35.key, JSON.stringify(V35.s)); } catch (e) {} }
  function v35Esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function v35Text(k) { return _t(k) || k; }
  function v35Head(title, sub, extra) {
    return '<div class="v29-head"><div><h2>' + v35Esc(title) + '</h2><p>' + v35Esc(sub) + '</p></div>' + (extra || '') + '</div>';
  }

  /* ---------- Local Assistant ---------- */
  function v35Respond(q) {
    var s = String(q || '').toLowerCase();
    if (/暗|dark|夜间/.test(s)) {
      state.theme.mode = 'dark'; applyTheme(); savePrefs();
      return ['v35_done_dark', null];
    }
    if (/亮|light|浅色/.test(s)) {
      state.theme.mode = 'light'; applyTheme(); savePrefs();
      return ['v35_done_light', null];
    }
    if (/蓝|blue/.test(s)) {
      state.theme.accent = '#0067c0'; applyTheme(); savePrefs();
      return ['v35_done_accent', null];
    }
    if (/紫|purple/.test(s)) {
      state.theme.accent = '#8b5cf6'; applyTheme(); savePrefs();
      return ['v35_done_accent', null];
    }
    if (/磁盘|disk/.test(s)) return ['v35_done_disk', 'diskmgmt'];
    if (/设置|settings/.test(s)) return ['v35_done_settings', 'settings'];
    if (/专注|focus/.test(s)) return ['v35_done_focus', 'focus'];
    if (/清理|clear/.test(s)) { V35.s.chat = []; v35Save(); return ['v35_done_clear', null]; }
    return ['v35_help', null];
  }
  function v35RenderAssistant(body) {
    body.className = 'v29-app v35-assistant';
    var chat = V35.s.chat.map(function (m) {
      return '<div class="v35-msg ' + (m.me ? 'me' : 'ai') + '">' + v35Esc(v35Text(m.text)) + '</div>';
    }).join('');
    body.innerHTML = v35Head(_t('app_assistant'), _t('v35_assistant_sub'), '<span class="v35-chip">LOCAL</span>') +
      '<div class="v35-chat">' + chat + '</div>' +
      '<div class="v35-ask"><input id="v35Ask" type="text" placeholder="' + v35Esc(_t('v35_ask_ph')) + '"><button type="button" id="v35Send">' + v35Esc(_t('v35_send')) + '</button></div>';
    function send() {
      var input = body.querySelector('#v35Ask');
      var q = input && input.value.trim();
      if (!q) return;
      V35.s.chat.push({ me: true, text: q });
      var r = v35Respond(q);
      V35.s.chat.push({ me: false, text: r[0] });
      v35Save(); v35RenderAssistant(body);
      if (r[1]) AppWindows.open(r[1]);
    }
    var sendBtn = body.querySelector('#v35Send');
    if (sendBtn) sendBtn.onclick = send;
    var ask = body.querySelector('#v35Ask');
    if (ask) ask.onkeydown = function (e) { if (e.key === 'Enter') send(); };
  }

  /* ---------- Clipboard History ---------- */
  function v35RenderClipboard(body) {
    body.className = 'v29-app v35-clipboard';
    body.innerHTML = v35Head(_t('app_clipboard'), _t('v35_clip_sub')) +
      '<div class="v35-add"><input id="v35ClipIn" type="text" placeholder="' + v35Esc(_t('v35_clip_ph')) + '"><button type="button" id="v35ClipAdd">' + v35Esc(_t('v35_add')) + '</button></div>' +
      '<div class="v35-list">' + (V35.s.clip.length ? V35.s.clip.map(function (c, i) {
        return '<div class="v35-item"><span>' + v35Esc(c.text) + '</span>' +
          '<button data-c="copy" data-i="' + i + '">' + v35Esc(_t('v35_copy')) + '</button>' +
          '<button data-c="del" data-i="' + i + '">' + v35Esc(_t('v35_delete')) + '</button></div>';
      }).join('') : '<div class="v35-empty">' + v35Esc(_t('v35_empty')) + '</div>') + '</div>';
    function add() {
      var input = body.querySelector('#v35ClipIn');
      var v = input && input.value.trim();
      if (!v) return;
      V35.s.clip.unshift({ text: v.slice(0, 200) });
      V35.s.clip = V35.s.clip.slice(0, 30);
      v35Save(); v35RenderClipboard(body);
    }
    var addBtn = body.querySelector('#v35ClipAdd'); if (addBtn) addBtn.onclick = add;
    var input = body.querySelector('#v35ClipIn');
    if (input) input.onkeydown = function (e) { if (e.key === 'Enter') add(); };
    body.onclick = function (e) {
      var b = e.target.closest('[data-c]'); if (!b) return;
      var i = Number(b.dataset.i);
      if (b.dataset.c === 'del') V35.s.clip.splice(i, 1);
      else {
        try { navigator.clipboard.writeText(V35.s.clip[i].text); } catch (err) {}
      }
      v35Save(); v35RenderClipboard(body);
    };
  }

  /* ---------- Notifications ---------- */
  function v35RenderNotifications(body) {
    body.className = 'v29-app v35-notifications';
    var unread = V35.s.notices.filter(function (n) { return !n.read; }).length;
    body.innerHTML = v35Head(_t('app_notifications'), _t('v35_notice_sub'), '<span class="v35-chip">' + unread + '</span>') +
      '<div class="v35-note-actions"><button type="button" id="v35NoticeAdd">' + v35Esc(_t('v35_add')) + '</button><button type="button" id="v35NoticeAll">' + v35Esc(_t('v35_read_all')) + '</button></div>' +
      '<div class="v35-list">' + V35.s.notices.map(function (n, i) {
        return '<div class="v35-item' + (n.read ? '' : ' unread') + '"><span>' + v35Esc(v35Text(n.text)) + '</span>' +
          '<button data-n="read" data-i="' + i + '">' + v35Esc(n.read ? _t('v35_read') : _t('v35_mark_read')) + '</button>' +
          '<button data-n="del" data-i="' + i + '">' + v35Esc(_t('v35_delete')) + '</button></div>';
      }).join('') + '</div>';
    var add = body.querySelector('#v35NoticeAdd');
    if (add) add.onclick = function () {
      V35.s.notices.unshift({ text: 'v35_notice_new', read: false });
      v35Save(); v35RenderNotifications(body);
    };
    var all = body.querySelector('#v35NoticeAll');
    if (all) all.onclick = function () {
      V35.s.notices.forEach(function (n) { n.read = true; });
      v35Save(); v35RenderNotifications(body);
    };
    body.onclick = function (e) {
      var b = e.target.closest('[data-n]'); if (!b) return;
      var i = Number(b.dataset.i);
      if (b.dataset.n === 'del') V35.s.notices.splice(i, 1);
      else V35.s.notices[i].read = true;
      v35Save(); v35RenderNotifications(body);
    };
  }

  /* ---------- Focus Sessions ---------- */
  function v35RenderFocus(body) {
    body.className = 'v29-app v35-focus';
    var left = 0;
    if (V35.s.focusEnd > Date.now()) left = Math.ceil((V35.s.focusEnd - Date.now()) / 60000);
    body.innerHTML = v35Head(_t('app_focus'), _t('v35_focus_sub')) +
      '<div class="v35-focus-time">' + (V35.s.focusEnd > Date.now() ? left + ' min' : '—') + '</div>' +
      '<div class="v35-focus-presets">' + [25, 45, 60].map(function (m) {
        return '<button data-m="' + m + '" class="' + (V35.s.focusMinutes === m ? 'on' : '') + '">' + m + ' min</button>';
      }).join('') + '</div>' +
      '<div class="v35-focus-actions"><button type="button" id="v35FocusStart">' + v35Esc(_t('v35_start')) + '</button>' +
        '<button type="button" id="v35FocusStop">' + v35Esc(_t('v35_stop')) + '</button></div>';
    $$('[data-m]', body).forEach(function (b) {
      b.onclick = function () { V35.s.focusMinutes = Number(b.dataset.m); v35Save(); v35RenderFocus(body); };
    });
    var start = body.querySelector('#v35FocusStart');
    if (start) start.onclick = function () {
      V35.s.focusEnd = Date.now() + V35.s.focusMinutes * 60000;
      v35Save(); v35RenderFocus(body);
    };
    var stop = body.querySelector('#v35FocusStop');
    if (stop) stop.onclick = function () { V35.s.focusEnd = 0; v35Save(); v35RenderFocus(body); };
  }

  /* ---------- Sticky Notes ---------- */
  function v35RenderStickies(body) {
    body.className = 'v29-app v35-stickies';
    body.innerHTML = v35Head(_t('app_stickies'), _t('v35_sticky_sub'), '<button type="button" class="v35-btn" id="v35NoteAdd">' + v35Esc(_t('v35_add')) + '</button>') +
      '<div class="v35-notes">' + V35.s.notes.map(function (n, i) {
        return '<div class="v35-note ' + n.color + '"><textarea data-note="' + i + '">' + v35Esc(v35Text(n.text)) + '</textarea>' +
          '<div class="v35-note-bar"><button data-n="color" data-i="' + i + '">' + v35Esc(_t('v35_color')) + '</button>' +
          '<button data-n="del" data-i="' + i + '">' + v35Esc(_t('v35_delete')) + '</button></div></div>';
      }).join('') + '</div>';
    var add = body.querySelector('#v35NoteAdd');
    if (add) add.onclick = function () {
      V35.s.notes.push({ text: 'v35_note_new', color: 'yellow' });
      v35Save(); v35RenderStickies(body);
    };
    $$('[data-note]', body).forEach(function (t) {
      t.onchange = function () { V35.s.notes[Number(t.dataset.note)].text = t.value; v35Save(); };
    });
    body.onclick = function (e) {
      var b = e.target.closest('[data-n]'); if (!b) return;
      var i = Number(b.dataset.i);
      if (b.dataset.n === 'del') V35.s.notes.splice(i, 1);
      else {
        var order = ['yellow', 'blue', 'pink', 'green'];
        var cur = order.indexOf(V35.s.notes[i].color);
        V35.s.notes[i].color = order[(cur + 1) % order.length];
      }
      v35Save(); v35RenderStickies(body);
    };
  }

  /* ---------- 应用注册 ---------- */
  var v35RenderOld = AppWindows._renderContent;
  AppWindows._renderContent = function (win, type, opts) {
    if (type === 'assistant') return v35RenderAssistant(win.querySelector('.win-body'));
    if (type === 'clipboard') return v35RenderClipboard(win.querySelector('.win-body'));
    if (type === 'notifications') return v35RenderNotifications(win.querySelector('.win-body'));
    if (type === 'focus') return v35RenderFocus(win.querySelector('.win-body'));
    if (type === 'stickies') return v35RenderStickies(win.querySelector('.win-body'));
    return v35RenderOld.call(this, win, type, opts);
  };
  var v35TitleOld = AppWindows._defaultTitle;
  AppWindows._defaultTitle = function (type) {
    var map = { assistant: 'app_assistant', clipboard: 'app_clipboard', notifications: 'app_notifications', focus: 'app_focus', stickies: 'app_stickies' };
    return map[type] ? _t(map[type]) : v35TitleOld.call(this, type);
  };
  if (typeof V34B3 !== 'undefined') {
    V34B3.icons.assistant = '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5" fill="#8b5cf6"/><path d="M8 14c2-4 6-4 8 0" stroke="#fff" fill="none" stroke-width="1.6"/><circle cx="9.5" cy="10" r="1" fill="#fff"/><circle cx="14.5" cy="10" r="1" fill="#fff"/></svg>';
    V34B3.icons.clipboard = '<svg viewBox="0 0 24 24"><rect x="5" y="4" width="14" height="17" rx="2" fill="#0f6cbd"/><rect x="9" y="2.5" width="6" height="3" rx="1" fill="#7ab8ff"/><path d="M8 10h8M8 14h6" stroke="#fff" stroke-width="1.5"/></svg>';
    V34B3.icons.notifications = '<svg viewBox="0 0 24 24"><path d="M6 17h12l-1.5-2V10a4.5 4.5 0 0 0-9 0v5L6 17Z" fill="#0f9d58"/><circle cx="12" cy="19.5" r="1.6" fill="#0f9d58"/></svg>';
    V34B3.icons.focus = '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="none" stroke="#c2410c" stroke-width="2"/><path d="M12 7v5l3.5 2" stroke="#c2410c" stroke-width="2" fill="none"/></svg>';
    V34B3.icons.stickies = '<svg viewBox="0 0 24 24"><path d="M5 3h14v13l-5 5H5V3Z" fill="#f5c04a"/><path d="M19 16h-5v5" fill="#d99b23"/></svg>';
  }
  var v35IconOld = AppWindows._defaultIcon;
  AppWindows._defaultIcon = function (type) {
    if (typeof V34B3 !== 'undefined' && V34B3.icons[type]) return V34B3.icons[type];
    return v35IconOld.call(this, type);
  };
  if (typeof V27 !== 'undefined') V27.types = V27.types.concat(V35.types);
  if (typeof V231_CATS !== 'undefined') {
    V231_CATS.assistant = 'productivity'; V231_CATS.clipboard = 'productivity';
    V231_CATS.notifications = 'system'; V231_CATS.focus = 'productivity'; V231_CATS.stickies = 'productivity';
  }

  /* ---------- 设置：智能与效率 ---------- */
  if (typeof V34B2_PAGES !== 'undefined') {
    V34B2_PAGES.splice(2, 0, ['smart', 'set_smart', '<svg viewBox="0 0 16 16"><path d="M4 12c1-3 7-3 8 0" fill="none" stroke="currentColor" stroke-width="1.3"/><circle cx="5.5" cy="6" r="1" fill="currentColor"/><circle cx="10.5" cy="6" r="1" fill="currentColor"/></svg>']);
  }
  var v35BuildOld = v34b2BuildPage;
  v34b2BuildPage = function (body, page) {
    if (page === 'smart' && typeof v34b2Group === 'function') {
      var h = {}; V34B2.handlers = h;
      h.assistant = function (v) { V35.s.assistantOn = v; v35Save(); };
      h.notify = function (v) { V35.s.notifyOn = v; v35Save(); };
      h.openAssistant = function () { AppWindows.open('assistant'); };
      h.openClip = function () { AppWindows.open('clipboard'); };
      h.openFocus = function () { AppWindows.open('focus'); };
      return [v34b2Group(_t('set_smart'), [
        v34b2Switch('assistant', _t('v35_set_assistant'), _t('v35_set_assistant_d'), V35.s.assistantOn),
        v34b2Switch('notify', _t('v35_set_notify'), _t('v35_set_notify_d'), V35.s.notifyOn),
        v34b2Link('openAssistant', _t('app_assistant'), _t('v35_link_assistant_d')),
        v34b2Link('openClip', _t('app_clipboard'), _t('v35_link_clip_d')),
        v34b2Link('openFocus', _t('app_focus'), _t('v35_link_focus_d'))
      ])];
    }
    return v35BuildOld.call(this, body, page);
  };

  /* ---------- 诊断扩展 ---------- */
  var v35ChecksOld = v34bChecks;
  v34bChecks = function () {
    return v35ChecksOld().concat([
      ['v35_c_assistant', typeof v35RenderAssistant === 'function'],
      ['v35_c_clip', typeof v35RenderClipboard === 'function'],
      ['v35_c_notice', typeof v35RenderNotifications === 'function'],
      ['v35_c_focus', typeof v35RenderFocus === 'function'],
      ['v35_c_notes', typeof v35RenderStickies === 'function']
    ]);
  };

  /* ---------- 命令面板 ---------- */
  var v35CmdsOld = v27Commands;
  v27Commands = function () {
    return v35CmdsOld().concat(V35.types.map(function (t) {
      return { id: 'app:' + t, group: 'apps', label: _t('app_' + t), mark: '✦' };
    }));
  };

  document.addEventListener('langchange', function () {
    $$('.app-window').forEach(function (win) {
      if (V35.types.indexOf(win.dataset.type) >= 0) AppWindows._renderContent(win, win.dataset.type, {});
    });
  });
