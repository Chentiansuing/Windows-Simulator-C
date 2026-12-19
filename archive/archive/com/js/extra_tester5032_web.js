  /* ============================================================
     Windows Simulator Tester 26330.5032
     Windows Sandbox availability / Mouse Focus / Icon Pack 4.0.
     Real sandbox detection goes through the localhost bridge;
     focus and icon effects stay entirely in the browser.
     ============================================================ */
  var VTESTER5032 = {
    version: '36.0.26330.5032',
    release: 'Windows Sandbox · Mouse Focus · Icon Pack 4.0',
    types: ['sandboxlab', 'focuslab', 'iconstudio', 'superhub5032'],
    key: 'win11_tester5032_state'
  };

  var V5032_GROUPS = {
    sandbox: ['sbDetect', 'sbConfig', 'sbSession', 'sbExport'],
    focus: ['focusRing', 'focusHover', 'focusKeys', 'focusSound'],
    icon: ['iconPack4', 'iconTheme', 'iconPreview', 'iconExport'],
    hub: ['hubAudit', 'hubFlags']
  };
  var V5032_ORDER = ['sandbox', 'focus', 'icon', 'hub'];
  var V5032_DEFAULT = {};
  V5032_ORDER.forEach(function (g) {
    V5032_GROUPS[g].forEach(function (k) { V5032_DEFAULT[k] = true; });
  });
  var V5032_KEYS = Object.keys(V5032_DEFAULT);

  function v5032Blank() {
    return {
      flags: {},
      sandbox: { available: null, detail: [], config: { memory: 4096, network: true, clipboard: true, audio: true }, sessions: [], lastProbe: '' },
      focus: { history: [], ring: 'soft', hover: true, sound: false, last: '' },
      icon: { pack: 'fluent', applied: {}, history: [], selected: 'sandbox' }
    };
  }
  var V5032 = { s: v5032Blank(), timer: null };

  function v5032T(k, ctx) {
    var v = _t(k, ctx) || k;
    if (ctx && typeof ctx === 'object') {
      Object.keys(ctx).forEach(function (key) {
        v = String(v).split('{' + key + '}').join(String(ctx[key]));
      });
    }
    return v;
  }
  function v5032Esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function v5032Toast(msg) { if (typeof toast === 'function') { try { toast(msg); } catch (e) {} } }
  function v5032Flag(k) {
    return Object.prototype.hasOwnProperty.call(V5032.s.flags, k)
      ? V5032.s.flags[k] === true : V5032_DEFAULT[k] === true;
  }
  function v5032SetFlag(k, on) {
    if (V5032_KEYS.indexOf(k) < 0) return false;
    V5032.s.flags[k] = !!on;
    v5032Save();
    v5032ApplyFocus();
    v5032ApplyTheme();
    return true;
  }
  function v5032OnCount() { return V5032_KEYS.filter(v5032Flag).length; }
  function v5032Save() { try { localStorage.setItem(VTESTER5032.key, JSON.stringify(V5032.s)); } catch (e) {} }
  function v5032Load() {
    V5032.s = v5032Blank();
    V5032_KEYS.forEach(function (k) { V5032.s.flags[k] = true; });
    try {
      var raw = JSON.parse(localStorage.getItem(VTESTER5032.key) || '{}');
      if (raw && typeof raw === 'object') {
        V5032_KEYS.forEach(function (k) {
          if (raw.flags && typeof raw.flags[k] === 'boolean') V5032.s.flags[k] = raw.flags[k];
        });
        Object.keys(V5032.s).forEach(function (g) {
          if (g === 'flags' || !raw[g] || typeof raw[g] !== 'object') return;
          Object.keys(V5032.s[g]).forEach(function (k) {
            var want = V5032.s[g][k];
            var got = raw[g][k];
            if (Array.isArray(want) && Array.isArray(got)) V5032.s[g][k] = got;
            else if (want && typeof want === 'object' && got && typeof got === 'object') {
              Object.keys(want).forEach(function (x) { if (got[x] !== undefined) want[x] = got[x]; });
            } else if (typeof got === typeof want) V5032.s[g][k] = got;
          });
        });
      }
    } catch (e) {}
    v5032Save();
  }
  function v5032Download(data, name) {
    try {
      var url = URL.createObjectURL(new Blob([data], { type: 'application/octet-stream;charset=utf-8' }));
      var a = document.createElement('a'); a.href = url; a.download = name;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
    } catch (e) {}
  }
  function v5032Api(path, data, cb) {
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
  function v5032Head(title, sub, chip) {
    return '<div class="v5032-head"><div><h2>' + v5032Esc(title) + '</h2><p>' +
      v5032Esc(sub) + '</p></div><span class="v5032-chip">' + v5032Esc(chip || '5032') + '</span></div>';
  }
  function v5032Body(body, cls, html) {
    if (!body) return;
    body.className = 'v29-app tester5032-app ' + cls;
    body.innerHTML = html;
  }
  function v5032Rows(items, empty) {
    if (!items || !items.length) return '<p class="v5032-empty">' + v5032Esc(empty || v5032T('v5032_empty')) + '</p>';
    return items.map(function (x) {
      return '<div class="v5032-row"><b>' + v5032Esc(x.a) + '</b><span>' + v5032Esc(x.b || '') +
        '</span><em>' + v5032Esc(x.c || '') + '</em></div>';
    }).join('');
  }
  function v5032Bind(body, id, fn) {
    var el = body && body.querySelector ? body.querySelector(id) : null;
    if (el) el.onclick = fn;
  }
  function v5032Export(body, id, fn, name) {
    v5032Bind(body, id, function () {
      v5032Download(JSON.stringify(fn(), null, 2), 'tester-5032-' + name + '.json');
      v5032Toast(v5032T('v5032_exported'));
    });
  }

  /* ============================================================
     1. Sandbox Lab — real availability probe, .wsb config, sessions
     ============================================================ */
  function v5032SandboxProbe(body) {
    var info = body && body.querySelector ? body.querySelector('#v5032SbInfo') : null;
    if (info) info.textContent = v5032T('v5032_loading');
    var s = V5032.s.sandbox;
    v5032Api('/api/local/run', { cmd: 'systeminfo' }, function (j) {
      var text = (j && j.stdout) || '';
      var notes = [];
      var ok = !!(j && j.ok);
      var verMatch = String(text).match(/(?:OS Version|操作系统版本)\s*:\s*([^\r\n]+)/i);
      var build = verMatch ? String(verMatch[1]).trim() : '';
      var major = 0;
      var b = String(build).match(/(\d+)\.(\d+)\.(\d+)/);
      if (b) major = parseInt(b[3], 10);
      if (!ok) notes.push(v5032T('v5032_sb_noapi'));
      if (ok && major && major >= 18362) notes.push(v5032T('v5032_sb_build_ok', { n: build }));
      else if (ok && major) notes.push(v5032T('v5032_sb_build_old', { n: build }));
      else if (ok) notes.push(v5032T('v5032_sb_build_unknown'));
      var ua = typeof navigator !== 'undefined' ? String(navigator.userAgent || '') : '';
      if (/Windows NT 10\.0|Windows NT 11\.0/.test(ua)) notes.push(v5032T('v5032_sb_nt_ok'));
      else notes.push(v5032T('v5032_sb_nt_sim'));
      notes.push(v5032T('v5032_sb_edition_note'));
      s.available = ok && (!major || major >= 18362);
      s.detail = notes;
      s.lastProbe = new Date().toLocaleString();
      v5032Save();
      if (info) info.textContent = notes.join('\n');
      if (body) v5032RenderSandbox(body);
    });
  }

  function v5032WsbXml() {
    var c = V5032.s.sandbox.config;
    return '<Configuration>\n' +
      '  <MemoryInMB>' + (Number(c.memory) || 4096) + '</MemoryInMB>\n' +
      '  <Networking>' + (c.network ? 'Enable' : 'Disable') + '</Networking>\n' +
      '  <VGAChecking>' + (c.audio ? 'Enable' : 'Disable') + '</VGAChecking>\n' +
      '  <ClipboardRedirection>' + (c.clipboard ? 'Enable' : 'Disable') + '</ClipboardRedirection>\n' +
      '  <AudioInput>' + (c.audio ? 'Enable' : 'Disable') + '</AudioInput>\n' +
      '</Configuration>\n';
  }
  function v5032Session(body, action) {
    var s = V5032.s.sandbox;
    if (!v5032Flag('sbSession')) { v5032Toast(v5032T('v5032_off')); return; }
    var stamp = new Date().toLocaleString();
    if (action === 'start') {
      s.sessions.unshift({ a: v5032T('v5032_sb_started'), b: stamp, c: (s.config.memory || 4096) + 'MB' });
    } else {
      s.sessions.unshift({ a: v5032T('v5032_sb_stopped'), b: stamp, c: '-' });
    }
    s.sessions = s.sessions.slice(0, 30);
    v5032Save();
    v5032Toast(v5032T('v5032_sb_session_note'));
    if (body) v5032RenderSandbox(body);
  }

  function v5032RenderSandbox(body) {
    if (!body) return;
    var s = V5032.s.sandbox;
    var c = s.config;
    var state = s.available === null ? v5032T('v5032_sb_unknown')
      : (s.available ? v5032T('v5032_sb_ready') : v5032T('v5032_sb_unavailable'));
    v5032Body(body, 'v5032-sandbox',
      v5032Head(v5032T('app_sandboxlab'), v5032T('v5032_note_sandbox'), 'SANDBOX') +
      '<div class="v5032-stats"><div><b>' + v5032Esc(state) + '</b><span>' + v5032Esc(v5032T('v5032_sb_state')) + '</span></div>' +
      '<div><b>' + s.sessions.length + '</b><span>' + v5032Esc(v5032T('v5032_sb_sessions')) + '</span></div>' +
      '<div><b>' + (c.memory || 4096) + 'MB</b><span>' + v5032Esc(v5032T('v5032_sb_memory')) + '</span></div></div>' +
      '<section class="v5032-card"><div class="v5032-input">' +
      '<button id="v5032SbProbe">' + v5032Esc(v5032T('v5032_sb_probe')) + '</button>' +
      '<button id="v5032SbStart">' + v5032Esc(v5032T('v5032_sb_start')) + '</button>' +
      '<button id="v5032SbStop">' + v5032Esc(v5032T('v5032_sb_stop')) + '</button>' +
      '<button id="v5032SbExport">' + v5032Esc(v5032T('v5032_sb_export')) + '</button>' +
      '<button id="v5032SbJson">' + v5032Esc(v5032T('v5032_export')) + '</button></div>' +
      '<div class="v5032-chips">' + [2048, 4096, 8192, 16384].map(function (m) {
        return '<button class="v5032-chip' + (c.memory === m ? ' on' : '') + '" data-sb-mem="' + m + '">' + m + ' MB</button>';
      }).join('') + '</div>' +
      '<div class="v5032-chips">' + ['network', 'clipboard', 'audio'].map(function (k) {
        var label = k === 'network' ? v5032T('v5032_sb_net') : (k === 'clipboard' ? v5032T('v5032_sb_clip') : v5032T('v5032_sb_audio'));
        return '<button class="v5032-chip' + (c[k] ? ' on' : '') + '" data-sb-toggle="' + k + '">' + v5032Esc(label) + '</button>';
      }).join('') + '</div>' +
      '<pre class="v5032-out" id="v5032SbInfo">' + v5032Esc(s.detail.length ? s.detail.join('\n') : v5032T('v5032_idle')) + '</pre>' +
      '<p class="v5032-note">' + v5032Esc(v5032T('v5032_sb_last', { t: s.lastProbe || '-' })) + '</p></section>' +
      '<div class="v5032-grid2"><section class="v5032-card"><h3>' + v5032Esc(v5032T('v5032_sb_config')) + '</h3>' +
      '<pre class="v5032-out">' + v5032Esc(v5032WsbXml()) + '</pre></section>' +
      '<section class="v5032-card"><h3>' + v5032Esc(v5032T('v5032_history')) + '</h3>' +
      v5032Rows(s.sessions) + '</section></div>' +
      '<p class="v5032-note">' + v5032Esc(v5032T('v5032_sb_note')) + '</p>');
    v5032Bind(body, '#v5032SbProbe', function () { v5032SandboxProbe(body); });
    v5032Bind(body, '#v5032SbStart', function () { v5032Session(body, 'start'); });
    v5032Bind(body, '#v5032SbStop', function () { v5032Session(body, 'stop'); });
    v5032Bind(body, '#v5032SbExport', function () {
      if (!v5032Flag('sbExport')) { v5032Toast(v5032T('v5032_off')); return; }
      v5032Download(v5032WsbXml(), 'sandbox-5032.wsb');
      v5032Toast(v5032T('v5032_exported'));
    });
    var mems = body.querySelectorAll ? body.querySelectorAll('[data-sb-mem]') : [];
    for (var i = 0; i < mems.length; i++) {
      mems[i].onclick = function () {
        if (!v5032Flag('sbConfig')) { v5032Toast(v5032T('v5032_off')); return; }
        c.memory = parseInt(this.getAttribute('data-sb-mem'), 10) || 4096;
        v5032Save(); v5032RenderSandbox(body);
      };
    }
    var toggles = body.querySelectorAll ? body.querySelectorAll('[data-sb-toggle]') : [];
    for (var j = 0; j < toggles.length; j++) {
      toggles[j].onclick = function () {
        if (!v5032Flag('sbConfig')) { v5032Toast(v5032T('v5032_off')); return; }
        var k = this.getAttribute('data-sb-toggle');
        c[k] = !c[k]; v5032Save(); v5032RenderSandbox(body);
      };
    }
    v5032Export(body, '#v5032SbJson', function () { return { build: VTESTER5032.version, sandbox: V5032.s.sandbox }; }, 'sandbox');
  }

  /* ============================================================
     2. Focus Lab — mouse focus ring, hover spotlight, keyboard nav
     ============================================================ */
  function v5032Beep() {
    if (!v5032Flag('focusSound')) return;
    try {
      var AC = typeof AudioContext !== 'undefined' ? AudioContext
        : (typeof webkitAudioContext !== 'undefined' ? webkitAudioContext : null);
      if (!AC) return;
      var ac = new AC();
      var osc = ac.createOscillator(); var gain = ac.createGain();
      osc.type = 'sine'; osc.frequency.value = 880;
      gain.gain.setValueAtTime(0.03, 0);
      gain.gain.exponentialRampToValueAtTime(0.0001, 0.08);
      osc.connect(gain); gain.connect(ac.destination);
      osc.start(); osc.stop(0.08);
    } catch (e) {}
  }
  function v5032ApplyFocus() {
    try {
      var root = document.documentElement || document.body;
      if (!root || !root.setAttribute) return;
      if (v5032Flag('focusRing')) root.setAttribute('data-focus-ring', V5032.s.focus.ring || 'soft');
      else root.removeAttribute('data-focus-ring');
      if (v5032Flag('focusHover')) root.setAttribute('data-focus-hover', '1');
      else root.removeAttribute('data-focus-hover');
    } catch (e) {}
  }
  function v5032ApplyTheme() {
    try {
      var root = document.documentElement || document.body;
      if (!root || !root.setAttribute) return;
      if (v5032Flag('iconTheme')) root.setAttribute('data-icon-pack', V5032.s.icon.pack || 'fluent');
      else root.removeAttribute('data-icon-pack');
    } catch (e) {}
  }
  function v5032TrackFocus(kind, target) {
    var f = V5032.s.focus;
    f.last = kind + ':' + (target || '-');
    f.history.unshift({ a: kind, b: String(target || '-').slice(0, 60), c: new Date().toLocaleTimeString() });
    f.history = f.history.slice(0, 30);
    v5032Beep();
    v5032Save();
  }
  function v5032InstallFocusHooks() {
    try {
      if (!document || typeof document.addEventListener !== 'function') return;
      document.addEventListener('focusin', function (e) {
        if (!v5032Flag('focusRing')) return;
        var t = e && e.target ? (e.target.id || e.target.className || e.target.tagName) : '';
        v5032TrackFocus('focus', String(t || ''));
      }, true);
      document.addEventListener('mousemove', function (e) {
        if (!v5032Flag('focusHover')) return;
        var root = document.documentElement;
        if (root && root.style && root.style.setProperty && e) {
          root.style.setProperty('--v5032-mx', (e.clientX || 0) + 'px');
          root.style.setProperty('--v5032-my', (e.clientY || 0) + 'px');
        }
      }, true);
      document.addEventListener('keydown', function (e) {
        if (!v5032Flag('focusKeys') || !e || e.key !== 'Tab') return;
        v5032TrackFocus('tab', String(e.shiftKey ? 'shift+tab' : 'tab'));
      }, true);
    } catch (e) {}
  }

  function v5032RenderFocus(body) {
    if (!body) return;
    var f = V5032.s.focus;
    v5032Body(body, 'v5032-focus',
      v5032Head(v5032T('app_focuslab'), v5032T('v5032_note_focus'), 'FOCUS') +
      '<div class="v5032-stats"><div><b>' + v5032Esc(f.ring) + '</b><span>' + v5032Esc(v5032T('v5032_focus_ring')) + '</span></div>' +
      '<div><b>' + f.history.length + '</b><span>' + v5032Esc(v5032T('v5032_focus_events')) + '</span></div>' +
      '<div><b>' + (f.sound ? 'ON' : 'OFF') + '</b><span>' + v5032Esc(v5032T('v5032_focus_sound')) + '</span></div></div>' +
      '<section class="v5032-card"><div class="v5032-chips">' +
      ['soft', 'bright', 'neon', 'outline'].map(function (r) {
        return '<button class="v5032-chip' + (f.ring === r ? ' on' : '') + '" data-focus-ring="' + r + '">' + r + '</button>';
      }).join('') + '</div>' +
      '<div class="v5032-input">' +
      '<button id="v5032FoHover">' + v5032Esc(v5032T(f.hover ? 'v5032_focus_hover_on' : 'v5032_focus_hover_off')) + '</button>' +
      '<button id="v5032FoSound">' + v5032Esc(v5032T(f.sound ? 'v5032_focus_sound_on' : 'v5032_focus_sound_off')) + '</button>' +
      '<button id="v5032FoDemo">' + v5032Esc(v5032T('v5032_focus_demo')) + '</button>' +
      '<button id="v5032FoExport">' + v5032Esc(v5032T('v5032_export')) + '</button></div>' +
      '<div class="v5032-focus-demo"><button class="v5032-demo-btn">A</button><button class="v5032-demo-btn">B</button>' +
      '<button class="v5032-demo-btn">C</button><input class="v5032-demo-input" placeholder="' + v5032Esc(v5032T('v5032_focus_demo_ph')) + '" /></div>' +
      '<p class="v5032-note">' + v5032Esc(v5032T('v5032_focus_note')) + '</p></section>' +
      '<section class="v5032-card"><h3>' + v5032Esc(v5032T('v5032_history')) + '</h3>' +
      v5032Rows(f.history) + '</section>');
    var rings = body.querySelectorAll ? body.querySelectorAll('[data-focus-ring]') : [];
    for (var i = 0; i < rings.length; i++) {
      rings[i].onclick = function () {
        if (!v5032Flag('focusRing')) { v5032Toast(v5032T('v5032_off')); return; }
        V5032.s.focus.ring = this.getAttribute('data-focus-ring');
        v5032ApplyFocus(); v5032Save(); v5032RenderFocus(body);
      };
    }
    v5032Bind(body, '#v5032FoHover', function () {
      if (!v5032Flag('focusHover')) { v5032Toast(v5032T('v5032_off')); return; }
      V5032.s.focus.hover = !V5032.s.focus.hover;
      v5032ApplyFocus(); v5032Save(); v5032RenderFocus(body);
    });
    v5032Bind(body, '#v5032FoSound', function () {
      if (!v5032Flag('focusSound')) { v5032Toast(v5032T('v5032_off')); return; }
      V5032.s.focus.sound = !V5032.s.focus.sound;
      v5032Save(); v5032Beep(); v5032RenderFocus(body);
    });
    v5032Bind(body, '#v5032FoDemo', function () {
      v5032TrackFocus('demo', 'focus-demo');
      v5032Toast(v5032T('v5032_focus_note'));
      v5032RenderFocus(body);
    });
    v5032Export(body, '#v5032FoExport', function () { return { build: VTESTER5032.version, focus: V5032.s.focus }; }, 'focus');
  }

  /* ============================================================
     3. Icon Studio — redesigned SVG icon pack 4.0
     ============================================================ */
  var V5032_ICONS = {
    sandbox: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="15" rx="3" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M3 8.5h18M7 6h3" stroke="currentColor" stroke-width="1.3"/><rect x="7" y="11" width="10" height="5" rx="1.4" fill="none" stroke="currentColor" stroke-width="1.3"/></svg>',
    focus: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="7" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="12" cy="12" r="2.6" fill="currentColor"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3" stroke="currentColor" stroke-width="1.5"/></svg>',
    icons: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M12 3v18M4 7.5l8 4.5 8-4.5" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>',
    hub: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="2.4" fill="currentColor"/><circle cx="5" cy="5" r="1.8" fill="none" stroke="currentColor" stroke-width="1.3"/><circle cx="19" cy="5" r="1.8" fill="none" stroke="currentColor" stroke-width="1.3"/><circle cx="5" cy="19" r="1.8" fill="none" stroke="currentColor" stroke-width="1.3"/><circle cx="19" cy="19" r="1.8" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M6.4 6.4l3.8 3.8M17.6 6.4l-3.8 3.8M6.4 17.6l3.8-3.8M17.6 17.6l-3.8-3.8" stroke="currentColor" stroke-width="1.1"/></svg>',
    home: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 11.5L12 4l8.5 7.5" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M6 10v9h12v-9" fill="none" stroke="currentColor" stroke-width="1.4"/><rect x="10" y="14" width="4" height="5" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>',
    search: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M15 15l5 5" stroke="currentColor" stroke-width="1.7"/></svg>',
    shield: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l7 3v6c0 4-3 6.5-7 8-4-1.5-7-4-7-8V6z" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M8.5 12l2.4 2.4 4.6-4.8" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>',
    cloud: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 18a4 4 0 0 1 .3-8A5.5 5.5 0 0 1 17.4 9.5 3.8 3.8 0 0 1 17 18z" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>',
    game: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="7" width="19" height="10" rx="5" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M7 10v4M5 12h4M16 11.5h.01M18 13.5h.01" stroke="currentColor" stroke-width="1.6"/></svg>',
    settings: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3.2" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M18.4 5.6l-1.8 1.8M7.4 16.6l-1.8 1.8" stroke="currentColor" stroke-width="1.3"/></svg>',
    music: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18V6l10-2v12" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="6.5" cy="18" r="2.5" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="16.5" cy="16" r="2.5" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>',
    power: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v8" stroke="currentColor" stroke-width="1.6"/><path d="M7.5 6.5a7 7 0 1 0 9 0" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>'
  };
  var V5032_ICON_KEYS = Object.keys(V5032_ICONS);
  var V5032_PACKS = ['fluent', 'outline', 'filled'];

  function v5032IconMarkup(key, cls) {
    return '<span class="v5032-ico ' + (cls || '') + '">' + (V5032_ICONS[key] || V5032_ICONS.hub) + '</span>';
  }
  function v5032IconAudit() {
    return {
      build: VTESTER5032.version,
      icons: V5032_ICON_KEYS.length,
      pack: V5032.s.icon.pack,
      applied: Object.keys(V5032.s.icon.applied).length,
      selected: V5032.s.icon.selected
    };
  }
  function v5032Sprite() {
    return '<svg xmlns="http://www.w3.org/2000/svg" style="display:none">\n' +
      V5032_ICON_KEYS.map(function (k) {
        return '<symbol id="v5032-' + k + '" viewBox="0 0 24 24">' +
          String(V5032_ICONS[k]).replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '') + '</symbol>';
      }).join('\n') + '\n</svg>\n';
  }
  function v5032RenderIcons(body) {
    if (!body) return;
    var ic = V5032.s.icon;
    v5032Body(body, 'v5032-icons',
      v5032Head(v5032T('app_iconstudio'), v5032T('v5032_note_icon'), 'PACK 4.0') +
      '<div class="v5032-stats"><div><b>' + V5032_ICON_KEYS.length + '</b><span>' + v5032Esc(v5032T('v5032_icon_count')) + '</span></div>' +
      '<div><b>' + v5032Esc(ic.pack) + '</b><span>' + v5032Esc(v5032T('v5032_icon_pack')) + '</span></div>' +
      '<div><b>' + Object.keys(ic.applied).length + '</b><span>' + v5032Esc(v5032T('v5032_icon_applied')) + '</span></div></div>' +
      '<section class="v5032-card"><div class="v5032-chips">' + V5032_PACKS.map(function (p) {
        return '<button class="v5032-chip' + (ic.pack === p ? ' on' : '') + '" data-icon-pack="' + p + '">' + p + '</button>';
      }).join('') + '</div>' +
      '<div class="v5032-icon-grid">' + V5032_ICON_KEYS.map(function (k) {
        return '<button class="v5032-icon-cell' + (ic.selected === k ? ' on' : '') + '" data-icon-select="' + k + '">' +
          v5032IconMarkup(k, 'v5032-ico-' + (ic.pack || 'fluent')) + '<span>' + k + '</span></button>';
      }).join('') + '</div>' +
      '<div class="v5032-preview"><b>' + v5032Esc(v5032T('v5032_icon_preview')) + '</b>' +
      v5032IconMarkup(ic.selected, 'v5032-ico-xl') +
      '<div class="v5032-input"><button id="v5032IcApply">' + v5032Esc(v5032T('v5032_icon_apply')) + '</button>' +
      '<button id="v5032IcSprite">' + v5032Esc(v5032T('v5032_icon_sprite')) + '</button>' +
      '<button id="v5032IcExport">' + v5032Esc(v5032T('v5032_export')) + '</button></div></div></section>' +
      '<section class="v5032-card"><h3>' + v5032Esc(v5032T('v5032_history')) + '</h3>' +
      v5032Rows(ic.history) + '</section>');
    var packs = body.querySelectorAll ? body.querySelectorAll('[data-icon-pack]') : [];
    for (var i = 0; i < packs.length; i++) {
      packs[i].onclick = function () {
        if (!v5032Flag('iconTheme')) { v5032Toast(v5032T('v5032_off')); return; }
        ic.pack = this.getAttribute('data-icon-pack');
        v5032ApplyTheme(); v5032Save(); v5032RenderIcons(body);
      };
    }
    var cells = body.querySelectorAll ? body.querySelectorAll('[data-icon-select]') : [];
    for (var j = 0; j < cells.length; j++) {
      cells[j].onclick = function () {
        ic.selected = this.getAttribute('data-icon-select');
        v5032Save(); v5032RenderIcons(body);
      };
    }
    v5032Bind(body, '#v5032IcApply', function () {
      if (!v5032Flag('iconPack4')) { v5032Toast(v5032T('v5032_off')); return; }
      var target = ic.selected === 'hub' ? 'superhub5032' : ic.selected;
      ic.applied[target] = ic.pack + ':' + ic.selected;
      ic.history.unshift({ a: ic.selected, b: target, c: ic.pack });
      ic.history = ic.history.slice(0, 20);
      ic.appliedCount = Object.keys(ic.applied).length;
      v5032Save(); v5032Toast(v5032T('v5032_icon_applied_note'));
      v5032RenderIcons(body);
    });
    v5032Bind(body, '#v5032IcSprite', function () {
      if (!v5032Flag('iconExport')) { v5032Toast(v5032T('v5032_off')); return; }
      v5032Download(v5032Sprite(), 'icon-pack-4.0.svg');
      v5032Toast(v5032T('v5032_exported'));
    });
    v5032Export(body, '#v5032IcExport', v5032IconAudit, 'icons');
  }

  /* ============================================================
     4. Super Hub — modules, flags, live audit
     ============================================================ */
  var V5032_MODULES = [
    ['sandboxlab', 'v5032_card_sandbox'], ['focuslab', 'v5032_card_focus'],
    ['iconstudio', 'v5032_card_icon'], ['superhub5032', 'v5032_card_hub']
  ];
  function v5032FullAudit() {
    return {
      build: VTESTER5032.version,
      flags: { total: V5032_KEYS.length, enabled: v5032OnCount() },
      apps: VTESTER5032.types.slice(),
      registered: VTESTER5032.types.every(function (t) {
        return typeof V27 !== 'undefined' && V27.types.indexOf(t) >= 0;
      }),
      sandbox: { available: V5032.s.sandbox.available, sessions: V5032.s.sandbox.sessions.length },
      focus: { events: V5032.s.focus.history.length, ring: V5032.s.focus.ring },
      icon: { count: V5032_ICON_KEYS.length, pack: V5032.s.icon.pack, applied: Object.keys(V5032.s.icon.applied).length },
      hooks: {
        sandbox: typeof v5032SandboxProbe === 'function',
        focus: typeof v5032InstallFocusHooks === 'function',
        icon: typeof v5032RenderIcons === 'function',
        theme: v5032Flag('iconTheme')
      }
    };
  }
  function v5032RenderHub(body) {
    if (!body) return;
    var a = v5032FullAudit();
    var cards = V5032_MODULES.map(function (m) {
      return '<button class="v5032-tile" data-open-app="' + m[0] + '"><b>' + v5032Esc(v5032T(m[1])) +
        '</b><span>' + v5032Esc(v5032T(m[1] + '_d')) + '</span></button>';
    }).join('');
    var flagHtml = V5032_ORDER.map(function (grp) {
      return '<section><h3>' + v5032Esc(v5032T('v5032_group_' + grp)) + '</h3><div class="v5032-flags">' +
        V5032_GROUPS[grp].map(function (k) {
          return '<button class="v5032-chip' + (v5032Flag(k) ? ' on' : '') + '" data-flag="' + k + '">' +
            v5032Esc(v5032T('v5032_flag_' + k)) + '</button>';
        }).join('') + '</div></section>';
    }).join('');
    v5032Body(body, 'v5032-hub',
      v5032Head(v5032T('app_superhub5032'), v5032T('v5032_note_hub'), 'SUPER HUB') +
      '<div class="v5032-summary"><b>' + a.flags.enabled + '/' + a.flags.total + '</b><span>' +
      v5032Esc(v5032T('v5032_flags')) + '</span>' +
      '<button id="v5032AllOn">' + v5032Esc(v5032T('v5032_all_on')) + '</button>' +
      '<button id="v5032HubExport">' + v5032Esc(v5032T('v5032_export')) + '</button></div>' +
      '<div class="v5032-cards">' + cards + '</div><div class="v5032-flagwrap">' + flagHtml + '</div>' +
      '<section class="v5032-card"><h3>' + v5032Esc(v5032T('v5032_audit_title')) + '</h3>' +
      '<div class="v5032-audit"><div><span>' + v5032Esc(v5032T('v5032_build')) + '</span><b>' + a.build + '</b></div>' +
      '<div><span>' + v5032Esc(v5032T('v5032_registered')) + '</span><b>' + (a.registered ? 'OK' : 'ERR') + '</b></div>' +
      '<div><span>SANDBOX</span><b>' + (a.sandbox.available === null ? '-' : (a.sandbox.available ? 'OK' : 'NO')) + '</b></div>' +
      '<div><span>FOCUS</span><b>' + a.focus.events + '</b></div>' +
      '<div><span>ICONS</span><b>' + a.icon.count + '</b></div></div></section>' +
      '<p class="v5032-note">' + v5032Esc(v5032T('v5032_local_note')) + '</p>');
    var openers = body.querySelectorAll ? body.querySelectorAll('[data-open-app]') : [];
    for (var i = 0; i < openers.length; i++) {
      openers[i].onclick = function () { if (typeof AppWindows !== 'undefined') AppWindows.open(this.getAttribute('data-open-app')); };
    }
    var flagEls = body.querySelectorAll ? body.querySelectorAll('[data-flag]') : [];
    for (var j = 0; j < flagEls.length; j++) {
      flagEls[j].onclick = function () {
        var k = this.getAttribute('data-flag');
        v5032SetFlag(k, !v5032Flag(k));
        v5032RenderHub(body);
      };
    }
    v5032Bind(body, '#v5032AllOn', function () {
      V5032_KEYS.forEach(function (k) { V5032.s.flags[k] = true; });
      v5032Save(); v5032ApplyFocus(); v5032ApplyTheme(); v5032RenderHub(body);
    });
    v5032Export(body, '#v5032HubExport', v5032FullAudit, 'audit');
  }

  /* ============================================================
     Debugging API extension — 73 existing parameters preserved,
     8 new 5032 parameters appended to the same console.
     ============================================================ */
  var V5032_ARGS = [
    'sandboxLab', 'focusLab', 'iconStudio', 'superHub5032',
    'api5032', 'sandboxProbe', 'focusProbe', 'iconAudit'
  ];
  if (typeof C4_GROUPS !== 'undefined') {
    C4_GROUPS.super5032 = V5032_ARGS.slice();
    if (typeof C4_GROUP_LABEL !== 'undefined') C4_GROUP_LABEL.super5032 = 'c4_g_super5032';
  }
  if (typeof C4_ARGS !== 'undefined') {
    V5032_ARGS.forEach(function (a) { if (C4_ARGS.indexOf(a) < 0) C4_ARGS.push(a); });
  }
  function v5032Log(msg, kind) {
    if (typeof t4123Log === 'function') { try { t4123Log(msg, kind || 'ok'); } catch (e) {} }
  }
  var v5032ArgOld = typeof t4123RunArg === 'function' ? t4123RunArg : function () { return null; };
  t4123RunArg = function (cmd, value) {
    var c = String(cmd || '');
    var map = {
      sandboxLab: 'sandboxlab', focusLab: 'focuslab',
      iconStudio: 'iconstudio', superHub5032: 'superhub5032'
    };
    if (map[c]) {
      if (typeof AppWindows !== 'undefined') AppWindows.open(map[c]);
      v5032Log('5032: opened ' + map[c], 'ok');
      return;
    }
    if (c === 'api5032') {
      v5032Log('5032 audit: ' + JSON.stringify(v5032FullAudit()), 'ok');
      return;
    }
    if (c === 'sandboxProbe') {
      v5032Api('/api/local/run', { cmd: 'systeminfo' }, function (j) {
        v5032Log('sandbox probe: ' + (j && j.ok ? v5032T('v5032_sb_ready') : v5032T('v5032_failed')), j && j.ok ? 'ok' : 'err');
      });
      return;
    }
    if (c === 'focusProbe') {
      v5032TrackFocus('api', 'focusProbe');
      v5032Log('focus events: ' + V5032.s.focus.history.length, 'ok');
      return;
    }
    if (c === 'iconAudit') {
      v5032Log('icon pack 4.0: ' + JSON.stringify(v5032IconAudit()), 'ok');
      return;
    }
    return v5032ArgOld.call(this, cmd, value);
  };

  /* ============================================================
     Registration — non-invasive wrappers
     ============================================================ */
  var V5032_PAGES = [
    ['sandboxlab', 'set_sandboxlab', V5032_ICONS.sandbox],
    ['focuslab', 'set_focuslab', V5032_ICONS.focus],
    ['iconstudio', 'set_iconstudio', V5032_ICONS.icons],
    ['superhub5032', 'set_superhub5032', V5032_ICONS.hub]
  ];
  var V5032_RENDER = {
    sandboxlab: v5032RenderSandbox, focuslab: v5032RenderFocus,
    iconstudio: v5032RenderIcons, superhub5032: v5032RenderHub
  };
  if (typeof AppWindows !== 'undefined') {
    var v5032RenderOld = AppWindows._renderContent;
    AppWindows._renderContent = function (win, type, opts) {
      var body = win && win.querySelector ? win.querySelector('.win-body') : null;
      if (V5032_RENDER[type]) return V5032_RENDER[type](body);
      return v5032RenderOld.call(this, win, type, opts);
    };
    var v5032TitleOld = AppWindows._defaultTitle;
    AppWindows._defaultTitle = function (type) {
      var page = V5032_PAGES.filter(function (p) { return p[0] === type; })[0];
      if (page) return v5032T('app_' + type);
      return v5032TitleOld.call(this, type);
    };
    var v5032IconOld = AppWindows._defaultIcon;
    AppWindows._defaultIcon = function (type) {
      var applied = V5032.s.icon.applied[type];
      if (applied && v5032Flag('iconPack4')) {
        var name = String(applied).split(':').pop();
        if (V5032_ICONS[name]) return V5032_ICONS[name];
      }
      var page = V5032_PAGES.filter(function (p) { return p[0] === type; })[0];
      if (page) return page[2];
      return v5032IconOld.call(this, type);
    };
  }
  if (typeof V27 !== 'undefined') V27.types = V27.types.concat(VTESTER5032.types);
  if (typeof V231_CATS !== 'undefined') {
    V5032_PAGES.forEach(function (p) { V231_CATS[p[0]] = p[0] === 'iconstudio' ? 'media' : 'system'; });
  }
  if (typeof V34B2_PAGES !== 'undefined') {
    V5032_PAGES.forEach(function (p, i) { V34B2_PAGES.splice(1 + i, 0, p); });
  }
  var v5032BuildOld = v34b2BuildPage;
  v34b2BuildPage = function (body, page) {
    var found = V5032_PAGES.filter(function (p) { return p[0] === page; })[0];
    if (found && typeof v34b2Group === 'function') {
      var h = {}; V34B2.handlers = h;
      h[page] = function () { if (typeof AppWindows !== 'undefined') AppWindows.open(page); };
      return [v34b2Group(v5032T(found[1]), [v34b2Link(page, v5032T('app_' + page), v5032T('v5032_link_' + page))])];
    }
    return v5032BuildOld.call(this, body, page);
  };
  var v5032ChecksOld = v34bChecks;
  v34bChecks = function () {
    var a = v5032FullAudit();
    return v5032ChecksOld().concat([
      ['v5032_diag_flags', a.flags.total === 14 && a.flags.enabled === 14],
      ['v5032_diag_apps', a.registered],
      ['v5032_diag_sandbox', a.hooks.sandbox],
      ['v5032_diag_focus', a.hooks.focus],
      ['v5032_diag_icon', a.hooks.icon && a.icon.count === 12],
      ['v5032_diag_theme', a.hooks.theme]
    ]);
  };
  var v5032CmdsOld = v27Commands;
  v27Commands = function () {
    return v5032CmdsOld().concat(VTESTER5032.types.map(function (t) {
      return { id: 'app:' + t, group: 'apps', label: v5032T('app_' + t), mark: '66' };
    }));
  };
  document.addEventListener('langchange', function () {
    $$('.app-window').forEach(function (win) {
      var t = win.dataset.type;
      if (V5032_RENDER[t]) AppWindows._renderContent(win, t);
    });
  });

  v5032Load();
  v5032ApplyFocus();
  v5032ApplyTheme();
  v5032InstallFocusHooks();
  window.__simulator5032 = {
    version: VTESTER5032.version,
    flags: { all: V5032_KEYS.slice(), is: v5032Flag, set: v5032SetFlag, count: v5032OnCount },
    audit: v5032FullAudit,
    api: v5032Api,
    icons: V5032_ICON_KEYS.slice(),
    iconAudit: v5032IconAudit,
    sprite: v5032Sprite,
    wsb: v5032WsbXml,
    probe: v5032SandboxProbe,
    focus: { track: v5032TrackFocus, apply: v5032ApplyFocus },
    export: v5032Download,
    render: V5032_RENDER,
    state: V5032
  };
