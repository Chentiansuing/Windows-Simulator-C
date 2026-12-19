  /* ============================================================
     Windows Simulator Tester 26350.0123 — Alpha Labs Edition.

     The first build of the 26350 series, on the Alpha channel and
     explicitly marked UNSTABLE. Three real, non-invasive apps:

       1. Alpha Lab  — experiment switches that change live UI classes,
          persisted locally, with an audit trail and JSON export.
       2. Channel Hub — the release-channel board (Stable / Beta / Dev /
          Tester / Alpha) with honest build identities and a clearly
          simulated channel switch.
       3. Telemetry — real browser hardware readouts plus an optional
          /api/sys/stats probe from the local bridge; exportable report.

     All UI is honest about the Alpha / Unstable channel. Everything from
     9263, 8832, 0283, 9513, 5013, 2901, 0564, 9876, 8709, 8130 and every
     earlier release is carried forward untouched.
     ============================================================ */
  (function () {
  var VTESTER26350 = {
    version: '36.0.26350.0123',
    release: 'Alpha Labs Edition',
    channel: 'Alpha',
    stability: 'Unstable',
    types: ['alphalab26350', 'channelhub26350', 'telemetry26350'],
    key: 'win11_tester26350_state'
  };

  var V26350_EXPERIMENTS = [
    { id: 'fluentNext', label: 'v26350_exp_fluent', cls: 'a26350-fluent' },
    { id: 'denseStart', label: 'v26350_exp_dense', cls: 'a26350-dense' },
    { id: 'glowTaskbar', label: 'v26350_exp_glow', cls: 'a26350-glow' },
    { id: 'aiSidebar', label: 'v26350_exp_ai', cls: 'a26350-ai' },
    { id: 'motionBoost', label: 'v26350_exp_motion', cls: 'a26350-motion' },
    { id: 'contrastBoost', label: 'v26350_exp_contrast', cls: 'a26350-contrast' }
  ];
  var V26350_CHANNELS = [
    { id: 'stable', label: 'v26350_ch_stable', build: '38.0.0', risk: 'v26350_risk_low' },
    { id: 'beta', label: 'v26350_ch_beta', build: '36.0.26341', risk: 'v26350_risk_med' },
    { id: 'dev', label: 'v26350_ch_dev', build: '36.0.26320.3104', risk: 'v26350_risk_med' },
    { id: 'tester', label: 'v26350_ch_tester', build: '36.0.26341.9263', risk: 'v26350_risk_high' },
    { id: 'alpha', label: 'v26350_ch_alpha', build: '36.0.26350.0123', risk: 'v26350_risk_exp' }
  ];
  var V26350_GROUPS = {
    lab: ['alphaExperiments', 'alphaApply', 'alphaReset'],
    channel: ['channelView', 'channelSwitch'],
    telemetry: ['telemetryProbe', 'telemetryExport']
  };
  var V26350_ORDER = ['lab', 'channel', 'telemetry'];
  var V26350_DEFAULT = {};
  V26350_ORDER.forEach(function (g) {
    V26350_GROUPS[g].forEach(function (k) { V26350_DEFAULT[k] = true; });
  });
  var V26350_KEYS = Object.keys(V26350_DEFAULT);
  var V26350_ARGS = ['alphalab26350', 'channelhub26350', 'telemetry26350', 'audit26350'];

  /* Built-in zh-CN fallback prevents raw keys while the locale pack loads. */
  var V26350_FALLBACK = {
    'app_alphalab26350': 'Alpha 实验室', 'app_channelhub26350': '发布频道', 'app_telemetry26350': '诊断遥测',
    'v26350_alpha_badge': 'ALPHA · UNSTABLE', 'v26350_alpha_note': 'Alpha 实验频道：功能可能变化或不稳定，仅供体验与反馈。',
    'v26350_lab_title': '实验功能开关', 'v26350_lab_hint': '开启的实验会实时改变界面样式，状态只保存在本机。',
    'v26350_lab_apply': '应用实验', 'v26350_lab_reset': '全部关闭', 'v26350_lab_on': '已开启', 'v26350_lab_off': '未开启',
    'v26350_exp_fluent': 'Fluent Next 视觉', 'v26350_exp_dense': '紧凑开始菜单', 'v26350_exp_glow': '任务栏辉光',
    'v26350_exp_ai': 'AI 侧边栏预览', 'v26350_exp_motion': '增强动效', 'v26350_exp_contrast': '高对比度预览',
    'v26350_ch_title': '发布频道概览', 'v26350_ch_hint': '展示各频道与真实版本号；切换频道仅为本地模拟，不会下载或安装任何内容。',
    'v26350_ch_current': '当前构建', 'v26350_ch_switch': '模拟切换到此频道', 'v26350_ch_switched': '已模拟切换（仅本地状态）',
    'v26350_ch_stable': 'Stable 稳定版', 'v26350_ch_beta': 'Beta 测试版', 'v26350_ch_dev': 'Dev 开发版',
    'v26350_ch_tester': 'Tester 体验版', 'v26350_ch_alpha': 'Alpha 实验版',
    'v26350_risk_low': '低风险', 'v26350_risk_med': '中风险', 'v26350_risk_high': '较高风险', 'v26350_risk_exp': '实验性',
    'v26350_tm_title': '诊断与遥测', 'v26350_tm_hint': '读取浏览器公开硬件信息与本机系统统计；所有数据只在此设备显示，不上传。',
    'v26350_tm_probe': '运行诊断', 'v26350_tm_export': '导出报告', 'v26350_tm_exported': '报告已生成',
    'v26350_tm_cores': 'CPU 逻辑核心', 'v26350_tm_mem': '设备内存', 'v26350_tm_screen': '屏幕',
    'v26350_tm_platform': '平台', 'v26350_tm_lang': '语言', 'v26350_tm_online': '在线状态',
    'v26350_tm_sys': '本机系统统计', 'v26350_tm_sys_wait': '点击运行诊断以通过本机桥接读取',
    'v26350_tm_local': '浏览器信息（本地读取）', 'v26350_audit': '操作记录', 'v26350_export': '导出 JSON',
    'wn26350_title': 'Tester 26350.0123 — Alpha Labs Edition',
    'wn_desc26350': '26350 系列首发，Alpha 频道不稳定版：实验开关中心、发布频道管理器与诊断遥测面板。',
    'wn_v26350': 'ALPHA · UNSTABLE · 26350 SERIES OPENER',
    'wn26350_lab': 'Alpha 实验室', 'wn26350_lab_d': '真实实验开关，实时改变界面样式，状态本地保存。',
    'wn26350_channel': '发布频道管理器', 'wn26350_channel_d': 'Stable / Beta / Dev / Tester / Alpha 五频道概览与诚实的版本标识。',
    'wn26350_telemetry': '诊断遥测', 'wn26350_telemetry_d': '浏览器硬件信息与本机系统统计，一键导出 JSON 报告。',
    'wn26350_honest': '诚实标注', 'wn26350_honest_d': '徽标、BUILD_INFO、更新说明与本地服务器均显示真实的 26350.0123 Alpha 构建。',
    'welcome_body_26350': '安装已完成。Windows Simulator Tester 26350.0123 Alpha Labs Edition——26350 系列首发的不稳定实验版。',
    'c4_g_super26350': '26350: Alpha Labs'
  };

  function v26350Fmt(s, ctx) {
    if (!ctx) return s;
    return String(s).replace(/\{(\w+)\}/g, function (m, k) {
      return ctx[k] === undefined ? m : String(ctx[k]);
    });
  }
  function v26350T(k, fallback, ctx) {
    if (typeof _t === 'function') {
      try { var s = _t(k); if (s && s !== k) return v26350Fmt(s, ctx); } catch (e) {}
    }
    return v26350Fmt(V26350_FALLBACK[k] || fallback || k, ctx);
  }
  function v26350Esc(v) {
    return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function v26350Toast(msg) { if (typeof toast === 'function') { try { toast(msg); } catch (e) {} } }
  function v26350Log(msg, kind) { if (typeof t4123Log === 'function') { try { t4123Log(msg, kind || 'ok'); } catch (e) {} } }

  function v26350Blank() {
    var flags = {};
    V26350_KEYS.forEach(function (k) { flags[k] = V26350_DEFAULT[k]; });
    var exps = {};
    V26350_EXPERIMENTS.forEach(function (e) { exps[e.id] = false; });
    return {
      flags: flags, experiments: exps, channel: 'alpha', applied: [],
      telemetry: { last: null, probes: 0 },
      audit: { opens: {}, actions: 0, switches: 0, exports: 0 }
    };
  }
  var V26350 = { s: v26350Blank(), renderWrapper: false, startWrapper: false };

  function v26350Save() { try { localStorage.setItem(VTESTER26350.key, JSON.stringify(V26350.s)); } catch (e) {} }
  function v26350Load() {
    try {
      var raw = JSON.parse(localStorage.getItem(VTESTER26350.key) || '{}');
      var base = v26350Blank();
      if (raw.flags && typeof raw.flags === 'object') {
        V26350_KEYS.forEach(function (k) { if (typeof raw.flags[k] === 'boolean') base.flags[k] = raw.flags[k]; });
      }
      if (raw.experiments && typeof raw.experiments === 'object') {
        V26350_EXPERIMENTS.forEach(function (e) { base.experiments[e.id] = !!raw.experiments[e.id]; });
      }
      if (typeof raw.channel === 'string') base.channel = raw.channel;
      if (Array.isArray(raw.applied)) base.applied = raw.applied.filter(function (x) { return typeof x === 'string'; });
      if (raw.audit && typeof raw.audit === 'object') {
        ['actions', 'switches', 'exports'].forEach(function (k) { if (typeof raw.audit[k] === 'number') base.audit[k] = raw.audit[k]; });
      }
      if (raw.telemetry && typeof raw.telemetry === 'number') base.telemetry.probes = raw.telemetry;
      V26350.s = base;
    } catch (e) { V26350.s = v26350Blank(); }
  }
  function v26350Flag(k) { return V26350.s.flags[k] !== false; }
  function v26350SetFlag(k, on) { V26350.s.flags[k] = !!on; v26350Save(); return true; }
  function v26350Note(type) {
    V26350.s.audit.opens[type] = (V26350.s.audit.opens[type] || 0) + 1;
    V26350.s.audit.actions++; v26350Save();
  }

  function v26350ApplyClasses() {
    if (typeof document === 'undefined' || !document.body) return;
    var body = document.body;
    V26350_EXPERIMENTS.forEach(function (e) {
      if (V26350.s.experiments[e.id]) body.classList.add(e.cls);
      else body.classList.remove(e.cls);
    });
    V26350.s.applied = V26350_EXPERIMENTS.filter(function (e) {
      return V26350.s.experiments[e.id];
    }).map(function (e) { return e.id; });
    v26350Save();
  }

  function v26350Head(title, sub, tag) {
    return '<div class="a26350-head"><div class="a26350-title">' + v26350Esc(title) + '</div>' +
      '<div class="a26350-sub">' + v26350Esc(sub) + '</div>' +
      '<span class="a26350-badge">' + v26350Esc(v26350T('v26350_alpha_badge')) + '</span>' +
      (tag ? '<span class="a26350-tag">' + v26350Esc(tag) + '</span>' : '') + '</div>';
  }
  function v26350Section(title, inner) {
    return '<div class="a26350-section"><div class="a26350-sec-h">' + v26350Esc(title) + '</div>' + inner + '</div>';
  }
  function v26350NoteBar() {
    return '<div class="a26350-note">' + v26350Esc(v26350T('v26350_alpha_note')) + '</div>';
  }
  function v26350Audit() {
    return JSON.parse(JSON.stringify({
      build: VTESTER26350.version, channel: VTESTER26350.channel,
      stability: VTESTER26350.stability, flags: V26350.s.flags,
      experiments: V26350.s.experiments, applied: V26350.s.applied,
      channelSelected: V26350.s.channel, telemetry: V26350.s.telemetry, audit: V26350.s.audit
    }));
  }
  function v26350Export() { return JSON.stringify(v26350Audit(), null, 2); }

  /* ---------------- Alpha Lab ---------------- */
  function v26350RenderLab(body) {
    if (!body) return null;
    var rows = V26350_EXPERIMENTS.map(function (e) {
      var on = !!V26350.s.experiments[e.id];
      return '<label class="a26350-row"><input type="checkbox" data-a26350-exp="' + v26350Esc(e.id) + '" ' +
        (on ? 'checked' : '') + '> <span>' + v26350Esc(v26350T(e.label)) + '</span> ' +
        '<em class="a26350-state">' + v26350Esc(v26350T(on ? 'v26350_lab_on' : 'v26350_lab_off')) + '</em></label>';
    }).join('');
    body.innerHTML = v26350Head(v26350T('app_alphalab26350'), v26350T('v26350_lab_hint'), 'LAB') +
      v26350Section(v26350T('v26350_lab_title'), '<div class="a26350-list">' + rows + '</div>' +
        '<div class="a26350-btns"><button class="btn primary" id="a26350Apply">' + v26350Esc(v26350T('v26350_lab_apply')) + '</button>' +
        '<button class="btn" id="a26350Reset">' + v26350Esc(v26350T('v26350_lab_reset')) + '</button></div>') +
      v26350NoteBar();
    var boxes = body.querySelectorAll('[data-a26350-exp]');
    Array.prototype.forEach.call(boxes, function (b) {
      b.addEventListener('change', function () {
        V26350.s.experiments[b.getAttribute('data-a26350-exp')] = b.checked;
        v26350Save(); v26350RenderLab(body);
      });
    });
    var apply = body.querySelector('#a26350Apply');
    if (apply) apply.addEventListener('click', function () {
      v26350ApplyClasses(); V26350.s.audit.switches++; v26350Save();
      v26350Log('26350: applied ' + V26350.s.applied.length + ' experiments', 'ok');
      v26350Toast(v26350T('v26350_lab_apply') + ' · ' + V26350.s.applied.length);
    });
    var reset = body.querySelector('#a26350Reset');
    if (reset) reset.addEventListener('click', function () {
      V26350_EXPERIMENTS.forEach(function (e) { V26350.s.experiments[e.id] = false; });
      v26350ApplyClasses(); V26350.s.audit.switches++; v26350Save();
      v26350RenderLab(body);
    });
    return body;
  }

  /* ---------------- Channel Hub ---------------- */
  function v26350RenderChannels(body) {
    if (!body) return null;
    var rows = V26350_CHANNELS.map(function (c) {
      var selected = V26350.s.channel === c.id;
      return '<div class="a26350-ch ' + (selected ? 'is-current' : '') + '">' +
        '<div class="a26350-ch-name">' + v26350Esc(v26350T(c.label)) + '</div>' +
        '<div class="a26350-ch-build">' + v26350Esc(c.build) + '</div>' +
        '<span class="a26350-risk r-' + v26350Esc(c.risk.split('_').pop()) + '">' + v26350Esc(v26350T(c.risk)) + '</span>' +
        '<button class="btn" data-a26350-ch="' + v26350Esc(c.id) + '">' + v26350Esc(v26350T('v26350_ch_switch')) + '</button></div>';
    }).join('');
    body.innerHTML = v26350Head(v26350T('app_channelhub26350'), v26350T('v26350_ch_hint'), 'CHANNELS') +
      v26350Section(v26350T('v26350_ch_title'), '<div class="a26350-ch-current">' +
        v26350Esc(v26350T('v26350_ch_current')) + ': <b>' + v26350Esc(VTESTER26350.version) + '</b></div>' +
        '<div class="a26350-chs">' + rows + '</div>') + v26350NoteBar();
    var btns = body.querySelectorAll('[data-a26350-ch]');
    Array.prototype.forEach.call(btns, function (b) {
      b.addEventListener('click', function () {
        V26350.s.channel = b.getAttribute('data-a26350-ch');
        V26350.s.audit.actions++; V26350.s.audit.switches++; v26350Save();
        v26350Log('26350: channel simulated -> ' + V26350.s.channel, 'warn');
        v26350Toast(v26350T('v26350_ch_switched') + ' · ' + V26350.s.channel);
        v26350RenderChannels(body);
      });
    });
    return body;
  }

  /* ---------------- Telemetry ---------------- */
  function v26350BrowserReadout() {
    var nav = (typeof navigator !== 'undefined') ? navigator : {};
    var sc = (typeof screen !== 'undefined') ? screen : {};
    var rows = [
      ['v26350_tm_cores', nav.hardwareConcurrency || 'n/a'],
      ['v26350_tm_mem', nav.deviceMemory ? nav.deviceMemory + ' GB' : 'n/a'],
      ['v26350_tm_screen', sc.width ? sc.width + 'x' + sc.height : 'n/a'],
      ['v26350_tm_platform', nav.platform || 'n/a'],
      ['v26350_tm_lang', nav.language || 'n/a'],
      ['v26350_tm_online', (typeof navigator === 'undefined' || nav.onLine === undefined) ? 'n/a' : (nav.onLine ? 'online' : 'offline')]
    ];
    return rows.map(function (r) {
      return '<div class="a26350-tm-row"><span>' + v26350Esc(v26350T(r[0])) + '</span><b>' + v26350Esc(r[1]) + '</b></div>';
    }).join('');
  }
  function v26350RenderTelemetry(body) {
    if (!body) return null;
    var last = V26350.s.telemetry.sys || null;
    var sysHtml = last
      ? '<pre class="a26350-pre">' + v26350Esc(JSON.stringify(last, null, 2)) + '</pre>'
      : '<div class="a26350-tm-wait">' + v26350Esc(v26350T('v26350_tm_sys_wait')) + '</div>';
    body.innerHTML = v26350Head(v26350T('app_telemetry26350'), v26350T('v26350_tm_hint'), 'TELEMETRY') +
      v26350Section(v26350T('v26350_tm_local'), '<div class="a26350-tms">' + v26350BrowserReadout() + '</div>') +
      v26350Section(v26350T('v26350_tm_sys'), sysHtml +
        '<div class="a26350-btns"><button class="btn primary" id="a26350Probe">' + v26350Esc(v26350T('v26350_tm_probe')) + '</button>' +
        '<button class="btn" id="a26350Export">' + v26350Esc(v26350T('v26350_tm_export')) + '</button></div>') + v26350NoteBar();
    var probe = body.querySelector('#a26350Probe');
    if (probe) probe.addEventListener('click', function () {
      V26350.s.telemetry.probes++;
      if (typeof fetch === 'function' && typeof location !== 'undefined' && /^http/.test(location.protocol)) {
        fetch('api/sys/stats').then(function (r) { return r.ok ? r.json() : null; }).then(function (data) {
          V26350.s.telemetry.sys = data || { error: 'no-data' };
          V26350.s.telemetry.last = Date.now(); v26350Save();
          v26350RenderTelemetry(body);
        }).catch(function () {
          V26350.s.telemetry.sys = { error: 'bridge-unavailable' }; v26350Save(); v26350RenderTelemetry(body);
        });
      } else {
        V26350.s.telemetry.sys = { error: 'file-mode' }; v26350Save(); v26350RenderTelemetry(body);
      }
      v26350Log('26350: telemetry probe #' + V26350.s.telemetry.probes);
    });
    var exp = body.querySelector('#a26350Export');
    if (exp) exp.addEventListener('click', function () {
      V26350.s.audit.exports++; v26350Save();
      var text = v26350Export();
      if (typeof navigator !== 'undefined' && navigator.clipboard && navigator.clipboard.writeText) {
        try { navigator.clipboard.writeText(text); } catch (e) {}
      }
      v26350Toast(v26350T('v26350_tm_exported'));
      v26350Log('26350: report exported', 'ok');
    });
    return body;
  }

  var V26350_RENDER = {
    alphalab26350: v26350RenderLab,
    channelhub26350: v26350RenderChannels,
    telemetry26350: v26350RenderTelemetry
  };

  /* ---------------- Non-invasive hooks ---------------- */
  if (typeof AppWindows !== 'undefined' && typeof AppWindows._renderContent === 'function') {
    var v26350ContentOld = AppWindows._renderContent;
    AppWindows._renderContent = function (win, type, opts) {
      var out = v26350ContentOld.apply(this, arguments);
      if (V26350_RENDER[type]) { v26350Note(type); return V26350_RENDER[type](win.querySelector('.win-body'), opts); }
      return out;
    };
    V26350.renderWrapper = true;
  }
  if (typeof V27 !== 'undefined') V27.types = V27.types.concat(VTESTER26350.types);
  if (typeof V231_CATS !== 'undefined') {
    VTESTER26350.types.forEach(function (t) { V231_CATS[t] = 'system'; });
  }
  if (typeof C4_GROUPS !== 'undefined') {
    C4_GROUPS.super26350 = V26350_ARGS.slice();
    if (typeof C4_GROUP_LABEL !== 'undefined') C4_GROUP_LABEL.super26350 = 'c4_g_super26350';
  }
  if (typeof C4_ARGS !== 'undefined') {
    V26350_ARGS.forEach(function (a) { if (C4_ARGS.indexOf(a) < 0) C4_ARGS.push(a); });
  }
  if (typeof t4123RunArg === 'function') {
    var v26350ArgOld = t4123RunArg;
    var V26350_APP_ARGS = { alphalab26350: 'alphalab26350', channelhub26350: 'channelhub26350',
                            telemetry26350: 'telemetry26350' };
    t4123RunArg = function (cmd, value) {
      var c = String(cmd || '');
      if (V26350_ARGS.indexOf(c) >= 0 && V26350_APP_ARGS[c]) {
        if (typeof AppWindows !== 'undefined' && AppWindows.open) AppWindows.open(V26350_APP_ARGS[c]);
      }
      if (c === 'audit26350') v26350Log('26350 audit: ' + V26350.s.audit.actions + ' actions');
      else return v26350ArgOld.apply(this, arguments);
    };
  }

  /* ---------------- Boot ---------------- */
  v26350Load();
  try { v26350ApplyClasses(); } catch (e) {}
  if (typeof document !== 'undefined') {
    document.addEventListener('DOMContentLoaded', function () { try { v26350ApplyClasses(); } catch (e) {} });
  }

  window.__simulator26350 = {
    version: VTESTER26350.version,
    release: VTESTER26350.release,
    channel: VTESTER26350.channel,
    stability: VTESTER26350.stability,
    apps: VTESTER26350.types.slice(),
    render: V26350_RENDER,
    flags: { all: V26350_KEYS.slice(), groups: V26350_ORDER.slice(), is: v26350Flag, set: v26350SetFlag },
    lab: { apply: v26350ApplyClasses, experiments: V26350_EXPERIMENTS.slice() },
    channel: { list: V26350_CHANNELS.slice(), current: function () { return V26350.s.channel; } },
    audit: v26350Audit, export: v26350Export,
    state: V26350
  };
})();
