  /* ============================================================
     v29.0 — ULTRA UPDATE
     性能与稳定性 / 新应用与命令 / 主题预设 / 本地化与文件增强
     新应用定时器统一登记，窗口关闭即清理；页面隐藏时暂停动效与采样
     ============================================================ */
  var V29 = {
    key: 'win11_v29_state',
    types: ['sysmon', 'clipvault', 'focustimer', 'filesearch'],
    timers: {}
  };

  function v29Default() {
    return { clips: [], focusSecs: 25 * 60 };
  }
  function v29Load() {
    var s = v29Default();
    try {
      var raw = localStorage.getItem(V29.key);
      if (!raw) return s;
      var p = JSON.parse(raw);
      if (Array.isArray(p.clips)) s.clips = p.clips.slice(0, 100);
      if (typeof p.focusSecs === 'number') s.focusSecs = Math.max(60, Math.min(1800, p.focusSecs));
    } catch (e) {}
    return s;
  }
  function v29Save() {
    try { localStorage.setItem(V29.key, JSON.stringify(V29.s)); } catch (e) {}
  }
  V29.s = v29Load();

  function v29Esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function v29Clock(sec) {
    var m = Math.floor(sec / 60), s = sec % 60;
    return String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
  }
  function v29Walk(arr, min, max) {
    var last = arr.length ? arr[arr.length - 1] : (min + max) / 2;
    var next = Math.max(min, Math.min(max, last + (Math.random() - .5) * (max - min) * .34));
    arr.push(next); if (arr.length > 40) arr.shift();
    return arr;
  }
  function v29Points(arr, w, h, max) {
    return arr.map(function (v, i) {
      var x = arr.length > 1 ? (i / (arr.length - 1)) * w : 0;
      var y = h - Math.max(0, Math.min(1, v / max)) * h;
      return x.toFixed(1) + ',' + y.toFixed(1);
    }).join(' ');
  }
  function v29ClearTimer(id) {
    if (V29.timers[id]) { clearInterval(V29.timers[id]); delete V29.timers[id]; }
  }

  /* ---------- 系统监视器 ---------- */
  function v29RenderSysMon(body, win) {
    var id = win.dataset.id;
    v29ClearTimer(id);
    body.className = 'v29-app v29-sysmon';
    var hist = { cpu: [], mem: [], net: [] };
    ['cpu', 'mem', 'net'].forEach(function (k) { for (var i = 0; i < 24; i++) v29Walk(hist[k], 8, k === 'mem' ? 80 : 95); });
    body.innerHTML =
      '<div class="v29-head"><div><h2 data-i18n="app_sysmon">' + v29Esc(_t('app_sysmon')) + '</h2>' +
        '<p data-i18n="v29_sysmon_sub">' + v29Esc(_t('v29_sysmon_sub')) + '</p></div>' +
        '<span class="v29-live">LIVE</span></div>' +
      '<div class="v29-metrics">' +
        ['cpu', 'mem', 'net'].map(function (k) {
          return '<div class="v29-metric"><span data-i18n="v29_sysmon_' + k + '">' + v29Esc(_t('v29_sysmon_' + k)) + '</span>' +
            '<b id="v29Val' + k + '">--%</b></div>';
        }).join('') +
      '</div>' +
      '<div class="v29-chart"><svg viewBox="0 0 320 120" preserveAspectRatio="none">' +
        '<polyline id="v29CpuLine" fill="none" stroke="#0067c0" stroke-width="2"/>' +
        '<polyline id="v29MemLine" fill="none" stroke="#8b5cf6" stroke-width="2"/>' +
        '<polyline id="v29NetLine" fill="none" stroke="#0f7b3f" stroke-width="2"/>' +
      '</svg></div>' +
      '<div class="v29-legend"><span><i style="background:#0067c0"></i>' + v29Esc(_t('v29_sysmon_cpu')) + '</span>' +
        '<span><i style="background:#8b5cf6"></i>' + v29Esc(_t('v29_sysmon_mem')) + '</span>' +
        '<span><i style="background:#0f7b3f"></i>' + v29Esc(_t('v29_sysmon_net')) + '</span></div>';
    var lines = {
      cpu: body.querySelector('#v29CpuLine'), mem: body.querySelector('#v29MemLine'), net: body.querySelector('#v29NetLine')
    };
    function tick() {
      if (!body.isConnected) { v29ClearTimer(id); return; }
      if (document.hidden) return;
      ['cpu', 'mem', 'net'].forEach(function (k) {
        v29Walk(hist[k], 8, k === 'mem' ? 80 : 95);
        var val = Math.round(hist[k][hist[k].length - 1]);
        var b = body.querySelector('#v29Val' + k);
        if (b) b.textContent = val + '%';
        if (lines[k]) lines[k].setAttribute('points', v29Points(hist[k], 320, 120, k === 'mem' ? 80 : 100));
      });
    }
    tick();
    V29.timers[id] = setInterval(tick, 1200);
  }

  /* ---------- 剪贴板库 ---------- */
  function v29RenderClipVault(body) {
    body.className = 'v29-app v29-clipvault';
    body.innerHTML =
      '<div class="v29-head"><div><h2 data-i18n="app_clipvault">' + v29Esc(_t('app_clipvault')) + '</h2>' +
        '<p data-i18n="v29_clip_sub">' + v29Esc(_t('v29_clip_sub')) + '</p></div></div>' +
      '<div class="v29-clip-new"><textarea id="v29ClipInput" rows="3" placeholder="' + v29Esc(_t('v29_clip_ph')) + '"></textarea>' +
        '<button type="button" class="btn primary" id="v29ClipAdd" data-i18n="v29_clip_add">' + v29Esc(_t('v29_clip_add')) + '</button></div>' +
      '<div class="v29-clip-list" id="v29ClipList"></div>';
    var input = body.querySelector('#v29ClipInput');
    var list = body.querySelector('#v29ClipList');
    function render() {
      if (!V29.s.clips.length) {
        list.innerHTML = '<div class="v28-empty" data-i18n="v29_clip_empty">' + v29Esc(_t('v29_clip_empty')) + '</div>';
        return;
      }
      list.innerHTML = V29.s.clips.map(function (c, i) {
        return '<div class="v29-clip-item"><pre>' + v29Esc(c.slice(0, 300)) + '</pre>' +
          '<div><button type="button" class="btn" data-clip-copy="' + i + '" data-i18n="v29_clip_copy">' + v29Esc(_t('v29_clip_copy')) + '</button>' +
          '<button type="button" class="btn" data-clip-del="' + i + '" data-i18n="v29_clip_del">' + v29Esc(_t('v29_clip_del')) + '</button></div></div>';
      }).join('');
    }
    body.querySelector('#v29ClipAdd').onclick = function () {
      var v = input.value.trim();
      if (!v) return;
      V29.s.clips.unshift(v.slice(0, 4000));
      V29.s.clips = V29.s.clips.slice(0, 100);
      input.value = ''; v29Save(); render();
    };
    body.onclick = function (e) {
      var c = e.target.closest('[data-clip-copy]');
      if (c) {
        var text = V29.s.clips[Number(c.dataset.clipCopy)];
        if (typeof v28Copy === 'function') v28Copy(text);
        toast(_t('v29_clip_copied')); return;
      }
      var d = e.target.closest('[data-clip-del]');
      if (d) { V29.s.clips.splice(Number(d.dataset.clipDel), 1); v29Save(); render(); }
    };
    render();
  }

  /* ---------- 专注计时器 ---------- */
  function v29RenderFocusTimer(body, win) {
    var id = win.dataset.id;
    v29ClearTimer(id);
    var total = V29.s.focusSecs;
    body.className = 'v29-app v29-focustimer';
    body.innerHTML =
      '<div class="v29-head"><div><h2 data-i18n="app_focustimer">' + v29Esc(_t('app_focustimer')) + '</h2>' +
        '<p data-i18n="v29_focus_sub">' + v29Esc(_t('v29_focus_sub')) + '</p></div></div>' +
      '<div class="v29-timer" id="v29TimerText">' + v29Clock(total) + '</div>' +
      '<div class="v29-focus-btns">' +
        '<button type="button" class="btn primary" id="v29FocusToggle" data-i18n="v29_focus_start">' + v29Esc(_t('v29_focus_start')) + '</button>' +
        '<button type="button" class="btn" id="v29FocusReset" data-i18n="v29_focus_reset">' + v29Esc(_t('v29_focus_reset')) + '</button>' +
        '<button type="button" class="btn" data-focus-set="1500">25</button>' +
        '<button type="button" class="btn" data-focus-set="300">05</button>' +
        '<button type="button" class="btn" data-focus-set="60">01</button>' +
      '</div>';
    var text = body.querySelector('#v29TimerText');
    var toggle = body.querySelector('#v29FocusToggle');
    var left = total, running = false;
    function paint() { text.textContent = v29Clock(left); }
    function stop() { running = false; v29ClearTimer(id); toggle.textContent = _t('v29_focus_start'); }
    toggle.onclick = function () {
      if (running) { stop(); return; }
      running = true; toggle.textContent = _t('v29_focus_pause');
      V29.timers[id] = setInterval(function () {
        if (!body.isConnected) { stop(); return; }
        if (document.hidden) return;
        left--; if (left <= 0) { left = total; stop(); toast(_t('v29_focus_done')); }
        V29.s.focusSecs = total; v29Save(); paint();
      }, 1000);
    };
    body.querySelector('#v29FocusReset').onclick = function () { stop(); left = total; paint(); };
    body.onclick = function (e) {
      var b = e.target.closest('[data-focus-set]');
      if (!b) return;
      stop(); total = Number(b.dataset.focusSet); left = total; paint();
      V29.s.focusSecs = total; v29Save();
    };
    paint();
  }

  /* ---------- 文件搜索 ---------- */
  function v29RenderFileSearch(body) {
    body.className = 'v29-app v29-filesearch';
    body.innerHTML =
      '<div class="v29-head"><div><h2 data-i18n="app_filesearch">' + v29Esc(_t('app_filesearch')) + '</h2>' +
        '<p data-i18n="v29_fs_sub">' + v29Esc(_t('v29_fs_sub')) + '</p></div></div>' +
      '<div class="v29-fs-bar"><input id="v29FsQuery" type="search" placeholder="' + v29Esc(_t('v29_fs_ph')) + '">' +
        '<select id="v29FsSort"><option value="name">' + v29Esc(_t('v29_fs_name')) + '</option>' +
        '<option value="size">' + v29Esc(_t('v29_fs_size')) + '</option>' +
        '<option value="date">' + v29Esc(_t('v29_fs_date')) + '</option></select>' +
        '<button type="button" class="btn" id="v29FsOpen" data-i18n="v29_fs_open">' + v29Esc(_t('v29_fs_open')) + '</button></div>' +
      '<div class="v29-fs-count" id="v29FsCount"></div>' +
      '<div class="v29-fs-list" id="v29FsList"></div>';
    var q = body.querySelector('#v29FsQuery');
    var sort = body.querySelector('#v29FsSort');
    var list = body.querySelector('#v29FsList');
    var count = body.querySelector('#v29FsCount');
    function render() {
      var needle = (q.value || '').trim().toLowerCase();
      var items = (typeof V28 !== 'undefined' && V28.files ? V28.files : []).filter(function (f) {
        return !needle || f.name.toLowerCase().indexOf(needle) >= 0 || v28Ext(f.name).indexOf(needle) >= 0;
      });
      if (sort.value === 'size') items = items.slice().sort(function (a, b) { return (b.size || 0) - (a.size || 0); });
      else if (sort.value === 'date') items = items.slice().sort(function (a, b) { return (b.lastModified || 0) - (a.lastModified || 0); });
      else items = items.slice().sort(function (a, b) { return a.name.localeCompare(b.name); });
      count.textContent = items.length + ' / ' + ((typeof V28 !== 'undefined' && V28.files) ? V28.files.length : 0);
      var frag = document.createDocumentFragment();
      if (!items.length) {
        var empty = document.createElement('div');
        empty.className = 'v28-empty'; empty.textContent = _t('v29_fs_empty');
        frag.appendChild(empty);
      } else {
        items.slice(0, 300).forEach(function (f) {
          var row = document.createElement('div'); row.className = 'v29-fs-item';
          var name = document.createElement('span'); name.textContent = f.name;
          var meta = document.createElement('small'); meta.textContent = v28Size(f.size) + ' · ' + new Date(f.lastModified).toLocaleDateString();
          var right = document.createElement('b'); right.textContent = '.' + v28Ext(f.name);
          row.appendChild(name); row.appendChild(meta); row.appendChild(right);
          frag.appendChild(row);
        });
      }
      list.textContent = ''; list.appendChild(frag);
    }
    q.addEventListener('input', render);
    sort.addEventListener('change', render);
    body.querySelector('#v29FsOpen').onclick = function () { AppWindows.open('realfiles'); };
    render();
  }

  /* ---------- 接入 AppWindows ---------- */
  var v29RenderOld = AppWindows._renderContent;
  AppWindows._renderContent = function (win, type, opts) {
    var body = win.querySelector('.win-body');
    if (type === 'sysmon') return v29RenderSysMon(body, win);
    if (type === 'clipvault') return v29RenderClipVault(body);
    if (type === 'focustimer') return v29RenderFocusTimer(body, win);
    if (type === 'filesearch') return v29RenderFileSearch(body);
    return v29RenderOld.call(this, win, type, opts);
  };
  var v29TitleOld = AppWindows._defaultTitle;
  AppWindows._defaultTitle = function (type) {
    var map = {
      sysmon: _t('app_sysmon'), clipvault: _t('app_clipvault'),
      focustimer: _t('app_focustimer'), filesearch: _t('app_filesearch')
    };
    return map[type] || v29TitleOld.call(this, type);
  };
  var v29IconOld = AppWindows._defaultIcon;
  AppWindows._defaultIcon = function (type) {
    var ic = {
      sysmon: '<svg viewBox="0 0 16 16"><path d="M2 12l3-4 3 2 3-6 3 3" fill="none" stroke="#0067c0" stroke-width="1.5"/></svg>',
      clipvault: '<svg viewBox="0 0 16 16"><rect x="3" y="2" width="10" height="12" rx="2" fill="#5c2d91"/><path d="M5 6h6M5 9h6" stroke="#fff" stroke-width="1.2"/></svg>',
      focustimer: '<svg viewBox="0 0 16 16"><circle cx="8" cy="8.5" r="5.5" fill="none" stroke="#0f7b3f" stroke-width="1.4"/><path d="M8 5v3.5l2 1.2" stroke="#0f7b3f" stroke-width="1.3"/></svg>',
      filesearch: '<svg viewBox="0 0 16 16"><circle cx="7" cy="7" r="4" fill="none" stroke="#0067c0" stroke-width="1.4"/><path d="M10 10l4 4" stroke="#0067c0" stroke-width="1.4"/></svg>'
    };
    return ic[type] || v29IconOld.call(this, type);
  };
  if (typeof V231_CATS !== 'undefined') {
    V231_CATS.sysmon = 'system';
    V231_CATS.clipvault = 'productivity';
    V231_CATS.focustimer = 'productivity';
    V231_CATS.filesearch = 'system';
  }

  /* 定时器清理：关闭窗口时立即释放 */
  var v29DisposeOld = AppWindows._onDispose;
  AppWindows._onDispose = function (win, id) {
    v29ClearTimer(id);
    if (typeof v29DisposeOld === 'function') v29DisposeOld(win, id);
  };

  /* ---------- 命令面板扩展 ---------- */
  var v29CommandsOld = v27Commands;
  v27Commands = function () {
    return v29CommandsOld().concat([
      { id: 'app:sysmon', group: 'apps', label: _t('app_sysmon'), mark: 'M' },
      { id: 'app:clipvault', group: 'apps', label: _t('app_clipvault'), mark: 'V' },
      { id: 'app:focustimer', group: 'apps', label: _t('app_focustimer'), mark: '⏱' },
      { id: 'app:filesearch', group: 'apps', label: _t('app_filesearch'), mark: '?' },
      { id: 'act:pause', group: 'actions', label: _t('v29_act_pause'), mark: '❚❚' },
      { id: 'act:fluent', group: 'actions', label: _t('v29_act_fluent'), mark: '◈' }
    ]);
  };
  var v29RunOld = v27RunCommand;
  v27RunCommand = function (id) {
    if (id === 'act:pause') { document.body.classList.toggle('v29-paused'); toast(_t('v29_pause_done')); return; }
    if (id === 'act:fluent') {
      state.theme.accent = '#0067c0'; state.theme.wall = 1;
      state.uiDensity = 'comfortable'; state.aeroGlass = true; state.uiPreset = 'fluent';
      applyTheme(); savePrefs(); toast(_t('set_saved')); return;
    }
    return v29RunOld(id);
  };

  /* ---------- 性能：隐藏页面暂停动效 ---------- */
  document.addEventListener('visibilitychange', function () {
    document.body.classList.toggle('v29-hidden', !!document.hidden);
  });
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.body.classList.add('v29-paused');
  }

  document.addEventListener('langchange', function () {
    $$('.app-window').forEach(function (win) {
      if (V29.types.indexOf(win.dataset.type) >= 0) {
        AppWindows._renderContent(win, win.dataset.type, {});
      }
    });
    _apply();
  });
