  /* ============================================================
     Windows Simulator Tester 26340.9513 — Efficiency & Account Edition
     Developer Release, Beta 1 (December 7).

     Four big changes, all non-invasive:
       1. App cleanup — retire duplicate / low-use apps and promote a
          high-frequency set into the start menu (DOM-only, no rebuild).
       2. Account concept — a local account center with sign-in state,
          profile and a data snapshot. Explicitly simulated.
       3. AI mail fill — inject an "AI fill" button into the existing
          mailhub composer that drafts recipient + subject + body from a
          short hint. Via /api/ai/mailfill when served, local fallback
          offline. Clearly labelled as generated text, never auto-sends.
       4. Everything from 8130 / 8709 / 9876 / 0564 / 2901 / 5013 stays.
     ============================================================ */
  (function () {
  var VTESTER9513 = {
    version: '36.0.26340.9513',
    release: 'Efficiency & Account Edition',
    types: ['accountcenter9513', 'efficiencyhub9513'],
    key: 'win11_tester9513_state'
  };

  /* Retired apps: duplicates and low-use tools hidden from the start menu.
     They are never deleted from disk/state — only de-listed, reversible. */
  var V9513_RETIRED = ['paint2', 'weather2', 'notify2', 'run2', 'sticky',
                       'sniptool', 'realfiles', 'superhub3265', 'superhub5032',
                       'superhub6012', 'superhub7001', 'superhub8001',
                       'superhub8130', 'superhub8709', 'superhub9876'];
  /* High-frequency apps merged into one promoted group. */
  var V9513_FREQUENT = ['mailhub', 'filemanager', 'edge', 'settings',
                        'cmd', 'copilotx', 'search', 'controlcenter'];

  var V9513_GROUPS = {
    apps: ['appCleanup', 'frequentGroup', 'retireList'],
    account: ['accountSignin', 'accountProfile', 'accountSnapshot'],
    ai: ['aiMailFill', 'aiMailPreview', 'aiLabel']
  };
  var V9513_ORDER = ['apps', 'account', 'ai'];
  var V9513_DEFAULT = {};
  V9513_ORDER.forEach(function (g) {
    V9513_GROUPS[g].forEach(function (k) { V9513_DEFAULT[k] = true; });
  });
  var V9513_KEYS = Object.keys(V9513_DEFAULT);
  var V9513_ARGS = ['acc9513', 'apps9513', 'aifill9513', 'audit9513'];

  var V9513_BLANK_ACCOUNT = {
    signed: false, name: '', email: '', avatar: '', provider: 'local',
    since: 0, lastSignIn: 0
  };

  function v9513Blank() {
    return {
      flags: {},
      account: {
        signed: false, name: '', email: '', avatar: '', provider: 'local',
        since: 0, lastSignIn: 0
      },
      cleanup: { applied: true, retired: [], frequent: V9513_FREQUENT.slice(), hiddenCount: 0 },
      ai: { lastHint: '', lastFill: null, fills: 0, applied: 0 },
      audit: { opens: {}, appClicks: {}, aifills: 0, signins: 0, signouts: 0 }
    };
  }
  var V9513 = { s: v9513Blank(), renderWrapper: false, aiWrapper: false, startWrapper: false };

  /* Built-in zh-CN fallback so 9513 screens never show raw keys when the
     language pack is still loading (same class of bug fixed in 2901/7001). */
  var V9513_FALLBACK = {
    'app_accountcenter9513': '账号中心',
    'app_efficiencyhub9513': '高效中心',
    'v9513_acct_signin': '登录本地账号',
    'v9513_acct_signout': '退出登录',
    'v9513_acct_signed': '已登录',
    'v9513_acct_guest': '未登录（访客）',
    'v9513_acct_name': '显示名称',
    'v9513_acct_email': '邮箱地址',
    'v9513_acct_save': '保存资料',
    'v9513_acct_sim': '本地模拟账号：资料只保存在这台设备上，不会上传到任何服务器。',
    'v9513_apps_title': '应用精简与高频并入',
    'v9513_apps_retired': '已退役（从开始菜单移除）',
    'v9513_apps_frequent': '高频应用（已并入）',
    'v9513_apps_restore': '恢复全部应用',
    'v9513_apps_apply': '应用精简',
    'v9513_apps_hint': '重复的旧版工具被隐藏而非删除；随时可一键恢复。',
    'v9513_ai_title': 'AI 自动填写邮箱',
    'v9513_ai_hint': '输入一句话，AI 会生成收件人、主题与正文草稿。仅生成草稿，绝不自动发送。',
    'v9513_ai_btn': 'AI 填写',
    'v9513_ai_generated': 'AI 生成的草稿（请确认后再发送）',
    'v9513_ai_apply': '填入邮件',
    'v9513_ai_sim': '本地模拟生成：不联网、不读取你的真实邮件。',
    'v9513_hub_sub': '账号、应用精简与 AI 邮件助手，一个入口管理。',
    'v9513_audit': '审计快照'
  };

  function v9513T(k, fallback, ctx) {
    var v = (typeof _t === 'function' ? _t(k) : '') || k;
    if ((!v || v === k) && Object.prototype.hasOwnProperty.call(V9513_FALLBACK, k)) v = V9513_FALLBACK[k];
    if (fallback && (!v || v === k)) v = fallback;
    if (ctx && typeof ctx === 'object') {
      Object.keys(ctx).forEach(function (key) {
        v = String(v).split('{' + key + '}').join(String(ctx[key]));
      });
    }
    return v;
  }
  function v9513Esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function v9513Toast(msg) { if (typeof toast === 'function') { try { toast(msg); } catch (e) {} } }
  function v9513Log(msg, kind) { if (typeof t4123Log === 'function') { try { t4123Log(msg, kind || 'ok'); } catch (e) {} } }
  function v9513Save() {
    try { localStorage.setItem(VTESTER9513.key, JSON.stringify(V9513.s)); } catch (e) {}
  }
  function v9513Load() {
    V9513.s = v9513Blank();
    V9513_KEYS.forEach(function (k) { V9513.s.flags[k] = true; });
    try {
      var raw = JSON.parse(localStorage.getItem(VTESTER9513.key) || '{}');
      if (raw && typeof raw === 'object') {
        V9513_KEYS.forEach(function (k) {
          if (raw.flags && typeof raw.flags[k] === 'boolean') V9513.s.flags[k] = raw.flags[k];
        });
        if (raw.account && typeof raw.account === 'object') {
          ['signed', 'name', 'email', 'avatar', 'provider', 'since', 'lastSignIn'].forEach(function (k) {
            if (typeof raw.account[k] === typeof V9513_BLANK_ACCOUNT[k]) V9513.s.account[k] = raw.account[k];
          });
        }
        if (raw.cleanup && typeof raw.cleanup === 'object') {
          V9513.s.cleanup.applied = raw.cleanup.applied !== false;
          if (Array.isArray(raw.cleanup.retired)) V9513.s.cleanup.retired = raw.cleanup.retired.slice(0, V9513_RETIRED.length);
          if (Array.isArray(raw.cleanup.frequent)) V9513.s.cleanup.frequent = raw.cleanup.frequent.slice(0, V9513_FREQUENT.length);
          V9513.s.cleanup.hiddenCount = Number(raw.cleanup.hiddenCount) || 0;
        }
        if (raw.ai && typeof raw.ai === 'object') {
          V9513.s.ai.lastHint = String(raw.ai.lastHint || '');
          V9513.s.ai.fills = Number(raw.ai.fills) || 0;
          V9513.s.ai.applied = Number(raw.ai.applied) || 0;
          if (raw.ai.lastFill && typeof raw.ai.lastFill === 'object') V9513.s.ai.lastFill = raw.ai.lastFill;
        }
      }
    } catch (e) {}
  }
  function v9513Flag(k) {
    return Object.prototype.hasOwnProperty.call(V9513.s.flags, k) ? V9513.s.flags[k] === true : V9513_DEFAULT[k] === true;
  }
  function v9513SetFlag(k, on) {
    if (V9513_KEYS.indexOf(k) < 0) return false;
    V9513.s.flags[k] = !!on; v9513Save(); return true;
  }
  function v9513OnCount() { return V9513_KEYS.filter(v9513Flag).length; }
  function v9513Note(where) {
    V9513.s.audit.opens[where] = (V9513.s.audit.opens[where] || 0) + 1; v9513Save();
  }
  function v9513Head(title, sub, tag) {
    return '<div class="v9513-head"><div><h2>' + v9513Esc(title) + '</h2><p>' + v9513Esc(sub) +
      '</p></div><span class="v9513-chip">' + v9513Esc(tag || '9513') + '</span></div>';
  }
  function v9513Section(title, inner) {
    return '<section class="v9513-sec"><h3>' + v9513Esc(title) + '</h3>' + inner + '</section>';
  }
  function v9513Api(path, data, cb) {
    if (typeof fetch !== 'function') { if (cb) cb({ ok: false, error: 'no fetch' }); return; }
    var opt = data ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) } : {};
    try {
      fetch(path, opt).then(function (r) { return r.json(); })
        .then(function (j) { if (cb) cb(j); })
        .catch(function (e) { if (cb) cb({ ok: false, error: String(e && e.message || e) }); });
    } catch (e) { if (cb) cb({ ok: false, error: String(e && e.message || e) }); }
  }

  /* ---------------- Account ---------------- */
  function v9513SignIn(name, email, cb) {
    var a = V9513.s.account;
    a.name = String(name || '').trim().slice(0, 48) || 'Tester';
    a.email = String(email || '').trim().slice(0, 120);
    if (a.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(a.email)) {
      if (cb) cb({ ok: false, error: 'invalid email' }); return;
    }
    a.avatar = a.name.charAt(0).toUpperCase();
    a.signed = true; a.provider = 'local';
    a.since = a.since || Date.now(); a.lastSignIn = Date.now();
    V9513.s.audit.signins++; v9513Save();
    v9513Toast(v9513T('v9513_acct_signed'));
    if (cb) cb({ ok: true, account: a });
  }
  function v9513SignOut(cb) {
    var a = V9513.s.account;
    a.signed = false; a.lastSignIn = 0;
    V9513.s.audit.signouts++; v9513Save();
    v9513Toast(v9513T('v9513_acct_guest'));
    if (cb) cb({ ok: true });
  }
  function v9513RenderAccount(body) {
    if (!body) return;
    var a = V9513.s.account;
    var info = a.signed
      ? '<div class="v9513-profile on"><div class="v9513-avatar">' + v9513Esc(a.avatar || (a.name || '?').charAt(0)) + '</div>' +
        '<div><b>' + v9513Esc(a.name) + '</b><p>' + v9513Esc(a.email || v9513T('v9513_acct_guest')) + '</p>' +
        '<small>' + v9513Esc(v9513T('v9513_acct_signed')) + ' · ' + v9513Esc(a.provider) + '</small></div></div>'
      : '<div class="v9513-empty">' + v9513Esc(v9513T('v9513_acct_guest')) + '</div>';
    var form = a.signed
      ? '<div class="v9513-kv"><span>' + v9513Esc(v9513T('v9513_acct_name')) + '</span><b>' + v9513Esc(a.name) + '</b></div>' +
        '<div class="v9513-kv"><span>' + v9513Esc(v9513T('v9513_acct_email')) + '</span><b>' + v9513Esc(a.email || '—') + '</b></div>' +
        '<div class="v9513-actions"><button id="v9513SignOut" class="btn">' + v9513Esc(v9513T('v9513_acct_signout')) + '</button></div>'
      : '<div class="v9513-form"><input id="v9513Name" placeholder="' + v9513Esc(v9513T('v9513_acct_name')) + '" maxlength="48">' +
        '<input id="v9513Email" type="email" placeholder="' + v9513Esc(v9513T('v9513_acct_email')) + '" maxlength="120">' +
        '<div class="v9513-actions"><button id="v9513SignIn" class="btn primary">' + v9513Esc(v9513T('v9513_acct_signin')) + '</button></div></div>';
    body.className = 'v29-app v9513-app';
    body.innerHTML = v9513Head(v9513T('app_accountcenter9513'), v9513T('v9513_hub_sub'), 'ACCOUNT') +
      v9513Section(v9513T('v9513_acct_signin'), info + form) +
      '<div class="v9513-note">' + v9513Esc(v9513T('v9513_acct_sim')) + '</div>' +
      v9513Section(v9513T('v9513_audit'), '<pre class="v9513-audit">' + v9513Esc(JSON.stringify(v9513FullAudit(), null, 2)) + '</pre>');
    var bi = body.querySelector('#v9513SignIn');
    if (bi) bi.addEventListener('click', function () {
      var n = body.querySelector('#v9513Name'), e = body.querySelector('#v9513Email');
      v9513SignIn(n ? n.value : '', e ? e.value : '', function (r) {
        if (!r.ok) { v9513Toast('invalid email'); return; }
        v9513RenderAccount(body);
      });
    });
    var bo = body.querySelector('#v9513SignOut');
    if (bo) bo.addEventListener('click', function () { v9513SignOut(function () { v9513RenderAccount(body); }); });
  }

  /* ---------------- App cleanup ---------------- */
  function v9513ApplyCleanup(cb) {
    V9513.s.cleanup.applied = true;
    V9513.s.cleanup.retired = V9513_RETIRED.slice();
    V9513.s.cleanup.frequent = V9513_FREQUENT.slice();
    v9513Save(); v9513DecorateStart();
    if (cb) cb({ ok: true, hidden: V9513_RETIRED.length, frequent: V9513_FREQUENT.length });
  }
  function v9513RestoreApps(cb) {
    V9513.s.cleanup.applied = false;
    V9513.s.cleanup.retired = []; V9513.s.cleanup.hiddenCount = 0;
    v9513Save(); v9513DecorateStart();
    if (cb) cb({ ok: true });
  }
  function v9513DecorateStart() {
    if (typeof document === 'undefined') return;
    var grid = document.querySelector('#startMenu .sm-grid');
    if (!grid) return;
    var c = V9513.s.cleanup;
    var tiles = grid.querySelectorAll('.sm-app');
    var hidden = 0;
    for (var i = 0; i < tiles.length; i++) {
      var t = tiles[i], key = t.getAttribute('data-open');
      var retire = c.applied && V9513_RETIRED.indexOf(key) >= 0;
      var frequent = c.applied && V9513_FREQUENT.indexOf(key) >= 0;
      if (retire) { t.classList.add('v9513-retired'); t.style.display = 'none'; hidden++; }
      else t.classList.remove('v9513-retired'), t.style.display = '';
      if (frequent) t.classList.add('v9513-frequent');
      else t.classList.remove('v9513-frequent');
    }
    if (c.hiddenCount !== hidden) { c.hiddenCount = hidden; v9513Save(); }
  }
  function v9513RenderEfficiency(body) {
    if (!body) return;
    var c = V9513.s.cleanup;
    var retiredHtml = V9513_RETIRED.map(function (a) {
      return '<span class="v9513-tag">' + v9513Esc(a) + '</span>';
    }).join('');
    var frequentHtml = V9513_FREQUENT.map(function (a) {
      return '<span class="v9513-tag hot">' + v9513Esc(a) + '</span>';
    }).join('');
    body.className = 'v29-app v9513-app';
    body.innerHTML = v9513Head(v9513T('app_efficiencyhub9513'), v9513T('v9513_hub_sub'), 'EFFICIENCY') +
      v9513Section(v9513T('v9513_apps_title'),
        '<div class="v9513-kv"><span>' + v9513Esc(v9513T('v9513_apps_retired')) + '</span><b>' + V9513_RETIRED.length + '</b></div>' +
        '<div class="v9513-tags">' + retiredHtml + '</div>' +
        '<div class="v9513-kv"><span>' + v9513Esc(v9513T('v9513_apps_frequent')) + '</span><b>' + V9513_FREQUENT.length + '</b></div>' +
        '<div class="v9513-tags">' + frequentHtml + '</div>' +
        '<div class="v9513-actions"><button id="v9513Apply" class="btn primary">' + v9513Esc(v9513T('v9513_apps_apply')) + '</button>' +
        '<button id="v9513Restore" class="btn">' + v9513Esc(v9513T('v9513_apps_restore')) + '</button></div>' +
        '<div class="v9513-note">' + v9513Esc(v9513T('v9513_apps_hint')) + '</div>') +
      v9513Section(v9513T('v9513_audit'), '<pre class="v9513-audit">' + v9513Esc(JSON.stringify(v9513FullAudit(), null, 2)) + '</pre>');
    var ba = body.querySelector('#v9513Apply');
    if (ba) ba.addEventListener('click', function () { v9513ApplyCleanup(function () { v9513RenderEfficiency(body); }); });
    var br = body.querySelector('#v9513Restore');
    if (br) br.addEventListener('click', function () { v9513RestoreApps(function () { v9513RenderEfficiency(body); }); });
  }

  /* ---------------- AI mail fill ---------------- */
  function v9513LocalFill(hint) {
    var h = String(hint || '').trim().slice(0, 120) || '项目进度';
    return {
      ok: true, simulated: true,
      to: 'team@example.com',
      subject: '关于「' + h + '」的更新',
      body: '你好，\n\n这里有一份关于「' + h + '」的简要更新：\n\n1. 当前进展：按计划推进中。\n2. 下一步：确认细节并同步给相关同事。\n\n如有补充，欢迎回复。\n\n谢谢！',
      hint: h
    };
  }
  function v9513AiFill(hint, cb) {
    var h = String(hint || '').trim().slice(0, 120);
    V9513.s.ai.lastHint = h; V9513.s.ai.fills++;
    v9513Save();
    v9513Api('/api/ai/mailfill', { hint: h }, function (res) {
      var fill = (res && res.ok && res.to && res.subject && res.body)
        ? res : v9513LocalFill(h);
      fill.simulated = true;
      V9513.s.ai.lastFill = fill; v9513Save();
      V9513.s.audit.aifills++; v9513Save();
      if (cb) cb(fill);
    });
  }
  function v9513InjectComposer(body) {
    if (!body || V9513.s.ai.lastFill === undefined) return;
    var composer = body.querySelector('.v36a3-composer');
    if (!composer || composer.querySelector('.v9513-aibar')) return;
    var bar = document.createElement('div');
    bar.className = 'v9513-aibar';
    bar.innerHTML = '<input class="v9513-aihint" placeholder="' + v9513Esc(v9513T('v9513_ai_hint')) + '" maxlength="120">' +
      '<button class="v9513-aibtn" type="button">' + v9513Esc(v9513T('v9513_ai_btn')) + '</button>' +
      '<span class="v9513-aiout"></span>';
    var foot = composer.querySelector('.v9513-cfoot') || composer.querySelector('.v36a3-cfoot');
    if (foot) composer.insertBefore(bar, foot); else composer.appendChild(bar);
    var input = bar.querySelector('.v9513-aihint');
    var btn = bar.querySelector('.v9513-aibtn');
    var out = bar.querySelector('.v9513-aiout');
    if (btn) btn.addEventListener('click', function () {
      var hint = input ? input.value : '';
      v9513AiFill(hint, function (fill) {
        if (out) out.innerHTML = '<b>' + v9513Esc(v9513T('v9513_ai_generated')) + '</b>' +
          '<span>' + v9513Esc(fill.to) + ' · ' + v9513Esc(fill.subject) + '</span>' +
          '<button class="v9513-aiapply" type="button">' + v9513Esc(v9513T('v9513_ai_apply')) + '</button>' +
          '<small>' + v9513Esc(v9513T('v9513_ai_sim')) + '</small>';
        var ap = out.querySelector('.v9513-aiapply');
        if (ap) ap.addEventListener('click', function () {
          var to = composer.querySelector('#v36a3To');
          var sub = composer.querySelector('#v36a3Subject');
          var txt = composer.querySelector('#v36a3Body');
          if (to) { to.value = fill.to; to.dispatchEvent(new Event('input', { bubbles: true })); }
          if (sub) { sub.value = fill.subject; sub.dispatchEvent(new Event('input', { bubbles: true })); }
          if (txt) { txt.value = fill.body; txt.dispatchEvent(new Event('input', { bubbles: true })); }
          V9513.s.ai.applied++; V9513.s.ai.lastFill = fill; v9513Save();
          v9513Toast(v9513T('v9513_ai_generated'));
        });
      });
    });
    if (V9513.s.ai.lastFill && out) {
      var f = V9513.s.ai.lastFill;
      out.innerHTML = '<b>' + v9513Esc(v9513T('v9513_ai_generated')) + '</b><span>' +
        v9513Esc(f.to) + ' · ' + v9513Esc(f.subject) + '</span><small>' +
        v9513Esc(v9513T('v9513_ai_sim')) + '</small>';
    }
  }

  /* ---------------- Audit / export ---------------- */
  function v9513FullAudit() {
    return {
      version: VTESTER9513.version, release: VTESTER9513.release,
      account: { signed: V9513.s.account.signed, name: V9513.s.account.name, email: V9513.s.account.email },
      cleanup: { applied: V9513.s.cleanup.applied, retired: V9513.s.cleanup.retired.length,
                 frequent: V9513.s.cleanup.frequent.length, hidden: V9513.s.cleanup.hiddenCount },
      ai: { fills: V9513.s.ai.fills, applied: V9513.s.ai.applied, lastHint: V9513.s.ai.lastHint },
      audit: V9513.s.audit
    };
  }
  function v9513Export() { return JSON.stringify(v9513FullAudit(), null, 2); }

  var V9513_RENDER = {
    accountcenter9513: v9513RenderAccount,
    efficiencyhub9513: v9513RenderEfficiency
  };

  /* ---------------- Non-invasive hooks ---------------- */
  if (typeof AppWindows !== 'undefined' && typeof AppWindows._renderContent === 'function') {
    var v9513ContentOld = AppWindows._renderContent;
    AppWindows._renderContent = function (win, type, opts) {
      var out = v9513ContentOld.apply(this, arguments);
      if (V9513_RENDER[type]) { v9513Note(type); return V9513_RENDER[type](win.querySelector('.win-body'), opts); }
      if (type === 'mailhub') {
        var body = win.querySelector('.win-body');
        try { v9513InjectComposer(body); } catch (e) {}
        V9513.aiWrapper = true;
      }
      return out;
    };
    V9513.renderWrapper = true;
  }
  if (typeof V27 !== 'undefined') V27.types = V27.types.concat(VTESTER9513.types);
  if (typeof V231_CATS !== 'undefined') {
    VTESTER9513.types.forEach(function (t) { V231_CATS[t] = 'system'; });
  }
  if (typeof C4_GROUPS !== 'undefined') {
    C4_GROUPS.super9513 = V9513_ARGS.slice();
    if (typeof C4_GROUP_LABEL !== 'undefined') C4_GROUP_LABEL.super9513 = 'c4_g_super9513';
  }
  if (typeof C4_ARGS !== 'undefined') {
    V9513_ARGS.forEach(function (a) { if (C4_ARGS.indexOf(a) < 0) C4_ARGS.push(a); });
  }
  if (typeof t4123RunArg === 'function') {
    var v9513ArgOld = t4123RunArg;
    var V9513_APP_ARGS = { acc9513: 'accountcenter9513', apps9513: 'efficiencyhub9513',
                           aifill9513: 'mailhub' };
    t4123RunArg = function (cmd, value) {
      var c = String(cmd || '');
      if (V9513_ARGS.indexOf(c) >= 0 && V9513_APP_ARGS[c]) {
        if (typeof AppWindows !== 'undefined' && AppWindows.open) AppWindows.open(V9513_APP_ARGS[c]);
        v9513Log('9513: opened ' + V9513_APP_ARGS[c]);
      }
      if (c === 'acc9513') v9513SignIn('Tester', '', function () {});
      else if (c === 'apps9513') v9513ApplyCleanup(function () {});
      else if (c === 'aifill9513') v9513AiFill(String(value || '项目进度'), function () {});
      else if (c === 'audit9513') v9513Log('9513 audit: ' + v9513FullAudit().ai.fills + ' ai fills');
      else return v9513ArgOld.apply(this, arguments);
    };
  }

  /* ---------------- Boot ---------------- */
  v9513Load();
  try { v9513DecorateStart(); V9513.startWrapper = true; } catch (e) {}
  if (typeof document !== 'undefined') {
    document.addEventListener('DOMContentLoaded', function () {
      try { v9513DecorateStart(); } catch (e) {}
    });
  }

  window.__simulator9513 = {
    version: VTESTER9513.version,
    release: VTESTER9513.release,
    apps: VTESTER9513.types.slice(),
    render: V9513_RENDER,
    flags: { all: V9513_KEYS.slice(), groups: V9513_ORDER.slice(), is: v9513Flag, set: v9513SetFlag, count: v9513OnCount },
    account: { signIn: v9513SignIn, signOut: v9513SignOut, state: function () { return V9513.s.account; } },
    cleanup: { apply: v9513ApplyCleanup, restore: v9513RestoreApps, decorate: v9513DecorateStart,
               retired: V9513_RETIRED.slice(), frequent: V9513_FREQUENT.slice() },
    ai: { fill: v9513AiFill, localFill: v9513LocalFill, last: function () { return V9513.s.ai.lastFill; } },
    audit: v9513FullAudit, export: v9513Export,
    state: V9513
  };
})();
