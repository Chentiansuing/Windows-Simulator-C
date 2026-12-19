  /* ============================================================
     Windows Simulator Tester 26310.7130
     First Developer Release | December, 2026
     Unified feature flags (all ON by default) + interaction/hardware
     subsystem rewrite. Legacy 6438 entry points delegate to SimEngine.
     ============================================================ */
  var VTESTER7130 = {
    version: '36.0.26310.7130',
    release: 'First Developer Release | December, 2026',
    types: ['devrelease'],
    key: 'win11_tester7130_state'
  };
  var V7130_GROUPS = {
    ui: ['fluentMaterials', 'animations', 'soundEffects', 'darkModeSync', 'taskbarGlass', 'startSuggestions', 'themePresets', 'aeroGlass'],
    apps: ['fileManager', 'weather2', 'dateHub', 'copilotExt', 'installSim', 'browserUltra', 'repairCenter', 'fixVerify'],
    resilience: ['safeEval', 'urlGuard', 'linkGuard', 'fetchAbort', 'sessionHealing', 'timerCleanup', 'storageSanitize', 'errorBoundaries'],
    developer: ['debugApi', 'diagnostics', 'commandPalette', 'jsonExport', 'liveAudit', 'apiList', 'perfCounters', 'hookTrace'],
    experimental: ['feedbackCenter', 'hardwareReadout', 'powerFx', 'searchFx', 'updateFx', 'bsodChance', 'copilotStream', 'windowSnap']
  };
  var V7130_GROUP_ORDER = ['ui', 'apps', 'resilience', 'developer', 'experimental'];
  var V7130_DEFAULT = {};
  V7130_GROUP_ORDER.forEach(function (g) {
    V7130_GROUPS[g].forEach(function (k) { V7130_DEFAULT[k] = true; });
  });
  var V7130_KEYS = Object.keys(V7130_DEFAULT);
  var V7130 = { s: { flags: {}, tab: 'flags' } };

  function v7130T(k, ctx) {
    var v = _t(k, ctx) || k;
    if (ctx && typeof ctx === 'object') {
      Object.keys(ctx).forEach(function (key) {
        v = String(v).split('{' + key + '}').join(String(ctx[key]));
      });
    }
    return v;
  }
  function v7130Esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function v7130Toast(msg) { if (typeof toast === 'function') { try { toast(msg); } catch (e) {} } }
  function v7130Load() {
    V7130.s = { flags: {}, tab: 'flags' };
    V7130_KEYS.forEach(function (k) { V7130.s.flags[k] = true; });
    try {
      var raw = JSON.parse(localStorage.getItem(VTESTER7130.key) || '{}');
      if (raw && typeof raw === 'object') {
        if (V7130_GROUP_ORDER.indexOf(raw.tab) >= 0) V7130.s.tab = raw.tab;
        if (raw.flags && typeof raw.flags === 'object') {
          V7130_KEYS.forEach(function (k) {
            if (typeof raw.flags[k] === 'boolean') V7130.s.flags[k] = raw.flags[k];
          });
        }
      }
    } catch (e) {}
    v7130Sync();
  }
  function v7130Save() {
    try { localStorage.setItem(VTESTER7130.key, JSON.stringify(V7130.s)); } catch (e) {}
  }
  function v7130Flag(k) {
    return Object.prototype.hasOwnProperty.call(V7130.s.flags, k) ? V7130.s.flags[k] === true : V7130_DEFAULT[k] === true;
  }
  function v7130SetFlag(k, on) {
    if (V7130_KEYS.indexOf(k) < 0) return false;
    V7130.s.flags[k] = !!on;
    v7130Save();
    v7130Sync();
    return true;
  }
  function v7130OnCount() {
    return V7130_KEYS.filter(v7130Flag).length;
  }
  function v7130LegacyFlag() {
    return !!(typeof V36PB !== 'undefined' && V36PB.s && V36PB.s.flags && V36PB.s.flags.hardwareScale);
  }
  function v7130Sync() {
    // Flags become the single source of truth for the rewritten subsystems.
    if (typeof V6438 !== 'undefined') {
      V6438.s.sound = v7130Flag('soundEffects');
      V6438.s.bsodEnabled = v7130Flag('bsodChance');
      if (typeof v6438Save === 'function') v6438Save();
    }
  }
  function v7130Download(data, name) {
    try {
      var url = URL.createObjectURL(new Blob([data], { type: 'application/json;charset=utf-8' }));
      var a = document.createElement('a'); a.href = url; a.download = name;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
    } catch (e) {}
  }

  /* ============================================================
     SimEngine — rewritten interaction / hardware / BSOD subsystem.
     Self-contained; no calls back into the legacy implementations.
     ============================================================ */
  var SimEngine = { FX: {}, Hardware: {}, BSOD: {}, Flags: {}, Audit: {} };

  /* ---- FX: synthesised sound + motion ---- */
  SimEngine.FX.context = null;
  SimEngine.FX.last = {};
  SimEngine.FX.ctx = function () {
    if (SimEngine.FX.context) return SimEngine.FX.context;
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    try { SimEngine.FX.context = new AC(); } catch (e) { return null; }
    return SimEngine.FX.context;
  };
  SimEngine.FX.tone = function (freq, endFreq, delay, duration, volume, wave) {
    var ctx = SimEngine.FX.ctx();
    if (!ctx) return;
    try {
      if (ctx.state === 'suspended' && typeof ctx.resume === 'function') ctx.resume();
      var t0 = ctx.currentTime + delay;
      var osc = ctx.createOscillator(), gain = ctx.createGain();
      osc.type = wave || 'sine';
      osc.frequency.setValueAtTime(freq, t0);
      if (endFreq && endFreq !== freq) osc.frequency.exponentialRampToValueAtTime(endFreq, t0 + duration);
      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.exponentialRampToValueAtTime(volume || 0.045, t0 + 0.018);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
      osc.connect(gain); gain.connect(ctx.destination);
      osc.start(t0); osc.stop(t0 + duration + 0.02);
    } catch (e) {}
  };
  SimEngine.FX.sound = function (kind) {
    if (!v7130Flag('soundEffects')) return;
    var now = Date.now();
    if (SimEngine.FX.last[kind] && now - SimEngine.FX.last[kind] < 180) return;
    SimEngine.FX.last[kind] = now;
    var tone = SimEngine.FX.tone;
    if (kind === 'poweroff') { tone(620, 180, 0, 0.32, 0.055, 'sine'); tone(310, 110, 0.1, 0.38, 0.03, 'triangle'); }
    else if (kind === 'restart') { tone(330, 660, 0, 0.16, 0.045, 'triangle'); tone(520, 880, 0.15, 0.2, 0.04, 'sine'); }
    else if (kind === 'update') { [440, 554, 659, 880].forEach(function (f, i) { tone(f, f, i * 0.09, 0.13, 0.035, 'sine'); }); }
    else if (kind === 'search') { tone(960, 1180, 0, 0.075, 0.025, 'sine'); }
    else if (kind === 'feedback') { [523, 784].forEach(function (f, i) { tone(f, f, i * 0.1, 0.2, 0.04, 'sine'); }); }
    else if (kind === 'bsod') { tone(180, 90, 0, 0.55, 0.075, 'square'); tone(120, 70, 0.12, 0.6, 0.04, 'sawtooth'); }
  };
  SimEngine.FX.pulse = function (el, cls, ms) {
    if (!el) return;
    el.classList.remove(cls);
    void el.offsetWidth;
    el.classList.add(cls);
    setTimeout(function () { el.classList.remove(cls); }, ms);
  };
  SimEngine.FX.motion = function (kind) {
    if (kind === 'power' && !v7130Flag('powerFx')) return;
    if (kind === 'search' && !v7130Flag('searchFx')) return;
    if (kind === 'update' && !v7130Flag('updateFx')) return;
    if (kind === 'power') SimEngine.FX.pulse($('#powerScreen'), 'v6438-power-fx', 2400);
    else if (kind === 'search') {
      SimEngine.FX.pulse($('#startSearch'), 'v6438-search-fx', 650);
      SimEngine.FX.pulse($('#allAppsList'), 'v6438-reveal-fx', 480);
    } else if (kind === 'update') SimEngine.FX.pulse($('#v18UpdProgress'), 'v6438-update-fx', 1400);
    SimEngine.FX.pulse(document.documentElement, 'v6438-fx-' + kind, 1000);
  };

  /* ---- Hardware: browser-exposed readout + tiered profile ---- */
  SimEngine.Hardware.webgl = function () {
    var out = { vendor: '', renderer: '' };
    try {
      var canvas = document.createElement('canvas');
      var gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      if (!gl) return out;
      var ext = gl.getExtension('WEBGL_debug_renderer_info');
      if (ext) {
        out.vendor = String(gl.getParameter(ext.UNMASKED_VENDOR_WEBGL) || '');
        out.renderer = String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) || '');
      } else {
        out.vendor = String(gl.getParameter(gl.VENDOR) || '');
        out.renderer = String(gl.getParameter(gl.RENDERER) || '');
      }
      var lose = gl.getExtension('WEBGL_lose_context');
      if (lose) lose.loseContext();
      canvas.width = 1; canvas.height = 1;
    } catch (e) {}
    return out;
  };
  SimEngine.Hardware.score = function (hw) {
    var score = 0;
    score += Math.min(40, (hw.cores || 4) * 4);
    score += Math.min(30, (hw.deviceMemoryGB || 4) * 3);
    score += (hw.pixelRatio && hw.pixelRatio >= 2) ? 10 : 5;
    score += (hw.webgl && hw.webgl.renderer) ? 10 : 0;
    score += (hw.effectiveType === '4g') ? 10 : 4;
    return Math.min(100, score);
  };
  SimEngine.Hardware.read = function () {
    var conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection || null;
    var ua = navigator.userAgentData || null;
    var heap = null;
    try { heap = performance && performance.memory ? Math.round(performance.memory.totalJSHeapSize / 1048576) : null; } catch (e) {}
    var hw = {
      readAt: new Date().toISOString(),
      cores: typeof navigator.hardwareConcurrency === 'number' ? navigator.hardwareConcurrency : null,
      deviceMemoryGB: typeof navigator.deviceMemory === 'number' ? navigator.deviceMemory : null,
      pixelRatio: typeof window.devicePixelRatio === 'number' ? window.devicePixelRatio : null,
      screen: screen && screen.width ? screen.width + 'x' + screen.height : null,
      available: screen && screen.availWidth ? screen.availWidth + 'x' + screen.availHeight : null,
      colorDepth: screen && screen.colorDepth ? screen.colorDepth : null,
      touchPoints: typeof navigator.maxTouchPoints === 'number' ? navigator.maxTouchPoints : null,
      platform: ua && ua.platform ? ua.platform : null,
      architecture: ua && ua.architecture ? ua.architecture : null,
      effectiveType: conn && conn.effectiveType ? conn.effectiveType : null,
      downlinkMbps: conn && typeof conn.downlink === 'number' ? conn.downlink : null,
      saveData: conn && typeof conn.saveData === 'boolean' ? conn.saveData : null,
      jsHeapMB: heap,
      timezone: (function () { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || null; } catch (e) { return null; } })(),
      languages: (navigator.languages && navigator.languages.length ? navigator.languages.slice(0, 5) : [navigator.language]).filter(Boolean),
      webgl: SimEngine.Hardware.webgl()
    };
    hw.score = SimEngine.Hardware.score(hw);
    hw.tier = hw.score >= 75 ? 'high' : hw.score >= 45 ? 'medium' : 'low';
    if (typeof V6438 !== 'undefined') V6438.hw = hw;
    return hw;
  };
  SimEngine.Hardware.profile = function () {
    var hw = (typeof V6438 !== 'undefined' && V6438.hw) || SimEngine.Hardware.read();
    var enabled = v7130LegacyFlag();
    var speed = hw.tier === 'high' ? 0.7 : hw.tier === 'low' ? 1.5 : 1;
    return {
      enabled: enabled,
      tier: enabled ? hw.tier : 'balanced',
      score: hw.score,
      motionSpeed: enabled ? speed : 1,
      fxLevel: enabled ? (hw.tier === 'high' ? 'full' : hw.tier === 'low' ? 'lite' : 'standard') : 'standard',
      updateFeel: enabled ? (hw.tier === 'high' ? 'snappy' : hw.tier === 'low' ? 'economy' : 'standard') : 'standard'
    };
  };
  SimEngine.Hardware.apply = function () {
    var p = SimEngine.Hardware.profile();
    try { document.documentElement.style.setProperty('--v6438-speed', String(p.motionSpeed)); } catch (e) {}
    try { document.body.setAttribute('data-v6438-tier', p.tier); } catch (e) {}
    return p;
  };

  /* ---- BSOD: single 0.5% probability engine ---- */
  SimEngine.BSOD.rate = 0.005;
  SimEngine.BSOD.trigger = function (source) {
    SimEngine.FX.sound('bsod');
    SimEngine.FX.pulse(document.documentElement, 'v6438-fx-bsod', 600);
    if (typeof V6438 !== 'undefined') {
      V6438.stats.triggered++;
      V6438.bsodPending = false;
    }
    var codes = ['CRITICAL_PROCESS_DIED', 'IRQL_NOT_LESS_OR_EQUAL', 'KERNEL_SECURITY_CHECK_FAILURE', 'MEMORY_MANAGEMENT'];
    var codeEl = $('#bsodCode'), bar = $('#bsodBar'), pct = $('#bsodPct');
    if (codeEl) codeEl.textContent = codes[Math.floor(Math.random() * codes.length)];
    if (bar) bar.style.width = '0%';
    if (pct) pct.textContent = v7130T('bsod_progress', { n: 0 });
    if (typeof go === 'function') go('bsod');
    var n = 0;
    var timer = setInterval(function () {
      n += 8 + Math.ceil(Math.random() * 15);
      if (n > 100) n = 100;
      if (bar) bar.style.width = n + '%';
      if (pct) pct.textContent = v7130T('bsod_progress', { n: n });
      if (n < 100) return;
      clearInterval(timer);
      setTimeout(function () {
        var ps = $('#powerScreen');
        if (ps) ps.classList.remove('open', 'asleep');
        if (typeof openLockScreen === 'function') openLockScreen();
        if (typeof V6438 !== 'undefined') V6438.stats.recovered++;
        v7130Toast(v7130T('v6438_bsod_recovered', { s: source || 'system' }));
      }, 1100);
    }, 260);
  };
  SimEngine.BSOD.roll = function (source) {
    if (typeof V6438 !== 'undefined') V6438.stats.rolls++;
    if (!v7130Flag('bsodChance') || (typeof V6438 !== 'undefined' && !V6438.s.bsodEnabled)) return false;
    if (typeof V6438 !== 'undefined' && V6438.bsodPending) return false;
    if (Math.random() >= SimEngine.BSOD.rate) return false;
    if (typeof V6438 !== 'undefined') V6438.bsodPending = true;
    setTimeout(function () {
      SimEngine.BSOD.trigger(source);
    }, 1500);
    return true;
  };

  /* ---- Flags facade + audit ---- */
  SimEngine.Flags.all = function () { return V7130_KEYS.slice(); };
  SimEngine.Flags.is = v7130Flag;
  SimEngine.Flags.set = v7130SetFlag;
  SimEngine.Flags.setAll = function (on) {
    V7130_KEYS.forEach(function (k) { V7130.s.flags[k] = !!on; });
    v7130Save(); v7130Sync();
  };
  SimEngine.Flags.reset = function () {
    V7130_KEYS.forEach(function (k) { V7130.s.flags[k] = true; });
    v7130Save(); v7130Sync();
  };
  SimEngine.Audit.rewrite = function () {
    return {
      fx: /SimEngine\.FX/.test(typeof v6438Sound === 'function' ? String(v6438Sound) : ''),
      hardware: /SimEngine\.Hardware/.test(typeof v6438ReadHardware === 'function' ? String(v6438ReadHardware) : ''),
      bsod: /SimEngine\.BSOD/.test(typeof v6438MaybeBsod === 'function' ? String(v6438MaybeBsod) : ''),
      profile: /SimEngine\.Hardware/.test(typeof v6438ApplyProfile === 'function' ? String(v6438ApplyProfile) : ''),
      legacyHooks: typeof runPower === 'function' && /v6438Animate/.test(String(runPower)) &&
                   typeof filterStartApps === 'function' && /v6438Sound\('search'\)/.test(String(filterStartApps)) &&
                   typeof v18DownloadInstall === 'function' && /v6438WatchUpdate/.test(String(v18DownloadInstall))
    };
  };
  SimEngine.Audit.report = function () {
    var audit = typeof window.__simulator6438 !== 'undefined' && window.__simulator6438.audit
      ? window.__simulator6438.audit() : {};
    var rewrite = SimEngine.Audit.rewrite();
    return {
      build: VTESTER7130.version,
      release: VTESTER7130.release,
      flags: { total: V7130_KEYS.length, enabled: v7130OnCount(), states: JSON.parse(JSON.stringify(V7130.s.flags)) },
      legacyHardwareScale: v7130LegacyFlag(),
      rewrite: rewrite,
      allRewritten: Object.keys(rewrite).every(function (k) { return rewrite[k] === true; }),
      bsodRate: SimEngine.BSOD.rate,
      hardware: (typeof V6438 !== 'undefined' && V6438.hw) || SimEngine.Hardware.read(),
      previousBuild: audit.version || '36.0.26310.6438'
    };
  };

  /* ---- real rewrite: legacy entry points now delegate to SimEngine ---- */
  v6438Sound = function (kind) { return SimEngine.FX.sound(kind); };
  v6438Animate = function (kind) { return SimEngine.FX.motion(kind); };
  v6438ReadHardware = function () { return SimEngine.Hardware.read(); };
  v6438MaybeBsod = function (source) { return SimEngine.BSOD.roll(source); };
  v6438TriggerBsod = function (source) { return SimEngine.BSOD.trigger(source); };
  v6438Profile = function () { return SimEngine.Hardware.profile(); };
  v6438ApplyProfile = function () { return SimEngine.Hardware.apply(); };
  if (window.__simulator6438) {
    window.__simulator6438.hardware = SimEngine.Hardware.read;
    window.__simulator6438.roll = function (s) { return SimEngine.BSOD.roll(s || 'test'); };
    window.__simulator6438.audit = function () {
      var base = v6438Audit();
      base.engine = SimEngine.Audit.rewrite();
      base.hardwareScale = v7130LegacyFlag();
      return base;
    };
  }

  /* ============================================================
     Developer Release app
     ============================================================ */
  function v7130Render(body) {
    if (!body) return;
    body.className = 'v29-app tester7130-app v7130-app';
    var tab = V7130.s.tab;
    body.innerHTML =
      '<div class="v7130-head"><div><h2>' + v7130Esc(v7130T('app_devrelease')) + '</h2>' +
      '<p>' + v7130Esc(VTESTER7130.release) + '</p></div><span class="v7130-chip">7130</span></div>' +
      '<div class="v7130-tabs">' + ['flags', 'engine', 'audit'].map(function (x) {
        return '<button data-tab="' + x + '" class="' + (tab === x ? 'on' : '') + '">' +
          v7130Esc(v7130T('v7130_tab_' + x)) + '</button>';
      }).join('') + '</div>' +
      '<div class="v7130-body">' +
      (tab === 'flags' ? v7130RenderFlags() : tab === 'engine' ? v7130RenderEngine() : v7130RenderAudit()) +
      '</div>';
    body.querySelectorAll('[data-tab]').forEach(function (b) {
      b.onclick = function () { V7130.s.tab = b.dataset.tab; v7130Save(); v7130Render(body); };
    });
    body.querySelectorAll('[data-flag]').forEach(function (b) {
      b.onchange = function () { v7130SetFlag(b.dataset.flag, b.checked); v7130Render(body); };
    });
    var allOn = body.querySelector('#v7130AllOn');
    if (allOn) allOn.onclick = function () { SimEngine.Flags.setAll(true); v7130Render(body); v7130Toast(v7130T('v7130_flag_synced')); };
    var reset = body.querySelector('#v7130Reset');
    if (reset) reset.onclick = function () { SimEngine.Flags.reset(); v7130Render(body); v7130Toast(v7130T('v7130_flag_synced')); };
    var exp = body.querySelector('#v7130Export');
    if (exp) exp.onclick = function () {
      v7130Download(JSON.stringify(SimEngine.Audit.report(), null, 2), 'tester-7130-developer-report.json');
      v7130Toast(v7130T('v7130_exported'));
    };
  }
  function v7130RenderFlags() {
    var groups = V7130_GROUP_ORDER.map(function (g) {
      return '<div class="v7130-group"><h3>' + v7130Esc(v7130T('v7130_group_' + g)) + '</h3>' +
        V7130_GROUPS[g].map(function (k) {
          return '<label class="v7130-flag"><span><b>' + v7130Esc(v7130T('v7130_flag_' + k)) + '</b>' +
            '<small>' + v7130Esc(v7130T('v7130_flag_' + k + '_d')) + '</small></span>' +
            '<input type="checkbox" data-flag="' + k + '" ' + (v7130Flag(k) ? 'checked' : '') + '></label>';
        }).join('') + '</div>';
    }).join('');
    return '<div class="v7130-summary"><b>' + v7130OnCount() + '/' + V7130_KEYS.length + '</b>' +
      '<span>' + v7130Esc(v7130T('v7130_on_count')) + '</span>' +
      '<button id="v7130AllOn">' + v7130Esc(v7130T('v7130_all_on')) + '</button>' +
      '<button id="v7130Reset">' + v7130Esc(v7130T('v7130_reset')) + '</button></div>' +
      '<p class="v7130-note">' + v7130Esc(v7130T('v7130_flags_note')) + '</p>' +
      '<div class="v7130-groups">' + groups + '</div>';
  }
  function v7130RenderEngine() {
    var rewrite = SimEngine.Audit.rewrite();
    var mods = [
      ['fx', 'v7130_engine_fx', 'v7130_engine_fx_d'],
      ['hardware', 'v7130_engine_hw', 'v7130_engine_hw_d'],
      ['bsod', 'v7130_engine_bsod', 'v7130_engine_bsod_d'],
      ['profile', 'v7130_engine_profile', 'v7130_engine_profile_d'],
      ['legacyHooks', 'v7130_engine_hooks', 'v7130_engine_hooks_d']
    ];
    return '<div class="v7130-modules">' + mods.map(function (m) {
      return '<div class="v7130-module"><div><b>' + v7130Esc(v7130T(m[1])) + '</b>' +
        '<span class="v7130-badge ' + (rewrite[m[0]] ? 'ok' : 'bad') + '">' +
        v7130Esc(v7130T(rewrite[m[0]] ? 'v7130_ok' : 'v7130_fail')) + '</span></div>' +
        '<p>' + v7130Esc(v7130T(m[2])) + '</p></div>';
    }).join('') + '</div>' +
      '<div class="v7130-note"><b>' + v7130Esc(v7130T('v7130_compat')) + '</b><br>' +
      v7130Esc(v7130T('v7130_compat_d')) + ' · hardwareScale = ' + (v7130LegacyFlag() ? 'ON' : 'OFF') + '</div>' +
      '<div class="v7130-actions"><button id="v7130Export">' + v7130Esc(v7130T('v7130_export')) + '</button></div>';
  }
  function v7130RenderAudit() {
    var report = SimEngine.Audit.report();
    var rows = [
      ['v7130_a_build', report.build],
      ['v7130_a_flags', report.flags.enabled + '/' + report.flags.total],
      ['v7130_a_rewrite', report.allRewritten ? v7130T('v7130_ok') : v7130T('v7130_fail')],
      ['v7130_a_bsod', (report.bsodRate * 100).toFixed(1) + '%'],
      ['v7130_a_hardware', report.hardware.tier + ' · ' + report.hardware.score + '/100'],
      ['v7130_a_previous', report.previousBuild],
      ['v7130_a_legacy', report.legacyHardwareScale ? 'ON' : 'OFF']
    ];
    return '<div class="v7130-audit">' + rows.map(function (r) {
      return '<div><span>' + v7130Esc(v7130T(r[0])) + '</span><b>' + v7130Esc(String(r[1])) + '</b></div>';
    }).join('') + '</div>' +
      '<div class="v7130-actions"><button id="v7130Export">' + v7130Esc(v7130T('v7130_export')) + '</button></div>' +
      '<p class="v7130-note">' + v7130Esc(v7130T('v7130_audit_note')) + '</p>';
  }

  /* ============================================================
     Registration (same pattern as earlier builds)
     ============================================================ */
  if (typeof AppWindows !== 'undefined') {
    var v7130RenderOld = AppWindows._renderContent;
    AppWindows._renderContent = function (win, type, opts) {
      if (type === 'devrelease') return v7130Render(win.querySelector('.win-body'));
      return v7130RenderOld.call(this, win, type, opts);
    };
    var v7130TitleOld = AppWindows._defaultTitle;
    AppWindows._defaultTitle = function (type) {
      if (type === 'devrelease') return v7130T('app_devrelease');
      return v7130TitleOld.call(this, type);
    };
    var v7130IconOld = AppWindows._defaultIcon;
    AppWindows._defaultIcon = function (type) {
      if (type === 'devrelease') {
        return '<svg viewBox="0 0 24 24"><rect x="2.2" y="2.2" width="19.6" height="19.6" rx="5.4" fill="#7c3aed"/>' +
          '<path d="M8 8l-3 4 3 4M16 8l3 4-3 4M13.5 5.5l-3 13" stroke="#fff" stroke-width="1.7" stroke-linecap="round" fill="none"/></svg>';
      }
      return v7130IconOld.call(this, type);
    };
  }
  if (typeof V27 !== 'undefined') V27.types = V27.types.concat(VTESTER7130.types);
  if (typeof V231_CATS !== 'undefined') V231_CATS.devrelease = 'developer';
  if (typeof V34B2_PAGES !== 'undefined') {
    V34B2_PAGES.splice(1, 0, ['devrelease', 'set_devrelease',
      '<svg viewBox="0 0 16 16"><path d="M5 4L2 8l3 4M11 4l3 4-3 4M9 2L7 14" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>']);
  }
  var v7130BuildOld = v34b2BuildPage;
  v34b2BuildPage = function (body, page) {
    if (page === 'devrelease' && typeof v34b2Group === 'function') {
      var h = {}; V34B2.handlers = h;
      h.dev = function () { AppWindows.open('devrelease'); };
      return [v34b2Group(v7130T('set_devrelease'), [
        v34b2Link('dev', v7130T('app_devrelease'), v7130T('v7130_link_d'))
      ])];
    }
    return v7130BuildOld.call(this, body, page);
  };
  var v7130ChecksOld = v34bChecks;
  v34bChecks = function () {
    var w = SimEngine.Audit.rewrite();
    return v7130ChecksOld().concat([
      ['v7130_diag_flags', V7130_KEYS.length === 40 && v7130OnCount() === 40],
      ['v7130_diag_fx', w.fx && w.legacyHooks],
      ['v7130_diag_hw', w.hardware && w.profile],
      ['v7130_diag_bsod', w.bsod && SimEngine.BSOD.rate === 0.005]
    ]);
  };
  var v7130CmdsOld = v27Commands;
  v27Commands = function () {
    return v7130CmdsOld().concat([
      { id: 'app:devrelease', group: 'apps', label: v7130T('app_devrelease'), mark: 'DR' }
    ]);
  };
  document.addEventListener('langchange', function () {
    $$('.app-window').forEach(function (win) {
      if (win.dataset.type === 'devrelease') AppWindows._renderContent(win, 'devrelease');
    });
  });

  v7130Load();
  SimEngine.Hardware.read();
  SimEngine.Hardware.apply();
  window.__simulator7130 = {
    version: VTESTER7130.version,
    release: VTESTER7130.release,
    engine: SimEngine,
    flags: SimEngine.Flags,
    audit: SimEngine.Audit.report,
    rewrite: SimEngine.Audit.rewrite,
    state: V7130
  };
