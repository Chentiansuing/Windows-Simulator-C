  /* ============================================================
     v23.0 引擎：高级系统工具
     （设备管理器 / 磁盘管理 / 注册表编辑器 / Windows 终端 / 服务）
     风格与 v22.0 保持一致：AppWindows 钩子 + localStorage 状态 + _t 文案
     ============================================================ */
  var V23_DEV_KEY = 'win11_v23_devices';
  var V23_DISK_KEY = 'win11_v23_disks';
  var V23_REG_KEY = 'win11_v23_registry';
  var V23_SVC_KEY = 'win11_v23_services';

  function v23T(k, ctx) { return _t(k, ctx); }
  function v23Load(key, fb) {
    try { var v = JSON.parse(localStorage.getItem(key)); return v == null ? fb : v; } catch (e) { return fb; }
  }
  function v23Save(key, val) { try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {} }
  function v23Esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function v23Pad(n) { return String(n).padStart(2, '0'); }
  function v23Now() {
    var d = new Date();
    return d.getFullYear() + '-' + v23Pad(d.getMonth() + 1) + '-' + v23Pad(d.getDate()) +
      ' ' + v23Pad(d.getHours()) + ':' + v23Pad(d.getMinutes()) + ':' + v23Pad(d.getSeconds());
  }

  var v23RenderOld = AppWindows._renderContent;
  AppWindows._renderContent = function (win, type, opts) {
    var body = win.querySelector('.win-body');
    if (!body) return v23RenderOld.call(this, win, type, opts);
    if (type === 'devmgr') return v23RenderDev(body);
    if (type === 'diskmgmt') return v23RenderDisk(body);
    if (type === 'regedit') return v23RenderReg(body);
    if (type === 'wt') return v23RenderTerm(body);
    if (type === 'services') return v23RenderServices(body);
    return v23RenderOld.call(this, win, type, opts);
  };

  /* ---------- 设备管理器 ---------- */
  var V23_DEV_CATS = [
    ['cpu', '#0067c0'], ['display', '#5c2d91'], ['disk', '#0f7b6c'],
    ['net', '#2b88d8'], ['audio', '#c2410c'], ['usb', '#4a5a6b'], ['system', '#7a6a2b']
  ];
  function v23DevSeed() {
    return [
      { id: 'd1', cat: 'cpu', name: 'Intel(R) Core(TM) i7-12700H CPU @ 2.30GHz', status: 'ok', driver: 'Intel Chipset INF 10.1.2.80', date: '2025-09-12' },
      { id: 'd2', cat: 'display', name: 'Intel(R) Iris(R) Xe Graphics', status: 'ok', driver: 'Intel Graphics 31.0.101.5382', date: '2025-11-03' },
      { id: 'd3', cat: 'display', name: 'NVIDIA GeForce RTX 4060 Laptop GPU', status: 'ok', driver: 'NVIDIA 566.14', date: '2025-10-18' },
      { id: 'd4', cat: 'disk', name: 'SAMSUNG MZVLB1T0HALR', status: 'ok', driver: 'Standard NVM Express 10.0.0.12', date: '2024-12-01' },
      { id: 'd5', cat: 'net', name: 'Intel(R) Wi-Fi 6E AX211 160MHz', status: 'ok', driver: 'Intel PROSet/Wireless 23.80.0', date: '2025-08-22' },
      { id: 'd6', cat: 'net', name: 'Realtek PCIe GbE Family Controller', status: 'disabled', driver: 'Realtek 10.71.2024.1', date: '2024-11-05' },
      { id: 'd7', cat: 'audio', name: 'Realtek(R) Audio', status: 'ok', driver: 'Realtek HD Audio 6.0.9681.1', date: '2025-06-14' },
      { id: 'd8', cat: 'usb', name: 'USB Root Hub (USB 3.0)', status: 'ok', driver: 'Microsoft 10.0.26100.1', date: '2025-01-11' },
      { id: 'd9', cat: 'system', name: 'Intel(R) Management Engine Interface', status: 'error', driver: 'Intel MEI 2450.7.1.0', date: '2025-02-27' }
    ];
  }
  var v23DevPool = [
    { cat: 'usb', name: 'USB Serial Device (COM3)', driver: 'Microsoft 10.0.26100.1' },
    { cat: 'net', name: 'Bluetooth Device (Personal Area Network)', driver: 'Microsoft 10.0.26100.1' },
    { cat: 'system', name: 'ACPI Power Button', driver: 'Microsoft 10.0.26100.1' },
    { cat: 'audio', name: 'High Definition Audio Controller', driver: 'Microsoft 10.0.26100.1' }
  ];
  function v23DevStatus(s) {
    return s === 'ok' ? v23T('dev_ok') : s === 'disabled' ? v23T('dev_disabled') : v23T('dev_error');
  }
  function v23RenderDev(body) {
    body.className = 'v23-wrap';
    var devices = v23Load(V23_DEV_KEY, null) || v23DevSeed();
    var expanded = {};
    V23_DEV_CATS.forEach(function (c) { expanded[c[0]] = true; });
    var selected = devices[0] ? devices[0].id : null;
    function persist() { v23Save(V23_DEV_KEY, devices); }

    function catIcon(cat, color) {
      if (cat === 'cpu') return '<svg viewBox="0 0 24 24" width="18" height="18"><rect x="6" y="6" width="12" height="12" rx="1.5" fill="none" stroke="' + color + '" stroke-width="1.5"/><rect x="9" y="9" width="6" height="6" fill="' + color + '"/><path d="M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3" stroke="' + color + '" stroke-width="1.4"/></svg>';
      if (cat === 'display') return '<svg viewBox="0 0 24 24" width="18" height="18"><rect x="3" y="4" width="18" height="13" rx="1.6" fill="none" stroke="' + color + '" stroke-width="1.5"/><path d="M9 20h6M12 17v3" stroke="' + color + '" stroke-width="1.5"/></svg>';
      if (cat === 'disk') return '<svg viewBox="0 0 24 24" width="18" height="18"><rect x="3" y="6" width="18" height="12" rx="2" fill="none" stroke="' + color + '" stroke-width="1.5"/><circle cx="8" cy="12" r="2" fill="' + color + '"/><path d="M12 10h6M12 14h6" stroke="' + color + '" stroke-width="1.2"/></svg>';
      if (cat === 'net') return '<svg viewBox="0 0 24 24" width="18" height="18"><path d="M4 9a12 12 0 0 1 16 0M7 12a8 8 0 0 1 10 0M10 15a4 4 0 0 1 4 0" fill="none" stroke="' + color + '" stroke-width="1.4" stroke-linecap="round"/><circle cx="12" cy="18.5" r="1.2" fill="' + color + '"/></svg>';
      if (cat === 'audio') return '<svg viewBox="0 0 24 24" width="18" height="18"><path d="M4 10h4l5-4v12l-5-4H4z" fill="' + color + '"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11" fill="none" stroke="' + color + '" stroke-width="1.3" stroke-linecap="round"/></svg>';
      if (cat === 'usb') return '<svg viewBox="0 0 24 24" width="18" height="18"><path d="M10 3v10M7 6l3-3 3 3M6 13h8v3a4 4 0 0 1-8 0z" fill="none" stroke="' + color + '" stroke-width="1.4" stroke-linejoin="round"/><circle cx="18" cy="6" r="2.5" fill="' + color + '"/></svg>';
      return '<svg viewBox="0 0 24 24" width="18" height="18"><rect x="5" y="5" width="14" height="14" rx="2" fill="none" stroke="' + color + '" stroke-width="1.5"/><path d="M9 9h6M9 12h6M9 15h4" stroke="' + color + '" stroke-width="1.2" stroke-linecap="round"/></svg>';
    }
    function detailHtml() {
      var d = devices.filter(function (x) { return x.id === selected; })[0];
      if (!d) return '<div class="v23-empty">' + v23Esc(v23T('dev_empty')) + '</div>';
      return '<div class="v23-detail">' +
        '<div class="v23-detail-title">' + v23Esc(d.name) + '</div>' +
        '<div class="v23-detail-row"><span>' + v23Esc(v23T('svc_status')) + '</span><b>' + v23Esc(v23DevStatus(d.status)) + '</b></div>' +
        '<div class="v23-detail-row"><span>' + v23Esc(v23T('dev_driver')) + '</span><b>' + v23Esc(d.driver) + '</b></div>' +
        '<div class="v23-detail-row"><span>' + v23Esc(v23T('dev_props_title')) + '</span><b>' + v23Esc(d.date) + ' · ' + v23Esc(v23T('dev_driver_ok')) + '</b></div>' +
        '</div>';
    }
    function render() {
      var cats = V23_DEV_CATS.map(function (c) {
        var list = devices.filter(function (x) { return x.cat === c[0]; });
        if (!list.length) return '';
        var open = expanded[c[0]];
        return '<div class="v23-dev-cat">' +
          '<button class="v23-dev-cat-h" data-cat="' + c[0] + '">' +
            '<span class="' + (open ? 'open' : '') + '">▸</span>' + catIcon(c[0], c[1]) +
            '<b>' + v23Esc(v23T('dev_cat_' + c[0])) + '</b><span class="cnt">' + list.length + '</span></button>' +
          (open ? '<div class="v23-dev-items">' + list.map(function (d) {
            return '<div class="v23-dev-row' + (selected === d.id ? ' sel' : '') + '" data-id="' + v23Esc(d.id) + '">' +
              '<span class="v23-dev-dot ' + d.status + '"></span>' +
              '<span class="nm" data-pick="' + v23Esc(d.id) + '">' + v23Esc(d.name) + '</span>' +
              '<span class="v23-dev-acts">' +
                '<button class="v23-btn" data-act="toggle" data-id="' + v23Esc(d.id) + '">' +
                  v23Esc(v23T(d.status === 'disabled' ? 'dev_enable' : 'dev_disable')) + '</button>' +
                '<button class="v23-btn" data-act="driver" data-id="' + v23Esc(d.id) + '">' + v23Esc(v23T('dev_update')) + '</button>' +
                '<button class="v23-btn danger" data-act="del" data-id="' + v23Esc(d.id) + '">' + v23Esc(v23T('dev_uninstall')) + '</button>' +
              '</span></div>';
          }).join('') + '</div>' : '') +
          '</div>';
      }).join('');
      body.innerHTML =
        '<div class="v23-head"><h3>' + v23Esc(v23T('dev_desc')) + '</h3>' +
          '<button class="v23-btn primary" id="v23DevScan">' + v23Esc(v23T('dev_scan')) + '</button></div>' +
        '<div class="v23-dev-tree">' + (cats || '<div class="v23-empty">' + v23Esc(v23T('dev_empty')) + '</div>') + '</div>' +
        detailHtml();

      body.querySelector('#v23DevScan').addEventListener('click', function () {
        var pick = v23DevPool[Math.floor(Math.random() * v23DevPool.length)];
        devices.push({ id: 'd' + Date.now(), cat: pick.cat, name: pick.name, status: 'ok', driver: pick.driver, date: v23Now().slice(0, 10) });
        expanded[pick.cat] = true;
        persist(); render(); toast(v23T('dev_scanned'));
      });
      body.querySelectorAll('[data-cat]').forEach(function (b) {
        b.addEventListener('click', function () {
          var c = b.dataset.cat; expanded[c] = !expanded[c]; render();
        });
      });
      body.querySelectorAll('[data-pick]').forEach(function (b) {
        b.addEventListener('click', function () { selected = b.dataset.pick; render(); });
      });
      body.querySelectorAll('[data-act]').forEach(function (b) {
        b.addEventListener('click', function () {
          var id = b.dataset.id;
          var d = devices.filter(function (x) { return x.id === id; })[0];
          if (!d) return;
          if (b.dataset.act === 'toggle') {
            d.status = d.status === 'disabled' ? 'ok' : 'disabled';
            toast(v23T(d.status === 'disabled' ? 'dev_disabled_msg' : 'dev_enabled'));
          } else if (b.dataset.act === 'driver') {
            d.date = v23Now().slice(0, 10); toast(v23T('dev_updated'));
          } else if (b.dataset.act === 'del') {
            devices = devices.filter(function (x) { return x.id !== id; });
            selected = null; toast(v23T('dev_removed'));
          }
          persist(); render();
        });
      });
    }
    render();
  }

  /* ---------- 磁盘管理 ---------- */
  function v23DiskSeed() {
    return [
      { id: 'disk0', name: 'Disk 0', size: 512, style: 'GPT', status: 'online', parts: [
        { id: 'p1', kind: 'vol', letter: 'C:', label: 'System', size: 180, used: 96, fs: 'NTFS' },
        { id: 'p2', kind: 'vol', letter: 'D:', label: 'Data', size: 240, used: 58, fs: 'NTFS' },
        { id: 'p3', kind: 'free', size: 92 }
      ] },
      { id: 'disk1', name: 'Disk 1', size: 256, style: 'MBR', status: 'online', parts: [
        { id: 'p4', kind: 'vol', letter: 'E:', label: 'Backup', size: 128, used: 40, fs: 'NTFS' },
        { id: 'p5', kind: 'free', size: 128 }
      ] }
    ];
  }
  function v23DiskFind(disks, partId) {
    for (var i = 0; i < disks.length; i++) {
      for (var j = 0; j < disks[i].parts.length; j++) {
        if (disks[i].parts[j].id === partId) return { disk: disks[i], part: disks[i].parts[j] };
      }
    }
    return null;
  }
  function v23RenderDisk(body) {
    body.className = 'v23-wrap';
    var disks = v23Load(V23_DISK_KEY, null) || v23DiskSeed();
    var selected = null, wizard = null;
    function persist() { v23Save(V23_DISK_KEY, disks); }
    function segLabel(p) {
      if (p.kind === 'free') return v23T('disk_unallocated') + ' · ' + p.size + ' GB';
      return p.letter + ' · ' + p.size + ' GB';
    }
    function panelHtml() {
      if (!selected) return '<div class="v23-empty">' + v23Esc(v23T('disk_desc')) + '</div>';
      var found = v23DiskFind(disks, selected);
      if (!found) return '';
      var p = found.part;
      if (p.kind === 'free') {
        return '<div class="v23-disk-panel"><b>' + v23Esc(v23T('disk_unallocated')) + ' · ' + p.size + ' GB</b>' +
          '<button class="v23-btn primary" id="v23DkNew">' + v23Esc(v23T('disk_new')) + '</button></div>' +
          (wizard === 'new' ? '<div class="v23-form">' +
            '<label>' + v23Esc(v23T('disk_size')) + ' (GB)<input class="inp" id="v23DkSize" type="number" min="1" max="' + p.size + '" value="' + p.size + '"></label>' +
            '<label>' + v23Esc(v23T('disk_letter')) + '<select class="inp" id="v23DkLetter">' +
              'F:;G:;H:;I:;J:;K:'.split(';').map(function (x) { return '<option>' + x + '</option>'; }).join('') +
            '</select></label>' +
            '<div class="v23-form-acts"><button class="v23-btn primary" id="v23DkCreate">' + v23Esc(v23T('disk_create')) + '</button>' +
            '<button class="v23-btn" id="v23DkCancel">' + v23Esc(v23T('disk_cancel')) + '</button></div></div>' : '');
      }
      var usedPct = Math.round(p.used / p.size * 100);
      return '<div class="v23-disk-panel"><b>' + v23Esc(p.letter) + ' · ' + p.label + '</b>' +
        '<span class="v23-disk-info">' + v23Esc(v23T('disk_size')) + ': ' + p.size + ' GB · ' +
        v23Esc(v23T('disk_used')) + ': ' + p.used + ' GB (' + usedPct + '%) · ' +
        v23Esc(v23T('disk_free')) + ': ' + (p.size - p.used) + ' GB</span>' +
        '<span class="v23-badge">' + v23Esc(p.fs) + '</span></div>' +
        '<div class="v23-disk-actions">' +
          '<button class="v23-btn" data-act="format">' + v23Esc(v23T('disk_format')) + '</button>' +
          '<button class="v23-btn" data-act="shrink">' + v23Esc(v23T('disk_shrink')) + '</button>' +
          '<button class="v23-btn" data-act="letter">' + v23Esc(v23T('disk_letter')) + '</button>' +
        '</div>' +
        (wizard === 'format' ? '<div class="v23-form">' +
          '<label>' + v23Esc(v23T('reg_type')) + '<select class="inp" id="v23DkFs"><option>NTFS</option><option>FAT32</option><option>exFAT</option></select></label>' +
          '<div class="v23-form-acts"><button class="v23-btn primary" id="v23DkFormat">' + v23Esc(v23T('disk_format')) + '</button>' +
          '<button class="v23-btn" id="v23DkCancel">' + v23Esc(v23T('disk_cancel')) + '</button></div></div>' : '') +
        (wizard === 'shrink' ? '<div class="v23-form">' +
          '<label>' + v23Esc(v23T('disk_size')) + ' (GB)<input class="inp" id="v23DkShrink" type="number" min="1" max="' + Math.max(1, p.size - 1) + '" value="' + Math.min(20, Math.max(1, p.size - 1)) + '"></label>' +
          '<div class="v23-form-acts"><button class="v23-btn primary" id="v23DkShrinkGo">' + v23Esc(v23T('disk_shrink')) + '</button>' +
          '<button class="v23-btn" id="v23DkCancel">' + v23Esc(v23T('disk_cancel')) + '</button></div></div>' : '') +
        (wizard === 'letter' ? '<div class="v23-form">' +
          '<label>' + v23Esc(v23T('disk_letter')) + '<select class="inp" id="v23DkNewLetter">' +
            'C:;D:;E:;F:;G:;H:;I:;J:;K:'.split(';').map(function (x) {
              return '<option' + (x === p.letter ? ' selected' : '') + '>' + x + '</option>';
            }).join('') + '</select></label>' +
          '<div class="v23-form-acts"><button class="v23-btn primary" id="v23DkLetterGo">' + v23Esc(v23T('disk_save')) + '</button>' +
          '<button class="v23-btn" id="v23DkCancel">' + v23Esc(v23T('disk_cancel')) + '</button></div></div>' : '');
    }
    function render() {
      var lanes = disks.map(function (d) {
        return '<div class="v23-disk">' +
          '<div class="v23-disk-h"><b>' + v23Esc(d.name) + '</b>' +
            '<span class="v23-badge">' + d.size + ' GB · ' + v23Esc(d.style) + '</span>' +
            '<span class="v23-disk-online">' + v23Esc(v23T('disk_online')) + '</span></div>' +
          '<div class="v23-disk-bar">' + d.parts.map(function (p) {
            return '<button class="v23-disk-seg ' + (p.kind === 'free' ? 'free' : '') + (selected === p.id ? ' sel' : '') +
              '" style="flex:' + p.size + '" data-seg="' + v23Esc(p.id) + '">' +
              '<span>' + v23Esc(segLabel(p)) + '</span></button>';
          }).join('') + '</div></div>';
      }).join('');
      body.innerHTML =
        '<div class="v23-head"><h3>' + v23Esc(v23T('disk_desc')) + '</h3>' +
          '<span class="v23-sub">' + v23Esc(v23T('dev_props')) + ' · ' + v23Esc(v23T('disk_basic')) + '</span></div>' +
        lanes + panelHtml();

      body.querySelectorAll('[data-seg]').forEach(function (b) {
        b.addEventListener('click', function () { selected = b.dataset.seg; wizard = null; render(); });
      });
      var newBtn = body.querySelector('#v23DkNew');
      if (newBtn) newBtn.addEventListener('click', function () {
        if (wizard === 'new') { wizard = null; render(); return; }
        wizard = 'new'; render();
      });
      body.querySelectorAll('[data-act]').forEach(function (b) {
        b.addEventListener('click', function () { wizard = wizard === b.dataset.act ? null : b.dataset.act; render(); });
      });
      var cancel = body.querySelector('#v23DkCancel');
      if (cancel) cancel.addEventListener('click', function () { wizard = null; render(); });

      var create = body.querySelector('#v23DkCreate');
      if (create) create.addEventListener('click', function () {
        var f = v23DiskFind(disks, selected); if (!f) return;
        var n = Math.max(1, Math.min(f.part.size, Number(body.querySelector('#v23DkSize').value) || f.part.size));
        var letter = body.querySelector('#v23DkLetter').value;
        var idx = f.disk.parts.indexOf(f.part);
        f.disk.parts.splice(idx, 1,
          { id: 'p' + Date.now(), kind: 'vol', letter: letter, label: 'New Volume', size: n, used: 0, fs: 'NTFS' });
        if (f.part.size > n) f.disk.parts.splice(idx + 1, 0, { id: 'p' + Date.now() + 'f', kind: 'free', size: f.part.size - n });
        selected = null; wizard = null; persist(); render(); toast(v23T('disk_created'));
      });
      var fmt = body.querySelector('#v23DkFormat');
      if (fmt) fmt.addEventListener('click', function () {
        var f = v23DiskFind(disks, selected); if (!f) return;
        f.part.fs = body.querySelector('#v23DkFs').value; f.part.used = 0;
        wizard = null; persist(); render(); toast(v23T('disk_formatted'));
      });
      var shrink = body.querySelector('#v23DkShrinkGo');
      if (shrink) shrink.addEventListener('click', function () {
        var f = v23DiskFind(disks, selected); if (!f) return;
        var n = Math.max(1, Math.min(f.part.size - 1, Number(body.querySelector('#v23DkShrink').value) || 1));
        f.part.size -= n; f.part.used = Math.min(f.part.used, f.part.size);
        var idx = f.disk.parts.indexOf(f.part);
        var free = f.disk.parts.filter(function (x) { return x.kind === 'free'; })[0];
        if (free) free.size += n;
        else f.disk.parts.splice(idx + 1, 0, { id: 'p' + Date.now() + 'f', kind: 'free', size: n });
        wizard = null; persist(); render(); toast(v23T('disk_shrunk'));
      });
      var letterGo = body.querySelector('#v23DkLetterGo');
      if (letterGo) letterGo.addEventListener('click', function () {
        var f = v23DiskFind(disks, selected); if (!f) return;
        f.part.letter = body.querySelector('#v23DkNewLetter').value;
        wizard = null; persist(); render(); toast(v23T('disk_letter_changed'));
      });
    }
    render();
  }

  /* ---------- 注册表编辑器 ---------- */
  function v23RegSeed() {
    return {
      'HKEY_CLASSES_ROOT': {
        '.txt': { _v: [{ n: '(默认)', t: 'REG_SZ', d: 'txtfile' }] },
        'txtfile': { 'shell': { 'open': { _v: [{ n: '(默认)', t: 'REG_SZ', d: 'notepad.exe %1' }] } } }
      },
      'HKEY_CURRENT_USER': {
        'Control Panel': { 'Desktop': { _v: [{ n: 'Wallpaper', t: 'REG_SZ', d: 'C:\\Windows\\Web\\Wallpaper\\theme1.jpg' }] } },
        'Software': {
          'Microsoft': { 'Windows': { 'CurrentVersion': { _v: [
            { n: 'ProductName', t: 'REG_SZ', d: 'Windows 11 Pro' },
            { n: 'CurrentBuild', t: 'REG_SZ', d: '26100' }
          ] } } },
          'Windows11Sim': { _v: [
            { n: 'Version', t: 'REG_SZ', d: '23.0.0' },
            { n: 'FirstRun', t: 'REG_DWORD', d: '0x00000000' },
            { n: 'Theme', t: 'REG_SZ', d: 'Light' }
          ] }
        }
      },
      'HKEY_LOCAL_MACHINE': {
        'SOFTWARE': { 'Microsoft': { 'Windows NT': { 'CurrentVersion': { _v: [
          { n: 'ProductName', t: 'REG_SZ', d: 'Windows 11' },
          { n: 'CurrentVersion', t: 'REG_SZ', d: '10.0' }
        ] } } } },
        'SYSTEM': { 'CurrentControlSet': { 'Control': { _v: [{ n: 'CurrentUser', t: 'REG_SZ', d: 'SIMULATOR' }] } } }
      },
      'HKEY_USERS': { '.DEFAULT': { 'Software': { _v: [{ n: 'Simulated', t: 'REG_DWORD', d: '0x00000001' }] } } },
      'HKEY_CURRENT_CONFIG': { 'System': { 'Display': { _v: [{ n: 'Resolution', t: 'REG_SZ', d: '1920x1080' }] } } }
    };
  }
  function v23RegNodes(tree, prefix, depth, out) {
    Object.keys(tree).forEach(function (k) {
      if (k === '_v') return;
      var path = prefix ? prefix + '\\' + k : k;
      out.push({ name: k, path: path, depth: depth, values: tree[k]._v || [], count: Object.keys(tree[k]).filter(function (x) { return x !== '_v'; }).length });
      v23RegNodes(tree[k], path, depth + 1, out);
    });
  }
  function v23RegFind(tree, path) {
    var parts = String(path).split('\\');
    var node = tree;
    for (var i = 0; i < parts.length; i++) {
      if (!node || node[parts[i]] == null) return null;
      node = node[parts[i]];
    }
    return node;
  }
  function v23RenderReg(body) {
    body.className = 'v23-wrap';
    var tree = v23Load(V23_REG_KEY, null) || v23RegSeed();
    var nodes = [];
    v23RegNodes(tree, '', 0, nodes);
    var expanded = {};
    nodes.forEach(function (n) { if (n.depth < 2) expanded[n.path] = true; });
    var selected = 'HKEY_CURRENT_USER\\Software\\Windows11Sim';
    if (!v23RegFind(tree, selected)) selected = 'HKEY_CLASSES_ROOT';
    var search = '';
    var formOpen = false;
    var editing = null;
    function persist() { v23Save(V23_REG_KEY, tree); }
    function currentNode() { return v23RegFind(tree, selected); }
    function render() {
      var shown = search
        ? nodes.filter(function (n) { return n.path.toLowerCase().indexOf(search.toLowerCase()) >= 0; })
        : nodes.filter(function (n) {
            if (n.depth === 0) return true;
            var p = n.path.split('\\').slice(0, -1).join('\\');
            return expanded[p];
          });
      var treeHtml = shown.map(function (n) {
        var hasKids = nodes.some(function (x) { return x.path.indexOf(n.path + '\\') === 0; });
        return '<button class="v23-reg-node' + (selected === n.path ? ' sel' : '') +
          '" style="padding-left:' + (8 + n.depth * 14) + 'px" data-path="' + v23Esc(n.path) + '">' +
          '<span class="arw">' + (hasKids ? (expanded[n.path] ? '▾' : '▸') : '') + '</span>' +
          '<span class="ico">' + (n.depth === 0 ? '▣' : '▤') + '</span>' + v23Esc(n.name) + '</button>';
      }).join('');
      var node = currentNode();
      var values = node && node._v ? node._v : [];
      var valueHtml = values.length ? values.map(function (v, i) {
        return '<div class="v23-reg-vrow">' +
          '<span class="vn">' + v23Esc(v.n) + '</span>' +
          '<span class="vt">' + v23Esc(v.t) + '</span>' +
          '<span class="vd">' + v23Esc(v.d) + '</span>' +
          '<span class="v23-dev-acts">' +
            '<button class="v23-btn" data-edit="' + i + '">' + v23Esc(v23T('reg_edit')) + '</button>' +
            '<button class="v23-btn danger" data-del="' + i + '">' + v23Esc(v23T('reg_delete')) + '</button>' +
          '</span></div>';
      }).join('') : '<div class="v23-empty">' + v23Esc(v23T('reg_empty')) + '</div>';
      body.innerHTML =
        '<div class="v23-head"><h3>' + v23Esc(v23T('reg_desc')) + '</h3>' +
          '<button class="v23-btn primary" id="v23RegAdd">' + v23Esc(v23T('reg_add')) + '</button></div>' +
        '<div class="v23-reg-note">' + v23Esc(v23T('reg_warning')) + '</div>' +
        '<div class="v23-reg">' +
          '<div class="v23-reg-left">' +
            '<input class="inp v23-reg-search" id="v23RegSearch" placeholder="' + v23Esc(v23T('reg_search')) + '" value="' + v23Esc(search) + '">' +
            '<div class="v23-reg-tree">' + treeHtml + '</div>' +
          '</div>' +
          '<div class="v23-reg-right">' +
            '<div class="v23-reg-path">' + v23Esc(selected) + '</div>' +
            '<div class="v23-reg-vhead"><span>' + v23Esc(v23T('reg_name')) + '</span><span>' + v23Esc(v23T('reg_type')) + '</span><span>' + v23Esc(v23T('reg_data')) + '</span><span></span></div>' +
            '<div class="v23-reg-values">' + valueHtml + '</div>' +
            (formOpen ? '<div class="v23-form v23-reg-form">' +
              '<label>' + v23Esc(v23T('reg_name')) + '<input class="inp" id="v23RegName" type="text"></label>' +
              '<label>' + v23Esc(v23T('reg_type')) + '<select class="inp" id="v23RegType"><option value="REG_SZ">REG_SZ</option><option value="REG_DWORD">REG_DWORD</option></select></label>' +
              '<label>' + v23Esc(v23T('reg_data')) + '<input class="inp" id="v23RegData" type="text"></label>' +
              '<div class="v23-form-acts"><button class="v23-btn primary" id="v23RegSave">' + v23Esc(v23T('reg_save')) + '</button>' +
              '<button class="v23-btn" id="v23RegFormCancel">' + v23Esc(v23T('disk_cancel')) + '</button></div></div>' : '') +
            (editing !== null && values[editing] ? '<div class="v23-form v23-reg-form">' +
              '<label>' + v23Esc(values[editing].n) + ' · ' + v23Esc(v23T('reg_data')) +
                '<input class="inp" id="v23RegEditData" type="text" value="' + v23Esc(values[editing].d) + '"></label>' +
              '<div class="v23-form-acts"><button class="v23-btn primary" id="v23RegEditSave">' + v23Esc(v23T('reg_save')) + '</button>' +
              '<button class="v23-btn" id="v23RegEditCancel">' + v23Esc(v23T('disk_cancel')) + '</button></div></div>' : '') +
          '</div>' +
        '</div>';

      var si = body.querySelector('#v23RegSearch');
      si.addEventListener('input', function () {
        search = si.value;
        render();
        var again = body.querySelector('#v23RegSearch');
        if (again) { again.focus(); again.setSelectionRange(search.length, search.length); }
      });
      body.querySelectorAll('[data-path]').forEach(function (b) {
        b.addEventListener('click', function () {
          var p = b.dataset.path;
          if (expanded[p]) expanded[p] = false; else expanded[p] = true;
          selected = p; formOpen = false; editing = null; render();
        });
      });
      body.querySelector('#v23RegAdd').addEventListener('click', function () { formOpen = !formOpen; editing = null; render(); });
      var cancel = body.querySelector('#v23RegFormCancel');
      if (cancel) cancel.addEventListener('click', function () { formOpen = false; render(); });
      var editCancel = body.querySelector('#v23RegEditCancel');
      if (editCancel) editCancel.addEventListener('click', function () { editing = null; render(); });
      var editSave = body.querySelector('#v23RegEditSave');
      if (editSave) editSave.addEventListener('click', function () {
        var nd = currentNode(); if (!nd || !nd._v || !nd._v[editing]) return;
        nd._v[editing].d = body.querySelector('#v23RegEditData').value;
        editing = null; persist(); render(); toast(v23T('reg_updated'));
      });
      var save = body.querySelector('#v23RegSave');
      if (save) save.addEventListener('click', function () {
        var n = body.querySelector('#v23RegName').value.trim() || 'NewValue';
        var t = body.querySelector('#v23RegType').value;
        var d = body.querySelector('#v23RegData').value.trim() || (t === 'REG_DWORD' ? '0x00000000' : '');
        var nd = currentNode(); if (!nd) return;
        if (!nd._v) nd._v = [];
        nd._v.push({ n: n, t: t, d: d });
        formOpen = false; persist(); render(); toast(v23T('reg_added'));
      });
      body.querySelectorAll('[data-del]').forEach(function (b) {
        b.addEventListener('click', function () {
          var nd = currentNode(); if (!nd || !nd._v) return;
          nd._v.splice(Number(b.dataset.del), 1);
          editing = null; persist(); render(); toast(v23T('reg_deleted'));
        });
      });
      body.querySelectorAll('[data-edit]').forEach(function (b) {
        b.addEventListener('click', function () {
          var nd = currentNode(); if (!nd || !nd._v) return;
          if (!nd._v[Number(b.dataset.edit)]) return;
          editing = Number(b.dataset.edit); formOpen = false; render();
        });
      });
    }
    render();
  }

  /* ---------- Windows 终端 ---------- */
  var v23TermTabs = null;
  var v23TermActive = 0;
  var v23TermHist = [];
  var v23TermHistIdx = 0;
  function v23TermInit() {
    v23TermTabs = [{
      id: 1, shell: 'ps', path: 'C:\\Users\\Simulator',
      lines: [{ t: v23T('term_welcome'), c: 'muted' }]
    }];
    v23TermActive = 0;
  }
  function v23TermPrompt(tab) { return tab.shell === 'ps' ? 'PS ' + tab.path + '>' : tab.path + '>'; }
  function v23TermNewTab(shell) {
    var t = { id: Date.now() + Math.floor(Math.random() * 99), shell: shell, path: 'C:\\Users\\Simulator', lines: [{ t: v23T('term_welcome'), c: 'muted' }] };
    v23TermTabs.push(t); v23TermActive = v23TermTabs.length - 1;
  }
  function v23TermRun(cmd) {
    var tab = v23TermTabs[v23TermActive]; if (!tab) return;
    var raw = String(cmd || '').trim();
    tab.lines.push({ t: v23TermPrompt(tab) + ' ' + raw, c: 'cmd' });
    if (!raw) return;
    var parts = raw.split(/\s+/), c = parts[0].toLowerCase(), arg = parts.slice(1).join(' ');
    if (c === 'help') tab.lines.push({ t: v23T('term_help'), c: 'out' });
    else if (c === 'dir' || c === 'ls') {
      ['    Directory: ' + tab.path, '', 'Mode          Length  Name', '----          ------  ----',
       'd-----               Desktop', 'd-----               Documents', 'd-----               Downloads',
       '-a----           1024  notes.txt', '-a----           4096  report.md'].forEach(function (x) { tab.lines.push({ t: x, c: 'out' }); });
    } else if (c === 'cd') {
      if (!arg) tab.lines.push({ t: tab.path, c: 'out' });
      else { tab.path = tab.path.replace(/[^\\]+$/, '') + arg.replace(/^.*[\\\/]/, ''); tab.lines.push({ t: '', c: 'out' }); }
    } else if (c === 'echo') tab.lines.push({ t: arg, c: 'out' });
    else if (c === 'clear' || c === 'cls') tab.lines = [];
    else if (c === 'date') tab.lines.push({ t: new Date().toLocaleDateString(), c: 'out' });
    else if (c === 'time') tab.lines.push({ t: new Date().toLocaleTimeString(), c: 'out' });
    else if (c === 'whoami') tab.lines.push({ t: 'windows11sim\\simulator', c: 'out' });
    else if (c === 'ver') tab.lines.push({ t: 'Microsoft Windows [Version 10.0.26100.2314] · 23.0.0', c: 'out' });
    else if (c === 'ipconfig') {
      ['Windows IP Configuration', '', 'Wireless LAN adapter Wi-Fi:', '   Connection-specific DNS  . . : sim.local',
       '   IPv4 Address. . . . . . . . . . : 192.168.1.42', '   Subnet Mask . . . . . . . . . . : 255.255.255.0',
       '   Default Gateway . . . . . . . . : 192.168.1.1'].forEach(function (x) { tab.lines.push({ t: x, c: 'out' }); });
    } else if (c === 'systeminfo') {
      ['Host Name:             WIN11-SIM', 'OS Name:                Microsoft Windows 11 Pro',
       'OS Version:            10.0.26100 N/A Build 26100', 'System Type:           x64-based PC',
       'Total Physical Memory: 16,384 MB', 'Simulator Release:     23.0'].forEach(function (x) { tab.lines.push({ t: x, c: 'out' }); });
    } else if (c === 'color') tab.lines.push({ t: arg || 'color', c: 'out' });
    else if (c === 'exit') {
      if (v23TermTabs.length > 1) { v23TermTabs.splice(v23TermActive, 1); v23TermActive = Math.max(0, v23TermActive - 1); }
      else tab.lines.push({ t: v23T('term_exit'), c: 'muted' });
    } else tab.lines.push({ t: v23T('term_unknown') + ': ' + c, c: 'err' });
  }
  function v23RenderTerm(body) {
    body.className = 'v23-wrap v23-term';
    if (!v23TermTabs) v23TermInit();
    function render() {
      var tab = v23TermTabs[v23TermActive];
      body.innerHTML =
        '<div class="v23-term-bar">' +
          '<div class="v23-term-tabs">' + v23TermTabs.map(function (t, i) {
            return '<div class="v23-term-tab' + (i === v23TermActive ? ' on' : '') + '" data-tab="' + i + '">' +
              '<span>' + v23Esc(t.shell === 'ps' ? v23T('term_ps') : v23T('term_cmd')) + '</span>' +
              '<button data-close="' + i + '" title="' + v23Esc(v23T('term_close')) + '">×</button></div>';
          }).join('') + '</div>' +
          '<button class="v23-btn" id="v23TermNew">+ ' + v23Esc(v23T('term_new')) + '</button>' +
          '<button class="v23-btn" id="v23TermCopy">' + v23Esc(v23T('term_copy')) + '</button>' +
        '</div>' +
        '<div class="v23-term-screen">' + (tab ? tab.lines.map(function (l) {
          return '<div class="v23-term-line ' + l.c + '">' + v23Esc(l.t) + '</div>';
        }).join('') : '') + '</div>' +
        '<div class="v23-term-input-row"><span>' + v23Esc(tab ? v23TermPrompt(tab) : '>') + '</span>' +
          '<input id="v23TermInput" autocomplete="off" spellcheck="false" placeholder="' + v23Esc(v23T('term_hint')) + '"></div>';
      var screen = body.querySelector('.v23-term-screen');
      if (screen) screen.scrollTop = screen.scrollHeight;

      body.querySelectorAll('[data-tab]').forEach(function (b) {
        b.addEventListener('click', function () { v23TermActive = Number(b.dataset.tab); render(); });
      });
      body.querySelectorAll('[data-close]').forEach(function (b) {
        b.addEventListener('click', function (e) {
          e.stopPropagation();
          var i = Number(b.dataset.close);
          v23TermTabs.splice(i, 1);
          if (!v23TermTabs.length) v23TermNewTab('ps');
          v23TermActive = Math.min(v23TermActive, v23TermTabs.length - 1);
          render();
        });
      });
      body.querySelector('#v23TermNew').addEventListener('click', function () {
        v23TermNewTab(v23TermTabs.length % 2 ? 'cmd' : 'ps'); render();
      });
      body.querySelector('#v23TermCopy').addEventListener('click', function () {
        var text = tab ? tab.lines.map(function (l) { return l.t; }).join('\n') : '';
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text);
          else {
            var ta = document.createElement('textarea'); ta.value = text; document.body.appendChild(ta);
            ta.select(); document.execCommand('copy'); document.body.removeChild(ta);
          }
          toast(v23T('term_copied'));
        } catch (e) {}
      });
      var input = body.querySelector('#v23TermInput');
      input.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') {
          var cmd = input.value;
          v23TermHist.push(cmd); v23TermHistIdx = v23TermHist.length;
          v23TermRun(cmd); render();
          var next = body.querySelector('#v23TermInput'); if (next) next.focus();
        } else if (e.key === 'ArrowUp') {
          if (v23TermHistIdx > 0) { v23TermHistIdx--; input.value = v23TermHist[v23TermHistIdx] || ''; }
          e.preventDefault();
        } else if (e.key === 'ArrowDown') {
          if (v23TermHistIdx < v23TermHist.length - 1) { v23TermHistIdx++; input.value = v23TermHist[v23TermHistIdx] || ''; }
          else { v23TermHistIdx = v23TermHist.length; input.value = ''; }
          e.preventDefault();
        }
      });
    }
    render();
  }

  /* ---------- 服务 ---------- */
  function v23SvcSeed() {
    return [
      { id: 's1', name: 'AudioSrv', display: 'Windows Audio', status: 'running', startup: 'auto', path: 'C:\\Windows\\System32\\svchost.exe -k LocalServiceNetworkRestricted', deps: 'RpcSs, AudioEndpointBuilder' },
      { id: 's2', name: 'BITS', display: 'Background Intelligent Transfer Service', status: 'running', startup: 'manual', path: 'C:\\Windows\\System32\\svchost.exe -k netsvcs', deps: 'RpcSs' },
      { id: 's3', name: 'Dhcp', display: 'DHCP Client', status: 'running', startup: 'auto', path: 'C:\\Windows\\System32\\svchost.exe -k LocalServiceNetworkRestricted', deps: 'Tdx' },
      { id: 's4', name: 'Dnscache', display: 'DNS Client', status: 'running', startup: 'auto', path: 'C:\\Windows\\System32\\svchost.exe -k NetworkService', deps: 'Tdx' },
      { id: 's5', name: 'EventLog', display: 'Windows Event Log', status: 'running', startup: 'auto', path: 'C:\\Windows\\System32\\svchost.exe -k LocalServiceNetworkRestricted', deps: 'RpcSs' },
      { id: 's6', name: 'Fax', display: 'Fax', status: 'stopped', startup: 'disabled', path: 'C:\\Windows\\System32\\fxssvc.exe', deps: 'RpcSs, Spooler' },
      { id: 's7', name: 'Spooler', display: 'Print Spooler', status: 'stopped', startup: 'manual', path: 'C:\\Windows\\System32\\spoolsv.exe', deps: 'RpcSs' },
      { id: 's8', name: 'Schedule', display: 'Task Scheduler', status: 'running', startup: 'auto', path: 'C:\\Windows\\System32\\svchost.exe -k netsvcs', deps: 'RpcSs' },
      { id: 's9', name: 'Themes', display: 'Themes', status: 'running', startup: 'auto', path: 'C:\\Windows\\System32\\svchost.exe -k netsvcs', deps: 'RpcSs' },
      { id: 's10', name: 'WinDefend', display: 'Windows Security Service', status: 'running', startup: 'auto', path: 'C:\\Windows\\System32\\MsMpEng.exe', deps: 'RpcSs' },
      { id: 's11', name: 'WSearch', display: 'Windows Search', status: 'paused', startup: 'auto', path: 'C:\\Windows\\System32\\SearchIndexer.exe', deps: 'RpcSs' },
      { id: 's12', name: 'W32Time', display: 'Windows Time', status: 'stopped', startup: 'manual', path: 'C:\\Windows\\System32\\svchost.exe -k LocalService', deps: 'RpcSs' }
    ];
  }
  function v23SvcStatus(s) {
    return s === 'running' ? v23T('svc_running') : s === 'paused' ? v23T('svc_paused') : v23T('svc_stopped');
  }
  function v23SvcStartup(s) {
    return s === 'auto' ? v23T('svc_auto') : s === 'manual' ? v23T('svc_manual') : v23T('svc_disabled');
  }
  function v23RenderServices(body) {
    body.className = 'v23-wrap';
    var services = v23Load(V23_SVC_KEY, null) || v23SvcSeed();
    var filter = 'all', selected = null;
    function persist() { v23Save(V23_SVC_KEY, services); }
    function detailHtml() {
      var s = services.filter(function (x) { return x.id === selected; })[0];
      if (!s) return '';
      return '<div class="v23-detail">' +
        '<div class="v23-detail-title">' + v23Esc(s.display) + ' <span class="v23-badge">' + v23Esc(s.name) + '</span></div>' +
        '<div class="v23-detail-row"><span>' + v23Esc(v23T('svc_status')) + '</span><b>' + v23Esc(v23SvcStatus(s.status)) + '</b></div>' +
        '<div class="v23-detail-row"><span>' + v23Esc(v23T('svc_startup')) + '</span><b>' + v23Esc(v23SvcStartup(s.startup)) + '</b></div>' +
        '<div class="v23-detail-row"><span>' + v23Esc(v23T('svc_path')) + '</span><b>' + v23Esc(s.path) + '</b></div>' +
        '<div class="v23-detail-row"><span>' + v23Esc(v23T('svc_depend')) + '</span><b>' + v23Esc(s.deps) + '</b></div>' +
        '</div>';
    }
    function render() {
      var list = services.filter(function (s) { return filter === 'all' || s.status === filter; });
      body.innerHTML =
        '<div class="v23-head"><h3>' + v23Esc(v23T('svc_desc')) + '</h3>' +
          '<div class="v23-ev-filters">' + ['all', 'running', 'stopped'].map(function (f) {
            return '<button data-f="' + f + '" class="' + (filter === f ? 'on' : '') + '">' +
              v23Esc(f === 'all' ? v23T('svc_filter_all') : f === 'running' ? v23T('svc_running') : v23T('svc_stopped')) + '</button>';
          }).join('') + '</div></div>' +
        '<div class="v23-list">' + (list.length ? list.map(function (s) {
          return '<div class="v23-row' + (selected === s.id ? ' sel' : '') + '" data-id="' + v23Esc(s.id) + '">' +
            '<span class="v23-dev-dot ' + (s.status === 'running' ? 'ok' : s.status === 'paused' ? 'error' : 'disabled') + '"></span>' +
            '<span class="meta"><b>' + v23Esc(s.display) + '</b><span>' + v23Esc(s.name) + ' · ' + v23Esc(v23SvcStatus(s.status)) + '</span></span>' +
            '<span class="v23-badge ' + (s.startup === 'auto' ? '' : 'gray') + '">' + v23Esc(v23SvcStartup(s.startup)) + '</span>' +
            '<span class="v23-actions">' +
              '<button class="v23-btn" data-act="toggle" data-id="' + v23Esc(s.id) + '">' +
                v23Esc(v23T(s.status === 'running' ? 'svc_stop' : 'svc_start')) + '</button>' +
              '<button class="v23-btn" data-act="restart" data-id="' + v23Esc(s.id) + '">' + v23Esc(v23T('svc_restart')) + '</button>' +
              '<button class="v23-btn" data-act="props" data-id="' + v23Esc(s.id) + '">' + v23Esc(v23T('svc_props')) + '</button>' +
            '</span></div>';
        }).join('') : '<div class="v23-empty">' + v23Esc(v23T('svc_empty')) + '</div>') + '</div>' +
        detailHtml();

      body.querySelectorAll('[data-f]').forEach(function (b) {
        b.addEventListener('click', function () { filter = b.dataset.f; render(); });
      });
      body.querySelectorAll('[data-row], .v23-row[data-id]').forEach(function (row) {
        row.addEventListener('click', function (e) {
          if (e.target.closest('[data-act]')) return;
          selected = row.dataset.id; render();
        });
      });
      body.querySelectorAll('[data-act]').forEach(function (b) {
        b.addEventListener('click', function () {
          var s = services.filter(function (x) { return x.id === b.dataset.id; })[0];
          if (!s) return;
          selected = s.id;
          if (b.dataset.act === 'toggle') {
            s.status = s.status === 'running' ? 'stopped' : 'running';
            toast(v23T(s.status === 'running' ? 'svc_started_msg' : 'svc_stopped_msg'));
          } else if (b.dataset.act === 'restart') {
            s.status = 'running'; toast(v23T('svc_restarted_msg'));
          }
          persist(); render();
        });
      });
    }
    render();
  }

  /* v23：窗口标题与图标 */
  var v23TitleOld = AppWindows._defaultTitle;
  AppWindows._defaultTitle = function (type) {
    var map = {
      devmgr: _t('app_devmgr'), diskmgmt: _t('app_diskmgmt'), regedit: _t('app_regedit'),
      wt: _t('app_wt'), services: _t('app_services')
    };
    return map[type] || v23TitleOld.call(this, type);
  };
  var v23IconOld = AppWindows._defaultIcon;
  AppWindows._defaultIcon = function (type) {
    if (type === 'devmgr')
      return '<svg viewBox="0 0 16 16"><rect x="4.5" y="4.5" width="7" height="7" rx="1" fill="none" stroke="#0067c0" stroke-width="1.1"/><rect x="6.4" y="6.4" width="3.2" height="3.2" fill="#0067c0"/><path d="M6.4 2v2.4M9.6 2v2.4M6.4 9.6V12M9.6 9.6V12M2 6.4h2.4M2 9.6h2.4M9.6 6.4H12M9.6 9.6H12" stroke="#0067c0" stroke-width="1"/></svg>';
    if (type === 'diskmgmt')
      return '<svg viewBox="0 0 16 16"><rect x="2" y="3.5" width="12" height="9" rx="1.5" fill="none" stroke="#0f7b6c" stroke-width="1.1"/><path d="M5 3.5v9M9.5 3.5v9" stroke="#0f7b6c" stroke-width="1"/><path d="M2.8 12.2h2M6 12.2h3" stroke="#8b98aa" stroke-width="1"/></svg>';
    if (type === 'regedit')
      return '<svg viewBox="0 0 16 16"><rect x="2" y="2.5" width="5" height="3" rx=".7" fill="#5c2d91"/><rect x="9" y="2.5" width="5" height="3" rx=".7" fill="#5c2d91"/><rect x="5.5" y="10.5" width="5" height="3" rx=".7" fill="#5c2d91"/><path d="M4.5 5.5v2.5h7V5.5M7 8v2.5" fill="none" stroke="#5c2d91" stroke-width="1"/></svg>';
    if (type === 'wt')
      return '<svg viewBox="0 0 16 16"><rect x="1" y="1" width="14" height="14" rx="1.6" fill="#0c0c0c"/><path d="M3.5 5.2l3 2.6-3 2.6M7.6 10.6h4.2" fill="none" stroke="#4ec9b0" stroke-width="1.3" stroke-linecap="round"/></svg>';
    if (type === 'services')
      return '<svg viewBox="0 0 16 16"><rect x="2.5" y="2.5" width="11" height="11" rx="1.4" fill="none" stroke="#2b88d8" stroke-width="1.1"/><path d="M5 5.5h6M5 8h6M5 10.5h4" stroke="#2b88d8" stroke-width="1" stroke-linecap="round"/></svg>';
    return v23IconOld.call(this, type);
  };
