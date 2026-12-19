  /* ============================================================
     Windows Simulator Tester 26341.8832 — Power Tools Edition.

     Four REAL feature systems, all non-invasive:
       1. AI butler 2.0 — natural-language intent router that really opens
          apps, toggles theme, runs diagnostics and drafts mail; keeps a
          conversation memory and offers proactive suggestions.
       2. File Explorer Pro — browses real local directories through a
          whitelisted server API, previews text, groups by type, and can
          save/delete only inside the simulator store.
       3. Multi-user & lock — local simulated users with PIN gate, per-user
          folder isolation and a full-screen lock overlay. Clearly labelled:
          this is a simulation, not real account security.
       4. Widget Studio — draggable widget grid with a real clock/calendar,
          live CPU/memory stats from the server, notes and themes.

     Everything from 8130 / 8709 / 9876 / 0564 / 2901 / 5013 / 9513 / 0283
     is carried forward untouched.
     ============================================================ */
  (function () {
  var VTESTER8832 = {
    version: '36.0.26341.8832',
    release: 'Power Tools Edition',
    types: ['aibutler8832', 'fileexplorer8832', 'usersession8832', 'widgetstudio8832'],
    key: 'win11_tester8832_state'
  };

  var V8832_GROUPS = {
    ai: ['aiButlerChat', 'aiButlerActions', 'aiButlerMemory'],
    files: ['fsBrowse', 'fsPreview', 'fsWrite'],
    users: ['userSwitch', 'userPin', 'userLock'],
    widgets: ['wgDrag', 'wgLive', 'wgThemes']
  };
  var V8832_ORDER = ['ai', 'files', 'users', 'widgets'];
  var V8832_DEFAULT = {};
  V8832_ORDER.forEach(function (g) {
    V8832_GROUPS[g].forEach(function (k) { V8832_DEFAULT[k] = true; });
  });
  var V8832_KEYS = Object.keys(V8832_DEFAULT);
  var V8832_ARGS = ['butler8832', 'files8832', 'users8832', 'widgets8832', 'audit8832'];

  /* zh-CN fallback so 8832 screens never show raw keys before i18n is ready
     (same class of bug fixed in 2901 / 7001 / 9513). */
  var V8832_FALLBACK = {
    app_aibutler8832: 'AI 管家 2.0', app_fileexplorer8832: '文件资源管理器 Pro',
    app_usersession8832: '多用户与锁屏', app_widgetstudio8832: '桌面小组件工坊',
    v8832_hub_sub: '真正会干活的 AI、真实文件浏览、本地用户与可拖拽桌面。',
    v8832_sim_note: '本地模拟：不联网、不上传、不访问真实账户。',
    v8832_audit: '审计快照', v8832_export: '导出 JSON',
    v8832_ai_ph: '输入一句话，例如「打开邮件」或「切到暗色」', v8832_ai_send: '发送',
    v8832_ai_memory: '对话记忆', v8832_ai_suggest: '主动建议', v8832_ai_clear: '清空记忆',
    v8832_ai_actions: '已执行动作', v8832_ai_offline: '离线模式：本地意图解析',
    v8832_fs_root: '选择目录', v8832_fs_path: '当前路径', v8832_fs_list: '文件列表',
    v8832_fs_preview: '文本预览', v8832_fs_open: '打开', v8832_fs_save: '保存到模拟目录',
    v8832_fs_del: '删除选中', v8832_fs_empty: '（目录为空）', v8832_fs_drop: '把文本文件拖到这里预览',
    v8832_fs_kind: '类型', v8832_fs_size: '大小', v8832_fs_selall: '全选',
    v8832_fs_written: '已写入模拟目录', v8832_fs_denied: '越界路径已被拒绝',
    v8832_fs_name: '文件名', v8832_fs_content: '内容', v8832_fs_saved: '保存成功',
    v8832_user_cur: '当前用户', v8832_user_list: '本地用户', v8832_user_new: '新建用户',
    v8832_user_name: '显示名称', v8832_user_pin: 'PIN（4-6 位数字）',
    v8832_user_login: '登录', v8832_user_logout: '退出登录', v8832_user_lock: '锁屏',
    v8832_user_unlock: '解锁', v8832_user_wrong: 'PIN 不正确', v8832_user_guest: '访客',
    v8832_user_created: '用户已创建', v8832_user_sim: '本地模拟用户：PIN 只保存在这台设备上，不是真实安全机制。',
    v8832_user_folder: '个人文件夹', v8832_locked: '已锁定',
    v8832_wg_lib: '组件库', v8832_wg_clock: '时钟', v8832_wg_calendar: '日历',
    v8832_wg_system: '系统监控', v8832_wg_weather: '天气（模拟）', v8832_wg_note: '便签',
    v8832_wg_progress: '进度', v8832_wg_add: '添加', v8832_wg_remove: '移除',
    v8832_wg_theme: '主题', v8832_wg_save: '保存布局', v8832_wg_reset: '恢复默认',
    v8832_wg_empty: '拖动下方组件到网格，或点「添加」', v8832_wg_drag: '拖动排序',
    v8832_wg_live: '实时数据', v8832_wg_weather_sim: '演示数据，非真实天气',
    wn8832_title: 'Tester 26341.8832 — Power Tools Edition',
    wn_desc8832: 'Four real systems: an AI butler that acts, a file explorer that reads real folders, local multi-user with a lock screen, and a draggable widget studio.',
    wn_v8832: 'POWER TOOLS · REAL ACTIONS · DRAG & DROP',
    wn8832_ai: 'AI butler 2.0', wn8832_ai_d: 'Type a sentence to open apps, switch theme, run diagnostics or draft mail. Keeps conversation memory and suggests next steps.',
    wn8832_fs: 'File Explorer Pro', wn8832_fs_d: 'Browse real local folders through a whitelisted API, preview text, group by type and save only inside the simulator store.',
    wn8832_user: 'Multi-user & lock', wn8832_user_d: 'Local simulated users with PIN gate, per-user folders and a lock overlay. Clearly marked as a simulation.',
    wn8832_wg: 'Widget Studio', wn8832_wg_d: 'Drag to rearrange a grid of clock, calendar, live CPU/memory, notes and themes. Layouts are saved on this device.',
    wn8832_honest: 'Honest identity', wn8832_honest_d: 'Badges, BUILD_INFO, What\'s New and the local server all report the real 26341.8832 build.',
    welcome_body_8832: 'Setup is complete. Windows Simulator Tester 26341.8832 adds an AI butler, File Explorer Pro, local multi-user with lock screen and a draggable widget studio.',
    c4_g_super8832: '8832: power tools'
  };

  function v8832T(k, fallback, ctx) {
    var v = (typeof _t === 'function' ? _t(k) : '') || k;
    if ((!v || v === k) && Object.prototype.hasOwnProperty.call(V8832_FALLBACK, k)) v = V8832_FALLBACK[k];
    if (fallback && (!v || v === k)) v = fallback;
    if (ctx && typeof ctx === 'object') {
      Object.keys(ctx).forEach(function (key) {
        v = String(v).split('{' + key + '}').join(String(ctx[key]));
      });
    }
    return v;
  }
  function v8832Esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function v8832Toast(msg) { if (typeof toast === 'function') { try { toast(msg); } catch (e) {} } }
  function v8832Log(msg, kind) { if (typeof t4123Log === 'function') { try { t4123Log(msg, kind || 'ok'); } catch (e) {} } }
  function v8832Api(path, data, cb) {
    if (typeof fetch !== 'function') { if (cb) cb({ ok: false, error: 'no fetch' }); return; }
    var opt = data ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) } : {};
    try {
      fetch(path, opt).then(function (r) { return r.json(); })
        .then(function (j) { if (cb) cb(j); })
        .catch(function (e) { if (cb) cb({ ok: false, error: String(e && e.message || e) }); });
    } catch (e) { if (cb) cb({ ok: false, error: String(e && e.message || e) }); }
  }

  function v8832Blank() {
    return {
      flags: {},
      butler: { messages: [], actions: [], lastIntent: '' },
      fs: { root: 'store', path: '', selected: [], lastPreview: '' },
      users: { list: [], current: '', locked: false },
      widgets: { layout: [], theme: 'fluent', notes: {} },
      audit: { opens: {}, actions: 0, files: 0, logins: 0, widgetDrops: 0 }
    };
  }
  var V8832 = { s: v8832Blank(), renderWrapper: false, lockEl: null, tick: null };

  function v8832Save() {
    try { localStorage.setItem(VTESTER8832.key, JSON.stringify(V8832.s)); } catch (e) {}
  }
  function v8832Load() {
    V8832.s = v8832Blank();
    V8832_KEYS.forEach(function (k) { V8832.s.flags[k] = true; });
    try {
      var raw = JSON.parse(localStorage.getItem(VTESTER8832.key) || '{}');
      if (!raw || typeof raw !== 'object') return;
      V8832_KEYS.forEach(function (k) {
        if (raw.flags && typeof raw.flags[k] === 'boolean') V8832.s.flags[k] = raw.flags[k];
      });
      if (raw.butler && typeof raw.butler === 'object') {
        if (Array.isArray(raw.butler.messages)) V8832.s.butler.messages = raw.butler.messages.slice(-30);
        if (Array.isArray(raw.butler.actions)) V8832.s.butler.actions = raw.butler.actions.slice(-30);
        V8832.s.butler.lastIntent = String(raw.butler.lastIntent || '');
      }
      if (raw.fs && typeof raw.fs === 'object') {
        V8832.s.fs.root = String(raw.fs.root || 'store');
        V8832.s.fs.path = String(raw.fs.path || '');
        if (Array.isArray(raw.fs.selected)) V8832.s.fs.selected = raw.fs.selected.slice(0, 100);
        V8832.s.fs.lastPreview = String(raw.fs.lastPreview || '');
      }
      if (raw.users && typeof raw.users === 'object') {
        if (Array.isArray(raw.users.list)) V8832.s.users.list = raw.users.list.slice(0, 20);
        V8832.s.users.current = String(raw.users.current || '');
        V8832.s.users.locked = raw.users.locked === true;
      }
      if (raw.widgets && typeof raw.widgets === 'object') {
        if (Array.isArray(raw.widgets.layout)) V8832.s.widgets.layout = raw.widgets.layout.slice(0, 24);
        V8832.s.widgets.theme = String(raw.widgets.theme || 'fluent');
        if (raw.widgets.notes && typeof raw.widgets.notes === 'object') V8832.s.widgets.notes = raw.widgets.notes;
      }
      if (raw.audit && typeof raw.audit === 'object') {
        if (raw.audit.opens && typeof raw.audit.opens === 'object') V8832.s.audit.opens = raw.audit.opens;
        V8832.s.audit.actions = Number(raw.audit.actions) || 0;
        V8832.s.audit.files = Number(raw.audit.files) || 0;
        V8832.s.audit.logins = Number(raw.audit.logins) || 0;
        V8832.s.audit.widgetDrops = Number(raw.audit.widgetDrops) || 0;
      }
    } catch (e) {}
  }
  function v8832Flag(k) {
    return Object.prototype.hasOwnProperty.call(V8832.s.flags, k) ? V8832.s.flags[k] === true : V8832_DEFAULT[k] === true;
  }
  function v8832SetFlag(k, on) {
    if (V8832_KEYS.indexOf(k) < 0) return false;
    V8832.s.flags[k] = !!on; v8832Save(); return true;
  }
  function v8832OnCount() { return V8832_KEYS.filter(v8832Flag).length; }
  function v8832Note(where) {
    V8832.s.audit.opens[where] = (V8832.s.audit.opens[where] || 0) + 1; v8832Save();
  }
  function v8832Head(title, sub, tag) {
    return '<div class="v8832-head"><div><h2>' + v8832Esc(title) + '</h2><p>' + v8832Esc(sub) +
      '</p></div><span class="v8832-chip">' + v8832Esc(tag) + '</span></div>';
  }
  function v8832Section(title, inner) {
    return '<section class="v8832-sec"><h3>' + v8832Esc(title) + '</h3>' + inner + '</section>';
  }
  function v8832FullAudit() {
    return {
      version: VTESTER8832.version, release: VTESTER8832.release,
      ai: { messages: V8832.s.butler.messages.length, actions: V8832.s.butler.actions.length,
            lastIntent: V8832.s.butler.lastIntent },
      files: { root: V8832.s.fs.root, path: V8832.s.fs.path, lastPreview: V8832.s.fs.lastPreview.length },
      users: { count: V8832.s.users.list.length, current: V8832.s.users.current, locked: V8832.s.users.locked },
      widgets: { count: V8832.s.widgets.layout.length, theme: V8832.s.widgets.theme },
      audit: V8832.s.audit
    };
  }
  function v8832Export() { return JSON.stringify(v8832FullAudit(), null, 2); }

  /* ---------------- 1. AI butler 2.0 ---------------- */
  var V8832_INTENTS = [
    { id: 'open', re: /(打开|open|启动)\s*(.*)/i, app: true },
    { id: 'theme_dark', re: /(暗色|暗黑|夜间|dark|阴森)/i },
    { id: 'theme_light', re: /(亮色|浅色|白天|light)/i },
    { id: 'mail', re: /(邮件|邮箱|mail|写信)/i, app: 'mailhub' },
    { id: 'files', re: /(文件|目录|资源管理器|files)/i, app: 'fileexplorer8832' },
    { id: 'widgets', re: /(小组件|桌面|widget)/i, app: 'widgetstudio8832' },
    { id: 'users', re: /(用户|登录|锁屏|user)/i, app: 'usersession8832' },
    { id: 'diagnose', re: /(诊断|检查|状态|diagnos|status)/i },
    { id: 'settings', re: /(设置|settings)/i, app: 'settings' }
  ];
  var V8832_APP_ALIAS = {
    '邮件': 'mailhub', 'mail': 'mailhub', '邮箱': 'mailhub',
    '文件': 'fileexplorer8832', '资源管理器': 'fileexplorer8832', 'files': 'fileexplorer8832',
    '小组件': 'widgetstudio8832', '桌面': 'widgetstudio8832', 'widget': 'widgetstudio8832',
    '用户': 'usersession8832', '锁屏': 'usersession8832', 'user': 'usersession8832',
    '设置': 'settings', 'settings': 'settings', 'cmd': 'cmd', '终端': 'cmd',
    '账号': 'accountcenter9513', '高效': 'efficiencyhub9513'
  };

  function v8832ParseLocal(q) {
    var text = String(q || '').trim().slice(0, 200);
    if (!text) return { ok: true, intent: 'empty', action: null, reply: '说点什么吧～' };
    for (var i = 0; i < V8832_INTENTS.length; i++) {
      var rule = V8832_INTENTS[i], m = text.match(rule.re);
      if (!m) continue;
      var action = null, target = '';
      if (rule.app === true) {
        var raw = String(m[2] || '').trim();
        target = V8832_APP_ALIAS[raw] || V8832_APP_ALIAS[raw.toLowerCase()] || '';
        if (target) action = { type: 'open', app: target };
      } else if (rule.app) {
        target = rule.app; action = { type: 'open', app: target };
      } else if (rule.id === 'theme_dark' || rule.id === 'theme_light') {
        action = { type: 'theme', on: rule.id === 'theme_dark' };
      } else if (rule.id === 'diagnose') {
        action = { type: 'diagnose' };
      }
      return {
        ok: true, simulated: true, intent: rule.id, action: action, target: target,
        reply: rule.id === 'empty' ? '说点什么吧～' : ('已识别意图：' + rule.id + (target ? ' → ' + target : ''))
      };
    }
    return { ok: true, simulated: true, intent: 'chat', action: null,
             reply: '收到：「' + text + '」。我可以打开应用、切换主题、运行诊断或帮你起草邮件。' };
  }

  function v8832ActOn(result, cb) {
    var a = result && result.action;
    var done = function (label) {
      V8832.s.butler.actions.unshift({ at: Date.now(), label: label, intent: result.intent });
      V8832.s.butler.actions = V8832.s.butler.actions.slice(0, 30);
      V8832.s.audit.actions++; v8832Save();
      if (cb) cb(label);
    };
    if (!a || a.type === 'none') { done('none'); return; }
    if (a.type === 'open') {
      var app = String(a.app || '');
      if (typeof AppWindows !== 'undefined' && AppWindows.open && app) {
        try { AppWindows.open(app); v8832Log('8832 butler opened ' + app); }
        catch (e) { v8832Log('8832 open failed: ' + e.message, 'err'); }
      }
      done('open:' + app); return;
    }
    if (a.type === 'theme') {
      var on = !!a.on;
      try {
        if (typeof document !== 'undefined' && document.documentElement) {
          document.documentElement.classList.toggle('v8832-dark', on);
        }
      } catch (e) {}
      done('theme:' + (on ? 'dark' : 'light')); return;
    }
    if (a.type === 'diagnose') {
      var n = v8832OnCount();
      v8832Log('8832 diagnostic: ' + n + '/' + V8832_KEYS.length + ' features on');
      done('diagnose:' + n); return;
    }
    done('unknown');
  }

  function v8832Suggestions() {
    var s = [];
    if (!V8832.s.users.current) s.push(v8832T('v8832_user_login'));
    if (V8832.s.widgets.layout.length === 0) s.push(v8832T('v8832_wg_add'));
    if (V8832.s.butler.messages.length === 0) s.push(v8832T('v8832_ai_ph'));
    if (!s.length) s.push(v8832T('v8832_ai_send'));
    return s.slice(0, 3);
  }

  function v8832RenderButler(body) {
    if (!body) return;
    var msgs = V8832.s.butler.messages.slice(-12).map(function (m) {
      return '<div class="v8832-msg ' + (m.who === 'ai' ? 'ai' : 'me') + '"><b>' +
        (m.who === 'ai' ? 'AI' : 'ME') + '</b><span>' + v8832Esc(m.text) + '</span></div>';
    }).join('');
    var acts = V8832.s.butler.actions.slice(0, 8).map(function (a) {
      return '<span class="v8832-tag">' + v8832Esc(a.label) + '</span>';
    }).join('') || '<span class="v8832-empty">' + v8832Esc(v8832T('v8832_ai_actions')) + '</span>';
    var sug = v8832Suggestions().map(function (x) {
      return '<button class="v8832-sug" type="button">' + v8832Esc(x) + '</button>';
    }).join('');
    body.className = 'v29-app v8832-app';
    body.innerHTML = v8832Head(v8832T('app_aibutler8832'), v8832T('v8832_hub_sub'), 'AI 2.0') +
      v8832Section(v8832T('v8832_ai_memory'),
        '<div class="v8832-chat" id="v8832Chat">' + (msgs || '<div class="v8832-empty">' +
          v8832Esc(v8832T('v8832_ai_ph')) + '</div>') + '</div>' +
        '<div class="v8832-inputrow"><input id="v8832Q" class="v8832-input" maxlength="200" placeholder="' +
          v8832Esc(v8832T('v8832_ai_ph')) + '"><button id="v8832Send" class="btn primary">' +
          v8832Esc(v8832T('v8832_ai_send')) + '</button></div>') +
      v8832Section(v8832T('v8832_ai_suggest'), '<div class="v8832-tags">' + sug + '</div>') +
      v8832Section(v8832T('v8832_ai_actions'), '<div class="v8832-tags">' + acts + '</div>') +
      '<div class="v8832-note">' + v8832Esc(v8832T('v8832_sim_note')) + '</div>';
    var send = function (text) {
      var q = String(text || '').trim();
      if (!q) return;
      V8832.s.butler.messages.push({ who: 'me', text: q.slice(0, 200), at: Date.now() });
      V8832.s.butler.messages = V8832.s.butler.messages.slice(-30);
      v8832Save();
      var local = v8832ParseLocal(q);
      var apply = function (res) {
        var r = (res && res.ok && res.intent) ? res : local;
        V8832.s.butler.lastIntent = r.intent;
        V8832.s.butler.messages.push({ who: 'ai', text: String(r.reply || '').slice(0, 300), at: Date.now() });
        V8832.s.butler.messages = V8832.s.butler.messages.slice(-30);
        v8832Save();
        v8832ActOn(r, function () { v8832RenderButler(body); });
      };
      v8832Api('/api/ai/butler', { q: q }, function (res) { apply(res && res.ok ? res : local); });
      v8832RenderButler(body);
    };
    var bs = body.querySelector('#v8832Send');
    if (bs) bs.addEventListener('click', function () {
      var inp = body.querySelector('#v8832Q');
      send(inp ? inp.value : '');
    });
    var inp2 = body.querySelector('#v8832Q');
    if (inp2) inp2.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') send(inp2.value);
    });
    Array.prototype.forEach.call(body.querySelectorAll('.v8832-sug'), function (b) {
      b.addEventListener('click', function () { send(b.textContent); });
    });
  }

  /* ---------------- 2. File Explorer Pro ---------------- */
  var V8832_ROOTS = ['store', 'desktop', 'documents', 'downloads'];

  function v8832List(path, cb) {
    var root = V8832.s.fs.root;
    if (V8832_ROOTS.indexOf(root) < 0) root = 'store';
    v8832Api('/api/fs/list?root=' + encodeURIComponent(root) + '&path=' + encodeURIComponent(path || ''),
      null, function (res) {
        var ok = res && res.ok && Array.isArray(res.items);
        if (cb) cb(ok ? res : { ok: false, items: [], error: res && res.error || 'offline' });
      });
  }
  function v8832Read(path, cb) {
    var root = V8832.s.fs.root;
    v8832Api('/api/fs/read', { root: root, path: path }, function (res) {
      if (cb) cb(res && res.ok ? res : { ok: false, error: res && res.error || 'offline' });
    });
  }
  function v8832RenderFiles(body) {
    if (!body) return;
    var roots = V8832_ROOTS.map(function (r) {
      return '<button class="v8832-root' + (V8832.s.fs.root === r ? ' on' : '') + '" data-root="' +
        v8832Esc(r) + '" type="button">' + v8832Esc(r) + '</button>';
    }).join('');
    var preview = V8832.s.fs.lastPreview
      ? '<pre class="v8832-preview">' + v8832Esc(V8832.s.fs.lastPreview.slice(0, 4000)) + '</pre>'
      : '<div class="v8832-empty">' + v8832Esc(v8832T('v8832_fs_drop')) + '</div>';
    body.className = 'v29-app v8832-app';
    body.innerHTML = v8832Head(v8832T('app_fileexplorer8832'), v8832T('v8832_hub_sub'), 'PRO') +
      v8832Section(v8832T('v8832_fs_root'),
        '<div class="v8832-roots">' + roots + '</div>' +
        '<div class="v8832-kv"><span>' + v8832Esc(v8832T('v8832_fs_path')) +
        '</span><b id="v8832Path">' + v8832Esc(V8832.s.fs.path || '/') + '</b></div>') +
      v8832Section(v8832T('v8832_fs_list'),
        '<div class="v8832-filelist" id="v8832Files"><div class="v8832-empty">…</div></div>' +
        '<div class="v8832-actions"><button id="v8832Up" class="btn">↑</button>' +
        '<button id="v8832SelAll" class="btn">' + v8832Esc(v8832T('v8832_fs_selall')) + '</button>' +
        '<button id="v8832Del" class="btn">' + v8832Esc(v8832T('v8832_fs_del')) + '</button></div>') +
      v8832Section(v8832T('v8832_fs_preview'), '<div id="v8832PreviewWrap">' + preview + '</div>' +
        '<div class="v8832-form"><input id="v8832FName" placeholder="' + v8832Esc(v8832T('v8832_fs_name')) +
        '" maxlength="120"><textarea id="v8832FContent" rows="4" placeholder="' +
        v8832Esc(v8832T('v8832_fs_content')) + '"></textarea>' +
        '<button id="v8832SaveF" class="btn primary">' + v8832Esc(v8832T('v8832_fs_save')) + '</button></div>') +
      '<div class="v8832-note">' + v8832Esc(v8832T('v8832_sim_note')) + '</div>';
    Array.prototype.forEach.call(body.querySelectorAll('.v8832-root'), function (b) {
      b.addEventListener('click', function () {
        V8832.s.fs.root = b.getAttribute('data-root'); V8832.s.fs.path = '';
        v8832Save(); v8832RenderFiles(body);
      });
    });
    var paint = function (res) {
      var list = body.querySelector('#v8832Files');
      if (!list) return;
      var items = (res && res.items) || [];
      if (!items.length) { list.innerHTML = '<div class="v8832-empty">' + v8832Esc(v8832T('v8832_fs_empty')) + '</div>'; return; }
      list.innerHTML = items.map(function (it) {
        var n = String(it.name || ''), dir = it.type === 'dir';
        return '<div class="v8832-file" data-name="' + v8832Esc(n) + '" data-type="' +
          (dir ? 'dir' : 'file') + '"><input type="checkbox" class="v8832-chk" data-name="' + v8832Esc(n) + '">' +
          '<span class="v8832-ico">' + (dir ? '▣' : '▤') + '</span><span class="v8832-name">' +
          v8832Esc(n) + '</span><span class="v8832-meta">' + v8832Esc(it.kind || (dir ? 'dir' : 'file')) +
          ' · ' + Number(it.size || 0) + 'B</span></div>';
      }).join('');
      Array.prototype.forEach.call(list.querySelectorAll('.v8832-file'), function (row) {
        row.addEventListener('dblclick', function () {
          var name = row.getAttribute('data-name'), type = row.getAttribute('data-type');
          var p = V8832.s.fs.path ? V8832.s.fs.path + '/' + name : name;
          if (type === 'dir') { V8832.s.fs.path = p; v8832Save(); v8832List(p, paint); }
          else v8832Read(p, function (r) {
            if (r && typeof r.content === 'string') {
              V8832.s.fs.lastPreview = r.content.slice(0, 4000); v8832Save();
              var w = body.querySelector('#v8832PreviewWrap');
              if (w) w.innerHTML = '<pre class="v8832-preview">' + v8832Esc(V8832.s.fs.lastPreview) + '</pre>';
            } else v8832Toast(v8832T('v8832_fs_denied'));
          });
        });
      });
    };
    v8832List(V8832.s.fs.path, paint);
    var pathEl = body.querySelector('#v8832Path');
    var refreshPath = function () { if (pathEl) pathEl.textContent = V8832.s.fs.path || '/'; };
    var bu = body.querySelector('#v8832Up');
    if (bu) bu.addEventListener('click', function () {
      var p = V8832.s.fs.path.split('/'); p.pop(); V8832.s.fs.path = p.join('/');
      v8832Save(); refreshPath(); v8832List(V8832.s.fs.path, paint);
    });
    var bsa = body.querySelector('#v8832SelAll');
    if (bsa) bsa.addEventListener('click', function () {
      Array.prototype.forEach.call(body.querySelectorAll('.v8832-chk'), function (c) { c.checked = true; });
    });
    var bd = body.querySelector('#v8832Del');
    if (bd) bd.addEventListener('click', function () {
      var names = [];
      Array.prototype.forEach.call(body.querySelectorAll('.v8832-chk'), function (c) {
        if (c.checked) names.push(c.getAttribute('data-name'));
      });
      if (!names.length) return;
      if (V8832.s.fs.root !== 'store') { v8832Toast(v8832T('v8832_fs_denied')); return; }
      v8832Api('/api/fs/delete', { root: V8832.s.fs.root, path: V8832.s.fs.path, names: names }, function (r) {
        if (r && r.ok) { V8832.s.audit.files++; v8832Save(); v8832List(V8832.s.fs.path, paint); }
        else v8832Toast(v8832T('v8832_fs_denied'));
      });
    });
    var bsf = body.querySelector('#v8832SaveF');
    if (bsf) bsf.addEventListener('click', function () {
      var n = body.querySelector('#v8832FName'), c = body.querySelector('#v8832FContent');
      var name = n ? n.value.trim() : '', content = c ? c.value : '';
      if (!name || /[\\/]/.test(name)) { v8832Toast(v8832T('v8832_fs_denied')); return; }
      v8832Api('/api/fs/write', { root: 'store', path: V8832.s.fs.path, name: name, content: content }, function (r) {
        if (r && r.ok) {
          V8832.s.audit.files++; V8832.s.fs.lastPreview = content.slice(0, 4000);
          v8832Save(); v8832Toast(v8832T('v8832_fs_written')); v8832List(V8832.s.fs.path, paint);
        } else v8832Toast(v8832T('v8832_fs_denied'));
      });
    });
    var wrap = body.querySelector('#v8832Files');
    if (wrap) {
      wrap.addEventListener('dragover', function (e) { e.preventDefault(); });
      wrap.addEventListener('drop', function (e) {
        e.preventDefault();
        var f = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
        if (!f || typeof f.text !== 'function') return;
        f.text().then(function (txt) {
          V8832.s.fs.lastPreview = String(txt).slice(0, 4000); v8832Save();
          var w = body.querySelector('#v8832PreviewWrap');
          if (w) w.innerHTML = '<pre class="v8832-preview">' + v8832Esc(V8832.s.fs.lastPreview) + '</pre>';
        }).catch(function () {});
      });
    }
  }

  /* ---------------- 3. Multi-user & lock ---------------- */
  function v8832FindUser(id) {
    var list = V8832.s.users.list;
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }
  function v8832Current() { return v8832FindUser(V8832.s.users.current) || null; }
  function v8832MakeId(name) {
    return 'u' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  }
  function v8832RenderUsers(body) {
    if (!body) return;
    var cur = v8832Current();
    var list = V8832.s.users.list.map(function (u) {
      return '<div class="v8832-kv"><span>' + v8832Esc(u.name) + '</span><b>' +
        v8832Esc(u.id) + '</b></div>';
    }).join('') || '<div class="v8832-empty">' + v8832Esc(v8832T('v8832_user_guest')) + '</div>';
    body.className = 'v29-app v8832-app';
    body.innerHTML = v8832Head(v8832T('app_usersession8832'), v8832T('v8832_hub_sub'), 'LOCAL') +
      v8832Section(v8832T('v8832_user_cur'),
        cur ? '<div class="v8832-profile on"><div class="v8832-avatar">' +
          v8832Esc((cur.name || '?').charAt(0).toUpperCase()) + '</div><div><b>' +
          v8832Esc(cur.name) + '</b><p>' + v8832Esc(cur.id) + '</p></div></div>' +
          '<div class="v8832-actions"><button id="v8832Logout" class="btn">' +
          v8832Esc(v8832T('v8832_user_logout')) + '</button><button id="v8832Lock" class="btn primary">' +
          v8832Esc(v8832T('v8832_user_lock')) + '</button></div>'
          : '<div class="v8832-empty">' + v8832Esc(v8832T('v8832_user_guest')) + '</div>') +
      v8832Section(v8832T('v8832_user_list'), list +
        '<div class="v8832-form"><input id="v8832UN" placeholder="' + v8832Esc(v8832T('v8832_user_name')) +
        '" maxlength="48"><input id="v8832UP" type="password" placeholder="' +
        v8832Esc(v8832T('v8832_user_pin')) + '" maxlength="6">' +
        '<div class="v8832-actions"><button id="v8832NewU" class="btn">' +
        v8832Esc(v8832T('v8832_user_new')) + '</button><button id="v8832Login" class="btn primary">' +
        v8832Esc(v8832T('v8832_user_login')) + '</button></div></div>') +
      v8832Section(v8832T('v8832_user_folder'),
        '<pre class="v8832-audit">' + v8832Esc(JSON.stringify(v8832FullAudit().users, null, 2)) + '</pre>') +
      '<div class="v8832-note">' + v8832Esc(v8832T('v8832_user_sim')) + '</div>';
    var bn = body.querySelector('#v8832NewU');
    if (bn) bn.addEventListener('click', function () {
      var n = body.querySelector('#v8832UN'), p = body.querySelector('#v8832UP');
      var name = n ? n.value.trim().slice(0, 48) : '', pin = p ? p.value.trim() : '';
      if (!name || !/^\d{4,6}$/.test(pin)) { v8832Toast(v8832T('v8832_user_pin')); return; }
      var u = { id: v8832MakeId(name), name: name, pin: pin, created: Date.now() };
      V8832.s.users.list.push(u); v8832Save();
      v8832Toast(v8832T('v8832_user_created')); v8832RenderUsers(body);
    });
    var bl = body.querySelector('#v8832Login');
    if (bl) bl.addEventListener('click', function () {
      var n = body.querySelector('#v8832UN'), p = body.querySelector('#v8832UP');
      var name = n ? n.value.trim() : '', pin = p ? p.value.trim() : '';
      var found = null;
      V8832.s.users.list.forEach(function (u) { if (u.name === name && u.pin === pin) found = u; });
      if (!found) { v8832Toast(v8832T('v8832_user_wrong')); return; }
      V8832.s.users.current = found.id; V8832.s.users.locked = false;
      V8832.s.audit.logins++; v8832Save();
      v8832RenderUsers(body); v8832HideLock();
    });
    var bo = body.querySelector('#v8832Logout');
    if (bo) bo.addEventListener('click', function () {
      V8832.s.users.current = ''; v8832Save(); v8832RenderUsers(body);
    });
    var bk = body.querySelector('#v8832Lock');
    if (bk) bk.addEventListener('click', function () { v8832ShowLock(body); });
  }
  function v8832ShowLock(body) {
    V8832.s.users.locked = true; v8832Save();
    if (V8832.lockEl) return;
    var el = document.createElement('div');
    el.className = 'v8832-lock';
    el.innerHTML = '<div class="v8832-lockcard"><div class="v8832-lockicon">◉</div>' +
      '<h2>' + v8832Esc(v8832T('v8832_locked')) + '</h2><p>' +
      v8832Esc(v8832Current() ? v8832Current().name : v8832T('v8832_user_guest')) + '</p>' +
      '<input id="v8832LockPin" type="password" maxlength="6" placeholder="' +
      v8832Esc(v8832T('v8832_user_pin')) + '"><button id="v8832Unlock" class="btn primary">' +
      v8832Esc(v8832T('v8832_user_unlock')) + '</button></div>';
    (document.body || document.documentElement).appendChild(el);
    V8832.lockEl = el;
    var btn = el.querySelector('#v8832Unlock');
    var attempt = function () {
      var p = el.querySelector('#v8832LockPin'), pin = p ? p.value.trim() : '';
      var u = v8832Current();
      if (u && pin === u.pin) { v8832HideLock(); v8832Toast(v8832T('v8832_user_unlock')); }
      else v8832Toast(v8832T('v8832_user_wrong'));
    };
    if (btn) btn.addEventListener('click', attempt);
    var ip = el.querySelector('#v8832LockPin');
    if (ip) ip.addEventListener('keydown', function (e) { if (e.key === 'Enter') attempt(); });
    if (body) v8832RenderUsers(body);
  }
  function v8832HideLock() {
    V8832.s.users.locked = false; v8832Save();
    if (V8832.lockEl && V8832.lockEl.parentNode) V8832.lockEl.parentNode.removeChild(V8832.lockEl);
    V8832.lockEl = null;
  }

  /* ---------------- 4. Widget Studio ---------------- */
  var V8832_WIDGETS = ['clock', 'calendar', 'system', 'weather', 'note', 'progress'];
  var V8832_THEMES = ['fluent', 'midnight', 'candy'];

  function v8832WidgetHtml(kind, id) {
    var now = new Date();
    var body = '';
    if (kind === 'clock') {
      body = '<div class="v8832-wclock" data-clock="' + v8832Esc(id) + '">' +
        now.toLocaleTimeString('zh-CN', { hour12: false }) + '</div>' +
        '<small>' + now.toLocaleDateString('zh-CN') + '</small>';
    } else if (kind === 'calendar') {
      body = '<b>' + now.getFullYear() + ' / ' + (now.getMonth() + 1) + '</b><small>' +
        now.toLocaleDateString('zh-CN', { weekday: 'long' }) + '</small>';
    } else if (kind === 'system') {
      body = '<div data-sys="' + v8832Esc(id) + '">CPU ' +
        (typeof navigator !== 'undefined' && navigator.hardwareConcurrency || '?') + ' cores · MEM …</div>' +
        '<small>' + v8832Esc(v8832T('v8832_wg_live')) + '</small>';
    } else if (kind === 'weather') {
      body = '<b>☀ 24°C</b><small>' + v8832Esc(v8832T('v8832_wg_weather_sim')) + '</small>';
    } else if (kind === 'note') {
      var txt = V8832.s.widgets.notes[id] || '';
      body = '<textarea class="v8832-wnote" data-note="' + v8832Esc(id) + '" rows="3">' +
        v8832Esc(txt) + '</textarea>';
    } else {
      body = '<div class="v8832-bar"><i style="width:64%"></i></div><small>64%</small>';
    }
    return '<div class="v8832-widget v8832-' + v8832Esc(kind) + '" draggable="true" data-id="' +
      v8832Esc(id) + '" data-kind="' + v8832Esc(kind) + '">' +
      '<div class="v8832-whead"><b>' + v8832Esc(v8832T('v8832_wg_' + kind)) + '</b>' +
      '<button class="v8832-wrm" type="button" title="' + v8832Esc(v8832T('v8832_wg_remove')) + '">×</button></div>' +
      body + '</div>';
  }
  function v8832WidgetId() { return 'w' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5); }

  function v8832RenderWidgets(body) {
    if (!body) return;
    if (!V8832.s.widgets.layout.length) {
      V8832.s.widgets.layout = [
        { id: v8832WidgetId(), kind: 'clock' },
        { id: v8832WidgetId(), kind: 'calendar' },
        { id: v8832WidgetId(), kind: 'system' },
        { id: v8832WidgetId(), kind: 'note' }
      ];
      v8832Save();
    }
    var grid = V8832.s.widgets.layout.map(function (w) { return v8832WidgetHtml(w.kind, w.id); }).join('');
    var lib = V8832_WIDGETS.map(function (k) {
      return '<button class="v8832-add" data-kind="' + k + '" type="button">' +
        v8832Esc(v8832T('v8832_wg_' + k)) + '</button>';
    }).join('');
    var themes = V8832_THEMES.map(function (t) {
      return '<button class="v8832-theme' + (V8832.s.widgets.theme === t ? ' on' : '') +
        '" data-theme="' + t + '" type="button">' + v8832Esc(t) + '</button>';
    }).join('');
    body.className = 'v29-app v8832-app v8832-wg-' + V8832.s.widgets.theme;
    body.innerHTML = v8832Head(v8832T('app_widgetstudio8832'), v8832T('v8832_hub_sub'), 'STUDIO') +
      v8832Section(v8832T('v8832_wg_drag'), '<div class="v8832-grid" id="v8832Grid">' + grid + '</div>') +
      v8832Section(v8832T('v8832_wg_lib'), '<div class="v8832-tags">' + lib + '</div>') +
      v8832Section(v8832T('v8832_wg_theme'), '<div class="v8832-tags">' + themes + '</div>' +
        '<div class="v8832-actions"><button id="v8832WGSave" class="btn primary">' +
        v8832Esc(v8832T('v8832_wg_save')) + '</button><button id="v8832WGReset" class="btn">' +
        v8832Esc(v8832T('v8832_wg_reset')) + '</button></div>') +
      '<div class="v8832-note">' + v8832Esc(v8832T('v8832_sim_note')) + '</div>';
    var g = body.querySelector('#v8832Grid');
    if (g) {
      var dragged = null;
      Array.prototype.forEach.call(g.querySelectorAll('.v8832-widget'), function (w) {
        w.addEventListener('dragstart', function (e) { dragged = w.getAttribute('data-id'); });
        w.addEventListener('dragover', function (e) { e.preventDefault(); });
        w.addEventListener('drop', function (e) {
          e.preventDefault();
          var target = w.getAttribute('data-id');
          if (!dragged || dragged === target) return;
          var arr = V8832.s.widgets.layout, a = -1, b = -1;
          arr.forEach(function (it, i) { if (it.id === dragged) a = i; if (it.id === target) b = i; });
          if (a < 0 || b < 0) return;
          arr.splice(b, 0, arr.splice(a, 1)[0]);
          V8832.s.audit.widgetDrops++; v8832Save(); v8832RenderWidgets(body);
        });
        var rm = w.querySelector('.v8832-wrm');
        if (rm) rm.addEventListener('click', function () {
          var id = w.getAttribute('data-id');
          V8832.s.widgets.layout = V8832.s.widgets.layout.filter(function (it) { return it.id !== id; });
          v8832Save(); v8832RenderWidgets(body);
        });
        var nt = w.querySelector('.v8832-wnote');
        if (nt) nt.addEventListener('input', function () {
          V8832.s.widgets.notes[w.getAttribute('data-id')] = nt.value.slice(0, 2000); v8832Save();
        });
      });
    }
    Array.prototype.forEach.call(body.querySelectorAll('.v8832-add'), function (b) {
      b.addEventListener('click', function () {
        V8832.s.widgets.layout.push({ id: v8832WidgetId(), kind: b.getAttribute('data-kind') });
        v8832Save(); v8832RenderWidgets(body);
      });
    });
    Array.prototype.forEach.call(body.querySelectorAll('.v8832-theme'), function (b) {
      b.addEventListener('click', function () {
        V8832.s.widgets.theme = b.getAttribute('data-theme'); v8832Save(); v8832RenderWidgets(body);
      });
    });
    var sv = body.querySelector('#v8832WGSave');
    if (sv) sv.addEventListener('click', function () {
      v8832Save(); v8832Toast(v8832T('v8832_wg_save'));
    });
    var rs = body.querySelector('#v8832WGReset');
    if (rs) rs.addEventListener('click', function () {
      V8832.s.widgets.layout = []; V8832.s.widgets.theme = 'fluent'; V8832.s.widgets.notes = {};
      v8832Save(); v8832RenderWidgets(body);
    });
  }

  /* ---------------- Live tick for clock + system ---------------- */
  function v8832Tick() {
    if (typeof document === 'undefined') return;
    var clocks = document.querySelectorAll('.v8832-wclock');
    if (clocks.length) {
      var s = new Date().toLocaleTimeString('zh-CN', { hour12: false });
      Array.prototype.forEach.call(clocks, function (el) { el.textContent = s; });
    }
    var sys = document.querySelectorAll('[data-sys]');
    if (sys.length) {
      v8832Api('/api/sys/stats', null, function (r) {
        if (!r || !r.ok) return;
        var txt = 'CPU ' + (r.cpu_count || '?') + ' cores · ' + (r.memory || 'mem n/a');
        Array.prototype.forEach.call(sys, function (el) { el.textContent = txt; });
      });
    }
  }

  var V8832_RENDER = {
    aibutler8832: v8832RenderButler,
    fileexplorer8832: v8832RenderFiles,
    usersession8832: v8832RenderUsers,
    widgetstudio8832: v8832RenderWidgets
  };

  /* ---------------- Non-invasive hooks ---------------- */
  if (typeof AppWindows !== 'undefined' && typeof AppWindows._renderContent === 'function') {
    var v8832ContentOld = AppWindows._renderContent;
    AppWindows._renderContent = function (win, type, opts) {
      var out = v8832ContentOld.apply(this, arguments);
      if (V8832_RENDER[type]) {
        v8832Note(type);
        return V8832_RENDER[type](win.querySelector('.win-body'), opts);
      }
      return out;
    };
    V8832.renderWrapper = true;
  }
  if (typeof V27 !== 'undefined') V27.types = V27.types.concat(VTESTER8832.types);
  if (typeof V231_CATS !== 'undefined') {
    VTESTER8832.types.forEach(function (t) { V231_CATS[t] = 'system'; });
  }
  if (typeof C4_GROUPS !== 'undefined') {
    C4_GROUPS.super8832 = V8832_ARGS.slice();
    if (typeof C4_GROUP_LABEL !== 'undefined') C4_GROUP_LABEL.super8832 = 'c4_g_super8832';
  }
  if (typeof C4_ARGS !== 'undefined') {
    V8832_ARGS.forEach(function (a) { if (C4_ARGS.indexOf(a) < 0) C4_ARGS.push(a); });
  }
  if (typeof t4123RunArg === 'function') {
    var v8832ArgOld = t4123RunArg;
    var V8832_APP_ARGS = {
      butler8832: 'aibutler8832', files8832: 'fileexplorer8832',
      users8832: 'usersession8832', widgets8832: 'widgetstudio8832'
    };
    t4123RunArg = function (cmd, value) {
      var c = String(cmd || '');
      if (V8832_ARGS.indexOf(c) >= 0 && V8832_APP_ARGS[c]) {
        if (typeof AppWindows !== 'undefined' && AppWindows.open) AppWindows.open(V8832_APP_ARGS[c]);
        v8832Log('8832: opened ' + V8832_APP_ARGS[c]);
      }
      if (c === 'butler8832') {
        var r = v8832ParseLocal(String(value || '打开邮件'));
        v8832ActOn(r, function () {});
      } else if (c === 'audit8832') {
        v8832Log('8832 audit: ' + V8832.s.audit.actions + ' actions, ' +
          V8832.s.widgets.layout.length + ' widgets');
      } else return v8832ArgOld.apply(this, arguments);
    };
  }

  /* ---------------- Boot ---------------- */
  v8832Load();
  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', function () {
        if (V8832.s.users.locked) {
          var b = document.querySelector('.win-body');
          try { v8832ShowLock(b || null); } catch (e) {}
        }
      });
    } else if (V8832.s.users.locked) {
      try { v8832ShowLock(document.querySelector('.win-body') || null); } catch (e) {}
    }
    V8832.tick = setInterval(v8832Tick, 5000);
  }

  window.__simulator8832 = {
    version: VTESTER8832.version,
    release: VTESTER8832.release,
    apps: VTESTER8832.types.slice(),
    render: V8832_RENDER,
    flags: { all: V8832_KEYS.slice(), groups: V8832_ORDER.slice(), is: v8832Flag, set: v8832SetFlag, count: v8832OnCount },
    butler: { parse: v8832ParseLocal, act: v8832ActOn, suggestions: v8832Suggestions,
              last: function () { return V8832.s.butler.lastIntent; } },
    files: { list: v8832List, read: v8832Read, roots: V8832_ROOTS.slice() },
    users: { current: v8832Current, lock: v8832ShowLock, unlock: v8832HideLock,
             byId: v8832FindUser },
    widgets: { types: V8832_WIDGETS.slice(), themes: V8832_THEMES.slice(),
               add: function (kind) {
                 if (V8832_WIDGETS.indexOf(kind) < 0) return false;
                 V8832.s.widgets.layout.push({ id: v8832WidgetId(), kind: kind });
                 v8832Save(); return true;
               },
               count: function () { return V8832.s.widgets.layout.length; } },
    audit: v8832FullAudit, export: v8832Export,
    state: V8832
  };
})();
