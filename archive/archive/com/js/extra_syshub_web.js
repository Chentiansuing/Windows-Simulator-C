  /* ============================================================
     Windows Simulator Tester 26350.0124 — Danger Update.

     Unified System Center: one window that groups every "center / hub"
     application shipped across the whole version history. Clicking an entry
     opens the original window through AppWindows.open(), so no existing
     renderer, setting or state is removed — this is a true consolidation of
     entry points, not a rewrite of the applications themselves.

     Non-invasive: wraps AppWindows._renderContent and V27.types only.
     ============================================================ */
  (function () {
  var VSYSHUB = {
    version: '36.0.26350.0124',
    release: 'Danger Update',
    types: ['systemhub'],
    key: 'win11_syshub_state'
  };

  /* Only apps with a real window + translation key are listed. */
  var VSYSHUB_GROUPS = [
    { id: 'mail', label: 'vsh_group_mail', apps: [
      { type: 'mailhub', icon: '✉', tint: '#0f6cbd' },
      { type: 'notifications', icon: '🔔', tint: '#0f9d58' }
    ]},
    { id: 'control', label: 'vsh_group_control', apps: [
      { type: 'controlcenter', icon: '☰', tint: '#2563eb' },
      { type: 'security', icon: '🛡', tint: '#e11d48' },
      { type: 'aerocenter', icon: '◐', tint: '#7c3aed' },
      { type: 'settingshub', icon: '⚙', tint: '#475569' }
    ]},
    { id: 'system', label: 'vsh_group_system', apps: [
      { type: 'releasehub', icon: '★', tint: '#8b5cf6' },
      { type: 'channelhub26350', icon: '⌁', tint: '#db2777' },
      { type: 'diag', icon: '✓', tint: '#0d9488' },
      { type: 'telemetry26350', icon: '∿', tint: '#0f766e' }
    ]},
    { id: 'connect', label: 'vsh_group_connect', apps: [
      { type: 'devicecenter', icon: '▣', tint: '#0284c7' },
      { type: 'bridgehub', icon: '⇄', tint: '#0369a1' },
      { type: 'connecthub', icon: '⌁', tint: '#0891b2' },
      { type: 'gamehub', icon: '◈', tint: '#4f46e5' },
      { type: 'videohub', icon: '▤', tint: '#be123c' },
      { type: 'synccenter', icon: '⟳', tint: '#059669' }
    ]},
    { id: 'studio', label: 'vsh_group_studio', apps: [
      { type: 'mergehub', icon: '⋈', tint: '#7c3aed' },
      { type: 'importhub', icon: '⇩', tint: '#b45309' },
      { type: 'securityhub', icon: '⛨', tint: '#be123c' },
      { type: 'featurehub', icon: '✦', tint: '#2563eb' },
      { type: 'betacenter', icon: 'β', tint: '#9333ea' },
      { type: 'alphalab26350', icon: 'α', tint: '#db2777' }
    ]}
  ];

  var VSYSHUB_FALLBACK = {
    'app_systemhub': '系统中心', 'app_mailhub': '邮件中心', 'app_notifications': '通知中心',
    'app_controlcenter': '控制中心', 'app_security': 'Windows 安全中心', 'app_aerocenter': 'Aero 中心',
    'app_settingshub': '统一设置中心', 'app_releasehub': '版本中心', 'app_channelhub26350': '发布频道',
    'app_diag': '诊断中心', 'app_telemetry26350': '诊断遥测', 'app_devicecenter': '设备中心',
    'app_bridgehub': '桥接网络', 'app_connecthub': '连接与媒体', 'app_gamehub': '游戏中心',
    'app_videohub': '视频工作台', 'app_synccenter': '同步中心', 'app_mergehub': '合并中心',
    'app_importhub': '导入中心', 'app_securityhub': '安全与隐私', 'app_featurehub': '功能更新中心',
    'app_betacenter': 'Beta 中心', 'app_alphalab26350': 'Alpha 实验室',
    'vsh_group_mail': '邮件与通知', 'vsh_group_control': '控制与安全', 'vsh_group_system': '系统与诊断',
    'vsh_group_connect': '连接与设备', 'vsh_group_studio': '工作室与频道',
    'vsh_hint': '所有中心汇聚于此。点击任意项目打开对应应用，原有功能完整保留。',
    'vsh_count': '{n} 个应用', 'vsh_open': '打开', 'vsh_danger': '危险更新 · 合并入口',
    'vsh_empty': '没有可用的中心应用', 'vsh_back': '返回系统中心'
  };

  function vshT(k) {
    try { return (typeof _t === 'function' && _t(k)) || VSYSHUB_FALLBACK[k] || k; }
    catch (e) { return VSYSHUB_FALLBACK[k] || k; }
  }
  function vshEsc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];
    });
  }
  function vshState() {
    try { return JSON.parse(localStorage.getItem(VSYSHUB.key) || '{}') || {}; }
    catch (e) { return {}; }
  }
  function vshSave(st) {
    try { localStorage.setItem(VSYSHUB.key, JSON.stringify(st)); } catch (e) {}
  }

  function vshEntries() {
    var out = [];
    VSYSHUB_GROUPS.forEach(function (g) {
      g.apps.forEach(function (a) { out.push({ type: a.type, icon: a.icon, tint: a.tint, group: g.id }); });
    });
    return out;
  }

  function vshHead(title, sub, badge) {
    return '<div class="v29-head" style="display:flex;align-items:center;gap:12px;padding:14px 18px;border-bottom:1px solid rgba(128,128,128,.18)">' +
      '<h2 style="margin:0;font-size:18px;font-weight:650">' + vshEsc(title) + '</h2>' +
      (badge ? '<span class="v35-chip" style="padding:2px 8px;border-radius:999px;background:#7c3aed;color:#fff;font-size:11px">' + vshEsc(badge) + '</span>' : '') +
      '<p style="margin:0;color:var(--muted,#888);font-size:12px">' + vshEsc(sub) + '</p></div>';
  }

  function vshRenderSystemHub(body) {
    var st = vshState();
    st.lastOpen = 'systemhub';
    vshSave(st);
    var total = vshEntries().length;
    var html = vshHead(vshT('app_systemhub'), vshT('vsh_hint'), vshT('vsh_danger'));
    html += '<div class="vsh-wrap" style="padding:16px 18px;overflow:auto;height:100%;box-sizing:border-box">';
    html += '<div class="vsh-summary" style="margin-bottom:14px;padding:10px 12px;border-radius:10px;background:rgba(124,58,237,.09);font-size:12px">' +
      vshEsc(vshT('vsh_count').replace('{n}', total)) + '</div>';
    VSYSHUB_GROUPS.forEach(function (g) {
      html += '<section class="vsh-group" style="margin-bottom:18px">';
      html += '<h3 style="margin:0 0 8px;font-size:13px;font-weight:650;color:var(--accent,#7c3aed)">' + vshEsc(vshT(g.label)) + '</h3>';
      html += '<div class="vsh-grid" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px">';
      g.apps.forEach(function (a) {
        html += '<button class="vsh-app" data-vsh-type="' + vshEsc(a.type) + '" style="display:flex;align-items:center;gap:10px;padding:10px;border:1px solid rgba(128,128,128,.2);border-radius:10px;background:transparent;color:inherit;cursor:pointer;text-align:left;font-size:12px">' +
          '<span class="vsh-ico" style="width:28px;height:28px;border-radius:8px;display:inline-flex;align-items:center;justify-content:center;color:#fff;background:' + vshEsc(a.tint) + '">' + vshEsc(a.icon) + '</span>' +
          '<span>' + vshEsc(vshT('app_' + a.type)) + '</span></button>';
      });
      html += '</div></section>';
    });
    html += '</div>';
    body.innerHTML = html;
    Array.prototype.forEach.call(body.querySelectorAll('.vsh-app'), function (btn) {
      btn.addEventListener('click', function () {
        var t = btn.getAttribute('data-vsh-type');
        var st2 = vshState(); st2.lastOpen = t; vshSave(st2);
        if (typeof AppWindows !== 'undefined' && AppWindows.open) AppWindows.open(t);
      });
    });
  }

  var vshRenderOld = AppWindows._renderContent;
  AppWindows._renderContent = function (win, type, opts) {
    if (type === 'systemhub') return vshRenderSystemHub(win.querySelector('.win-body'));
    return vshRenderOld.apply(this, arguments);
  };

  var vshTitleOld = AppWindows._titleForType;
  if (typeof vshTitleOld === 'function') {
    AppWindows._titleForType = function (type) {
      if (type === 'systemhub') return vshT('app_systemhub');
      return vshTitleOld.apply(this, arguments);
    };
  }

  if (typeof V27 !== 'undefined' && V27.types && V27.types.indexOf('systemhub') < 0) {
    V27.types = V27.types.concat(VSYSHUB.types);
  }
  if (typeof V231_CATS !== 'undefined') V231_CATS.systemhub = 'system';
  if (typeof C4_ARGS !== 'undefined' && C4_ARGS.indexOf('systemhub') < 0) C4_ARGS.push('systemhub');
  if (typeof C4_GROUPS !== 'undefined') C4_GROUPS.systemcenter = ['systemhub'];
  if (typeof t4123RunArg === 'function') {
    var vshArgOld = t4123RunArg;
    t4123RunArg = function (cmd, value) {
      if (cmd === 'systemhub') { if (typeof AppWindows !== 'undefined') AppWindows.open('systemhub'); return true; }
      return vshArgOld.apply(this, arguments);
    };
  }

  window.__syshub26350 = {
    version: VSYSHUB.version, release: VSYSHUB.release,
    types: VSYSHUB.types.slice(), groups: VSYSHUB_GROUPS.map(function (g) { return g.id; }),
    entries: vshEntries(), render: vshRenderSystemHub,
    fallbackKeys: VSYSHUB_FALLBACK
  };
  })();
