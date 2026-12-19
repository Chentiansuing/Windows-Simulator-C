  /* ============================================================
     Windows Simulator Tester 26330.3265
     Bridge Lab / Run Queue / Search Lab / AI Companion /
     Privacy Shield / Sync Center / Game Vault / Super Hub.
     All state stays in localStorage; all backend calls hit 127.0.0.1.
     ============================================================ */
  var VTESTER3265 = {
    version: '36.0.26330.3265',
    release: 'Bridge Lab · AI Companion · Privacy · Sync · Play',
    types: ['bridgelab', 'runqueue', 'searchlab', 'aicompanion',
            'privacyshield', 'synccenter', 'gamevault', 'superhub3265'],
    key: 'win11_tester3265_state'
  };

  var V3265_GROUPS = {
    link: ['linkHistory', 'linkRetry', 'linkFailover', 'linkLatency'],
    run: ['runQueue', 'runPreset', 'runStream', 'runGuard'],
    seek: ['seekCache', 'seekFilter', 'seekRecent', 'seekExport'],
    ai: ['aiTemplates', 'aiMemory', 'aiContext', 'aiOffline'],
    sec: ['secAudit', 'secShield', 'secSensitive', 'secReport'],
    cloud: ['cloudBoard', 'cloudOffline', 'cloudProfile', 'cloudDevice'],
    game: ['gameFilter', 'gameAchieve', 'gameLaunch', 'gameStats'],
    hub: ['hubAudit', 'hubFlags']
  };
  var V3265_ORDER = ['link', 'run', 'seek', 'ai', 'sec', 'cloud', 'game', 'hub'];
  var V3265_DEFAULT = {};
  V3265_ORDER.forEach(function (g) {
    V3265_GROUPS[g].forEach(function (k) { V3265_DEFAULT[k] = true; });
  });
  var V3265_KEYS = Object.keys(V3265_DEFAULT);

  function v3265Blank() {
    return {
      flags: {},
      bridge: { history: [], latency: [], failover: [] },
      run: { queue: [], presets: [], done: [] },
      search: { cache: {}, recent: [], filter: '', last: null },
      ai: { chat: [], context: 'bridge', offline: false },
      sec: { audits: [], shield: true, sensitive: [], reports: [] },
      cloud: { board: [], queue: [], profile: { name: '', plan: 'free' }, devices: [], last: '' },
      game: { library: [], achievements: [], launches: [], stats: {} }
    };
  }
  var V3265 = { s: v3265Blank(), timer: null };

  function v3265T(k, ctx) {
    var v = _t(k, ctx) || k;
    if (ctx && typeof ctx === 'object') {
      Object.keys(ctx).forEach(function (key) {
        v = String(v).split('{' + key + '}').join(String(ctx[key]));
      });
    }
    return v;
  }
  function v3265Esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function v3265Toast(msg) { if (typeof toast === 'function') { try { toast(msg); } catch (e) {} } }
  function v3265Flag(k) {
    return Object.prototype.hasOwnProperty.call(V3265.s.flags, k)
      ? V3265.s.flags[k] === true : V3265_DEFAULT[k] === true;
  }
  function v3265SetFlag(k, on) {
    if (V3265_KEYS.indexOf(k) < 0) return false;
    V3265.s.flags[k] = !!on;
    v3265Save();
    return true;
  }
  function v3265OnCount() { return V3265_KEYS.filter(v3265Flag).length; }
  function v3265Save() { try { localStorage.setItem(VTESTER3265.key, JSON.stringify(V3265.s)); } catch (e) {} }
  function v3265Load() {
    V3265.s = v3265Blank();
    V3265_KEYS.forEach(function (k) { V3265.s.flags[k] = true; });
    try {
      var raw = JSON.parse(localStorage.getItem(VTESTER3265.key) || '{}');
      if (raw && typeof raw === 'object') {
        V3265_KEYS.forEach(function (k) {
          if (raw.flags && typeof raw.flags[k] === 'boolean') V3265.s.flags[k] = raw.flags[k];
        });
        Object.keys(V3265.s).forEach(function (g) {
          if (g === 'flags' || !raw[g] || typeof raw[g] !== 'object') return;
          Object.keys(V3265.s[g]).forEach(function (k) {
            var want = V3265.s[g][k];
            var got = raw[g][k];
            if (Array.isArray(want) && Array.isArray(got)) V3265.s[g][k] = got;
            else if (want && typeof want === 'object' && got && typeof got === 'object') {
              Object.keys(want).forEach(function (x) {
                if (got[x] !== undefined) want[x] = got[x];
              });
            } else if (typeof got === typeof want) V3265.s[g][k] = got;
          });
        });
      }
    } catch (e) {}
    v3265Save();
  }
  function v3265Download(data, name) {
    try {
      var url = URL.createObjectURL(new Blob([data], { type: 'application/json;charset=utf-8' }));
      var a = document.createElement('a'); a.href = url; a.download = name;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
    } catch (e) {}
  }
  function v3265Api(path, data, cb) {
    if (typeof fetch !== 'function') { cb({ ok: false, error: 'fetch unavailable' }); return; }
    var opts = {};
    if (data) {
      opts.method = 'POST';
      opts.headers = { 'Content-Type': 'application/json' };
      opts.body = JSON.stringify(data);
    }
    try {
      fetch(path, opts).then(function (r) { return r.json(); })
        .then(function (j) { cb(j || { ok: false, error: 'empty response' }); })
        .catch(function (e) { cb({ ok: false, error: String(e) }); });
    } catch (e) { cb({ ok: false, error: String(e) }); }
  }
  function v3265Head(title, sub, chip) {
    return '<div class="v3265-head"><div><h2>' + v3265Esc(title) + '</h2><p>' +
      v3265Esc(sub) + '</p></div><span class="v3265-chip">' + v3265Esc(chip || '3265') + '</span></div>';
  }
  function v3265Body(body, cls, html) {
    if (!body) return;
    body.className = 'v29-app tester3265-app ' + cls;
    body.innerHTML = html;
  }
  function v3265Rows(items, empty) {
    if (!items || !items.length) return '<p class="v3265-empty">' + v3265Esc(empty || v3265T('v3265_empty')) + '</p>';
    return items.map(function (x) {
      return '<div class="v3265-row"><b>' + v3265Esc(x.a) + '</b><span>' + v3265Esc(x.b || '') +
        '</span><em>' + v3265Esc(x.c || '') + '</em></div>';
    }).join('');
  }
  function v3265Bind(body, id, fn) {
    var el = body.querySelector(id);
    if (el) el.onclick = fn;
  }
  function v3265Export(body, id, fn, name) {
    v3265Bind(body, id, function () {
      v3265Download(JSON.stringify(fn(), null, 2), 'tester-3265-' + name + '.json');
      v3265Toast(v3265T('v3265_exported'));
    });
  }

  /* ============================================================
     1. Bridge Lab — history, retry, failover, latency
     ============================================================ */
  function v3265BridgeHistory() {
    var prev = window.__simulator2139a && window.__simulator2139a.state
      ? window.__simulator2139a.state.s.bridge.history : [];
    return (prev || []).concat(V3265.s.bridge.history).slice(0, 20);
  }
  function v3265BridgeSend(body, url, mode) {
    var info = body.querySelector('#v3265LinkInfo');
    if (info) info.textContent = v3265T('v3265_loading');
    v3265Api('/api/bridge/request', { url: url }, function (j) {
      var ok = !!(j && j.ok);
      V3265.s.bridge.history.unshift({ a: ok ? 'HTTP ' + j.status : v3265T('v3265_failed'), b: url, c: (j && j.ms ? j.ms + 'ms' : '') });
      V3265.s.bridge.history = V3265.s.bridge.history.slice(0, 40);
      if (mode === 'retry') {
        V3265.s.bridge.failover.unshift({ a: v3265T('v3265_retry'), b: url, c: ok ? 'OK' : 'ERR' });
        V3265.s.bridge.failover = V3265.s.bridge.failover.slice(0, 20);
      }
      if (info) info.textContent = ok
        ? ('HTTP ' + j.status + ' · ' + j.bytes + 'B · ' + j.ms + 'ms\n' + String(j.body || '').slice(0, 1200))
        : v3265T('v3265_failed') + ': ' + ((j && j.error) || 'unknown');
      v3265Save();
      v3265RenderBridge(body);
    });
  }
  function v3265RenderBridge(body) {
    if (!body) return;
    var s = V3265.s.bridge;
    var hosts = ['api.github.com', 'pypi.org', 'www.microsoft.com'];
    v3265Body(body, 'v3265-link',
      v3265Head(v3265T('app_bridgelab'), v3265T('v3265_note_link'), 'LINK LAB') +
      '<section class="v3265-card"><div class="v3265-input"><input id="v3265LinkUrl" value="https://api.github.com/" />' +
      '<button id="v3265LinkGo">' + v3265Esc(v3265T('v3265_go')) + '</button>' +
      '<button id="v3265LinkFail">' + v3265Esc(v3265T('v3265_failover')) + '</button></div>' +
      '<div class="v3265-chips">' + hosts.map(function (h) {
        return '<button class="v3265-chip" data-link-host="' + h + '">' + h + '</button>';
      }).join('') + '</div>' +
      '<pre class="v3265-out" id="v3265LinkInfo">' + v3265Esc(v3265T('v3265_idle')) + '</pre></section>' +
      '<div class="v3265-grid2"><section class="v3265-card"><h3>' + v3265Esc(v3265T('v3265_history')) + '</h3>' +
      v3265Rows(v3265BridgeHistory().map(function (h) {
        return { a: h.ok === false ? 'ERR' : String(h.ok || 'OK'), b: h.url, c: h.ms || '' };
      })) + '</section>' +
      '<section class="v3265-card"><h3>' + v3265Esc(v3265T('v3265_latency')) + '</h3>' +
      v3265Rows(s.failover) +
      '<button class="v3265-btn" id="v3265LinkProbe">' + v3265Esc(v3265T('v3265_retry')) + '</button></section></div>');
    function url() { var el = body.querySelector('#v3265LinkUrl'); return el ? String(el.value || '').trim() : ''; }
    v3265Bind(body, '#v3265LinkGo', function () { if (url()) v3265BridgeSend(body, url(), 'direct'); });
    v3265Bind(body, '#v3265LinkFail', function () {
      if (!v3265Flag('linkFailover')) { v3265Toast(v3265T('v3265_off')); return; }
      var list = hosts.map(function (h) { return 'https://' + h + '/'; });
      var i = 0;
      function next() {
        if (i >= list.length) return;
        var at = i++;
        v3265Api('/api/bridge/request', { url: list[at] }, function (j) {
          s.failover.unshift({ a: 'HTTP ' + (j && j.status ? j.status : 'ERR'), b: list[at], c: j && j.ms ? j.ms + 'ms' : '' });
          var info = body.querySelector('#v3265LinkInfo');
          if (info && j && j.ok) info.textContent = 'OK · ' + list[at] + ' · ' + j.ms + 'ms';
          v3265Save();
          if (!(j && j.ok)) next(); else v3265RenderBridge(body);
        });
      }
      next();
    });
    v3265Bind(body, '#v3265LinkProbe', function () {
      if (!v3265Flag('linkLatency')) { v3265Toast(v3265T('v3265_off')); return; }
      var t0 = Date.now();
      v3265Api('/api/bridge/status', null, function (j) {
        s.latency.unshift({ a: v3265T('v3265_latency'), b: j && j.hostname || '-', c: (Date.now() - t0) + 'ms' });
        s.latency = s.latency.slice(0, 20);
        v3265Save(); v3265RenderBridge(body);
      });
    });
    body.querySelectorAll('[data-link-host]').forEach(function (b) {
      b.onclick = function () {
        var el = body.querySelector('#v3265LinkUrl');
        if (el) { el.value = 'https://' + b.getAttribute('data-link-host') + '/'; el.focus(); }
      };
    });
    v3265Export(body, '#v3265LinkExport', function () {
      return { build: VTESTER3265.version, link: V3265.s.bridge };
    }, 'link');
  }

  /* ============================================================
     2. Run Queue — preset commands, sequential execution
     ============================================================ */
  var V3265_PRESETS = ['ver', 'hostname', 'systeminfo', 'ipconfig', 'whoami', 'python', 'node', 'git'];
  function v3265RunNext(body) {
    var s = V3265.s.run;
    if (!s.queue.length) { s.done.unshift({ a: v3265T('v3265_done'), b: '-', c: '' }); v3265Save(); v3265RenderRun(body); return; }
    var cmd = s.queue.shift();
    var info = body.querySelector('#v3265RunInfo');
    if (info) info.textContent = v3265T('v3265_loading') + ' ' + cmd;
    v3265Api('/api/local/run', { cmd: cmd }, function (j) {
      s.done.unshift({
        a: j && j.ok ? ('exit ' + j.code) : v3265T('v3265_failed'),
        b: cmd, c: j && j.ms ? j.ms + 'ms' : ''
      });
      s.done = s.done.slice(0, 40);
      v3265Save();
      if (v3265Flag('runStream') && info) {
        info.textContent += '\n$ ' + cmd + '\n' + String((j && j.stdout) || (j && j.error) || '').slice(0, 900);
      }
      if (s.queue.length) v3265RunNext(body); else v3265RenderRun(body);
    });
  }
  function v3265RenderRun(body) {
    if (!body) return;
    var s = V3265.s.run;
    v3265Body(body, 'v3265-run',
      v3265Head(v3265T('app_runqueue'), v3265T('v3265_note_run'), 'RUN QUEUE') +
      '<section class="v3265-card"><h3>' + v3265Esc(v3265T('v3265_preset')) + '</h3>' +
      '<div class="v3265-chips">' + V3265_PRESETS.map(function (c) {
        return '<button class="v3265-chip" data-run-preset="' + c + '">' + c + '</button>';
      }).join('') + '</div>' +
      '<div class="v3265-input"><input id="v3265RunInput" placeholder="ver" />' +
      '<button id="v3265RunAdd">' + v3265Esc(v3265T('v3265_add')) + '</button>' +
      '<button id="v3265RunAll">' + v3265Esc(v3265T('v3265_run_all')) + '</button>' +
      '<button id="v3265RunClear">' + v3265Esc(v3265T('v3265_clear')) + '</button></div>' +
      '<pre class="v3265-out" id="v3265RunInfo">' + v3265Esc(v3265T('v3265_idle')) + '</pre></section>' +
      '<div class="v3265-grid2"><section class="v3265-card"><h3>' + v3265Esc(v3265T('v3265_queue')) + '</h3>' +
      v3265Rows(s.queue.map(function (c) { return { a: c, b: '', c: '' }; })) + '</section>' +
      '<section class="v3265-card"><h3>' + v3265Esc(v3265T('v3265_done')) + '</h3>' +
      v3265Rows(s.done) + '</section></div>' +
      '<p class="v3265-note">' + v3265Esc(v3265T('v3265_safety_note')) + '</p>');
    body.querySelectorAll('[data-run-preset]').forEach(function (b) {
      b.onclick = function () {
        if (!v3265Flag('runPreset')) { v3265Toast(v3265T('v3265_off')); return; }
        s.queue.push(b.getAttribute('data-run-preset'));
        v3265Save(); v3265RenderRun(body);
      };
    });
    v3265Bind(body, '#v3265RunAdd', function () {
      var el = body.querySelector('#v3265RunInput');
      var cmd = el ? String(el.value || '').trim() : '';
      if (!cmd || V3265_PRESETS.indexOf(cmd) < 0) { v3265Toast(v3265T('v3265_failed')); return; }
      s.queue.push(cmd); v3265Save(); v3265RenderRun(body);
    });
    v3265Bind(body, '#v3265RunAll', function () {
      if (!v3265Flag('runQueue')) { v3265Toast(v3265T('v3265_off')); return; }
      v3265RunNext(body);
    });
    v3265Bind(body, '#v3265RunClear', function () {
      s.queue = []; s.done = []; v3265Save(); v3265RenderRun(body);
    });
    v3265Export(body, '#v3265RunExport', function () { return { build: VTESTER3265.version, run: V3265.s.run }; }, 'run');
  }

  /* ============================================================
     3. Search Lab — cache, filters, recent queries
     ============================================================ */
  function v3265RenderSearch(body) {
    if (!body) return;
    var s = V3265.s.search;
    var cached = Object.keys(s.cache);
    var hits = s.last && s.last.hits ? s.last.hits : [];
    var filter = String(s.filter || '').trim().toLowerCase();
    if (filter) hits = hits.filter(function (h) {
      return String(h.name || '').toLowerCase().indexOf(filter) >= 0 ||
             String(h.path || '').toLowerCase().indexOf(filter) >= 0;
    });
    v3265Body(body, 'v3265-seek',
      v3265Head(v3265T('app_searchlab'), v3265T('v3265_note_seek'), 'SEARCH LAB') +
      '<section class="v3265-card"><div class="v3265-form">' +
      '<label>' + v3265Esc(v3265T('v3265_root')) + '<input id="v3265SeekRoot" value="' + v3265Esc(s.last ? s.last.root || '' : '') + '" /></label>' +
      '<label>' + v3265Esc(v3265T('v3265_query')) + '<input id="v3265SeekQ" /></label>' +
      '<label>' + v3265Esc(v3265T('v3265_mode')) + '<select id="v3265SeekMode">' +
      '<option value="name">' + v3265Esc(v3265T('v3265_by_name')) + '</option>' +
      '<option value="content">' + v3265Esc(v3265T('v3265_by_content')) + '</option></select></label>' +
      '<button id="v3265SeekGo">' + v3265Esc(v3265T('v3265_search')) + '</button></div>' +
      '<div class="v3265-input"><input id="v3265SeekFilter" placeholder="' + v3265Esc(v3265T('v3265_filter')) + '" value="' + v3265Esc(s.filter) + '" />' +
      '<button id="v3265SeekFilterGo">' + v3265Esc(v3265T('v3265_filter')) + '</button></div>' +
      '<pre class="v3265-out" id="v3265SeekInfo">' + (s.last
        ? v3265Esc(v3265T('v3265_result', { count: s.last.count, scanned: s.last.scanned, ms: s.last.ms }))
        : v3265Esc(v3265T('v3265_idle'))) + '</pre></section>' +
      '<div class="v3265-grid2"><section class="v3265-card"><h3>' + v3265Esc(v3265T('v3265_results')) + '</h3>' +
      (hits.length ? '<div class="v3265-list">' + hits.slice(0, 40).map(function (h) {
        return '<div class="v3265-hit"><b>' + v3265Esc(h.name) + '</b><code>' + v3265Esc(h.path) + '</code></div>';
      }).join('') + '</div>' : '<p class="v3265-empty">' + v3265Esc(v3265T('v3265_empty')) + '</p>') + '</section>' +
      '<section class="v3265-card"><h3>' + v3265Esc(v3265T('v3265_recent')) + '</h3>' +
      v3265Rows(s.recent) + '<h3>' + v3265Esc(v3265T('v3265_cache')) + '</h3>' +
      v3265Rows(cached.map(function (k) { return { a: k, b: String(s.cache[k]).slice(0, 60), c: '' }; })) + '</section></div>');
    v3265Bind(body, '#v3265SeekGo', function () {
      var q = (body.querySelector('#v3265SeekQ') || {}).value || '';
      if (!String(q).trim()) return;
      var root = (body.querySelector('#v3265SeekRoot') || {}).value || '';
      var mode = (body.querySelector('#v3265SeekMode') || {}).value || 'name';
      var info = body.querySelector('#v3265SeekInfo');
      if (info) info.textContent = v3265T('v3265_loading');
      v3265Api('/api/local/search', { root: root, q: q, mode: mode }, function (j) {
        if (!j || !j.ok) {
          if (info) info.textContent = v3265T('v3265_failed') + ': ' + ((j && j.error) || '');
          return;
        }
        s.last = j;
        if (v3265Flag('seekRecent')) {
          s.recent.unshift({ a: String(q), b: j.count + ' hits', c: new Date().toLocaleTimeString() });
          s.recent = s.recent.slice(0, 20);
        }
        if (v3265Flag('seekCache')) {
          s.cache[String(q)] = j.count + '/' + j.scanned;
          var keys = Object.keys(s.cache);
          if (keys.length > 30) delete s.cache[keys[0]];
        }
        v3265Save(); v3265RenderSearch(body);
      });
    });
    v3265Bind(body, '#v3265SeekFilterGo', function () {
      if (!v3265Flag('seekFilter')) { v3265Toast(v3265T('v3265_off')); return; }
      s.filter = (body.querySelector('#v3265SeekFilter') || {}).value || '';
      v3265Save(); v3265RenderSearch(body);
    });
    v3265Export(body, '#v3265SeekExport', function () {
      return { build: VTESTER3265.version, search: V3265.s.search };
    }, 'search');
  }

  /* ============================================================
     4. AI Companion — templates, memory, context, offline intents
     ============================================================ */
  var V3265_TEMPLATES = [
    { id: 'open', text: 'open bridgelab' },
    { id: 'theme', text: 'dark mode' },
    { id: 'time', text: 'what time is it' },
    { id: 'bridge', text: 'bridge status' },
    { id: 'quote', text: 'quote' },
    { id: 'help', text: 'help' }
  ];
  function v3265Intent(text) {
    var s = String(text || '').toLowerCase();
    if (!s.trim()) return { id: 'empty' };
    if (/^(open|launch|start)|打开|启动/.test(s)) return { id: 'open', target: s.replace(/^(open|launch|start|打开|启动)\s*/, '').trim() };
    if (/dark|夜间|深色/.test(s)) return { id: 'dark' };
    if (/light|浅色|亮色/.test(s)) return { id: 'light' };
    if (/time|date|时间|几点/.test(s)) return { id: 'time' };
    if (/bridge|桥接/.test(s)) return { id: 'bridge' };
    if (/quote|名言|鸡汤/.test(s)) return { id: 'quote' };
    if (/help|帮助|功能/.test(s)) return { id: 'help' };
    return { id: 'unknown' };
  }
  function v3265AiReply(intent) {
    switch (intent.id) {
      case 'open':
        var t = String(intent.target || '').toLowerCase();
        var found = VTESTER3265.types.filter(function (x) { return x.indexOf(t) >= 0 || t.indexOf(x) >= 0; })[0];
        if (found && typeof AppWindows !== 'undefined') {
          AppWindows.open(found);
          return v3265T('v3265_ai_opened', { n: v3265T('app_' + found) });
        }
        return v3265T('v3265_ai_noapp');
      case 'dark':
        try { document.documentElement.setAttribute('data-theme', 'dark'); } catch (e) {}
        return v3265T('v3265_ai_dark');
      case 'light':
        try { document.documentElement.setAttribute('data-theme', 'light'); } catch (e) {}
        return v3265T('v3265_ai_light');
      case 'time': return new Date().toLocaleString();
      case 'bridge':
        return v3265Flag('aiOffline')
          ? v3265T('v3265_ai_offline')
          : v3265T('v3265_ai_bridge') + ': ' + V3265.s.bridge.history.length;
      case 'quote': return 'Small steps every day add up to big changes.';
      case 'help': return v3265T('v3265_ai_help');
      case 'empty': return v3265T('v3265_idle');
      default: return v3265T('v3265_ai_unknown');
    }
  }
  function v3265AiSend(body, text) {
    var input = body.querySelector('#v3265AiInput');
    var q = text || (input ? String(input.value || '') : '');
    q = String(q).trim().slice(0, 240);
    if (!q) return;
    var intent = v3265Intent(q);
    var a = v3265AiReply(intent);
    V3265.s.ai.chat.unshift({ a: q, b: a, c: new Date().toLocaleTimeString() });
    V3265.s.ai.chat = V3265.s.ai.chat.slice(0, 40);
    if (v3265Flag('aiContext')) V3265.s.ai.context = intent.id;
    v3265Save();
    if (input) input.value = '';
    v3265RenderAi(body);
  }
  function v3265RenderAi(body) {
    if (!body) return;
    var s = V3265.s.ai;
    v3265Body(body, 'v3265-ai',
      v3265Head(v3265T('app_aicompanion'), v3265T('v3265_note_ai'), 'AI 4') +
      '<div class="v3265-stats"><div><b>' + s.chat.length + '</b><span>' + v3265Esc(v3265T('v3265_memory')) + '</span></div>' +
      '<div><b>' + v3265Esc(s.context) + '</b><span>' + v3265Esc(v3265T('v3265_context')) + '</span></div>' +
      '<div><b>' + (s.offline ? v3265T('v3265_off') : 'LOCAL') + '</b><span>' + v3265Esc(v3265T('v3265_offline')) + '</span></div></div>' +
      '<section class="v3265-card"><div class="v3265-chips">' + V3265_TEMPLATES.map(function (x) {
        return '<button class="v3265-chip" data-ai-tpl="' + x.id + '">' + v3265Esc(x.text) + '</button>';
      }).join('') + '</div>' +
      '<div class="v3265-input"><input id="v3265AiInput" maxlength="240" />' +
      '<button id="v3265AiSend">' + v3265Esc(v3265T('v3265_send')) + '</button>' +
      '<button id="v3265AiClear">' + v3265Esc(v3265T('v3265_clear')) + '</button></div>' +
      '<div class="v3265-list">' + (s.chat.length ? s.chat.map(function (c) {
        return '<div class="v3265-msg"><b>' + v3265Esc(c.a) + '</b><span>' + v3265Esc(c.b) + '</span><em>' + v3265Esc(c.c) + '</em></div>';
      }).join('') : '<p class="v3265-empty">' + v3265Esc(v3265T('v3265_empty')) + '</p>') + '</div></section>');
    v3265Bind(body, '#v3265AiSend', function () { v3265AiSend(body); });
    var input = body.querySelector('#v3265AiInput');
    if (input) input.onkeydown = function (e) { if (e.key === 'Enter') { e.preventDefault(); v3265AiSend(body); } };
    v3265Bind(body, '#v3265AiClear', function () {
      s.chat = []; v3265Save(); v3265RenderAi(body);
    });
    body.querySelectorAll('[data-ai-tpl]').forEach(function (b) {
      b.onclick = function () {
        if (!v3265Flag('aiTemplates')) { v3265Toast(v3265T('v3265_off')); return; }
        var id = b.getAttribute('data-ai-tpl');
        var found = V3265_TEMPLATES.filter(function (x) { return x.id === id; })[0];
        if (found) v3265AiSend(body, found.text);
      };
    });
    v3265Export(body, '#v3265AiExport', function () { return { build: VTESTER3265.version, ai: V3265.s.ai }; }, 'ai');
  }

  /* ============================================================
     5. Privacy Shield — audit, shield, sensitive keys, reports
     ============================================================ */
  function v3265Audit() {
    var issues = [];
    var storageOk = true;
    try { localStorage.setItem('__v3265_probe', '1'); localStorage.removeItem('__v3265_probe'); }
    catch (e) { storageOk = false; issues.push(v3265T('v3265_sec_storage')); }
    var bad = 0;
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (!k || k === VTESTER3265.key) continue;
        var v = localStorage.getItem(k);
        if (v && (v.charAt(0) === '{' || v.charAt(0) === '[')) {
          try { JSON.parse(v); } catch (e) { bad++; }
        }
      }
    } catch (e) {}
    if (bad) issues.push(v3265T('v3265_sec_json'));
    if (v3265OnCount() !== V3265_KEYS.length) issues.push(v3265T('v3265_sec_flags'));
    var sensitive = [];
    try {
      for (var j = 0; j < localStorage.length; j++) {
        var key = localStorage.key(j) || '';
        if (/pass|token|secret|credential|密码|令牌/i.test(key)) sensitive.push(key);
      }
    } catch (e) {}
    var score = Math.max(0, 100 - issues.length * 14 - (V3265.s.sec.shield ? 0 : 16) - sensitive.length * 6);
    var rec = { a: String(score), b: new Date().toLocaleString(), c: issues.length + ' issues' };
    V3265.s.sec.audits.unshift(rec);
    V3265.s.sec.audits = V3265.s.sec.audits.slice(0, 20);
    if (v3265Flag('secSensitive')) V3265.s.sec.sensitive = sensitive.slice(0, 30);
    v3265Save();
    return { score: score, issues: issues, sensitive: sensitive };
  }
  function v3265RenderSecurity(body) {
    if (!body) return;
    var s = V3265.s.sec;
    var a = v3265Audit();
    v3265Body(body, 'v3265-sec',
      v3265Head(v3265T('app_privacyshield'), v3265T('v3265_note_sec'), 'PRIVACY') +
      '<div class="v3265-score"><b>' + a.score + '</b><div><h3>' + v3265Esc(v3265T('v3265_score')) + '</h3>' +
      '<p>' + v3265Esc(v3265T('v3265_sec_issues')) + ': ' + a.issues.length + '</p>' +
      '<button id="v3265SecScan">' + v3265Esc(v3265T('v3265_audit')) + '</button>' +
      '<button id="v3265SecShield">' + v3265Esc(v3265T(s.shield ? 'v3265_shield_on' : 'v3265_shield_off')) + '</button></div></div>' +
      '<div class="v3265-grid2"><section class="v3265-card"><h3>' + v3265Esc(v3265T('v3265_sec_issues')) + '</h3>' +
      v3265Rows(a.issues.map(function (x) { return { a: x, b: '', c: '' }; })) + '</section>' +
      '<section class="v3265-card"><h3>' + v3265Esc(v3265T('v3265_sensitive')) + '</h3>' +
      v3265Rows(s.sensitive.map(function (k) { return { a: k, b: v3265T('v3265_masked'), c: '' }; })) + '</section></div>' +
      '<section class="v3265-card"><h3>' + v3265Esc(v3265T('v3265_history')) + '</h3>' +
      v3265Rows(s.audits) + '</section>' +
      '<p class="v3265-note">' + v3265Esc(v3265T('v3265_local_note')) + '</p>');
    v3265Bind(body, '#v3265SecScan', function () { v3265RenderSecurity(body); });
    v3265Bind(body, '#v3265SecShield', function () {
      if (!v3265Flag('secShield')) { v3265Toast(v3265T('v3265_off')); return; }
      s.shield = !s.shield; v3265Save(); v3265RenderSecurity(body);
    });
    v3265Export(body, '#v3265SecExport', function () { return { build: VTESTER3265.version, sec: V3265.s.sec }; }, 'security');
  }

  /* ============================================================
     6. Sync Center — board, offline queue, profile, devices
     ============================================================ */
  function v3265Sync(body) {
    var c = V3265.s.cloud;
    var stamp = new Date().toLocaleString();
    c.board.unshift({
      a: v3265T('v3265_sync'), b: stamp,
      c: V3265_KEYS.length + '/' + VTESTER3265.types.length
    });
    c.board = c.board.slice(0, 20);
    c.last = stamp;
    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      c.queue.unshift({ a: v3265T('v3265_offline_queue'), b: stamp, c: 'pending' });
      c.queue = c.queue.slice(0, 20);
    }
    v3265Save(); v3265RenderCloud(body);
    v3265Toast(v3265T('v3265_synced'));
  }
  function v3265RenderCloud(body) {
    if (!body) return;
    var c = V3265.s.cloud;
    var devices = c.devices.length ? c.devices : [
      { name: 'This browser', type: 'local' },
      { name: 'Simulator ' + v3265OnCount() + ' flags', type: 'state' }
    ];
    v3265Body(body, 'v3265-cloud',
      v3265Head(v3265T('app_synccenter'), v3265T('v3265_note_cloud'), 'SYNC') +
      '<section class="v3265-card"><div class="v3265-profile"><b>' + v3265Esc(c.profile.name || v3265T('v3265_anonymous')) +
      '</b><span>' + v3265Esc(c.profile.plan) + '</span></div>' +
      '<div class="v3265-input"><input id="v3265CloudName" value="' + v3265Esc(c.profile.name) + '" />' +
      '<button id="v3265CloudSave">' + v3265Esc(v3265T('v3265_save')) + '</button>' +
      '<button id="v3265CloudSync">' + v3265Esc(v3265T('v3265_sync')) + '</button></div>' +
      '<p class="v3265-note">' + v3265Esc(v3265T('v3265_last', { t: c.last || '-' })) + '</p></section>' +
      '<div class="v3265-grid2"><section class="v3265-card"><h3>' + v3265Esc(v3265T('v3265_board')) + '</h3>' +
      v3265Rows(c.board) + '</section><section class="v3265-card"><h3>' + v3265Esc(v3265T('v3265_offline_queue')) + '</h3>' +
      v3265Rows(c.queue) + '</section></div>' +
      '<section class="v3265-card"><h3>' + v3265Esc(v3265T('v3265_devices')) + '</h3>' +
      v3265Rows(devices.map(function (d) { return { a: d.name, b: d.type, c: '' }; })) + '</section>' +
      '<p class="v3265-note">' + v3265Esc(v3265T('v3265_local_note')) + '</p>');
    v3265Bind(body, '#v3265CloudSave', function () {
      if (!v3265Flag('cloudProfile')) { v3265Toast(v3265T('v3265_off')); return; }
      var el = body.querySelector('#v3265CloudName');
      c.profile.name = el ? String(el.value || '').trim().slice(0, 60) : '';
      v3265Save(); v3265RenderCloud(body);
    });
    v3265Bind(body, '#v3265CloudSync', function () { v3265Sync(body); });
    v3265Export(body, '#v3265CloudExport', function () { return { build: VTESTER3265.version, cloud: V3265.s.cloud }; }, 'cloud');
  }

  /* ============================================================
     7. Game Vault — filters, achievements, launches, stats
     ============================================================ */
  var V3265_GAMES = [
    { id: 'reaction', n: 'Reaction', t: 'speed' },
    { id: 'lantern', n: 'Lantern', t: 'calm' },
    { id: 'bridge', n: 'Bridge Run', t: 'system' },
    { id: 'search', n: 'Search Hunt', t: 'system' }
  ];
  function v3265Launch(body, id) {
    if (!v3265Flag('gameLaunch')) { v3265Toast(v3265T('v3265_off')); return; }
    var g = V3265.s.game;
    g.launches.unshift({ a: id, b: new Date().toLocaleTimeString(), c: 'OK' });
    g.launches = g.launches.slice(0, 30);
    if (v3265Flag('gameStats')) {
      g.stats[id] = (g.stats[id] || 0) + 1;
      if (g.launches.length >= 3 && g.achievements.indexOf('starter') < 0) g.achievements.push('starter');
      if ((g.stats[id] || 0) >= 5 && g.achievements.indexOf('regular') < 0) g.achievements.push('regular');
    }
    v3265Save(); v3265RenderGame(body);
  }
  function v3265RenderGame(body) {
    if (!body) return;
    var g = V3265.s.game;
    var filter = String(g.library.length ? g.library[0] : '') || 'all';
    var games = V3265_GAMES.filter(function (x) { return filter === 'all' || x.t === filter || !v3265Flag('gameFilter'); });
    v3265Body(body, 'v3265-game',
      v3265Head(v3265T('app_gamevault'), v3265T('v3265_note_game'), 'VAULT') +
      '<div class="v3265-stats"><div><b>' + g.launches.length + '</b><span>' + v3265Esc(v3265T('v3265_launch')) + '</span></div>' +
      '<div><b>' + g.achievements.length + '</b><span>' + v3265Esc(v3265T('v3265_achievements')) + '</span></div>' +
      '<div><b>' + Object.keys(g.stats).length + '</b><span>' + v3265Esc(v3265T('v3265_stats')) + '</span></div></div>' +
      '<section class="v3265-card"><div class="v3265-chips">' +
      ['all', 'speed', 'calm', 'system'].map(function (f) {
        return '<button class="v3265-chip' + (filter === f ? ' on' : '') + '" data-game-filter="' + f + '">' + f + '</button>';
      }).join('') + '</div><div class="v3265-cards">' + games.map(function (x) {
        return '<button class="v3265-tile" data-game-launch="' + x.id + '"><b>' + x.n + '</b><span>' + x.t + ' · ' +
          v3265Esc(String(g.stats[x.id] || 0)) + '</span></button>';
      }).join('') + '</div></section>' +
      '<div class="v3265-grid2"><section class="v3265-card"><h3>' + v3265Esc(v3265T('v3265_achievements')) + '</h3>' +
      (g.achievements.length ? g.achievements.map(function (a) {
        return '<div class="v3265-ach">' + v3265Esc(a) + ' · ' + v3265Esc(v3265T('v3265_unlocked')) + '</div>';
      }).join('') : '<p class="v3265-empty">' + v3265Esc(v3265T('v3265_empty')) + '</p>') + '</section>' +
      '<section class="v3265-card"><h3>' + v3265Esc(v3265T('v3265_history')) + '</h3>' +
      v3265Rows(g.launches) + '</section></div>');
    body.querySelectorAll('[data-game-filter]').forEach(function (b) {
      b.onclick = function () {
        g.library = [b.getAttribute('data-game-filter')];
        v3265Save(); v3265RenderGame(body);
      };
    });
    body.querySelectorAll('[data-game-launch]').forEach(function (b) {
      b.onclick = function () { v3265Launch(body, b.getAttribute('data-game-launch')); };
    });
    v3265Export(body, '#v3265GameExport', function () { return { build: VTESTER3265.version, game: V3265.s.game }; }, 'game');
  }

  /* ============================================================
     8. Super Hub — modules, flags, audit
     ============================================================ */
  var V3265_MODULES = [
    ['bridgelab', 'v3265_card_link'], ['runqueue', 'v3265_card_run'],
    ['searchlab', 'v3265_card_seek'], ['aicompanion', 'v3265_card_ai'],
    ['privacyshield', 'v3265_card_sec'], ['synccenter', 'v3265_card_cloud'],
    ['gamevault', 'v3265_card_game'], ['superhub3265', 'v3265_card_hub']
  ];
  function v3265FullAudit() {
    return {
      build: VTESTER3265.version,
      flags: { total: V3265_KEYS.length, enabled: v3265OnCount() },
      apps: VTESTER3265.types.slice(),
      registered: VTESTER3265.types.every(function (t) {
        return typeof V27 !== 'undefined' && V27.types.indexOf(t) >= 0;
      }),
      link: V3265.s.bridge.history.length,
      run: V3265.s.run.done.length,
      search: Object.keys(V3265.s.search.cache).length,
      ai: V3265.s.ai.chat.length,
      security: V3265.s.sec.audits.length ? V3265.s.sec.audits[0].a : 0,
      cloud: V3265.s.cloud.board.length,
      game: V3265.s.game.launches.length,
      hooks: {
        bridge: typeof v3265BridgeSend === 'function',
        run: typeof v3265RunNext === 'function',
        search: typeof v3265RenderSearch === 'function',
        ai: typeof v3265Intent === 'function',
        security: typeof v3265Audit === 'function',
        cloud: typeof v3265Sync === 'function',
        game: typeof v3265Launch === 'function'
      }
    };
  }
  function v3265RenderHub(body) {
    if (!body) return;
    var a = v3265FullAudit();
    var cards = V3265_MODULES.map(function (m) {
      return '<button class="v3265-tile" data-open-app="' + m[0] + '"><b>' + v3265Esc(v3265T(m[1])) +
        '</b><span>' + v3265Esc(v3265T(m[1] + '_d')) + '</span></button>';
    }).join('');
    var flagHtml = V3265_ORDER.map(function (grp) {
      return '<section><h3>' + v3265Esc(v3265T('v3265_group_' + grp)) + '</h3><div class="v3265-flags">' +
        V3265_GROUPS[grp].map(function (k) {
          return '<button class="v3265-chip' + (v3265Flag(k) ? ' on' : '') + '" data-flag="' + k + '">' +
            v3265Esc(v3265T('v3265_flag_' + k)) + '</button>';
        }).join('') + '</div></section>';
    }).join('');
    v3265Body(body, 'v3265-hub',
      v3265Head(v3265T('app_superhub3265'), v3265T('v3265_note_hub'), 'SUPER HUB') +
      '<div class="v3265-summary"><b>' + a.flags.enabled + '/' + a.flags.total + '</b><span>' +
      v3265Esc(v3265T('v3265_flags')) + '</span>' +
      '<button id="v3265AllOn">' + v3265Esc(v3265T('v3265_all_on')) + '</button>' +
      '<button id="v3265HubExport">' + v3265Esc(v3265T('v3265_export')) + '</button></div>' +
      '<div class="v3265-cards">' + cards + '</div><div class="v3265-flagwrap">' + flagHtml + '</div>' +
      '<section class="v3265-card"><h3>' + v3265Esc(v3265T('v3265_audit_title')) + '</h3>' +
      '<div class="v3265-audit"><div><span>' + v3265Esc(v3265T('v3265_build')) + '</span><b>' + a.build + '</b></div>' +
      '<div><span>' + v3265Esc(v3265T('v3265_registered')) + '</span><b>' + (a.registered ? 'OK' : 'ERR') + '</b></div>' +
      '<div><span>LINK</span><b>' + a.link + '</b></div><div><span>RUN</span><b>' + a.run + '</b></div>' +
      '<div><span>SEARCH</span><b>' + a.search + '</b></div><div><span>AI</span><b>' + a.ai + '</b></div>' +
      '<div><span>SEC</span><b>' + a.security + '</b></div><div><span>CLOUD</span><b>' + a.cloud + '</b></div>' +
      '<div><span>GAME</span><b>' + a.game + '</b></div></div></section>' +
      '<p class="v3265-note">' + v3265Esc(v3265T('v3265_local_note')) + '</p>');
    body.querySelectorAll('[data-open-app]').forEach(function (b) {
      b.onclick = function () { if (typeof AppWindows !== 'undefined') AppWindows.open(b.getAttribute('data-open-app')); };
    });
    body.querySelectorAll('[data-flag]').forEach(function (b) {
      b.onclick = function () {
        var k = b.getAttribute('data-flag');
        v3265SetFlag(k, !v3265Flag(k));
        v3265RenderHub(body);
      };
    });
    v3265Bind(body, '#v3265AllOn', function () {
      V3265_KEYS.forEach(function (k) { V3265.s.flags[k] = true; });
      v3265Save(); v3265RenderHub(body);
    });
    v3265Export(body, '#v3265HubExport', v3265FullAudit, 'audit');
  }

  /* ============================================================
     Debugging API extension — 61 original parameters preserved,
     12 new 3265 parameters appended to the same console.
     ============================================================ */
  var V3265_ARGS = [
    'bridgeLab', 'runQueue', 'searchLab', 'aiCompanion',
    'privacyShield', 'syncCenter', 'gameVault', 'superHub',
    'api3265', 'linkProbe', 'secAuditNow', 'cloudSyncNow'
  ];
  if (typeof C4_GROUPS !== 'undefined') {
    C4_GROUPS.super3265 = V3265_ARGS.slice();
    if (typeof C4_GROUP_LABEL !== 'undefined') C4_GROUP_LABEL.super3265 = 'c4_g_super3265';
  }
  if (typeof C4_ARGS !== 'undefined') {
    V3265_ARGS.forEach(function (a) { if (C4_ARGS.indexOf(a) < 0) C4_ARGS.push(a); });
  }
  function v3265Log(msg, kind) {
    if (typeof t4123Log === 'function') { try { t4123Log(msg, kind || 'ok'); } catch (e) {} }
  }
  var v3265ArgOld = typeof t4123RunArg === 'function' ? t4123RunArg : function () { return null; };
  t4123RunArg = function (cmd, value) {
    var c = String(cmd || '');
    var map = {
      bridgeLab: 'bridgelab', runQueue: 'runqueue', searchLab: 'searchlab',
      aiCompanion: 'aicompanion', privacyShield: 'privacyshield',
      syncCenter: 'synccenter', gameVault: 'gamevault', superHub: 'superhub3265'
    };
    if (map[c]) {
      if (typeof AppWindows !== 'undefined') AppWindows.open(map[c]);
      v3265Log('3265: opened ' + map[c], 'ok');
      return;
    }
    if (c === 'api3265') {
      v3265Log('3265 audit: ' + JSON.stringify(v3265FullAudit()), 'ok');
      return;
    }
    if (c === 'linkProbe') {
      v3265Api('/api/bridge/status', null, function (j) {
        v3265Log('bridge status: ' + (j && j.ok ? j.hostname : v3265T('v3265_failed')), j && j.ok ? 'ok' : 'err');
      });
      return;
    }
    if (c === 'secAuditNow') {
      var a = v3265Audit();
      v3265Log('privacy score: ' + a.score + ' / issues: ' + a.issues.length, 'ok');
      return;
    }
    if (c === 'cloudSyncNow') {
      var cstate = V3265.s.cloud;
      cstate.last = new Date().toLocaleString();
      cstate.board.unshift({ a: v3265T('v3265_sync'), b: cstate.last, c: 'API' });
      cstate.board = cstate.board.slice(0, 20);
      v3265Save();
      v3265Log('sync snapshot: ' + cstate.last, 'ok');
      return;
    }
    return v3265ArgOld.call(this, cmd, value);
  };

  /* ============================================================
     Registration — non-invasive wrappers
     ============================================================ */
  var V3265_PAGES = [
    ['bridgelab', 'set_bridgelab', '<svg viewBox="0 0 16 16"><path d="M2 8h12M8 2c2 2 2 10 0 12M8 2c-2 2-2 10 0 12" fill="none" stroke="currentColor" stroke-width="1.2"/><circle cx="8" cy="8" r="6" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>'],
    ['runqueue', 'set_runqueue', '<svg viewBox="0 0 16 16"><rect x="2" y="3" width="12" height="10" rx="2" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M4.5 6.5l2 1.5-2 1.5M8 10h3.5" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>'],
    ['searchlab', 'set_searchlab', '<svg viewBox="0 0 16 16"><circle cx="7" cy="7" r="4" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M10 10l4 4" stroke="currentColor" stroke-width="1.4"/></svg>'],
    ['aicompanion', 'set_aicompanion', '<svg viewBox="0 0 16 16"><path d="M8 2a4.5 4.5 0 0 1 4.5 4.5c0 2-1.6 3.1-2 4.5h-5c-.4-1.4-2-2.5-2-4.5A4.5 4.5 0 0 1 8 2z" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M6 14h4" stroke="currentColor" stroke-width="1.2"/></svg>'],
    ['privacyshield', 'set_privacyshield', '<svg viewBox="0 0 16 16"><path d="M8 2l5 2v4c0 3-2 5-5 6-3-1-5-3-5-6V4z" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M5.8 8l1.5 1.5 3-3" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>'],
    ['synccenter', 'set_synccenter', '<svg viewBox="0 0 16 16"><path d="M4.5 12a3 3 0 0 1 .3-6A4 4 0 0 1 12.4 6.5 2.8 2.8 0 0 1 12 12z" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>'],
    ['gamevault', 'set_gamevault', '<svg viewBox="0 0 16 16"><rect x="2" y="5" width="12" height="7" rx="3" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M5 7v3M3.5 8.5h3M10.5 8h.01M12 10h.01" stroke="currentColor" stroke-width="1.4"/></svg>'],
    ['superhub3265', 'set_superhub3265', '<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="2" fill="currentColor"/><circle cx="3" cy="4" r="1.5" fill="none" stroke="currentColor"/><circle cx="13" cy="4" r="1.5" fill="none" stroke="currentColor"/><circle cx="3" cy="12" r="1.5" fill="none" stroke="currentColor"/><circle cx="13" cy="12" r="1.5" fill="none" stroke="currentColor"/></svg>']
  ];
  var V3265_RENDER = {
    bridgelab: v3265RenderBridge, runqueue: v3265RenderRun, searchlab: v3265RenderSearch,
    aicompanion: v3265RenderAi, privacyshield: v3265RenderSecurity,
    synccenter: v3265RenderCloud, gamevault: v3265RenderGame, superhub3265: v3265RenderHub
  };
  if (typeof AppWindows !== 'undefined') {
    var v3265RenderOld = AppWindows._renderContent;
    AppWindows._renderContent = function (win, type, opts) {
      var body = win && win.querySelector ? win.querySelector('.win-body') : null;
      if (V3265_RENDER[type]) return V3265_RENDER[type](body);
      return v3265RenderOld.call(this, win, type, opts);
    };
    var v3265TitleOld = AppWindows._defaultTitle;
    AppWindows._defaultTitle = function (type) {
      var page = V3265_PAGES.filter(function (p) { return p[0] === type; })[0];
      if (page) return v3265T('app_' + type);
      return v3265TitleOld.call(this, type);
    };
    var v3265IconOld = AppWindows._defaultIcon;
    AppWindows._defaultIcon = function (type) {
      var page = V3265_PAGES.filter(function (p) { return p[0] === type; })[0];
      if (page) return page[2];
      return v3265IconOld.call(this, type);
    };
  }
  if (typeof V27 !== 'undefined') V27.types = V27.types.concat(VTESTER3265.types);
  if (typeof V231_CATS !== 'undefined') {
    V3265_PAGES.forEach(function (p) {
      V231_CATS[p[0]] = p[0] === 'gamevault' ? 'media' : 'system';
    });
  }
  if (typeof V34B2_PAGES !== 'undefined') {
    V3265_PAGES.forEach(function (p, i) { V34B2_PAGES.splice(1 + i, 0, p); });
  }
  var v3265BuildOld = v34b2BuildPage;
  v34b2BuildPage = function (body, page) {
    var found = V3265_PAGES.filter(function (p) { return p[0] === page; })[0];
    if (found && typeof v34b2Group === 'function') {
      var h = {}; V34B2.handlers = h;
      h[page] = function () { if (typeof AppWindows !== 'undefined') AppWindows.open(page); };
      return [v34b2Group(v3265T(found[1]), [v34b2Link(page, v3265T('app_' + page), v3265T('v3265_link_' + page))])];
    }
    return v3265BuildOld.call(this, body, page);
  };
  var v3265ChecksOld = v34bChecks;
  v34bChecks = function () {
    var a = v3265FullAudit();
    return v3265ChecksOld().concat([
      ['v3265_diag_flags', a.flags.total === 30 && a.flags.enabled === 30],
      ['v3265_diag_apps', a.registered],
      ['v3265_diag_link', a.hooks.bridge],
      ['v3265_diag_run', a.hooks.run],
      ['v3265_diag_seek', a.hooks.search],
      ['v3265_diag_ai', a.hooks.ai],
      ['v3265_diag_sec', a.hooks.security],
      ['v3265_diag_cloud', a.hooks.cloud],
      ['v3265_diag_game', a.hooks.game]
    ]);
  };
  var v3265CmdsOld = v27Commands;
  v27Commands = function () {
    return v3265CmdsOld().concat(VTESTER3265.types.map(function (t) {
      return { id: 'app:' + t, group: 'apps', label: v3265T('app_' + t), mark: '65' };
    }));
  };
  document.addEventListener('langchange', function () {
    $$('.app-window').forEach(function (win) {
      var t = win.dataset.type;
      if (V3265_RENDER[t]) AppWindows._renderContent(win, t);
    });
  });

  v3265Load();
  window.__simulator3265 = {
    version: VTESTER3265.version,
    flags: { all: V3265_KEYS.slice(), is: v3265Flag, set: v3265SetFlag, count: v3265OnCount },
    audit: v3265FullAudit,
    api: v3265Api,
    intent: v3265Intent,
    reply: v3265AiReply,
    export: v3265Download,
    render: V3265_RENDER,
    state: V3265
  };
