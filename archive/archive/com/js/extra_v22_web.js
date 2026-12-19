  /* ============================================================
     v22.0 引擎：系统管理套件
     （打印机和扫描仪 / 蓝牙和其他设备 / 任务计划程序 / 事件查看器 / Windows 沙盒）
     ============================================================ */
  var V22_PRN_KEY = 'win11_v22_printers';
  var V22_BT_KEY = 'win11_v22_bluetooth';
  var V22_SCH_KEY = 'win11_v22_tasks';

  function v22T(k, ctx) { return _t(k, ctx); }
  function v22Load(key, fb) {
    try { var v = JSON.parse(localStorage.getItem(key)); return v == null ? fb : v; } catch (e) { return fb; }
  }
  function v22Save(key, val) { try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {} }

  var v22RenderOld = AppWindows._renderContent;
  AppWindows._renderContent = function (win, type, opts) {
    var body = win.querySelector('.win-body');
    if (type === 'printers') { v22RenderPrinters(body); return; }
    if (type === 'bluetooth') { v22RenderBluetooth(body); return; }
    if (type === 'scheduler') { v22RenderScheduler(body); return; }
    if (type === 'eventviewer') { v22RenderEvents(body); return; }
    if (type === 'sandbox') { v22RenderSandbox(body); return; }
    if (type === 'v22queue') { v22RenderQueue(body); return; }
    v22RenderOld.call(this, win, type, opts);
  };

  /* ---------- 打印机和扫描仪 ---------- */
  function v22PrnDefaults() {
    return [
      { id: 'pdf', name: 'Microsoft Print to PDF', status: 'ready', def: true },
      { id: 'onenote', name: 'OneNote (Desktop)', status: 'ready', def: false },
      { id: 'hp', name: 'HP LaserJet Pro M404', status: 'offline', def: false }
    ];
  }
  function v22PrnStatus(s) {
    return s === 'ready' ? v22T('prn_status_ready') : s === 'printing' ? v22T('prn_status_printing') : v22T('prn_status_offline');
  }
  function v22RenderPrinters(body) {
    body.className = 'v22-wrap';
    var printers = v22Load(V22_PRN_KEY, null) || v22PrnDefaults();
    function persist() { v22Save(V22_PRN_KEY, printers); }

    function rowHtml(p) {
      var badge = p.def ? '<span class="v22-badge">' + v22T('prn_default') + '</span>'
        : '<span class="v22-badge ' + (p.status === 'offline' ? 'warn' : 'gray') + '">' + v22PrnStatus(p.status) + '</span>';
      return '<div class="v22-row" data-prn="' + p.id + '">' +
        '<span class="ico"><svg viewBox="0 0 24 24" width="24" height="24"><path d="M7 4h10v4H7z" fill="#4a5a6b"/><rect x="4" y="8" width="16" height="8" rx="1.6" fill="#0067c0"/><rect x="7" y="13" width="10" height="7" fill="#fff" stroke="#8b98aa" stroke-width=".8"/></svg></span>' +
        '<span class="meta"><b>' + p.name + '</b><span>' + v22PrnStatus(p.status) + (p.def ? ' · ' + v22T('prn_default') : '') + '</span></span>' +
        badge +
        '<span class="v22-actions">' +
          (p.def ? '' : '<button class="v22-btn" data-act="def">' + v22T('prn_set_default') + '</button>') +
          '<button class="v22-btn" data-act="queue">' + v22T('prn_queue') + '</button>' +
          '<button class="v22-btn danger" data-act="del">' + v22T('prn_remove') + '</button>' +
        '</span></div>';
    }
    function render() {
      body.innerHTML =
        '<div class="v22-head"><h3>' + v22T('prn_desc') + '</h3>' +
          '<button class="v22-btn primary" id="v22PrnAdd">' + v22T('prn_add') + '</button></div>' +
        '<div class="v22-list" id="v22PrnList">' + printers.map(rowHtml).join('') + '</div>' +
        '<div class="v22-scan" id="v22PrnScan"></div>';

      body.querySelector('#v22PrnAdd').addEventListener('click', function () {
        var scan = body.querySelector('#v22PrnScan');
        scan.textContent = v22T('prn_scanning');
        setTimeout(function () {
          var n = printers.length + 1;
          printers.push({ id: 'p' + Date.now(), name: 'Canon PIXMA TR4500 (' + n + ')', status: 'ready', def: false });
          persist(); render();
          toast(v22T('prn_added'));
        }, 1600);
      });
      body.querySelector('#v22PrnList').addEventListener('click', function (e) {
        var btn = e.target.closest('[data-act]'); if (!btn) return;
        var row = e.target.closest('[data-prn]'); if (!row) return;
        var p = printers.filter(function (x) { return x.id === row.dataset.prn; })[0];
        if (!p) return;
        var act = btn.dataset.act;
        if (act === 'def') { printers.forEach(function (x) { x.def = x.id === p.id; }); persist(); render(); }
        else if (act === 'del') { printers = printers.filter(function (x) { return x.id !== p.id; }); persist(); render(); toast(v22T('prn_removed')); }
        else if (act === 'queue') { AppWindows.open('v22queue', { multi: true, title: v22T('prn_queue_title') + ' — ' + p.name, width: 560, height: 380 }); }
      });
    }
    render();
  }

  /* 打印队列窗口 */
  var v22RenderQueueOld = null;
  function v22RenderQueue(body) {
    body.className = 'v22-wrap';
    var jobs = [];
    var timer = null;
    function render() {
      body.innerHTML =
        '<div class="v22-head"><h3>' + v22T('prn_queue_title') + '</h3>' +
          '<button class="v22-btn primary" id="v22JobAdd">' + v22T('prn_new_job') + '</button></div>' +
        '<div class="v22-prn-queue" id="v22Jobs">' +
          (jobs.length ? jobs.map(function (j, i) {
            return '<div class="v22-job" data-job="' + i + '">' +
              '<span class="meta"><b>' + j.doc + '</b><span>' + v22T('prn_pages') + ': ' + j.pages + '</span></span>' +
              '<span class="bar"><i style="width:' + j.pct + '%"></i></span>' +
              '<span class="pct">' + j.pct + '%</span>' +
              '<button class="v22-btn danger" data-act="cancel">' + v22T('prn_cancel_job') + '</button></div>';
          }).join('') : '<div class="v22-empty">' + v22T('prn_empty_queue') + '</div>') +
        '</div>';
      body.querySelector('#v22JobAdd').addEventListener('click', function () {
        var docs = ['report.docx', 'photo-beach.jpg', 'invoice.pdf', 'slides.pptx', 'notes.txt'];
        jobs.push({ doc: docs[Math.floor(Math.random() * docs.length)], pages: 1 + Math.floor(Math.random() * 12), pct: 0 });
        render(); start();
      });
      body.querySelectorAll('[data-act="cancel"]').forEach(function (btn) {
        btn.addEventListener('click', function (e) {
          var row = e.target.closest('[data-job]');
          jobs.splice(Number(row.dataset.job), 1); render();
        });
      });
    }
    function start() {
      if (timer) return;
      timer = setInterval(function () {
        var alive = false;
        jobs.forEach(function (j) {
          if (j.pct < 100) { alive = true; j.pct = Math.min(100, j.pct + 4 + Math.floor(Math.random() * 8)); }
        });
        jobs = jobs.filter(function (j) { return j.pct < 100; });
        if (body && body.isConnected) render();
        // v24.0：移除冗余的自调用（interval 本身已持续调度，此处调用被守卫立即挡回）
        if (!alive) { clearInterval(timer); timer = null; return; }
      }, 700);
    }
    render();
  }

  /* ---------- 蓝牙和其他设备 ---------- */
  function v22BtDefaults() {
    return [
      { id: 'b1', name: 'WH-1000X 耳机', type: 'audio', conn: true, batt: 78 },
      { id: 'b2', name: 'Precision Mouse', type: 'mouse', conn: true, batt: 55 },
      { id: 'b3', name: 'Designer Keyboard', type: 'keyboard', conn: false, batt: null }
    ];
  }
  function v22RenderBluetooth(body) {
    body.className = 'v22-wrap';
    var on = v22Load(V22_BT_KEY, null); on = on == null ? true : on.on;
    var devices = v22Load(V22_BT_KEY + '_dev', null) || v22BtDefaults();
    function persist() { v22Save(V22_BT_KEY, { on: on }); v22Save(V22_BT_KEY + '_dev', devices); }
    var typeIcon = {
      audio: '<svg viewBox="0 0 24 24" width="24" height="24"><path d="M4 13a8 8 0 0 1 16 0" fill="none" stroke="#0067c0" stroke-width="1.6"/><rect x="3" y="13" width="4" height="6" rx="1.4" fill="#0067c0"/><rect x="17" y="13" width="4" height="6" rx="1.4" fill="#0067c0"/></svg>',
      mouse: '<svg viewBox="0 0 24 24" width="24" height="24"><rect x="7" y="3" width="10" height="18" rx="5" fill="none" stroke="#0067c0" stroke-width="1.6"/><path d="M12 3v6" stroke="#0067c0" stroke-width="1.6"/></svg>',
      keyboard: '<svg viewBox="0 0 24 24" width="24" height="24"><rect x="3" y="7" width="18" height="11" rx="1.8" fill="none" stroke="#0067c0" stroke-width="1.5"/><path d="M6.5 10.5h1M9.5 10.5h1M12.5 10.5h1M15.5 10.5h1M6.5 14.5h11" stroke="#0067c0" stroke-width="1.2" stroke-linecap="round"/></svg>',
      phone: '<svg viewBox="0 0 24 24" width="24" height="24"><rect x="7.5" y="3" width="9" height="18" rx="2" fill="none" stroke="#0067c0" stroke-width="1.6"/><circle cx="12" cy="17.6" r="1" fill="#0067c0"/></svg>'
    };
    function devRow(d) {
      return '<div class="v22-row v22-bt-dev' + (d.conn === 'connecting' ? ' connecting' : '') + '" data-dev="' + d.id + '">' +
        '<span class="ico">' + (typeIcon[d.type] || typeIcon.audio) + '</span>' +
        '<span class="meta"><b>' + d.name + '</b><span>' +
          (d.conn === true ? v22T('bt_paired_ok') : d.conn === 'connecting' ? v22T('bt_connecting') : v22T('bt_paired')) +
        '</span></span>' +
        (d.batt != null ? '<span class="batt">' + v22T('bt_battery') + ' ' + d.batt + '%</span>' : '') +
        '<span class="v22-actions">' +
          (d.conn === true ? '<button class="v22-btn" data-act="disc">' + v22T('bt_disconnect') + '</button>'
            : d.conn === 'connecting' ? '<span class="v22-pulse"></span>'
            : '<button class="v22-btn primary" data-act="conn">' + v22T('bt_connect') + '</button>') +
          '<button class="v22-btn danger" data-act="del">' + v22T('bt_remove') + '</button>' +
        '</span></div>';
    }
    function render() {
      body.innerHTML =
        '<div class="v22-head"><h3>' + v22T('bt_desc') + '</h3>' +
          '<button class="v22-switch' + (on ? ' on' : '') + '" id="v22BtSw" aria-label="bluetooth"></button></div>' +
        '<div class="v22-sec">' + v22T('bt_devices') + '</div>' +
        '<div class="v22-list" id="v22BtList">' +
          (on ? devices.map(devRow).join('') : '<div class="v22-empty">' + v22T('bt_off_hint') + '</div>') +
        '</div>' +
        (on ? '<button class="v22-btn" id="v22BtScan">' + v22T('bt_add_device') + '</button><div class="v22-scan" id="v22BtScanMsg"></div>' : '');

      body.querySelector('#v22BtSw').addEventListener('click', function () {
        on = !on; persist(); render();
      });
      if (!on) return;
      body.querySelector('#v22BtScan').addEventListener('click', function () {
        var msg = body.querySelector('#v22BtScanMsg');
        msg.textContent = v22T('bt_scanning');
        setTimeout(function () {
          var pool = [
            { name: 'Surface Headphones', type: 'audio' },
            { name: 'Arc Mouse', type: 'mouse' },
            { name: 'Ergo Keyboard', type: 'keyboard' },
            { name: 'Android Phone', type: 'phone' }
          ];
          var pick = pool[Math.floor(Math.random() * pool.length)];
          devices.push({ id: 'd' + Date.now(), name: pick.name, type: pick.type, conn: false, batt: null });
          persist(); render();
        }, 1500);
      });
      body.querySelector('#v22BtList').addEventListener('click', function (e) {
        var btn = e.target.closest('[data-act]'); if (!btn) return;
        var row = e.target.closest('[data-dev]'); if (!row) return;
        var d = devices.filter(function (x) { return x.id === row.dataset.dev; })[0];
        if (!d) return;
        var act = btn.dataset.act;
        if (act === 'disc') { d.conn = false; persist(); render(); }
        else if (act === 'del') { devices = devices.filter(function (x) { return x.id !== d.id; }); persist(); render(); }
        else if (act === 'conn') {
          d.conn = 'connecting'; persist(); render();
          setTimeout(function () {
            d.conn = true; d.batt = 40 + Math.floor(Math.random() * 60);
            persist();
            if (body && body.isConnected) render();
            toast(v22T('bt_paired_ok') + ' · ' + d.name);
          }, 1800);
        }
      });
    }
    render();
  }

  /* ---------- 任务计划程序 ---------- */
  function v22SchDefaults() {
    return [
      { id: 't1', name: 'Disk Cleanup', trigger: 'weekly', action: 'cleanmgr.exe', last: null, next: null, status: 'ready', hist: [] },
      { id: 't2', name: 'Check Updates', trigger: 'daily', action: 'usoclient.exe ScanInstallWait', last: null, next: null, status: 'ready', hist: [] },
      { id: 't3', name: 'Welcome Toast', trigger: 'logon', action: 'msg.exe * hello', last: null, next: null, status: 'ready', hist: [] }
    ];
  }
  function v22SchTrig(t) {
    return t === 'daily' ? v22T('sch_daily') : t === 'weekly' ? v22T('sch_weekly') : v22T('sch_logon');
  }
  function v22RenderScheduler(body) {
    body.className = 'v22-wrap';
    var tasks = v22Load(V22_SCH_KEY, null) || v22SchDefaults();
    function persist() { v22Save(V22_SCH_KEY, tasks); }
    function nowStr() {
      var d = new Date();
      function p(n) { return String(n).padStart(2, '0'); }
      return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()) + ' ' + p(d.getHours()) + ':' + p(d.getMinutes());
    }
    function rowHtml(t) {
      return '<div class="v22-row" data-task="' + t.id + '">' +
        '<span class="ico"><svg viewBox="0 0 24 24" width="24" height="24"><rect x="3.5" y="4.5" width="17" height="16" rx="2" fill="none" stroke="#0f7b6c" stroke-width="1.4"/><path d="M7 9h10M7 13h10" stroke="#0f7b6c" stroke-width="1.3" stroke-linecap="round"/><circle cx="17.5" cy="17" r="3.4" fill="#0f7b6c"/><path d="M17.5 15.4v1.8l1.2.9" stroke="#fff" stroke-width="1" fill="none" stroke-linecap="round"/></svg></span>' +
        '<span class="meta"><b>' + t.name + '</b><span>' + v22SchTrig(t.trigger) + ' · ' + t.action + '</span></span>' +
        '<span class="v22-badge ' + (t.status === 'running' ? 'blue' : t.status === 'done' ? '' : 'gray') + '">' +
          (t.status === 'running' ? v22T('sch_running') : t.status === 'done' ? v22T('sch_done') : v22T('sch_ready')) + '</span>' +
        '<span class="v22-actions">' +
          '<button class="v22-btn primary" data-act="run">' + v22T('sch_run') + '</button>' +
          '<button class="v22-btn danger" data-act="del">' + v22T('sch_remove') + '</button>' +
        '</span></div>';
    }
    function render() {
      body.innerHTML =
        '<div class="v22-head"><h3>' + v22T('sch_desc') + '</h3>' +
          '<button class="v22-btn primary" id="v22SchNew">' + v22T('sch_create') + '</button></div>' +
        '<div class="v22-list" id="v22SchList">' + tasks.map(rowHtml).join('') + '</div>' +
        '<div id="v22SchForm"></div>';
      body.querySelector('#v22SchNew').addEventListener('click', function () {
        var host = body.querySelector('#v22SchForm');
        if (host.innerHTML) { host.innerHTML = ''; return; }
        host.innerHTML = '<div class="v22-sch-form">' +
          '<label>' + v22T('sch_name') + '<input class="inp" id="v22SchName" type="text" placeholder="My Task"></label>' +
          '<label>' + v22T('sch_action') + '<input class="inp" id="v22SchAct" type="text" placeholder="notepad.exe"></label>' +
          '<label>' + v22T('sch_trigger') +
            '<span class="v22-seg" id="v22SchSeg">' +
              '<button type="button" data-trg="daily" class="on">' + v22T('sch_daily') + '</button>' +
              '<button type="button" data-trg="weekly">' + v22T('sch_weekly') + '</button>' +
              '<button type="button" data-trg="logon">' + v22T('sch_logon') + '</button>' +
            '</span></label>' +
          '<button class="v22-btn primary" id="v22SchSave">' + v22T('mail_save_cfg') + '</button>' +
        '</div>';
        var trg = 'daily';
        host.querySelector('#v22SchSeg').addEventListener('click', function (e) {
          var b = e.target.closest('[data-trg]'); if (!b) return;
          trg = b.dataset.trg;
          host.querySelectorAll('#v22SchSeg button').forEach(function (x) { x.classList.toggle('on', x === b); });
        });
        host.querySelector('#v22SchSave').addEventListener('click', function () {
          var name = host.querySelector('#v22SchName').value.trim() || 'My Task';
          var action = host.querySelector('#v22SchAct').value.trim() || 'notepad.exe';
          tasks.push({ id: 't' + Date.now(), name: name, trigger: trg, action: action, last: null, next: nowStr(), status: 'ready', hist: [] });
          persist(); render();
        });
      });
      body.querySelector('#v22SchList').addEventListener('click', function (e) {
        var btn = e.target.closest('[data-act]'); if (!btn) return;
        var row = e.target.closest('[data-task]'); if (!row) return;
        var t = tasks.filter(function (x) { return x.id === row.dataset.task; })[0];
        if (!t) return;
        if (btn.dataset.act === 'del') { tasks = tasks.filter(function (x) { return x.id !== t.id; }); persist(); render(); return; }
        t.status = 'running'; t.last = nowStr(); t.hist.push(nowStr() + ' → ' + v22T('sch_running'));
        persist(); render();
        setTimeout(function () {
          t.status = 'done'; t.hist.push(nowStr() + ' → ' + v22T('sch_done'));
          persist();
          if (body && body.isConnected) render();
        }, 2000);
      });
    }
    render();
  }

  /* ---------- 事件查看器 ---------- */
  function v22EvSeed() {
    var src = [
      ['error', 'Application', 'app_crash_1', 'Explorer.exe stopped working. Faulting module: shell32.dll. Exception code 0xc0000005 at offset 0x1f2a4.'],
      ['warning', 'System', 'ev_disk_warn', 'Disk D: has less than 10% free space. Cleanup is recommended to keep performance stable.'],
      ['info', 'System', 'ev_boot_info', 'The system has started without problems. Boot time 18.4s, fast startup enabled.'],
      ['error', 'System', 'ev_net_err', 'Network adapter "Wi-Fi 6E" failed to start (status 0x80070002). Restarting the adapter may fix it.'],
      ['info', 'Application', 'ev_update_ok', 'Feature update 22.0 installed successfully. Restart required: no.'],
      ['warning', 'Application', 'ev_perm_warn', 'App "Photos" was denied access to location. Check privacy settings to allow.'],
      ['info', 'Security', 'ev_login_info', 'Successful local logon. Credential type: PIN. Device is trusted.'],
      ['error', 'Application', 'ev_svc_err', 'Service "Print Spooler" terminated unexpectedly. It has been restarted automatically.']
    ];
    var out = [], t = Date.now();
    for (var i = 0; i < 18; i++) {
      var s = src[i % src.length];
      out.push({ lv: s[0], src: s[1], key: s[2], detail: s[3], time: new Date(t - i * 3600e3 * (1 + (i % 5))) });
    }
    return out;
  }
  function v22RenderEvents(body) {
    body.className = 'v22-wrap';
    var logs = v22EvSeed();
    var filter = 'all';
    var sel = null;
    function lvLabel(lv) { return lv === 'error' ? v22T('ev_error') : lv === 'warning' ? v22T('ev_warning') : v22T('ev_info'); }
    function fmtTime(d) {
      function p(n) { return String(n).padStart(2, '0'); }
      return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()) + ' ' + p(d.getHours()) + ':' + p(d.getMinutes()) + ':' + p(d.getSeconds());
    }
    function render() {
      var list = logs.filter(function (l) { return filter === 'all' || l.lv === filter; });
      body.innerHTML =
        '<div class="v22-head"><h3>' + v22T('ev_desc') + '</h3>' +
          '<button class="v22-btn" id="v22EvRefresh">' + v22T('ev_refresh') + '</button></div>' +
        '<div class="v22-ev-filters">' +
          ['all', 'error', 'warning', 'info'].map(function (f) {
            return '<button data-f="' + f + '" class="' + (filter === f ? 'on' : '') + '">' +
              (f === 'all' ? v22T('ev_filter_all') : lvLabel(f)) + '</button>';
          }).join('') +
        '</div>' +
        '<div class="v22-list" id="v22EvList">' +
          list.map(function (l, i) {
            return '<div class="v22-row v22-ev-item" data-ev="' + i + '">' +
              '<span class="lv ' + l.lv + '"></span>' +
              '<span class="meta"><b>' + v22T(l.key) + '</b><span>' + l.src + ' · ' + fmtTime(l.time) + '</span></span>' +
              '<span class="v22-badge ' + (l.lv === 'error' ? 'warn' : l.lv === 'warning' ? 'gray' : 'blue') + '">' + lvLabel(l.lv) + '</span>' +
            '</div>';
          }).join('') || '<div class="v22-empty">' + v22T('prn_empty_queue') + '</div>' +
        '</div>' +
        '<div id="v22EvDetail"></div>';

      body.querySelectorAll('.v22-ev-filters button').forEach(function (b) {
        b.addEventListener('click', function () { filter = b.dataset.f; render(); });
      });
      body.querySelector('#v22EvRefresh').addEventListener('click', function () {
        logs.unshift({ lv: 'info', src: 'System', key: 'ev_refresh_info', detail: v22T('ev_refresh_detail'), time: new Date() });
        render();
      });
      body.querySelector('#v22EvList').addEventListener('click', function (e) {
        var item = e.target.closest('[data-ev]'); if (!item) return;
        var l = list[Number(item.dataset.ev)];
        body.querySelector('#v22EvDetail').innerHTML =
          '<div class="v22-ev-detail"><b>' + v22T(l.key) + '</b>\n' + v22T('ev_source') + ': ' + l.src + '\n' + v22T('ev_time') + ': ' + fmtTime(l.time) + '\n\n' + l.detail + '</div>';
      });
    }
    render();
  }

  /* ---------- Windows 沙盒 ---------- */
  function v22RenderSandbox(body) {
    body.className = 'v22-wrap';
    var running = false, starting = false;
    function render() {
      body.innerHTML =
        '<div class="v22-head"><h3>' + v22T('sb_desc') + '</h3>' +
          (running || starting ? '<button class="v22-btn danger" id="v22SbClose">' + v22T('sb_close_all') + '</button>' : '<button class="v22-btn primary" id="v22SbGo">' + v22T('sb_launch') + '</button>') +
        '</div>' +
        '<div class="v22-sb-stage" id="v22SbStage">' +
          (starting ? '<div class="v22-sb-ring"></div><div class="v22-sb-msg" id="v22SbMsg">' + v22T('sb_starting') + '</div>'
            : running ?
              '<div class="v22-sb-desktop on">' +
                '<div class="v22-sb-dt-bar"><span class="dot"></span><span class="dot"></span><span class="dot"></span>' +
                '<span style="margin-left:auto;font-size:10.5px;color:rgba(255,255,255,.85)">' + v22T('sb_running') + '</span></div>' +
              '</div>'
            : '<div class="v22-sb-msg">' + v22T('sb_idle') + '</div>') +
        '</div>' +
        '<div class="v22-sb-note">' + v22T('sb_discard_note') + '</div>';

      var go = body.querySelector('#v22SbGo');
      if (go) go.addEventListener('click', function () {
        starting = true; render();
        setTimeout(function () {
          var m = body.querySelector('#v22SbMsg');
          if (m) m.textContent = v22T('sb_phase2');
          setTimeout(function () {
            starting = false; running = true;
            if (body && body.isConnected) render();
            toast(v22T('sb_running'));
          }, 1600);
        }, 1600);
      });
      var close = body.querySelector('#v22SbClose');
      if (close) close.addEventListener('click', function () {
        starting = false; running = false; render();
        toast(v22T('sb_discarded'));
      });
    }
    render();
  }

  /* v22：窗口标题与图标 */
  var v22TitleOld = AppWindows._defaultTitle;
  AppWindows._defaultTitle = function (type) {
    var map = {
      printers: _t('app_printers'), bluetooth: _t('app_bluetooth'),
      scheduler: _t('app_scheduler'), eventviewer: _t('app_eventviewer'),
      sandbox: 'Windows Sandbox'
    };
    return map[type] || v22TitleOld.call(this, type);
  };
  var v22IconOld = AppWindows._defaultIcon;
  AppWindows._defaultIcon = function (type) {
    if (type === 'printers')
      return '<svg viewBox="0 0 16 16"><path d="M4.5 2.5h7V5h-7z" fill="#4a5a6b"/><rect x="2.5" y="5" width="11" height="5.5" rx="1" fill="#0067c0"/><rect x="4.5" y="8.5" width="7" height="5" fill="#fff" stroke="#8b98aa" stroke-width=".6"/></svg>';
    if (type === 'bluetooth')
      return '<svg viewBox="0 0 16 16" fill="none"><path d="M7.5 1.5l4 3.4-4 3.4V1.5zM7.5 7.7l4 3.4-4 3.4V7.7z" stroke="#0067c0" stroke-width="1.2" stroke-linejoin="round"/><path d="M7.5 5.4L4 10.6" stroke="#0067c0" stroke-width="1.2" stroke-linecap="round"/></svg>';
    if (type === 'scheduler')
      return '<svg viewBox="0 0 16 16" fill="none"><rect x="2.5" y="3" width="11" height="10.5" rx="1.4" stroke="#0f7b6c" stroke-width="1.1"/><path d="M4.8 6h6.4M4.8 8.6h6.4" stroke="#0f7b6c" stroke-width="1" stroke-linecap="round"/><circle cx="11.6" cy="11.4" r="2.6" fill="#0f7b6c"/><path d="M11.6 10.3v1.2l.8.6" stroke="#fff" stroke-width=".8" fill="none" stroke-linecap="round"/></svg>';
    if (type === 'eventviewer')
      return '<svg viewBox="0 0 16 16"><rect x="2.5" y="2.5" width="11" height="11" rx="1.4" fill="#f5c04a"/><path d="M4.8 5.6h6.4M4.8 8h6.4M4.8 10.4h4" stroke="#fff" stroke-width="1" stroke-linecap="round"/><circle cx="11.4" cy="10.8" r="2.2" fill="#c43d3d"/><path d="M11.4 9.8v1.2" stroke="#fff" stroke-width=".8" stroke-linecap="round"/><circle cx="11.4" cy="11.8" r=".4" fill="#fff"/></svg>';
    if (type === 'sandbox')
      return '<svg viewBox="0 0 16 16"><rect x="2.5" y="2.5" width="11" height="11" rx="1.6" fill="none" stroke="#5c2d91" stroke-width="1.1" stroke-dasharray="2.4 1.6"/><rect x="5.8" y="5.8" width="4.4" height="4.4" rx=".8" fill="#5c2d91"/></svg>';
    return v22IconOld.call(this, type);
  };
