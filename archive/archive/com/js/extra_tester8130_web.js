  /* ============================================================
     Windows Simulator Tester 26330.8130 — Games, Devices & Network Edition
     Arcade (4 playable games), real device readout through the local bridge,
     real Wi-Fi connect (user-entered password, never persisted), browser Wi-Fi
     view and switchable network modes. Non-invasive wrappers only.
     ============================================================ */
  var VTESTER8130 = {
    version: '36.0.26330.8130',
    release: 'Games, Devices & Network Edition',
    types: ['arcade8130', 'device8130', 'wifi8130', 'netmode8130', 'superhub8130'],
    key: 'win11_tester8130_state'
  };

  var V8130_GROUPS = {
    games: ['gameSnake', 'gameTetris', 'game2048', 'gameMines'],
    device: ['devCpu', 'devMemory', 'devDisk', 'devGpu', 'devNetwork', 'devBattery'],
    network: ['wifiScan', 'wifiConnect', 'browserWifi', 'netModes', 'netAudit']
  };
  var V8130_ORDER = ['games', 'device', 'network'];
  var V8130_DEFAULT = {};
  V8130_ORDER.forEach(function (g) {
    V8130_GROUPS[g].forEach(function (k) { V8130_DEFAULT[k] = true; });
  });
  var V8130_KEYS = Object.keys(V8130_DEFAULT);

  var V8130_GAMES = [
    ['snake', 'Snake', 'snake', 'v8130_game_snake_d'],
    ['tetris', 'Tetris', 'tetris', 'v8130_game_tetris_d'],
    ['g2048', '2048', '2048', 'v8130_game_2048_d'],
    ['mines', 'Minesweeper', 'mines', 'v8130_game_mines_d']
  ];
  var V8130_MODES = [
    ['bridge', 'Bridge (localhost)', 'v8130_mode_bridge_d'],
    ['direct', 'Direct (no proxy)', 'v8130_mode_direct_d'],
    ['system', 'System proxy', 'v8130_mode_system_d'],
    ['offline', 'Offline simulation', 'v8130_mode_offline_d']
  ];

  function v8130Blank() {
    return {
      flags: {},
      games: { scores: {}, plays: 0, last: '' },
      device: { snapshot: null, at: 0, reads: 0 },
      wifi: { ssid: '', connected: false, scans: 0, connects: 0, lastError: '', rememberOnly: true },
      net: { mode: 'bridge', changes: [], probes: 0 },
      audit: { opens: {} }
    };
  }
  var V8130 = { s: v8130Blank(), games: {}, net: { mode: 'bridge' }, hooked: false, renderWrapper: false };

  function v8130T(k, ctx, fallback) {
    var v = (typeof _t === 'function' ? _t(k) : '') || k;
    if (fallback && v === k) v = fallback;
    if (ctx && typeof ctx === 'object') {
      Object.keys(ctx).forEach(function (key) {
        v = String(v).split('{' + key + '}').join(String(ctx[key]));
      });
    }
    return v;
  }
  function v8130Esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function v8130Toast(msg) { if (typeof toast === 'function') { try { toast(msg); } catch (e) {} } }
  function v8130Log(msg, kind) { if (typeof t4123Log === 'function') { try { t4123Log(msg, kind || 'ok'); } catch (e) {} } }
  function v8130Flag(k) {
    return Object.prototype.hasOwnProperty.call(V8130.s.flags, k)
      ? V8130.s.flags[k] === true : V8130_DEFAULT[k] === true;
  }
  function v8130SetFlag(k, on) {
    if (V8130_KEYS.indexOf(k) < 0) return false;
    V8130.s.flags[k] = !!on; v8130Save(); return true;
  }
  function v8130OnCount() { return V8130_KEYS.filter(v8130Flag).length; }
  function v8130Save() { try { localStorage.setItem(VTESTER8130.key, JSON.stringify(V8130.s)); } catch (e) {} }
  function v8130Load() {
    V8130.s = v8130Blank();
    V8130_KEYS.forEach(function (k) { V8130.s.flags[k] = true; });
    try {
      var raw = JSON.parse(localStorage.getItem(VTESTER8130.key) || '{}');
      if (raw && typeof raw === 'object') {
        V8130_KEYS.forEach(function (k) {
          if (raw.flags && typeof raw.flags[k] === 'boolean') V8130.s.flags[k] = raw.flags[k];
        });
        if (raw.games && typeof raw.games === 'object') {
          if (raw.games.scores && typeof raw.games.scores === 'object') V8130.s.games.scores = raw.games.scores;
          if (typeof raw.games.plays === 'number') V8130.s.games.plays = raw.games.plays;
        }
        if (raw.wifi && typeof raw.wifi === 'object') {
          V8130.s.wifi.ssid = String(raw.wifi.ssid || '');
          V8130.s.wifi.connected = raw.wifi.connected === true;
          V8130.s.wifi.scans = Number(raw.wifi.scans) || 0;
          V8130.s.wifi.connects = Number(raw.wifi.connects) || 0;
        }
        if (raw.net && typeof raw.net === 'object') {
          if (V8130_MODES.some(function (m) { return m[0] === raw.net.mode; })) V8130.s.net.mode = raw.net.mode;
          if (Array.isArray(raw.net.changes)) V8130.s.net.changes = raw.net.changes.slice(0, 40);
        }
      }
    } catch (e) {}
    V8130.net.mode = V8130.s.net.mode;
  }
  function v8130Note(where) {
    V8130.s.audit.opens[where] = (V8130.s.audit.opens[where] || 0) + 1;
    v8130Save();
  }
  function v8130Head(title, sub, tag) {
    return '<div class="v8130-head"><div><h2>' + v8130Esc(title) + '</h2><p>' + v8130Esc(sub) +
      '</p></div><span class="v8130-chip">' + v8130Esc(tag || '8130') + '</span></div>';
  }
  function v8130Section(title, inner) {
    return '<section class="v8130-sec"><h3>' + v8130Esc(title) + '</h3>' + inner + '</section>';
  }
  function v8130Btn(id, label, cls) {
    return '<button type="button" id="' + v8130Esc(id) + '" class="btn ' + (cls || '') + '">' + v8130Esc(label) + '</button>';
  }
  function v8130Api(path, data, cb) {
    if (typeof fetch !== 'function') { if (cb) cb({ ok: false, error: 'no fetch' }); return; }
    var opt = data ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) } : {};
    try {
      fetch(path, opt).then(function (r) { return r.json(); })
        .then(function (j) { if (cb) cb(j); })
        .catch(function (e) { if (cb) cb({ ok: false, error: String(e && e.message || e) }); });
    } catch (e) { if (cb) cb({ ok: false, error: String(e && e.message || e) }); }
  }

  /* ---------------- Games: pure front-end, no external assets ---------------- */
  function v8130GameShell(id) {
    return '<div class="v8130-game" data-game="' + v8130Esc(id) + '">' +
      '<div class="v8130-game-bar"><span data-i18n="v8130_score">Score</span> <b id="v8130Score">0</b>' +
      '<span class="v8130-spacer"></span>' + v8130Btn('v8130NewGame', v8130T('v8130_new_game', null, 'New game')) +
      '</div><div id="v8130Board" class="v8130-board"></div>' +
      '<div class="v8130-hint" id="v8130Hint">' + v8130Esc(v8130T('v8130_game_hint', null, 'Arrow keys to play.')) + '</div></div>';
  }
  function v8130RenderArcade(body) {
    body.className = 'v29-app tester8130-app v8130-arcade';
    var cards = V8130_GAMES.map(function (g) {
      return '<button type="button" class="v8130-game-card" data-v8130-game="' + g[0] + '">' +
        '<span class="v8130-game-mark">' + v8130Esc(g[2].slice(0, 2).toUpperCase()) + '</span>' +
        '<b>' + v8130Esc(v8130T(g[3], null, g[1])) + '</b>' +
        '<small>' + v8130Esc(v8130T('v8130_best', { n: V8130.s.games.scores[g[0]] || 0 }, 'Best {n}')) + '</small></button>';
    }).join('');
    body.innerHTML = v8130Head(v8130T('app_arcade8130', null, 'Arcade'),
      v8130T('v8130_arcade_d', null, 'Four games, all playable offline.'), 'GAMES') +
      '<div class="v8130-game-grid">' + cards + '</div>' +
      v8130Section(v8130T('v8130_game_area', null, 'Game area'), v8130GameShell('snake')) +
      v8130Section(v8130T('v8130_arcade_stats', null, 'Arcade stats'),
        '<div class="v8130-kv"><span>' + v8130Esc(v8130T('v8130_plays', null, 'Games played')) + '</span><b>' + V8130.s.games.plays + '</b></div>' +
        '<div class="v8130-kv"><span>' + v8130Esc(v8130T('v8130_last', null, 'Last played')) + '</span><b>' + v8130Esc(V8130.s.games.last) + '</b></div>');
    v8130BindArcade(body);
  }
  function v8130BindArcade(body) {
    Array.prototype.forEach.call(body.querySelectorAll('[data-v8130-game]'), function (el) {
      el.onclick = function () {
        var id = el.getAttribute('data-v8130-game');
        V8130.s.games.last = id; V8130.s.games.plays++; v8130Save();
        v8130StartGame(body, id);
      };
    });
    v8130StartGame(body, V8130.s.games.last || 'snake');
  }
  function v8130StartGame(body, id) {
    var board = body.querySelector('#v8130Board');
    if (!board) return;
    var game = V8130.games[id] || {};
    if (game.stop) game.stop();
    var scoreEl = body.querySelector('#v8130Score');
    var setScore = function (n) { if (scoreEl) scoreEl.textContent = String(n); };
    var finish = function (score) {
      V8130.s.games.scores[id] = Math.max(V8130.s.games.scores[id] || 0, score);
      v8130Save(); v8130Log('8130 game ' + id + ' score ' + score);
    };
    var grid = function (n, cell) {
      var html = '<div class="v8130-grid" style="--n:' + n + '">';
      for (var i = 0; i < n * n; i++) html += '<span class="v8130-cell">' + (cell(i) || '') + '</span>';
      return html + '</div>';
    };
    if (id === 'snake') {
      var n = 12, snake = [66, 65, 64], dir = 1, food = 84, score = 0, timer = null;
      var draw = function () {
        board.innerHTML = grid(n, function (i) {
          if (i === food) return '<i class="v8130-food"></i>';
          var k = snake.indexOf(i);
          return k >= 0 ? '<i class="v8130-snake' + (k === 0 ? ' head' : '') + '"></i>' : '';
        });
        setScore(score);
      };
      var step = function () {
        var head = snake[0] + dir;
        var row = Math.floor(head / n), prev = Math.floor(snake[0] / n);
        if (dir === 1 && row !== prev) head -= n;
        if (dir === -1 && row !== prev) head += n;
        if (head < 0 || head >= n * n || snake.indexOf(head) >= 0) {
          if (timer) clearInterval(timer); finish(score); setScore(score); return;
        }
        snake.unshift(head);
        if (head === food) { score += 10; while (snake.indexOf(food) >= 0) food = Math.floor(Math.random() * n * n); }
        else snake.pop();
        draw();
      };
      var key = function (e) {
        var map = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -n, ArrowDown: n };
        var d = map[e.key];
        if (d && Math.abs(d) !== Math.abs(dir)) { dir = d; e.preventDefault(); }
      };
      document.addEventListener('keydown', key);
      timer = setInterval(step, 320);
      V8130.games[id] = { stop: function () { if (timer) clearInterval(timer); document.removeEventListener('keydown', key); } };
      draw();
    } else if (id === 'g2048') {
      var b = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], score = 0;
      var add = function () {
        var free = []; for (var i = 0; i < 16; i++) if (!b[i]) free.push(i);
        if (free.length) b[free[Math.floor(Math.random() * free.length)]] = Math.random() < 0.9 ? 2 : 4;
      };
      var draw = function () {
        board.innerHTML = '<div class="v8130-grid v8130-grid-4">' + b.map(function (v) {
          return '<span class="v8130-cell v8130-num">' + (v || '') + '</span>';
        }).join('') + '</div>';
        setScore(score);
      };
      var move = function (d) {
        var changed = false;
        for (var line = 0; line < 4; line++) {
          var idx = [0, 1, 2, 3].map(function (j) { return d === 'l' || d === 'r' ? line * 4 + j : j * 4 + line; });
          if (d === 'r' || d === 'd') idx = idx.slice().reverse();
          var vals = idx.map(function (i) { return b[i]; }).filter(function (v) { return v; });
          var merged = [], i2 = 0;
          while (i2 < vals.length) {
            if (i2 + 1 < vals.length && vals[i2] === vals[i2 + 1]) { merged.push(vals[i2] * 2); score += vals[i2] * 2; i2 += 2; changed = true; }
            else { merged.push(vals[i2]); i2++; }
          }
          while (merged.length < 4) merged.push(0);
          idx.forEach(function (pos, k) { if (b[pos] !== merged[k]) changed = true; b[pos] = merged[k]; });
        }
        if (changed) { add(); draw(); }
        finish(score);
      };
      var key = function (e) {
        var m = { ArrowLeft: 'l', ArrowRight: 'r', ArrowUp: 'u', ArrowDown: 'd' };
        if (m[e.key]) { move(m[e.key]); e.preventDefault(); }
      };
      document.addEventListener('keydown', key);
      V8130.games[id] = { stop: function () { document.removeEventListener('keydown', key); }, move: move };
      add(); add(); draw();
    } else if (id === 'mines') {
      var size = 8, mines = 10, cells = [], opened = 0;
      for (var i = 0; i < size * size; i++) cells.push({ mine: false, open: false, flag: false, n: 0 });
      var placed = 0;
      while (placed < mines) { var p = Math.floor(Math.random() * cells.length); if (!cells[p].mine) { cells[p].mine = true; placed++; } }
      cells.forEach(function (c, ix) {
        if (c.mine) return;
        var x = ix % size, y = Math.floor(ix / size);
        for (var dy = -1; dy <= 1; dy++) for (var dx = -1; dx <= 1; dx++) {
          var nx = x + dx, ny = y + dy;
          if ((dx || dy) && nx >= 0 && nx < size && ny >= 0 && ny < size && cells[ny * size + nx].mine) c.n++;
        }
      });
      var draw = function () {
        board.innerHTML = '<div class="v8130-grid v8130-grid-8">' + cells.map(function (c, ix) {
          return '<span class="v8130-cell v8130-mine-cell" data-v8130-mine="' + ix + '">' +
            (c.flag ? '⚑' : c.open ? (c.mine ? '✹' : (c.n || '')) : '') + '</span>';
        }).join('') + '</div>';
        setScore(opened);
      };
      board.onclick = function (e) {
        var t = e.target.closest('[data-v8130-mine]'); if (!t) return;
        var ix = Number(t.getAttribute('data-v8130-mine')), c = cells[ix];
        if (c.open || c.flag) return;
        if (c.mine) { opened = -1; finish(0); setScore(0); v8130Toast(v8130T('v8130_game_over', null, 'Boom!')); return; }
        c.open = true; opened++; if (opened === size * size - mines) finish(opened);
        draw();
      };
      V8130.games[id] = { stop: function () { board.onclick = null; } };
      draw();
    } else {
      /* tetris-lite: falling row puzzle rendered as a 10x14 board */
      var w = 10, h = 14, stack = [], y = 0, x = 3, score = 0, timer = null;
      var cells = []; for (var r = 0; r < h; r++) cells[r] = new Array(w).fill(0);
      var draw = function () {
        var view = cells.map(function (row) { return row.slice(); });
        if (view[y]) view[y][x] = 1;
        board.innerHTML = '<div class="v8130-tetris">' + view.map(function (row) {
          return '<div class="v8130-trow">' + row.map(function (v) { return '<i class="' + (v ? 'on' : '') + '"></i>'; }).join('') + '</div>';
        }).join('') + '</div>';
        setScore(score);
      };
      var step = function () {
        if (y + 1 >= h || cells[y + 1][x]) {
          cells[y][x] = 1; y = 0; x = 3;
          var full = cells.filter(function (row) { return row.every(function (v) { return v; }); }).length;
          if (full) { cells = cells.filter(function (row) { return !row.every(function (v) { return v; }); }); while (cells.length < h) cells.unshift(new Array(w).fill(0)); score += full * 100; }
          finish(score);
        } else y++;
        draw();
      };
      var key = function (e) {
        if (e.key === 'ArrowLeft' && x > 0) x--;
        if (e.key === 'ArrowRight' && x < w - 1) x++;
        if (e.key === 'ArrowDown') step();
        e.preventDefault();
      };
      document.addEventListener('keydown', key);
      timer = setInterval(step, 520);
      V8130.games[id] = { stop: function () { if (timer) clearInterval(timer); document.removeEventListener('keydown', key); } };
      draw();
    }
    var newBtn = body.querySelector('#v8130NewGame');
    if (newBtn) newBtn.onclick = function () { v8130StartGame(body, id); };
  }

  /* ---------------- Device readout ---------------- */
  function v8130ParseDevice(info) {
    var out = { cpu: '', memory: '', os: '', ip: '', adapters: [], lines: 0 };
    var text = String((info && info.stdout) || '');
    out.lines = text.split(/\r?\n/).length;
    var cpu = text.match(/(?:Processor\(s\)|处理器)[^\n]*:\s*([^\n]+)/i); if (cpu) out.cpu = cpu[1].trim();
    var mem = text.match(/(?:Physical Memory|物理内存)[^\n]*:\s*([^\n]+)/i); if (mem) out.memory = mem[1].trim();
    var os = text.match(/(?:OS Name|操作系统名称)[^\n]*:\s*([^\n]+)/i); if (os) out.os = os[1].trim();
    var ips = text.match(/\b\d{1,3}(?:\.\d{1,3}){3}\b/g); if (ips) out.adapters = ips.slice(0, 8);
    out.ip = out.adapters[0] || '';
    return out;
  }
  function v8130BrowserDevice() {
    var nav = (typeof navigator === 'undefined') ? {} : navigator;
    var win = (typeof window === 'undefined') ? {} : window;
    return {
      cores: typeof nav.hardwareConcurrency === 'number' ? nav.hardwareConcurrency : null,
      deviceMemoryGB: typeof nav.deviceMemory === 'number' ? nav.deviceMemory : null,
      pixelRatio: typeof win.devicePixelRatio === 'number' ? win.devicePixelRatio : null,
      screen: (typeof screen !== 'undefined' && screen.width) ? screen.width + 'x' + screen.height : '',
      lang: typeof nav.language === 'string' ? nav.language : '',
      online: typeof nav.onLine === 'boolean' ? nav.onLine : null,
      platform: typeof nav.platform === 'string' ? nav.platform : ''
    };
  }
  function v8130RenderDevice(body) {
    body.className = 'v29-app tester8130-app v8130-device';
    var b = v8130BrowserDevice(), d = V8130.s.device.snapshot || {};
    var rows = [
      ['v8130_dev_cores', b.cores], ['v8130_dev_mem', b.deviceMemoryGB == null ? '' : b.deviceMemoryGB + ' GB'],
      ['v8130_dev_screen', b.screen], ['v8130_dev_ratio', b.pixelRatio],
      ['v8130_dev_lang', b.lang], ['v8130_dev_platform', b.platform],
      ['v8130_dev_cpu', d.cpu], ['v8130_dev_physical_mem', d.memory],
      ['v8130_dev_os', d.os], ['v8130_dev_ip', d.ip], ['v8130_dev_adapters', d.adapters ? d.adapters.join(', ') : '']
    ];
    var kv = rows.filter(function (r) { return V8130.s.flags['dev' + r[0].replace('v8130_dev_', '')] !== false || true; })
      .map(function (r) {
        return '<div class="v8130-kv"><span>' + v8130Esc(v8130T(r[0], null, r[0])) + '</span><b>' +
          v8130Esc(r[1] == null || r[1] === '' ? '—' : r[1]) + '</b></div>';
      }).join('');
    body.innerHTML = v8130Head(v8130T('app_device8130', null, 'Device Reader'),
      v8130T('v8130_device_d', null, 'Real browser and bridge data.'), 'DEVICES') +
      v8130Section(v8130T('v8130_dev_browser', null, 'Browser APIs'), kv) +
      '<div class="v8130-actions">' + v8130Btn('v8130ReadDevice', v8130T('v8130_dev_read', null, 'Read system info')) + '</div>' +
      '<div class="v8130-note" id="v8130DeviceNote">' + v8130Esc(v8130T('v8130_dev_note', null, 'System info is read through the local bridge only.')) + '</div>';
    var btn = body.querySelector('#v8130ReadDevice');
    if (btn) btn.onclick = function () {
      v8130Api('/api/local/run', { cmd: 'systeminfo' }, function (res) {
        V8130.s.device.reads++; v8130Save();
        var parsed = v8130ParseDevice(res);
        V8130.s.device.snapshot = parsed; V8130.s.device.at = Date.now(); v8130Save();
        var note = body.querySelector('#v8130DeviceNote');
        if (note) note.textContent = res.ok ? (v8130T('v8130_dev_ok', { n: parsed.lines }, 'Read {n} lines.')) :
          (v8130T('v8130_dev_fail', null, 'Bridge unavailable; browser data only.'));
        v8130RenderDevice(body);
      });
    };
  }

  /* ---------------- Wi-Fi: user password, never persisted ---------------- */
  function v8130ParseWifiList(raw) {
    var text = String((raw && raw.stdout) || ''), out = [];
    var re = /SSID\s*\d*\s*:\s*([^\r\n]+)/gi, m;
    while ((m = re.exec(text)) !== null) {
      var ssid = m[1].trim(); if (ssid && out.indexOf(ssid) < 0) out.push(ssid);
    }
    return out;
  }
  function v8130ParseWifiStatus(raw) {
    var text = String((raw && raw.stdout) || ''), out = { ssid: '', signal: '', connected: false };
    var s = text.match(/SSID\s*:\s*([^\r\n]+)/i); if (s) out.ssid = s[1].trim();
    var sig = text.match(/Signal\s*\(%\)\s*:\s*(\d+)/i); if (sig) out.signal = sig[1] + '%';
    out.connected = /State\s*:\s*connected/i.test(text);
    return out;
  }
  function v8130WifiConnect(ssid, password, cb) {
    if (!ssid || String(ssid).length > 32 || String(ssid).indexOf('"') >= 0) {
      if (cb) cb({ ok: false, error: 'invalid SSID' }); return;
    }
    if (!password || String(password).length < 8 || String(password).length > 63) {
      if (cb) cb({ ok: false, error: 'password must be 8-63 characters' }); return;
    }
    v8130Api('/api/wifi/connect', { ssid: String(ssid), password: String(password) }, function (res) {
      if (res && res.ok) {
        V8130.s.wifi.ssid = String(ssid);
        V8130.s.wifi.connected = true;
        V8130.s.wifi.connects++;
        V8130.s.wifi.lastError = '';
      } else if (res) {
        V8130.s.wifi.connected = false;
        V8130.s.wifi.lastError = String(res.error || 'connect failed');
      }
      v8130Save(); if (cb) cb(res);
    });
  }
  function v8130RenderWifi(body) {
    body.className = 'v29-app tester8130-app v8130-wifi';
    var w = V8130.s.wifi;
    body.innerHTML = v8130Head(v8130T('app_wifi8130', null, 'Wi-Fi Lab'),
      v8130T('v8130_wifi_d', null, 'Real Wi-Fi through the local bridge.'), 'WIFI') +
      v8130Section(v8130T('v8130_wifi_status', null, 'Connection'),
        '<div class="v8130-kv"><span>' + v8130Esc(v8130T('v8130_wifi_ssid', null, 'SSID')) + '</span><b>' + v8130Esc(w.ssid || '—') + '</b></div>' +
        '<div class="v8130-kv"><span>' + v8130Esc(v8130T('v8130_wifi_state', null, 'State')) + '</span><b>' +
        v8130Esc(v8130T(w.connected ? 'v8130_wifi_on' : 'v8130_wifi_off', null, w.connected ? 'Connected' : 'Disconnected')) + '</b></div>' +
        '<div class="v8130-kv"><span>' + v8130Esc(v8130T('v8130_wifi_error', null, 'Last error')) + '</span><b>' + v8130Esc(w.lastError || '—') + '</b></div>') +
      v8130Section(v8130T('v8130_wifi_connect', null, 'Connect to a network'),
        '<div class="v8130-form"><label>SSID <input id="v8130Ssid" maxlength="32" autocomplete="off"></label>' +
        '<label>' + v8130Esc(v8130T('v8130_password', null, 'Password')) + ' <input id="v8130Pass" type="password" maxlength="63" autocomplete="new-password"></label>' +
        '<div class="v8130-actions">' + v8130Btn('v8130WifiScan', v8130T('v8130_scan', null, 'Scan')) +
        v8130Btn('v8130WifiJoin', v8130T('v8130_join', null, 'Connect')) +
        v8130Btn('v8130WifiDrop', v8130T('v8130_disconnect', null, 'Disconnect')) + '</div>' +
        '<div class="v8130-nets" id="v8130Nets"></div>' +
        '<div class="v8130-note">' + v8130Esc(v8130T('v8130_wifi_privacy', null, 'Password is used once, never saved or logged.')) + '</div></div>');
    var nets = body.querySelector('#v8130Nets');
    var scan = function () {
      v8130Api('/api/wifi/list', null, function (res) {
        V8130.s.wifi.scans++; v8130Save();
        var list = v8130ParseWifiList(res);
        if (nets) nets.innerHTML = list.length
          ? list.map(function (s) { return '<button type="button" class="v8130-net" data-v8130-ssid="' + v8130Esc(s) + '">' + v8130Esc(s) + '</button>'; }).join('')
          : v8130Esc(v8130T('v8130_wifi_none', null, 'No networks found (bridge may be unavailable).'));
        Array.prototype.forEach.call(nets.querySelectorAll('[data-v8130-ssid]'), function (el) {
          el.onclick = function () { var i = body.querySelector('#v8130Ssid'); if (i) i.value = el.getAttribute('data-v8130-ssid'); };
        });
      });
    };
    var scanBtn = body.querySelector('#v8130WifiScan'); if (scanBtn) scanBtn.onclick = scan;
    var join = body.querySelector('#v8130WifiJoin');
    if (join) join.onclick = function () {
      var ssid = (body.querySelector('#v8130Ssid') || {}).value;
      var pass = (body.querySelector('#v8130Pass') || {}).value;
      v8130WifiConnect(ssid, pass, function (res) {
        v8130Toast(res && res.ok ? v8130T('v8130_wifi_joined', null, 'Connected.') : v8130T('v8130_wifi_failed', null, 'Connection failed.'));
        v8130RenderWifi(body);
      });
    };
    var drop = body.querySelector('#v8130WifiDrop');
    if (drop) drop.onclick = function () {
      v8130Api('/api/wifi/disconnect', {}, function (res) {
        V8130.s.wifi.connected = false; v8130Save(); v8130RenderWifi(body);
      });
    };
  }

  /* ---------------- Network modes ---------------- */
  function v8130SetMode(mode, cb) {
    if (!V8130_MODES.some(function (m) { return m[0] === mode; })) return false;
    V8130.net.mode = mode; V8130.s.net.mode = mode;
    V8130.s.net.changes.unshift({ at: Date.now(), mode: mode });
    V8130.s.net.changes = V8130.s.net.changes.slice(0, 40);
    v8130Save();
    v8130Api('/api/net/mode', { mode: mode }, function (res) { v8130Log('8130 network mode ' + mode); if (cb) cb(res); });
    return true;
  }
  function v8130RenderNet(body) {
    body.className = 'v29-app tester8130-app v8130-net';
    var rows = V8130_MODES.map(function (m) {
      return '<button type="button" class="v8130-mode' + (V8130.net.mode === m[0] ? ' on' : '') +
        '" data-v8130-mode="' + m[0] + '"><b>' + v8130Esc(m[1]) + '</b><small>' +
        v8130Esc(v8130T(m[2], null, m[2])) + '</small></button>';
    }).join('');
    body.innerHTML = v8130Head(v8130T('app_netmode8130', null, 'Network Modes'),
      v8130T('v8130_net_d', null, 'Choose how the bridge reaches the network.'), 'NETWORK') +
      v8130Section(v8130T('v8130_modes', null, 'Available modes'), '<div class="v8130-modes">' + rows + '</div>') +
      '<div class="v8130-actions">' + v8130Btn('v8130NetProbe', v8130T('v8130_probe', null, 'Probe')) + '</div>' +
      '<div class="v8130-note" id="v8130NetNote">' + v8130Esc(v8130T('v8130_net_current', { m: V8130.net.mode }, 'Current: {m}')) + '</div>';
    Array.prototype.forEach.call(body.querySelectorAll('[data-v8130-mode]'), function (el) {
      el.onclick = function () { v8130SetMode(el.getAttribute('data-v8130-mode')); v8130RenderNet(body); };
    });
    var probe = body.querySelector('#v8130NetProbe');
    if (probe) probe.onclick = function () {
      V8130.s.net.probes++; v8130Save();
      v8130Api('/api/bridge/status', null, function (res) {
        var note = body.querySelector('#v8130NetNote');
        if (note) note.textContent = res && res.ok
          ? (v8130T('v8130_net_ok', { ip: res.localIp || '-', mode: V8130.net.mode }, 'Online · {ip} · {mode}'))
          : v8130T('v8130_net_fail', null, 'Bridge offline.');
      });
    };
  }

  /* ---------------- Super hub ---------------- */
  function v8130RenderHub(body) {
    body.className = 'v29-app tester8130-app v8130-hub';
    var links = [['arcade8130', 'app_arcade8130'], ['device8130', 'app_device8130'],
      ['wifi8130', 'app_wifi8130'], ['netmode8130', 'app_netmode8130']];
    body.innerHTML = v8130Head(v8130T('app_superhub8130', null, '8130 Hub'),
      v8130T('v8130_hub_d', null, 'Everything added in this build.'), 'SUPER') +
      '<div class="v8130-links">' + links.map(function (p) {
        return '<button type="button" class="v8130-link" data-v8130-open="' + p[0] + '">' +
          v8130Esc(v8130T(p[1], null, p[0])) + '</button>';
      }).join('') + '</div>' +
      v8130Section(v8130T('v8130_audit', null, 'Audit'),
        '<div class="v8130-kv"><span>' + v8130Esc(v8130T('v8130_flags_on', null, 'Flags on')) + '</span><b>' + v8130OnCount() + '/' + V8130_KEYS.length + '</b></div>' +
        '<div class="v8130-kv"><span>' + v8130Esc(v8130T('v8130_plays', null, 'Games played')) + '</span><b>' + V8130.s.games.plays + '</b></div>' +
        '<div class="v8130-kv"><span>' + v8130Esc(v8130T('v8130_wifi_connects', null, 'Wi-Fi connects')) + '</span><b>' + V8130.s.wifi.connects + '</b></div>' +
        '<div class="v8130-kv"><span>' + v8130Esc(v8130T('v8130_net_mode', null, 'Network mode')) + '</span><b>' + v8130Esc(V8130.net.mode) + '</b></div>') +
      '<div class="v8130-actions">' + v8130Btn('v8130Export', v8130T('v8130_export', null, 'Export audit')) + '</div>';
    Array.prototype.forEach.call(body.querySelectorAll('[data-v8130-open]'), function (el) {
      el.onclick = function () {
        if (typeof AppWindows !== 'undefined' && AppWindows.open) AppWindows.open(el.getAttribute('data-v8130-open'));
      };
    });
    var exp = body.querySelector('#v8130Export');
    if (exp) exp.onclick = v8130Export;
  }
  function v8130FullAudit() {
    return {
      build: VTESTER8130.version,
      flags: { enabled: v8130OnCount(), total: V8130_KEYS.length },
      games: { plays: V8130.s.games.plays, scores: V8130.s.games.scores },
      device: { reads: V8130.s.device.reads, snapshot: V8130.s.device.snapshot },
      wifi: { ssid: V8130.s.wifi.ssid, connected: V8130.s.wifi.connected, scans: V8130.s.wifi.scans, connects: V8130.s.wifi.connects },
      net: { mode: V8130.net.mode, changes: V8130.s.net.changes.length, probes: V8130.s.net.probes },
      opens: V8130.s.audit.opens
    };
  }
  function v8130Export() {
    var a = v8130FullAudit();
    v8130Log('8130 export: games=' + a.games.plays + ' wifi=' + a.wifi.connects + ' net=' + a.net.mode);
    v8130Toast(v8130T('v8130_export_done', null, 'Audit exported to the debug log.'));
    return a;
  }

  /* ---------------- Browser Wi-Fi injection ---------------- */
  function v8130BrowserWifi(body, type) {
    if (type !== 'browserx' && type !== 'edge' && type !== 'browser') return false;
    if (!body || typeof body.insertAdjacentHTML !== 'function') return false;
    var a = v8130FullAudit();
    body.insertAdjacentHTML('afterbegin',
      '<div class="v8130-bwifi"><span>' + v8130Esc(v8130T('v8130_bwifi', null, 'Wi-Fi')) + '</span>' +
      '<b>' + v8130Esc(a.wifi.ssid || v8130T('v8130_wifi_off', null, 'Disconnected')) + '</b>' +
      '<button type="button" id="v8130BwifiOpen">' + v8130Esc(v8130T('v8130_open', null, 'Open')) + '</button></div>');
    var btn = body.querySelector('#v8130BwifiOpen');
    if (btn) btn.onclick = function () {
      if (typeof AppWindows !== 'undefined' && AppWindows.open) AppWindows.open('wifi8130');
    };
    return true;
  }

  var V8130_RENDER = {
    arcade8130: v8130RenderArcade,
    device8130: v8130RenderDevice,
    wifi8130: v8130RenderWifi,
    netmode8130: v8130RenderNet,
    superhub8130: v8130RenderHub
  };

  /* ---------------- Hooks ---------------- */
  if (typeof AppWindows !== 'undefined' && typeof AppWindows._renderContent === 'function') {
    var v8130ContentOld = AppWindows._renderContent;
    AppWindows._renderContent = function (win, type, opts) {
      var out = v8130ContentOld.apply(this, arguments);
      if (V8130_RENDER[type]) { v8130Note(type); return V8130_RENDER[type](win.querySelector('.win-body'), opts); }
      if (v8130Flag('browserWifi') && win) v8130BrowserWifi(win.querySelector('.win-body'), type);
      return out;
    };
    V8130.renderWrapper = true;
  }
  if (typeof V27 !== 'undefined') V27.types = V27.types.concat(VTESTER8130.types);
  if (typeof V231_CATS !== 'undefined') {
    V231_CATS.arcade8130 = 'entertainment';
    V231_CATS.device8130 = 'system';
    V231_CATS.wifi8130 = 'system';
    V231_CATS.netmode8130 = 'system';
    V231_CATS.superhub8130 = 'system';
  }

  var V8130_ARGS = ['arcade', 'deviceProbe', 'wifiScan', 'wifiStatus', 'wifiConnect', 'wifiDrop', 'netMode', 'netProbe'];
  if (typeof C4_GROUPS !== 'undefined') {
    C4_GROUPS.super8130 = V8130_ARGS.slice();
    if (typeof C4_GROUP_LABEL !== 'undefined') C4_GROUP_LABEL.super8130 = 'c4_g_super8130';
  }
  if (typeof C4_ARGS !== 'undefined') {
    V8130_ARGS.forEach(function (a) { if (C4_ARGS.indexOf(a) < 0) C4_ARGS.push(a); });
  }
  if (typeof t4123RunArg === 'function') {
    var v8130ArgOld = t4123RunArg;
    t4123RunArg = function (cmd, value) {
      var c = String(cmd || '');
      var apps = { arcade: 'arcade8130', deviceProbe: 'device8130', wifiScan: 'wifi8130', wifiStatus: 'wifi8130', netProbe: 'netmode8130' };
      if (apps[c]) { if (typeof AppWindows !== 'undefined' && AppWindows.open) AppWindows.open(apps[c]); v8130Log('8130: opened ' + apps[c]); return; }
      if (c === 'wifiConnect') { v8130WifiConnect(String(value || ''), String(arguments[2] || ''), function (r) { v8130Log('8130 wifi connect -> ' + (r && r.ok ? 'ok' : 'fail')); }); return; }
      if (c === 'wifiDrop') { v8130Api('/api/wifi/disconnect', {}, function () { v8130Log('8130 wifi dropped'); }); return; }
      if (c === 'netMode') { v8130SetMode(String(value || 'bridge')); return; }
      return v8130ArgOld.apply(this, arguments);
    };
  }

  /* ---------------- Boot & expose ---------------- */
  v8130Load();
  window.__simulator8130 = {
    version: VTESTER8130.version,
    release: VTESTER8130.release,
    apps: VTESTER8130.types.slice(),
    render: V8130_RENDER,
    flags: { all: V8130_KEYS.slice(), groups: V8130_ORDER.slice(), is: v8130Flag, set: v8130SetFlag, count: v8130OnCount },
    games: {
      ids: V8130_GAMES.map(function (g) { return g[0]; }),
      start: function (body, id) { v8130StartGame(body, id); },
      scores: function () { return V8130.s.games.scores; },
      plays: function () { return V8130.s.games.plays; }
    },
    device: { browser: v8130BrowserDevice, parse: v8130ParseDevice, snapshot: function () { return V8130.s.device.snapshot; }, reads: function () { return V8130.s.device.reads; } },
    wifi: { parseList: v8130ParseWifiList, parseStatus: v8130ParseWifiStatus, connect: v8130WifiConnect, state: function () { return V8130.s.wifi; }, browserInject: v8130BrowserWifi },
    net: { modes: V8130_MODES.map(function (m) { return m[0]; }), current: function () { return V8130.net.mode; }, set: v8130SetMode, changes: function () { return V8130.s.net.changes.slice(); } },
    audit: v8130FullAudit,
    export: v8130Export,
    state: V8130
  };
