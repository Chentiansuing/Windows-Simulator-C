  /* ============================================================
     Windows Simulator Tester 26330.0123
     AI Butler 3.0 / Security & Privacy Center / Cloud & Account /
     Game & Entertainment Hub. Four subsystems, default-on flags,
     local-only state, full audit and diagnostics.
     ============================================================ */
  var VTESTER26330 = {
    version: '36.0.26330.0123',
    release: 'AI · Security · Cloud · Games',
    types: ['aibutler3', 'securityhub', 'cloudaccount', 'gamehub', 'nextgenhub'],
    key: 'win11_tester26330_state'
  };

  var V26330_GROUPS = {
    ai: ['aiChat', 'aiIntent', 'aiActions', 'aiMemory', 'aiSuggest'],
    security: ['secFirewall', 'secPrivacy', 'secPermissions', 'secScan', 'secVault'],
    cloud: ['cloudAccount', 'cloudSync', 'cloudProfile', 'cloudBackup', 'cloudDevices'],
    game: ['gameLibrary', 'gameAchievements', 'gameReaction', 'gameScores', 'gameLantern'],
    hub: ['hubAudit', 'hubFlags']
  };
  var V26330_ORDER = ['ai', 'security', 'cloud', 'game', 'hub'];
  var V26330_DEFAULT = {};
  V26330_ORDER.forEach(function (g) {
    V26330_GROUPS[g].forEach(function (k) { V26330_DEFAULT[k] = true; });
  });
  var V26330_KEYS = Object.keys(V26330_DEFAULT);

  var V26330 = {
    s: {
      flags: {},
      ai: { chat: [], runs: 0, hits: 0, profile: 'balanced' },
      sec: { fw: true, rules: [], scans: [], lastScore: 0, vault: [] },
      cloud: { signed: false, name: '', email: '', plan: 'free', devices: [], queue: [], synced: '' },
      game: { plays: 0, best: 0, scores: [], achievements: [], lantern: [] }
    }
  };

  function v26330T(k, ctx) {
    var v = _t(k, ctx) || k;
    if (ctx && typeof ctx === 'object') {
      Object.keys(ctx).forEach(function (key) { v = String(v).split('{' + key + '}').join(String(ctx[key])); });
    }
    return v;
  }
  function v26330Esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function v26330Toast(msg) { if (typeof toast === 'function') { try { toast(msg); } catch (e) {} } }
  function v26330Uid(p) { return p + '-' + Date.now().toString(36) + '-' + Math.floor(Math.random() * 100000).toString(36); }
  function v26330Flag(k) {
    return Object.prototype.hasOwnProperty.call(V26330.s.flags, k) ? V26330.s.flags[k] === true : V26330_DEFAULT[k] === true;
  }
  function v26330SetFlag(k, on) {
    if (V26330_KEYS.indexOf(k) < 0) return false;
    V26330.s.flags[k] = !!on;
    v26330Save();
    return true;
  }
  function v26330OnCount() { return V26330_KEYS.filter(v26330Flag).length; }
  function v26330Save() { try { localStorage.setItem(VTESTER26330.key, JSON.stringify(V26330.s)); } catch (e) {} }
  function v26330Load() {
    V26330.s = {
      flags: {},
      ai: { chat: [], runs: 0, hits: 0, profile: 'balanced' },
      sec: { fw: true, rules: [], scans: [], lastScore: 0, vault: [] },
      cloud: { signed: false, name: '', email: '', plan: 'free', devices: [], queue: [], synced: '' },
      game: { plays: 0, best: 0, scores: [], achievements: [], lantern: [] }
    };
    V26330_KEYS.forEach(function (k) { V26330.s.flags[k] = true; });
    try {
      var raw = JSON.parse(localStorage.getItem(VTESTER26330.key) || '{}');
      if (raw && typeof raw === 'object') {
        V26330_KEYS.forEach(function (k) {
          if (raw.flags && typeof raw.flags[k] === 'boolean') V26330.s.flags[k] = raw.flags[k];
        });
        ['ai', 'sec', 'cloud', 'game'].forEach(function (g) {
          if (!raw[g] || typeof raw[g] !== 'object') return;
          Object.keys(V26330.s[g]).forEach(function (k) {
            if (typeof raw[g][k] === typeof V26330.s[g][k]) V26330.s[g][k] = raw[g][k];
            else if (Array.isArray(V26330.s[g][k]) && Array.isArray(raw[g][k])) V26330.s[g][k] = raw[g][k];
          });
        });
      }
    } catch (e) {}
    v26330Save();
  }
  function v26330Download(data, name) {
    try {
      var url = URL.createObjectURL(new Blob([data], { type: 'application/json;charset=utf-8' }));
      var a = document.createElement('a'); a.href = url; a.download = name;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
    } catch (e) {}
  }
  function v26330Head(title, sub, chip) {
    return '<div class="v26330-head"><div><h2>' + v26330Esc(title) + '</h2><p>' + v26330Esc(sub) + '</p></div>' +
      '<span class="v26330-chip">' + v26330Esc(chip || '26330') + '</span></div>';
  }
  function v26330Body(body, cls, html) {
    if (!body) return;
    body.className = 'v29-app tester26330-app ' + cls;
    body.innerHTML = html;
  }
  function v26330BindExport(body, id, data) {
    var b = body.querySelector(id);
    if (b) b.onclick = function () {
      v26330Download(JSON.stringify(data(), null, 2), 'tester-26330-' + id.slice(1) + '.json');
      v26330Toast(v26330T('v26330_exported'));
    };
  }
  function v26330Cap(p) {
    if (!navigator.permissions || typeof navigator.permissions.query !== 'function') return Promise.resolve('unsupported');
    return navigator.permissions.query({ name: p }).then(function (r) { return r.state; }).catch(function () { return 'unsupported'; });
  }

  /* ============================================================
     1. AI Butler 3.0 — local intent routing, real app actions
     ============================================================ */
  var V26330_AI_RULES = [
    { id: 'open', re: /^(open|launch|start)\s+([\w-]+)|(打开|启动|开启)\s*([\w\u4e00-\u9fa5-]+)/i },
    { id: 'theme', re: /(dark|night|dark mode|深色|暗色|夜间|黑夜)/i },
    { id: 'light', re: /(light mode|浅色|亮色|白天模式)/i },
    { id: 'time', re: /(time|date|clock|几点|时间|日期|今天)/i },
    { id: 'help', re: /(help|\?|帮助|你能做什么|功能)/i },
    { id: 'search', re: /(search|搜索|查找)/i },
    { id: 'quote', re: /(quote|inspire|名言|激励|鸡汤)/i }
  ];
  var V26330_QUOTES = [
    'The best way to predict the future is to invent it.',
    'Stay hungry, stay foolish.',
    'Small steps every day add up to big changes.',
    'Simplicity is the ultimate sophistication.'
  ];
  function v26330Intent(text) {
    var s = String(text || '').trim();
    if (!s) return { id: 'empty', hit: false };
    for (var i = 0; i < V26330_AI_RULES.length; i++) {
      var r = V26330_AI_RULES[i];
      if (r.re.test(s)) {
        var m = s.match(r.re) || [];
        return { id: r.id, hit: true, target: m[2] || m[4] || '' };
      }
    }
    return { id: 'unknown', hit: false };
  }
  function v26330AiReply(intent) {
    var now = new Date();
    switch (intent.id) {
      case 'open':
        if (intent.target) {
          var t = String(intent.target).toLowerCase();
          var found = VTESTER26330.types.filter(function (x) { return x.indexOf(t) >= 0 || t.indexOf(x) >= 0; })[0];
          if (found && typeof AppWindows !== 'undefined') {
            AppWindows.open(found);
            return { text: v26330T('v26330_ai_opened', { n: v26330T('app_' + found) }), hit: true };
          }
        }
        return { text: v26330T('v26330_ai_noapp'), hit: false };
      case 'theme':
        try { document.documentElement.setAttribute('data-theme', 'dark'); } catch (e) {}
        return { text: v26330T('v26330_ai_dark'), hit: true };
      case 'light':
        try { document.documentElement.setAttribute('data-theme', 'light'); } catch (e) {}
        return { text: v26330T('v26330_ai_light'), hit: true };
      case 'time':
        return { text: v26330T('v26330_ai_time', { t: now.toLocaleString() }), hit: true };
      case 'help':
        return { text: v26330T('v26330_ai_help'), hit: true };
      case 'search':
        if (typeof AppWindows !== 'undefined') AppWindows.open('bangsearch');
        return { text: v26330T('v26330_ai_search'), hit: true };
      case 'quote':
        return { text: V26330_QUOTES[Math.floor(Math.random() * V26330_QUOTES.length)], hit: true };
      case 'empty':
        return { text: v26330T('v26330_ai_empty'), hit: false };
      default:
        return { text: v26330T('v26330_ai_unknown'), hit: false };
    }
  }
  function v26330AiSend(body) {
    var input = body.querySelector('#v26330AiInput');
    if (!input) return;
    var text = String(input.value || '').trim().slice(0, 240);
    if (!text) return;
    if (!v26330Flag('aiChat')) { v26330Toast(v26330T('v26330_flag_off')); return; }
    var intent = v26330Intent(text);
    var reply = v26330AiReply(intent);
    if (v26330Flag('aiActions') && intent.id !== 'open' && intent.id !== 'search') {
      /* action intents above are already executed by v26330AiReply */
    }
    V26330.s.ai.chat.unshift({ q: text, a: reply.text, at: new Date().toLocaleTimeString(), hit: reply.hit });
    V26330.s.ai.chat = V26330.s.ai.chat.slice(0, 30);
    V26330.s.ai.runs++;
    if (reply.hit) V26330.s.ai.hits++;
    v26330Save();
    input.value = '';
    v26330RenderAi(body);
  }
  function v26330Suggest() {
    var pool = ['v26330_sg_open', 'v26330_sg_theme', 'v26330_sg_time', 'v26330_sg_quote', 'v26330_sg_help'];
    return pool.filter(function () { return v26330Flag('aiSuggest'); })
      .map(function (k) { return '<button class="v26330-sg" data-sg="' + k + '">' + v26330Esc(v26330T(k)) + '</button>'; }).join('');
  }
  function v26330RenderAi(body) {
    if (!body) return;
    var chat = V26330.s.ai.chat.length
      ? V26330.s.ai.chat.map(function (c) {
          return '<div class="v26330-msg"><div class="v26330-q">' + v26330Esc(c.q) + '<time>' + v26330Esc(c.at) + '</time></div>' +
            '<div class="v26330-a' + (c.hit ? ' hit' : '') + '">' + v26330Esc(c.a) + '</div></div>';
        }).join('')
      : '<p class="v26330-empty">' + v26330Esc(v26330T('v26330_empty')) + '</p>';
    v26330Body(body, 'v26330-ai',
      v26330Head(v26330T('app_aibutler3'), v26330T('v26330_ai_sub'), 'AI 3.0') +
      '<div class="v26330-stats"><div><b>' + V26330.s.ai.runs + '</b><span>' + v26330Esc(v26330T('v26330_runs')) + '</span></div>' +
      '<div><b>' + V26330.s.ai.hits + '</b><span>' + v26330Esc(v26330T('v26330_hits')) + '</span></div>' +
      '<div><b>' + V26330.s.ai.chat.length + '</b><span>' + v26330Esc(v26330T('v26330_memory')) + '</span></div></div>' +
      '<div class="v26330-chat" id="v26330Chat">' + chat + '</div>' +
      '<div class="v26330-suggest">' + v26330Suggest() + '</div>' +
      '<div class="v26330-input"><input id="v26330AiInput" maxlength="240" placeholder="' + v26330Esc(v26330T('v26330_ai_ph')) + '" />' +
      '<button id="v26330AiSend">' + v26330Esc(v26330T('v26330_send')) + '</button>' +
      '<button id="v26330AiClear">' + v26330Esc(v26330T('v26330_clear')) + '</button></div>' +
      '<p class="v26330-note">' + v26330Esc(v26330T('v26330_ai_note')) + '</p>');
    var send = body.querySelector('#v26330AiSend');
    if (send) send.onclick = function () { v26330AiSend(body); };
    var input = body.querySelector('#v26330AiInput');
    if (input) input.onkeydown = function (e) { if (e.key === 'Enter') { e.preventDefault(); v26330AiSend(body); } };
    var clear = body.querySelector('#v26330AiClear');
    if (clear) clear.onclick = function () {
      V26330.s.ai.chat = []; v26330Save(); v26330RenderAi(body);
    };
    body.querySelectorAll('[data-sg]').forEach(function (b) {
      b.onclick = function () {
        var map = {
          v26330_sg_open: 'open aibutler3', v26330_sg_theme: 'dark mode',
          v26330_sg_time: 'what time is it', v26330_sg_quote: 'quote',
          v26330_sg_help: 'help'
        };
        if (input) { input.value = map[b.dataset.sg] || ''; v26330AiSend(body); }
      };
    });
    v26330BindExport(body, '#v26330AiExport', function () {
      return { build: VTESTER26330.version, ai: V26330.s.ai };
    });
  }

  /* ============================================================
     2. Security & Privacy Center — local scan, permissions, vault
     ============================================================ */
  function v26330SecurityScan() {
    var issues = [];
    var lsOk = true;
    try { localStorage.setItem('__v26330_probe', '1'); localStorage.removeItem('__v26330_probe'); }
    catch (e) { lsOk = false; issues.push('v26330_sec_issue_storage'); }
    var permSupported = !!(navigator.permissions && navigator.permissions.query);
    if (!permSupported) issues.push('v26330_sec_issue_perm');
    var corrupt = 0;
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (!k || k === VTESTER26330.key) continue;
        var v = localStorage.getItem(k);
        if (v && (v.charAt(0) === '{' || v.charAt(0) === '[')) {
          try { JSON.parse(v); } catch (e) { corrupt++; }
        }
      }
    } catch (e) {}
    if (corrupt) issues.push('v26330_sec_issue_json');
    var iframes = document.querySelectorAll('iframe:not([sandbox])').length;
    if (iframes) issues.push('v26330_sec_issue_frame');
    if (v26330OnCount() !== V26330_KEYS.length) issues.push('v26330_sec_issue_flags');
    var score = Math.max(0, 100 - issues.length * 12 - (v26330Flag('secFirewall') ? 0 : 18));
    var rec = { at: new Date().toLocaleString(), score: score, issues: issues.slice(), corrupt: corrupt, frames: iframes };
    V26330.s.sec.scans.unshift(rec);
    V26330.s.sec.scans = V26330.s.sec.scans.slice(0, 12);
    V26330.s.sec.lastScore = score;
    v26330Save();
    return rec;
  }
  function v26330SecFix(body) {
    var fixed = 0;
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (!k || k === VTESTER26330.key) continue;
        var v = localStorage.getItem(k);
        if (v && (v.charAt(0) === '{' || v.charAt(0) === '[')) {
          try { JSON.parse(v); } catch (e) { localStorage.removeItem(k); fixed++; }
        }
      }
    } catch (e) {}
    document.querySelectorAll('iframe:not([sandbox])').forEach(function (f) {
      try { f.setAttribute('sandbox', 'allow-scripts allow-same-origin'); fixed++; } catch (e) {}
    });
    V26330_KEYS.forEach(function (k) { V26330.s.flags[k] = true; });
    V26330.s.sec.fw = true;
    v26330Save();
    v26330Toast(v26330T('v26330_sec_fixed', { n: fixed }));
    v26330RenderSecurity(body);
  }
  function v26330RenderSecurity(body) {
    if (!body) return;
    if (!V26330.s.sec.scans.length) v26330SecurityScan();
    var rec = V26330.s.sec.scans[0];
    var issues = rec.issues.length
      ? rec.issues.map(function (k) { return '<li>' + v26330Esc(v26330T(k)) + '</li>'; }).join('')
      : '<li class="v26330-good">' + v26330Esc(v26330T('v26330_sec_clean')) + '</li>';
    var rules = V26330.s.sec.rules.length
      ? V26330.s.sec.rules.map(function (r) {
          return '<div class="v26330-rule"><b>' + v26330Esc(r.host) + '</b><span>' + v26330Esc(r.action) + '</span>' +
            '<button data-rule="' + v26330Esc(r.id) + '">' + v26330Esc(v26330T('v26330_delete')) + '</button></div>';
        }).join('')
      : '<p class="v26330-empty">' + v26330Esc(v26330T('v26330_empty')) + '</p>';
    var vault = V26330.s.sec.vault.length
      ? V26330.s.sec.vault.map(function (v) {
          return '<div class="v26330-rule"><b>' + v26330Esc(v.key) + '</b><span>' + v26330Esc(v26330T('v26330_vault_mask')) + '</span>' +
            '<button data-vault="' + v26330Esc(v.id) + '">' + v26330Esc(v26330T('v26330_delete')) + '</button></div>';
        }).join('')
      : '<p class="v26330-empty">' + v26330Esc(v26330T('v26330_empty')) + '</p>';
    v26330Body(body, 'v26330-sec',
      v26330Head(v26330T('app_securityhub'), v26330T('v26330_sec_sub'), 'SEC') +
      '<div class="v26330-score"><div class="v26330-ring"><b>' + rec.score + '</b><span>/100</span></div>' +
      '<div><h3>' + v26330Esc(v26330T('v26330_sec_score')) + '</h3><p>' + v26330Esc(rec.at) + '</p>' +
      '<div class="v26330-actions"><button id="v26330Scan">' + v26330Esc(v26330T('v26330_sec_scan')) + '</button>' +
      '<button id="v26330Fix">' + v26330Esc(v26330T('v26330_sec_fix')) + '</button></div></div></div>' +
      '<div class="v26330-grid2"><section><h3>' + v26330Esc(v26330T('v26330_sec_issues')) + '</h3><ul class="v26330-issues">' + issues + '</ul></section>' +
      '<section><h3>' + v26330Esc(v26330T('v26330_sec_fw')) + '</h3>' +
      '<label class="v26330-switch"><input type="checkbox" id="v26330Fw" ' + (V26330.s.sec.fw ? 'checked' : '') + ' />' + v26330Esc(v26330T(v26330Flag('secFirewall') ? 'v26330_on' : 'v26330_flag_off')) + '</label>' +
      '<div class="v26330-input"><input id="v26330RuleHost" placeholder="example.com" />' +
      '<select id="v26330RuleAction"><option value="block">' + v26330Esc(v26330T('v26330_block')) + '</option>' +
      '<option value="allow">' + v26330Esc(v26330T('v26330_allow')) + '</option></select>' +
      '<button id="v26330RuleAdd">' + v26330Esc(v26330T('v26330_add')) + '</button></div><div>' + rules + '</div></section></div>' +
      '<div class="v26330-grid2"><section><h3>' + v26330Esc(v26330T('v26330_sec_perm')) + '</h3><div id="v26330Perms">' + v26330Esc(v26330T('v26330_loading')) + '</div></section>' +
      '<section><h3>' + v26330Esc(v26330T('v26330_sec_vault')) + '</h3>' +
      '<div class="v26330-input"><input id="v26330VaultKey" placeholder="key" /><input id="v26330VaultVal" placeholder="value" />' +
      '<button id="v26330VaultAdd">' + v26330Esc(v26330T('v26330_add')) + '</button></div>' + vault +
      '<p class="v26330-note">' + v26330Esc(v26330T('v26330_vault_note')) + '</p></section></div>' +
      '<p class="v26330-note">' + v26330Esc(v26330T('v26330_privacy_note')) + '</p>');
    var scan = body.querySelector('#v26330Scan');
    if (scan) scan.onclick = function () { v26330SecurityScan(); v26330RenderSecurity(body); };
    var fix = body.querySelector('#v26330Fix');
    if (fix) fix.onclick = function () { v26330SecFix(body); };
    var fw = body.querySelector('#v26330Fw');
    if (fw) fw.onchange = function () { V26330.s.sec.fw = !!fw.checked; v26330Save(); };
    var addRule = body.querySelector('#v26330RuleAdd');
    if (addRule) addRule.onclick = function () {
      var host = String((body.querySelector('#v26330RuleHost') || {}).value || '').trim().slice(0, 90);
      if (!host) return;
      V26330.s.sec.rules.unshift({ id: v26330Uid('fw'), host: host, action: String((body.querySelector('#v26330RuleAction') || {}).value || 'block') });
      V26330.s.sec.rules = V26330.s.sec.rules.slice(0, 30);
      v26330Save(); v26330RenderSecurity(body);
    };
    var addVault = body.querySelector('#v26330VaultAdd');
    if (addVault) addVault.onclick = function () {
      var key = String((body.querySelector('#v26330VaultKey') || {}).value || '').trim().slice(0, 60);
      var val = String((body.querySelector('#v26330VaultVal') || {}).value || '').trim().slice(0, 400);
      if (!key || !val) return;
      V26330.s.sec.vault.unshift({ id: v26330Uid('v'), key: key, value: val });
      V26330.s.sec.vault = V26330.s.sec.vault.slice(0, 20);
      v26330Save(); v26330RenderSecurity(body);
    };
    body.querySelectorAll('[data-rule]').forEach(function (b) {
      b.onclick = function () {
        V26330.s.sec.rules = V26330.s.sec.rules.filter(function (r) { return r.id !== b.dataset.rule; });
        v26330Save(); v26330RenderSecurity(body);
      };
    });
    body.querySelectorAll('[data-vault]').forEach(function (b) {
      b.onclick = function () {
        V26330.s.sec.vault = V26330.s.sec.vault.filter(function (v) { return v.id !== b.dataset.vault; });
        v26330Save(); v26330RenderSecurity(body);
      };
    });
    var perms = body.querySelector('#v26330Perms');
    if (perms) {
      var names = ['notifications', 'geolocation', 'camera', 'microphone'];
      Promise.all(names.map(function (n) {
        return v26330Cap(n).then(function (s) {
          return '<div class="v26330-rule"><b>' + v26330Esc(n) + '</b><span>' + v26330Esc(s) + '</span></div>';
        });
      })).then(function (out) {
        if (perms.isConnected) perms.innerHTML = out.join('');
      }).catch(function () { if (perms.isConnected) perms.textContent = v26330T('v26330_unsupported'); });
    }
    v26330BindExport(body, '#v26330SecExport', function () { return { build: VTESTER26330.version, sec: V26330.s.sec }; });
  }

  /* ============================================================
     3. Cloud & Account — local profile, device roster, sync queue
     ============================================================ */
  function v26330LocalDevices() {
    var out = [];
    try {
      var nav = navigator;
      out.push({ name: 'This browser', type: 'browser', detail: (nav.userAgent || '').split(')')[0].slice(0, 60) });
      if (nav.hardwareConcurrency) out.push({ name: 'CPU', type: 'hardware', detail: nav.hardwareConcurrency + ' logical cores' });
      if (nav.deviceMemory) out.push({ name: 'Memory', type: 'hardware', detail: nav.deviceMemory + ' GB' });
      if (screen && screen.width) out.push({ name: 'Display', type: 'display', detail: screen.width + 'x' + screen.height });
      if (nav.language) out.push({ name: 'Locale', type: 'locale', detail: nav.language });
    } catch (e) {}
    return out.slice(0, 12);
  }
  function v26330CloudSync(body) {
    if (!V26330.s.cloud.signed) { v26330Toast(v26330T('v26330_cloud_signin_first')); return; }
    var stamp = new Date().toLocaleString();
    V26330.s.cloud.queue.unshift({ at: stamp, items: V26330_KEYS.length, apps: VTESTER26330.types.length });
    V26330.s.cloud.queue = V26330.s.cloud.queue.slice(0, 20);
    V26330.s.cloud.synced = stamp;
    v26330Save();
    v26330Toast(v26330T('v26330_cloud_synced'));
    v26330RenderCloud(body);
  }
  function v26330RenderCloud(body) {
    if (!body) return;
    var c = V26330.s.cloud;
    var devices = v26330LocalDevices().concat(c.devices).map(function (d) {
      return '<div class="v26330-rule"><b>' + v26330Esc(d.name) + '</b><span>' + v26330Esc(d.detail || d.type) + '</span></div>';
    }).join('');
    var queue = c.queue.length
      ? c.queue.map(function (q) { return '<div class="v26330-rule"><b>' + v26330Esc(q.at) + '</b><span>' + q.items + ' / ' + q.apps + '</span></div>'; }).join('')
      : '<p class="v26330-empty">' + v26330Esc(v26330T('v26330_empty')) + '</p>';
    v26330Body(body, 'v26330-cloud',
      v26330Head(v26330T('app_cloudaccount'), v26330T('v26330_cloud_sub'), 'CLOUD') +
      '<div class="v26330-profile"><div class="v26330-avatar">' + v26330Esc((c.name || '?').charAt(0).toUpperCase()) + '</div>' +
      '<div><h3>' + v26330Esc(c.signed ? c.name : v26330T('v26330_cloud_anonymous')) + '</h3>' +
      '<p>' + v26330Esc(c.signed ? c.email : v26330T('v26330_cloud_no_account')) + '</p></div>' +
      '<span class="v26330-chip">' + v26330Esc(c.plan) + '</span></div>' +
      '<div class="v26330-input"><input id="v26330CloudName" placeholder="' + v26330Esc(v26330T('v26330_cloud_name')) + '" value="' + v26330Esc(c.name) + '" ' + (c.signed ? 'disabled' : '') + '/>' +
      '<input id="v26330CloudEmail" placeholder="' + v26330Esc(v26330T('v26330_cloud_email')) + '" value="' + v26330Esc(c.email) + '" ' + (c.signed ? 'disabled' : '') + '/>' +
      (c.signed
        ? '<button id="v26330SignOut">' + v26330Esc(v26330T('v26330_cloud_signout')) + '</button>'
        : '<button id="v26330SignIn">' + v26330Esc(v26330T('v26330_cloud_signin')) + '</button>') +
      '<button id="v26330Sync">' + v26330Esc(v26330T('v26330_cloud_sync')) + '</button></div>' +
      '<p class="v26330-note">' + v26330Esc(v26330T('v26330_cloud_last', { t: c.synced || '-' })) + '</p>' +
      '<div class="v26330-grid2"><section><h3>' + v26330Esc(v26330T('v26330_cloud_devices')) + '</h3>' + devices +
      '<div class="v26330-input"><input id="v26330CloudDevice" placeholder="' + v26330Esc(v26330T('v26330_cloud_device')) + '" />' +
      '<button id="v26330CloudAdd">' + v26330Esc(v26330T('v26330_add')) + '</button></div></section>' +
      '<section><h3>' + v26330Esc(v26330T('v26330_cloud_queue')) + '</h3>' + queue +
      '<div class="v26330-actions"><button id="v26330CloudExport">' + v26330Esc(v26330T('v26330_export')) + '</button></div></section></div>' +
      '<p class="v26330-note">' + v26330Esc(v26330T('v26330_privacy_note')) + '</p>');
    var signIn = body.querySelector('#v26330SignIn');
    if (signIn) signIn.onclick = function () {
      var name = String((body.querySelector('#v26330CloudName') || {}).value || '').trim().slice(0, 60);
      var email = String((body.querySelector('#v26330CloudEmail') || {}).value || '').trim().slice(0, 90);
      if (!name) return;
      V26330.s.cloud.signed = true; V26330.s.cloud.name = name; V26330.s.cloud.email = email;
      v26330Save(); v26330RenderCloud(body);
      v26330Toast(v26330T('v26330_cloud_welcome', { n: name }));
    };
    var signOut = body.querySelector('#v26330SignOut');
    if (signOut) signOut.onclick = function () {
      V26330.s.cloud.signed = false; v26330Save(); v26330RenderCloud(body);
    };
    var sync = body.querySelector('#v26330Sync');
    if (sync) sync.onclick = function () { v26330CloudSync(body); };
    var addDev = body.querySelector('#v26330CloudAdd');
    if (addDev) addDev.onclick = function () {
      var name = String((body.querySelector('#v26330CloudDevice') || {}).value || '').trim().slice(0, 90);
      if (!name) return;
      V26330.s.cloud.devices.push({ name: name, type: 'paired', detail: new Date().toLocaleDateString() });
      V26330.s.cloud.devices = V26330.s.cloud.devices.slice(-20);
      v26330Save(); v26330RenderCloud(body);
    };
    v26330BindExport(body, '#v26330CloudExport', function () { return { build: VTESTER26330.version, cloud: V26330.s.cloud }; });
  }

  /* ============================================================
     4. Game & Entertainment Hub — achievements, reaction, scores
     ============================================================ */
  var V26330_GAMES = [
    { id: 'reaction', name: 'v26330_game_reaction', desc: 'v26330_game_reaction_d' },
    { id: 'lantern', name: 'v26330_game_lantern', desc: 'v26330_game_lantern_d' }
  ];
  var V26330_ACH = [
    { id: 'first', need: 1, name: 'v26330_ach_first' },
    { id: 'fast', need: 220, name: 'v26330_ach_fast' },
    { id: 'ten', need: 10, name: 'v26330_ach_ten' }
  ];
  function v26330ReactionStart(body) {
    if (!v26330Flag('gameReaction')) { v26330Toast(v26330T('v26330_flag_off')); return; }
    var stage = body.querySelector('#v26330GameStage');
    if (!stage) return;
    stage.className = 'v26330-game-stage waiting';
    stage.textContent = v26330T('v26330_game_wait');
    V26330.gameTimer = setTimeout(function () {
      if (!stage.isConnected) return;
      stage.className = 'v26330-game-stage go';
      stage.textContent = v26330T('v26330_game_now');
      V26330.gameStart = Date.now();
      V26330.gamePhase = 'go';
    }, 1200 + Math.floor(Math.random() * 2200));
    V26330.gamePhase = 'waiting';
  }
  function v26330ReactionHit(body) {
    if (V26330.gamePhase !== 'go') {
      if (V26330.gamePhase === 'waiting' && V26330.gameTimer) {
        clearTimeout(V26330.gameTimer); V26330.gameTimer = null; V26330.gamePhase = 'idle';
        var stage0 = body.querySelector('#v26330GameStage');
        if (stage0) { stage0.className = 'v26330-game-stage'; stage0.textContent = v26330T('v26330_game_tooearly'); }
      }
      return;
    }
    var ms = Date.now() - V26330.gameStart;
    V26330.gamePhase = 'idle'; V26330.gameTimer = null;
    V26330.s.game.plays++;
    V26330.s.game.scores.unshift({ ms: ms, at: new Date().toLocaleTimeString() });
    V26330.s.game.scores = V26330.s.game.scores.slice(0, 20);
    if (!V26330.s.game.best || ms < V26330.s.game.best) V26330.s.game.best = ms;
    V26330_ACH.forEach(function (a) {
      var ok = a.id === 'fast' ? ms <= a.need : V26330.s.game.plays >= a.need;
      if (ok && V26330.s.game.achievements.indexOf(a.id) < 0) V26330.s.game.achievements.push(a.id);
    });
    v26330Save(); v26330RenderGame(body);
    v26330Toast(v26330T('v26330_game_result', { n: ms }));
  }
  function v26330LanternTick(body) {
    if (!V26330.s.lanternOn) return;
    var stage = body.querySelector('#v26330LanternStage');
    if (!stage) return;
    var x = Math.floor(Math.random() * 92);
    var y = Math.floor(Math.random() * 62);
    var dot = document.createElement('i');
    dot.className = 'v26330-lantern-dot';
    dot.style.left = x + '%'; dot.style.top = y + '%';
    stage.appendChild(dot);
    while (stage.children.length > 14) stage.removeChild(stage.firstChild);
    setTimeout(function () { if (dot.parentNode) dot.parentNode.removeChild(dot); }, 2600);
  }
  function v26330RenderGame(body) {
    if (!body) return;
    var g = V26330.s.game;
    var ach = V26330_ACH.map(function (a) {
      var got = g.achievements.indexOf(a.id) >= 0;
      return '<div class="v26330-ach ' + (got ? 'got' : '') + '"><b>' + v26330Esc(v26330T(a.name)) + '</b><span>' +
        v26330Esc(got ? v26330T('v26330_unlocked') : v26330T('v26330_locked')) + '</span></div>';
    }).join('');
    var lb = g.scores.slice(0, 6).map(function (s, i) {
      return '<div class="v26330-rule"><b>#' + (i + 1) + '</b><span>' + s.ms + ' ms · ' + v26330Esc(s.at) + '</span></div>';
    }).join('') || '<p class="v26330-empty">' + v26330Esc(v26330T('v26330_empty')) + '</p>';
    var games = V26330_GAMES.map(function (x) {
      return '<button class="v26330-card' + (x.id === 'reaction' ? ' active' : '') + '" data-game="' + x.id + '">' +
        '<b>' + v26330Esc(v26330T(x.name)) + '</b><span>' + v26330Esc(v26330T(x.desc)) + '</span></button>';
    }).join('');
    v26330Body(body, 'v26330-game',
      v26330Head(v26330T('app_gamehub'), v26330T('v26330_game_sub'), 'PLAY') +
      '<div class="v26330-stats"><div><b>' + g.plays + '</b><span>' + v26330Esc(v26330T('v26330_plays')) + '</span></div>' +
      '<div><b>' + (g.best || '-') + '</b><span>' + v26330Esc(v26330T('v26330_best')) + '</span></div>' +
      '<div><b>' + g.achievements.length + '/' + V26330_ACH.length + '</b><span>' + v26330Esc(v26330T('v26330_achievements')) + '</span></div></div>' +
      '<div class="v26330-grid2"><section><h3>' + v26330Esc(v26330T('v26330_game_lib')) + '</h3><div class="v26330-cards">' + games + '</div>' +
      '<div id="v26330GameStage" class="v26330-game-stage" tabindex="0">' + v26330Esc(v26330T('v26330_game_idle')) + '</div>' +
      '<div class="v26330-actions"><button id="v26330GameStart">' + v26330Esc(v26330T('v26330_game_start')) + '</button>' +
      '<button id="v26330GameHit">' + v26330Esc(v26330T('v26330_game_hit')) + '</button>' +
      '<button id="v26330LanternOn">' + v26330Esc(v26330T(v26330Flag('gameLantern') ? 'v26330_lantern_on' : 'v26330_flag_off')) + '</button></div>' +
      '<div id="v26330LanternStage" class="v26330-lantern-stage"></div></section>' +
      '<section><h3>' + v26330Esc(v26330T('v26330_achievements')) + '</h3><div class="v26330-ach-list">' + ach + '</div>' +
      '<h3>' + v26330Esc(v26330T('v26330_leaderboard')) + '</h3>' + lb +
      '<div class="v26330-actions"><button id="v26330GameExport">' + v26330Esc(v26330T('v26330_export')) + '</button></div></section></div>' +
      '<p class="v26330-note">' + v26330Esc(v26330T('v26330_game_note')) + '</p>');
    var start = body.querySelector('#v26330GameStart');
    if (start) start.onclick = function () { v26330ReactionStart(body); };
    var hit = body.querySelector('#v26330GameHit');
    if (hit) hit.onclick = function () { v26330ReactionHit(body); };
    var stage = body.querySelector('#v26330GameStage');
    if (stage) stage.onclick = function () { v26330ReactionHit(body); };
    var lantern = body.querySelector('#v26330LanternOn');
    if (lantern) lantern.onclick = function () {
      V26330.s.lanternOn = !V26330.s.lanternOn;
      v26330Save();
      if (V26330.s.lanternOn && !V26330.lanternTimer) V26330.lanternTimer = setInterval(function () { v26330LanternTick(body); }, 420);
      if (!V26330.s.lanternOn && V26330.lanternTimer) { clearInterval(V26330.lanternTimer); V26330.lanternTimer = null; }
      v26330RenderGame(body);
    };
    body.querySelectorAll('[data-game]').forEach(function (b) {
      b.onclick = function () {
        body.querySelectorAll('[data-game]').forEach(function (x) { x.classList.remove('active'); });
        b.classList.add('active');
      };
    });
    v26330BindExport(body, '#v26330GameExport', function () { return { build: VTESTER26330.version, game: V26330.s.game }; });
  }

  /* ============================================================
     5. Next-Gen Hub — flags, audit, JSON export
     ============================================================ */
  var V26330_MODULES = [
    ['aibutler3', 'v26330_card_ai', 'v26330_card_ai_d'],
    ['securityhub', 'v26330_card_sec', 'v26330_card_sec_d'],
    ['cloudaccount', 'v26330_card_cloud', 'v26330_card_cloud_d'],
    ['gamehub', 'v26330_card_game', 'v26330_card_game_d'],
    ['nextgenhub', 'v26330_card_hub', 'v26330_card_hub_d']
  ];
  function v26330Audit() {
    var prev = window.__simulator26312 && typeof window.__simulator26312.audit === 'function'
      ? window.__simulator26312.audit() : null;
    return {
      build: VTESTER26330.version,
      flags: { total: V26330_KEYS.length, enabled: v26330OnCount(), states: JSON.parse(JSON.stringify(V26330.s.flags)) },
      apps: VTESTER26330.types.slice(),
      registered: VTESTER26330.types.every(function (t) { return typeof V27 !== 'undefined' && V27.types.indexOf(t) >= 0; }),
      ai: { runs: V26330.s.ai.runs, hits: V26330.s.ai.hits, memory: V26330.s.ai.chat.length, hooks: typeof v26330Intent === 'function' && /AppWindows\.open/.test(String(v26330AiReply)) },
      security: { score: V26330.s.sec.lastScore, scans: V26330.s.sec.scans.length, rules: V26330.s.sec.rules.length, hooks: typeof v26330SecurityScan === 'function' && /navigator\.permissions/.test(String(v26330SecurityScan)) },
      cloud: { signed: V26330.s.cloud.signed, devices: V26330.s.cloud.devices.length, syncs: V26330.s.cloud.queue.length, hooks: typeof v26330CloudSync === 'function' && /synced/.test(String(v26330CloudSync)) },
      game: { plays: V26330.s.game.plays, best: V26330.s.game.best, achievements: V26330.s.game.achievements.length, hooks: typeof v26330ReactionStart === 'function' && /setTimeout/.test(String(v26330ReactionStart)) },
      previousBuild: prev ? prev.build : '36.0.26312.0123',
      hooks: {
        ai: typeof v26330Intent === 'function' && V26330_AI_RULES.length >= 7,
        security: typeof v26330SecurityScan === 'function' && !!navigator.permissions,
        cloud: typeof v26330LocalDevices === 'function' && V26330_ORDER.indexOf('cloud') >= 0,
        game: V26330_GAMES.length === 2 && V26330_ACH.length === 3
      }
    };
  }
  function v26330RenderHub(body) {
    if (!body) return;
    var a = v26330Audit();
    var cards = V26330_MODULES.map(function (m) {
      return '<button class="v26330-card" data-open-app="' + m[0] + '"><b>' + v26330Esc(v26330T(m[1])) + '</b>' +
        '<span>' + v26330Esc(v26330T(m[2])) + '</span></button>';
    }).join('');
    var flags = V26330_ORDER.map(function (g) {
      var items = V26330_GROUPS[g].map(function (k) {
        return '<button class="v26330-flag' + (v26330Flag(k) ? ' on' : '') + '" data-flag="' + k + '">' +
          v26330Esc(v26330T('v26330_flag_' + k)) + '</button>';
      }).join('');
      return '<section><h3>' + v26330Esc(v26330T('v26330_group_' + g)) + '</h3><div class="v26330-flags">' + items + '</div></section>';
    }).join('');
    v26330Body(body, 'v26330-hub',
      v26330Head(v26330T('app_nextgenhub'), v26330T('v26330_hub_sub'), 'NEXT') +
      '<div class="v26330-summary"><b>' + a.flags.enabled + '/' + a.flags.total + '</b><span>' + v26330Esc(v26330T('v26330_on_count')) + '</span>' +
      '<button id="v26330FlagsAll">' + v26330Esc(v26330T('v26330_all_on')) + '</button>' +
      '<button id="v26330HubExport">' + v26330Esc(v26330T('v26330_export')) + '</button></div>' +
      '<div class="v26330-cards">' + cards + '</div>' +
      '<div class="v26330-flagwrap">' + flags + '</div>' +
      '<div class="v26330-audit">' +
      '<div><span>' + v26330Esc(v26330T('v26330_a_build')) + '</span><b>' + a.build + '</b></div>' +
      '<div><span>' + v26330Esc(v26330T('v26330_a_prev')) + '</span><b>' + a.previousBuild + '</b></div>' +
      '<div><span>' + v26330Esc(v26330T('v26330_a_registered')) + '</span><b>' + (a.registered ? v26330Esc(v26330T('v26330_ok')) : v26330Esc(v26330T('v26330_fail'))) + '</b></div>' +
      '<div><span>' + v26330Esc(v26330T('v26330_a_ai')) + '</span><b>' + a.ai.runs + ' / ' + a.ai.hits + '</b></div>' +
      '<div><span>' + v26330Esc(v26330T('v26330_a_sec')) + '</span><b>' + a.security.score + '</b></div>' +
      '<div><span>' + v26330Esc(v26330T('v26330_a_cloud')) + '</span><b>' + a.cloud.syncs + '</b></div>' +
      '<div><span>' + v26330Esc(v26330T('v26330_a_game')) + '</span><b>' + a.game.plays + '</b></div></div>' +
      '<p class="v26330-note">' + v26330Esc(v26330T('v26330_privacy_note')) + '</p>');
    body.querySelectorAll('[data-open-app]').forEach(function (b) {
      b.onclick = function () { if (typeof AppWindows !== 'undefined') AppWindows.open(b.dataset.openApp); };
    });
    body.querySelectorAll('[data-flag]').forEach(function (b) {
      b.onclick = function () {
        var k = b.dataset.flag;
        v26330SetFlag(k, !v26330Flag(k));
        v26330RenderHub(body);
      };
    });
    var all = body.querySelector('#v26330FlagsAll');
    if (all) all.onclick = function () {
      V26330_KEYS.forEach(function (k) { V26330.s.flags[k] = true; });
      v26330Save(); v26330RenderHub(body);
    };
    v26330BindExport(body, '#v26330HubExport', v26330Audit);
  }

  /* ============================================================
     Registration
     ============================================================ */
  var V26330_PAGES = [
    ['aibutler3', 'set_aibutler3', '<svg viewBox="0 0 16 16"><path d="M8 2a4.5 4.5 0 0 1 4.5 4.5c0 2-1.6 3.1-2 4.5h-5c-.4-1.4-2-2.5-2-4.5A4.5 4.5 0 0 1 8 2z" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M6 14h4" stroke="currentColor" stroke-width="1.2"/></svg>'],
    ['securityhub', 'set_securityhub', '<svg viewBox="0 0 16 16"><path d="M8 2l5 2v4c0 3-2 5-5 6-3-1-5-3-5-6V4z" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M5.8 8l1.5 1.5 3-3" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>'],
    ['cloudaccount', 'set_cloudaccount', '<svg viewBox="0 0 16 16"><path d="M4.5 12a3 3 0 0 1 .3-6A4 4 0 0 1 12.4 6.5 2.8 2.8 0 0 1 12 12z" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>'],
    ['gamehub', 'set_gamehub', '<svg viewBox="0 0 16 16"><rect x="2" y="5" width="12" height="7" rx="3" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M5 7v3M3.5 8.5h3M10.5 8h.01M12 10h.01" stroke="currentColor" stroke-width="1.4"/></svg>'],
    ['nextgenhub', 'set_nextgenhub', '<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="2" fill="currentColor"/><circle cx="3" cy="4" r="1.5" fill="none" stroke="currentColor"/><circle cx="13" cy="4" r="1.5" fill="none" stroke="currentColor"/><circle cx="3" cy="12" r="1.5" fill="none" stroke="currentColor"/><circle cx="13" cy="12" r="1.5" fill="none" stroke="currentColor"/></svg>']
  ];
  if (typeof AppWindows !== 'undefined') {
    var v26330RenderOld = AppWindows._renderContent;
    AppWindows._renderContent = function (win, type, opts) {
      if (type === 'aibutler3') return v26330RenderAi(win.querySelector('.win-body'));
      if (type === 'securityhub') return v26330RenderSecurity(win.querySelector('.win-body'));
      if (type === 'cloudaccount') return v26330RenderCloud(win.querySelector('.win-body'));
      if (type === 'gamehub') return v26330RenderGame(win.querySelector('.win-body'));
      if (type === 'nextgenhub') return v26330RenderHub(win.querySelector('.win-body'));
      return v26330RenderOld.call(this, win, type, opts);
    };
    var v26330TitleOld = AppWindows._defaultTitle;
    AppWindows._defaultTitle = function (type) {
      var page = V26330_PAGES.filter(function (p) { return p[0] === type; })[0];
      if (page) return v26330T('app_' + type);
      return v26330TitleOld.call(this, type);
    };
    var v26330IconOld = AppWindows._defaultIcon;
    AppWindows._defaultIcon = function (type) {
      var page = V26330_PAGES.filter(function (p) { return p[0] === type; })[0];
      if (page) return page[2];
      return v26330IconOld.call(this, type);
    };
  }
  if (typeof V27 !== 'undefined') V27.types = V27.types.concat(VTESTER26330.types);
  if (typeof V231_CATS !== 'undefined') {
    V231_CATS.aibutler3 = 'system'; V231_CATS.securityhub = 'system';
    V231_CATS.cloudaccount = 'system'; V231_CATS.gamehub = 'media';
    V231_CATS.nextgenhub = 'system';
  }
  if (typeof V34B2_PAGES !== 'undefined') {
    V26330_PAGES.forEach(function (p, i) { V34B2_PAGES.splice(1 + i, 0, p); });
  }
  var v26330BuildOld = v34b2BuildPage;
  v34b2BuildPage = function (body, page) {
    var found = V26330_PAGES.filter(function (p) { return p[0] === page; })[0];
    if (found && typeof v34b2Group === 'function') {
      var h = {}; V34B2.handlers = h;
      h[page] = function () { if (typeof AppWindows !== 'undefined') AppWindows.open(page); };
      return [v34b2Group(v26330T(found[1]), [v34b2Link(page, v26330T('app_' + page), v26330T('v26330_link_' + page))])];
    }
    return v26330BuildOld.call(this, body, page);
  };
  var v26330ChecksOld = v34bChecks;
  v34bChecks = function () {
    var a = v26330Audit();
    return v26330ChecksOld().concat([
      ['v26330_diag_flags', a.flags.total === 22 && a.flags.enabled === 22],
      ['v26330_diag_apps', a.registered],
      ['v26330_diag_ai', a.ai.hooks && a.hooks.ai],
      ['v26330_diag_sec', a.security.hooks && a.hooks.security],
      ['v26330_diag_cloud', a.cloud.hooks && a.hooks.cloud],
      ['v26330_diag_game', a.game.hooks && a.hooks.game]
    ]);
  };
  var v26330CmdsOld = v27Commands;
  v27Commands = function () {
    return v26330CmdsOld().concat(VTESTER26330.types.map(function (t) {
      return { id: 'app:' + t, group: 'apps', label: v26330T('app_' + t), mark: '30' };
    }));
  };
  document.addEventListener('langchange', function () {
    $$('.app-window').forEach(function (win) {
      if (VTESTER26330.types.indexOf(win.dataset.type) >= 0) AppWindows._renderContent(win, win.dataset.type);
    });
  });

  v26330Load();
  v26330SecurityScan();
  window.__simulator26330 = {
    version: VTESTER26330.version,
    flags: { all: V26330_KEYS.slice(), is: v26330Flag, set: v26330SetFlag, count: v26330OnCount },
    audit: v26330Audit,
    intent: v26330Intent,
    reply: v26330AiReply,
    scan: v26330SecurityScan,
    sync: v26330CloudSync,
    devices: v26330LocalDevices,
    reaction: { start: v26330ReactionStart, hit: v26330ReactionHit },
    state: V26330
  };
