  /* ============================================================
     Windows Simulator Tester 26310.6438
     Feedback / Motion+Sound / 0.5% BSOD / Real hardware readout
     Hardware-aware experience is OFF by default (pre-beta flag).
     ============================================================ */
  var VTESTER6438 = {
    version: '36.0.26310.6438',
    types: ['issuefeedback', 'hardware6438'],
    key: 'win11_tester6438_state'
  };
  var V6438_BSOD_RATE = 0.005;
  var V6438 = {
    s: { sound: true, bsodEnabled: true, hardwareScale: false, reports: [] },
    stats: { rolls: 0, triggered: 0, recovered: 0 },
    hw: null,
    bsodPending: false,
    soundCtx: null,
    soundLast: {}
  };

  function v6438Default() {
    return { sound: true, bsodEnabled: true, hardwareScale: false, reports: [] };
  }
  function v6438Load() {
    V6438.s = v6438Default();
    try {
      var raw = JSON.parse(localStorage.getItem(VTESTER6438.key) || '{}');
      if (raw && typeof raw === 'object') {
        ['sound', 'bsodEnabled', 'hardwareScale'].forEach(function (k) {
          if (typeof raw[k] === 'boolean') V6438.s[k] = raw[k];
        });
        if (Array.isArray(raw.reports)) {
          V6438.s.reports = raw.reports.filter(function (r) {
            return r && typeof r === 'object' && typeof r.title === 'string';
          }).slice(0, 50).map(function (r) {
            return {
              id: String(r.id || ''), cat: String(r.cat || 'bug'), severity: String(r.severity || 'normal'),
              title: String(r.title).slice(0, 160), body: String(r.body || '').slice(0, 4000),
              steps: String(r.steps || '').slice(0, 2000), env: r.env && typeof r.env === 'object' ? r.env : {},
              at: String(r.at || ''), status: String(r.status || 'new')
            };
          });
        }
      }
    } catch (e) {}
    // 功能标识是硬件感知体验的唯一真源；未开启时始终为关闭。
    if (typeof V36PB !== 'undefined' && V36PB.s && V36PB.s.flags &&
        typeof V36PB.s.flags.hardwareScale === 'boolean') {
      V6438.s.hardwareScale = V36PB.s.flags.hardwareScale;
    }
  }
  function v6438Save() {
    try { localStorage.setItem(VTESTER6438.key, JSON.stringify(V6438.s)); } catch (e) {}
  }
  function v6438T(k, ctx) {
    var v = _t(k, ctx) || k;
    if (ctx && typeof ctx === 'object') {
      Object.keys(ctx).forEach(function (key) {
        v = String(v).split('{' + key + '}').join(String(ctx[key]));
      });
    }
    return v;
  }
  function v6438Esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function v6438Flag() {
    return !!(typeof V36PB !== 'undefined' && V36PB.s && V36PB.s.flags && V36PB.s.flags.hardwareScale);
  }
  function v6438SetFlag(on) {
    var value = !!on;
    V6438.s.hardwareScale = value;
    if (typeof V36PB !== 'undefined' && V36PB.s && V36PB.s.flags) {
      V36PB.s.flags.hardwareScale = value;
      if (typeof v36pbSave === 'function') v36pbSave();
    }
    v6438Save();
    v6438ApplyProfile();
  }
  function v6438Toast(msg) { if (typeof toast === 'function') { try { toast(msg); } catch (e) {} } }

  /* ---------- Sound: synthesised tones, no external files, no autoplay ---------- */
  function v6438AudioCtx() {
    if (V6438.soundCtx) return V6438.soundCtx;
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    try { V6438.soundCtx = new AC(); } catch (e) { return null; }
    return V6438.soundCtx;
  }
  function v6438Tone(freq, endFreq, at, dur, vol, wave) {
    var ctx = v6438AudioCtx();
    if (!ctx) return;
    try {
      if (ctx.state === 'suspended' && typeof ctx.resume === 'function') ctx.resume();
      var osc = ctx.createOscillator(), gain = ctx.createGain();
      var t0 = ctx.currentTime + at;
      osc.type = wave || 'sine';
      osc.frequency.setValueAtTime(freq, t0);
      if (endFreq && endFreq !== freq) osc.frequency.exponentialRampToValueAtTime(endFreq, t0 + dur);
      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.exponentialRampToValueAtTime(vol || 0.05, t0 + 0.018);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      osc.connect(gain); gain.connect(ctx.destination);
      osc.start(t0); osc.stop(t0 + dur + 0.02);
    } catch (e) {}
  }
  function v6438Sound(kind) {
    if (!V6438.s.sound) return;
    var now = Date.now();
    if (V6438.soundLast[kind] && now - V6438.soundLast[kind] < 180) return;
    V6438.soundLast[kind] = now;
    if (kind === 'poweroff') {
      v6438Tone(620, 180, 0, 0.32, 0.055, 'sine');
      v6438Tone(310, 110, 0.1, 0.38, 0.03, 'triangle');
    } else if (kind === 'restart') {
      v6438Tone(330, 660, 0, 0.16, 0.045, 'triangle');
      v6438Tone(520, 880, 0.15, 0.2, 0.04, 'sine');
    } else if (kind === 'update') {
      [440, 554, 659, 880].forEach(function (f, i) { v6438Tone(f, f, i * 0.09, 0.13, 0.035, 'sine'); });
    } else if (kind === 'search') {
      v6438Tone(960, 1180, 0, 0.075, 0.025, 'sine');
    } else if (kind === 'feedback') {
      [523, 784].forEach(function (f, i) { v6438Tone(f, f, i * 0.1, 0.2, 0.04, 'sine'); });
    } else if (kind === 'bsod') {
      v6438Tone(180, 90, 0, 0.55, 0.075, 'square');
      v6438Tone(120, 70, 0.12, 0.6, 0.04, 'sawtooth');
    }
  }

  /* ---------- Motion ---------- */
  function v6438Pulse(el, cls, ms) {
    if (!el) return;
    el.classList.remove(cls);
    void el.offsetWidth;
    el.classList.add(cls);
    setTimeout(function () { el.classList.remove(cls); }, ms);
  }
  function v6438Animate(kind) {
    var root = document.documentElement;
    v6438Pulse(root, 'v6438-fx-' + kind, 1000);
    if (kind === 'power') {
      v6438Pulse($('#powerScreen'), 'v6438-power-fx', 2400);
    } else if (kind === 'search') {
      v6438Pulse($('#startSearch'), 'v6438-search-fx', 650);
      v6438Pulse($('#allAppsList'), 'v6438-reveal-fx', 480);
    } else if (kind === 'update') {
      v6438Pulse($('#v18UpdProgress'), 'v6438-update-fx', 1400);
    }
  }

  /* ---------- 0.5% BSOD ---------- */
  function v6438TriggerBsod(source) {
    v6438Sound('bsod');
    v6438Pulse(document.documentElement, 'v6438-fx-bsod', 600);
    V6438.stats.triggered++;
    var codes = ['CRITICAL_PROCESS_DIED', 'IRQL_NOT_LESS_OR_EQUAL', 'KERNEL_SECURITY_CHECK_FAILURE', 'MEMORY_MANAGEMENT'];
    var codeEl = $('#bsodCode'), bar = $('#bsodBar'), pct = $('#bsodPct');
    if (codeEl) codeEl.textContent = codes[Math.floor(Math.random() * codes.length)];
    if (bar) bar.style.width = '0%';
    if (pct) pct.textContent = v6438T('bsod_progress', { n: 0 });
    if (typeof go === 'function') go('bsod');
    var n = 0;
    var timer = setInterval(function () {
      n += 8 + Math.ceil(Math.random() * 15);
      if (n > 100) n = 100;
      if (bar) bar.style.width = n + '%';
      if (pct) pct.textContent = v6438T('bsod_progress', { n: n });
      if (n < 100) return;
      clearInterval(timer);
      setTimeout(function () {
        var ps = $('#powerScreen');
        if (ps) ps.classList.remove('open', 'asleep');
        if (typeof openLockScreen === 'function') openLockScreen();
        V6438.stats.recovered++;
        v6438Toast(v6438T('v6438_bsod_recovered', { s: source || 'system' }));
      }, 1100);
    }, 260);
  }
  function v6438MaybeBsod(source) {
    V6438.stats.rolls++;
    if (!V6438.s.bsodEnabled || V6438.bsodPending) return false;
    // Math.random() < 0.005 -> 0.5% chance. One roll per user action.
    if (Math.random() >= V6438_BSOD_RATE) return false;
    V6438.bsodPending = true;
    setTimeout(function () {
      v6438TriggerBsod(source);
      V6438.bsodPending = false;
    }, 1500);
    return true;
  }
  function v6438WatchUpdate() {
    var seen = 0;
    var limit = 200; // ~20s ceiling, always cleaned up
    var timer = setInterval(function () {
      seen++;
      var done = typeof V18 !== 'undefined' && V18 && V18._updBusy === false &&
                 state.v18 && state.v18.upd && state.v18.upd.pendingRestart === true;
      if (done || seen >= limit) {
        clearInterval(timer);
        if (done) v6438MaybeBsod('update');
      }
    }, 100);
  }

  /* ---------- Real hardware readout (browser-exposed APIs only) ---------- */
  function v6438WebGL() {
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
  }
  function v6438ReadHardware() {
    var conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection || null;
    var uaData = navigator.userAgentData || null;
    var mem = null;
    try { mem = performance && performance.memory ? Math.round(performance.memory.totalJSHeapSize / 1048576) : null; } catch (e) {}
    var hw = {
      readAt: new Date().toISOString(),
      cores: typeof navigator.hardwareConcurrency === 'number' ? navigator.hardwareConcurrency : null,
      deviceMemoryGB: typeof navigator.deviceMemory === 'number' ? navigator.deviceMemory : null,
      pixelRatio: typeof window.devicePixelRatio === 'number' ? window.devicePixelRatio : null,
      screen: screen && screen.width ? screen.width + 'x' + screen.height : null,
      available: screen && screen.availWidth ? screen.availWidth + 'x' + screen.availHeight : null,
      colorDepth: screen && screen.colorDepth ? screen.colorDepth : null,
      touchPoints: typeof navigator.maxTouchPoints === 'number' ? navigator.maxTouchPoints : null,
      platform: uaData && uaData.platform ? uaData.platform : null,
      architecture: uaData && uaData.architecture ? uaData.architecture : null,
      effectiveType: conn && conn.effectiveType ? conn.effectiveType : null,
      downlinkMbps: conn && typeof conn.downlink === 'number' ? conn.downlink : null,
      saveData: conn && typeof conn.saveData === 'boolean' ? conn.saveData : null,
      jsHeapMB: mem,
      timezone: (function () { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || null; } catch (e) { return null; } })(),
      languages: (navigator.languages && navigator.languages.length ? navigator.languages.slice(0, 5) : [navigator.language]).filter(Boolean),
      webgl: v6438WebGL()
    };
    hw.score = v6438Score(hw);
    hw.tier = hw.score >= 75 ? 'high' : hw.score >= 45 ? 'medium' : 'low';
    V6438.hw = hw;
    return hw;
  }
  function v6438Score(hw) {
    var score = 0;
    score += Math.min(40, (hw.cores || 4) * 4);
    score += Math.min(30, (hw.deviceMemoryGB || 4) * 3);
    score += (hw.pixelRatio && hw.pixelRatio >= 2) ? 10 : 5;
    score += (hw.webgl && hw.webgl.renderer) ? 10 : 0;
    score += (hw.effectiveType === '4g') ? 10 : 4;
    return Math.min(100, score);
  }
  function v6438Profile() {
    var tier = (V6438.hw && V6438.hw.tier) || 'medium';
    var speed = tier === 'high' ? 0.7 : tier === 'low' ? 1.5 : 1;
    return {
      enabled: v6438Flag(),
      tier: v6438Flag() ? tier : 'balanced',
      score: V6438.hw && V6438.hw.score,
      motionSpeed: v6438Flag() ? speed : 1,
      fxLevel: v6438Flag() ? (tier === 'high' ? 'full' : tier === 'low' ? 'lite' : 'standard') : 'standard',
      updateFeel: v6438Flag() ? (tier === 'high' ? 'snappy' : tier === 'low' ? 'economy' : 'standard') : 'standard'
    };
  }
  function v6438ApplyProfile() {
    var p = v6438Profile();
    try { document.documentElement.style.setProperty('--v6438-speed', String(p.motionSpeed)); } catch (e) {}
    try { document.body.setAttribute('data-v6438-tier', p.tier); } catch (e) {}
    return p;
  }

  /* ---------- Feedback app ---------- */
  function v6438Uid() {
    return 'fb-' + Date.now().toString(36) + '-' + Math.floor(Math.random() * 100000).toString(36);
  }
  function v6438Env() {
    var hw = V6438.hw || v6438ReadHardware();
    return {
      build: VTESTER6438.version, language: navigator.language || '',
      viewport: window.innerWidth + 'x' + window.innerHeight,
      cores: hw.cores, memoryGB: hw.deviceMemoryGB, tier: hw.tier,
      url: (function () { try { return location.href; } catch (e) { return ''; } })()
    };
  }
  function v6438RenderFeedback(body) {
    if (!body) return;
    body.className = 'v29-app tester6438-app v6438-feedback';
    var cats = ['bug', 'idea', 'ui', 'other'];
    var sevs = ['normal', 'serious', 'blocker'];
    var list = V6438.s.reports.slice(0, 12).map(function (r) {
      return '<div class="v6438-report"><div class="v6438-report-top"><b>' + v6438Esc(r.title) + '</b>' +
        '<span>' + v6438Esc(v6438T('v6438_cat_' + r.cat)) + ' · ' + v6438Esc(v6438T('v6438_sev_' + r.severity)) + '</span></div>' +
        '<p>' + v6438Esc(r.body || v6438T('v6438_empty_body')) + '</p>' +
        '<small>' + v6438Esc(r.at) + '</small></div>';
    }).join('') || '<div class="v6438-empty">' + v6438Esc(v6438T('v6438_no_reports')) + '</div>';
    body.innerHTML =
      '<div class="v6438-head"><div><h2>' + v6438Esc(v6438T('app_issuefeedback')) + '</h2>' +
      '<p>' + v6438Esc(v6438T('v6438_feedback_sub')) + '</p></div><span class="v6438-chip">6438</span></div>' +
      '<div class="v6438-grid"><div class="v6438-panel">' +
      '<h3>' + v6438Esc(v6438T('v6438_new_report')) + '</h3>' +
      '<div class="v6438-row"><label>' + v6438Esc(v6438T('v6438_category')) + '</label><select id="v6438Cat">' +
      cats.map(function (c) { return '<option value="' + c + '">' + v6438Esc(v6438T('v6438_cat_' + c)) + '</option>'; }).join('') +
      '</select></div>' +
      '<div class="v6438-row"><label>' + v6438Esc(v6438T('v6438_severity')) + '</label><select id="v6438Sev">' +
      sevs.map(function (c) { return '<option value="' + c + '">' + v6438Esc(v6438T('v6438_sev_' + c)) + '</option>'; }).join('') +
      '</select></div>' +
      '<div class="v6438-row"><label>' + v6438Esc(v6438T('v6438_title')) + '</label><input id="v6438Title" maxlength="160" placeholder="' + v6438Esc(v6438T('v6438_title_ph')) + '"></div>' +
      '<div class="v6438-row"><label>' + v6438Esc(v6438T('v6438_detail')) + '</label><textarea id="v6438Body" rows="3" maxlength="4000"></textarea></div>' +
      '<div class="v6438-row"><label>' + v6438Esc(v6438T('v6438_steps')) + '</label><textarea id="v6438Steps" rows="2" maxlength="2000"></textarea></div>' +
      '<label class="v6438-check"><input type="checkbox" id="v6438Env" checked> ' + v6438Esc(v6438T('v6438_attach_env')) + '</label>' +
      '<div class="v6438-actions"><button id="v6438Submit" class="primary">' + v6438Esc(v6438T('v6438_submit')) + '</button>' +
      '<button id="v6438Export">' + v6438Esc(v6438T('v6438_export')) + '</button></div>' +
      '<p class="v6438-note">' + v6438Esc(v6438T('v6438_local_only')) + '</p>' +
      '</div><div class="v6438-panel"><h3>' + v6438Esc(v6438T('v6438_recent')) + ' (' + V6438.s.reports.length + ')</h3>' +
      '<div class="v6438-list">' + list + '</div></div></div>';
    var submit = body.querySelector('#v6438Submit');
    if (submit) submit.onclick = function () {
      var titleEl = body.querySelector('#v6438Title');
      var title = titleEl && titleEl.value.trim();
      if (!title) { v6438Toast(v6438T('v6438_need_title')); if (titleEl) titleEl.focus(); return; }
      var envOn = !!(body.querySelector('#v6438Env') && body.querySelector('#v6438Env').checked);
      V6438.s.reports.unshift({
        id: v6438Uid(),
        cat: String(body.querySelector('#v6438Cat').value),
        severity: String(body.querySelector('#v6438Sev').value),
        title: title.slice(0, 160),
        body: String(body.querySelector('#v6438Body').value || '').slice(0, 4000),
        steps: String(body.querySelector('#v6438Steps').value || '').slice(0, 2000),
        env: envOn ? v6438Env() : {},
        at: new Date().toLocaleString(), status: 'new'
      });
      V6438.s.reports = V6438.s.reports.slice(0, 50);
      v6438Save();
      v6438Sound('feedback');
      v6438Pulse(submit, 'v6438-success-fx', 700);
      v6438Toast(v6438T('v6438_submitted'));
      v6438RenderFeedback(body);
    };
    var exp = body.querySelector('#v6438Export');
    if (exp) exp.onclick = function () {
      v6438Download(JSON.stringify({ build: VTESTER6438.version, reports: V6438.s.reports }, null, 2), 'tester-6438-feedback.json');
      v6438Toast(v6438T('v6438_exported'));
    };
  }
  function v6438Download(data, name) {
    try {
      var url = URL.createObjectURL(new Blob([data], { type: 'application/json;charset=utf-8' }));
      var a = document.createElement('a'); a.href = url; a.download = name;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
    } catch (e) {}
  }

  /* ---------- Hardware app ---------- */
  function v6438RenderHardware(body) {
    if (!body) return;
    body.className = 'v29-app tester6438-app v6438-hardware';
    var hw = V6438.hw || v6438ReadHardware();
    var p = v6438ApplyProfile();
    var rows = [
      ['v6438_h_cores', hw.cores], ['v6438_h_memory', hw.deviceMemoryGB == null ? null : hw.deviceMemoryGB + ' GB'],
      ['v6438_h_gpu', hw.webgl && hw.webgl.renderer], ['v6438_h_screen', hw.screen],
      ['v6438_h_dpr', hw.pixelRatio], ['v6438_h_touch', hw.touchPoints],
      ['v6438_h_net', hw.effectiveType], ['v6438_h_heap', hw.jsHeapMB == null ? null : hw.jsHeapMB + ' MB'],
      ['v6438_h_platform', hw.platform || (navigator.platform || null)], ['v6438_h_tz', hw.timezone]
    ];
    body.innerHTML =
      '<div class="v6438-head"><div><h2>' + v6438Esc(v6438T('app_hardware6438')) + '</h2>' +
      '<p>' + v6438Esc(v6438T('v6438_hardware_sub')) + '</p></div><span class="v6438-chip">' + v6438Esc(String(hw.score)) + '</span></div>' +
      '<div class="v6438-stats">' +
      '<div class="v6438-stat"><b>' + v6438Esc(v6438T('v6438_tier_' + hw.tier)) + '</b><span>' + v6438Esc(v6438T('v6438_h_tier')) + '</span></div>' +
      '<div class="v6438-stat"><b>' + v6438Esc(String(hw.score)) + '/100</b><span>' + v6438Esc(v6438T('v6438_h_score')) + '</span></div>' +
      '<div class="v6438-stat"><b>0.5%</b><span>' + v6438Esc(v6438T('v6438_h_bsod')) + '</span></div></div>' +
      '<div class="v6438-grid"><div class="v6438-panel"><h3>' + v6438Esc(v6438T('v6438_h_detected')) + '</h3>' +
      '<div class="v6438-kv">' + rows.map(function (r) {
        return '<div><span>' + v6438Esc(v6438T(r[0])) + '</span><b>' + v6438Esc(r[1] == null || r[1] === '' ? v6438T('v6438_unavailable') : r[1]) + '</b></div>';
      }).join('') + '</div><p class="v6438-note">' + v6438Esc(v6438T('v6438_privacy')) + '</p></div>' +
      '<div class="v6438-panel"><h3>' + v6438Esc(v6438T('v6438_experience')) + '</h3>' +
      '<label class="v6438-check"><input type="checkbox" id="v6438Scale" ' + (p.enabled ? 'checked' : '') + '> ' +
      v6438Esc(v6438T('v36pb_flag_hardwareScale')) + '</label>' +
      '<p>' + v6438Esc(v6438T('v36pb_flag_hardwareScale_d')) + '</p>' +
      '<div class="v6438-kv"><div><span>' + v6438Esc(v6438T('v6438_profile')) + '</span><b>' + v6438Esc(v6438T('v6438_tier_' + p.tier)) + '</b></div>' +
      '<div><span>' + v6438Esc(v6438T('v6438_fx')) + '</span><b>' + v6438Esc(p.fxLevel) + '</b></div>' +
      '<div><span>' + v6438Esc(v6438T('v6438_update_feel')) + '</span><b>' + v6438Esc(p.updateFeel) + '</b></div>' +
      '<div><span>' + v6438Esc(v6438T('v6438_motion')) + '</span><b>' + v6438Esc(String(p.motionSpeed) + 'x') + '</b></div></div>' +
      '<div class="v6438-actions"><button id="v6438Refresh">' + v6438Esc(v6438T('v6438_refresh')) + '</button>' +
      '<button id="v6438HwExport">' + v6438Esc(v6438T('v6438_export')) + '</button></div>' +
      '<h3 style="margin-top:10px">' + v6438Esc(v6438T('v6438_fx_status')) + '</h3>' +
      '<div class="v6438-kv">' + v6438AuditRows().map(function (r) {
        return '<div><span>' + v6438Esc(v6438T(r[0])) + '</span><b>' + v6438Esc(String(r[1])) + '</b></div>';
      }).join('') + '</div></div></div>';
    var scale = body.querySelector('#v6438Scale');
    if (scale) scale.onchange = function () { v6438SetFlag(scale.checked); v6438RenderHardware(body); };
    var refresh = body.querySelector('#v6438Refresh');
    if (refresh) refresh.onclick = function () { v6438ReadHardware(); v6438ApplyProfile(); v6438Sound('search'); v6438RenderHardware(body); v6438Toast(v6438T('v6438_refreshed')); };
    var exp2 = body.querySelector('#v6438HwExport');
    if (exp2) exp2.onclick = function () {
      v6438Download(JSON.stringify({ build: VTESTER6438.version, hardware: v6438ReadHardware(), profile: v6438Profile(), audit: v6438Audit() }, null, 2), 'tester-6438-hardware.json');
      v6438Toast(v6438T('v6438_exported'));
    };
  }
  function v6438AuditRows() {
    return [
      ['v6438_s_power', !!window.__simulator6438 && !!window.__simulator6438.hooks.power],
      ['v6438_s_search', !!window.__simulator6438 && !!window.__simulator6438.hooks.search],
      ['v6438_s_update', !!window.__simulator6438 && !!window.__simulator6438.hooks.update],
      ['v6438_s_sound', V6438.s.sound],
      ['v6438_s_bsod', V6438.s.bsodEnabled],
      ['v6438_s_rolls', V6438.stats.rolls]
    ];
  }
  function v6438Audit() {
    var hw = V6438.hw || v6438ReadHardware();
    return {
      version: VTESTER6438.version,
      bsodRate: V6438_BSOD_RATE,
      bsodEnabled: V6438.s.bsodEnabled,
      soundEnabled: V6438.s.sound,
      hardwareScale: v6438Flag(),
      hooks: {
        power: typeof runPower === 'function' && /v6438Animate/.test(String(runPower)),
        search: typeof filterStartApps === 'function' && /v6438Sound\('search'\)/.test(String(filterStartApps)),
        update: typeof v18DownloadInstall === 'function' && /v6438WatchUpdate/.test(String(v18DownloadInstall)),
        feedback: typeof AppWindows !== 'undefined' && VTESTER6438.types.indexOf('issuefeedback') >= 0
      },
      stats: { rolls: V6438.stats.rolls, triggered: V6438.stats.triggered, recovered: V6438.stats.recovered },
      reports: V6438.s.reports.length,
      hardware: { cores: hw.cores, memoryGB: hw.deviceMemoryGB, tier: hw.tier, score: hw.score },
      profile: v6438Profile()
    };
  }

  /* ---------- Non-invasive hooks for existing actions ---------- */
  if (typeof runPower === 'function') {
    var v6438PowerOld = runPower;
    runPower = function (kind) {
      if (kind === 'off' || kind === 'restart') {
        v6438Sound(kind === 'off' ? 'poweroff' : 'restart');
        v6438Animate('power');
        v6438MaybeBsod(kind);
      }
      return v6438PowerOld.apply(this, arguments);
    };
  }
  if (typeof v18DownloadInstall === 'function') {
    var v6438UpdateOld = v18DownloadInstall;
    v18DownloadInstall = function () {
      v6438Sound('update');
      v6438Animate('update');
      v6438WatchUpdate();
      return v6438UpdateOld.apply(this, arguments);
    };
  }
  if (typeof filterStartApps === 'function') {
    var v6438SearchOld = filterStartApps;
    var v6438SearchAt = 0;
    filterStartApps = function () {
      var input = $('#startSearch');
      var query = input && String(input.value || '').trim();
      if (query) {
        var now = Date.now();
        if (now - v6438SearchAt > 320) {
          v6438SearchAt = now;
          v6438Sound('search');
          v6438Animate('search');
        }
      }
      return v6438SearchOld.apply(this, arguments);
    };
  }

  /* ---------- Registration ---------- */
  if (typeof AppWindows !== 'undefined') {
    var v6438RenderOld = AppWindows._renderContent;
    AppWindows._renderContent = function (win, type, opts) {
      if (type === 'issuefeedback') return v6438RenderFeedback(win.querySelector('.win-body'));
      if (type === 'hardware6438') return v6438RenderHardware(win.querySelector('.win-body'));
      return v6438RenderOld.call(this, win, type, opts);
    };
    var v6438TitleOld = AppWindows._defaultTitle;
    AppWindows._defaultTitle = function (type) {
      if (type === 'issuefeedback') return v6438T('app_issuefeedback');
      if (type === 'hardware6438') return v6438T('app_hardware6438');
      return v6438TitleOld.call(this, type);
    };
    var v6438IconOld = AppWindows._defaultIcon;
    AppWindows._defaultIcon = function (type) {
      if (type === 'issuefeedback') {
        return '<svg viewBox="0 0 24 24"><rect x="2.2" y="2.2" width="19.6" height="19.6" rx="5.4" fill="#0f9d58"/>' +
          '<path d="M7 7h10M7 11h10M7 15h6" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/></svg>';
      }
      if (type === 'hardware6438') {
        return '<svg viewBox="0 0 24 24"><rect x="2.2" y="2.2" width="19.6" height="19.6" rx="5.4" fill="#0369a1"/>' +
          '<rect x="6" y="6" width="12" height="12" rx="2" fill="none" stroke="#fff" stroke-width="1.6"/>' +
          '<path d="M9 9h6v6H9z" fill="#fff"/></svg>';
      }
      return v6438IconOld.call(this, type);
    };
  }
  if (typeof V27 !== 'undefined') V27.types = V27.types.concat(VTESTER6438.types);
  if (typeof V231_CATS !== 'undefined') {
    V231_CATS.issuefeedback = 'system';
    V231_CATS.hardware6438 = 'system';
  }
  if (typeof V34B2_PAGES !== 'undefined') {
    V34B2_PAGES.splice(1, 0, ['issuefeedback', 'set_issuefeedback',
      '<svg viewBox="0 0 16 16"><path d="M3 3h10v8H7l-3 2v-2H3z" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M5 6h6M5 8.5h4" stroke="currentColor" stroke-width="1.1"/></svg>']);
    V34B2_PAGES.splice(2, 0, ['hardware6438', 'set_hardware6438',
      '<svg viewBox="0 0 16 16"><rect x="3" y="3" width="10" height="10" rx="2" fill="none" stroke="currentColor" stroke-width="1.2"/><rect x="5.5" y="5.5" width="5" height="5" rx="1" fill="none" stroke="currentColor" stroke-width="1.1"/></svg>']);
  }
  var v6438BuildOld = v34b2BuildPage;
  v34b2BuildPage = function (body, page) {
    if (page === 'issuefeedback' && typeof v34b2Group === 'function') {
      var h1 = {}; V34B2.handlers = h1;
      h1.fb = function () { AppWindows.open('issuefeedback'); };
      return [v34b2Group(v6438T('set_issuefeedback'), [
        v34b2Link('fb', v6438T('app_issuefeedback'), v6438T('v6438_link_fb_d'))
      ])];
    }
    if (page === 'hardware6438' && typeof v34b2Group === 'function') {
      var h2 = {}; V34B2.handlers = h2;
      h2.hw = function () { AppWindows.open('hardware6438'); };
      return [v34b2Group(v6438T('set_hardware6438'), [
        v34b2Link('hw', v6438T('app_hardware6438'), v6438T('v6438_link_hw_d'))
      ])];
    }
    return v6438BuildOld.call(this, body, page);
  };
  var v6438ChecksOld = v34bChecks;
  v34bChecks = function () {
    var a = v6438Audit();
    return v6438ChecksOld().concat([
      ['v6438_diag_power', a.hooks.power],
      ['v6438_diag_search', a.hooks.search],
      ['v6438_diag_update', a.hooks.update],
      ['v6438_diag_feedback', a.hooks.feedback],
      ['v6438_diag_bsod', a.bsodRate === 0.005 && a.bsodEnabled]
    ]);
  };
  var v6438CmdsOld = v27Commands;
  v27Commands = function () {
    return v6438CmdsOld().concat([
      { id: 'app:issuefeedback', group: 'apps', label: v6438T('app_issuefeedback'), mark: 'FB' },
      { id: 'app:hardware6438', group: 'apps', label: v6438T('app_hardware6438'), mark: 'HW' }
    ]);
  };
  document.addEventListener('langchange', function () {
    $$('.app-window').forEach(function (win) {
      if (win.dataset.type === 'issuefeedback') AppWindows._renderContent(win, 'issuefeedback');
      if (win.dataset.type === 'hardware6438') AppWindows._renderContent(win, 'hardware6438');
    });
  });

  v6438Load();
  v6438ReadHardware();
  v6438ApplyProfile();
  window.__simulator6438 = {
    version: VTESTER6438.version,
    audit: v6438Audit,
    hardware: v6438ReadHardware,
    profile: v6438Profile,
    sound: v6438Sound,
    roll: function (source) { return v6438MaybeBsod(source || 'test'); },
    setFlag: v6438SetFlag,
    state: V6438,
    bsodRate: V6438_BSOD_RATE
  };
