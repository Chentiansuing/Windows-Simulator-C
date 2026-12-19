  /* ============================================================
     Windows Simulator Tester 26341.9263 — Unstable Apps Edition.

     Three perfectly ordinary utility apps — a Photo Viewer, an
     Archive Tool and a Disk Cleaner. They look and behave like real
     features. But certain everyday actions hit bugs that this build
     is known for:

       - Full-screen a specific photo   -> screen artifacts (花屏)
       - Rotate that photo              -> screen tearing (撕裂)
       - Create a self-extracting pack  -> missing DLL popup (找不到.dll)
       - Deep clean (old logs)          -> missing critical file (找不到关键文件)
       - Scan a folder                  -> interface hang (卡死)
       - "Restart to finish"            -> BSOD crash (崩溃)

     There is deliberately NO "fault lab", no issue panel and no
     diagnostic console in the UI. The bugs surface only while using
     the apps. All are SIMULATED overlays/body classes, auto-expiring
     and one-click recoverable — never a real hang, never host access.

     Everything from 8130 / 8709 / 9876 / 0564 / 2901 / 5013 / 9513 /
     0283 / 8832 is carried forward untouched.
     ============================================================ */
  (function () {
  var VTESTER9263 = {
    version: '36.0.26341.9263',
    release: 'Unstable Apps Edition',
    types: ['photoviewer9263', 'archiver9263', 'diskclean9263'],
    key: 'win11_tester9263_state'
  };

  var V9263_GROUPS = {
    photo: ['pvView', 'pvFull', 'pvRotate'],
    archive: ['arZip', 'arExe', 'arExtract'],
    clean: ['dcScan', 'dcClean', 'dcRestart']
  };
  var V9263_ORDER = ['photo', 'archive', 'clean'];
  var V9263_DEFAULT = {};
  V9263_ORDER.forEach(function (g) {
    V9263_GROUPS[g].forEach(function (k) { V9263_DEFAULT[k] = true; });
  });
  var V9263_KEYS = Object.keys(V9263_DEFAULT);
  var V9263_ARGS = ['photos9263', 'archive9263', 'clean9263'];

  /* zh-CN fallback so the screens never show raw keys before i18n is ready. */
  var V9263_FALLBACK = {
    app_photoviewer9263: '照片查看器',
    app_archiver9263: '归档工具',
    app_diskclean9263: '磁盘清理',
    v9263_hub_sub: '三个日常小工具——看看照片、打个包、清清垃圾。',
    v9263_note: '本地模拟工具：不上传、不访问真实账户。',
    pv_gallery: '照片库', pv_prev: '上一张', pv_next: '下一张', pv_full: '全屏查看',
    pv_rotate: '旋转', pv_full_hint: '已进入全屏查看', pv_of: '{a} / {b}',
    ar_files: '选择文件', ar_zip: '创建 ZIP', ar_exe: '创建自解压包', ar_extract: '解压到此处',
    ar_selected: '已选 {n} 个', ar_done: '打包完成', ar_done_zip: '已生成 archive.zip（模拟）',
    ar_empty: '请先勾选文件', ar_extract_done: '已解压（模拟）',
    dc_items: '可清理项', dc_scan: '扫描', dc_clean: '开始清理', dc_restart: '重启以完成清理',
    dc_scanning: '正在扫描…', dc_freed: '已释放 {n} MB', dc_done: '清理完成',
    dc_temp: '临时文件', dc_cache: '缩略图缓存', dc_recycle: '回收站', dc_logs: '旧日志',
    dc_tip: '选择要清理的项目，然后开始清理。',
    v9263_notresp: '无响应', v9263_forceclose: '强制结束', v9263_restart: '重新启动',
    v9263_retry: '重试', v9263_cancel: '取消', v9263_ok: '确定',
    v9263_recovered: '已恢复', v9263_bug_note: '演示故障 · 仅模拟，不影响真实系统',
    wn9263_title: 'Tester 26341.9263 — Unstable Apps Edition',
    wn_desc9263: 'Three ordinary utility apps — a photo viewer, an archive tool and a disk cleaner — with a few well-known rough edges in this build.',
    wn_v9263: 'PHOTO VIEWER · ARCHIVE TOOL · DISK CLEANER',
    wn9263_photo: 'Photo Viewer', wn9263_photo_d: 'Browse a local photo library with full-screen and rotate. A handy little gallery.',
    wn9263_archive: 'Archive Tool', wn9263_archive_d: 'Pick files and build a ZIP or a self-extracting package. Compress and extract in a click.',
    wn9263_clean: 'Disk Cleaner', wn9263_clean_d: 'Scan and clear temporary files, thumbnail caches and old logs to free up space.',
    wn9263_honest: 'Honest identity', wn9263_honest_d: 'Badges, BUILD_INFO and the local server all report the real 26341.9263 build. Earlier releases remain available.',
    welcome_body_9263: 'Setup is complete. Windows Simulator Tester 26341.9263 adds a photo viewer, an archive tool and a disk cleaner.',
    c4_g_super9263: '9263: utility apps'
  };

  function v9263T(k, fallback, ctx) {
    var v = (typeof _t === 'function' ? _t(k) : '') || k;
    if ((!v || v === k) && Object.prototype.hasOwnProperty.call(V9263_FALLBACK, k)) v = V9263_FALLBACK[k];
    if (fallback && (!v || v === k)) v = fallback;
    if (ctx && typeof ctx === 'object') {
      Object.keys(ctx).forEach(function (key) {
        v = String(v).split('{' + key + '}').join(String(ctx[key]));
      });
    }
    return v;
  }
  function v9263Esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function v9263Toast(msg) { if (typeof toast === 'function') { try { toast(msg); } catch (e) {} } }
  function v9263Log(msg, kind) { if (typeof t4123Log === 'function') { try { t4123Log(msg, kind || 'ok'); } catch (e) {} } }
  var V9263_DOC = (typeof document !== 'undefined') ? document : null;
  var V9263_AUTO_MS = 12000;

  /* ---------------- State ---------------- */
  function v9263Blank() {
    return {
      flags: {},
      photo: { index: 0, rot: 0 },
      archive: { selected: [] },
      clean: { selected: ['temp', 'cache'], scanned: false },
      bugs: { active: null, count: 0, last: '' },
      audit: { opens: {}, actions: 0, bugs: 0 }
    };
  }
  var V9263 = { s: v9263Blank(), renderWrapper: false, overlay: null, timer: null };

  function v9263Save() {
    var copy = JSON.parse(JSON.stringify(V9263.s));
    try { localStorage.setItem(VTESTER9263.key, JSON.stringify(copy)); } catch (e) {}
  }
  function v9263Load() {
    V9263.s = v9263Blank();
    V9263_KEYS.forEach(function (k) { V9263.s.flags[k] = true; });
    try {
      var raw = JSON.parse(localStorage.getItem(VTESTER9263.key) || '{}');
      if (!raw || typeof raw !== 'object') return;
      V9263_KEYS.forEach(function (k) {
        if (raw.flags && typeof raw.flags[k] === 'boolean') V9263.s.flags[k] = raw.flags[k];
      });
      if (raw.photo && typeof raw.photo === 'object') V9263.s.photo = raw.photo;
      if (raw.archive && Array.isArray(raw.archive.selected)) V9263.s.archive.selected = raw.archive.selected;
      if (raw.clean && typeof raw.clean === 'object') V9263.s.clean = raw.clean;
      if (raw.bugs && typeof raw.bugs === 'object') {
        V9263.s.bugs.count = raw.bugs.count || 0;
        V9263.s.bugs.last = raw.bugs.last || '';
      }
      if (raw.audit && typeof raw.audit === 'object') {
        ['actions', 'bugs'].forEach(function (k) {
          if (typeof raw.audit[k] === 'number') V9263.s.audit[k] = raw.audit[k];
        });
      }
    } catch (e) {}
  }
  function v9263Flag(k) { return V9263.s.flags[k] !== false; }
  function v9263SetFlag(k, on) { V9263.s.flags[k] = !!on; v9263Save(); return true; }

  /* ---------------- Bug trigger (all simulated, auto-expiring) ---------------- */
  var V9263_BUGS = {
    artifacts: { cls: 'v9263-art', modal: null },
    tearing: { cls: 'v9263-tr', modal: null },
    freeze: { cls: 'v9263-fz', modal: 'freeze' },
    dll: { cls: 'v9263-dl', modal: 'dll' },
    missing: { cls: 'v9263-mf', modal: 'missing' },
    crash: { cls: 'v9263-bs', modal: 'crash' }
  };
  var V9263_DLLS = ['msvcp140.dll', 'vcruntime140.dll', 'api-ms-win-crt-runtime-l1-1-0.dll', 'd3dx9_43.dll'];
  var V9263_BSOD = [
    { code: '0x000000D1', name: 'DRIVER_IRQL_NOT_LESS_OR_EQUAL' },
    { code: '0x000000EF', name: 'CRITICAL_PROCESS_DIED' }
  ];
  var V9263_MISSING = ['bootmgr is missing', '\\Windows\\System32\\config\\system is missing or corrupt'];

  function v9263BugHtml(kind) {
    var b = V9263_BUGS[kind];
    if (!b || !b.modal) return '';
    if (b.modal === 'freeze') {
      return '<div class="v9263-modal v9263-freeze-modal"><div class="v9263-spin"></div>' +
        '<h2>' + v9263Esc(v9263T('v9263_notresp')) + '</h2>' +
        '<button class="btn primary" data-v9263-recover="1">' + v9263Esc(v9263T('v9263_forceclose')) + '</button></div>';
    }
    if (b.modal === 'crash') {
      var bs = V9263_BSOD[Math.floor(Date.now() / 1000) % V9263_BSOD.length];
      return '<div class="v9263-modal v9263-bsod-modal"><h1>:(</h1>' +
        '<h2>Your PC ran into a problem and needs to restart.</h2>' +
        '<p>' + v9263Esc(bs.name) + '</p><p>Stop code: ' + v9263Esc(bs.code) + '</p>' +
        '<button class="btn primary" data-v9263-recover="1">' + v9263Esc(v9263T('v9263_restart')) + '</button></div>';
    }
    if (b.modal === 'dll') {
      var dll = V9263_DLLS[Math.floor(Date.now() / 1000) % V9263_DLLS.length];
      return '<div class="v9263-modal v9263-dll-modal"><h2>启动错误</h2>' +
        '<p>程序无法启动，因为计算机中丢失 <b>' + v9263Esc(dll) + '</b>。</p>' +
        '<div class="v9263-btns"><button class="btn" data-v9263-recover="1">' + v9263Esc(v9263T('v9263_retry')) + '</button>' +
        '<button class="btn primary" data-v9263-recover="1">' + v9263Esc(v9263T('v9263_cancel')) + '</button></div></div>';
    }
    if (b.modal === 'missing') {
      var m = V9263_MISSING[Math.floor(Date.now() / 1000) % V9263_MISSING.length];
      return '<div class="v9263-modal v9263-missing-modal"><h2>Reboot and Select Proper Boot Device</h2>' +
        '<p>' + v9263Esc(m) + '</p>' +
        '<button class="btn primary" data-v9263-recover="1">' + v9263Esc(v9263T('v9263_ok')) + '</button></div>';
    }
    return '';
  }
  function v9263ApplyBug(kind) {
    if (!V9263_BUGS[kind]) return false;
    v9263ClearBug(true);
    V9263.s.bugs.active = kind;
    V9263.s.bugs.last = kind;
    V9263.s.bugs.count++;
    V9263.s.audit.bugs++;
    if (V9263_DOC && V9263_DOC.body) {
      var body = V9263_DOC.body;
      Object.keys(V9263_BUGS).forEach(function (k) { body.classList.remove(V9263_BUGS[k].cls); });
      body.classList.add(V9263_BUGS[kind].cls);
      if (!V9263.overlay) {
        var el = V9263_DOC.createElement('div');
        el.id = 'v9263Overlay';
        el.className = 'v9263-overlay';
        body.appendChild(el);
        V9263.overlay = el;
      }
      var html = v9263BugHtml(kind);
      V9263.overlay.innerHTML = html;
      V9263.overlay.style.display = html ? 'block' : 'none';
      if (html && V9263.overlay.querySelectorAll) {
        var btns = V9263.overlay.querySelectorAll('[data-v9263-recover]');
        Array.prototype.forEach.call(btns, function (btn) {
          btn.addEventListener('click', function () { v9263ClearBug(false); });
        });
      }
    }
    v9263Save();
    if (typeof setTimeout === 'function') {
      V9263.timer = setTimeout(function () { v9263ClearBug(true); }, V9263_AUTO_MS);
    }
    v9263Log('9263: hit ' + kind + ' bug', 'warn');
    return true;
  }
  function v9263ClearBug(silent) {
    if (V9263.timer && typeof clearTimeout === 'function') { try { clearTimeout(V9263.timer); } catch (e) {} }
    V9263.timer = null;
    if (V9263_DOC && V9263_DOC.body) {
      var body = V9263_DOC.body;
      Object.keys(V9263_BUGS).forEach(function (k) { body.classList.remove(V9263_BUGS[k].cls); });
    }
    if (V9263.overlay) { V9263.overlay.innerHTML = ''; V9263.overlay.style.display = 'none'; }
    var had = !!V9263.s.bugs.active;
    V9263.s.bugs.active = null;
    v9263Save();
    if (had && !silent) v9263Toast(v9263T('v9263_recovered'));
    return had;
  }
  function v9263Note(type) {
    if (!V9263.s.audit.opens[type]) V9263.s.audit.opens[type] = 0;
    V9263.s.audit.opens[type]++;
    V9263.s.audit.actions++;
    v9263Save();
  }

  /* ---------------- Render helpers ---------------- */
  function v9263Head(title, sub, tag) {
    return '<div class="v9263-head"><h1>' + v9263Esc(title) + '</h1><p>' + v9263Esc(sub) + '</p>' +
      '<span class="v9263-tag">' + v9263Esc(tag) + '</span></div>';
  }
  function v9263Section(title, inner) {
    return '<section class="v9263-sec"><h3>' + v9263Esc(title) + '</h3><div class="v9263-sec-body">' + inner + '</div></section>';
  }

  /* ---------------- Photo Viewer ---------------- */
  var V9263_PHOTOS = [
    { name: 'sunset.jpg', c1: '#f97316', c2: '#7c3aed' },
    { name: 'lake.jpg', c1: '#0ea5e9', c2: '#065f46' },
    { name: 'corrupt_sample.jpg', c1: '#111827', c2: '#dc2626', bad: true },
    { name: 'flowers.jpg', c1: '#ec4899', c2: '#f59e0b' },
    { name: 'city.jpg', c1: '#334155', c2: '#0f766e' },
    { name: 'snow.jpg', c1: '#e0f2fe', c2: '#94a3b8' }
  ];
  function v9263RenderPhoto(body) {
    if (!body) return null;
    var i = V9263.s.photo.index % V9263_PHOTOS.length;
    var p = V9263_PHOTOS[i];
    var thumbs = V9263_PHOTOS.map(function (ph, idx) {
      return '<button class="v9263-thumb ' + (idx === i ? 'on' : '') + '" data-v9263-pi="' + idx + '" title="' + v9263Esc(ph.name) + '" style="background:linear-gradient(135deg,' + ph.c1 + ',' + ph.c2 + ')"></button>';
    }).join('');
    body.innerHTML = v9263Head(v9263T('app_photoviewer9263'), v9263T('v9263_hub_sub'), 'GALLERY') +
      v9263Section(v9263T('pv_gallery'),
        '<div class="v9263-photo" id="v9263Photo" style="background:linear-gradient(135deg,' + p.c1 + ',' + p.c2 + ')">' +
        '<span class="v9263-photo-name">' + v9263Esc(p.name) + '</span></div>' +
        '<div class="v9263-thumbs">' + thumbs + '</div>' +
        '<div class="v9263-btns"><button class="btn" id="v9263Prev">' + v9263Esc(v9263T('pv_prev')) + '</button>' +
        '<button class="btn" id="v9263Next">' + v9263Esc(v9263T('pv_next')) + '</button>' +
        '<button class="btn primary" id="v9263Full">' + v9263Esc(v9263T('pv_full')) + '</button>' +
        '<button class="btn" id="v9263Rotate">' + v9263Esc(v9263T('pv_rotate')) + '</button></div>' +
        '<div class="v9263-photo-idx">' + v9263Esc(v9263T('pv_of', null, { a: i + 1, b: V9263_PHOTOS.length })) + '</div>') +
      v9263Note(v9263T('v9263_note'));

    function step(d) {
      V9263.s.photo.index = (V9263.s.photo.index + d + V9263_PHOTOS.length) % V9263_PHOTOS.length;
      V9263.s.photo.rot = 0;
      v9263Save(); v9263RenderPhoto(body);
    }
    function bind(id, fn) { var el = body.querySelector(id); if (el) el.addEventListener('click', fn); }
    bind('#v9263Prev', function () { step(-1); });
    bind('#v9263Next', function () { step(1); });
    var tbs = body.querySelectorAll('[data-v9263-pi]');
    Array.prototype.forEach.call(tbs, function (t) {
      t.addEventListener('click', function () {
        V9263.s.photo.index = parseInt(t.getAttribute('data-v9263-pi'), 10);
        V9263.s.photo.rot = 0;
        v9263Save(); v9263RenderPhoto(body);
      });
    });
    bind('#v9263Full', function () {
      var cur = V9263_PHOTOS[V9263.s.photo.index % V9263_PHOTOS.length];
      if (cur.bad) v9263ApplyBug('artifacts');   /* 花屏: 全屏查看损坏照片 */
      else v9263Toast(v9263T('pv_full_hint'));
    });
    bind('#v9263Rotate', function () {
      var cur = V9263_PHOTOS[V9263.s.photo.index % V9263_PHOTOS.length];
      V9263.s.photo.rot = (V9263.s.photo.rot + 90) % 360; v9263Save();
      var ph = body.querySelector('#v9263Photo');
      if (ph) ph.style.transform = 'rotate(' + V9263.s.photo.rot + 'deg)';
      if (cur.bad) v9263ApplyBug('tearing');      /* 撕裂: 旋转损坏照片 */
    });
    return body;
  }

  /* ---------------- Archive Tool ---------------- */
  var V9263_FILES = ['report.docx', 'budget.xlsx', 'photo1.jpg', 'notes.txt', 'setup.msi', 'readme.md'];
  function v9263RenderArchive(body) {
    if (!body) return null;
    var sel = V9263.s.archive.selected;
    var rows = V9263_FILES.map(function (name) {
      return '<label class="v9263-arow"><input type="checkbox" data-v9263-file="' + v9263Esc(name) + '" ' +
        (sel.indexOf(name) >= 0 ? 'checked' : '') + '> ' + v9263Esc(name) + '</label>';
    }).join('');
    body.innerHTML = v9263Head(v9263T('app_archiver9263'), v9263T('v9263_hub_sub'), 'ARCHIVE') +
      v9263Section(v9263T('ar_files'), '<div class="v9263-alist">' + rows + '</div>' +
        '<div class="v9263-ar-selected">' + v9263T('ar_selected', null, { n: sel.length }) + '</div>' +
        '<div class="v9263-btns"><button class="btn" id="v9263Zip">' + v9263Esc(v9263T('ar_zip')) + '</button>' +
        '<button class="btn primary" id="v9263Exe">' + v9263Esc(v9263T('ar_exe')) + '</button>' +
        '<button class="btn" id="v9263Extract">' + v9263Esc(v9263T('ar_extract')) + '</button></div>') +
      v9263Note(v9263T('v9263_note'));
    function chosen() {
      var out = [];
      var boxes = body.querySelectorAll('[data-v9263-file]');
      Array.prototype.forEach.call(boxes, function (b) { if (b.checked) out.push(b.getAttribute('data-v9263-file')); });
      V9263.s.archive.selected = out; v9263Save();
      return out;
    }
    var boxes = body.querySelectorAll('[data-v9263-file]');
    Array.prototype.forEach.call(boxes, function (b) { b.addEventListener('change', function () { chosen(); v9263RenderArchive(body); }); });
    function bind(id, fn) { var el = body.querySelector(id); if (el) el.addEventListener('click', fn); }
    bind('#v9263Zip', function () {
      if (!chosen().length) { v9263Toast(v9263T('ar_empty')); return; }
      v9263Toast(v9263T('ar_done') + ' · ' + v9263T('ar_done_zip'));
    });
    bind('#v9263Exe', function () {
      if (!chosen().length) { v9263Toast(v9263T('ar_empty')); return; }
      v9263ApplyBug('dll');   /* 找不到.dll: 创建自解压包 */
    });
    bind('#v9263Extract', function () { v9263Toast(v9263T('ar_extract_done')); });
    return body;
  }

  /* ---------------- Disk Cleaner ---------------- */
  var V9263_CLEAN_ITEMS = [
    { id: 'temp', key: 'dc_temp', mb: 412 },
    { id: 'cache', key: 'dc_cache', mb: 188 },
    { id: 'recycle', key: 'dc_recycle', mb: 76 },
    { id: 'logs', key: 'dc_logs', mb: 33 }
  ];
  function v9263RenderClean(body) {
    if (!body) return null;
    var sel = V9263.s.clean.selected;
    var rows = V9263_CLEAN_ITEMS.map(function (it) {
      return '<label class="v9263-arow"><input type="checkbox" data-v9263-clean="' + it.id + '" ' +
        (sel.indexOf(it.id) >= 0 ? 'checked' : '') + '> ' + v9263Esc(v9263T(it.key)) + ' · ' + it.mb + ' MB</label>';
    }).join('');
    body.innerHTML = v9263Head(v9263T('app_diskclean9263'), v9263T('v9263_hub_sub'), 'CLEANER') +
      v9263Section(v9263T('dc_items'), '<div class="v9263-alist">' + rows + '</div>' +
        '<div class="v9263-dc-tip">' + v9263Esc(v9263T('dc_tip')) + '</div>' +
        '<div class="v9263-btns"><button class="btn" id="v9263Scan">' + v9263Esc(v9263T('dc_scan')) + '</button>' +
        '<button class="btn primary" id="v9263Clean">' + v9263Esc(v9263T('dc_clean')) + '</button>' +
        '<button class="btn" id="v9263Restart">' + v9263Esc(v9263T('dc_restart')) + '</button></div>') +
      v9263Note(v9263T('v9263_note'));
    function chosen() {
      var out = [];
      var boxes = body.querySelectorAll('[data-v9263-clean]');
      Array.prototype.forEach.call(boxes, function (b) { if (b.checked) out.push(b.getAttribute('data-v9263-clean')); });
      V9263.s.clean.selected = out; v9263Save();
      return out;
    }
    var boxes = body.querySelectorAll('[data-v9263-clean]');
    Array.prototype.forEach.call(boxes, function (b) { b.addEventListener('change', function () { chosen(); v9263RenderClean(body); }); });
    function bind(id, fn) { var el = body.querySelector(id); if (el) el.addEventListener('click', fn); }
    bind('#v9263Scan', function () {
      v9263Toast(v9263T('dc_scanning'));
      v9263ApplyBug('freeze');    /* 卡死: 扫描 */
    });
    bind('#v9263Clean', function () {
      if (!chosen().length) { v9263Toast(v9263T('ar_empty')); return; }
      if (chosen().indexOf('logs') >= 0) { v9263ApplyBug('missing'); return; }  /* 找不到关键文件: 清理旧日志 */
      var mb = 0;
      chosen().forEach(function (id) {
        V9263_CLEAN_ITEMS.forEach(function (it) { if (it.id === id) mb += it.mb; });
      });
      V9263.s.clean.scanned = true; v9263Save();
      v9263Toast(v9263T('dc_done') + ' · ' + v9263T('dc_freed', null, { n: mb }));
    });
    bind('#v9263Restart', function () { v9263ApplyBug('crash'); });  /* 崩溃: 重启以完成清理 */
    return body;
  }

  var V9263_RENDER = {
    photoviewer9263: v9263RenderPhoto,
    archiver9263: v9263RenderArchive,
    diskclean9263: v9263RenderClean
  };

  /* ---------------- Non-invasive hooks ---------------- */
  if (typeof AppWindows !== 'undefined' && typeof AppWindows._renderContent === 'function') {
    var v9263ContentOld = AppWindows._renderContent;
    AppWindows._renderContent = function (win, type, opts) {
      var out = v9263ContentOld.apply(this, arguments);
      if (V9263_RENDER[type]) {
        v9263Note(type);
        return V9263_RENDER[type](win.querySelector('.win-body'), opts);
      }
      return out;
    };
    V9263.renderWrapper = true;
  }
  if (typeof V27 !== 'undefined') V27.types = V27.types.concat(VTESTER9263.types);
  if (typeof V231_CATS !== 'undefined') {
    VTESTER9263.types.forEach(function (t) { V231_CATS[t] = 'system'; });
  }
  if (typeof C4_GROUPS !== 'undefined') {
    C4_GROUPS.super9263 = V9263_ARGS.slice();
    if (typeof C4_GROUP_LABEL !== 'undefined') C4_GROUP_LABEL.super9263 = 'c4_g_super9263';
  }
  if (typeof C4_ARGS !== 'undefined') {
    V9263_ARGS.forEach(function (a) { if (C4_ARGS.indexOf(a) < 0) C4_ARGS.push(a); });
  }
  if (typeof t4123RunArg === 'function') {
    var v9263ArgOld = t4123RunArg;
    var V9263_APP_ARGS = {
      photos9263: 'photoviewer9263', archive9263: 'archiver9263', clean9263: 'diskclean9263'
    };
    t4123RunArg = function (cmd, value) {
      var c = String(cmd || '');
      if (V9263_ARGS.indexOf(c) >= 0 && V9263_APP_ARGS[c]) {
        if (typeof AppWindows !== 'undefined' && AppWindows.open) AppWindows.open(V9263_APP_ARGS[c]);
        v9263Log('9263: opened ' + V9263_APP_ARGS[c]);
      } else return v9263ArgOld.apply(this, arguments);
    };
  }

  /* ---------------- Boot ---------------- */
  v9263Load();
  if (V9263_DOC && V9263_DOC.body) {
    if (V9263_DOC.readyState === 'loading') {
      V9263_DOC.addEventListener('DOMContentLoaded', function () { v9263ClearBug(true); });
    } else {
      v9263ClearBug(true);
    }
  }

  /* Test/introspection hooks only — no UI exposes these as "fault controls". */
  window.__simulator9263 = {
    version: VTESTER9263.version,
    release: VTESTER9263.release,
    apps: VTESTER9263.types.slice(),
    render: V9263_RENDER,
    flags: { all: V9263_KEYS.slice(), groups: V9263_ORDER.slice(), is: v9263Flag, set: v9263SetFlag, count: function () {
      return V9263_KEYS.filter(function (k) { return v9263Flag(k); }).length;
    } },
    bugs: { kinds: Object.keys(V9263_BUGS), trigger: v9263ApplyBug, clear: v9263ClearBug,
            active: function () { return V9263.s.bugs.active; } },
    audit: function () { return JSON.parse(JSON.stringify(V9263.s.audit)); },
    state: V9263
  };
})();
