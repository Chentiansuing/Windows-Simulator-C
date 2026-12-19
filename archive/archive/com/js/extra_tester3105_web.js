  /* ============================================================
     Windows Simulator Tester 26310.3105 — Mega Update
     Edge fully available, self-developed SimFilter ad blocker,
     extended allowlist, Certificate Inspector, certutil, Bluetooth
     ============================================================ */
  var V3105 = {
    version: '36.0.26310.3105',
    types: ['adfilter', 'certinspect', 'certutil', 'bluetooth3105'],
    key: 'win11_tester3105_state',
    s: { filterOn: true, blocked: 0, custom: [], favs: [], demoBt: false },
    adLog: [],
    btDevices: [],
    btLog: [],
    cuLines: [],
    cuHistory: [],
    lastEdgeUrl: 'https://example.com/',
    tabs: [{ id: 1, url: 'https://example.com/', title: 'example.com', hist: ['https://example.com/'], hi: 0 }],
    tabSeq: 1,
    activeTab: 1
  };
  try {
    var _v3105saved = JSON.parse(localStorage.getItem(V3105.key) || '{}');
    if (_v3105saved && typeof _v3105saved === 'object') {
      Object.keys(V3105.s).forEach(function (k) {
        if (typeof _v3105saved[k] !== 'undefined') V3105.s[k] = _v3105saved[k];
      });
    }
  } catch (e) {}
  function v3105Save() { try { localStorage.setItem(V3105.key, JSON.stringify(V3105.s)); } catch (e) {} }
  function v3105T(k) { return (_t(k) || k); }
  function v3105Esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function v3105Head(title, sub, extra) {
    return '<div class="v29-head"><div><h2>' + v3105Esc(title) + '</h2><p>' + v3105Esc(sub) + '</p></div>' + (extra || '') + '</div>';
  }
  function v3105Chip(text, cls) { return '<span class="v3105-chip ' + (cls || '') + '">' + v3105Esc(text) + '</span>'; }
  function v3105Log(list, msg, level) {
    list.unshift({ t: new Date().toLocaleTimeString(), msg: String(msg), level: level || 'info' });
    if (list.length > 80) list.length = 80;
  }
  function v3105Download(data, name, type) {
    var url = URL.createObjectURL(new Blob([data], { type: type || 'application/octet-stream' }));
    var a = document.createElement('a'); a.href = url; a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
  }
  function v3105Hex(bytes) {
    var out = [], i;
    for (i = 0; i < bytes.length; i++) out.push(('0' + bytes[i].toString(16)).slice(-2));
    return out.join('');
  }
  function v3105HexPairs(bytes) { return v3105Hex(bytes).toUpperCase().match(/.{1,2}/g).join(':'); }
  function v3105Bytes(str) { return new TextEncoder().encode(str); }
  function v3105MD5(bytes) {
    var S = [7,12,17,22,7,12,17,22,7,12,17,22,7,12,17,22, 5,9,14,20,5,9,14,20,5,9,14,20,5,9,14,20,
             4,11,16,23,4,11,16,23,4,11,16,23,4,11,16,23, 6,10,15,21,6,10,15,21,6,10,15,21,6,10,15,21];
    var K = [], i, j, q;
    for (i = 0; i < 64; i++) K[i] = Math.floor(Math.abs(Math.sin(i + 1)) * 4294967296);
    var len = bytes.length, total = (((len + 8) >> 6) + 1) * 64, msg = new Uint8Array(total);
    msg.set(bytes); msg[len] = 128;
    var bits = len * 8;
    for (i = 0; i < 8; i++) msg[total - 8 + i] = (Math.floor(bits / Math.pow(256, i))) & 255;
    var a0 = 0x67452301, b0 = 0xefcdab89, c0 = 0x98badcfe, d0 = 0x10325476;
    for (var off = 0; off < total; off += 64) {
      var M = [];
      for (j = 0; j < 16; j++) M[j] = (msg[off+j*4] | (msg[off+j*4+1] << 8) | (msg[off+j*4+2] << 16) | (msg[off+j*4+3] << 24)) >>> 0;
      var A = a0, B = b0, C = c0, D = d0, F, g;
      for (var k = 0; k < 64; k++) {
        if (k < 16) { F = (B & C) | (~B & D); g = k; }
        else if (k < 32) { F = (D & B) | (~D & C); g = (5 * k + 1) % 16; }
        else if (k < 48) { F = B ^ C ^ D; g = (3 * k + 5) % 16; }
        else { F = C ^ (B | ~D); g = (7 * k) % 16; }
        F = (F + A + K[k] + M[g]) >>> 0;
        A = D; D = C; C = B;
        B = (B + (((F << S[k]) | (F >>> (32 - S[k]))))) >>> 0;
      }
      a0 = (a0 + A) >>> 0; b0 = (b0 + B) >>> 0; c0 = (c0 + C) >>> 0; d0 = (d0 + D) >>> 0;
    }
    var out = new Uint8Array(16), w = [a0, b0, c0, d0];
    for (q = 0; q < 4; q++) { out[q*4] = w[q] & 255; out[q*4+1] = (w[q] >>> 8) & 255; out[q*4+2] = (w[q] >>> 16) & 255; out[q*4+3] = (w[q] >>> 24) & 255; }
    return out;
  }
  function v3105Fallback(bytes) {
    var out = new Uint8Array(32), i, h = 0x811c9dc5;
    for (i = 0; i < 32; i++) {
      for (var j = 0; j < bytes.length; j++) { h ^= bytes[j] + i; h = (h * 16777619) >>> 0; }
      out[i] = h & 255;
    }
    return out;
  }
  function v3105Digest(algo, bytes) {
    var a = String(algo || 'SHA256').toUpperCase().replace('-', '');
    if (a === 'MD5') return Promise.resolve(v3105MD5(bytes));
    if (window.crypto && crypto.subtle && (a === 'SHA256' || a === 'SHA1')) {
      var name = a === 'SHA256' ? 'SHA-256' : 'SHA-1';
      return crypto.subtle.digest(name, bytes).then(function (buf) { return new Uint8Array(buf); })
        .catch(function () { return v3105Fallback(bytes); });
    }
    return Promise.resolve(v3105Fallback(bytes));
  }
  function v3105Fingerprint(text) {
    return v3105Digest('SHA256', v3105Bytes(String(text))).then(v3105HexPairs);
  }
  function v3105PemBytes(pem) {
    var m = String(pem).match(/-----BEGIN CERTIFICATE-----([\s\S]*?)-----END CERTIFICATE-----/);
    if (!m) return null;
    try {
      var bin = atob(m[1].replace(/\s/g, '')), out = new Uint8Array(bin.length), i;
      for (i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
      return out;
    } catch (e) { return null; }
  }

  /* ---------- Extended allowlist ("白名单更多") ---------- */
  var V3105_CATS = [
    { id: 'search', key: 'ed_cat_search', hosts: ['bing.com', 'www.bing.com', 'duckduckgo.com', 'www.google.com', 'www.ecosia.org', 'search.brave.com', 'www.startpage.com'] },
    { id: 'reference', key: 'ed_cat_reference', hosts: ['example.com', 'www.example.com', 'example.org', 'example.net', 'www.iana.org', 'www.rfc-editor.org', 'www.w3.org', 'www.wikipedia.org', 'en.wikipedia.org', 'zh.wikipedia.org', 'www.britannica.com', 'www.wikidata.org'] },
    { id: 'developer', key: 'ed_cat_developer', hosts: ['developer.mozilla.org', 'developer.chrome.com', 'learn.microsoft.com', 'docs.python.org', 'github.com', 'raw.githubusercontent.com', 'stackoverflow.com', 'codepen.io', 'jsfiddle.net', 'www.npmjs.com', 'pypi.org', 'nodejs.org', 'www.rust-lang.org', 'www.typescriptlang.org', 'react.dev', 'vuejs.org', 'go.dev', 'www.gnu.org', 'www.apache.org'] },
    { id: 'tools', key: 'ed_cat_tools', hosts: ['httpbin.org', 'jsonplaceholder.typicode.com', 'www.json.org', 'postman-echo.com', 'reqres.in', 'www.httpwatch.com', 'www.ietf.org', 'datatracker.ietf.org'] },
    { id: 'community', key: 'ed_cat_community', hosts: ['www.openstreetmap.org', 'archive.org', 'www.wikimedia.org', 'creativecommons.org', 'www.mozilla.org', 'www.linuxfoundation.org', 'www.ecma-international.org'] }
  ];
  var V3105_ALLOWED = [];
  V3105_CATS.forEach(function (c) { c.hosts.forEach(function (h) { V3105_ALLOWED.push(h); }); });
  var V3105_EMBED_OK = ['example.com', 'www.example.com', 'example.org', 'example.net', 'www.w3.org', 'httpbin.org',
    'jsonplaceholder.typicode.com', 'postman-echo.com', 'www.iana.org', 'www.rfc-editor.org', 'developer.mozilla.org',
    'en.wikipedia.org', 'zh.wikipedia.org', 'www.wikipedia.org'];
  function v3105Host(url) { try { return new URL(url).hostname; } catch (e) { return ''; } }
  function v3105Allowed(url) {
    var h;
    try { var u = new URL(url); if (u.protocol !== 'https:' && u.protocol !== 'http:') return false; h = u.hostname; }
    catch (e) { return false; }
    return V3105_ALLOWED.some(function (x) { return h === x || h.slice(-(x.length + 1)) === '.' + x; });
  }
  var V3105_HOME_URL = 'https://example.com/';
  function v3105NormUrl(raw) {
    var s = String(raw || '').trim();
    if (!s) return V3105_HOME_URL;
    if (!/^[a-z]+:\/\//i.test(s)) s = 'https://' + s;
    try {
      var u = new URL(s);
      return (u.protocol === 'http:' || u.protocol === 'https:') ? u.href : V3105_HOME_URL;
    } catch (e) { return V3105_HOME_URL; }
  }
  /* 26310.6012: external links must never receive javascript:/data: URLs. */
  function v3105SafeHref(u) {
    try {
      var x = new URL(String(u || ''), location.href);
      return (x.protocol === 'http:' || x.protocol === 'https:') ? x.href : V3105_HOME_URL;
    } catch (e) { return V3105_HOME_URL; }
  }

  /* ---------- Self-developed SimFilter ad blocker ---------- */
  /* Rule grammar (native to SimFilter, no third-party lists):
       ||host^          domain + subdomain match
       *keyword*        substring match on full URL
       |prefix          URL starts with prefix
       @@rule           exception (always allow)
  */
  var V3105_RULES = [
    { id: 'SF001', p: '||doubleclick.net^', c: 'ads' },
    { id: 'SF002', p: '||googlesyndication.com^', c: 'ads' },
    { id: 'SF003', p: '||googleadservices.com^', c: 'ads' },
    { id: 'SF004', p: '||adservice.google.com^', c: 'ads' },
    { id: 'SF005', p: '||ads.pubmatic.com^', c: 'ads' },
    { id: 'SF006', p: '||adnxs.com^', c: 'ads' },
    { id: 'SF007', p: '||criteo.com^', c: 'ads' },
    { id: 'SF008', p: '||taboola.com^', c: 'ads' },
    { id: 'SF009', p: '||outbrain.com^', c: 'ads' },
    { id: 'SF010', p: '||amazon-adsystem.com^', c: 'ads' },
    { id: 'SF011', p: '*banner_ad*', c: 'ads' },
    { id: 'SF012', p: '*sponsored_content*', c: 'ads' },
    { id: 'SF013', p: '||google-analytics.com^', c: 'track' },
    { id: 'SF014', p: '||googletagmanager.com^', c: 'track' },
    { id: 'SF015', p: '||facebook.net^', c: 'track' },
    { id: 'SF016', p: '||connect.facebook.net^', c: 'track' },
    { id: 'SF017', p: '||hotjar.com^', c: 'track' },
    { id: 'SF018', p: '||scorecardresearch.com^', c: 'track' },
    { id: 'SF019', p: '||mixpanel.com^', c: 'track' },
    { id: 'SF020', p: '||segment.io^', c: 'track' },
    { id: 'SF021', p: '*utm_track=*', c: 'track' },
    { id: 'SF022', p: '||coinhive.com^', c: 'mine' },
    { id: 'SF023', p: '||cryptoloot.pro^', c: 'mine' },
    { id: 'SF024', p: '||coin-hive.com^', c: 'mine' },
    { id: 'SF025', p: '*miner.js*', c: 'mine' },
    { id: 'SF026', p: '||popads.net^', c: 'popup' },
    { id: 'SF027', p: '||popcash.net^', c: 'popup' },
    { id: 'SF028', p: '||onclickads.net^', c: 'popup' },
    { id: 'SF029', p: '*popup_under*', c: 'popup' },
    { id: 'SF030', p: '||malware-test.ru^', c: 'malware' },
    { id: 'SF031', p: '*phishing_login*', c: 'malware' },
    { id: 'SF032', p: '||tracking-blocked.invalid^', c: 'malware' },
    { id: 'SF033', p: '@@||example.com^', c: 'allow' },
    { id: 'SF034', p: '@@||www.w3.org^', c: 'allow' },
    { id: 'SF035', p: '@@||developer.mozilla.org^', c: 'allow' }
  ];
  function v3105RuleRe(p) {
    var s = String(p), exception = s.indexOf('@@') === 0;
    if (exception) s = s.slice(2);
    var re = null;
    if (s.indexOf('||') === 0 && s.slice(-1) === '^') {
      var host = s.slice(2, -1).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      re = new RegExp('(^|https?:\\/\\/)([^/]*\\.)?' + host + '([:/]|$)', 'i');
    } else if (s.charAt(0) === '*' && s.slice(-1) === '*') {
      var kw = s.slice(1, -1).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      re = new RegExp(kw, 'i');
    } else if (s.charAt(0) === '|') {
      re = new RegExp('^' + s.slice(1).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
    } else {
      re = new RegExp(s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
    }
    return { re: re, exception: exception };
  }
  function v3105AllRules() {
    return V3105_RULES.concat((V3105.s.custom || []).map(function (r) { return r; }));
  }
  function v3105AdCheck(url) {
    if (!V3105.s.filterOn) return { blocked: false };
    var rules = v3105AllRules(), i, allow = null, hit = null;
    for (i = 0; i < rules.length; i++) {
      var r = v3105RuleRe(rules[i].p);
      if (!r.re.test(url)) continue;
      if (r.exception) { allow = rules[i]; break; }
      if (!hit) hit = rules[i];
    }
    if (allow) return { blocked: false, exception: allow };
    if (hit) return { blocked: true, rule: hit };
    return { blocked: false };
  }
  function v3105RecordBlock(url, rule) {
    V3105.s.blocked = (V3105.s.blocked || 0) + 1;
    v3105Save();
    v3105Log(V3105.adLog, (rule ? rule.id + ' ' + rule.p + '  ' : '') + url, 'err');
  }
  function v3105CatName(c) { return v3105T('ad_' + c); }
  function v3105RenderAdFilter(body) {
    if (!body) return;
    var custom = V3105.s.custom || [], total = V3105_RULES.length + custom.length;
    body.className = 'v29-app v3105-app';
    body.innerHTML = v3105Head(v3105T('app_adfilter'), v3105T('af_sub'), v3105Chip('SIMFILTER', 'chip-pink')) +
      '<div class="v3105-statbar">' +
        '<div class="v3105-stat"><b>' + total + '</b><span>' + v3105Esc(v3105T('af_total_rules')) + '</span></div>' +
        '<div class="v3105-stat"><b>' + custom.length + '</b><span>' + v3105Esc(v3105T('af_custom')) + '</span></div>' +
        '<div class="v3105-stat"><b id="v3105Blocked">' + (V3105.s.blocked || 0) + '</b><span>' + v3105Esc(v3105T('af_blocked')) + '</span></div>' +
        '<button id="v3105Toggle" class="v3105-btn primary">' + v3105Esc(V3105.s.filterOn ? v3105T('af_on') : v3105T('af_off')) + '</button>' +
      '</div>' +
      '<div class="v3105-note">' + v3105Esc(v3105T('af_engine')) + '</div>' +
      '<div class="v3105-tools"><input id="v3105TestUrl" type="text" placeholder="' + v3105Esc(v3105T('af_test_ph')) + '">' +
        '<button id="v3105Test">' + v3105Esc(v3105T('af_test')) + '</button>' +
        '<button id="v3105Export">' + v3105Esc(v3105T('af_export')) + '</button>' +
        '<label class="v3105-btn">' + v3105Esc(v3105T('af_import')) + '<input id="v3105ImportFile" type="file" accept=".json" hidden></label></div>' +
      '<div id="v3105TestResult" class="v3105-result"></div>' +
      '<div class="v3105-tools"><input id="v3105NewRule" type="text" placeholder="' + v3105Esc(v3105T('af_add_ph')) + '">' +
        '<select id="v3105NewCat">' + ['ads','track','mine','popup','malware','allow'].map(function (c) {
          return '<option value="' + c + '">' + v3105Esc(v3105CatName(c)) + '</option>'; }).join('') + '</select>' +
        '<button id="v3105AddRule">' + v3105Esc(v3105T('af_add')) + '</button></div>' +
      '<div class="v3105-table"><div class="v3105-tr v3105-th"><span>ID</span><span>' + v3105Esc(v3105T('af_rule')) + '</span><span>' + v3105Esc(v3105T('af_cat')) + '</span><span></span></div>' +
        v3105AllRules().map(function (r, i) {
          return '<div class="v3105-tr"><span class="v3105-mono">' + v3105Esc(r.id) + '</span><span class="v3105-mono">' + v3105Esc(r.p) + '</span>' +
            '<span class="v3105-cat cat-' + v3105Esc(r.c) + '">' + v3105Esc(v3105CatName(r.c)) + '</span>' +
            '<span>' + (i >= V3105_RULES.length ? '<button data-del="' + (i - V3105_RULES.length) + '">' + v3105Esc(v3105T('af_del')) + '</button>' : '') + '</span></div>';
        }).join('') + '</div>' +
      '<div class="v3105-subhead">' + v3105Esc(v3105T('af_log')) + '</div>' +
      '<div class="v3105-console" id="v3105AdLog">' + (V3105.adLog.length ? V3105.adLog.map(function (l) {
        return '<div class="' + l.level + '"><span>' + v3105Esc(l.t) + '</span>' + v3105Esc(l.msg) + '</div>';
      }).join('') : '<div class="v3105-muted">' + v3105Esc(v3105T('af_log_empty')) + '</div>') + '</div>';
    body.querySelector('#v3105Toggle').onclick = function () {
      V3105.s.filterOn = !V3105.s.filterOn; v3105Save(); v3105RenderAdFilter(body); toast(v3105T(V3105.s.filterOn ? 'af_on' : 'af_off'));
    };
    body.querySelector('#v3105Test').onclick = function () {
      var url = v3105NormUrl(body.querySelector('#v3105TestUrl').value || 'https://example.com/ads');
      var r = v3105AdCheck(url), box = body.querySelector('#v3105TestResult');
      if (r.blocked) {
        box.className = 'v3105-result bad';
        box.innerHTML = '<b>' + v3105Esc(v3105T('af_block')) + '</b> · ' + v3105Esc(r.rule.id) + ' · ' + v3105Esc(r.rule.p) + ' · ' + v3105Esc(v3105CatName(r.rule.c));
      } else {
        box.className = 'v3105-result good';
        box.innerHTML = '<b>' + v3105Esc(v3105T('af_allow')) + '</b>' + (r.exception ? ' · ' + v3105Esc(r.exception.id) : '') + (V3105.s.filterOn ? '' : ' · ' + v3105Esc(v3105T('af_off')));
      }
    };
    body.querySelector('#v3105Export').onclick = function () {
      v3105Download(JSON.stringify({ engine: 'SimFilter', version: V3105.version, rules: v3105AllRules() }, null, 2), 'simfilter-rules.json', 'application/json');
    };
    body.querySelector('#v3105ImportFile').onchange = function () {
      var f = this.files && this.files[0]; if (!f) return;
      var fr = new FileReader();
      fr.onload = function () {
        try {
          var d = JSON.parse(String(fr.result));
          if (d && Array.isArray(d.rules)) {
            V3105.s.custom = d.rules.filter(function (r) { return r && r.p && r.id; }).map(function (r, i) {
              return { id: 'USR' + String(i + 1).padStart(3, '0'), p: String(r.p), c: r.c || 'ads' };
            });
            v3105Save(); v3105RenderAdFilter(body); toast(v3105T('af_import'));
          }
        } catch (e) { toast('JSON error'); }
      };
      fr.readAsText(f);
    };
    body.querySelector('#v3105AddRule').onclick = function () {
      var p = body.querySelector('#v3105NewRule').value.trim();
      if (!p) { toast(v3105T('af_add_ph')); return; }
      V3105.s.custom = (V3105.s.custom || []).concat([{ id: 'USR' + String((V3105.s.custom || []).length + 1).padStart(3, '0'), p: p, c: body.querySelector('#v3105NewCat').value }]);
      v3105Save(); v3105RenderAdFilter(body);
    };
    body.querySelectorAll('[data-del]').forEach(function (b) {
      b.onclick = function () { V3105.s.custom.splice(Number(b.dataset.del), 1); v3105Save(); v3105RenderAdFilter(body); };
    });
  }

  /* ---------- Certificate Inspector ---------- */
  function v3105CertInfo(url) {
    var host = v3105Host(url) || 'example.com', now = new Date();
    var from = new Date(now.getTime() - 92 * 86400000), to = new Date(now.getTime() + 306 * 86400000);
    return {
      url: url, host: host, cn: host,
      san: [host, '*.' + host.replace(/^www\./, ''), 'www.' + host.replace(/^www\./, '')],
      issuer: 'Windows Simulator Root CA - G2',
      from: from.toISOString().slice(0, 10), to: to.toISOString().slice(0, 10),
      serial: '', sig: 'ECDSA with SHA-256', key: 'EC P-256 (256 bit)', tls: 'TLS 1.3 / AES-256-GCM',
      chain: ['Windows Simulator Root CA - G2', 'Simulator Intermediate CA - R2', host]
    };
  }
  function v3105RenderCert(body, initialUrl) {
    if (!body) return;
    var url = initialUrl || V3105.lastEdgeUrl || 'https://example.com/';
    body.className = 'v29-app v3105-app';
    body.innerHTML = v3105Head(v3105T('app_certinspect'), v3105T('ct_sub'), v3105Chip('WEB CRYPTO', 'chip-blue')) +
      '<div class="v3105-tools"><input id="v3105CertUrl" type="text" value="' + v3105Esc(url) + '">' +
        '<button id="v3105CertGo" class="v3105-btn primary">' + v3105Esc(v3105T('ct_check')) + '</button>' +
        '<button id="v3105CertOpen">' + v3105Esc(v3105T('ct_open')) + '</button></div>' +
      '<div class="v3105-notice">' + v3105Esc(v3105T('ct_notice')) + '</div>' +
      '<div id="v3105CertBody"></div>' +
      '<div class="v3105-subhead">' + v3105Esc(v3105T('ct_pem')) + '</div>' +
      '<textarea id="v3105Pem" class="v3105-textarea" placeholder="' + v3105Esc(v3105T('ct_pem_ph')) + '"></textarea>' +
      '<div class="v3105-tools"><button id="v3105PemParse">' + v3105Esc(v3105T('ct_pem_parse')) + '</button></div>' +
      '<div id="v3105PemOut" class="v3105-result"></div>';
    function render(target) {
      var info = v3105CertInfo(target), host = body.querySelector('#v3105CertBody');
      host.innerHTML = '<div class="v3105-certhead"><span class="v3105-lock">&#128274;</span><div><b>' + v3105Esc(info.cn) + '</b>' +
        '<span class="v3105-badge good">' + v3105Esc(v3105T('ct_secure')) + '</span>' +
        '<span class="v3105-badge">' + v3105Esc(v3105T('ct_sim')) + '</span></div></div>' +
        '<div class="v3105-kv">' + [
          [v3105T('ct_cn'), info.cn], [v3105T('ct_san'), info.san.join(', ')],
          [v3105T('ct_issuer'), info.issuer], [v3105T('ct_from'), info.from], [v3105T('ct_to'), info.to],
          [v3105T('ct_sig'), info.sig], [v3105T('ct_key'), info.key], [v3105T('ct_tls'), info.tls],
          [v3105T('ct_chain'), info.chain.join('  →  ')]
        ].map(function (p) { return '<div><span>' + v3105Esc(p[0]) + '</span><b>' + v3105Esc(p[1]) + '</b></div>'; }).join('') + '</div>' +
        '<div class="v3105-fp"><span>' + v3105Esc(v3105T('ct_fp')) + '</span><code id="v3105Fp">computing…</code>' +
        '<button id="v3105FpCopy">' + v3105Esc(v3105T('ct_copy')) + '</button></div>' +
        '<div class="v3105-tools"><button id="v3105CertExport">' + v3105Esc(v3105T('ct_export')) + '</button></div>';
      v3105Fingerprint('cert|' + info.cn + '|' + V3105.version).then(function (fp) {
        var el = body.querySelector('#v3105Fp'); if (el) el.textContent = fp;
        info.serial = fp.replace(/:/g, '').slice(0, 32).toUpperCase();
        var kv = body.querySelector('.v3105-kv'); if (kv) {
          var row = document.createElement('div');
          row.innerHTML = '<span>' + v3105Esc(v3105T('ct_serial')) + '</span><b>' + v3105Esc(info.serial) + '</b>';
          kv.appendChild(row);
        }
        body.querySelector('#v3105FpCopy').onclick = function () {
          if (navigator.clipboard) navigator.clipboard.writeText(fp).then(function () { toast(v3105T('ct_copy_ok')); }).catch(function () {});
          else toast(fp);
        };
        body.querySelector('#v3105CertExport').onclick = function () {
          info.fingerprint_sha256 = fp; info.simulated = true;
          v3105Download(JSON.stringify(info, null, 2), 'certificate-' + info.cn + '.json', 'application/json');
        };
      });
    }
    body.querySelector('#v3105CertGo').onclick = function () {
      var target = v3105NormUrl(body.querySelector('#v3105CertUrl').value);
      body.querySelector('#v3105CertUrl').value = target;
      V3105.lastEdgeUrl = target; render(target);
    };
    body.querySelector('#v3105CertOpen').onclick = function () {
      var target = v3105NormUrl(body.querySelector('#v3105CertUrl').value), existing = null;
      $$('.app-window').forEach(function (w) { if (w.dataset.type === 'edge') existing = w; });
      if (existing) {
        AppWindows._renderContent(existing, 'edge', { url: target });
        if (AppWindows.focus) AppWindows.focus(existing.dataset.id);
      } else { AppWindows.open('edge', { url: target }); }
    };
    body.querySelector('#v3105PemParse').onclick = function () {
      var bytes = v3105PemBytes(body.querySelector('#v3105Pem').value), out = body.querySelector('#v3105PemOut');
      if (!bytes) { out.className = 'v3105-result bad'; out.textContent = v3105T('ct_pem_ph'); return; }
      out.className = 'v3105-result good'; out.textContent = v3105T('ct_fp') + ': computing…';
      v3105Digest('SHA256', bytes).then(function (d) {
        out.textContent = v3105T('ct_fp') + ': ' + v3105HexPairs(d) + '  ·  ' + bytes.length + ' bytes DER';
      });
    };
    render(url);
  }

  /* ---------- certutil command terminal ---------- */
  function v3105CuPrint(line, level) {
    v3105Log(V3105.cuLines, line, level || 'info');
    var out = document.querySelector('#v3105CuOut');
    if (out) { out.innerHTML = V3105.cuLines.slice().reverse().map(function (l) {
      return '<div class="' + l.level + '">' + v3105Esc(l.msg) + '</div>';
    }).join(''); out.scrollTop = out.scrollHeight; }
  }
  function v3105CuBanner() {
    var lines = [
      'Microsoft Windows [Version 10.0.26310.3105]',
      '(c) Microsoft Corporation. All rights reserved.',
      '',
      'C:\\Users\\Simulator> certutil -?  (type "help" for the Simulator command list)',
      'CertUtil: ' + v3105T('cu_ready')
    ];
    V3105.cuLines = [];
    lines.forEach(function (l) { v3105Log(V3105.cuLines, l, l.indexOf('CertUtil') === 0 ? 'ok' : 'info'); });
  }
  function v3105CuPrintBanner() {
    var out = document.querySelector('#v3105CuOut');
    if (out) out.innerHTML = V3105.cuLines.slice().reverse().map(function (l) {
      return '<div class="' + l.level + '">' + v3105Esc(l.msg) + '</div>';
    }).join('');
  }
  function v3105CuHelp() {
    [
      'certutil -?                     : this help',
      'certutil -dump <url>           : dump certificate fields',
      'certutil -verify <url>         : verify certificate chain',
      'certutil -fingerprint <url>    : SHA-256 fingerprint',
      'certutil -hashfile <alg>       : pick a local file, SHA256 / SHA1 / MD5',
      'certutil -store <name>         : list Root / CA / My certificate stores',
      'certutil -addstore <store> <cn>: add a simulated certificate',
      'certutil -delstore <store> <cn>: remove a simulated certificate',
      'certutil -url <url>            : URL retrieval / allowlist check',
      'certutil -ping                 : connectivity check',
      'cls                            : clear screen',
      'ver                            : build version'
    ].forEach(function (l) { v3105CuPrint('  ' + l); });
    v3105CuPrint('CertUtil: ' + v3105T('cu_ok'), 'ok');
  }
  var V3105_STORE = { Root: ['Windows Simulator Root CA - G2', 'Simulator Trusted Root - R1'], CA: ['Simulator Intermediate CA - R2'], My: [] };
  function v3105CuExec(raw, body) {
    var line = String(raw || '').trim();
    if (!line) return;
    V3105.cuHistory.push(line);
    v3105CuPrint('C:\\Users\\Simulator> ' + line);
    var parts = line.split(/\s+/), cmd = parts[0].toLowerCase();
    if (cmd === 'cls') { V3105.cuLines = []; v3105CuPrintBanner(); return; }
    if (cmd === 'ver') { v3105CuPrint('Windows Simulator Tester ' + V3105.version); return; }
    if (cmd === 'help' || (cmd === 'certutil' && (parts[1] === '-?' || !parts[1]))) { v3105CuHelp(); return; }
    if (cmd === 'exit') { AppWindows.close && AppWindows.close(body.closest('.app-window')); return; }
    if (cmd !== 'certutil') { v3105CuPrint('CertUtil: ' + v3105T('cu_err') + ' — ' + line, 'err'); return; }
    var sub = (parts[1] || '').toLowerCase(), arg = parts[2] || '', arg2 = parts[3] || '';
    if (sub === '-dump' || sub === '-verify' || sub === '-fingerprint' || sub === '-url') {
      var url = v3105NormUrl(arg || V3105.lastEdgeUrl), info = v3105CertInfo(url);
      v3105CuPrint('URL  : ' + url);
      v3105CuPrint('Host : ' + info.cn);
      if (sub === '-url') {
        v3105CuPrint('Allowlist : ' + (v3105Allowed(url) ? 'ALLOWED (' + V3105_ALLOWED.length + ' entries)' : 'NOT IN ALLOWLIST'), v3105Allowed(url) ? 'ok' : 'warn');
        var ad = v3105AdCheck(url);
        v3105CuPrint('SimFilter : ' + (ad.blocked ? 'BLOCKED by ' + ad.rule.id : 'PASSED'), ad.blocked ? 'err' : 'ok');
      } else if (sub === '-verify') {
        v3105CuPrint('Chain 0: ' + info.chain[2] + '  [Leaf]  OK');
        v3105CuPrint('Chain 1: ' + info.chain[1] + '  OK');
        v3105CuPrint('Chain 2: ' + info.chain[0] + '  [Root]  Trusted');
        v3105CuPrint('Verifcation: chain built, signature ECDSA/SHA-256, valid ' + info.from + ' → ' + info.to);
      } else {
        v3105CuPrint('Subject    : CN=' + info.cn);
        v3105CuPrint('SAN        : ' + info.san.join(', '));
        v3105CuPrint('Issuer     : ' + info.issuer);
        v3105CuPrint('NotBefore  : ' + info.from + '   NotAfter : ' + info.to);
        v3105CuPrint('Signature  : ' + info.sig + '   Public Key : ' + info.key);
        v3105CuPrint('Protocol   : ' + info.tls);
      }
      v3105Fingerprint('certutil|' + info.cn).then(function (fp) {
        v3105CuPrint('SHA-256 hash of certificate : ' + fp.replace(/:/g, ' '));
        v3105CuPrint('CertUtil: -' + sub.slice(1) + ' ' + v3105T('cu_ok'), 'ok');
        v3105CuPrintBanner();
      });
      return;
    }
    if (sub === '-hashfile') {
      var alg = (arg || 'SHA256').toUpperCase().replace('-', '');
      if (['SHA256','SHA1','MD5'].indexOf(alg) < 0) { v3105CuPrint('CertUtil: ' + v3105T('cu_err') + ' — use SHA256 / SHA1 / MD5', 'err'); return; }
      v3105CuPrint('Algorithm : ' + alg + '   (' + v3105T('cu_pick') + ')');
      var inp = body.querySelector('#v3105CuFile');
      if (inp) {
        inp.value = '';
        inp.onchange = function () {
          var f = inp.files && inp.files[0]; if (!f) return;
          var fr = new FileReader();
          fr.onload = function () {
            var bytes = new Uint8Array(fr.result);
            v3105Digest(alg, bytes).then(function (d) {
              v3105CuPrint('File  : ' + f.name + '  (' + bytes.length + ' bytes)');
              v3105CuPrint(alg + ' hash of ' + f.name + ' :');
              v3105CuPrint('  ' + v3105Hex(d));
              v3105CuPrint('CertUtil: -hashfile ' + v3105T('cu_ok'), 'ok');
              v3105CuPrintBanner();
            });
          };
          fr.readAsArrayBuffer(f);
        };
        inp.click();
      } else { v3105CuPrint('CertUtil: file picker unavailable', 'err'); }
      return;
    }
    if (sub === '-store') {
      var store = V3105_STORE[arg] ? arg : 'Root';
      v3105CuPrint('================ Certificate Store: ' + store + ' ================', 'ok');
      (V3105_STORE[store] || []).forEach(function (cn, i) { v3105CuPrint('  ' + (i + 1) + '. ' + cn + '   [Simulated]'); });
      if (!(V3105_STORE[store] || []).length) v3105CuPrint('  (empty store)');
      v3105CuPrint('CertUtil: -store ' + v3105T('cu_ok'), 'ok');
      return;
    }
    if (sub === '-addstore' || sub === '-delstore') {
      var sname = arg || 'My', cn = arg2 || parts.slice(3).join(' ') || 'Simulator Cert';
      if (!V3105_STORE[sname]) V3105_STORE[sname] = [];
      if (sub === '-addstore') { V3105_STORE[sname].push(cn); v3105CuPrint('Added "' + cn + '" to ' + sname, 'ok'); }
      else { V3105_STORE[sname] = V3105_STORE[sname].filter(function (x) { return x !== cn; }); v3105CuPrint('Removed "' + cn + '" from ' + sname, 'warn'); }
      v3105CuPrint('CertUtil: ' + sub + ' ' + v3105T('cu_ok'), 'ok');
      return;
    }
    if (sub === '-ping') {
      v3105CuPrint('PING simulator.local ::1 :  time<1ms  TTL=64');
      v3105CuPrint('CertUtil: -ping ' + v3105T('cu_ok'), 'ok');
      return;
    }
    v3105CuPrint('CertUtil: ' + v3105T('cu_err') + ' — ' + sub, 'err');
  }
  function v3105RenderCertutil(body, initialCmd) {
    if (!body) return;
    body.className = 'v29-app v3105-app';
    body.innerHTML = v3105Head(v3105T('app_certutil'), v3105T('cu_sub'), v3105Chip('CMD', 'chip-green')) +
      '<div class="v3105-term" id="v3105CuOut"></div>' +
      '<div class="v3105-termline"><span>C:\\Users\\Simulator&gt;</span><input id="v3105CuIn" type="text" placeholder="' + v3105Esc(v3105T('cu_ph')) + '" autocomplete="off"><button id="v3105CuRun">' + v3105Esc(v3105T('cu_run')) + '</button></div>' +
      '<div class="v3105-tools"><button id="v3105CuHelp">' + v3105Esc(v3105T('cu_help')) + '</button><button id="v3105CuClear">' + v3105Esc(v3105T('cu_clear')) + '</button><input id="v3105CuFile" type="file" hidden></div>';
    if (!V3105.cuLines.length) v3105CuBanner();
    v3105CuPrintBanner();
    var input = body.querySelector('#v3105CuIn'), hi = V3105.cuHistory.length;
    function run() { v3105CuExec(input.value, body); input.value = ''; hi = V3105.cuHistory.length; }
    body.querySelector('#v3105CuRun').onclick = run;
    input.onkeydown = function (e) {
      if (e.key === 'Enter') run();
      else if (e.key === 'ArrowUp') { if (hi > 0) { hi--; input.value = V3105.cuHistory[hi] || ''; } e.preventDefault(); }
      else if (e.key === 'ArrowDown') { if (hi < V3105.cuHistory.length - 1) { hi++; input.value = V3105.cuHistory[hi] || ''; } else { hi = V3105.cuHistory.length; input.value = ''; } e.preventDefault(); }
    };
    body.querySelector('#v3105CuHelp').onclick = function () { v3105CuPrint('C:\\Users\\Simulator> certutil -?'); v3105CuHelp(); v3105CuPrintBanner(); };
    body.querySelector('#v3105CuClear').onclick = function () { V3105.cuLines = []; v3105CuPrintBanner(); };
    if (initialCmd) { input.value = initialCmd; run(); }
    setTimeout(function () { try { input.focus(); } catch (e) {} }, 0);
  }

  /* ---------- Bluetooth (Web Bluetooth + demo fallback) ---------- */
  function v3105BtSupported() { return !!(navigator.bluetooth && window.isSecureContext); }
  function v3105BtDemo() {
    return [
      { id: 'BT-DEMO-01', name: 'Simulator Wireless Mouse', services: ['180F Battery', '1812 HID'], demo: true },
      { id: 'BT-DEMO-02', name: 'Simulator Headset LE', services: ['180A Device Info', '180F Battery'], demo: true },
      { id: 'BT-DEMO-03', name: 'Simulator Sensor Tag', services: ['1809 Health Thermometer', '181A Environmental'], demo: true }
    ];
  }
  function v3105BtLog(msg, level) {
    v3105Log(V3105.btLog, msg, level || 'info');
    var out = document.querySelector('#v3105BtLog');
    if (out) out.innerHTML = V3105.btLog.slice().reverse().map(function (l) {
      return '<div class="' + l.level + '"><span>' + v3105Esc(l.t) + '</span>' + v3105Esc(l.msg) + '</div>';
    }).join('');
  }
  function v3105RenderBluetooth(body) {
    if (!body) return;
    var supported = v3105BtSupported(), demo = !!(V3105.s.demoBt || !supported);
    var devices = demo && !V3105.btDevices.length ? v3105BtDemo() : V3105.btDevices;
    body.className = 'v29-app v3105-app';
    body.innerHTML = v3105Head(v3105T('app_bt3105'), v3105T('bt_sub'), v3105Chip(demo ? 'DEMO' : 'WEB BLUETOOTH', demo ? 'chip-amber' : 'chip-blue')) +
      '<div class="v3105-statbar">' +
        '<div class="v3105-stat"><b>' + devices.length + '</b><span>' + v3105Esc(v3105T('bt_devs3105')) + '</span></div>' +
        '<div class="v3105-stat"><b>' + (supported ? v3105T('bt_avail') : v3105T('bt_unavail')) + '</b><span>' + v3105Esc(v3105T('bt_status')) + '</span></div>' +
        '<button id="v3105BtMode" class="v3105-btn">' + v3105Esc(demo ? v3105T('bt_live') : v3105T('bt_demo')) + '</button>' +
      '</div>' +
      '<div class="v3105-note">' + (supported ? v3105Esc(v3105T('bt_link_d')) : v3105Esc(v3105T('bt_unsupported'))) + '</div>' +
      '<div class="v3105-tools"><button id="v3105BtScan" class="v3105-btn primary">' + v3105Esc(v3105T('bt_scan')) + '</button>' +
        '<button id="v3105BtList">' + v3105Esc(v3105T('bt_list')) + '</button>' +
        '<button id="v3105BtClear">' + v3105Esc(v3105T('bt_clear')) + '</button></div>' +
      '<div class="v3105-devlist">' + (devices.length ? devices.map(function (d, i) {
        return '<div class="v3105-dev"><span class="v3105-bticon">&#9835;</span><div><b>' + v3105Esc(d.name || d.id) + '</b>' +
          '<small>' + v3105Esc(d.id) + ' · ' + v3105Esc((d.services || []).join(', ') || '—') + (d.demo ? ' · DEMO' : '') + '</small></div>' +
          '<button data-btconn="' + i + '">' + v3105Esc(d.connected ? v3105T('bt_disc3105') : v3105T('bt_conn3105')) + '</button></div>';
      }).join('') : '<div class="v3105-empty">' + v3105Esc(v3105T('bt_empty')) + '</div>') + '</div>' +
      '<div class="v3105-subhead">' + v3105Esc(v3105T('bt_log')) + '</div>' +
      '<div class="v3105-console" id="v3105BtLog">' + (V3105.btLog.length ? V3105.btLog.slice().reverse().map(function (l) {
        return '<div class="' + l.level + '"><span>' + v3105Esc(l.t) + '</span>' + v3105Esc(l.msg) + '</div>';
      }).join('') : '<div class="v3105-muted">—</div>') + '</div>';
    body.querySelector('#v3105BtMode').onclick = function () {
      V3105.s.demoBt = !demo; V3105.btDevices = []; v3105Save();
      v3105BtLog('Mode: ' + (V3105.s.demoBt ? 'DEMO' : 'LIVE'), 'warn');
      v3105RenderBluetooth(body);
    };
    body.querySelector('#v3105BtScan').onclick = function () {
      if (demo || !supported) {
        V3105.btDevices = v3105BtDemo().map(function (d) { return d; });
        v3105BtLog('DEMO scan complete — 3 simulated devices', 'ok');
        v3105RenderBluetooth(body); return;
      }
      v3105BtLog('navigator.bluetooth.requestDevice() …');
      navigator.bluetooth.requestDevice({ acceptAllDevices: true, optionalServices: ['battery_service', 'device_information'] })
        .then(function (d) {
          V3105.btDevices.unshift({ id: d.id, name: d.name || 'Bluetooth device', services: ['GATT'], device: d });
          v3105BtLog('Device selected: ' + (d.name || d.id), 'ok');
          d.addEventListener && d.addEventListener('gattserverdisconnected', function () { v3105BtLog('GATT disconnected: ' + (d.name || d.id), 'warn'); });
          v3105RenderBluetooth(body);
        }).catch(function (e) { v3105BtLog('requestDevice: ' + (e && e.message || e) + ' — switching to DEMO', 'err'); V3105.s.demoBt = true; v3105Save(); v3105RenderBluetooth(body); });
    };
    body.querySelector('#v3105BtList').onclick = function () {
      if (demo || !supported || !navigator.bluetooth.getDevices) { v3105BtLog('DEMO: 3 previously paired devices', 'warn'); return; }
      navigator.bluetooth.getDevices().then(function (ds) {
        v3105BtLog('Paired devices: ' + ds.length, 'ok');
        V3105.btDevices = ds.map(function (d) { return { id: d.id, name: d.name || 'Bluetooth device', services: ['GATT'], device: d }; });
        v3105RenderBluetooth(body);
      }).catch(function (e) { v3105BtLog('getDevices: ' + (e && e.message || e), 'err'); });
    };
    body.querySelector('#v3105BtClear').onclick = function () { V3105.btDevices = []; V3105.btLog = []; v3105RenderBluetooth(body); };
    body.querySelectorAll('[data-btconn]').forEach(function (b) {
      b.onclick = function () {
        var d = devices[Number(b.dataset.btconn)]; if (!d) return;
        if (d.demo || !d.device || !d.device.gatt) {
          d.connected = !d.connected;
          v3105BtLog('DEMO GATT ' + (d.connected ? 'connected to ' : 'disconnected from ') + d.name, d.connected ? 'ok' : 'warn');
          v3105RenderBluetooth(body); return;
        }
        if (d.connected) {
          d.device.gatt.disconnect(); d.connected = false; v3105BtLog('GATT disconnected', 'warn'); v3105RenderBluetooth(body); return;
        }
        d.device.gatt.connect().then(function (s) { d.connected = true; v3105BtLog('GATT connected: ' + (s.device.name || d.id), 'ok'); v3105RenderBluetooth(body); })
          .catch(function (e) { v3105BtLog('GATT connect failed: ' + (e && e.message || e), 'err'); });
      };
    });
    if (supported && navigator.bluetooth.getAvailability) {
      navigator.bluetooth.getAvailability().then(function (a) { v3105BtLog('Adapter available: ' + a); }).catch(function () {});
    }
  }

  /* ---------- Edge: fully available browser ---------- */
  function v3105ActiveTab() {
    for (var i = 0; i < V3105.tabs.length; i++) if (V3105.tabs[i].id === V3105.activeTab) return V3105.tabs[i];
    return V3105.tabs[0];
  }
  function v3105FavToggle(url) {
    var favs = V3105.s.favs || [], i = favs.indexOf(url);
    if (i >= 0) favs.splice(i, 1); else favs.unshift(url);
    V3105.s.favs = favs; v3105Save();
  }
  function v3105IsFav(url) { return (V3105.s.favs || []).indexOf(url) >= 0; }
  function v3105RenderEdge(body, initialUrl) {
    if (!body) return;
    if (initialUrl) { var t0 = v3105ActiveTab(); t0.url = v3105NormUrl(initialUrl); t0.hist = [t0.url]; t0.hi = 0; }
    var tab = v3105ActiveTab(), url = tab.url, host = v3105Host(url);
    V3105.lastEdgeUrl = url;
    var favs = V3105.s.favs || [];
    body.className = 'v29-app v3105-app v3105-edge';
    body.innerHTML = v3105Head(v3105T('app_edgefull'), v3105T('ed_sub'),
        v3105Chip(V3105_ALLOWED.length + ' ' + v3105T('ed_sites_count'), 'chip-blue') + v3105Chip(V3105.s.filterOn ? 'SIMFILTER ON' : 'SIMFILTER OFF', V3105.s.filterOn ? 'chip-green' : 'chip-amber')) +
      '<div class="v3105-tabbar">' + V3105.tabs.map(function (t) {
        return '<div class="v3105-tab' + (t.id === V3105.activeTab ? ' on' : '') + '" data-tab="' + t.id + '"><span>' + v3105Esc(v3105Host(t.url) || 'new tab') + '</span><b data-close="' + t.id + '">×</b></div>';
      }).join('') + '<button id="v3105NewTab" class="v3105-tab-add">+</button></div>' +
      '<div class="v3105-toolbar">' +
        '<button id="v3105Back" title="' + v3105Esc(v3105T('ed_back')) + '">‹</button>' +
        '<button id="v3105Fwd" title="' + v3105Esc(v3105T('ed_fwd')) + '">›</button>' +
        '<button id="v3105Reload" title="' + v3105Esc(v3105T('ed_reload')) + '">⟳</button>' +
        '<button id="v3105Home" title="' + v3105Esc(v3105T('ed_home3105')) + '">⌂</button>' +
        '<span class="v3105-locksm" id="v3105CertBtn" title="' + v3105Esc(v3105T('ed_cert')) + '">&#128274;</span>' +
        '<input id="v3105Url" type="text" value="' + v3105Esc(url) + '">' +
        '<button id="v3105Fav" class="' + (v3105IsFav(url) ? 'on' : '') + '">' + (v3105IsFav(url) ? '★' : '☆') + '</button>' +
        '<button id="v3105Go" class="v3105-btn primary">' + v3105Esc(v3105T('ed_go')) + '</button>' +
        '<a id="v3105External" target="_blank" rel="noopener noreferrer">' + v3105Esc(v3105T('ed_external')) + '</a>' +
      '</div>' +
      '<div class="v3105-cats">' + V3105_CATS.map(function (c) {
        return '<div class="v3105-catgroup"><b>' + v3105Esc(v3105T(c.key)) + '</b><div>' + c.hosts.slice(0, 8).map(function (h) {
          return '<button data-site="https://' + h + '/">' + v3105Esc(h) + '</button>';
        }).join('') + '</div></div>';
      }).join('') + '</div>' +
      (favs.length ? '<div class="v3105-cats"><div class="v3105-catgroup"><b>★ ' + v3105Esc(v3105T('ed_fav')) + '</b><div>' + favs.slice(0, 8).map(function (u) {
        return '<button data-site="' + v3105Esc(u) + '">' + v3105Esc(v3105Host(u)) + '</button>'; }).join('') + '</div></div></div>' : '') +
      '<div class="v3105-statusline"><span>' + v3105Esc(v3105T('ed_secure')) + ': ' + v3105Esc(host) + '</span><span>' +
        v3105Esc(v3105T('af_blocked')) + ': ' + (V3105.s.blocked || 0) + '</span><span>' + v3105Esc(v3105T('ed_sites_count')) + ': ' + V3105_ALLOWED.length + '</span></div>' +
      '<div class="v3105-framewrap"><div id="v3105FrameOverlay" class="v3105-overlay" hidden></div>' +
        '<iframe id="v3105Frame" title="Edge simulated browser" sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-downloads"></iframe></div>' +
      '<div class="v3105-note">' + v3105Esc(v3105T('ed_note')) + '</div>';
    var frame = body.querySelector('#v3105Frame'), input = body.querySelector('#v3105Url'),
        overlay = body.querySelector('#v3105FrameOverlay'), ext = body.querySelector('#v3105External');
    function showOverlay(html, cls) { overlay.hidden = false; overlay.className = 'v3105-overlay ' + (cls || ''); overlay.innerHTML = html; frame.removeAttribute('src'); }
    function navigate(u, push, silent) {
      u = v3105NormUrl(u);
      var check = v3105AdCheck(u);
      if (check.blocked) {
        if (!silent) v3105RecordBlock(u, check.rule);
        showOverlay('<div class="v3105-block"><span>⛔</span><h3>' + v3105Esc(v3105T('ed_blocked')) + '</h3>' +
          '<p>' + v3105Esc(v3105T('ed_blocked_d')) + '</p><code>' + v3105Esc(check.rule.id + '  ' + check.rule.p + '  ·  ' + v3105CatName(check.rule.c)) + '</code>' +
          '<button id="v3105Bypass">' + v3105Esc(v3105T('ed_bypass')) + '</button></div>', 'is-blocked');
        body.querySelector('#v3105Bypass').onclick = function () { load(u, true, true); };
        tab.url = u; input.value = u; ext.href = v3105SafeHref(u); V3105.lastEdgeUrl = u;
        updateStatus(); return;
      }
      load(u, push, false);
    }
    function load(u, push, bypass) {
      overlay.hidden = true; frame.removeAttribute('src');
      tab.url = u; input.value = u; ext.href = v3105SafeHref(u); V3105.lastEdgeUrl = u;
      if (push !== false) {
        tab.hist = tab.hist.slice(0, tab.hi + 1);
        tab.hist.push(u); tab.hi = tab.hist.length - 1;
        if (tab.hist.length > 40) { tab.hist.shift(); tab.hi--; }
      }
      if (!v3105Allowed(u)) {
        showOverlay('<div class="v3105-block"><span>&#128274;</span><h3>' + v3105Esc(v3105T('ed_allow_hint')) + '</h3>' +
          '<p>' + v3105Esc(u) + '</p><code>' + V3105_ALLOWED.length + ' allowlisted hosts</code>' +
          '<button id="v3105OpenExt">' + v3105Esc(v3105T('ed_external')) + '</button></div>', 'is-allow');
        body.querySelector('#v3105OpenExt').onclick = function () { window.open(u, '_blank', 'noopener'); };
      } else {
        frame.src = u;
        if (V3105_EMBED_OK.indexOf(v3105Host(u)) < 0) {
          var note = body.querySelector('.v3105-note');
          if (note) note.textContent = v3105T('ed_note') + ' · ' + v3105Host(u) + ' may block embedding — use the external link.';
        }
      }
      updateStatus();
    }
    function updateStatus() {
      var st = body.querySelector('.v3105-statusline');
      if (st) st.innerHTML = '<span>' + v3105Esc(v3105T('ed_secure')) + ': ' + v3105Esc(v3105Host(tab.url)) + '</span><span>' +
        v3105Esc(v3105T('af_blocked')) + ': ' + (V3105.s.blocked || 0) + '</span><span>' + v3105Esc(v3105T('ed_sites_count')) + ': ' + V3105_ALLOWED.length + '</span>';
    }
    body.querySelector('#v3105Go').onclick = function () { navigate(input.value, true); };
    input.onkeydown = function (e) { if (e.key === 'Enter') navigate(input.value, true); };
    body.querySelector('#v3105Back').onclick = function () {
      if (tab.hi > 0) { tab.hi--; load(tab.hist[tab.hi], false); } else { v3105T('ed_back') && toast(v3105T('ed_back')); }
    };
    body.querySelector('#v3105Fwd').onclick = function () {
      if (tab.hi < tab.hist.length - 1) { tab.hi++; load(tab.hist[tab.hi], false); }
    };
    body.querySelector('#v3105Reload').onclick = function () { load(tab.url, false); };
    body.querySelector('#v3105Home').onclick = function () { navigate('https://example.com/', true); };
    body.querySelector('#v3105Fav').onclick = function () { v3105FavToggle(tab.url); v3105RenderEdge(body); };
    body.querySelector('#v3105CertBtn').onclick = function () { AppWindows.open('certinspect', { url: tab.url }); };
    body.querySelector('#v3105NewTab').onclick = function () {
      V3105.tabSeq++; V3105.tabs.push({ id: V3105.tabSeq, url: 'https://example.com/', title: 'new', hist: ['https://example.com/'], hi: 0 });
      V3105.activeTab = V3105.tabSeq; v3105RenderEdge(body);
    };
    body.querySelectorAll('[data-tab]').forEach(function (el) {
      el.onclick = function (e) {
        if (e.target.dataset.close) return;
        V3105.activeTab = Number(el.dataset.tab); v3105RenderEdge(body);
      };
    });
    body.querySelectorAll('[data-close]').forEach(function (el) {
      el.onclick = function (e) {
        e.stopPropagation();
        if (V3105.tabs.length === 1) { toast('last tab'); return; }
        V3105.tabs = V3105.tabs.filter(function (t) { return t.id !== Number(el.dataset.close); });
        if (V3105.activeTab === Number(el.dataset.close)) V3105.activeTab = V3105.tabs[0].id;
        v3105RenderEdge(body);
      };
    });
    body.querySelectorAll('[data-site]').forEach(function (b) { b.onclick = function () { navigate(b.dataset.site, true); }; });
    navigate(url, false, true);
  }

  /* ---------- Register ---------- */
  var v3105RenderOld = AppWindows._renderContent;
  AppWindows._renderContent = function (win, type, opts) {
    var body = win.querySelector('.win-body');
    if (type === 'edge') return v3105RenderEdge(body, opts && opts.url);
    if (type === 'adfilter') return v3105RenderAdFilter(body);
    if (type === 'certinspect') return v3105RenderCert(body, opts && opts.url);
    if (type === 'certutil') return v3105RenderCertutil(body, opts && opts.cmd);
    if (type === 'bluetooth3105') return v3105RenderBluetooth(body);
    return v3105RenderOld.call(this, win, type, opts);
  };
  var v3105TitleOld = AppWindows._defaultTitle;
  AppWindows._defaultTitle = function (type) {
    if (type === 'edge') return v3105T('app_edgefull');
    if (type === 'adfilter') return v3105T('app_adfilter');
    if (type === 'certinspect') return v3105T('app_certinspect');
    if (type === 'certutil') return v3105T('app_certutil');
    if (type === 'bluetooth3105') return v3105T('app_bt3105');
    return v3105TitleOld.call(this, type);
  };
  var v3105IconOld = AppWindows._defaultIcon;
  AppWindows._defaultIcon = function (type) {
    if (type === 'edge') return v3105Icon('#0067c0', 'EDGE');
    if (type === 'adfilter') return v3105Icon('#e3008c', 'ADF');
    if (type === 'certinspect') return v3105Icon('#0f9d58', 'CRT');
    if (type === 'certutil') return v3105Icon('#4b5563', 'CMD');
    if (type === 'bluetooth3105') return v3105Icon('#0067c0', 'BT');
    return v3105IconOld.call(this, type);
  };
  function v3105Icon(color, glyph) {
    return '<svg viewBox="0 0 24 24"><rect x="2.2" y="2.2" width="19.6" height="19.6" rx="5.4" fill="' + color + '"/><text x="12" y="16" text-anchor="middle" font-size="6.4" font-weight="700" fill="#fff">' + glyph + '</text></svg>';
  }
  if (typeof V27 !== 'undefined') V27.types = V27.types.concat(V3105.types);
  if (typeof V231_CATS !== 'undefined') {
    V3105.types.forEach(function (t) { V231_CATS[t] = 'system'; });
  }

  /* ---------- Settings / diagnostics / commands ---------- */
  if (typeof V34B2_PAGES !== 'undefined') {
    V34B2_PAGES.splice(1, 0, ['tester3105', 'set_tester3105', '<svg viewBox="0 0 16 16"><path d="M3 4h10v8H3zM5 8h6" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>']);
  }
  var v3105BuildOld = v34b2BuildPage;
  v34b2BuildPage = function (body, page) {
    if (page === 'tester3105' && typeof v34b2Group === 'function') {
      var h = {}; V34B2.handlers = h;
      h.edge = function () { AppWindows.open('edge'); };
      h.adfilter = function () { AppWindows.open('adfilter'); };
      h.cert = function () { AppWindows.open('certinspect'); };
      h.certutil = function () { AppWindows.open('certutil'); };
      h.bluetooth3105 = function () { AppWindows.open('bluetooth3105'); };
      return [v34b2Group(_t('set_tester3105'), [
        v34b2Link('edge', _t('app_edgefull'), _t('ed_link_d')),
        v34b2Link('adfilter', _t('app_adfilter'), _t('af_link_d')),
        v34b2Link('cert', _t('app_certinspect'), _t('ct_link_d')),
        v34b2Link('certutil', _t('app_certutil'), _t('cu_link_d')),
        v34b2Link('bluetooth3105', _t('app_bt3105'), _t('bt_link_d'))
      ])];
    }
    return v3105BuildOld.call(this, body, page);
  };
  var v3105ChecksOld = v34bChecks;
  v34bChecks = function () {
    return v3105ChecksOld().concat([
      ['t3105_c_edge', typeof v3105RenderEdge === 'function' && V3105_ALLOWED.length >= 40],
      ['t3105_c_filter', typeof v3105AdCheck === 'function' && V3105_RULES.length >= 30],
      ['t3105_c_crypto', typeof v3105Fingerprint === 'function' && typeof v3105MD5 === 'function'],
      ['t3105_c_certutil', typeof v3105CuExec === 'function'],
      ['t3105_c_bluetooth', typeof v3105RenderBluetooth === 'function'],
      ['t3105_c_cert', typeof v3105RenderCert === 'function']
    ]);
  };
  var v3105CmdsOld = v27Commands;
  v27Commands = function () {
    return v3105CmdsOld().concat([
      { id: 'app:edge', group: 'apps', label: _t('app_edgefull'), mark: 'EDGE' },
      { id: 'app:adfilter', group: 'apps', label: _t('app_adfilter'), mark: 'ADF' },
      { id: 'app:certinspect', group: 'apps', label: _t('app_certinspect'), mark: 'CRT' },
      { id: 'app:certutil', group: 'apps', label: _t('app_certutil'), mark: 'CMD' },
      { id: 'app:bluetooth3105', group: 'apps', label: _t('app_bt3105'), mark: 'BT' }
    ]);
  };
  document.addEventListener('langchange', function () {
    $$('.app-window').forEach(function (win) {
      var type = win.dataset.type;
      if (type === 'edge' || V3105.types.indexOf(type) >= 0) {
        AppWindows._renderContent(win, type, {});
      }
    });
  });
  window.__simulator3105 = V3105;
