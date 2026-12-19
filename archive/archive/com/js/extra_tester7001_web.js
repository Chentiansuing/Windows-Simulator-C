  /* ============================================================
     Windows Simulator Tester 26330.7001 — BIOS & Desktop Edition
     Simulated pre-boot BIOS, fullscreen layouts, extended hotkeys,
     system-process BSOD guard, W11SIM-Award, Run 2.0 and Settings 2.0.
     Everything is injected without replacing the existing engines.
     ============================================================ */
  var VTESTER7001 = {
    version: '36.0.26330.7001',
    release: 'BIOS & Desktop Edition',
    types: ['bioslab', 'layoutlab', 'keymap', 'award', 'run2', 'settings2', 'superhub7001'],
    key: 'win11_tester7001_state'
  };

  var V7001_GROUPS = {
    bios: ['postScreen', 'biosSetup', 'bootLog'],
    layout: ['focusLayout', 'cinemaLayout', 'canvasLayout'],
    keys: ['keyHints', 'keySound', 'keyAudit'],
    system: ['procGuard', 'awardCenter', 'run2Settings2']
  };
  var V7001_ORDER = ['bios', 'layout', 'keys', 'system'];
  var V7001_DEFAULT = {};
  V7001_ORDER.forEach(function (g) {
    V7001_GROUPS[g].forEach(function (k) { V7001_DEFAULT[k] = true; });
  });
  var V7001_KEYS = Object.keys(V7001_DEFAULT);

  var V7001_LAYOUTS = ['standard', 'focus', 'cinema', 'canvas'];
  var V7001_POST_LINES = [
    'v7001_bios_line_1', 'v7001_bios_line_2', 'v7001_bios_line_3', 'v7001_bios_line_4',
    'v7001_bios_line_5', 'v7001_bios_line_6', 'v7001_bios_line_7', 'v7001_bios_line_8'
  ];
  var V7001_PROCS = [
    ['sys_idle', 'System Idle Process', 'SYSTEM_SERVICE_EXCEPTION'],
    ['sys_svchost', 'svchost.exe', 'CRITICAL_PROCESS_DIED'],
    ['sys_dwm', 'dwm.exe', 'DRIVER_IRQL_NOT_LESS_OR_EQUAL'],
    ['sys_defender', 'MsMpEng.exe', 'KERNEL_SECURITY_CHECK_FAILURE'],
    ['sys_runtime', 'RuntimeBroker.exe', 'MEMORY_MANAGEMENT']
  ];
  var V7001_AWARDS = [
    ['post', 'v7001_award_post', 'v7001_award_post_d', '01'],
    ['setup', 'v7001_award_setup', 'v7001_award_setup_d', '02'],
    ['boot', 'v7001_award_boot', 'v7001_award_boot_d', '03'],
    ['layout', 'v7001_award_layout', 'v7001_award_layout_d', '04'],
    ['hotkey', 'v7001_award_hotkey', 'v7001_award_hotkey_d', '05'],
    ['bsod', 'v7001_award_bsod', 'v7001_award_bsod_d', '06'],
    ['award', 'v7001_award_award', 'v7001_award_award_d', '07'],
    ['run2', 'v7001_award_run2', 'v7001_award_run2_d', '08'],
    ['settings2', 'v7001_award_settings2', 'v7001_award_settings2_d', '09'],
    ['audit', 'v7001_award_audit', 'v7001_award_audit_d', '10']
  ];

  function v7001Blank() {
    return {
      flags: {},
      bios: {
        bootOrder: 'nvme', secureBoot: true, tpm: true, fastBoot: false,
        speed: 'normal', postCount: 0, lastPost: 0, log: []
      },
      layout: { current: 'standard', visits: { standard: 1, focus: 0, cinema: 0, canvas: 0 } },
      keys: { used: {}, last: '', count: 0 },
      award: { unlocked: [], last: '' },
      run: { history: [], last: '' },
      settings: { changes: [], last: '' },
      proc: { kills: [], last: '', lastCode: '' }
    };
  }
  var V7001 = {
    s: v7001Blank(),
    bios: { active: false, first: true, pending: null, step: 0, timer: 0, el: null, setup: null, hooked: false, listener: null },
    bsod: { active: false, timer: 0, el: null, hooked: false },
    proc: { hooked: false, observer: null, observed: [] },
    keys: { hooked: false, combos: [] },
    run: { hooked: false },
    settings: { hooked: false },
    taskmgr: { hooked: false }
  };

  /* 26340.2901: built-in zh-CN fallback so 7001 screens never show raw keys
     when i18n is not ready (file:// or early boot). */
  var V7001_FALLBACK = {
    "v7001_audit_title": "实时审计",
    "v7001_award_audit": "审计员",
    "v7001_award_audit_d": "导出 7001 审计 JSON。",
    "v7001_award_award": "收藏家",
    "v7001_award_award_d": "打开 W11SIM-Award 勋章柜。",
    "v7001_award_boot": "顺利移交",
    "v7001_award_boot_d": "让 BIOS 顺利移交启动管理器。",
    "v7001_award_bsod": "蓝屏幸存者",
    "v7001_award_bsod_d": "结束受保护的系统进程并成功恢复。",
    "v7001_award_d": "使用模拟器功能来收集勋章。",
    "v7001_award_hotkey": "快捷键飞行员",
    "v7001_award_hotkey_d": "使用五种不同的新快捷键。",
    "v7001_award_layout": "四通八达",
    "v7001_award_layout_d": "体验全部四套全屏布局。",
    "v7001_award_list": "勋章柜",
    "v7001_award_off": "未解锁",
    "v7001_award_on": "已解锁",
    "v7001_award_post": "首次自检",
    "v7001_award_post_d": "完成一次模拟 BIOS 加电自检。",
    "v7001_award_progress": "你的收藏",
    "v7001_award_recent": "最近获得",
    "v7001_award_run2": "运行高手",
    "v7001_award_run2_d": "在运行 2.0 中执行命令。",
    "v7001_award_settings2": "控制室",
    "v7001_award_settings2_d": "通过设置 2.0 工具栏更改选项。",
    "v7001_award_setup": "固件玩家",
    "v7001_award_setup_d": "打开 BIOS 设置程序。",
    "v7001_award_toast": "勋章解锁：{n}",
    "v7001_awards": "勋章",
    "v7001_bios_actions": "BIOS 操作",
    "v7001_bios_d": "模拟 POST 自检、启动配置与设置按键。",
    "v7001_bios_hint": "F2 / Del：设置    Esc / Enter：跳过自检    Alt+Shift+1…4：切换布局",
    "v7001_bios_line_1": "W11SIM BIOS (C) 2026 模拟器版",
    "v7001_bios_line_2": "CPU：W11SIM 虚拟处理器 - 正在检查微码... 正常",
    "v7001_bios_line_3": "内存检测：16384 MB 正常",
    "v7001_bios_line_4": "正在检测存储控制器... 已找到 NVMe 控制器",
    "v7001_bios_line_5": "TPM 2.0：就绪    安全启动：已启用",
    "v7001_bios_line_6": "正在从模拟 NVRAM 加载启动配置... 正常",
    "v7001_bios_line_7": "正在初始化 Windows Simulator Tester 26330.7001...",
    "v7001_bios_line_8": "正在移交启动管理器。",
    "v7001_bios_log": "自检日志",
    "v7001_bios_meta": "启动：{o}    安全启动：{s}    TPM：{t}",
    "v7001_bios_state": "固件状态",
    "v7001_boot_network": "网络启动",
    "v7001_boot_nvme": "NVMe 固态硬盘",
    "v7001_boot_order": "启动顺序",
    "v7001_boot_ssd": "SATA 固态硬盘",
    "v7001_boot_usb": "U 盘",
    "v7001_bsod_proc": "一个受保护的系统进程被结束：{n}",
    "v7001_bsod_recovered": "结束 {n} 后已恢复。",
    "v7001_bsod_title": "你的设备遇到问题，需要重新启动。",
    "v7001_cancel": "取消",
    "v7001_diag_apps": "七个 7001 应用已注册",
    "v7001_diag_award": "十枚勋章可用",
    "v7001_diag_bios": "BIOS 钩子与配置生效",
    "v7001_diag_flags": "十二项标识默认开启",
    "v7001_diag_keys": "十二条快捷键已挂钩",
    "v7001_diag_layout": "四套布局可用",
    "v7001_diag_proc": "任务管理器保护与五种停止代码",
    "v7001_diag_run": "运行 2.0 升级与命令索引",
    "v7001_diag_settings": "设置 2.0 工具栏生效",
    "v7001_empty": "暂时没有记录。",
    "v7001_export": "导出审计",
    "v7001_export_failed": "此浏览器中导出失败。",
    "v7001_exported": "审计已导出。",
    "v7001_fast_boot": "快速启动",
    "v7001_flag_awardCenter": "W11SIM-Award 中心",
    "v7001_flag_biosSetup": "BIOS 设置程序",
    "v7001_flag_bootLog": "自检日志",
    "v7001_flag_canvasLayout": "画布布局",
    "v7001_flag_cinemaLayout": "影院布局",
    "v7001_flag_focusLayout": "专注布局",
    "v7001_flag_keyAudit": "快捷键审计",
    "v7001_flag_keyHints": "快捷键大全",
    "v7001_flag_keySound": "快捷键音效",
    "v7001_flag_postScreen": "模拟自检画面",
    "v7001_flag_procGuard": "系统进程保护",
    "v7001_flag_run2Settings2": "运行/设置 2.0",
    "v7001_flags": "功能标识",
    "v7001_group_bios": "BIOS",
    "v7001_group_keys": "快捷键",
    "v7001_group_layout": "全屏布局",
    "v7001_group_system": "系统保护",
    "v7001_hub_actions": "快捷操作",
    "v7001_hub_d": "所有 7001 模块、标识与审计数字集中在一页。",
    "v7001_key_award": "打开 W11SIM-Award",
    "v7001_key_bios": "重播 BIOS 自检",
    "v7001_key_cycle": "循环切换布局",
    "v7001_key_distinct": "不同按键",
    "v7001_key_hub": "打开审计中心",
    "v7001_key_keys": "打开快捷键大全",
    "v7001_key_layout1": "标准布局",
    "v7001_key_layout2": "专注布局",
    "v7001_key_layout3": "影院布局",
    "v7001_key_layout4": "画布布局",
    "v7001_key_list": "快捷键列表",
    "v7001_key_presses": "按键次数",
    "v7001_key_run2": "打开运行 2.0",
    "v7001_key_settings2": "打开设置 2.0",
    "v7001_key_setup": "打开 BIOS 设置",
    "v7001_key_stats": "快捷键统计",
    "v7001_keys": "快捷键",
    "v7001_keys_d": "十二条新组合键，带实时使用计数。",
    "v7001_layout_applied": "布局已应用：{n}",
    "v7001_layout_canvas": "画布",
    "v7001_layout_canvas_d": "柔和模糊壁纸，窗口表面呈半透明质感。",
    "v7001_layout_cinema": "影院",
    "v7001_layout_cinema_d": "壁纸加入宽银幕效果，窗口居中，适合演示。",
    "v7001_layout_d": "四种桌面布局，带实时预览图。",
    "v7001_layout_focus": "专注",
    "v7001_layout_focus_d": "淡化任务栏与桌面图标，让窗口成为焦点。",
    "v7001_layout_gallery": "布局库",
    "v7001_layout_keys": "布局热键",
    "v7001_layout_standard": "标准",
    "v7001_layout_standard_d": "熟悉的 Windows 11 桌面，保留全部界面元素。",
    "v7001_layouts": "布局",
    "v7001_link_award": "打开W11SIM-Award",
    "v7001_link_bioslab": "打开模拟 BIOS",
    "v7001_link_keymap": "打开快捷键大全",
    "v7001_link_layoutlab": "打开全屏布局",
    "v7001_link_run2": "打开运行 2.0",
    "v7001_link_settings2": "打开设置 2.0",
    "v7001_link_superhub7001": "打开701 超级中心",
    "v7001_off": "功能已关闭",
    "v7001_on": "开启",
    "v7001_open_setup": "打开 BIOS 设置",
    "v7001_post_count": "自检次数",
    "v7001_post_speed": "自检速度",
    "v7001_replay_post": "重播自检",
    "v7001_run2_emptyhist": "暂无最近命令",
    "v7001_run2_go": "运行",
    "v7001_run2_hint": "按 Enter 运行高亮命令。历史记录只保存在本机。",
    "v7001_run2_none": "没有匹配的命令。",
    "v7001_run2_ph": "输入命令、应用或勋章...",
    "v7001_run2_sub": "搜索应用、命令与历史记录。",
    "v7001_run2_title": "运行 2.0",
    "v7001_save_exit": "保存并退出",
    "v7001_secure_boot": "安全启动",
    "v7001_set_about": "关于",
    "v7001_set_accounts": "账户",
    "v7001_set_apps": "应用",
    "v7001_set_award": "勋章",
    "v7001_set_keys": "快捷键",
    "v7001_set_layout": "布局",
    "v7001_set_personal": "个性化",
    "v7001_set_proc": "进程保护",
    "v7001_set_system": "系统",
    "v7001_set_time": "时间和语言",
    "v7001_settings2_fallback": "设置 2.0 工具栏已加载；此环境下内置设置页不可用。",
    "v7001_settings2_sub": "经典页面加上实时 7001 控件。",
    "v7001_settings2_title": "设置 2.0",
    "v7001_setup_saved": "BIOS 设置已保存在本机。",
    "v7001_setup_title": "W11SIM BIOS 设置 7001",
    "v7001_skip_post": "跳过自检",
    "v7001_speed_fast": "快速",
    "v7001_speed_normal": "正常",
    "v7001_tpm": "TPM 2.0",
    "v7001_visits": "次使用"
  };

  function v7001T(k, ctx) {
    var v = (typeof _t === 'function' ? _t(k) : '') || k;
    if (v === k && Object.prototype.hasOwnProperty.call(V7001_FALLBACK, k)) v = V7001_FALLBACK[k];
    if (ctx && typeof ctx === 'object') {
      Object.keys(ctx).forEach(function (key) {
        v = String(v).split('{' + key + '}').join(String(ctx[key]));
      });
    }
    return v;
  }
  function v7001Esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function v7001Toast(msg) { if (typeof toast === 'function') { try { toast(msg); } catch (e) {} } }
  function v7001Log(msg, kind) {
    if (typeof t4123Log === 'function') { try { t4123Log(msg, kind || 'ok'); } catch (e) {} }
  }
  function v7001Flag(k) {
    return Object.prototype.hasOwnProperty.call(V7001.s.flags, k)
      ? V7001.s.flags[k] === true : V7001_DEFAULT[k] === true;
  }
  function v7001SetFlag(k, on) {
    if (V7001_KEYS.indexOf(k) < 0) return false;
    V7001.s.flags[k] = !!on;
    v7001Save();
    v7001ApplyLayout();
    return true;
  }
  function v7001OnCount() { return V7001_KEYS.filter(v7001Flag).length; }
  function v7001Save() { try { localStorage.setItem(VTESTER7001.key, JSON.stringify(V7001.s)); } catch (e) {} }
  function v7001Load() {
    V7001.s = v7001Blank();
    V7001_KEYS.forEach(function (k) { V7001.s.flags[k] = true; });
    try {
      var raw = JSON.parse(localStorage.getItem(VTESTER7001.key) || '{}');
      if (raw && typeof raw === 'object') {
        V7001_KEYS.forEach(function (k) {
          if (raw.flags && typeof raw.flags[k] === 'boolean') V7001.s.flags[k] = raw.flags[k];
        });
        ['bios', 'layout', 'keys', 'award', 'run', 'settings', 'proc'].forEach(function (g) {
          if (!raw[g] || typeof raw[g] !== 'object') return;
          Object.keys(V7001.s[g]).forEach(function (k) {
            var want = V7001.s[g][k];
            var got = raw[g][k];
            if (Array.isArray(want) && Array.isArray(got)) V7001.s[g][k] = got.slice(0, 40);
            else if (want && typeof want === 'object' && got && typeof got === 'object') {
              Object.keys(want).forEach(function (sub) {
                if (typeof got[sub] === typeof want[sub]) want[sub] = got[sub];
              });
            } else if (typeof got === typeof want) V7001.s[g][k] = got;
          });
        });
      }
    } catch (e) {}
    if (V7001_LAYOUTS.indexOf(V7001.s.layout.current) < 0) V7001.s.layout.current = 'standard';
    v7001Save();
  }
  function v7001El(tag, cls, html) {
    var el = document.createElement(tag);
    if (cls) el.className = cls;
    if (html != null) el.innerHTML = html;
    return el;
  }
  function v7001Beep(kind) {
    if (!v7001Flag('keySound')) return;
    try {
      var AC = (typeof window !== 'undefined' && (window.AudioContext || window.webkitAudioContext)) || null;
      if (!AC) return;
      var ac = new AC(), osc = ac.createOscillator(), gain = ac.createGain();
      osc.type = kind === 'bsod' ? 'sawtooth' : 'sine';
      osc.frequency.value = kind === 'award' ? 880 : kind === 'bsod' ? 160 : 520;
      gain.gain.setValueAtTime(0.045, ac.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + 0.13);
      osc.connect(gain); gain.connect(ac.destination);
      osc.start(); osc.stop(ac.currentTime + 0.14);
    } catch (e) {}
  }
  function v7001Download(name, text, mime) {
    try {
      var blob = new Blob([text], { type: mime || 'application/json;charset=utf-8' });
      var url = URL.createObjectURL(blob);
      var a = v7001El('a');
      a.href = url; a.download = name;
      document.body.appendChild(a); a.click();
      document.body.removeChild(a);
      setTimeout(function () { URL.revokeObjectURL(url); }, 1200);
      return true;
    } catch (e) { return false; }
  }

  /* ---------------- 1. Award ---------------- */
  function v7001Unlock(id) {
    var found = V7001_AWARDS.filter(function (a) { return a[0] === id; })[0];
    if (!found || V7001.s.award.unlocked.indexOf(id) >= 0) return false;
    V7001.s.award.unlocked.push(id);
    V7001.s.award.last = id;
    v7001Beep('award');
    v7001Toast(v7001T('v7001_award_toast', { n: v7001T(found[1]) }));
    v7001Save();
    return true;
  }
  function v7001AwardCard(a) {
    var got = V7001.s.award.unlocked.indexOf(a[0]) >= 0;
    return '<div class="v7001-award' + (got ? ' got' : '') + '" data-award="' + a[0] + '">' +
      '<span class="v7001-award__n">' + a[3] + '</span>' +
      '<b>' + v7001Esc(v7001T(a[1])) + '</b>' +
      '<span>' + v7001Esc(v7001T(a[2])) + '</span>' +
      '<em>' + v7001Esc(v7001T(got ? 'v7001_award_on' : 'v7001_award_off')) + '</em></div>';
  }

  /* ---------------- 2. BIOS POST + setup ---------------- */
  function v7001BiosHost() {
    if (!V7001.bios.el) {
      V7001.bios.el = v7001El('div', 'v7001-bios');
      document.body.appendChild(V7001.bios.el);
    }
    return V7001.bios.el;
  }
  function v7001BiosDraw() {
    var el = V7001.bios.el;
    if (!el) return '';
    var n = V7001.bios.step;
    var shown = V7001_POST_LINES.slice(0, n).map(function (k) {
      return '<div class="v7001-bios__line">' + v7001Esc(v7001T(k)) + '</div>';
    }).join('');
    var pct = Math.min(100, Math.round(n / V7001_POST_LINES.length * 100));
    var html = '<div class="v7001-bios__box">' +
      '<div class="v7001-bios__brand">W11SIM BIOS <span>' + v7001Esc(VTESTER7001.version) + '</span></div>' +
      '<div class="v7001-bios__meta">' + v7001Esc(v7001T('v7001_bios_meta', {
        o: V7001.s.bios.bootOrder.toUpperCase(),
        s: V7001.s.bios.secureBoot ? 'ON' : 'OFF',
        t: V7001.s.bios.tpm ? 'ON' : 'OFF'
      })) + '</div>' +
      '<div class="v7001-bios__lines">' + shown + '</div>' +
      '<div class="v7001-bios__bar"><i style="width:' + pct + '%"></i></div>' +
      '<div class="v7001-bios__hint">' + v7001Esc(v7001T('v7001_bios_hint')) + '</div>' +
      '</div>';
    el.innerHTML = html;
    return html;
  }
  function v7001BiosTick() {
    if (!V7001.bios.active) return false;
    V7001.bios.step++;
    v7001BiosDraw();
    if (V7001.bios.step < V7001_POST_LINES.length) return false;
    v7001BiosFinish();
    return true;
  }
  function v7001BiosStart(pendingId) {
    if (!v7001Flag('postScreen')) {
      if (typeof v7001GoOld === 'function' && pendingId) v7001GoOld(pendingId);
      return false;
    }
    var el = v7001BiosHost();
    V7001.bios.active = true;
    V7001.bios.first = false;
    V7001.bios.pending = pendingId || null;
    V7001.bios.step = 0;
    el.classList.add('on');
    v7001BiosDraw();
    var delay = V7001.s.bios.speed === 'fast' ? 170 : 420;
    if (V7001.bios.timer) clearInterval(V7001.bios.timer);
    V7001.bios.timer = setInterval(v7001BiosTick, delay);
    v7001Unlock('post');
    return true;
  }
  function v7001BiosFinish() {
    if (!V7001.bios.active) return false;
    V7001.bios.active = false;
    if (V7001.bios.timer) { clearInterval(V7001.bios.timer); V7001.bios.timer = 0; }
    if (V7001.bios.el) V7001.bios.el.classList.remove('on');
    V7001.s.bios.postCount++;
    V7001.s.bios.lastPost = Date.now();
    if (v7001Flag('bootLog')) {
      V7001.s.bios.log.unshift({ t: V7001.s.bios.lastPost, mode: V7001.s.bios.bootOrder });
      V7001.s.bios.log = V7001.s.bios.log.slice(0, 20);
    }
    v7001Save();
    v7001Unlock('boot');
    var id = V7001.bios.pending;
    V7001.bios.pending = null;
    if (id && typeof v7001GoOld === 'function') v7001GoOld(id);
    return true;
  }
  function v7001BiosSkip() {
    if (!V7001.bios.active) return false;
    V7001.bios.step = V7001_POST_LINES.length;
    return v7001BiosFinish();
  }
  function v7001BiosSetupOpen() {
    if (!v7001Flag('biosSetup')) { v7001Toast(v7001T('v7001_off')); return false; }
    if (V7001.bios.setup) {
      V7001.bios.setup.classList.add('on');
      return true;
    }
    var el = v7001El('div', 'v7001-setup');
    document.body.appendChild(el);
    V7001.bios.setup = el;
    v7001BiosSetupDraw();
    el.classList.add('on');
    v7001Unlock('setup');
    return true;
  }
  function v7001BiosSetupDraw() {
    var el = V7001.bios.setup;
    if (!el) return '';
    var b = V7001.s.bios;
    var opts = ['nvme', 'ssd', 'usb', 'network'].map(function (v) {
      return '<option value="' + v + '"' + (b.bootOrder === v ? ' selected' : '') + '>' +
        v7001Esc(v7001T('v7001_boot_' + v)) + '</option>';
    }).join('');
    var speeds = ['normal', 'fast'].map(function (v) {
      return '<option value="' + v + '"' + (b.speed === v ? ' selected' : '') + '>' +
        v7001Esc(v7001T('v7001_speed_' + v)) + '</option>';
    }).join('');
    var html = '<div class="v7001-setup__box">' +
      '<div class="v7001-setup__bar">' + v7001Esc(v7001T('v7001_setup_title')) + '</div>' +
      '<label class="v7001-setup__row"><span>' + v7001Esc(v7001T('v7001_boot_order')) + '</span>' +
        '<select data-v7001-bios="bootOrder">' + opts + '</select></label>' +
      '<label class="v7001-setup__row"><span>' + v7001Esc(v7001T('v7001_secure_boot')) + '</span>' +
        '<input type="checkbox" data-v7001-bios="secureBoot"' + (b.secureBoot ? ' checked' : '') + '></label>' +
      '<label class="v7001-setup__row"><span>' + v7001Esc(v7001T('v7001_tpm')) + '</span>' +
        '<input type="checkbox" data-v7001-bios="tpm"' + (b.tpm ? ' checked' : '') + '></label>' +
      '<label class="v7001-setup__row"><span>' + v7001Esc(v7001T('v7001_fast_boot')) + '</span>' +
        '<input type="checkbox" data-v7001-bios="fastBoot"' + (b.fastBoot ? ' checked' : '') + '></label>' +
      '<label class="v7001-setup__row"><span>' + v7001Esc(v7001T('v7001_post_speed')) + '</span>' +
        '<select data-v7001-bios="speed">' + speeds + '</select></label>' +
      '<div class="v7001-setup__foot">' +
        '<button type="button" data-v7001-setup="save">' + v7001Esc(v7001T('v7001_save_exit')) + '</button>' +
        '<button type="button" data-v7001-setup="cancel">' + v7001Esc(v7001T('v7001_cancel')) + '</button>' +
      '</div></div>';
    el.innerHTML = html;
    return html;
  }
  function v7001BiosSetupClose() {
    if (V7001.bios.setup) V7001.bios.setup.classList.remove('on');
    return true;
  }
  function v7001BiosConfig(key, value) {
    if (Object.prototype.hasOwnProperty.call(V7001.s.bios, key)) {
      V7001.s.bios[key] = value;
      v7001Save();
      return true;
    }
    return false;
  }

  /* ---------------- 3. Layouts ---------------- */
  function v7001ApplyLayout(mode) {
    var m = V7001_LAYOUTS.indexOf(mode) >= 0 ? mode : V7001.s.layout.current;
    V7001.s.layout.current = m;
    V7001.s.layout.visits[m] = (V7001.s.layout.visits[m] || 0) + 1;
    try {
      document.documentElement.setAttribute('data-v7001-layout', m);
      if (document.body) {
        V7001_LAYOUTS.forEach(function (x) { document.body.classList.remove('v7001-layout-' + x); });
        document.body.classList.add('v7001-layout-' + m);
      }
    } catch (e) {}
    v7001Save();
    if (V7001_LAYOUTS.every(function (x) { return V7001.s.layout.visits[x] > 0; })) v7001Unlock('layout');
    return m;
  }
  function v7001CycleLayout() {
    var i = V7001_LAYOUTS.indexOf(V7001.s.layout.current);
    return v7001ApplyLayout(V7001_LAYOUTS[(i + 1) % V7001_LAYOUTS.length]);
  }

  /* ---------------- 4. Shortcuts ---------------- */
  var V7001_COMBOS = [
    { id: 'layout1', combo: 'Alt+Shift+1', key: 'v7001_key_layout1', run: function () { v7001ApplyLayout('standard'); } },
    { id: 'layout2', combo: 'Alt+Shift+2', key: 'v7001_key_layout2', run: function () { v7001ApplyLayout('focus'); } },
    { id: 'layout3', combo: 'Alt+Shift+3', key: 'v7001_key_layout3', run: function () { v7001ApplyLayout('cinema'); } },
    { id: 'layout4', combo: 'Alt+Shift+4', key: 'v7001_key_layout4', run: function () { v7001ApplyLayout('canvas'); } },
    { id: 'cycle', combo: 'Alt+Shift+F', key: 'v7001_key_cycle', run: function () { v7001CycleLayout(); } },
    { id: 'bios', combo: 'Ctrl+Alt+B', key: 'v7001_key_bios', run: function () { v7001BiosStart(null); } },
    { id: 'setup', combo: 'Ctrl+Alt+T', key: 'v7001_key_setup', run: function () { v7001BiosSetupOpen(); } },
    { id: 'keys', combo: 'Ctrl+Alt+K', key: 'v7001_key_keys', run: function () { v7001Open('keymap'); } },
    { id: 'run2', combo: 'Ctrl+Alt+R', key: 'v7001_key_run2', run: function () { v7001Open('run2'); } },
    { id: 'settings2', combo: 'Ctrl+Alt+S', key: 'v7001_key_settings2', run: function () { v7001Open('settings2'); } },
    { id: 'award', combo: 'Ctrl+Alt+A', key: 'v7001_key_award', run: function () { v7001Open('award'); } },
    { id: 'hub', combo: 'Ctrl+Alt+Z', key: 'v7001_key_hub', run: function () { v7001Open('superhub7001'); } }
  ];
  function v7001NoteKey(id) {
    V7001.s.keys.used[id] = (V7001.s.keys.used[id] || 0) + 1;
    V7001.s.keys.last = id;
    V7001.s.keys.count++;
    v7001Save();
    v7001Beep('key');
    if (Object.keys(V7001.s.keys.used).length >= 5) v7001Unlock('hotkey');
  }
  function v7001Press(id) {
    var c = V7001_COMBOS.filter(function (x) { return x.id === id; })[0];
    if (!c) return false;
    if (!v7001Flag(c.id === 'setup' ? 'biosSetup' : c.id === 'keys' ? 'keyHints' : c.id === 'award' ? 'awardCenter' : 'run2Settings2') &&
        ['setup', 'keys', 'run2', 'settings2', 'award'].indexOf(c.id) >= 0) {
      v7001Toast(v7001T('v7001_off'));
      return false;
    }
    v7001NoteKey(c.id);
    try { c.run(); } catch (e) { v7001Log('hotkey failed: ' + c.id, 'fail'); }
    return true;
  }
  function v7001Keydown(e) {
    if (!e) return;
    var key = String(e.key || '');
    if (V7001.bios.active) {
      if (key === 'Escape') { e.preventDefault(); e.stopPropagation(); v7001BiosSkip(); return; }
      if (key === 'F2' || key === 'Delete' || key === 'F12') {
        e.preventDefault(); e.stopPropagation(); v7001BiosSetupOpen(); return;
      }
      if (key === 'Enter') { e.preventDefault(); e.stopPropagation(); v7001BiosSkip(); return; }
    }
    if (V7001.bios.setup && V7001.bios.setup.classList && V7001.bios.setup.classList.contains('on')) {
      if (key === 'Escape') { e.preventDefault(); e.stopPropagation(); v7001BiosSetupClose(); return; }
    }
    if (!e.altKey || !e.shiftKey || e.ctrlKey || e.metaKey) {
      if (e.ctrlKey && e.altKey && !e.shiftKey && !e.metaKey) {
        var direct = { b: 'bios', B: 'bios', t: 'setup', T: 'setup', k: 'keys', K: 'keys',
          r: 'run2', R: 'run2', s: 'settings2', S: 'settings2', a: 'award', A: 'award', z: 'hub', Z: 'hub' };
        var hit = direct[key];
        if (hit) {
          e.preventDefault(); e.stopPropagation(); v7001Press(hit);
        }
      }
      return;
    }
    var map = { '1': 'layout1', '2': 'layout2', '3': 'layout3', '4': 'layout4',
      f: 'cycle', F: 'cycle' };
    var id = map[key];
    if (id) { e.preventDefault(); e.stopPropagation(); v7001Press(id); }
  }

  /* ---------------- 5. System-process BSOD ---------------- */
  function v7001ProcName(id) {
    var p = V7001_PROCS.filter(function (x) { return x[0] === id; })[0];
    return p ? p[1] : id;
  }
  function v7001TriggerBsod(id) {
    var p = V7001_PROCS.filter(function (x) { return x[0] === id; })[0] || V7001_PROCS[2];
    var code = p[2];
    V7001.s.proc.lastCode = code;
    V7001.s.proc.last = p[0];
    V7001.s.proc.kills.unshift({ t: Date.now(), id: p[0], name: p[1], code: code });
    V7001.s.proc.kills = V7001.s.proc.kills.slice(0, 20);
    v7001Save();
    v7001Beep('bsod');
    v7001Unlock('bsod');
    var codeEl = (typeof document.querySelector === 'function') ? document.querySelector('#bsodCode') : null;
    if (codeEl) codeEl.textContent = code;
    var bar = (typeof document.querySelector === 'function') ? document.querySelector('#bsodBar') : null;
    var pct = (typeof document.querySelector === 'function') ? document.querySelector('#bsodPct') : null;
    if (typeof go === 'function') go('bsod');
    var el = v7001El('div', 'v7001-bsod-detail on',
      '<b>:(</b><h3>' + v7001Esc(v7001T('v7001_bsod_title')) + '</h3>' +
      '<p>' + v7001Esc(v7001T('v7001_bsod_proc', { n: p[1] })) + '</p>' +
      '<code>' + v7001Esc(code) + '</code><div class="v7001-bsod__bar"><i></i></div>');
    document.body.appendChild(el);
    if (V7001.bsod.el && V7001.bsod.el.parentNode) V7001.bsod.el.parentNode.removeChild(V7001.bsod.el);
    V7001.bsod.el = el;
    V7001.bsod.active = true;
    var n = 0;
    if (V7001.bsod.timer) clearInterval(V7001.bsod.timer);
    V7001.bsod.timer = setInterval(function () {
      n += 14;
      if (n > 100) n = 100;
      if (bar) bar.style.width = n + '%';
      if (pct) pct.textContent = n + '%';
      var inner = el.querySelector('.v7001-bsod__bar i');
      if (inner) inner.style.width = n + '%';
      if (n < 100) return;
      clearInterval(V7001.bsod.timer);
      V7001.bsod.timer = 0;
      V7001.bsod.active = false;
      if (el.parentNode) el.parentNode.removeChild(el);
      V7001.bsod.el = null;
      if (typeof v7001GoOld === 'function') v7001GoOld('desktop');
      v7001Toast(v7001T('v7001_bsod_recovered', { n: p[1] }));
    }, 260);
    return code;
  }
  function v7001KillSystemProcess(id) {
    if (!v7001Flag('procGuard')) { v7001Toast(v7001T('v7001_off')); return false; }
    var p = V7001_PROCS.filter(function (x) { return x[0] === id; })[0];
    if (!p) return false;
    v7001Log('procGuard: ending ' + p[1] + ' -> ' + p[2], 'warn');
    return v7001TriggerBsod(id);
  }
  function v7001AddSysButtons(host) {
    if (!host || !host.querySelectorAll) return 0;
    var rows = host.querySelectorAll('.tm-row');
    var added = 0;
    for (var i = 0; i < rows.length; i++) {
      var row = rows[i];
      if (row.getAttribute && row.getAttribute('data-v7001-sys')) continue;
      var use = row.querySelector ? row.querySelector('use[href="#v14-settings"]') : null;
      if (!use) continue;
      var b = row.querySelector('.tm-end');
      if (b) continue;
      var name = '';
      var nb = row.querySelector('.n b');
      if (nb) name = nb.textContent || '';
      var proc = V7001_PROCS.filter(function (x) { return x[1] === name; })[0];
      if (!proc) continue;
      if (row.setAttribute) row.setAttribute('data-v7001-sys', proc[0]);
      var btn = v7001El('button', 'tm-end v7001-sysend', v7001Esc(v7001T('tm_end')));
      btn.setAttribute('data-sysend', proc[0]);
      row.appendChild(btn);
      added++;
    }
    return added;
  }
  function v7001PatchTaskmgr(win) {
    if (!win || !win.querySelector) return false;
    var host = win.querySelector('#v15TmBody');
    if (!host) return false;
    v7001AddSysButtons(host);
    if (V7001.proc.observer || typeof MutationObserver !== 'function') return true;
    try {
      V7001.proc.observer = new MutationObserver(function () { v7001AddSysButtons(host); });
      V7001.proc.observer.observe(host, { childList: true, subtree: true });
      V7001.proc.observed.push(host);
    } catch (e) { V7001.proc.observer = null; }
    return true;
  }
  function v7001ProcClick(e) {
    var t = e.target && e.target.closest ? e.target.closest('[data-sysend]') : null;
    if (!t) return;
    e.preventDefault(); e.stopPropagation();
    v7001KillSystemProcess(t.getAttribute('data-sysend'));
  }

  /* ---------------- 6. Run 2.0 ---------------- */
  function v7001RunItems() {
    var out = [];
    if (typeof V31_COMMANDS !== 'undefined' && Array.isArray(V31_COMMANDS)) {
      V31_COMMANDS.forEach(function (c) { out.push({ cmd: c[0], label: v7001T(c[1]), group: 'cmd' }); });
    }
    VTESTER7001.types.forEach(function (t) {
      out.push({ cmd: t, label: v7001T('app_' + t), group: 'app' });
    });
    if (typeof V27 !== 'undefined' && V27.types && Array.isArray(V27.types)) {
      V27.types.forEach(function (t) {
        if (out.some(function (x) { return x.cmd === t; })) return;
        out.push({ cmd: t, label: v7001T('app_' + t), group: 'app' });
      });
    }
    return out;
  }
  function v7001RunExecute(cmd, win) {
    var c = String(cmd || '').trim();
    if (!c) return false;
    V7001.s.run.history.unshift(c);
    V7001.s.run.history = V7001.s.run.history.slice(0, 20);
    V7001.s.run.last = c;
    v7001Save();
    v7001Unlock('run2');
    var items = v7001RunItems();
    var hit = items.filter(function (x) { return x.cmd === c || x.label === c; })[0];
    if (hit && typeof openAppType === 'function') openAppType(hit.cmd);
    else if (typeof AppWindows !== 'undefined') AppWindows.open(c);
    v7001Log('run2: ' + c, 'ok');
    if (win && typeof win.remove === 'function') win.remove();
    return true;
  }
  function v7001RenderRun2(body, win) {
    if (!body) return '';
    body.className = 'v7001-run2';
    var hist = V7001.s.run.history.slice(0, 5).map(function (h) {
      return '<button type="button" class="v7001-run2__hist" data-v7001-run="' + v7001Esc(h) + '">' + v7001Esc(h) + '</button>';
    }).join('');
    var html = '<div class="v7001-run2__head"><h2>' + v7001Esc(v7001T('v7001_run2_title')) + '</h2>' +
      '<span>' + v7001Esc(v7001T('v7001_run2_sub')) + '</span></div>' +
      '<div class="v7001-run2__row"><input id="v7001RunInput" autocomplete="off" spellcheck="false" placeholder="' +
        v7001Esc(v7001T('v7001_run2_ph')) + '"><button type="button" data-v7001-run-go>' +
        v7001Esc(v7001T('v7001_run2_go')) + '</button></div>' +
      '<div class="v7001-run2__histrow">' + (hist || v7001Esc(v7001T('v7001_run2_emptyhist'))) + '</div>' +
      '<div class="v7001-run2__list" id="v7001RunList"></div>' +
      '<div class="v7001-run2__foot">' + v7001Esc(v7001T('v7001_run2_hint')) + '</div>';
    body.innerHTML = html;
    var input = body.querySelector('#v7001RunInput');
    var list = body.querySelector('#v7001RunList');
    function draw() {
      if (!list) return;
      var q = (input && input.value || '').trim().toLowerCase();
      var items = v7001RunItems().filter(function (x) {
        return !q || x.cmd.toLowerCase().indexOf(q) >= 0 || String(x.label).toLowerCase().indexOf(q) >= 0;
      }).slice(0, 12);
      list.innerHTML = items.length ? items.map(function (x, i) {
        return '<button type="button" class="v7001-run2__item' + (i === 0 ? ' on' : '') +
          '" data-v7001-run="' + v7001Esc(x.cmd) + '"><b>' + v7001Esc(x.cmd) + '</b><span>' +
          v7001Esc(x.label) + '</span><kbd>' + v7001Esc(x.group) + '</kbd></button>';
      }).join('') : '<div class="v7001-run2__empty">' + v7001Esc(v7001T('v7001_run2_none')) + '</div>';
    }
    if (input && input.addEventListener) {
      input.addEventListener('input', draw);
      input.addEventListener('keydown', function (e) {
        if (e.key !== 'Enter') return;
        e.preventDefault();
        var first = list && list.querySelector('[data-v7001-run]');
        v7001RunExecute(first ? first.getAttribute('data-v7001-run') : input.value, win);
      });
    }
    if (body.addEventListener) {
      body.addEventListener('click', function (e) {
        var t = e.target && e.target.closest ? e.target.closest('[data-v7001-run]') : null;
        var goBtn = e.target && e.target.closest ? e.target.closest('[data-v7001-run-go]') : null;
        if (t) { e.preventDefault(); v7001RunExecute(t.getAttribute('data-v7001-run'), win); return; }
        if (goBtn && input) { e.preventDefault(); v7001RunExecute(input.value, win); }
      });
    }
    draw();
    return html;
  }

  /* ---------------- 7. Settings 2.0 ---------------- */
  function v7001SettingsToolbar() {
    var pages = [
      ['personal', 'v7001_set_personal'], ['system', 'v7001_set_system'],
      ['apps', 'v7001_set_apps'], ['accounts', 'v7001_set_accounts'],
      ['time', 'v7001_set_time'], ['about', 'v7001_set_about']
    ];
    var chips = pages.map(function (p) {
      return '<button type="button" data-v7001-page="' + p[0] + '">' + v7001Esc(v7001T(p[1])) + '</button>';
    }).join('');
    return '<div class="v7001-s2bar"><div class="v7001-s2bar__title">' +
      v7001Esc(v7001T('v7001_settings2_title')) + '<span>' + v7001Esc(v7001T('v7001_settings2_sub')) + '</span></div>' +
      '<div class="v7001-s2bar__chips">' + chips + '</div>' +
      '<div class="v7001-s2bar__tools">' +
        '<button type="button" data-v7001-tool="layout">' + v7001Esc(v7001T('v7001_set_layout')) + '</button>' +
        '<button type="button" data-v7001-tool="keys">' + v7001Esc(v7001T('v7001_set_keys')) + '</button>' +
        '<button type="button" data-v7001-tool="award">' + v7001Esc(v7001T('v7001_set_award')) + '</button>' +
        '<button type="button" data-v7001-tool="proc">' + v7001Esc(v7001T('v7001_set_proc')) + '</button>' +
      '</div></div>';
  }
  function v7001SettingsChange(key, value) {
    V7001.s.settings.changes.unshift({ t: Date.now(), key: key, value: value });
    V7001.s.settings.changes = V7001.s.settings.changes.slice(0, 30);
    V7001.s.settings.last = key;
    v7001Save();
    v7001Unlock('settings2');
    return true;
  }
  function v7001RenderSettings2(body, page) {
    if (!body) return '';
    if (typeof v7001SettingsOld === 'function') {
      try { v7001SettingsOld.call(this, body, page || 'system'); }
      catch (e) { body.innerHTML = '<div class="v7001-s2fallback">' + v7001Esc(v7001T('v7001_settings2_fallback')) + '</div>'; }
    } else {
      body.innerHTML = '<div class="v7001-s2fallback">' + v7001Esc(v7001T('v7001_settings2_fallback')) + '</div>';
    }
    if (!body.insertAdjacentHTML) return body.innerHTML;
    body.insertAdjacentHTML('afterbegin', v7001SettingsToolbar());
    if (!body.__v7001SettingsBound) {
      body.__v7001SettingsBound = true;
      body.addEventListener('click', function (e) {
        var pg = e.target && e.target.closest ? e.target.closest('[data-v7001-page]') : null;
        if (pg) {
          e.preventDefault(); e.stopPropagation();
          var p = pg.getAttribute('data-v7001-page');
          v7001SettingsChange('page:' + p, true);
          if (typeof openSettingsPage === 'function') openSettingsPage(p);
          return;
        }
        var tool = e.target && e.target.closest ? e.target.closest('[data-v7001-tool]') : null;
        if (!tool) return;
        e.preventDefault(); e.stopPropagation();
        var t = tool.getAttribute('data-v7001-tool');
        v7001SettingsChange('tool:' + t, true);
        if (t === 'layout') { v7001CycleLayout(); v7001Toast(v7001T('v7001_layout_applied', { n: V7001.s.layout.current })); }
        else if (t === 'keys') v7001Open('keymap');
        else if (t === 'award') v7001Open('award');
        else if (t === 'proc') v7001SetFlag('procGuard', !v7001Flag('procGuard'));
      }, true);
    }
    return body.innerHTML;
  }

  /* ---------------- 8. App renderers ---------------- */
  function v7001Head(title, sub, tag) {
    return '<div class="v7001-head"><div><h2>' + v7001Esc(title) + '</h2><p>' + v7001Esc(sub) + '</p></div>' +
      '<span class="v7001-tag">' + v7001Esc(tag) + '</span></div>';
  }
  function v7001Section(title, inner) {
    return '<section class="v7001-card"><h3>' + v7001Esc(title) + '</h3>' + inner + '</section>';
  }
  function v7001RenderBiosLab(body) {
    if (!body) return '';
    var b = V7001.s.bios;
    var bodyHtml = v7001Head(v7001T('app_bioslab'), v7001T('v7001_bios_d'), 'POST / SETUP') +
      v7001Section(v7001T('v7001_bios_state'),
        '<div class="v7001-stats"><div><b>' + b.postCount + '</b><span>' + v7001Esc(v7001T('v7001_post_count')) + '</span></div>' +
        '<div><b>' + v7001Esc(b.bootOrder.toUpperCase()) + '</b><span>' + v7001Esc(v7001T('v7001_boot_order')) + '</span></div>' +
        '<div><b>' + (b.secureBoot ? 'ON' : 'OFF') + '</b><span>' + v7001Esc(v7001T('v7001_secure_boot')) + '</span></div>' +
        '<div><b>' + (b.tpm ? 'ON' : 'OFF') + '</b><span>' + v7001Esc(v7001T('v7001_tpm')) + '</span></div></div>') +
      v7001Section(v7001T('v7001_bios_actions'),
        '<div class="v7001-actions"><button data-v7001-act="post">' + v7001Esc(v7001T('v7001_replay_post')) + '</button>' +
        '<button data-v7001-act="setup">' + v7001Esc(v7001T('v7001_open_setup')) + '</button>' +
        '<button data-v7001-act="skip">' + v7001Esc(v7001T('v7001_skip_post')) + '</button></div>') +
      v7001Section(v7001T('v7001_bios_log'),
        (b.log.length ? b.log.map(function (x) {
          return '<div class="v7001-logline">' + v7001Esc(new Date(x.t).toLocaleTimeString()) + ' · ' + v7001Esc(x.mode.toUpperCase()) + '</div>';
        }).join('') : '<div class="v7001-empty">' + v7001Esc(v7001T('v7001_empty')) + '</div>'));
    body.innerHTML = bodyHtml;
    v7001BindActions(body);
    return bodyHtml;
  }
  function v7001RenderLayoutLab(body) {
    if (!body) return '';
    var cards = V7001_LAYOUTS.map(function (m) {
      var on = V7001.s.layout.current === m;
      return '<button type="button" class="v7001-layout' + (on ? ' on' : '') + '" data-v7001-layout="' + m + '">' +
        '<span class="v7001-layout__art v7001-layout__art--' + m + '"><i></i><i></i><i></i></span>' +
        '<b>' + v7001Esc(v7001T('v7001_layout_' + m)) + '</b>' +
        '<small>' + v7001Esc(v7001T('v7001_layout_' + m + '_d')) + '</small>' +
        '<em>' + (V7001.s.layout.visits[m] || 0) + ' ' + v7001Esc(v7001T('v7001_visits')) + '</em></button>';
    }).join('');
    var html = v7001Head(v7001T('app_layoutlab'), v7001T('v7001_layout_d'), '4 MODES') +
      v7001Section(v7001T('v7001_layout_gallery'), '<div class="v7001-layouts">' + cards + '</div>') +
      v7001Section(v7001T('v7001_layout_keys'), '<div class="v7001-keyshort"><kbd>Alt+Shift+1…4</kbd><span>' +
        v7001Esc(v7001T('v7001_key_layout1')) + '</span></div><div class="v7001-keyshort"><kbd>Alt+Shift+F</kbd><span>' +
        v7001Esc(v7001T('v7001_key_cycle')) + '</span></div>');
    body.innerHTML = html;
    if (body.addEventListener) {
      body.addEventListener('click', function (e) {
        var b = e.target && e.target.closest ? e.target.closest('[data-v7001-layout]') : null;
        if (!b) return;
        e.preventDefault();
        var m = v7001ApplyLayout(b.getAttribute('data-v7001-layout'));
        v7001Toast(v7001T('v7001_layout_applied', { n: m }));
        v7001RenderLayoutLab(body);
      });
    }
    return html;
  }
  function v7001RenderKeymap(body) {
    if (!body) return '';
    var rows = V7001_COMBOS.map(function (c) {
      var used = V7001.s.keys.used[c.id] || 0;
      return '<button type="button" class="v7001-keyrow" data-v7001-key="' + c.id + '">' +
        '<kbd>' + v7001Esc(c.combo) + '</kbd><span>' + v7001Esc(v7001T(c.key)) + '</span>' +
        '<em>' + used + '</em></button>';
    }).join('');
    var html = v7001Head(v7001T('app_keymap'), v7001T('v7001_keys_d'), String(V7001_COMBOS.length) + ' KEYS') +
      v7001Section(v7001T('v7001_key_list'), '<div class="v7001-keylist">' + rows + '</div>') +
      v7001Section(v7001T('v7001_key_stats'), '<div class="v7001-stats"><div><b>' + V7001.s.keys.count +
        '</b><span>' + v7001Esc(v7001T('v7001_key_presses')) + '</span></div><div><b>' +
        Object.keys(V7001.s.keys.used).length + '</b><span>' + v7001Esc(v7001T('v7001_key_distinct')) + '</span></div></div>');
    body.innerHTML = html;
    if (body.addEventListener) {
      body.addEventListener('click', function (e) {
        var b = e.target && e.target.closest ? e.target.closest('[data-v7001-key]') : null;
        if (!b) return;
        e.preventDefault();
        v7001Press(b.getAttribute('data-v7001-key'));
        v7001RenderKeymap(body);
      });
    }
    return html;
  }
  function v7001RenderAward(body) {
    if (!body) return '';
    var n = V7001.s.award.unlocked.length;
    v7001Unlock('award');
    var html = v7001Head(v7001T('app_award'), v7001T('v7001_award_d'), 'W11SIM-AWARD') +
      v7001Section(v7001T('v7001_award_progress'), '<div class="v7001-stats"><div><b>' + n + '/' + V7001_AWARDS.length +
        '</b><span>' + v7001Esc(v7001T('v7001_award_on')) + '</span></div><div><b>' +
        v7001Esc(V7001.s.award.last ? v7001T(V7001_AWARDS.filter(function (a) { return a[0] === V7001.s.award.last; })[0][1]) : '—') +
        '</b><span>' + v7001Esc(v7001T('v7001_award_recent')) + '</span></div></div>') +
      v7001Section(v7001T('v7001_award_list'), '<div class="v7001-awards">' +
        V7001_AWARDS.map(v7001AwardCard).join('') + '</div>');
    body.innerHTML = html;
    return html;
  }
  function v7001RenderHub(body) {
    if (!body) return '';
    var a = v7001FullAudit();
    var groups = V7001_ORDER.map(function (g) {
      var flags = V7001_GROUPS[g].map(function (k) {
        var on = v7001Flag(k);
        return '<button type="button" class="v7001-flag' + (on ? ' on' : '') + '" data-v7001-flag="' + k + '">' +
          v7001Esc(v7001T('v7001_flag_' + k)) + '<em>' + v7001Esc(v7001T(on ? 'v7001_on' : 'v7001_off')) + '</em></button>';
      }).join('');
      return v7001Section(v7001T('v7001_group_' + g), '<div class="v7001-flags">' + flags + '</div>');
    }).join('');
    var html = v7001Head(v7001T('app_superhub7001'), v7001T('v7001_hub_d'), 'AUDIT') +
      v7001Section(v7001T('v7001_audit_title'), '<div class="v7001-stats">' +
        '<div><b>' + a.flags.enabled + '/' + a.flags.total + '</b><span>' + v7001Esc(v7001T('v7001_flags')) + '</span></div>' +
        '<div><b>' + a.award.unlocked + '/' + a.award.total + '</b><span>' + v7001Esc(v7001T('v7001_awards')) + '</span></div>' +
        '<div><b>' + a.layout.visited + '/4</b><span>' + v7001Esc(v7001T('v7001_layouts')) + '</span></div>' +
        '<div><b>' + a.keys.used + '</b><span>' + v7001Esc(v7001T('v7001_keys')) + '</span></div></div>') +
      groups +
      v7001Section(v7001T('v7001_hub_actions'), '<div class="v7001-actions">' +
        '<button data-v7001-act="audit">' + v7001Esc(v7001T('v7001_export')) + '</button>' +
        '<button data-v7001-act="post">' + v7001Esc(v7001T('v7001_replay_post')) + '</button>' +
        '<button data-v7001-act="setup">' + v7001Esc(v7001T('v7001_open_setup')) + '</button></div>');
    body.innerHTML = html;
    v7001BindActions(body);
    return html;
  }
  function v7001BindActions(body) {
    if (!body || !body.addEventListener || body.__v7001ActionsBound) return;
    body.__v7001ActionsBound = true;
    body.addEventListener('click', function (e) {
      var f = e.target && e.target.closest ? e.target.closest('[data-v7001-flag]') : null;
      if (f) {
        e.preventDefault();
        var k = f.getAttribute('data-v7001-flag');
        v7001SetFlag(k, !v7001Flag(k));
        if (f.classList) f.classList.toggle('on', v7001Flag(k));
        var em = f.querySelector('em');
        if (em) em.textContent = v7001T(v7001Flag(k) ? 'v7001_on' : 'v7001_off');
        return;
      }
      var b = e.target && e.target.closest ? e.target.closest('[data-v7001-act]') : null;
      if (!b) return;
      e.preventDefault();
      var act = b.getAttribute('data-v7001-act');
      if (act === 'post') v7001BiosStart(null);
      else if (act === 'setup') v7001BiosSetupOpen();
      else if (act === 'skip') v7001BiosSkip();
      else if (act === 'audit') v7001Export();
    });
  }

  /* ---------------- 9. Audit, export, open ---------------- */
  function v7001FullAudit() {
    var layoutVisited = V7001_LAYOUTS.filter(function (x) { return V7001.s.layout.visits[x] > 0; }).length;
    return {
      version: VTESTER7001.version,
      flags: { total: V7001_KEYS.length, enabled: v7001OnCount(), byGroup: V7001_ORDER.map(function (g) {
        return { group: g, total: V7001_GROUPS[g].length, on: V7001_GROUPS[g].filter(v7001Flag).length };
      }) },
      apps: { total: VTESTER7001.types.length, registered: typeof V27 !== 'undefined' &&
        !!V27.types && VTESTER7001.types.every(function (t) { return V27.types.indexOf(t) >= 0; }) },
      bios: { postCount: V7001.s.bios.postCount, bootOrder: V7001.s.bios.bootOrder,
        config: ['bootOrder', 'secureBoot', 'tpm', 'fastBoot', 'speed'], hooked: V7001.bios.hooked },
      layout: { current: V7001.s.layout.current, visited: layoutVisited, modes: V7001_LAYOUTS.slice() },
      keys: { total: V7001_COMBOS.length, used: Object.keys(V7001.s.keys.used).length,
        presses: V7001.s.keys.count, hooked: V7001.keys.hooked },
      award: { unlocked: V7001.s.award.unlocked.length, total: V7001_AWARDS.length,
        center: v7001Flag('awardCenter') },
      proc: { guard: v7001Flag('procGuard'), kills: V7001.s.proc.kills.length,
        lastCode: V7001.s.proc.lastCode, stopCodes: V7001_PROCS.map(function (p) { return p[2]; }),
        hooked: V7001.proc.hooked, taskmgr: V7001.taskmgr.hooked },
      run: { history: V7001.s.run.history.length, items: v7001RunItems().length,
        upgraded: V7001.run.hooked },
      settings: { changes: V7001.s.settings.changes.length, upgraded: V7001.settings.hooked }
    };
  }
  function v7001Export() {
    v7001Unlock('audit');
    var ok = v7001Download('w11sim-award-7001-audit.json', JSON.stringify(v7001FullAudit(), null, 2));
    v7001Toast(v7001T(ok ? 'v7001_exported' : 'v7001_export_failed'));
    return ok;
  }
  function v7001Open(type) {
    if (typeof AppWindows !== 'undefined' && typeof AppWindows.open === 'function') return AppWindows.open(type);
    if (typeof openAppType === 'function') return openAppType(type);
    return false;
  }
  var V7001_RENDER = {
    bioslab: v7001RenderBiosLab,
    layoutlab: v7001RenderLayoutLab,
    keymap: v7001RenderKeymap,
    award: v7001RenderAward,
    run2: v7001RenderRun2,
    settings2: function (body, win, opts) { return v7001RenderSettings2.call(AppWindows, body, opts && opts.page); },
    superhub7001: v7001RenderHub
  };
  var V7001_ICONS = {
    bioslab: '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="3" fill="#1e293b"/><path d="M7 9h10M7 13h6M7 17h8" stroke="#7dd3fc" stroke-width="1.5"/></svg>',
    layoutlab: '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="3" fill="#4338ca"/><rect x="6" y="7" width="5" height="5" fill="#fff"/><rect x="13" y="7" width="5" height="10" fill="#c7d2fe"/></svg>',
    keymap: '<svg viewBox="0 0 24 24"><rect x="2" y="6" width="20" height="12" rx="3" fill="#0f766e"/><path d="M6 10h2M11 10h2M16 10h2M6 14h12" stroke="#fff" stroke-width="1.4"/></svg>',
    award: '<svg viewBox="0 0 24 24"><circle cx="12" cy="9" r="5" fill="#f59e0b"/><path d="M8 13l-2 8 6-3 6 3-2-8" fill="#fbbf24"/></svg>',
    run2: '<svg viewBox="0 0 24 24"><rect x="2" y="4" width="20" height="16" rx="3" fill="#0369a1"/><path d="M6 9l3 3-3 3M11 15h7" stroke="#fff" stroke-width="1.5" fill="none"/></svg>',
    settings2: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4" fill="#fff"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2" stroke="#e2e8f0" stroke-width="1.6"/></svg>',
    superhub7001: '<svg viewBox="0 0 24 24"><rect x="2.5" y="2.5" width="19" height="19" rx="5" fill="#7c3aed"/><circle cx="12" cy="12" r="2.5" fill="#fff"/><circle cx="6" cy="6" r="1.6" fill="none" stroke="#fff"/><circle cx="18" cy="6" r="1.6" fill="none" stroke="#fff"/><circle cx="6" cy="18" r="1.6" fill="none" stroke="#fff"/><circle cx="18" cy="18" r="1.6" fill="none" stroke="#fff"/></svg>'
  };

  /* ---------------- 10. Hooks ---------------- */
  var v7001GoOld = (typeof go === 'function') ? go : function () {};
  go = function (id) {
    if (V7001.bios.first) {
      V7001.bios.first = false;
      if (v7001Flag('postScreen')) {
        V7001.bios.pending = id || null;
        v7001BiosStart(V7001.bios.pending);
        return;
      }
    }
    return v7001GoOld.apply(this, arguments);
  };
  V7001.bios.hooked = true;

  if (typeof document !== 'undefined' && document.addEventListener) {
    document.addEventListener('keydown', v7001Keydown, true);
    document.addEventListener('click', v7001ProcClick, true);
    document.addEventListener('click', function (e) {
      var t = e.target && e.target.closest ? e.target.closest('[data-v7001-bios]') : null;
      if (!t) return;
      var key = t.getAttribute('data-v7001-bios');
      var value = t.type === 'checkbox' ? !!t.checked : t.value;
      if (v7001BiosConfig(key, value)) v7001BiosSetupDraw();
    });
    document.addEventListener('click', function (e) {
      var b = e.target && e.target.closest ? e.target.closest('[data-v7001-setup]') : null;
      if (!b) return;
      e.preventDefault();
      if (b.getAttribute('data-v7001-setup') === 'save') { v7001Save(); v7001BiosSetupClose(); v7001Toast(v7001T('v7001_setup_saved')); }
      else v7001BiosSetupClose();
    });
    document.addEventListener('langchange', function () {
      if (V7001.bios.el && V7001.bios.active) v7001BiosDraw();
      if (V7001.bios.setup) v7001BiosSetupDraw();
      if (typeof $$ === 'function') {
        $$('.app-window').forEach(function (win) {
          if (V7001_RENDER[win.dataset.type]) v7001Render(win, win.dataset.type);
        });
      }
    });
  }
  V7001.keys.hooked = true;
  V7001.proc.hooked = true;

  if (typeof AppWindows !== 'undefined') {
    var v7001RenderOld = AppWindows._renderContent;
    AppWindows._renderContent = function (win, type, opts) {
      if (V7001_RENDER[type] || type === 'run') return v7001Render(win, type, opts);
      return v7001RenderOld.apply(this, arguments);
    };
    var v7001TitleOld = AppWindows._defaultTitle;
    AppWindows._defaultTitle = function (type) {
      return VTESTER7001.types.indexOf(type) >= 0 ? v7001T('app_' + type) : v7001TitleOld.apply(this, arguments);
    };
    var v7001IconOld = AppWindows._defaultIcon;
    AppWindows._defaultIcon = function (type) {
      return V7001_ICONS[type] || v7001IconOld.apply(this, arguments);
    };
    var v7001SettingsOld = AppWindows._renderSettings;
    AppWindows._renderSettings = function (body, page) {
      if (!v7001Flag('run2Settings2')) return v7001SettingsOld.apply(this, arguments);
      return v7001RenderSettings2.call(this, body, page);
    };
    V7001.settings.hooked = typeof v7001SettingsOld === 'function';
    V7001.run.hooked = true;
  }
  function v7001Render(win, type, opts) {
    if (!win || !win.querySelector) return false;
    var body = win.querySelector('.win-body');
    if (!body) return false;
    if (type === 'run' && !v7001Flag('run2Settings2')) return false;
    var fn = V7001_RENDER[type] || (type === 'run' ? v7001RenderRun2 : null);
    if (!fn) return false;
    fn.call(AppWindows, body, win, opts);
    return true;
  }
  if (typeof v15RenderTaskMgr === 'function') {
    var v7001TaskOld = v15RenderTaskMgr;
    v15RenderTaskMgr = function (win) {
      var r = v7001TaskOld.apply(this, arguments);
      if (v7001Flag('procGuard')) v7001PatchTaskmgr(win);
      return r;
    };
    V7001.taskmgr.hooked = true;
  }
  if (typeof V27 !== 'undefined') V27.types = V27.types.concat(VTESTER7001.types);
  if (typeof V231_CATS !== 'undefined') {
    VTESTER7001.types.forEach(function (t) {
      V231_CATS[t] = t === 'award' || t === 'keymap' ? 'system' : 'personalization';
    });
  }
  if (typeof V34B2_PAGES !== 'undefined') {
    VTESTER7001.types.forEach(function (t, i) { V34B2_PAGES.splice(1 + i, 0, [t, t, V7001_ICONS[t]]); });
  }
  if (typeof v34b2BuildPage === 'function') {
    var v7001BuildOld = v34b2BuildPage;
    v34b2BuildPage = function (body, page) {
      if (VTESTER7001.types.indexOf(page) >= 0 && typeof v34b2Group === 'function') {
        var h = {}; V34B2.handlers = h;
        h[page] = function () { v7001Open(page); };
        return [v34b2Group(v7001T('app_' + page), [v34b2Link(page, v7001T('app_' + page), v7001T('v7001_link_' + page))])];
      }
      return v7001BuildOld.apply(this, arguments);
    };
  }
  if (typeof v34bChecks === 'function') {
    var v7001ChecksOld = v34bChecks;
    v34bChecks = function () {
      var a = v7001FullAudit();
      return v7001ChecksOld.apply(this, arguments).concat([
        ['v7001_diag_flags', a.flags.total === 12 && a.flags.enabled === 12],
        ['v7001_diag_apps', a.apps.registered && a.apps.total === 7],
        ['v7001_diag_bios', a.bios.hooked && a.bios.config.length === 5],
        ['v7001_diag_layout', a.layout.modes.length === 4 && a.layout.visited >= 1],
        ['v7001_diag_keys', a.keys.hooked && a.keys.total === 12],
        ['v7001_diag_proc', a.proc.hooked && a.proc.taskmgr && a.proc.stopCodes.length === 5],
        ['v7001_diag_award', a.award.total === 10],
        ['v7001_diag_run', a.run.upgraded && a.run.items >= 7],
        ['v7001_diag_settings', a.settings.upgraded]
      ]);
    };
  }
  if (typeof v27Commands === 'function') {
    var v7001CmdsOld = v27Commands;
    v27Commands = function () {
      return v7001CmdsOld.apply(this, arguments).concat(VTESTER7001.types.map(function (t) {
        return { id: 'app:' + t, group: 'apps', label: v7001T('app_' + t), mark: '70' };
      }));
    };
  }

  /* ---------------- 11. Debugging API ---------------- */
  var V7001_ARGS = [
    'biosLab', 'biosSetup', 'layoutLab', 'keyMap', 'awardCenter', 'run2', 'settings2', 'procProbe'
  ];
  if (typeof C4_GROUPS !== 'undefined') {
    C4_GROUPS.super7001 = V7001_ARGS.slice();
    if (typeof C4_GROUP_LABEL !== 'undefined') C4_GROUP_LABEL.super7001 = 'c4_g_super7001';
  }
  if (typeof C4_ARGS !== 'undefined') {
    V7001_ARGS.forEach(function (a) { if (C4_ARGS.indexOf(a) < 0) C4_ARGS.push(a); });
  }
  if (typeof t4123RunArg === 'function') {
    var v7001ArgOld = t4123RunArg;
    t4123RunArg = function (cmd, value) {
      var c = String(cmd || '');
      var apps = { biosLab: 'bioslab', layoutLab: 'layoutlab', keyMap: 'keymap',
        awardCenter: 'award', run2: 'run2', settings2: 'settings2' };
      if (apps[c]) { v7001Open(apps[c]); v7001Log('7001: opened ' + apps[c]); return; }
      if (c === 'biosSetup') { v7001BiosSetupOpen(); v7001Log('bios setup opened'); return; }
      if (c === 'procProbe') {
        v7001Log('procGuard: ' + (v7001Flag('procGuard') ? 'on' : 'off') + ' / kills=' + V7001.s.proc.kills.length +
          ' / last=' + (V7001.s.proc.lastCode || 'none'));
        return;
      }
      return v7001ArgOld.apply(this, arguments);
    };
  }

  /* ---------------- 12. Boot & expose ---------------- */
  v7001Load();
  v7001ApplyLayout(V7001.s.layout.current);
  window.__simulator7001 = {
    version: VTESTER7001.version,
    release: VTESTER7001.release,
    apps: VTESTER7001.types.slice(),
    render: V7001_RENDER,
    flags: { all: V7001_KEYS.slice(), groups: V7001_ORDER.slice(), is: v7001Flag, set: v7001SetFlag, count: v7001OnCount },
    audit: v7001FullAudit,
    export: v7001Export,
    bios: {
      start: v7001BiosStart, tick: v7001BiosTick, skip: v7001BiosSkip, finish: v7001BiosFinish,
      setup: v7001BiosSetupOpen, closeSetup: v7001BiosSetupClose, config: v7001BiosConfig,
      state: function () { return { active: V7001.bios.active, step: V7001.bios.step, pending: V7001.bios.pending }; }
    },
    layout: { modes: V7001_LAYOUTS.slice(), apply: v7001ApplyLayout, cycle: v7001CycleLayout,
      current: function () { return V7001.s.layout.current; } },
    keys: { list: V7001_COMBOS.map(function (c) { return { id: c.id, combo: c.combo, key: c.key }; }),
      press: v7001Press, used: function () { return Object.keys(V7001.s.keys.used); } },
    award: { list: V7001_AWARDS.map(function (a) { return a[0]; }), unlock: v7001Unlock,
      unlocked: function () { return V7001.s.award.unlocked.slice(); } },
    proc: { list: V7001_PROCS.map(function (p) { return { id: p[0], name: p[1], code: p[2] }; }),
      kill: v7001KillSystemProcess, bsod: v7001TriggerBsod, patch: v7001PatchTaskmgr,
      last: function () { return { id: V7001.s.proc.last, code: V7001.s.proc.lastCode, kills: V7001.s.proc.kills.length }; } },
    run: { items: v7001RunItems, execute: v7001RunExecute, render: v7001RenderRun2,
      history: function () { return V7001.s.run.history.slice(); } },
    settings: { render: v7001RenderSettings2, changes: function () { return V7001.s.settings.changes.slice(); } },
    state: V7001
  };
