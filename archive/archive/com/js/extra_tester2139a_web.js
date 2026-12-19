  /* ============================================================
     Windows Simulator Tester 26330.2139a
     Real network bridge / local command runtime / local disk search.
     All backend calls hit 127.0.0.1 only, with whitelists and timeouts.
     Also repairs the syntax damage left in serve.py / project.json / bat.
     ============================================================ */
  var VTESTER2139A = {
    version: '36.0.26330.2139a',
    release: 'Bridge · Local Runtime · Search',
    types: ['bridgehub', 'localrun', 'localsearch', 'bridgeoverview'],
    key: 'win11_tester2139a_state'
  };

  var V2139A_GROUPS = {
    bridge: ['bridgeStatus', 'bridgeFetch', 'bridgeWhitelist', 'bridgeProxy'],
    runtime: ['runCommands', 'runHistory', 'runOutput', 'runSafety'],
    search: ['searchByName', 'searchByContent', 'searchPreview', 'searchHistory'],
    hub: ['hubAudit', 'hubFlags']
  };
  var V2139A_ORDER = ['bridge', 'runtime', 'search', 'hub'];
  var V2139A_DEFAULT = {};
  V2139A_ORDER.forEach(function (g) {
    V2139A_GROUPS[g].forEach(function (k) { V2139A_DEFAULT[k] = true; });
  });
  var V2139A_KEYS = Object.keys(V2139A_DEFAULT);

  var V2139A = {
    s: {
      flags: {},
      bridge: { status: null, history: [], lastUrl: '', hosts: [] },
      run: { history: [], last: null, commands: [] },
      search: { history: [], last: null, root: '', q: '', mode: 'name' }
    }
  };

  function v2139aT(k, ctx) {
    var v = _t(k, ctx) || k;
    if (ctx && typeof ctx === 'object') {
      Object.keys(ctx).forEach(function (key) { v = String(v).split('{' + key + '}').join(String(ctx[key])); });
    }
    return v;
  }
  function v2139aEsc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function v2139aToast(msg) { if (typeof toast === 'function') { try { toast(msg); } catch (e) {} } }
  function v2139aFlag(k) {
    return Object.prototype.hasOwnProperty.call(V2139A.s.flags, k) ? V2139A.s.flags[k] === true : V2139A_DEFAULT[k] === true;
  }
  function v2139aSetFlag(k, on) {
    if (V2139A_KEYS.indexOf(k) < 0) return false;
    V2139A.s.flags[k] = !!on;
    v2139aSave();
    return true;
  }
  function v2139aOnCount() { return V2139A_KEYS.filter(v2139aFlag).length; }
  function v2139aSave() { try { localStorage.setItem(VTESTER2139A.key, JSON.stringify(V2139A.s)); } catch (e) {} }
  function v2139aLoad() {
    V2139A.s = {
      flags: {},
      bridge: { status: null, history: [], lastUrl: '', hosts: [] },
      run: { history: [], last: null, commands: [] },
      search: { history: [], last: null, root: '', q: '', mode: 'name' }
    };
    V2139A_KEYS.forEach(function (k) { V2139A.s.flags[k] = true; });
    try {
      var raw = JSON.parse(localStorage.getItem(VTESTER2139A.key) || '{}');
      if (raw && typeof raw === 'object') {
        V2139A_KEYS.forEach(function (k) {
          if (raw.flags && typeof raw.flags[k] === 'boolean') V2139A.s.flags[k] = raw.flags[k];
        });
        ['bridge', 'run', 'search'].forEach(function (g) {
          if (!raw[g] || typeof raw[g] !== 'object') return;
          Object.keys(V2139A.s[g]).forEach(function (k) {
            if (raw[g][k] !== undefined && raw[g][k] !== null) V2139A.s[g][k] = raw[g][k];
          });
        });
      }
    } catch (e) {}
    v2139aSave();
  }
  function v2139aDownload(data, name) {
    try {
      var url = URL.createObjectURL(new Blob([data], { type: 'application/json;charset=utf-8' }));
      var a = document.createElement('a'); a.href = url; a.download = name;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
    } catch (e) {}
  }
  function v2139aApi(path, data, cb) {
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
  function v2139aText(el, key) {
    if (el) el.textContent = v2139aT(key);
  }

  /* ============================================================
     Bridge network center
     ============================================================ */
  function v2139aRenderBridge(body) {
    if (!body) return;
    var s = V2139A.s.bridge;
    var dns = (s.status && s.status.dns) || {};
    var proxy = (s.status && s.status.proxies) || {};
    var proxyKeys = Object.keys(proxy);
    var dnsRows = Object.keys(dns).map(function (h) {
      var d = dns[h] || {};
      return '<div class="v2139a-kv"><span>' + v2139aEsc(h) + '</span><b class="' + (d.ok ? 'ok' : 'bad') + '">' +
        v2139aEsc(d.ok ? d.ip + ' · ' + d.ms + 'ms' : (d.error || 'failed')) + '</b></div>';
    }).join('');
    body.innerHTML =
      '<div class="v2139a-head"><h2>' + v2139aEsc(v2139aT('app_bridgehub')) + '</h2>' +
      '<p>' + v2139aEsc(v2139aT('v2139a_bridge_note')) + '</p></div>' +
      '<div class="v2139a-grid">' +
      '<section class="v2139a-card"><h3>' + v2139aEsc(v2139aT('v2139a_status')) + '</h3>' +
      '<div class="v2139a-kv"><span>' + v2139aEsc(v2139aT('v2139a_host')) + '</span><b>' + v2139aEsc((s.status && s.status.hostname) || '—') + '</b></div>' +
      '<div class="v2139a-kv"><span>' + v2139aEsc(v2139aT('v2139a_ip')) + '</span><b>' + v2139aEsc((s.status && s.status.localIp) || '—') + '</b></div>' +
      '<div class="v2139a-kv"><span>' + v2139aEsc(v2139aT('v2139a_proxy')) + '</span><b>' + v2139aEsc(proxyKeys.length ? proxyKeys.join(', ') : v2139aT('v2139a_none')) + '</b></div>' +
      dnsRows + '<button class="v2139a-btn" id="v2139aStatusBtn">' + v2139aEsc(v2139aT('v2139a_refresh')) + '</button></section>' +
      '<section class="v2139a-card"><h3>' + v2139aEsc(v2139aT('v2139a_request')) + '</h3>' +
      '<input class="v2139a-input" id="v2139aUrl" type="text" placeholder="https://api.github.com/" value="' + v2139aEsc(s.lastUrl || 'https://api.github.com/') + '">' +
      '<div class="v2139a-chips" id="v2139aHosts">' + s.hosts.map(function (h) {
        return '<button class="v2139a-chip" data-host="' + v2139aEsc(h) + '">' + v2139aEsc(h) + '</button>';
      }).join('') + '</div>' +
      '<button class="v2139a-btn primary" id="v2139aFetchBtn">' + v2139aEsc(v2139aT('v2139a_go')) + '</button>' +
      '<pre class="v2139a-out" id="v2139aBridgeOut">' + v2139aEsc(v2139aT('v2139a_idle')) + '</pre></section></div>' +
      '<section class="v2139a-card"><h3>' + v2139aEsc(v2139aT('v2139a_history')) + '</h3><div class="v2139a-list" id="v2139aBridgeHistory">' +
      (s.history.length ? s.history.slice(0, 12).map(function (h) {
        return '<div class="v2139a-row"><span class="' + (h.ok ? 'ok' : 'bad') + '">' + v2139aEsc(h.ok ? '200' : 'ERR') + '</span>' +
          '<span>' + v2139aEsc(h.url) + '</span><b>' + v2139aEsc(h.ms || '—') + '</b></div>';
      }).join('') : '<p class="v2139a-muted">' + v2139aEsc(v2139aT('v2139a_empty')) + '</p>') + '</div></section>';

    function refreshStatus() {
      v2139aApi('/api/bridge/status', null, function (j) {
        if (j && j.ok) { s.status = j; v2139aSave(); }
        v2139aRenderBridge(body);
      });
    }
    var st = body.querySelector('#v2139aStatusBtn');
    if (st) st.onclick = refreshStatus;
    body.querySelectorAll('[data-host]').forEach(function (b) {
      b.onclick = function () {
        var inp = body.querySelector('#v2139aUrl');
        if (inp) { inp.value = 'https://' + b.dataset.host + '/'; inp.focus(); }
      };
    });
    var fb = body.querySelector('#v2139aFetchBtn');
    if (fb) fb.onclick = function () {
      var inp = body.querySelector('#v2139aUrl');
      var url = inp ? inp.value.trim() : '';
      if (!url) return;
      s.lastUrl = url;
      var out = body.querySelector('#v2139aBridgeOut');
      if (out) out.textContent = v2139aT('v2139a_loading');
      v2139aApi('/api/bridge/request', { url: url }, function (j) {
        var ok = !!(j && j.ok);
        s.history.unshift({ url: url, ok: ok, ms: j && j.ms ? j.ms + 'ms' : '', at: Date.now() });
        s.history = s.history.slice(0, 40);
        if (out) out.textContent = ok
          ? ('HTTP ' + j.status + ' · ' + j.bytes + ' bytes · ' + j.ms + 'ms\n' + (j.body || '').slice(0, 4000))
          : v2139aT('v2139a_failed') + ': ' + ((j && j.error) || 'unknown');
        v2139aSave();
        v2139aRenderBridge(body);
      });
    };
    if (!s.status) refreshStatus();
    if (!s.hosts.length) {
      v2139aApi('/api/local/commands', null, function (j) {
        if (j && j.ok && Array.isArray(j.hosts)) { s.hosts = j.hosts; v2139aSave(); v2139aRenderBridge(body); }
      });
    }
  }

  /* ============================================================
     Local command runtime
     ============================================================ */
  function v2139aRenderRun(body) {
    if (!body) return;
    var s = V2139A.s.run;
    var cmds = s.commands.length ? s.commands :
      ['ver', 'systeminfo', 'ipconfig', 'hostname', 'whoami', 'date', 'tasklist', 'python', 'node', 'npm', 'git', 'pingLocal'];
    var last = s.last;
    body.innerHTML =
      '<div class="v2139a-head"><h2>' + v2139aEsc(v2139aT('app_localrun')) + '</h2>' +
      '<p>' + v2139aEsc(v2139aT('v2139a_run_note')) + '</p></div>' +
      '<section class="v2139a-card"><h3>' + v2139aEsc(v2139aT('v2139a_commands')) + '</h3>' +
      '<div class="v2139a-chips">' + cmds.map(function (c) {
        return '<button class="v2139a-chip" data-cmd="' + v2139aEsc(c) + '">' + v2139aEsc(c) + '</button>';
      }).join('') + '</div>' +
      '<pre class="v2139a-out" id="v2139aRunOut">' + (last
        ? v2139aEsc('$ ' + last.cmd + '\n' + (last.stdout || '') + (last.stderr || '\n[stderr]\n' + last.stderr) + '\n[exit ' + last.code + ' · ' + last.ms + 'ms]')
        : v2139aEsc(v2139aT('v2139a_idle'))) + '</pre></section>' +
      '<section class="v2139a-card"><h3>' + v2139aEsc(v2139aT('v2139a_history')) + '</h3><div class="v2139a-list">' +
      (s.history.length ? s.history.slice(0, 12).map(function (h) {
        return '<div class="v2139a-row"><span class="' + (h.code === 0 ? 'ok' : 'bad') + '">' +
          v2139aEsc('exit ' + h.code) + '</span><span>' + v2139aEsc(h.cmd) + '</span><b>' + v2139aEsc(h.ms) + '</b></div>';
      }).join('') : '<p class="v2139a-muted">' + v2139aEsc(v2139aT('v2139a_empty')) + '</p>') + '</div></section>' +
      '<p class="v2139a-note">' + v2139aEsc(v2139aT('v2139a_safety_note')) + '</p>';
    body.querySelectorAll('[data-cmd]').forEach(function (b) {
      b.onclick = function () {
        var out = body.querySelector('#v2139aRunOut');
        if (out) out.textContent = v2139aT('v2139a_loading');
        v2139aApi('/api/local/run', { cmd: b.dataset.cmd }, function (j) {
          if (!j || !j.ok) {
            if (out) out.textContent = v2139aT('v2139a_failed') + ': ' + ((j && j.error) || 'unknown');
            return;
          }
          s.last = j;
          s.history.unshift({ cmd: j.cmd, code: j.code, ms: j.ms, at: Date.now() });
          s.history = s.history.slice(0, 40);
          v2139aSave();
          v2139aRenderRun(body);
        });
      };
    });
    v2139aApi('/api/local/commands', null, function (j) {
      if (j && j.ok && Array.isArray(j.commands)) {
        s.commands = j.commands;
        v2139aSave();
        v2139aRenderRun(body);
      }
    });
  }

  /* ============================================================
     Local disk search (not Bang — real filesystem)
     ============================================================ */
  function v2139aRenderSearch(body) {
    if (!body) return;
    var s = V2139A.s.search;
    var res = s.last;
    body.innerHTML =
      '<div class="v2139a-head"><h2>' + v2139aEsc(v2139aT('app_localsearch')) + '</h2>' +
      '<p>' + v2139aEsc(v2139aT('v2139a_search_note')) + '</p></div>' +
      '<section class="v2139a-card"><div class="v2139a-form">' +
      '<label>' + v2139aEsc(v2139aT('v2139a_root')) + '<input class="v2139a-input" id="v2139aRoot" type="text" value="' + v2139aEsc(s.root || '') + '" placeholder="leave empty for default"></label>' +
      '<label>' + v2139aEsc(v2139aT('v2139a_query')) + '<input class="v2139a-input" id="v2139aQ" type="text" value="' + v2139aEsc(s.q || '') + '" placeholder="keyword"></label>' +
      '<label>' + v2139aEsc(v2139aT('v2139a_mode')) + '<select class="v2139a-input" id="v2139aMode">' +
      '<option value="name"' + (s.mode === 'name' ? ' selected' : '') + '>' + v2139aEsc(v2139aT('v2139a_by_name')) + '</option>' +
      '<option value="content"' + (s.mode === 'content' ? ' selected' : '') + '>' + v2139aEsc(v2139aT('v2139a_by_content')) + '</option>' +
      '</select></label><button class="v2139a-btn primary" id="v2139aSearchBtn">' + v2139aEsc(v2139aT('v2139a_search')) + '</button></div>' +
      '<div class="v2139a-chips"><button class="v2139a-chip" id="v2139aRootsBtn">' + v2139aEsc(v2139aT('v2139a_roots')) + '</button>' +
      '<button class="v2139a-chip" id="v2139aTreeBtn">' + v2139aEsc(v2139aT('v2139a_browse')) + '</button></div>' +
      '<pre class="v2139a-out" id="v2139aSearchInfo">' + (res
        ? v2139aEsc(v2139aT('v2139a_result_summary', { count: res.count, scanned: res.scanned, ms: res.ms }))
        : v2139aEsc(v2139aT('v2139a_idle'))) + '</pre></section>' +
      '<section class="v2139a-card"><h3>' + v2139aEsc(v2139aT('v2139a_results')) + '</h3><div class="v2139a-list" id="v2139aResults">' +
      (res && res.hits && res.hits.length ? res.hits.map(function (h) {
        return '<div class="v2139a-hit"><b>' + v2139aEsc(h.name) + '</b><code>' + v2139aEsc(h.path) + '</code>' +
          (h.preview ? '<span>' + v2139aEsc(h.preview) + '</span>' : '') + '</div>';
      }).join('') : '<p class="v2139a-muted">' + v2139aEsc(v2139aT('v2139a_empty')) + '</p>') + '</div></section>';
    var rb = body.querySelector('#v2139aRootsBtn');
    if (rb) rb.onclick = function () {
      v2139aApi('/api/bridge/roots', null, function (j) {
        var info = body.querySelector('#v2139aSearchInfo');
        if (info) info.textContent = j && j.ok ? j.roots.join('\n') : v2139aT('v2139a_failed');
      });
    };
    var tb = body.querySelector('#v2139aTreeBtn');
    if (tb) tb.onclick = function () {
      var root = (body.querySelector('#v2139aRoot') || {}).value || '';
      v2139aApi('/api/local/tree', { root: root }, function (j) {
        var info = body.querySelector('#v2139aSearchInfo');
        if (!info) return;
        if (!j || !j.ok) { info.textContent = v2139aT('v2139a_failed') + ': ' + ((j && j.error) || ''); return; }
        var inp = body.querySelector('#v2139aRoot');
        if (inp) inp.value = j.root;
        s.root = j.root; v2139aSave();
        info.textContent = j.root + '\n' + j.items.map(function (it) {
          return (it.isDir ? '[DIR] ' : '      ') + it.name + (it.isDir ? '' : '  ' + it.size + 'B');
        }).join('\n');
      });
    };
    var sb = body.querySelector('#v2139aSearchBtn');
    if (sb) sb.onclick = function () {
      var root = (body.querySelector('#v2139aRoot') || {}).value || '';
      var q = (body.querySelector('#v2139aQ') || {}).value || '';
      var mode = (body.querySelector('#v2139aMode') || {}).value || 'name';
      if (!q.trim()) return;
      s.root = root; s.q = q; s.mode = mode;
      v2139aSave();
      var info = body.querySelector('#v2139aSearchInfo');
      if (info) info.textContent = v2139aT('v2139a_loading');
      v2139aApi('/api/local/search', { root: root, q: q, mode: mode }, function (j) {
        if (!j || !j.ok) {
          if (info) info.textContent = v2139aT('v2139a_failed') + ': ' + ((j && j.error) || 'unknown');
          return;
        }
        s.last = j;
        s.history.unshift({ q: q, count: j.count, at: Date.now() });
        s.history = s.history.slice(0, 40);
        v2139aSave();
        v2139aRenderSearch(body);
      });
    };
  }

  /* ============================================================
     Overview + audit
     ============================================================ */
  function v2139aAudit() {
    var b = V2139A.s.bridge, r = V2139A.s.run, q = V2139A.s.search;
    return {
      build: VTESTER2139A.version,
      flags: { total: V2139A_KEYS.length, enabled: v2139aOnCount() },
      bridge: { status: !!b.status, requests: b.history.length, hosts: b.hosts.length },
      runtime: { commands: r.commands.length, runs: r.history.length, last: r.last ? r.last.cmd : '' },
      search: { queries: q.history.length, last: q.q, hits: q.last ? q.last.count : 0 },
      hooks: {
        bridge: typeof v2139aBridgeProbe === 'function',
        run: typeof v2139aRunProbe === 'function',
        search: typeof v2139aSearchProbe === 'function'
      },
      registered: V27 && V27.types && VTESTER2139A.types.every(function (t) { return V27.types.indexOf(t) >= 0; })
    };
  }
  function v2139aBridgeProbe() { return v2139aApi('/api/bridge/status', null, function () {}); }
  function v2139aRunProbe() { return v2139aApi('/api/local/commands', null, function () {}); }
  function v2139aSearchProbe() { return v2139aApi('/api/bridge/roots', null, function () {}); }

  function v2139aRenderOverview(body) {
    if (!body) return;
    var a = v2139aAudit();
    var cards = [
      ['bridgehub', 'v2139a_card_bridge', 'v2139a_card_bridge_d'],
      ['localrun', 'v2139a_card_run', 'v2139a_card_run_d'],
      ['localsearch', 'v2139a_card_search', 'v2139a_card_search_d'],
      ['bridgeoverview', 'v2139a_card_hub', 'v2139a_card_hub_d']
    ];
    body.innerHTML =
      '<div class="v2139a-head"><h2>' + v2139aEsc(v2139aT('app_bridgeoverview')) + '</h2>' +
      '<p>' + v2139aEsc(v2139aT('v2139a_hub_note')) + '</p></div>' +
      '<div class="v2139a-cards">' + cards.map(function (c) {
        return '<button class="v2139a-tile" data-open-app="' + c[0] + '"><b>' + v2139aEsc(v2139aT(c[1])) + '</b>' +
          '<span>' + v2139aEsc(v2139aT(c[2])) + '</span></button>';
      }).join('') + '</div>' +
      '<div class="v2139a-grid"><section class="v2139a-card"><h3>' + v2139aEsc(v2139aT('v2139a_audit')) + '</h3>' +
      '<div class="v2139a-kv"><span>' + v2139aEsc(v2139aT('v2139a_flags')) + '</span><b>' + a.flags.enabled + ' / ' + a.flags.total + '</b></div>' +
      '<div class="v2139a-kv"><span>' + v2139aEsc(v2139aT('v2139a_requests')) + '</span><b>' + a.bridge.requests + '</b></div>' +
      '<div class="v2139a-kv"><span>' + v2139aEsc(v2139aT('v2139a_runs')) + '</span><b>' + a.runtime.runs + '</b></div>' +
      '<div class="v2139a-kv"><span>' + v2139aEsc(v2139aT('v2139a_queries')) + '</span><b>' + a.search.queries + '</b></div>' +
      '<button class="v2139a-btn" id="v2139aHubExport">' + v2139aEsc(v2139aT('v2139a_export')) + '</button></section>' +
      '<section class="v2139a-card"><h3>' + v2139aEsc(v2139aT('v2139a_flags')) + '</h3><div class="v2139a-flags">' +
      V2139A_KEYS.map(function (k) {
        return '<button class="v2139a-chip ' + (v2139aFlag(k) ? 'on' : '') + '" data-flag="' + k + '">' +
          v2139aEsc(v2139aT('v2139a_flag_' + k)) + '</button>';
      }).join('') + '</div><button class="v2139a-btn" id="v2139aFlagsAll">' + v2139aEsc(v2139aT('v2139a_all_on')) + '</button></section></div>' +
      '<p class="v2139a-note">' + v2139aEsc(v2139aT('v2139a_local_note')) + '</p>';
    body.querySelectorAll('[data-open-app]').forEach(function (b) {
      b.onclick = function () { if (typeof AppWindows !== 'undefined') AppWindows.open(b.dataset.openApp); };
    });
    body.querySelectorAll('[data-flag]').forEach(function (b) {
      b.onclick = function () { v2139aSetFlag(b.dataset.flag, !v2139aFlag(b.dataset.flag)); v2139aRenderOverview(body); };
    });
    var all = body.querySelector('#v2139aFlagsAll');
    if (all) all.onclick = function () {
      V2139A_KEYS.forEach(function (k) { V2139A.s.flags[k] = true; });
      v2139aSave(); v2139aRenderOverview(body);
    };
    var exp = body.querySelector('#v2139aHubExport');
    if (exp) exp.onclick = function () { v2139aDownload(JSON.stringify(a, null, 2), 'tester-2139a-report.json'); };
  }

  /* ============================================================
     Registration
     ============================================================ */
  var V2139A_PAGES = [
    ['bridgehub', 'set_bridgehub', '<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="6" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M2 8h12M8 2c2 2 2 10 0 12M8 2c-2 2-2 10 0 12" fill="none" stroke="currentColor" stroke-width="1.1"/></svg>'],
    ['localrun', 'set_localrun', '<svg viewBox="0 0 16 16"><rect x="2" y="3" width="12" height="10" rx="2" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M4.5 6.5l2 1.5-2 1.5M8 10h3.5" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>'],
    ['localsearch', 'set_localsearch', '<svg viewBox="0 0 16 16"><circle cx="7" cy="7" r="4" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M10 10l4 4" stroke="currentColor" stroke-width="1.4"/></svg>'],
    ['bridgeoverview', 'set_bridgeoverview', '<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="2" fill="currentColor"/><circle cx="3" cy="4" r="1.4" fill="none" stroke="currentColor"/><circle cx="13" cy="4" r="1.4" fill="none" stroke="currentColor"/><circle cx="3" cy="12" r="1.4" fill="none" stroke="currentColor"/><circle cx="13" cy="12" r="1.4" fill="none" stroke="currentColor"/></svg>']
  ];
  if (typeof AppWindows !== 'undefined') {
    var v2139aRenderOld = AppWindows._renderContent;
    AppWindows._renderContent = function (win, type, opts) {
      var body = win && win.querySelector ? win.querySelector('.win-body') : null;
      if (type === 'bridgehub') return v2139aRenderBridge(body);
      if (type === 'localrun') return v2139aRenderRun(body);
      if (type === 'localsearch') return v2139aRenderSearch(body);
      if (type === 'bridgeoverview') return v2139aRenderOverview(body);
      return v2139aRenderOld.call(this, win, type, opts);
    };
    var v2139aTitleOld = AppWindows._defaultTitle;
    AppWindows._defaultTitle = function (type) {
      var page = V2139A_PAGES.filter(function (p) { return p[0] === type; })[0];
      if (page) return v2139aT('app_' + type);
      return v2139aTitleOld.call(this, type);
    };
    var v2139aIconOld = AppWindows._defaultIcon;
    AppWindows._defaultIcon = function (type) {
      var page = V2139A_PAGES.filter(function (p) { return p[0] === type; })[0];
      if (page) return page[2];
      return v2139aIconOld.call(this, type);
    };
  }
  if (typeof V27 !== 'undefined') V27.types = V27.types.concat(VTESTER2139A.types);
  if (typeof V231_CATS !== 'undefined') {
    V231_CATS.bridgehub = 'system'; V231_CATS.localrun = 'system';
    V231_CATS.localsearch = 'system'; V231_CATS.bridgeoverview = 'system';
  }
  if (typeof V34B2_PAGES !== 'undefined') {
    V2139A_PAGES.forEach(function (p, i) { V34B2_PAGES.splice(1 + i, 0, p); });
  }
  var v2139aBuildOld = v34b2BuildPage;
  v34b2BuildPage = function (body, page) {
    var found = V2139A_PAGES.filter(function (p) { return p[0] === page; })[0];
    if (found && typeof v34b2Group === 'function') {
      var h = {}; V34B2.handlers = h;
      h[page] = function () { if (typeof AppWindows !== 'undefined') AppWindows.open(page); };
      return [v34b2Group(v2139aT(found[1]), [v34b2Link(page, v2139aT('app_' + page), v2139aT('v2139a_link_' + page))])];
    }
    return v2139aBuildOld.call(this, body, page);
  };
  var v2139aChecksOld = v34bChecks;
  v34bChecks = function () {
    var a = v2139aAudit();
    return v2139aChecksOld().concat([
      ['v2139a_diag_flags', a.flags.total === 14 && a.flags.enabled === 14],
      ['v2139a_diag_apps', a.registered],
      ['v2139a_diag_bridge', a.hooks.bridge],
      ['v2139a_diag_run', a.hooks.run],
      ['v2139a_diag_search', a.hooks.search]
    ]);
  };
  var v2139aCmdsOld = v27Commands;
  v27Commands = function () {
    return v2139aCmdsOld().concat(VTESTER2139A.types.map(function (t) {
      return { id: 'app:' + t, group: 'apps', label: v2139aT('app_' + t), mark: 'a' };
    }));
  };
  document.addEventListener('langchange', function () {
    $$('.app-window').forEach(function (win) {
      if (VTESTER2139A.types.indexOf(win.dataset.type) >= 0) AppWindows._renderContent(win, win.dataset.type);
    });
  });

  v2139aLoad();
  window.__simulator2139a = {
    version: VTESTER2139A.version,
    flags: { all: V2139A_KEYS.slice(), is: v2139aFlag, set: v2139aSetFlag, count: v2139aOnCount },
    audit: v2139aAudit,
    api: v2139aApi,
    probe: { bridge: v2139aBridgeProbe, run: v2139aRunProbe, search: v2139aSearchProbe },
    render: { bridge: v2139aRenderBridge, run: v2139aRenderRun, search: v2139aRenderSearch, hub: v2139aRenderOverview },
    state: V2139A
  };
