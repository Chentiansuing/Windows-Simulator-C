  /* ============================================================
     Windows Simulator Tester 26310.4123
     Connectivity / UI / Performance / Debugging API — mega update
     ============================================================ */
  var VTESTER4123 = {
    version: '36.0.26310.4123',
    types: ['connectionhub', 'perfcenter', 'debugapi'],
    key: 'win11_tester4123_state',
    launched: false,
    apiLog: [],
    apiHistory: [],
    histPos: -1,
    watchTimer: null,
    watchExpr: '',
    net: { devices: {}, localhost: null, checkedAt: 0 },
    perf: { fps: 0, frames: 0, last: 0, heap: 0, nodes: 0, longTasks: 0,
            running: false, timer: null, raf: 0, samples: [], obs: null }
  };
  VTESTER4123.s = {
    theme: 'auto', contrast: false, compact: false, aero: true, animate: true,
    optimize: true, logLevel: 'info', port: '8765', watch: []
  };
  try {
    var _s4123 = JSON.parse(localStorage.getItem(VTESTER4123.key) || '{}');
    if (_s4123 && typeof _s4123 === 'object') {
      Object.keys(VTESTER4123.s).forEach(function (k) {
        if (typeof _s4123[k] !== 'undefined') VTESTER4123.s[k] = _s4123[k];
      });
    }
  } catch (e) {}
  function t4123Save() {
    try { localStorage.setItem(VTESTER4123.key, JSON.stringify(VTESTER4123.s)); } catch (e) {}
  }
  function t4123T(k, arg) {
    var v = _t(k) || k;
    return arg == null ? v : String(v).replace('{n}', String(arg));
  }
  function t4123Esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  /* 26310.6012 security fix: watch expressions are arithmetic only, never JavaScript.
   * Supports numbers, + - * / %, parentheses and the constants pi/e. */
  function t4123SafeEval(src) {
    var raw = String(src == null ? '' : src).trim();
    if (!raw || raw.length > 120) throw new Error('empty or too long');
    var compact = raw.replace(/\s+/g, '');
    var tokens = compact.match(/^(?:\d+(?:\.\d+)?|pi|e|[+\-*/%()])+$/) ? compact.match(/\d+(?:\.\d+)?|pi|e|[+\-*/%()]/g) : null;
    if (!tokens) throw new Error('only arithmetic expressions are allowed');
    var i = 0;
    function peek() { return tokens[i]; }
    function factor() {
      var t = peek();
      if (t === '-') { i++; return -factor(); }
      if (t === '+') { i++; return factor(); }
      if (t === '(') { i++; var v = expr(); if (peek() !== ')') throw new Error('missing )'); i++; return v; }
      if (t === 'pi') { i++; return Math.PI; }
      if (t === 'e') { i++; return Math.E; }
      if (t && /^\d/.test(t)) { i++; return Number(t); }
      throw new Error('invalid token: ' + t);
    }
    function term() {
      var v = factor();
      while (peek() === '*' || peek() === '/' || peek() === '%') {
        var op = peek(); i++; var r = factor();
        if (op === '*') v *= r;
        else if (op === '/') { if (r === 0) throw new Error('division by zero'); v /= r; }
        else { if (r === 0) throw new Error('division by zero'); v %= r; }
      }
      return v;
    }
    function expr() {
      var v = term();
      while (peek() === '+' || peek() === '-') { var op = peek(); i++; v = op === '+' ? v + term() : v - term(); }
      return v;
    }
    var out = expr();
    if (i !== tokens.length || !isFinite(out)) throw new Error('invalid expression');
    return out;
  }
  function t4123Download(data, name, type) {
    try {
      var url = URL.createObjectURL(new Blob([data], { type: type || 'application/octet-stream' }));
      var a = document.createElement('a'); a.href = url; a.download = name;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
    } catch (e) {}
  }
  function t4123Head(title, sub, extra) {
    return '<div class="v29-head"><div><h2>' + t4123Esc(title) + '</h2><p>' + t4123Esc(sub) + '</p></div>' + (extra || '') + '</div>';
  }
  function t4123Stat(label, value, cls) {
    return '<div class="v4123-stat' + (cls ? ' ' + cls : '') + '"><b>' + t4123Esc(value) + '</b><span>' + t4123Esc(label) + '</span></div>';
  }
  function t4123Log(msg, level) {
    level = level || 'info';
    var rank = { debug: 0, info: 1, ok: 1, warn: 2, err: 3 };
    var cur = { debug: 0, info: 1, warn: 2, error: 3 }[VTESTER4123.s.logLevel];
    if (typeof cur !== 'number') cur = 1;
    if ((rank[level] || 1) < cur) return;
    VTESTER4123.apiLog.unshift({ t: new Date().toLocaleTimeString(), m: String(msg), l: level });
    VTESTER4123.apiLog = VTESTER4123.apiLog.slice(0, 200);
    var box = document.querySelector('#c4Console');
    if (box) t4123WriteConsole(box);
  }
  function t4123WriteConsole(box) {
    if (!box) return;
    box.innerHTML = VTESTER4123.apiLog.map(function (l) {
      return '<div class="c4-' + t4123Esc(l.l) + '"><span>' + t4123Esc(l.t) + '</span>' + t4123Esc(l.m) + '</div>';
    }).join('') || '<div class="c4-info">' + t4123Esc(t4123T('c4_console_empty')) + '</div>';
    box.scrollTop = box.scrollHeight;
  }

  /* ---------- rAF 调度与 DOM 查询缓存（真实性能优化） ---------- */
  var _c4Queue = {};
  function t4123Schedule(key, fn) {
    if (!VTESTER4123.s.optimize) { fn(); return; }
    if (_c4Queue[key]) return;
    _c4Queue[key] = true;
    requestAnimationFrame(function () {
      delete _c4Queue[key];
      try { fn(); } catch (e) { t4123Log('schedule: ' + e.message, 'err'); }
    });
  }
  var _c4Cache = {};
  function t4123Cached(key, factory) {
    if (!VTESTER4123.s.optimize) return factory();
    if (Object.prototype.hasOwnProperty.call(_c4Cache, key)) return _c4Cache[key];
    var v = factory(); _c4Cache[key] = v; return v;
  }
  function t4123ClearCache() {
    var n = Object.keys(_c4Cache).length;
    _c4Cache = {};
    t4123Log('clearCache: ' + n + ' entries released', 'ok');
  }
  document.addEventListener('langchange', function () { _c4Cache = {}; });

  /* ============================================================
     1. 连接中心 — 网络 / localhost / USB / 蓝牙 / 媒体 / 串行
     ============================================================ */
  function t4123NetInfo() {
    var c = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    VTESTER4123.net.online = navigator.onLine !== false;
    VTESTER4123.net.type = c && c.effectiveType ? c.effectiveType : 'unknown';
    VTESTER4123.net.downlink = c && c.downlink != null ? c.downlink + ' Mb/s' : 'n/a';
    VTESTER4123.net.rtt = c && c.rtt != null ? c.rtt + ' ms' : 'n/a';
    return VTESTER4123.net;
  }
  function t4123ProbeLocalhost(port, cb) {
    var t0 = (window.performance && performance.now()) || Date.now();
    var done = false;
    var timer = setTimeout(function () { finish(false, 'timeout'); }, 1800);
    function now() { return ((window.performance && performance.now()) || Date.now()) - t0; }
    function finish(ok, err) {
      if (done) return; done = true; clearTimeout(timer);
      cb({ ok: ok, ms: Math.round(now()), error: err || '' });
    }
    try {
      fetch('http://localhost:' + port + '/', { mode: 'no-cors', cache: 'no-store' })
        .then(function () { finish(true); })
        .catch(function (e) { finish(false, e && e.message || 'unreachable'); });
    } catch (e) { finish(false, e && e.message || 'unavailable'); }
  }
  function t4123Devices() {
    var out = { usb: [], bt: [], media: [], serial: [], cd: [] };
    var jobs = [];
    function push(name, fn) {
      jobs.push(Promise.resolve().then(fn).then(function (r) { out[name] = r || []; })
        .catch(function (e) { out[name] = [{ name: 'ERROR', detail: String(e && e.message || e) }]; }));
    }
    push('usb', function () {
      if (!navigator.usb || !navigator.usb.getDevices) return [{ name: 'N/A', detail: t4123T('c4_webusb_na') }];
      return navigator.usb.getDevices().then(function (ds) {
        return ds.length ? ds.map(function (d) {
          return { name: d.productName || 'USB device', detail: 'vid ' + d.vendorId + ' · pid ' + d.productId };
        }) : [{ name: t4123T('c4_none'), detail: t4123T('c4_usb_hint') }];
      });
    });
    push('bt', function () {
      if (!navigator.bluetooth || !navigator.bluetooth.getDevices) return [{ name: 'N/A', detail: t4123T('c4_webbt_na') }];
      return navigator.bluetooth.getDevices().then(function (ds) {
        return ds.length ? ds.map(function (d) {
          return { name: d.name || 'Bluetooth device', detail: 'id ' + (d.id || 'n/a') };
        }) : [{ name: t4123T('c4_none'), detail: t4123T('c4_bt_hint') }];
      });
    });
    push('media', function () {
      if (!navigator.mediaDevices || !navigator.mediaDevices.enumerateDevices) return [{ name: 'N/A', detail: t4123T('c4_media_na') }];
      return navigator.mediaDevices.enumerateDevices().then(function (ds) {
        return ds.map(function (d) {
          return { name: d.label || (d.kind || 'device'), detail: (d.kind || '?') + (d.deviceId ? ' · ' + String(d.deviceId).slice(0, 12) : '') };
        });
      });
    });
    push('serial', function () {
      if (!navigator.serial || !navigator.serial.getDevices) return [{ name: 'N/A', detail: t4123T('c4_serial_na') }];
      return navigator.serial.getDevices().then(function (ds) {
        return ds.length ? ds.map(function (d) {
          return { name: d.productName || 'Serial device', detail: 'usb ' + (d.usbVendorId || '?') + ':' + (d.usbProductId || '?') };
        }) : [{ name: t4123T('c4_none'), detail: t4123T('c4_serial_hint') }];
      });
    });
    out.cd = [{ name: t4123T('c4_cd_title'), detail: t4123T('c4_cd_hint') }];
    return Promise.all(jobs).then(function () {
      VTESTER4123.net.devices = out;
      VTESTER4123.net.checkedAt = Date.now();
      return out;
    });
  }
  function t4123DeviceRows(list) {
    if (!list || !list.length) return '<div class="v4123-empty">' + t4123Esc(t4123T('c4_none')) + '</div>';
    return list.map(function (d) {
      return '<div class="v4123-row"><span class="v4123-dot"></span><div><b>' + t4123Esc(d.name) +
        '</b><small>' + t4123Esc(d.detail || '') + '</small></div></div>';
    }).join('');
  }
  function t4123RenderConnection(body) {
    if (!body) return;
    body.className = 'v29-app v4123-app';
    var net = t4123NetInfo();
    var devs = VTESTER4123.net.devices;
    var lh = VTESTER4123.net.localhost;
    body.innerHTML = t4123Head(t4123T('c4_app_conn'), t4123T('c4_conn_sub'),
      '<span class="v4123-chip chip-blue">CONNECTIVITY</span>') +
      '<div class="v4123-statbar">' +
        t4123Stat(t4123T('c4_network'), net.online ? t4123T('c4_online') : t4123T('c4_offline'), net.online ? 'good' : 'bad') +
        t4123Stat(t4123T('c4_effective_type'), net.type) +
        t4123Stat(t4123T('c4_downlink'), net.downlink) +
        t4123Stat(t4123T('c4_rtt'), net.rtt) +
        t4123Stat(t4123T('c4_port'), VTESTER4123.s.port) +
      '</div>' +
      '<div class="v4123-tools"><button id="c4Refresh" class="primary">' + t4123Esc(t4123T('c4_refresh')) + '</button>' +
        '<button id="c4Diag">' + t4123Esc(t4123T('c4_diag')) + '</button>' +
        '<button id="c4Copy">' + t4123Esc(t4123T('c4_copy')) + '</button>' +
        '<button id="c4OpenApi">' + t4123Esc(t4123T('c4_open_api')) + '</button>' +
        '<input id="c4Port" type="text" value="' + t4123Esc(VTESTER4123.s.port) + '" placeholder="' + t4123Esc(t4123T('c4_port_ph')) + '">' +
        '<button id="c4SetPort">' + t4123Esc(t4123T('c4_set_port')) + '</button></div>' +
      '<div id="c4Local" class="v4123-note">' + (lh
        ? t4123Esc(t4123T('c4_local_result')) + ': ' + (lh.ok ? t4123T('c4_ok') : t4123T('c4_fail')) + ' · ' + lh.ms + ' ms' + (lh.error ? ' · ' + t4123Esc(lh.error) : '')
        : t4123Esc(t4123T('c4_local_hint'))) + '</div>' +
      '<div class="v4123-grid4">' +
        '<section class="v4123-panel"><h3>USB</h3>' + t4123DeviceRows(devs.usb) + '</section>' +
        '<section class="v4123-panel"><h3>' + t4123Esc(t4123T('c4_bt')) + '</h3>' + t4123DeviceRows(devs.bt) + '</section>' +
        '<section class="v4123-panel"><h3>' + t4123Esc(t4123T('c4_media')) + '</h3>' + t4123DeviceRows(devs.media) + '</section>' +
        '<section class="v4123-panel"><h3>' + t4123Esc(t4123T('c4_serial')) + '</h3>' + t4123DeviceRows(devs.serial) + '</section>' +
      '</div>' +
      '<section class="v4123-panel wide"><h3>' + t4123Esc(t4123T('c4_cd_title')) + '</h3>' + t4123DeviceRows(devs.cd) +
        '<div class="v4123-tools"><label class="v4123-btn">' + t4123Esc(t4123T('c4_cd_pick')) +
        '<input id="c4CdInput" type="file" multiple hidden></label></div>' +
        '<div id="c4CdList" class="v4123-rowlist"></div></section>' +
      '<div id="c4Report" class="v4123-result"></div>' +
      '<div class="v4123-note">' + t4123Esc(t4123T('c4_privacy_note')) + '</div>';

    function refresh() {
      t4123Devices().then(function () { t4123RenderConnection(body); });
      t4123ProbeLocalhost(VTESTER4123.s.port, function (r) {
        VTESTER4123.net.localhost = r;
        var el = body.querySelector('#c4Local');
        if (el) el.textContent = t4123T('c4_local_result') + ': ' + (r.ok ? t4123T('c4_ok') : t4123T('c4_fail')) +
          ' · ' + r.ms + ' ms' + (r.error ? ' · ' + r.error : '');
      });
    }
    body.querySelector('#c4Refresh').onclick = function () { refresh(); };
    body.querySelector('#c4Diag').onclick = function () {
      t4123ConnectionReport().then(function (text) {
        var el = body.querySelector('#c4Report');
        if (el) { el.className = 'v4123-result good'; el.textContent = text; }
        t4123Log('connectionReport: ok', 'ok');
      });
    };
    body.querySelector('#c4Copy').onclick = function () {
      t4123ConnectionReport().then(function (text) {
        try { navigator.clipboard.writeText(text); t4123Log('copy: report copied', 'ok'); }
        catch (e) { t4123Log('copy: clipboard unavailable', 'warn'); }
      });
    };
    body.querySelector('#c4OpenApi').onclick = function () { AppWindows.open('debugapi'); };
    function applyPort() {
      var v = (body.querySelector('#c4Port').value || '').trim();
      if (v && /^\d+$/.test(v)) {
        VTESTER4123.s.port = v; t4123Save();
        t4123Log('setPort: ' + v, 'ok'); refresh();
      } else t4123Log('setPort: invalid port', 'err');
    }
    body.querySelector('#c4SetPort').onclick = applyPort;
    body.querySelector('#c4Port').onkeydown = function (e) { if (e.key === 'Enter') applyPort(); };
    var cd = body.querySelector('#c4CdInput');
    if (cd) cd.onchange = function () {
      var list = Array.prototype.slice.call(cd.files || []);
      var box = body.querySelector('#c4CdList');
      if (box) box.innerHTML = list.map(function (f) {
        return '<div class="v4123-row"><span class="v4123-dot"></span><div><b>' + t4123Esc(f.name) +
          '</b><small>' + f.size + ' B · ' + t4123Esc(f.type || 'file') + '</small></div></div>';
      }).join('') || t4123Esc(t4123T('c4_none'));
      t4123Log('cdList: ' + list.length + ' files', 'ok');
    };
    if (!VTESTER4123.net.checkedAt) refresh();
  }
  function t4123ConnectionReport() {
    var net = t4123NetInfo();
    return t4123Devices().then(function (devs) {
      return new Promise(function (resolve) {
        t4123ProbeLocalhost(VTESTER4123.s.port, function (lh) {
          VTESTER4123.net.localhost = lh;
          var lines = [
            'SimFliter Tester 26310.4123 — connection report',
            'time: ' + new Date().toISOString(),
            'online: ' + net.online + ' · type: ' + net.type + ' · downlink: ' + net.downlink + ' · rtt: ' + net.rtt,
            'localhost:' + VTESTER4123.s.port + ': ' + (lh.ok ? 'OK' : 'FAIL') + ' (' + lh.ms + ' ms)' + (lh.error ? ' ' + lh.error : ''),
            'usb: ' + devs.usb.length + ' · bluetooth: ' + devs.bt.length + ' · media: ' + devs.media.length + ' · serial: ' + devs.serial.length
          ];
          Object.keys(devs).forEach(function (k) {
            devs[k].forEach(function (d) { lines.push('  [' + k + '] ' + d.name + ' — ' + (d.detail || '')); });
          });
          resolve(lines.join('\n'));
        });
      });
    });
  }

  /* ============================================================
     2. UI 升级层 — 主题 / 密度 / 亚克力 / 动效 / 窗口排列
     ============================================================ */
  function t4123ApplyUi() {
    var b = document.body;
    if (!b) return;
    b.classList.add('v4123-ui');
    b.classList.toggle('v4123-contrast', !!VTESTER4123.s.contrast);
    b.classList.toggle('v4123-compact', !!VTESTER4123.s.compact);
    b.classList.toggle('v4123-noaero', !VTESTER4123.s.aero);
    b.classList.toggle('v4123-noanimate', !VTESTER4123.s.animate);
    b.classList.toggle('v4123-optimized', !!VTESTER4123.s.optimize);
  }
  function t4123SetTheme(mode) {
    if (mode === 'contrast') {
      VTESTER4123.s.contrast = !VTESTER4123.s.contrast;
      t4123Save(); t4123ApplyUi();
      t4123Log('themeContrast: ' + VTESTER4123.s.contrast, 'ok');
      return;
    }
    VTESTER4123.s.theme = mode; t4123Save();
    AppWindows.open('settings');
    setTimeout(function () {
      var btn = document.querySelector('[data-theme-mode="' + mode + '"]');
      if (btn) btn.click();
      else document.body.dataset.theme = mode;
      t4123ApplyUi();
      t4123Log('theme: ' + mode, 'ok');
    }, 140);
  }
  function t4123VisibleWindows() {
    return Array.prototype.slice.call(document.querySelectorAll('.app-window')).filter(function (w) {
      return w.style.display !== 'none';
    });
  }
  function t4123WindowCascade() {
    var wins = t4123VisibleWindows();
    wins.forEach(function (w, i) {
      w.style.left = (36 + i * 26) + 'px';
      w.style.top = (24 + i * 22) + 'px';
      w.style.width = 'min(680px, calc(100vw - 80px))';
      w.style.height = 'min(460px, calc(100vh - 90px))';
    });
    t4123Log('windowCascade: ' + wins.length + ' windows', 'ok');
  }
  function t4123WindowTile() {
    var wins = t4123VisibleWindows().slice(0, 2);
    var W = Math.floor(window.innerWidth / Math.max(1, wins.length));
    var H = Math.max(260, window.innerHeight - 56);
    wins.forEach(function (w, i) {
      w.style.left = (i * W) + 'px'; w.style.top = '0px';
      w.style.width = W + 'px'; w.style.height = H + 'px';
    });
    t4123Log('windowTile: ' + wins.length + ' windows', 'ok');
  }
  function t4123ToggleTaskbar() {
    document.body.classList.toggle('v4123-hidetaskbar');
    t4123Log('taskbarToggle: ' + (document.body.classList.contains('v4123-hidetaskbar') ? 'hidden' : 'visible'), 'ok');
  }

  /* ============================================================
     3. 性能中心 — 真实采样 + 优化开关 + 基准测试
     ============================================================ */
  function t4123StartPerf() {
    var P = VTESTER4123.perf;
    if (P.running) return;
    P.running = true; P.last = (window.performance && performance.now()) || Date.now();
    try {
      P.obs = new PerformanceObserver(function (list) { P.longTasks += list.getEntries().length; });
      P.obs.observe({ entryTypes: ['longtask'] });
    } catch (e) {}
    var loop = function (now) {
      if (!P.running) return;
      P.frames++;
      if (now - P.last >= 500) {
        P.fps = Math.round(P.frames * 1000 / (now - P.last));
        P.frames = 0; P.last = now;
        P.nodes = document.getElementsByTagName('*').length;
        P.heap = window.performance && performance.memory
          ? Math.round(performance.memory.usedJSHeapSize / 1048576 * 10) / 10 : 0;
        P.samples.push({ fps: P.fps, heap: P.heap, nodes: P.nodes, at: Date.now() });
        P.samples = P.samples.slice(-120);
        t4123RenderPerfLive(null);
      }
      P.raf = requestAnimationFrame(loop);
    };
    P.raf = requestAnimationFrame(loop);
    P.timer = setInterval(function () { t4123RenderPerfLive(null); }, 1500);
    t4123Log('perfStart: sampling at 500 ms', 'ok');
  }
  function t4123StopPerf() {
    var P = VTESTER4123.perf;
    if (!P.running) return;
    P.running = false;
    if (P.raf) cancelAnimationFrame(P.raf);
    if (P.timer) clearInterval(P.timer);
    if (P.obs) { try { P.obs.disconnect(); } catch (e) {} P.obs = null; }
    t4123Log('perfStop: stopped', 'ok');
  }
  function t4123Benchmark() {
    var t0 = (window.performance && performance.now()) || Date.now(), n = 0, el;
    for (var i = 0; i < 3000; i++) { el = document.querySelector('.v29-app'); if (el) n++; }
    var direct = ((window.performance && performance.now()) || Date.now()) - t0;
    _c4Cache = {};
    var t1 = (window.performance && performance.now()) || Date.now(), n2 = 0;
    for (var j = 0; j < 3000; j++) {
      var c = t4123Cached('bench', function () { return document.querySelector('.v29-app'); });
      if (c) n2++;
    }
    var cached = ((window.performance && performance.now()) || Date.now()) - t1;
    return { direct: direct.toFixed(2), cached: cached.toFixed(2), gain: (direct / Math.max(cached, 0.01)).toFixed(2), hits: n + '/' + n2 };
  }
  function t4123PerfReport() {
    var P = VTESTER4123.perf;
    var avg = P.samples.length ? Math.round(P.samples.reduce(function (a, s) { return a + s.fps; }, 0) / P.samples.length) : 0;
    return [
      'Tester 26310.4123 — performance report',
      'time: ' + new Date().toISOString(),
      'fps now/avg: ' + P.fps + ' / ' + avg,
      'js heap: ' + P.heap + ' MB · dom nodes: ' + P.nodes,
      'long tasks: ' + P.longTasks + ' · samples: ' + P.samples.length,
      'rAF scheduler: ' + (VTESTER4123.s.optimize ? 'ON' : 'OFF') + ' · dom cache: ' + Object.keys(_c4Cache).length + ' entries'
    ].join('\n');
  }
  function t4123RenderPerfLive(scope) {
    var boxes = scope ? [scope] : Array.prototype.slice.call(document.querySelectorAll('.v4123-live'));
    var P = VTESTER4123.perf;
    boxes.forEach(function (box) {
      if (!box) return;
      box.innerHTML = t4123Stat(t4123T('c4_fps'), String(P.fps)) +
        t4123Stat(t4123T('c4_heap'), P.heap + ' MB') +
        t4123Stat(t4123T('c4_dom'), String(P.nodes)) +
        t4123Stat(t4123T('c4_longtask'), String(P.longTasks));
    });
  }
  function t4123RenderPerf(body) {
    if (!body) return;
    body.className = 'v29-app v4123-app';
    body.innerHTML = t4123Head(t4123T('c4_app_perf'), t4123T('c4_perf_sub'),
      '<span class="v4123-chip chip-green">PERFORMANCE</span>') +
      '<div class="v4123-statbar live v4123-live"></div>' +
      '<div class="v4123-tools">' +
        '<button id="c4PerfToggle" class="primary">' + (VTESTER4123.perf.running ? t4123T('c4_perf_stop') : t4123T('c4_perf_start')) + '</button>' +
        '<button id="c4PerfReport">' + t4123T('c4_report') + '</button>' +
        '<button id="c4Bench">' + t4123T('c4_benchmark') + '</button>' +
        '<button id="c4OptToggle">' + t4123T('c4_optimize') + ': ' + (VTESTER4123.s.optimize ? 'ON' : 'OFF') + '</button>' +
        '<button id="c4CacheClear">' + t4123T('c4_clear_cache') + '</button>' +
      '</div>' +
      '<div id="c4BenchOut" class="v4123-result"></div>' +
      '<div class="v4123-panel wide"><h3>' + t4123T('c4_opt_title') + '</h3>' +
        '<div class="v4123-opts">' +
          '<label><input type="checkbox" id="c4Opt"' + (VTESTER4123.s.optimize ? ' checked' : '') + '> ' + t4123T('c4_opt_desc') + '</label>' +
          '<label><input type="checkbox" id="c4Animate"' + (VTESTER4123.s.animate ? ' checked' : '') + '> ' + t4123T('c4_anim_desc') + '</label>' +
          '<label><input type="checkbox" id="c4Compact"' + (VTESTER4123.s.compact ? ' checked' : '') + '> ' + t4123T('c4_compact_desc') + '</label>' +
          '<label><input type="checkbox" id="c4Aero"' + (VTESTER4123.s.aero ? ' checked' : '') + '> ' + t4123T('c4_aero_desc') + '</label>' +
        '</div></div>' +
      '<div class="v4123-note">' + t4123T('c4_perf_note') + '</div>';
    t4123RenderPerfLive(body.querySelector('.v4123-live'));
    body.querySelector('#c4PerfToggle').onclick = function () {
      if (VTESTER4123.perf.running) t4123StopPerf(); else t4123StartPerf();
      t4123RenderPerf(body);
    };
    body.querySelector('#c4PerfReport').onclick = function () {
      t4123Log('perfReport:\n' + t4123PerfReport(), 'ok');
      AppWindows.open('debugapi');
    };
    body.querySelector('#c4Bench').onclick = function () {
      var r = t4123Benchmark();
      var el = body.querySelector('#c4BenchOut');
      if (el) {
        el.className = 'v4123-result good';
        el.textContent = t4123T('c4_bench_result') + ': direct ' + r.direct + ' ms · cached ' + r.cached +
          ' ms · ' + r.gain + 'x · ' + r.hits;
      }
      t4123Log('benchmark: ' + r.gain + 'x gain', 'ok');
    };
    body.querySelector('#c4OptToggle').onclick = function () {
      VTESTER4123.s.optimize = !VTESTER4123.s.optimize;
      t4123Save(); t4123ApplyUi(); t4123RenderPerf(body);
      t4123Log('perfOptimize: ' + VTESTER4123.s.optimize, 'ok');
    };
    body.querySelector('#c4CacheClear').onclick = function () { t4123ClearCache(); };
    [['c4Opt', 'optimize'], ['c4Animate', 'animate'], ['c4Compact', 'compact'], ['c4Aero', 'aero']].forEach(function (p) {
      var el = body.querySelector('#' + p[0]);
      el.onchange = function () {
        VTESTER4123.s[p[1]] = el.checked; t4123Save(); t4123ApplyUi();
        t4123Log(p[1] + ': ' + el.checked, 'ok');
      };
    });
  }

  /* ============================================================
     4. Debugging API 特大更新 — 61 参数 + 交互终端
     ============================================================ */
  var C4_LEGACY = [
    'changeUI', 'clickON', 'newFile', 'LocalhostStarting', 'ChangeLocalhost',
    'disconnectLocalhost', 'base64Test', 'merge', 'editionChange', 'ver',
    'openGithub', 'base64', 'testbuild', 'mergeNewestFile', 'buildmulti'
  ];
  var C4_GROUPS = {
    connection: ['netstat', 'pingLocal', 'scanPorts', 'usbList', 'cdList', 'btList',
      'mediaDevices', 'serialList', 'connectionReport', 'setPort', 'disconnectAll'],
    ui: ['themeLight', 'themeDark', 'themeContrast', 'uiCompact', 'uiAero', 'uiAnimate',
      'uiReset', 'windowCascade', 'windowTile', 'taskbarToggle'],
    performance: ['perfStart', 'perfStop', 'perfReport', 'perfOptimize', 'clearCache',
      'longTasks', 'benchmark'],
    debug: ['apiHelp', 'apiList', 'apiHistory', 'apiClear', 'apiExport', 'apiImport',
      'dumpState', 'dumpWindows', 'logLevel', 'watchAdd', 'watchClear'],
    file: ['fileInfo', 'fileHash', 'fileExport'],
    build: ['buildInfo', 'checkAll', 'localeCheck', 'openApi']
  };
  var C4_ARGS = C4_LEGACY.slice();
  Object.keys(C4_GROUPS).forEach(function (g) { C4_ARGS = C4_ARGS.concat(C4_GROUPS[g]); });
  var C4_GROUP_LABEL = {
    connection: 'c4_g_connection', ui: 'c4_g_ui', performance: 'c4_g_perf',
    debug: 'c4_g_debug', file: 'c4_g_file', build: 'c4_g_build', legacy: 'c4_g_legacy'
  };
  function t4123ArgValue(raw) {
    var parts = String(raw || '').trim().split(/\s+/);
    return { cmd: parts[0] || '', value: parts.slice(1).join(' ') };
  }
  function t4123ArgList() {
    return '<div class="v4123-arggroups">' + Object.keys(C4_GROUPS).map(function (g) {
      return '<div class="v4123-arggroup"><h4>' + t4123Esc(t4123T(C4_GROUP_LABEL[g])) + '</h4><div class="v4123-argrows">' +
        C4_GROUPS[g].map(function (a) {
          return '<button data-cmd="' + a + '">' + a + '</button>';
        }).join('') + '</div></div>';
    }).join('') + '<div class="v4123-arggroup"><h4>' + t4123Esc(t4123T(C4_GROUP_LABEL.legacy)) + '</h4><div class="v4123-argrows">' +
      C4_LEGACY.map(function (a) { return '<button data-cmd="' + a + '">' + a + '</button>'; }).join('') +
      '</div></div></div>';
  }
  function t4123RenderApi(body) {
    if (!body) return;
    body.className = 'v29-app v4123-app';
    body.innerHTML = t4123Head(t4123T('c4_app_api'), t4123T('c4_api_sub', C4_ARGS.length),
      '<span class="v4123-chip chip-pink">DEBUG API ' + C4_ARGS.length + '</span>') +
      '<div class="v4123-term">' +
        '<div class="v4123-termline"><span>&gt;</span><input id="c4Cmd" type="text" autocomplete="off" placeholder="' +
          t4123Esc(t4123T('c4_cmd_ph')) + '"><button id="c4Run" class="primary">' + t4123Esc(t4123T('c4_run')) + '</button>' +
          '<button id="c4Help">?</button><button id="c4Clear">' + t4123Esc(t4123T('c4_clear')) + '</button></div>' +
        '<div id="c4Console" class="v4123-console"></div>' +
      '</div>' +
      '<div class="v4123-panel wide"><h3>' + t4123T('c4_batch_title') + '</h3>' +
        '<textarea id="c4Batch" rows="4" placeholder="' + t4123Esc(t4123T('c4_batch_ph')) + '"></textarea>' +
        '<div class="v4123-tools"><button id="c4BatchRun">' + t4123Esc(t4123T('c4_batch_run')) + '</button>' +
          '<button id="c4ApiExport">' + t4123Esc(t4123T('c4_api_export')) + '</button>' +
          '<label class="v4123-btn">' + t4123Esc(t4123T('c4_api_import')) + '<input id="c4ApiFile" type="file" accept="application/json,.json" hidden></label></div>' +
      '</div>' + t4123ArgList();
    t4123WriteConsole(body.querySelector('#c4Console'));
    var input = body.querySelector('#c4Cmd');
    function submit() {
      var v = input.value.trim(); if (!v) return;
      VTESTER4123.apiHistory.unshift(v);
      VTESTER4123.apiHistory = VTESTER4123.apiHistory.slice(0, 60);
      VTESTER4123.histPos = -1;
      input.value = '';
      t4123Log('> ' + v);
      t4123RunArg(v, null);
    }
    body.querySelector('#c4Run').onclick = submit;
    input.onkeydown = function (e) {
      if (e.key === 'Enter') { submit(); return; }
      if (e.key === 'ArrowUp' && VTESTER4123.apiHistory.length) {
        VTESTER4123.histPos = Math.min(VTESTER4123.apiHistory.length - 1, VTESTER4123.histPos + 1);
        input.value = VTESTER4123.apiHistory[VTESTER4123.histPos] || ''; e.preventDefault();
      } else if (e.key === 'ArrowDown') {
        VTESTER4123.histPos = Math.max(-1, VTESTER4123.histPos - 1);
        input.value = VTESTER4123.histPos < 0 ? '' : VTESTER4123.apiHistory[VTESTER4123.histPos]; e.preventDefault();
      }
    };
    body.querySelector('#c4Help').onclick = function () { t4123RunArg('apiHelp', null); };
    body.querySelector('#c4Clear').onclick = function () { t4123RunArg('apiClear', null); };
    body.querySelector('#c4BatchRun').onclick = function () {
      var lines = body.querySelector('#c4Batch').value.split(/\n+/).map(function (s) { return s.trim(); }).filter(Boolean);
      lines.forEach(function (l) { t4123Log('> ' + l); t4123RunArg(l, null); });
      t4123Log('batch: ' + lines.length + ' commands', 'ok');
    };
    body.querySelector('#c4ApiExport').onclick = function () {
      t4123Download(JSON.stringify({ version: VTESTER4123.version, log: VTESTER4123.apiLog, history: VTESTER4123.apiHistory }, null, 2),
        'simfliter-api-session.json', 'application/json');
      t4123Log('apiExport: ok', 'ok');
    };
    var file = body.querySelector('#c4ApiFile');
    file.onchange = function () {
      var f = file.files && file.files[0]; if (!f) return;
      var r = new FileReader();
      r.onload = function () {
        try {
          var d = JSON.parse(r.result || '{}');
          VTESTER4123.apiLog = Array.isArray(d.log) ? d.log : [];
          VTESTER4123.apiHistory = Array.isArray(d.history) ? d.history : [];
          t4123WriteConsole(body.querySelector('#c4Console'));
          t4123Log('apiImport: ok', 'ok');
        } catch (e) { t4123Log('apiImport: invalid JSON', 'err'); }
      };
      r.readAsText(f);
    };
    body.querySelectorAll('[data-cmd]').forEach(function (b) {
      b.onclick = function () { t4123RunArg(b.dataset.cmd, null); };
    });
  }
  function t4123RunArg(raw, body) {
    var a = t4123ArgValue(raw), cmd = a.cmd, val = a.value;
    if (C4_LEGACY.indexOf(cmd) >= 0) {
      if (typeof t2102RunArg === 'function') t2102RunArg(cmd, null);
      t4123Log(cmd + ': delegated to 2102 API', 'info');
      return;
    }
    var groups = Object.keys(C4_GROUPS);
    if (groups.every(function (g) { return C4_GROUPS[g].indexOf(cmd) < 0; })) {
      t4123Log('unknown parameter: ' + cmd + ' — try apiHelp', 'err');
      return;
    }
    if (cmd === 'netstat') {
      var n = t4123NetInfo();
      t4123Log('netstat: online=' + n.online + ' type=' + n.type + ' downlink=' + n.downlink + ' rtt=' + n.rtt, 'ok');
    } else if (cmd === 'pingLocal') {
      var port = val || VTESTER4123.s.port;
      t4123ProbeLocalhost(port, function (r) {
        t4123Log('pingLocal localhost:' + port + ': ' + (r.ok ? 'OK' : 'FAIL') + ' ' + r.ms + ' ms', r.ok ? 'ok' : 'warn');
      });
    } else if (cmd === 'scanPorts') {
      var ports = val ? val.split(/[,\s]+/) : ['8765', '8080', '3000', '5000', '5173'];
      ports.forEach(function (p) {
        t4123ProbeLocalhost(p, function (r) {
          t4123Log('scanPorts ' + p + ': ' + (r.ok ? 'open' : 'closed') + ' (' + r.ms + ' ms)', r.ok ? 'ok' : 'debug');
        });
      });
    } else if (cmd === 'usbList' || cmd === 'btList' || cmd === 'mediaDevices' || cmd === 'serialList') {
      var key = { usbList: 'usb', btList: 'bt', mediaDevices: 'media', serialList: 'serial' }[cmd];
      t4123Devices().then(function (d) {
        t4123Log(cmd + ': ' + d[key].length + ' entries', 'ok');
        d[key].forEach(function (x) { t4123Log('  ' + x.name + ' — ' + (x.detail || ''), 'debug'); });
      });
    } else if (cmd === 'cdList') {
      t4123Log('cdList: browser has no optical-drive API; use the file picker in Connectivity Hub', 'warn');
      AppWindows.open('connectionhub');
    } else if (cmd === 'connectionReport') {
      t4123ConnectionReport().then(function (t) { t4123Log('connectionReport:\n' + t, 'ok'); });
    } else if (cmd === 'setPort') {
      if (/^\d+$/.test(val)) { VTESTER4123.s.port = val; t4123Save(); t4123Log('setPort: ' + val, 'ok'); }
      else t4123Log('setPort: usage setPort 8765', 'err');
    } else if (cmd === 'disconnectAll') {
      VTESTER4123.s.offline = true; t4123Save();
      if (typeof t2102RunArg === 'function') t2102RunArg('disconnectLocalhost', null);
      t4123Log('disconnectAll: all connection flags cleared', 'warn');
    } else if (cmd === 'themeLight' || cmd === 'themeDark') {
      t4123SetTheme(cmd === 'themeLight' ? 'light' : 'dark');
    } else if (cmd === 'themeContrast' || cmd === 'uiCompact' || cmd === 'uiAero' || cmd === 'uiAnimate') {
      var map = { themeContrast: 'contrast', uiCompact: 'compact', uiAero: 'aero', uiAnimate: 'animate' };
      var k = map[cmd];
      if (val === 'on' || val === 'off') VTESTER4123.s[k] = val === 'on';
      else VTESTER4123.s[k] = !VTESTER4123.s[k];
      t4123Save(); t4123ApplyUi();
      t4123Log(cmd + ': ' + VTESTER4123.s[k], 'ok');
    } else if (cmd === 'uiReset') {
      VTESTER4123.s.contrast = false; VTESTER4123.s.compact = false;
      VTESTER4123.s.aero = true; VTESTER4123.s.animate = true;
      t4123Save(); t4123ApplyUi(); t4123Log('uiReset: visual options restored', 'ok');
    } else if (cmd === 'windowCascade') {
      t4123WindowCascade();
    } else if (cmd === 'windowTile') {
      t4123WindowTile();
    } else if (cmd === 'taskbarToggle') {
      t4123ToggleTaskbar();
    } else if (cmd === 'perfStart') {
      t4123StartPerf();
    } else if (cmd === 'perfStop') {
      t4123StopPerf();
    } else if (cmd === 'perfReport') {
      t4123Log('perfReport:\n' + t4123PerfReport(), 'ok');
    } else if (cmd === 'perfOptimize') {
      VTESTER4123.s.optimize = val === 'off' ? false : val === 'on' ? true : !VTESTER4123.s.optimize;
      t4123Save(); t4123ApplyUi();
      t4123Log('perfOptimize: ' + VTESTER4123.s.optimize, 'ok');
    } else if (cmd === 'clearCache') {
      t4123ClearCache();
    } else if (cmd === 'longTasks') {
      t4123Log('longTasks: ' + VTESTER4123.perf.longTasks + ' recorded', 'ok');
    } else if (cmd === 'benchmark') {
      var b = t4123Benchmark();
      t4123Log('benchmark: direct ' + b.direct + ' ms / cached ' + b.cached + ' ms / ' + b.gain + 'x / ' + b.hits, 'ok');
    } else if (cmd === 'apiHelp') {
      t4123Log('Debug API ' + C4_ARGS.length + ' parameters. Usage: apiHelp | apiList | <cmd> [value]', 'ok');
      Object.keys(C4_GROUPS).forEach(function (g) {
        t4123Log(t4123T(C4_GROUP_LABEL[g]) + ': ' + C4_GROUPS[g].join(', '), 'info');
      });
    } else if (cmd === 'apiList') {
      t4123Log('apiList (' + C4_ARGS.length + '): ' + C4_ARGS.join(', '), 'ok');
    } else if (cmd === 'apiHistory') {
      var hist = VTESTER4123.apiHistory.join(' | ');
      t4123Log('history (' + VTESTER4123.apiHistory.length + '): ' + (hist || 'empty'), 'ok');
    } else if (cmd === 'apiClear') {
      VTESTER4123.apiLog = [];
      t4123WriteConsole(document.querySelector('#c4Console'));
      t4123Log('apiClear: console cleared', 'ok');
    } else if (cmd === 'apiExport') {
      t4123Download(JSON.stringify({ version: VTESTER4123.version, log: VTESTER4123.apiLog, history: VTESTER4123.apiHistory }, null, 2),
        'simfliter-api-session.json', 'application/json');
      t4123Log('apiExport: ok', 'ok');
    } else if (cmd === 'apiImport') {
      AppWindows.open('debugapi');
      setTimeout(function () {
        var f = document.querySelector('#c4ApiFile'); if (f) f.click();
        t4123Log('apiImport: choose a JSON file', 'warn');
      }, 160);
    } else if (cmd === 'dumpState') {
      t4123Log('dumpState: ' + JSON.stringify(VTESTER4123.s), 'ok');
    } else if (cmd === 'dumpWindows') {
      var ws = t4123VisibleWindows().map(function (w) {
        return (w.dataset.type || 'window') + ' [' + Math.round(w.offsetWidth) + 'x' + Math.round(w.offsetHeight) + ']';
      });
      t4123Log('dumpWindows (' + ws.length + '): ' + ws.join(', '), 'ok');
    } else if (cmd === 'logLevel') {
      if (['debug', 'info', 'warn', 'error'].indexOf(val) >= 0) {
        VTESTER4123.s.logLevel = val; t4123Save(); t4123Log('logLevel: ' + val, 'ok');
      } else t4123Log('logLevel: usage logLevel debug|info|warn|error', 'err');
    } else if (cmd === 'watchAdd') {
      if (!val) { t4123Log('watchAdd: usage watchAdd <expression>', 'err'); return; }
      VTESTER4123.watchExpr = val;
      if (VTESTER4123.watchTimer) clearInterval(VTESTER4123.watchTimer);
      VTESTER4123.watchTimer = setInterval(function () {
        try { t4123Log('watch ' + VTESTER4123.watchExpr + ' = ' + String(t4123SafeEval(VTESTER4123.watchExpr)), 'debug'); }
        catch (e) { t4123Log('watch blocked: ' + e.message + ' (arithmetic only)', 'err'); }
      }, 2000);
      t4123Log('watchAdd: ' + val, 'ok');
    } else if (cmd === 'watchClear') {
      if (VTESTER4123.watchTimer) clearInterval(VTESTER4123.watchTimer);
      VTESTER4123.watchTimer = null; VTESTER4123.watchExpr = '';
      t4123Log('watchClear: stopped', 'ok');
    } else if (cmd === 'fileInfo' || cmd === 'fileHash') {
      var inp = document.createElement('input'); inp.type = 'file'; inp.style.display = 'none';
      document.body.appendChild(inp);
      inp.onchange = function () {
        var f = inp.files && inp.files[0]; if (!f) return;
        if (cmd === 'fileInfo') {
          t4123Log('fileInfo: ' + f.name + ' · ' + f.size + ' B · ' + (f.type || 'unknown') + ' · ' + f.lastModified, 'ok');
        } else if (window.crypto && crypto.subtle) {
          f.arrayBuffer().then(function (buf) { return crypto.subtle.digest('SHA-256', buf); })
            .then(function (d) {
              var hex = Array.prototype.map.call(new Uint8Array(d), function (b) {
                return ('0' + b.toString(16)).slice(-2);
              }).join('');
              t4123Log('fileHash SHA-256 ' + f.name + ': ' + hex, 'ok');
            }).catch(function (e) { t4123Log('fileHash error: ' + e.message, 'err'); });
        } else t4123Log('fileHash: Web Crypto unavailable', 'err');
        inp.remove();
      };
      inp.click();
      t4123Log(cmd + ': choose a file', 'warn');
    } else if (cmd === 'fileExport') {
      t4123Download(VTESTER4123.apiLog.map(function (l) {
        return '[' + l.t + '] ' + l.l.toUpperCase() + ' ' + l.m;
      }).join('\n'), 'simfliter-api-log.txt', 'text/plain');
      t4123Log('fileExport: log saved', 'ok');
    } else if (cmd === 'buildInfo') {
      AppWindows.open('buildinfo'); t4123Log('buildInfo: ' + VTESTER4123.version, 'ok');
    } else if (cmd === 'checkAll') {
      var checks = typeof v34bChecks === 'function' ? v34bChecks() : [];
      var pass = checks.filter(function (c) { return c[1]; }).length;
      t4123Log('checkAll: ' + pass + '/' + checks.length + ' checks passed', pass === checks.length ? 'ok' : 'warn');
    } else if (cmd === 'localeCheck') {
      var probe = ['c4_app_conn', 'c4_app_perf', 'c4_app_api', 'welcome_body_4123'];
      var missing = probe.filter(function (k) { return _t(k) === k; });
      t4123Log('localeCheck: ' + (probe.length - missing.length) + '/' + probe.length + ' keys' +
        (missing.length ? ' missing ' + missing.join(',') : ''), missing.length ? 'warn' : 'ok');
    } else if (cmd === 'openApi') {
      AppWindows.open('debugapi'); t4123Log('openApi: opened', 'ok');
    }
  }

  /* ============================================================
     5. 注册到外壳
     ============================================================ */
  var c4RenderOld = AppWindows._renderContent;
  AppWindows._renderContent = function (win, type, opts) {
    var body = win.querySelector('.win-body');
    if (type === 'connectionhub') return t4123RenderConnection(body);
    if (type === 'perfcenter') return t4123RenderPerf(body);
    if (type === 'debugapi') return t4123RenderApi(body);
    return c4RenderOld.call(this, win, type, opts);
  };
  var c4TitleOld = AppWindows._defaultTitle;
  AppWindows._defaultTitle = function (type) {
    if (type === 'connectionhub') return t4123T('c4_app_conn');
    if (type === 'perfcenter') return t4123T('c4_app_perf');
    if (type === 'debugapi') return t4123T('c4_app_api');
    return c4TitleOld.call(this, type);
  };
  var c4IconOld = AppWindows._defaultIcon;
  AppWindows._defaultIcon = function (type) {
    if (type === 'connectionhub') return c4Icon('#0067c0', 'NET');
    if (type === 'perfcenter') return c4Icon('#0f9d58', 'FPS');
    if (type === 'debugapi') return c4Icon('#e3008c', 'API');
    return c4IconOld.call(this, type);
  };
  function c4Icon(color, glyph) {
    return '<svg viewBox="0 0 24 24"><rect x="2.2" y="2.2" width="19.6" height="19.6" rx="5.4" fill="' + color +
      '"/><text x="12" y="16" text-anchor="middle" font-size="6.2" font-weight="700" fill="#fff">' + glyph + '</text></svg>';
  }
  if (typeof V27 !== 'undefined') V27.types = V27.types.concat(VTESTER4123.types);
  if (typeof V231_CATS !== 'undefined') {
    VTESTER4123.types.forEach(function (t) { V231_CATS[t] = 'system'; });
  }
  if (typeof V34B2_PAGES !== 'undefined') {
    V34B2_PAGES.splice(1, 0, ['tester4123', 'set_tester4123',
      '<svg viewBox="0 0 16 16"><path d="M2 8h3l2-4 2 8 2-4h3" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>']);
  }
  var c4BuildOld = v34b2BuildPage;
  v34b2BuildPage = function (body, page) {
    if (page === 'tester4123' && typeof v34b2Group === 'function') {
      var h = {}; V34B2.handlers = h;
      h.conn = function () { AppWindows.open('connectionhub'); };
      h.perf = function () { AppWindows.open('perfcenter'); };
      h.api = function () { AppWindows.open('debugapi'); };
      return [v34b2Group(_t('set_tester4123'), [
        v34b2Link('conn', _t('c4_app_conn'), _t('c4_conn_link_d')),
        v34b2Link('perf', _t('c4_app_perf'), _t('c4_perf_link_d')),
        v34b2Link('api', _t('c4_app_api'), _t('c4_api_link_d'))
      ])];
    }
    return c4BuildOld.call(this, body, page);
  };
  var c4ChecksOld = v34bChecks;
  v34bChecks = function () {
    return c4ChecksOld().concat([
      ['t4123_c_conn', typeof t4123ConnectionReport === 'function'],
      ['t4123_c_probe', typeof t4123ProbeLocalhost === 'function'],
      ['t4123_c_ui', typeof t4123ApplyUi === 'function'],
      ['t4123_c_perf', typeof t4123Benchmark === 'function' && typeof t4123StartPerf === 'function'],
      ['t4123_c_api', C4_ARGS.length >= 60],
      ['t4123_c_term', typeof t4123RenderApi === 'function']
    ]);
  };
  var c4CmdsOld = v27Commands;
  v27Commands = function () {
    return c4CmdsOld().concat([
      { id: 'app:connectionhub', group: 'apps', label: _t('c4_app_conn'), mark: 'NET' },
      { id: 'app:perfcenter', group: 'apps', label: _t('c4_app_perf'), mark: 'FPS' },
      { id: 'app:debugapi', group: 'apps', label: _t('c4_app_api'), mark: 'API' }
    ]);
  };
  document.addEventListener('langchange', function () {
    $$('.app-window').forEach(function (win) {
      var type = win.dataset.type;
      if (VTESTER4123.types.indexOf(type) >= 0) AppWindows._renderContent(win, type, {});
    });
  });
  window.addEventListener('online', function () { t4123Log('network: online', 'ok'); });
  window.addEventListener('offline', function () { t4123Log('network: offline', 'warn'); });

  setTimeout(function () {
    t4123ApplyUi();
    if (VTESTER4123.launched) return;
    VTESTER4123.launched = true;
    var p = new URLSearchParams(location.search);
    var raw = p.get('api') || p.get('debug') || p.get('args') || '';
    if (!raw && p.get('devtools')) raw = 'apiHelp';
    var args = raw.split(/[,\s]+/).filter(Boolean);
    if (!args.length) return;
    var fresh = args.filter(function (a) { return C4_LEGACY.indexOf(t4123ArgValue(a).cmd) < 0; });
    if (!fresh.length) return;
    AppWindows.open('debugapi');
    setTimeout(function () {
      fresh.forEach(function (a) { t4123Log('startup: ' + a); t4123RunArg(a, null); });
    }, 180);
  }, 90);

  window.__simulator4123 = VTESTER4123;
  window.__simfliterDebugApi = { args: C4_ARGS, groups: C4_GROUPS, run: t4123RunArg };
