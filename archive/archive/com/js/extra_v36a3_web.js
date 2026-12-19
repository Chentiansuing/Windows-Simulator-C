  /* ============================================================
     36.0 Alpha 3 — mainline
     Notification Center 2.0 + Mail Hub 2.0
     ============================================================ */
  var V36A3 = {
    version: '36.0.0-alpha.3+1',
    build: '1',
    types: ['mailhub', 'notifyhub'],
    key: 'win11_v36a3_state'
  };
  function v36a3Default() {
    return {
      dnd: false,
      notifyApps: { mail: true, system: true, security: true },
      notices: [
        { id: 'n1', app: 'mail', title: 'v36a3_new_mail', text: 'v36a3_new_mail_d', time: Date.now() - 60000, read: false, snoozed: false },
        { id: 'n2', app: 'system', title: 'v36a3_ready', text: 'v36a3_ready_d', time: Date.now() - 300000, read: false, snoozed: false },
        { id: 'n3', app: 'security', title: 'v36a3_ok', text: 'v36a3_ok_d', time: Date.now() - 900000, read: true, snoozed: false }
      ],
      mail: {
        folder: 'inbox', filter: 'all', query: '', selected: 'm1',
        messages: [
          { id: 'm1', folder: 'inbox', from: 'Ada Lovelace', email: 'ada@example.com', to: 'me@winexplore.test', subject: '36.0 Alpha 3 发布说明', preview: '通知中心与邮件中心在主线版本中大幅增强。', body: '你好，\n\n36.0 Alpha 3 将 Winexplore 中验证过的通知与邮件体验带回了 main 主线。\n\n通知中心支持按应用分组、勿扰模式、稍后提醒与历史。邮件中心支持文件夹、搜索、星标、标签、草稿、附件、回复与快速回复。', time: Date.now() - 120000, read: false, starred: true, label: '重要', attachments: ['release-notes.txt'] },
          { id: 'm2', folder: 'inbox', from: 'Grace Hopper', email: 'grace@example.com', to: 'me@winexplore.test', subject: '关于 Alpha 2 的去向', preview: 'Alpha 2 被安排到独立项目 Winexplore。', body: 'README 已解释为何 main 中没有 Alpha 2：它作为独立重写项目发布到了 Winexplore。', time: Date.now() - 7200000, read: true, starred: false, label: '工作', attachments: [] },
          { id: 'm3', folder: 'inbox', from: 'Alan Turing', email: 'alan@example.com', to: 'me@winexplore.test', subject: '通知分组建议', preview: '建议增加按应用分组与勿扰模式。', body: '通知中心最好按应用分组，并提供勿扰模式与按应用开关。', time: Date.now() - 86400000, read: false, starred: false, label: '建议', attachments: [] }
        ],
        draft: { to: '', subject: '', body: '', attachments: [] }
      },
      signature: '— Winexplore Mail'
    };
  }
  V36A3.s = v36a3Default();
  try {
    var _v36a3 = JSON.parse(localStorage.getItem(V36A3.key) || '{}');
    if (_v36a3 && typeof _v36a3 === 'object') {
      ['dnd', 'notifyApps', 'notices', 'mail', 'signature'].forEach(function (k) {
        if (typeof _v36a3[k] !== 'undefined') V36A3.s[k] = _v36a3[k];
      });
    }
  } catch (e) {}
  function v36a3Save() { try { localStorage.setItem(V36A3.key, JSON.stringify(V36A3.s)); } catch (e) {} }
  function v36a3Esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function v36a3T(k, vars) {
    var v = _t(k);
    if (vars) Object.keys(vars).forEach(function (x) { v = v.replace(new RegExp('\\{' + x + '\\}', 'g'), vars[x]); });
    return v36a3Esc(v);
  }
  function v36a3Time(ts) {
    var d = new Date(ts), n = new Date();
    if (d.toDateString() === n.toDateString()) return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    return d.toLocaleDateString() + ' ' + d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }
  function v36a3Uid(p) { return p + Date.now() + Math.floor(Math.random() * 999); }
  function v36a3Notify(app, title, text) {
    if (V36A3.s.dnd || V36A3.s.notifyApps[app] === false) return;
    V36A3.s.notices.unshift({ id: v36a3Uid('n-'), app: app, title: title, text: text, time: Date.now(), read: false, snoozed: false });
    v36a3Save();
    $$('.app-window').forEach(function (win) {
      if (win.dataset.type === 'notifyhub') AppWindows._renderContent(win, 'notifyhub', {});
    });
  }
  function v36a3Unread() { return V36A3.s.notices.filter(function (n) { return !n.read && !n.snoozed; }).length; }

  /* ---------------- Mail Hub 2.0 ---------------- */
  var V36A3_FOLDERS = ['inbox', 'starred', 'drafts', 'sent', 'archive', 'trash'];
  function v36a3MailFiltered() {
    var m = V36A3.s.mail, q = m.query.toLowerCase();
    return m.messages.filter(function (x) {
      if (m.folder === 'starred') { if (!x.starred) return false; }
      else if (x.folder !== m.folder) return false;
      if (m.filter === 'unread' && x.read) return false;
      if (!q) return true;
      return [x.from, x.subject, x.preview, x.body].join(' ').toLowerCase().indexOf(q) >= 0;
    });
  }
  function v36a3RenderMail(body) {
    if (!body) return;
    var m = V36A3.s.mail;
    var list = v36a3MailFiltered();
    var selected = m.messages.filter(function (x) { return x.id === m.selected; })[0];
    body.className = 'v29-app v36a3-mail';
    body.innerHTML =
      '<div class="v36a3-mail-grid">' +
        '<aside class="v36a3-folders"><button class="v36a3-compose" data-a3="compose">＋ ' + v36a3T('v36a3_compose') + '</button>' +
          V36A3_FOLDERS.map(function (f) {
            var n = f === 'starred' ? m.messages.filter(function (x) { return x.starred; }).length : m.messages.filter(function (x) { return x.folder === f; }).length;
            return '<button class="v36a3-folder' + (m.folder === f ? ' on' : '') + '" data-folder="' + f + '"><span>' + v36a3T('v36a3_f_' + f) + '</span><i>' + n + '</i></button>';
          }).join('') +
        '</aside>' +
        '<section class="v36a3-list"><div class="v36a3-toolbar"><input id="v36a3Search" type="search" placeholder="' + v36a3T('v36a3_search') + '" value="' + v36a3Esc(m.query) + '">' +
          '<button data-filter="all" class="' + (m.filter === 'all' ? 'on' : '') + '">' + v36a3T('v36a3_all') + '</button>' +
          '<button data-filter="unread" class="' + (m.filter === 'unread' ? 'on' : '') + '">' + v36a3T('v36a3_unread') + '</button></div>' +
          '<div class="v36a3-items">' + (list.map(function (x) {
            return '<article class="v36a3-item' + (x.id === m.selected ? ' on' : '') + (x.read ? '' : ' unread') + '" data-id="' + x.id + '">' +
              '<div><b>' + v36a3Esc(x.from) + '</b><time>' + v36a3Time(x.time) + '</time></div>' +
              '<span>' + v36a3Esc(x.subject) + (x.starred ? ' ★' : '') + '</span><p>' + v36a3Esc(x.preview) + '</p>' +
              (x.label ? '<em>' + v36a3Esc(x.label) + '</em>' : '') + '</article>';
          }).join('') || '<div class="v36a3-empty">' + v36a3T('v36a3_no_mail') + '</div>') + '</div></section>' +
        '<article class="v36a3-read">' + (selected ? v36a3ReadHtml(selected) : '<div class="v36a3-empty">' + v36a3T('v36a3_no_mail') + '</div>') + '</article>' +
      '</div>' + (m.composing ? v36a3ComposeHtml() : '');

    var search = body.querySelector('#v36a3Search');
    if (search) search.oninput = function () {
      m.query = search.value; v36a3Save();
      var win = body.closest('.app-window');
      AppWindows._renderContent(win, 'mailhub', {});
      var next = win.querySelector('#v36a3Search');
      if (next) { next.focus(); next.setSelectionRange(next.value.length, next.value.length); }
    };
  }
  function v36a3ReadHtml(x) {
    return '<div class="v36a3-read-head"><div><h3>' + v36a3Esc(x.subject) + '</h3><p>' + v36a3Esc(x.from) + ' &lt;' + v36a3Esc(x.email) + '&gt;</p><small>' + v36a3Time(x.time) + '</small></div>' +
      '<div class="v36a3-read-ops">' +
        '<button data-act="star" data-id="' + x.id + '">' + (x.starred ? '★' : '☆') + '</button>' +
        '<button data-act="read" data-id="' + x.id + '">' + v36a3T(x.read ? 'v36a3_unread' : 'v36a3_read') + '</button>' +
        '<button data-act="reply" data-id="' + x.id + '">' + v36a3T('v36a3_reply') + '</button>' +
        '<button data-act="forward" data-id="' + x.id + '">' + v36a3T('v36a3_forward') + '</button>' +
        '<button data-act="delete" data-id="' + x.id + '">' + v36a3T('v36a3_delete') + '</button>' +
      '</div></div>' +
      '<div class="v36a3-body">' + v36a3Esc(x.body).replace(/\n/g, '<br>') + '</div>' +
      (x.attachments.length ? '<div class="v36a3-att"><b>' + v36a3T('v36a3_attach') + '</b>' + x.attachments.map(function (a) { return '<span>📎 ' + v36a3Esc(a) + '</span>'; }).join('') + '</div>' : '') +
      '<div class="v36a3-quick"><input id="v36a3Quick" placeholder="' + v36a3T('v36a3_quick') + '"><button data-act="quick" data-id="' + x.id + '">' + v36a3T('v36a3_send') + '</button></div>' +
      '<div class="v36a3-sig">' + v36a3Esc(V36A3.s.signature) + '</div>';
  }
  function v36a3ComposeHtml() {
    var d = V36A3.s.mail.draft;
    return '<div class="v36a3-composer"><div class="v36a3-composer-head"><b>' + v36a3T('v36a3_compose') + '</b><button data-compose="close">×</button></div>' +
      '<label>' + v36a3T('v36a3_to') + '<input id="v36a3To" value="' + v36a3Esc(d.to) + '"></label>' +
      '<label>' + v36a3T('v36a3_subject') + '<input id="v36a3Subject" value="' + v36a3Esc(d.subject) + '"></label>' +
      '<textarea id="v36a3Body" placeholder="' + v36a3T('v36a3_body') + '">' + v36a3Esc(d.body) + '</textarea>' +
      (d.attachments.length ? '<div class="v36a3-catt">' + d.attachments.map(function (a, i) { return '<span>📎 ' + v36a3Esc(a) + '<button data-compose="delatt" data-i="' + i + '">×</button></span>'; }).join('') + '</div>' : '') +
      '<div class="v36a3-cfoot"><button data-compose="attach">＋ ' + v36a3T('v36a3_attach') + '</button><span></span>' +
      '<button data-compose="draft">' + v36a3T('v36a3_draft') + '</button><button data-compose="discard">' + v36a3T('v36a3_delete') + '</button>' +
      '<button class="primary" data-compose="send">' + v36a3T('v36a3_send') + '</button></div></div>';
  }
  function v36a3SyncDraft(body) {
    var d = V36A3.s.mail.draft;
    var to = body.querySelector('#v36a3To'), sub = body.querySelector('#v36a3Subject'), txt = body.querySelector('#v36a3Body');
    if (to) d.to = to.value;
    if (sub) d.subject = sub.value;
    if (txt) d.body = txt.value;
    v36a3Save();
  }
  function v36a3Send(body) {
    v36a3SyncDraft(body);
    var d = V36A3.s.mail.draft;
    if (!d.to.trim()) return;
    V36A3.s.mail.messages.unshift({
      id: v36a3Uid('m-'), folder: 'sent', from: 'me@winexplore.test', email: 'me@winexplore.test', to: d.to,
      subject: d.subject || '(no subject)', preview: d.body.slice(0, 60), body: d.body + '\n\n' + V36A3.s.signature,
      time: Date.now(), read: true, starred: false, label: '', attachments: d.attachments.slice()
    });
    V36A3.s.mail.draft = { to: '', subject: '', body: '', attachments: [] };
    V36A3.s.mail.composing = false; V36A3.s.mail.folder = 'sent';
    v36a3Save(); v36a3Notify('mail', 'v36a3_sent', 'v36a3_sent_d');
    AppWindows._renderContent(body.closest('.app-window'), 'mailhub', {});
  }

  /* ---------------- Notification Center 2.0 ---------------- */
  function v36a3RenderNotify(body, tab) {
    if (!body) return;
    tab = tab || v36a3RenderNotify.tab || 'all';
    v36a3RenderNotify.tab = tab;
    body.className = 'v29-app v36a3-notify';
    var unread = v36a3Unread();
    body.innerHTML =
      '<div class="v29-head"><div><h2>' + v36a3T('app_notifyhub') + '</h2><p>' + v36a3T('v36a3_nc_sub') + '</p></div><span class="v36a3-chip">' + unread + '</span></div>' +
      '<div class="v36a3-tabs">' +
        ['all', 'unread', 'settings'].map(function (x) { return '<button data-tab="' + x + '" class="' + (tab === x ? 'on' : '') + '">' + v36a3T('v36a3_nc_' + x) + '</button>'; }).join('') +
        '<button data-tab="test">' + v36a3T('v36a3_test') + '</button>' +
      '</div>' +
      '<div class="v36a3-nc-body">' + (tab === 'settings' ? v36a3NotifySettings() : v36a3NotifyList(tab)) + '</div>';
  }
  function v36a3NotifyList(tab) {
    var list = V36A3.s.notices.filter(function (n) {
      if (n.snoozed) return false;
      return tab === 'all' || !n.read;
    });
    if (!list.length) return '<div class="v36a3-empty">' + v36a3T('v36a3_no_notice') + '</div>';
    var groups = {};
    list.forEach(function (n) { (groups[n.app] = groups[n.app] || []).push(n); });
    return Object.keys(groups).map(function (a) {
      return '<div class="v36a3-group"><b>' + v36a3T('v36a3_app_' + a) + ' · ' + groups[a].length + '</b>' +
        groups[a].map(function (n) {
          return '<article class="v36a3-note' + (n.read ? '' : ' unread') + '"><div><b>' + v36a3T(n.title) + '</b><time>' + v36a3Time(n.time) + '</time></div>' +
            '<p>' + v36a3T(n.text) + '</p><div class="v36a3-note-ops">' +
            '<button data-note="read" data-id="' + n.id + '">' + v36a3T(n.read ? 'v36a3_read' : 'v36a3_mark_read') + '</button>' +
            '<button data-note="snooze" data-id="' + n.id + '">' + v36a3T('v36a3_snooze') + '</button>' +
            (a === 'mail' ? '<button data-note="view" data-id="' + n.id + '">' + v36a3T('v36a3_view') + '</button>' : '') +
            '<button data-note="delete" data-id="' + n.id + '">' + v36a3T('v36a3_delete') + '</button></div></article>';
        }).join('') + '</div>';
    }).join('');
  }
  function v36a3NotifySettings() {
    return '<label class="v36a3-set"><span><b>' + v36a3T('v36a3_dnd') + '</b></span><input type="checkbox" data-app="dnd" ' + (V36A3.s.dnd ? 'checked' : '') + '></label>' +
      ['mail', 'system', 'security'].map(function (a) {
        return '<label class="v36a3-set"><span><b>' + v36a3T('v36a3_app_' + a) + '</b></span><input type="checkbox" data-app="' + a + '" ' + (V36A3.s.notifyApps[a] ? 'checked' : '') + '></label>';
      }).join('') +
      '<label class="v36a3-set"><span><b>' + v36a3T('v36a3_sig') + '</b></span><input id="v36a3Sig" value="' + v36a3Esc(V36A3.s.signature) + '"></label>' +
      '<div class="v36a3-note-ops"><button data-note="markall">' + v36a3T('v36a3_mark_all') + '</button><button data-note="clear">' + v36a3T('v36a3_clear') + '</button></div>' +
      '<div class="v36a3-history">' + v36a3T('v36a3_history') + ': ' + V36A3.s.notices.length + '</div>';
  }

  /* ---------------- 注册 ---------------- */
  var v36a3RenderOld = AppWindows._renderContent;
  AppWindows._renderContent = function (win, type, opts) {
    if (type === 'mailhub') return v36a3RenderMail(win.querySelector('.win-body'));
    if (type === 'notifyhub') return v36a3RenderNotify(win.querySelector('.win-body'), opts && opts.tab);
    return v36a3RenderOld.call(this, win, type, opts);
  };
  var v36a3TitleOld = AppWindows._defaultTitle;
  AppWindows._defaultTitle = function (type) {
    if (type === 'mailhub') return _t('app_mailhub');
    if (type === 'notifyhub') return _t('app_notifyhub');
    return v36a3TitleOld.call(this, type);
  };
  var v36a3IconOld = AppWindows._defaultIcon;
  AppWindows._defaultIcon = function (type) {
    if (typeof V34B3 !== 'undefined' && V34B3.icons[type]) return V34B3.icons[type];
    return v36a3IconOld.call(this, type);
  };
  if (typeof V34B3 !== 'undefined') {
    V34B3.icons.mailhub = '<svg viewBox="0 0 24 24"><rect x="3" y="4.5" width="18" height="15" rx="2.5" fill="#0f6cbd"/><path d="M4 6.5l8 6 8-6" fill="none" stroke="#fff" stroke-width="1.6"/><path d="M15 17h4" stroke="#7ee2b8" stroke-width="1.6"/></svg>';
    V34B3.icons.notifyhub = '<svg viewBox="0 0 24 24"><path d="M6 17h12l-1.5-2V10a4.5 4.5 0 0 0-9 0v5L6 17Z" fill="#0f9d58"/><circle cx="12" cy="19.5" r="1.6" fill="#0f9d58"/><path d="M9 7.5a3 3 0 0 1 6 0" fill="none" stroke="#fff" stroke-width="1.2"/></svg>';
  }
  if (typeof V27 !== 'undefined') V27.types = V27.types.concat(V36A3.types);
  if (typeof V231_CATS !== 'undefined') { V231_CATS.mailhub = 'productivity'; V231_CATS.notifyhub = 'system'; }

  /* ---------------- 设置页 ---------------- */
  if (typeof V34B2_PAGES !== 'undefined') {
    V34B2_PAGES.splice(3, 0, ['mailnotify', 'set_mailnotify', '<svg viewBox="0 0 16 16"><path d="M3 5h10v6H3z" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M3 5l5 4 5-4" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>']);
  }
  var v36a3BuildOld = v34b2BuildPage;
  v34b2BuildPage = function (body, page) {
    if (page === 'mailnotify' && typeof v34b2Group === 'function') {
      var h = {}; V34B2.handlers = h;
      h.mail = function () { AppWindows.open('mailhub'); };
      h.notify = function () { AppWindows.open('notifyhub'); };
      h.signature = function () {};
      return [v34b2Group(_t('set_mailnotify'), [
        v34b2Link('mail', _t('app_mailhub'), _t('v36a3_link_mail_d')),
        v34b2Link('notify', _t('app_notifyhub'), _t('v36a3_link_notify_d')),
        '<div class="v34b2-card v34b2-row" data-search="signature"><div class="v34b2-row-text"><b>' + v36a3T('v36a3_sig') + '</b><span>' + v36a3Esc(V36A3.s.signature) + '</span></div></div>'
      ])];
    }
    return v36a3BuildOld.call(this, body, page);
  };

  /* ---------------- 诊断 ---------------- */
  var v36a3ChecksOld = v34bChecks;
  v34bChecks = function () {
    return v36a3ChecksOld().concat([
      ['v36a3_c_mail', typeof v36a3RenderMail === 'function'],
      ['v36a3_c_notify', typeof v36a3RenderNotify === 'function']
    ]);
  };

  /* ---------------- 命令面板 ---------------- */
  var v36a3CmdsOld = v27Commands;
  v27Commands = function () {
    return v36a3CmdsOld().concat([
      { id: 'app:mailhub', group: 'apps', label: _t('app_mailhub'), mark: '✉' },
      { id: 'app:notifyhub', group: 'apps', label: _t('app_notifyhub'), mark: '♢' }
    ]);
  };

  /* ---------------- 事件 ---------------- */
  document.addEventListener('click', function (e) {
    var win = e.target.closest('.app-window'); if (!win) return;
    if (win.dataset.type === 'mailhub') {
      var b = e.target.closest('[data-folder], [data-filter], [data-id], [data-a3], [data-compose], [data-act]');
      if (!b) return;
      var m = V36A3.s.mail;
      if (b.dataset.folder) { m.folder = b.dataset.folder; m.filter = 'all'; v36a3Save(); v36a3RenderMail(win.querySelector('.win-body')); return; }
      if (b.dataset.filter) { m.filter = b.dataset.filter; v36a3Save(); v36a3RenderMail(win.querySelector('.win-body')); return; }
      if (b.dataset.a3 === 'compose') { m.composing = true; v36a3Save(); v36a3RenderMail(win.querySelector('.win-body')); var to = win.querySelector('#v36a3To'); if (to) to.focus(); return; }
      if (b.dataset.compose) {
        var a = b.dataset.compose;
        if (a === 'close' || a === 'draft') { v36a3SyncDraft(win.querySelector('.win-body')); m.composing = false; v36a3Save(); v36a3RenderMail(win.querySelector('.win-body')); }
        else if (a === 'send') v36a3Send(win.querySelector('.win-body'));
        else if (a === 'discard') { m.draft = { to: '', subject: '', body: '', attachments: [] }; m.composing = false; v36a3Save(); v36a3RenderMail(win.querySelector('.win-body')); }
        else if (a === 'attach') { m.draft.attachments.push('attachment-' + m.draft.attachments.length + '.txt'); v36a3Save(); v36a3RenderMail(win.querySelector('.win-body')); }
        else if (a === 'delatt') { m.draft.attachments.splice(Number(b.dataset.i), 1); v36a3Save(); v36a3RenderMail(win.querySelector('.win-body')); }
        return;
      }
      var msg = m.messages.filter(function (x) { return x.id === b.dataset.id; })[0];
      if (!msg) return;
      var act = b.dataset.act;
      if (!act) { m.selected = msg.id; if (!msg.read) msg.read = true; v36a3Save(); v36a3RenderMail(win.querySelector('.win-body')); return; }
      if (act === 'star') msg.starred = !msg.starred;
      else if (act === 'read') msg.read = !msg.read;
      else if (act === 'delete') msg.folder = 'trash';
      else if (act === 'reply' || act === 'forward') {
        m.draft = { to: act === 'reply' ? msg.email : '', subject: (act === 'reply' ? 'Re: ' : 'Fwd: ') + msg.subject, body: '\n\n--- ' + msg.from + ' ---\n' + msg.body, attachments: [] };
        m.composing = true; v36a3Save(); v36a3RenderMail(win.querySelector('.win-body')); return;
      } else if (act === 'quick') {
        var q = win.querySelector('#v36a3Quick');
        if (q && q.value.trim()) {
          m.messages.unshift({ id: v36a3Uid('m-'), folder: 'sent', from: 'me@winexplore.test', email: 'me@winexplore.test', to: msg.email, subject: 'Re: ' + msg.subject, preview: q.value.slice(0, 60), body: q.value + '\n\n' + V36A3.s.signature, time: Date.now(), read: true, starred: false, label: '', attachments: [] });
          v36a3Save(); v36a3RenderMail(win.querySelector('.win-body'));
        }
        return;
      }
      v36a3Save(); v36a3RenderMail(win.querySelector('.win-body'));
    }

    if (win.dataset.type === 'notifyhub') {
      var n = e.target.closest('[data-tab], [data-note]');
      if (!n) return;
      if (n.dataset.tab) {
        if (n.dataset.tab === 'test') { v36a3Notify('system', 'v36a3_test', 'v36a3_test_d'); v36a3RenderNotify(win.querySelector('.win-body'), v36a3RenderNotify.tab || 'all'); }
        else v36a3RenderNotify(win.querySelector('.win-body'), n.dataset.tab);
        return;
      }
      var id = n.dataset.id;
      var item = V36A3.s.notices.filter(function (x) { return x.id === id; })[0];
      if (n.dataset.note === 'read' && item) item.read = true;
      else if (n.dataset.note === 'snooze' && item) item.snoozed = true;
      else if (n.dataset.note === 'delete') V36A3.s.notices = V36A3.s.notices.filter(function (x) { return x.id !== id; });
      else if (n.dataset.note === 'view') AppWindows.open('mailhub');
      else if (n.dataset.note === 'markall') V36A3.s.notices.forEach(function (x) { x.read = true; });
      else if (n.dataset.note === 'clear') V36A3.s.notices = [];
      else return;
      v36a3Save(); v36a3RenderNotify(win.querySelector('.win-body'), v36a3RenderNotify.tab || 'all');
    }
  });
  document.addEventListener('change', function (e) {
    var t = e.target;
    if (!t.dataset || !t.dataset.app) return;
    if (t.dataset.app === 'dnd') V36A3.s.dnd = t.checked;
    else V36A3.s.notifyApps[t.dataset.app] = t.checked;
    v36a3Save();
  });
  document.addEventListener('change', function (e) {
    if (e.target.id !== 'v36a3Sig') return;
    V36A3.s.signature = e.target.value; v36a3Save();
  });
  document.addEventListener('langchange', function () {
    $$('.app-window').forEach(function (win) {
      if (V36A3.types.indexOf(win.dataset.type) >= 0) AppWindows._renderContent(win, win.dataset.type, {});
    });
  });
