  /* ============================================================
     Windows Simulator Tester 26340.0564 — Smart Pen & Secure Link Edition
     Local-bridge stylus discovery, fixed-argv pairing, TLS/HTTP reachability
     probes against a host whitelist, a compact start menu and a hidden
     --dark horror theme that Ctrl+R dismisses.
     ============================================================ */
  (function () {
  var VTESTER0564 = {
    version: '36.0.26340.0564',
    release: 'Smart Pen & Secure Link Edition',
    types: ['penstudio0564', 'netlab0564', 'startcompact0564', 'hub0564'],
    key: 'win11_tester0564_state'
  };

  var V0564_GROUPS = {
    pen: ['penScan', 'penPair', 'inkCapture', 'inkExport'],
    net: ['sslProbe', 'http200', 'hostWhitelist'],
    ui: ['compactStart', 'darkMode']
  };
  var V0564_ORDER = ['pen', 'net', 'ui'];
  var V0564_DEFAULT = {};
  V0564_ORDER.forEach(function (g) {
    V0564_GROUPS[g].forEach(function (k) { V0564_DEFAULT[k] = true; });
  });
  var V0564_KEYS = Object.keys(V0564_DEFAULT);
  var V0564_ARGS = ['penScan', 'penPair', 'penInk', 'sslProbe', 'http200',
                    'startCompact', 'darkOn', 'audit0564'];
  var V0564_HOSTS = ['example.com', 'www.example.com', 'www.baidu.com', 'baidu.com',
                     'www.bing.com', 'bing.com', 'learn.microsoft.com', 'www.microsoft.com'];
  var V0564_ESSENTIAL = ['edge', 'filemanager', 'settings', 'terminal', 'powershell',
                         'penstudio0564', 'netlab0564', 'startcompact0564'];

  function v0564Blank() {
    return {
      flags: {}, pens: [], selected: '', paired: {}, ink: [],
      ssl: { host: '', protocol: '', cipher: '', subject: '', ms: 0, ok: false },
      http: { host: '', path: '/', status: 0, ms: 0, bytes: 0, ok: false },
      dark: false, compact: true,
      audit: { opens: {}, scans: 0, pairs: 0, strokes: 0, ssl: 0, http: 0, darkToggles: 0 }
    };
  }
  var V0564 = { s: v0564Blank(), renderWrapper: false, darkWrapper: false };

  function v0564T(k, fallback, ctx) {
    var v = (typeof _t === 'function' ? _t(k) : '') || k;
    if (fallback && v === k) v = fallback;
    if (ctx && typeof ctx === 'object') {
      Object.keys(ctx).forEach(function (key) {
        v = String(v).split('{' + key + '}').join(String(ctx[key]));
      });
    }
    return v;
  }
  function v0564Esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function v0564Toast(msg) { if (typeof toast === 'function') { try { toast(msg); } catch (e) {} } }
  function v0564Log(msg, kind) { if (typeof t4123Log === 'function') { try { t4123Log(msg, kind || 'ok'); } catch (e) {} } }
  function v0564Flag(k) {
    return Object.prototype.hasOwnProperty.call(V0564.s.flags, k) ? V0564.s.flags[k] === true : V0564_DEFAULT[k] === true;
  }
  function v0564SetFlag(k, on) {
    if (V0564_KEYS.indexOf(k) < 0) return false;
    V0564.s.flags[k] = !!on; v0564Save(); return true;
  }
  function v0564OnCount() { return V0564_KEYS.filter(v0564Flag).length; }
  function v0564Save() {
    // Never persist the horror state: Ctrl+R must end it for good, and a
    // reload without --dark must always boot bright.
    var snapshot = {};
    for (var k in V0564.s) { if (Object.prototype.hasOwnProperty.call(V0564.s, k)) snapshot[k] = V0564.s[k]; }
    snapshot.dark = false;
    try { localStorage.setItem(VTESTER0564.key, JSON.stringify(snapshot)); } catch (e) {}
  }
  function v0564Load() {
    V0564.s = v0564Blank();
    V0564_KEYS.forEach(function (k) { V0564.s.flags[k] = true; });
    // 26340.0564: the horror mode is a one-shot easter egg, never restored
    // from localStorage — only an explicit --dark / ?dark=1 may turn it on.
    V0564.s.dark = false;
    try {
      var raw = JSON.parse(localStorage.getItem(VTESTER0564.key) || '{}');
      if (raw && typeof raw === 'object') {
        V0564_KEYS.forEach(function (k) {
          if (raw.flags && typeof raw.flags[k] === 'boolean') V0564.s.flags[k] = raw.flags[k];
        });
        if (Array.isArray(raw.pens)) V0564.s.pens = raw.pens.slice(0, 12);
        if (raw.selected) V0564.s.selected = String(raw.selected);
        if (raw.paired && typeof raw.paired === 'object') V0564.s.paired = raw.paired;
        if (Array.isArray(raw.ink)) V0564.s.ink = raw.ink.slice(0, 12);
        if (typeof raw.compact === 'boolean') V0564.s.compact = raw.compact;
        if (raw.ssl && typeof raw.ssl === 'object') {
          V0564.s.ssl.host = String(raw.ssl.host || '');
          V0564.s.ssl.protocol = String(raw.ssl.protocol || '');
          V0564.s.ssl.cipher = String(raw.ssl.cipher || '');
          V0564.s.ssl.subject = String(raw.ssl.subject || '');
          V0564.s.ssl.ms = Number(raw.ssl.ms) || 0;
        }
        if (raw.http && typeof raw.http === 'object') {
          V0564.s.http.path = String(raw.http.path || '/');
          V0564.s.http.status = Number(raw.http.status) || 0;
          V0564.s.http.ms = Number(raw.http.ms) || 0;
          V0564.s.http.bytes = Number(raw.http.bytes) || 0;
        }
      }
    } catch (e) {}
  }
  function v0564Note(where) {
    V0564.s.audit.opens[where] = (V0564.s.audit.opens[where] || 0) + 1; v0564Save();
  }
  function v0564Head(title, sub, tag) {
    return '<div class="v0564-head"><div><h2>' + v0564Esc(title) + '</h2><p>' + v0564Esc(sub) +
      '</p></div><span class="v0564-chip">' + v0564Esc(tag || '0564') + '</span></div>';
  }
  function v0564Section(title, inner) {
    return '<section class="v0564-sec"><h3>' + v0564Esc(title) + '</h3>' + inner + '</section>';
  }
  function v0564Btn(id, label, cls) {
    return '<button type="button" id="' + v0564Esc(id) + '" class="btn ' + (cls || '') + '">' + v0564Esc(label) + '</button>';
  }
  function v0564Api(path, data, cb) {
    if (typeof fetch !== 'function') { if (cb) cb({ ok: false, error: 'no fetch' }); return; }
    var opt = data ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) } : {};
    try {
      fetch(path, opt).then(function (r) { return r.json(); })
        .then(function (j) { if (cb) cb(j); })
        .catch(function (e) { if (cb) cb({ ok: false, error: String(e && e.message || e) }); });
    } catch (e) { if (cb) cb({ ok: false, error: String(e && e.message || e) }); }
  }
  function v0564PenId(p) { return p && (p.token || p.id) || ''; }
  function v0564Selected() {
    var p = V0564.s.pens.filter(function (x) { return v0564PenId(x) === V0564.s.selected; })[0];
    if (p) return v0564PenId(p);
    return V0564.s.pens.length ? v0564PenId(V0564.s.pens[0]) : '';
  }
  function v0564ApplyDark() {
    var on = !!V0564.s.dark;
    try {
      if (typeof document !== 'undefined' && document.documentElement) {
        if (on) document.documentElement.classList.add('v0564-dark');
        else document.documentElement.classList.remove('v0564-dark');
      }
    } catch (e) {}
  }
  function v0564ApplyCompact() {
    var on = !!V0564.s.compact;
    try {
      var sm = typeof document !== 'undefined' && document.querySelector ? document.querySelector('#startMenu') : null;
      if (sm) {
        if (on) sm.classList.add('compact0564'); else sm.classList.remove('compact0564');
      }
    } catch (e) {}
  }

  /* ---------------- Smart pen bridge ---------------- */
  function v0564Scan(cb) {
    v0564Api('/api/pen/list', null, function (res) {
      if (res && res.ok && Array.isArray(res.devices)) {
        V0564.s.pens = res.devices.slice(0, 12);
        if (!V0564.s.pens.some(function (d) { return v0564PenId(d) === V0564.s.selected; })) {
          V0564.s.selected = V0564.s.pens.length ? v0564PenId(V0564.s.pens[0]) : '';
        }
        V0564.s.audit.scans++;
        v0564Save();
      }
      if (cb) cb(res || { ok: false });
    });
  }
  function v0564Pair(cb) {
    var token = v0564Selected();
    if (!token) { if (cb) cb({ ok: false, error: 'no pen selected' }); return; }
    v0564Api('/api/pen/pair', { token: token }, function (res) {
      if (res && res.ok) {
        V0564.s.paired[token] = true;
        V0564.s.audit.pairs++;
        v0564Save();
      }
      if (cb) cb(res || { ok: false });
    });
  }
  function v0564Ink(cb) {
    var token = v0564Selected();
    if (!token) { if (cb) cb({ ok: false, error: 'no pen selected' }); return; }
    v0564Api('/api/pen/ink', { token: token }, function (res) {
      if (res && res.ok && Array.isArray(res.points)) {
        V0564.s.ink = res.points.slice(-12);
        V0564.s.audit.strokes++;
        v0564Save();
      }
      if (cb) cb(res || { ok: false });
    });
  }

  /* ---------------- TLS / HTTP reachability ---------------- */
  function v0564Ssl(host, cb) {
    var h = String(host || V0564_HOSTS[0]);
    if (V0564_HOSTS.indexOf(h) < 0) { if (cb) cb({ ok: false, error: 'host outside whitelist' }); return; }
    v0564Api('/api/net/sslhandshake', { host: h }, function (res) {
      if (res && res.ok) {
        V0564.s.ssl = { host: h, protocol: String(res.protocol || ''), cipher: String(res.cipher || ''),
                        subject: String(res.subject || ''), ms: Number(res.ms) || 0, ok: true };
        V0564.s.audit.ssl++;
        v0564Save();
      }
      if (cb) cb(res || { ok: false });
    });
  }
  function v0564Http(host, path, cb) {
    var h = String(host || V0564_HOSTS[0]);
    var p = String(path || '/');
    if (V0564_HOSTS.indexOf(h) < 0 || !/^\/[A-Za-z0-9/_.\-]{0,120}$/.test(p) ||
        p.indexOf('..') >= 0 || /%2e/i.test(p)) {
      if (cb) cb({ ok: false, error: 'host or path outside whitelist' }); return;
    }
    v0564Api('/api/net/http200', { host: h, path: p }, function (res) {
      if (res && res.ok) {
        V0564.s.http = { host: h, path: p, status: Number(res.status) || 0,
                         ms: Number(res.ms) || 0, bytes: Number(res.bytes) || 0, ok: res.status === 200 };
        V0564.s.audit.http++;
        v0564Save();
      }
      if (cb) cb(res || { ok: false });
    });
  }

  /* ---------------- Hidden dark theme + compact start ---------------- */
  function v0564Dark(on, cb) {
    V0564.s.dark = !!on;
    V0564.s.audit.darkToggles++;
    v0564ApplyDark();
    v0564Save();
    v0564Api('/api/theme/dark', { on: !!on }, function (res) {
      if (res && typeof res.on === 'boolean') V0564.s.dark = res.on;
      if (cb) cb(res || { ok: false });
    });
  }
  function v0564Compact(on, cb) {
    V0564.s.compact = !!on;
    v0564ApplyCompact();
    v0564Save();
    if (cb) cb({ ok: true, compact: V0564.s.compact });
  }
  if (typeof document !== 'undefined' && typeof document.addEventListener === 'function') {
    document.addEventListener('keydown', function (e) {
      if (!e || !e.ctrlKey) return;
      var key = String(e.key || '').toLowerCase();
      if (key !== 'r' && e.keyCode !== 82) return;
      if (V0564.s.dark) {
        if (e.preventDefault) e.preventDefault();
        v0564Dark(false);
        v0564Toast(v0564T('v0564_dark_off', 'The nightmare is over.'));
      }
    }, true);
    V0564.darkWrapper = true;
  }

  /* ---------------- Renderers ---------------- */
  function v0564RenderPen(body) {
    body.className = 'v29-app tester0564-app v0564-pen';
    var pens = V0564.s.pens.length ? V0564.s.pens.map(function (p) {
      var on = v0564PenId(p) === V0564.s.selected;
      return '<button type="button" class="v0564-pen' + (on ? ' on' : '') +
        '" data-v0564-pen="' + v0564Esc(v0564PenId(p)) + '"><span class="v0564-dot"></span><b>' +
        v0564Esc(p.name || 'Pen') + '</b><small>' + v0564Esc(p.masked || '') + '</small><em>' +
        v0564Esc(p.via || 'HID') + '</em></button>';
    }).join('') : '<div class="v0564-empty">' + v0564Esc(v0564T('v0564_no_pens', null, 'No smart pen found.')) + '</div>';
    var path = V0564.s.ink.length ? V0564.s.ink.map(function (pt, i) {
      return (i ? 'L' : 'M') + Number(pt.x || 0).toFixed(1) + ' ' + Number(pt.y || 0).toFixed(1);
    }).join(' ') : 'M12 68 L38 30 L62 62 L86 24';
    body.innerHTML = v0564Head(v0564T('app_penstudio0564', null, 'Smart Pen Studio'),
      v0564T('v0564_pen_d', null, 'Connect a stylus through the local bridge and capture a sample stroke.'), 'PEN') +
      v0564Section(v0564T('v0564_pens', null, 'Detected pens'),
        '<div class="v0564-pens">' + pens + '</div><div class="v0564-actions">' +
        v0564Btn('v0564Scan', v0564T('v0564_scan', null, 'Scan pens')) +
        v0564Btn('v0564Pair', v0564T('v0564_pair', null, 'Pair selected')) +
        v0564Btn('v0564Ink', v0564T('v0564_ink', null, 'Capture stroke')) + '</div>') +
      v0564Section(v0564T('v0564_stroke', null, 'Stroke preview'),
        '<svg class="v0564-ink" viewBox="0 0 100 90" aria-hidden="true"><path d="' + path +
        '" fill="none" stroke="#0f766e" stroke-width="2.4" stroke-linecap="round"/></svg>') +
      '<div class="v0564-note">' + v0564Esc(v0564T('v0564_pen_note', null,
        'Pairing and strokes are simulated; stylus identifiers are masked before reaching the browser.')) + '</div>';
    Array.prototype.forEach.call(body.querySelectorAll('[data-v0564-pen]'), function (el) {
      el.onclick = function () { V0564.s.selected = el.getAttribute('data-v0564-pen') || ''; v0564Save(); v0564RenderPen(body); };
    });
    var scan = body.querySelector('#v0564Scan');
    if (scan) scan.onclick = function () { v0564Scan(function (r) { toast(r && r.ok ? v0564T('v0564_scan_ok', null, 'Pen scan complete.') : v0564T('v0564_scan_fail', null, 'Bridge unavailable.')); v0564RenderPen(body); }); };
    var pair = body.querySelector('#v0564Pair');
    if (pair) pair.onclick = function () { v0564Pair(function (r) { toast(r && r.ok ? v0564T('v0564_pair_ok', null, 'Pen paired.') : v0564T('v0564_pair_fail', null, 'Select a pen first.')); v0564RenderPen(body); }); };
    var ink = body.querySelector('#v0564Ink');
    if (ink) ink.onclick = function () { v0564Ink(function () { v0564RenderPen(body); }); };
  }

  function v0564RenderNet(body) {
    body.className = 'v29-app tester0564-app v0564-net';
    var opts = V0564_HOSTS.map(function (h) {
      return '<option value="' + v0564Esc(h) + '"' + (V0564.s.ssl.host === h ? ' selected' : '') + '>' + v0564Esc(h) + '</option>';
    }).join('');
    body.innerHTML = v0564Head(v0564T('app_netlab0564', null, 'Secure Link Lab'),
      v0564T('v0564_net_d', null, 'TLS handshake and HTTP 200 probes limited to a fixed host whitelist.'), 'LINK') +
      v0564Section(v0564T('v0564_tls', null, 'TLS handshake'),
        '<select id="v0564SslHost">' + opts + '</select>' + v0564Btn('v0564SslBtn', v0564T('v0564_probe', null, 'Probe TLS')) +
        '<div class="v0564-kv"><span>' + v0564Esc(v0564T('v0564_protocol', null, 'Protocol')) + '</span><b>' + v0564Esc(V0564.s.ssl.protocol || '-') + '</b></div>' +
        '<div class="v0564-kv"><span>' + v0564Esc(v0564T('v0564_cipher', null, 'Cipher')) + '</span><b>' + v0564Esc(V0564.s.ssl.cipher || '-') + '</b></div>' +
        '<div class="v0564-kv"><span>' + v0564Esc(v0564T('v0564_latency', null, 'Latency')) + '</span><b>' + (V0564.s.ssl.ms || 0) + ' ms</b></div>') +
      v0564Section(v0564T('v0564_http', null, 'HTTP 200 check'),
        '<select id="v0564HttpHost">' + opts + '</select>' +
        '<input id="v0564HttpPath" value="' + v0564Esc(V0564.s.http.path || '/') + '" maxlength="120">' +
        v0564Btn('v0564HttpBtn', v0564T('v0564_check200', null, 'Check 200')) +
        '<div class="v0564-kv"><span>' + v0564Esc(v0564T('v0564_status', null, 'Status')) + '</span><b>' + (V0564.s.http.status || '-') + '</b></div>' +
        '<div class="v0564-kv"><span>' + v0564Esc(v0564T('v0564_bytes', null, 'Bytes read')) + '</span><b>' + (V0564.s.http.bytes || 0) + '</b></div>') +
      '<div class="v0564-note">' + v0564Esc(v0564T('v0564_net_note', null,
        'No arbitrary hosts or shell arguments are accepted; only the first 4 KB of a response is read.')) + '</div>';
    var sb = body.querySelector('#v0564SslBtn');
    if (sb) sb.onclick = function () {
      var host = (body.querySelector('#v0564SslHost') || {}).value || V0564_HOSTS[0];
      v0564Ssl(host, function (r) { toast(r && r.ok ? v0564T('v0564_tls_ok', null, 'Handshake OK.') : v0564T('v0564_probe_fail', null, 'Probe failed.')); v0564RenderNet(body); });
    };
    var hb = body.querySelector('#v0564HttpBtn');
    if (hb) hb.onclick = function () {
      var host = (body.querySelector('#v0564HttpHost') || {}).value || V0564_HOSTS[0];
      var path = (body.querySelector('#v0564HttpPath') || {}).value || '/';
      v0564Http(host, path, function (r) { toast(r && r.status === 200 ? v0564T('v0564_200_ok', null, 'HTTP 200 OK.') : v0564T('v0564_probe_fail', null, 'Probe failed.')); v0564RenderNet(body); });
    };
  }

  function v0564RenderStart(body) {
    body.className = 'v29-app tester0564-app v0564-start';
    var on = V0564.s.compact;
    body.innerHTML = v0564Head(v0564T('app_startcompact0564', null, 'Compact Start'),
      v0564T('v0564_start_d', null, 'Reduce the start menu to essential pinned apps.'), 'UI') +
      v0564Section(v0564T('v0564_layout', null, 'Layout'),
        '<div class="v0564-kv"><span>' + v0564Esc(v0564T('v0564_essentials', null, 'Essential apps')) + '</span><b>' + V0564_ESSENTIAL.length + '</b></div>' +
        '<div class="v0564-actions">' + v0564Btn('v0564CompactOn', v0564T('v0564_compact_on', null, 'Enable compact')) +
        v0564Btn('v0564CompactOff', v0564T('v0564_compact_off', null, 'Restore full')) + '</div>') +
      '<div class="v0564-note">' + v0564Esc(v0564T('v0564_start_note', null,
        'The real start menu DOM is never rebuilt; a class simply hides non-essential tiles.')) + '</div>';
    var a = body.querySelector('#v0564CompactOn');
    if (a) a.onclick = function () { v0564Compact(true); v0564Toast(v0564T('v0564_compact_done', null, 'Compact start enabled.')); };
    var b = body.querySelector('#v0564CompactOff');
    if (b) b.onclick = function () { v0564Compact(false); v0564Toast(v0564T('v0564_restored', null, 'Full start restored.')); };
  }

  function v0564FullAudit() {
    return {
      build: VTESTER0564.version,
      flags: { enabled: v0564OnCount(), total: V0564_KEYS.length },
      pens: V0564.s.pens.length,
      scans: V0564.s.audit.scans,
      pairs: V0564.s.audit.pairs,
      strokes: V0564.s.audit.strokes,
      ssl: V0564.s.audit.ssl,
      http: V0564.s.audit.http,
      dark: V0564.s.dark,
      darkToggles: V0564.s.audit.darkToggles,
      compact: V0564.s.compact,
      opens: V0564.s.audit.opens
    };
  }
  function v0564Export() {
    var a = v0564FullAudit();
    v0564Log('0564 audit: pens=' + a.pens + ' pairs=' + a.pairs + ' ssl=' + a.ssl + ' http=' + a.http + ' dark=' + a.dark);
    v0564Toast(v0564T('v0564_export_done', null, 'Audit exported to the debug log.'));
    return a;
  }
  function v0564RenderHub(body) {
    body.className = 'v29-app tester0564-app v0564-hub';
    var links = [['penstudio0564', 'app_penstudio0564'], ['netlab0564', 'app_netlab0564'],
      ['startcompact0564', 'app_startcompact0564']];
    var a = v0564FullAudit();
    body.innerHTML = v0564Head(v0564T('app_hub0564', null, '0564 Hub'),
      v0564T('v0564_hub_d', null, 'Smart Pen & Secure Link Edition at a glance.'), 'FINAL') +
      '<div class="v0564-links">' + links.map(function (p) {
        return '<button type="button" class="v0564-link" data-v0564-open="' + p[0] + '">' + v0564Esc(v0564T(p[1], null, p[0])) + '</button>';
      }).join('') + '</div>' +
      v0564Section(v0564T('v0564_audit', null, 'Live audit'),
        '<div class="v0564-kv"><span>' + v0564Esc(v0564T('v0564_flags_on', null, 'Flags on')) + '</span><b>' + a.flags.enabled + '/' + a.flags.total + '</b></div>' +
        '<div class="v0564-kv"><span>' + v0564Esc(v0564T('v0564_pens', null, 'Detected pens')) + '</span><b>' + a.pens + '</b></div>' +
        '<div class="v0564-kv"><span>' + v0564Esc(v0564T('v0564_ssl', null, 'TLS probes')) + '</span><b>' + a.ssl + '</b></div>' +
        '<div class="v0564-kv"><span>' + v0564Esc(v0564T('v0564_200', null, 'HTTP 200 checks')) + '</span><b>' + a.http + '</b></div>') +
      '<div class="v0564-actions">' + v0564Btn('v0564Export', v0564T('v0564_export', null, 'Export audit')) + '</div>';
    Array.prototype.forEach.call(body.querySelectorAll('[data-v0564-open]'), function (el) {
      el.onclick = function () { if (typeof AppWindows !== 'undefined' && AppWindows.open) AppWindows.open(el.getAttribute('data-v0564-open')); };
    });
    var exp = body.querySelector('#v0564Export');
    if (exp) exp.onclick = v0564Export;
  }

  var V0564_RENDER = {
    penstudio0564: v0564RenderPen, netlab0564: v0564RenderNet,
    startcompact0564: v0564RenderStart, hub0564: v0564RenderHub
  };

  /* ---------------- Non-invasive hooks ---------------- */
  if (typeof AppWindows !== 'undefined' && typeof AppWindows._renderContent === 'function') {
    var v0564ContentOld = AppWindows._renderContent;
    AppWindows._renderContent = function (win, type, opts) {
      var out = v0564ContentOld.apply(this, arguments);
      if (V0564_RENDER[type]) { v0564Note(type); return V0564_RENDER[type](win.querySelector('.win-body'), opts); }
      return out;
    };
    V0564.renderWrapper = true;
  }
  if (typeof V27 !== 'undefined') V27.types = V27.types.concat(VTESTER0564.types);
  if (typeof V231_CATS !== 'undefined') {
    VTESTER0564.types.forEach(function (t) { V231_CATS[t] = 'system'; });
  }
  if (typeof C4_GROUPS !== 'undefined') {
    C4_GROUPS.super0564 = V0564_ARGS.slice();
    if (typeof C4_GROUP_LABEL !== 'undefined') C4_GROUP_LABEL.super0564 = 'c4_g_super0564';
  }
  if (typeof C4_ARGS !== 'undefined') {
    V0564_ARGS.forEach(function (a) { if (C4_ARGS.indexOf(a) < 0) C4_ARGS.push(a); });
  }
  if (typeof t4123RunArg === 'function') {
    var v0564ArgOld = t4123RunArg;
    var V0564_APP_ARGS = {
      penScan: 'penstudio0564', penPair: 'penstudio0564', penInk: 'penstudio0564',
      sslProbe: 'netlab0564', http200: 'netlab0564', startCompact: 'startcompact0564',
      darkOn: 'hub0564'
    };
    t4123RunArg = function (cmd, value) {
      var c = String(cmd || '');
      if (V0564_ARGS.indexOf(c) >= 0 && V0564_APP_ARGS[c]) {
        if (typeof AppWindows !== 'undefined' && AppWindows.open) AppWindows.open(V0564_APP_ARGS[c]);
        v0564Log('0564: opened ' + V0564_APP_ARGS[c]);
      }
      if (c === 'penScan') v0564Scan(function () {});
      else if (c === 'penPair') v0564Pair(function () {});
      else if (c === 'penInk') v0564Ink(function () {});
      else if (c === 'sslProbe') v0564Ssl(V0564_HOSTS[0], function () {});
      else if (c === 'http200') v0564Http(V0564_HOSTS[0], '/', function () {});
      else if (c === 'startCompact') v0564Compact(String(value || 'on') !== 'off', function () {});
      else if (c === 'darkOn') v0564Dark(String(value || 'on') !== 'off', function () {});
      else if (c === 'audit0564') { var a = v0564FullAudit(); v0564Log('0564 audit: pens=' + a.pens + ' ssl=' + a.ssl); }
      else return v0564ArgOld.apply(this, arguments);
    };
  }

  /* ---------------- Boot ---------------- */
  v0564Load();
  v0564ApplyDark();
  v0564ApplyCompact();
  try {
    if (typeof location !== 'undefined' && location.search && /[?&]dark=1(?:&|$)/.test(location.search)) {
      v0564Dark(true, function () {});
    } else if (typeof fetch === 'function') {
      // 26340.0564: only the launcher's startup value may arm the horror mode.
      // `initial` is fixed at process boot from W11SIM_DARK and can never be
      // flipped by a POST, so a previous --dark session cannot resurrect it.
      v0564Api('/api/theme/dark', null, function (res) {
        if (res && res.initial === true && V0564.s.audit.darkToggles === 0) {
          V0564.s.dark = true; v0564ApplyDark();
        }
      });
    }
  } catch (e) {}

  window.__simulator0564 = {
    version: VTESTER0564.version,
    release: VTESTER0564.release,
    apps: VTESTER0564.types.slice(),
    render: V0564_RENDER,
    flags: { all: V0564_KEYS.slice(), groups: V0564_ORDER.slice(), is: v0564Flag, set: v0564SetFlag, count: v0564OnCount },
    scan: v0564Scan, pair: v0564Pair, ink: v0564Ink,
    ssl: v0564Ssl, http: v0564Http,
    dark: v0564Dark, compact: v0564Compact,
    pens: function () { return V0564.s.pens.slice(); },
    select: function (token) { V0564.s.selected = String(token || ''); v0564Save(); return V0564.s.selected; },
    hosts: V0564_HOSTS.slice(), essentials: V0564_ESSENTIAL.slice(),
    audit: v0564FullAudit, export: v0564Export,
    state: V0564
  };
})();
