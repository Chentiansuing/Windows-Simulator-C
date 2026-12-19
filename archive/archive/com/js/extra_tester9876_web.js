  /* ============================================================
     Windows Simulator Tester 26330.9876 — Phone Link Final Edition
     USB / ADB phone discovery, whitelisted on-device file reading and a
     clearly-labelled simulated charging desk. All device access goes
     through the localhost bridge; no arbitrary shell arguments are sent.
     ============================================================ */
  var VTESTER9876 = {
    version: '36.0.26330.9876',
    release: 'Phone Link Final Edition',
    types: ['phonelink9876', 'phonedata9876', 'phonecharge9876', 'superhub9876'],
    key: 'win11_tester9876_state'
  };

  var V9876_GROUPS = {
    link: ['usbScan', 'adbBridge', 'deviceMask'],
    data: ['mediaRead', 'docRead', 'localSave'],
    charge: ['batteryRead', 'chargeSwitch', 'chargeLog']
  };
  var V9876_ORDER = ['link', 'data', 'charge'];
  var V9876_DEFAULT = {};
  V9876_ORDER.forEach(function (g) {
    V9876_GROUPS[g].forEach(function (k) { V9876_DEFAULT[k] = true; });
  });
  var V9876_KEYS = Object.keys(V9876_DEFAULT);

  var V9876_DIRS = [
    ['/sdcard/DCIM/', 'v9876_dir_dcim', 'DCIM'],
    ['/sdcard/Download/', 'v9876_dir_download', 'Download'],
    ['/sdcard/Documents/', 'v9876_dir_documents', 'Documents'],
    ['/sdcard/Pictures/', 'v9876_dir_pictures', 'Pictures']
  ];
  var V9876_TEXT_EXT = ['.txt', '.md', '.csv', '.json', '.log', '.xml'];
  var V9876_ARGS = ['phoneScan', 'phoneStatus', 'phoneFiles', 'phoneRead',
                    'phoneCharge', 'chargeProbe', 'dataSync', 'audit9876'];

  function v9876Blank() {
    return {
      flags: {},
      devices: [], selected: '', scans: 0, lastScan: 0,
      files: [], currentDir: '/sdcard/DCIM/',
      read: { path: '', text: '' },
      charge: { on: false, level: 0, status: 'unknown', log: [] },
      audit: { opens: {}, reads: 0, charges: 0, files: 0 }
    };
  }
  var V9876 = { s: v9876Blank(), renderWrapper: false };

  function v9876T(k, fallback, ctx) {
    var v = (typeof _t === 'function' ? _t(k) : '') || k;
    if (fallback && v === k) v = fallback;
    if (ctx && typeof ctx === 'object') {
      Object.keys(ctx).forEach(function (key) {
        v = String(v).split('{' + key + '}').join(String(ctx[key]));
      });
    }
    return v;
  }
  function v9876Esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function v9876Toast(msg) { if (typeof toast === 'function') { try { toast(msg); } catch (e) {} } }
  function v9876Log(msg, kind) { if (typeof t4123Log === 'function') { try { t4123Log(msg, kind || 'ok'); } catch (e) {} } }
  function v9876Flag(k) {
    return Object.prototype.hasOwnProperty.call(V9876.s.flags, k) ? V9876.s.flags[k] === true : V9876_DEFAULT[k] === true;
  }
  function v9876SetFlag(k, on) {
    if (V9876_KEYS.indexOf(k) < 0) return false;
    V9876.s.flags[k] = !!on; v9876Save(); return true;
  }
  function v9876OnCount() { return V9876_KEYS.filter(v9876Flag).length; }
  function v9876Save() { try { localStorage.setItem(VTESTER9876.key, JSON.stringify(V9876.s)); } catch (e) {} }
  function v9876Load() {
    V9876.s = v9876Blank();
    V9876_KEYS.forEach(function (k) { V9876.s.flags[k] = true; });
    try {
      var raw = JSON.parse(localStorage.getItem(VTESTER9876.key) || '{}');
      if (raw && typeof raw === 'object') {
        V9876_KEYS.forEach(function (k) {
          if (raw.flags && typeof raw.flags[k] === 'boolean') V9876.s.flags[k] = raw.flags[k];
        });
        if (Array.isArray(raw.devices)) V9876.s.devices = raw.devices.slice(0, 12);
        if (raw.selected) V9876.s.selected = String(raw.selected);
        if (typeof raw.scans === 'number') V9876.s.scans = raw.scans;
        if (raw.currentDir) V9876.s.currentDir = String(raw.currentDir);
        if (raw.read && typeof raw.read === 'object') {
          V9876.s.read.path = String(raw.read.path || '');
          V9876.s.read.text = String(raw.read.text || '').slice(0, 20000);
        }
        if (raw.charge && typeof raw.charge === 'object') {
          V9876.s.charge.on = !!raw.charge.on;
          V9876.s.charge.level = Number(raw.charge.level) || 0;
          if (Array.isArray(raw.charge.log)) V9876.s.charge.log = raw.charge.log.slice(0, 30);
        }
      }
    } catch (e) {}
  }
  function v9876Note(where) {
    V9876.s.audit.opens[where] = (V9876.s.audit.opens[where] || 0) + 1; v9876Save();
  }
  function v9876Head(title, sub, tag) {
    return '<div class="v9876-head"><div><h2>' + v9876Esc(title) + '</h2><p>' + v9876Esc(sub) +
      '</p></div><span class="v9876-chip">' + v9876Esc(tag || '9876') + '</span></div>';
  }
  function v9876Section(title, inner) {
    return '<section class="v9876-sec"><h3>' + v9876Esc(title) + '</h3>' + inner + '</section>';
  }
  function v9876Btn(id, label, cls) {
    return '<button type="button" id="' + v9876Esc(id) + '" class="btn ' + (cls || '') + '">' + v9876Esc(label) + '</button>';
  }
  function v9876Api(path, data, cb) {
    if (typeof fetch !== 'function') { if (cb) cb({ ok: false, error: 'no fetch' }); return; }
    var opt = data ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) } : {};
    try {
      fetch(path, opt).then(function (r) { return r.json(); })
        .then(function (j) { if (cb) cb(j); })
        .catch(function (e) { if (cb) cb({ ok: false, error: String(e && e.message || e) }); });
    } catch (e) { if (cb) cb({ ok: false, error: String(e && e.message || e) }); }
  }
  function v9876DeviceId(d) { return d && (d.token || d.serial) || ''; }
  function v9876Selected() {
    var d = V9876.s.devices.filter(function (x) { return v9876DeviceId(x) === V9876.s.selected; })[0];
    if (d) return v9876DeviceId(d);
    return V9876.s.devices.length ? v9876DeviceId(V9876.s.devices[0]) : '';
  }
  function v9876SelectedMask() {
    var d = V9876.s.devices.filter(function (x) { return v9876DeviceId(x) === v9876Selected(); })[0];
    return d ? (d.masked || d.serial || '') : '';
  }
  function v9876Bar(level) {
    var n = Math.max(0, Math.min(100, Number(level) || 0));
    return '<div class="v9876-battery"><i style="width:' + n + '%"></i><span>' + n + '%</span></div>';
  }
  function v9876LogCharge(text) {
    V9876.s.charge.log.unshift({ at: Date.now(), text: String(text).slice(0, 160) });
    V9876.s.charge.log = V9876.s.charge.log.slice(0, 30);
  }

  /* ---------------- USB / ADB device discovery ---------------- */
  function v9876Scan(cb) {
    v9876Api('/api/phone/list', null, function (res) {
      if (res && res.ok && Array.isArray(res.devices)) {
        V9876.s.devices = res.devices.slice(0, 12);
        V9876.s.scans++;
        V9876.s.lastScan = Date.now();
        if (!V9876.s.selected || !V9876.s.devices.some(function (d) { return v9876DeviceId(d) === V9876.s.selected; })) {
          V9876.s.selected = V9876.s.devices.length ? v9876DeviceId(V9876.s.devices[0]) : '';
        }
        v9876Save(); v9876Log('9876 scan: ' + V9876.s.devices.length + ' phone(s) via ' + (res.adb ? 'ADB+WMI' : 'WMI'));
      }
      if (cb) cb(res);
    });
  }
  function v9876Status(cb) {
    var serial = v9876Selected();
    if (!serial) { if (cb) cb({ ok: false, error: 'no device' }); return; }
    v9876Api('/api/phone/status', { token: serial }, function (res) {
      if (res && res.ok) {
        V9876.s.charge.level = Number(res.level) || 0;
        V9876.s.charge.status = String(res.status || 'unknown');
        v9876Save();
      }
      if (cb) cb(res);
    });
  }

  /* ---------------- On-device file reading ---------------- */
  function v9876Files(dir, cb) {
    var target = dir || V9876.s.currentDir;
    if (V9876_DIRS.every(function (d) { return d[0] !== target; })) target = V9876.s.currentDir;
    v9876Api('/api/phone/files', { token: v9876Selected(), dir: target }, function (res) {
      if (res && res.ok && Array.isArray(res.items)) {
        V9876.s.currentDir = target;
        V9876.s.files = res.items.slice(0, 80);
        V9876.s.audit.files += res.items.length;
        v9876Save();
      }
      if (cb) cb(res);
    });
  }
  function v9876Read(path, cb) {
    var clean = String(path || '');
    var ext = (clean.toLowerCase().match(/\.[a-z0-9]+$/) || [''])[0];
    if (V9876_TEXT_EXT.indexOf(ext) < 0) {
      if (cb) cb({ ok: false, error: 'unsupported phone file type' });
      return;
    }
    v9876Api('/api/phone/read', { token: v9876Selected(), path: clean }, function (res) {
      if (res && res.ok) {
        V9876.s.read.path = clean;
        V9876.s.read.text = String(res.text || '').slice(0, 20000);
        V9876.s.audit.reads++;
        v9876Save();
      }
      if (cb) cb(res);
    });
  }
  function v9876Charge(on, cb) {
    v9876Api('/api/phone/charge', { token: v9876Selected(), on: !!on }, function (res) {
      if (res && res.ok) {
        V9876.s.charge.on = !!res.on;
        V9876.s.audit.charges++;
        v9876LogCharge(v9876T('v9876_charge_log', 'Charging {state} (simulated)', { state: res.on ? 'ON' : 'OFF' }));
        v9876Save();
      }
      if (cb) cb(res);
    });
  }

  /* ---------------- Views ---------------- */
  function v9876RenderLink(body) {
    body.className = 'v29-app tester9876-app v9876-link';
    var cards = V9876.s.devices.length ? V9876.s.devices.map(function (d) {
      var id = v9876DeviceId(d);
      var on = id === v9876Selected();
      return '<button type="button" class="v9876-device' + (on ? ' on' : '') + '" data-v9876-serial="' + v9876Esc(id) + '">' +
        '<span class="v9876-dot"></span><b>' + v9876Esc(d.name || 'Phone') + '</b>' +
        '<small>' + v9876Esc(d.masked || d.serial || '') + '</small>' +
        '<em>' + v9876Esc(d.via || (d.adb ? 'ADB' : 'USB')) + '</em></button>';
    }).join('') : '<div class="v9876-empty">' + v9876Esc(v9876T('v9876_no_devices', null, 'No phone found. Connect a device and scan again.')) + '</div>';
    body.innerHTML = v9876Head(v9876T('app_phonelink9876', null, 'Phone Link'),
      v9876T('v9876_link_d', null, 'Real USB / ADB discovery through the local bridge.'), 'PHONE') +
      v9876Section(v9876T('v9876_devices', null, 'Connected phones'),
        '<div class="v9876-devices">' + cards + '</div>' +
        '<div class="v9876-actions">' + v9876Btn('v9876ScanBtn', v9876T('v9876_scan', null, 'Scan devices')) +
        v9876Btn('v9876StatusBtn', v9876T('v9876_status', null, 'Read status')) + '</div>' +
        '<div class="v9876-kv"><span>' + v9876Esc(v9876T('v9876_scans', null, 'Scans')) + '</span><b>' + V9876.s.scans + '</b></div>') +
      v9876Section(v9876T('v9876_selected', null, 'Selected device'),
        v9876Bar(V9876.s.charge.level) +
        '<div class="v9876-kv"><span>' + v9876Esc(v9876T('v9876_serial', null, 'Serial')) + '</span><b>' + v9876Esc(v9876SelectedMask() || '-') + '</b></div>' +
        '<div class="v9876-kv"><span>' + v9876Esc(v9876T('v9876_status_label', null, 'Battery status')) + '</span><b>' + v9876Esc(V9876.s.charge.status) + '</b></div>') +
      '<div class="v9876-note">' + v9876Esc(v9876T('v9876_privacy', null, 'Serial numbers are masked in logs; no phone data leaves this machine.')) + '</div>';
    var scan = body.querySelector('#v9876ScanBtn');
    if (scan) scan.onclick = function () {
      v9876Scan(function (res) {
        v9876Toast(res && res.ok ? v9876T('v9876_scan_done', { n: res.devices.length }, 'Found {n} phone(s).') :
          v9876T('v9876_scan_fail', null, 'Bridge unavailable.'));
        v9876RenderLink(body);
      });
    };
    var st = body.querySelector('#v9876StatusBtn');
    if (st) st.onclick = function () {
      v9876Status(function (res) {
        v9876Toast(res && res.ok ? v9876T('v9876_status_done', null, 'Battery status read.') :
          v9876T('v9876_status_fail', null, 'Select a device first.'));
        v9876RenderLink(body);
      });
    };
    Array.prototype.forEach.call(body.querySelectorAll('[data-v9876-serial]'), function (el) {
      el.onclick = function () { V9876.s.selected = el.getAttribute('data-v9876-serial') || ''; v9876Save(); v9876RenderLink(body); };
    });
  }

  function v9876RenderData(body) {
    body.className = 'v29-app tester9876-app v9876-data';
    var dirs = V9876_DIRS.map(function (d) {
      return '<button type="button" class="v9876-dir' + (V9876.s.currentDir === d[0] ? ' on' : '') +
        '" data-v9876-dir="' + d[0] + '">' + v9876Esc(v9876T(d[1], null, d[2])) + '</button>';
    }).join('');
    var rows = V9876.s.files.length ? V9876.s.files.map(function (f) {
      var readable = V9876_TEXT_EXT.indexOf((String(f.name || '').toLowerCase().match(/\.[a-z0-9]+$/) || [''])[0]) >= 0;
      return '<button type="button" class="v9876-file" data-v9876-path="' + v9876Esc(f.path || '') + '"' +
        (readable ? '' : ' disabled') + '><b>' + v9876Esc(f.name) + '</b><small>' +
        v9876Esc(readable ? v9876T('v9876_readable', null, 'readable') : v9876T('v9876_binary', null, 'preview off')) +
        '</small><span>' + (Number(f.size) || 0) + ' B</span></button>';
    }).join('') : '<div class="v9876-empty">' + v9876Esc(v9876T('v9876_no_files', null, 'No files listed yet.')) + '</div>';
    body.innerHTML = v9876Head(v9876T('app_phonedata9876', null, 'Phone Files'),
      v9876T('v9876_data_d', null, 'Read small text files from whitelisted phone folders.'), 'DATA') +
      v9876Section(v9876T('v9876_folders', null, 'Phone folders'), '<div class="v9876-dirs">' + dirs + '</div>') +
      v9876Section(v9876T('v9876_file_list', null, 'Files'), '<div class="v9876-files">' + rows + '</div>') +
      v9876Section(v9876T('v9876_preview', null, 'Text preview'),
        '<div class="v9876-path">' + v9876Esc(V9876.s.read.path || v9876T('v9876_no_read', null, 'Nothing opened yet.')) + '</div>' +
        '<pre class="v9876-readout" id="v9876Readout">' + v9876Esc(V9876.s.read.text || v9876T('v9876_read_ph', null, 'Text will appear here.')) + '</pre>') +
      '<div class="v9876-note">' + v9876Esc(v9876T('v9876_data_note', null, 'Only TXT / MD / CSV / JSON / LOG / XML under /sdcard/ can be read; binaries are listed but never opened.')) + '</div>';
    Array.prototype.forEach.call(body.querySelectorAll('[data-v9876-dir]'), function (el) {
      el.onclick = function () {
        v9876Files(el.getAttribute('data-v9876-dir'), function () { v9876RenderData(body); });
      };
    });
    Array.prototype.forEach.call(body.querySelectorAll('[data-v9876-path]'), function (el) {
      el.onclick = function () {
        v9876Read(el.getAttribute('data-v9876-path'), function (res) {
          v9876Toast(res && res.ok ? v9876T('v9876_read_done', null, 'File read.') :
            v9876T('v9876_read_fail', null, 'This file cannot be read.'));
          v9876RenderData(body);
        });
      };
    });
  }

  function v9876RenderCharge(body) {
    body.className = 'v29-app tester9876-app v9876-charge';
    var logs = V9876.s.charge.log.length ? V9876.s.charge.log.slice(0, 10).map(function (l) {
      return '<div class="v9876-kv"><span>' + new Date(l.at).toLocaleString() + '</span><b>' + v9876Esc(l.text) + '</b></div>';
    }).join('') : '<div class="v9876-empty">' + v9876Esc(v9876T('v9876_no_charge_log', null, 'No charging events yet.')) + '</div>';
    body.innerHTML = v9876Head(v9876T('app_phonecharge9876', null, 'Charging Desk'),
      v9876T('v9876_charge_d', null, 'Battery readout plus a clearly simulated charging switch.'), 'POWER') +
      v9876Section(v9876T('v9876_battery', null, 'Battery'),
        v9876Bar(V9876.s.charge.level) +
        '<div class="v9876-kv"><span>' + v9876Esc(v9876T('v9876_status_label', null, 'Battery status')) + '</span><b>' + v9876Esc(V9876.s.charge.status) + '</b></div>' +
        '<div class="v9876-actions">' + v9876Btn('v9876ChargeOn', v9876T('v9876_charge_on', null, 'Start simulated charging')) +
        v9876Btn('v9876ChargeOff', v9876T('v9876_charge_off', null, 'Stop charging')) +
        v9876Btn('v9876ChargeProbe', v9876T('v9876_status', null, 'Read status')) + '</div>') +
      v9876Section(v9876T('v9876_charge_log', null, 'Charging log'), logs) +
      '<div class="v9876-note">' + v9876Esc(v9876T('v9876_charge_note', null, 'Simulation only: the switch changes simulator state and never alters real USB power delivery.')) + '</div>';
    var on = body.querySelector('#v9876ChargeOn');
    if (on) on.onclick = function () { v9876Charge(true, function () { v9876RenderCharge(body); }); };
    var off = body.querySelector('#v9876ChargeOff');
    if (off) off.onclick = function () { v9876Charge(false, function () { v9876RenderCharge(body); }); };
    var probe = body.querySelector('#v9876ChargeProbe');
    if (probe) probe.onclick = function () {
      v9876Status(function () { v9876RenderCharge(body); });
    };
  }

  function v9876FullAudit() {
    return {
      build: VTESTER9876.version,
      flags: { enabled: v9876OnCount(), total: V9876_KEYS.length },
      devices: V9876.s.devices.length,
      scans: V9876.s.scans,
      files: V9876.s.audit.files,
      reads: V9876.s.audit.reads,
      charges: V9876.s.audit.charges,
      chargeOn: V9876.s.charge.on,
      opens: V9876.s.audit.opens
    };
  }
  function v9876Export() {
    var a = v9876FullAudit();
    v9876Log('9876 audit: devices=' + a.devices + ' scans=' + a.scans + ' reads=' + a.reads + ' charges=' + a.charges);
    v9876Toast(v9876T('v9876_export_done', null, 'Audit exported to the debug log.'));
    return a;
  }
  function v9876RenderHub(body) {
    body.className = 'v29-app tester9876-app v9876-hub';
    var links = [['phonelink9876', 'app_phonelink9876'], ['phonedata9876', 'app_phonedata9876'],
      ['phonecharge9876', 'app_phonecharge9876']];
    var a = v9876FullAudit();
    body.innerHTML = v9876Head(v9876T('app_superhub9876', null, '9876 Hub'),
      v9876T('v9876_hub_d', null, 'Phone Link Final Edition at a glance.'), 'FINAL') +
      '<div class="v9876-links">' + links.map(function (p) {
        return '<button type="button" class="v9876-link" data-v9876-open="' + p[0] + '">' + v9876Esc(v9876T(p[1], null, p[0])) + '</button>';
      }).join('') + '</div>' +
      v9876Section(v9876T('v9876_audit', null, 'Live audit'),
        '<div class="v9876-kv"><span>' + v9876Esc(v9876T('v9876_flags_on', null, 'Flags on')) + '</span><b>' + a.flags.enabled + '/' + a.flags.total + '</b></div>' +
        '<div class="v9876-kv"><span>' + v9876Esc(v9876T('v9876_devices', null, 'Connected phones')) + '</span><b>' + a.devices + '</b></div>' +
        '<div class="v9876-kv"><span>' + v9876Esc(v9876T('v9876_reads', null, 'Files read')) + '</span><b>' + a.reads + '</b></div>' +
        '<div class="v9876-kv"><span>' + v9876Esc(v9876T('v9876_charges', null, 'Charging events')) + '</span><b>' + a.charges + '</b></div>') +
      '<div class="v9876-actions">' + v9876Btn('v9876Export', v9876T('v9876_export', null, 'Export audit')) + '</div>';
    Array.prototype.forEach.call(body.querySelectorAll('[data-v9876-open]'), function (el) {
      el.onclick = function () { if (typeof AppWindows !== 'undefined' && AppWindows.open) AppWindows.open(el.getAttribute('data-v9876-open')); };
    });
    var exp = body.querySelector('#v9876Export');
    if (exp) exp.onclick = v9876Export;
  }

  var V9876_RENDER = {
    phonelink9876: v9876RenderLink, phonedata9876: v9876RenderData,
    phonecharge9876: v9876RenderCharge, superhub9876: v9876RenderHub
  };

  /* ---------------- Non-invasive hooks ---------------- */
  if (typeof AppWindows !== 'undefined' && typeof AppWindows._renderContent === 'function') {
    var v9876ContentOld = AppWindows._renderContent;
    AppWindows._renderContent = function (win, type, opts) {
      var out = v9876ContentOld.apply(this, arguments);
      if (V9876_RENDER[type]) { v9876Note(type); return V9876_RENDER[type](win.querySelector('.win-body'), opts); }
      return out;
    };
    V9876.renderWrapper = true;
  }
  if (typeof V27 !== 'undefined') V27.types = V27.types.concat(VTESTER9876.types);
  if (typeof V231_CATS !== 'undefined') {
    V231_CATS.phonelink9876 = 'system'; V231_CATS.phonedata9876 = 'system';
    V231_CATS.phonecharge9876 = 'system'; V231_CATS.superhub9876 = 'system';
  }
  if (typeof C4_GROUPS !== 'undefined') {
    C4_GROUPS.super9876 = V9876_ARGS.slice();
    if (typeof C4_GROUP_LABEL !== 'undefined') C4_GROUP_LABEL.super9876 = 'c4_g_super9876';
  }
  if (typeof C4_ARGS !== 'undefined') {
    V9876_ARGS.forEach(function (a) { if (C4_ARGS.indexOf(a) < 0) C4_ARGS.push(a); });
  }
  if (typeof t4123RunArg === 'function') {
    var v9876ArgOld = t4123RunArg;
    var V9876_APP_ARGS = {
      phoneScan: 'phonelink9876', phoneStatus: 'phonelink9876',
      phoneFiles: 'phonedata9876', phoneRead: 'phonedata9876',
      phoneCharge: 'phonecharge9876', dataSync: 'superhub9876'
    };
    t4123RunArg = function (cmd, value) {
      var c = String(cmd || '');
      if (V9876_ARGS.indexOf(c) >= 0 && V9876_APP_ARGS[c]) {
        if (typeof AppWindows !== 'undefined' && AppWindows.open) AppWindows.open(V9876_APP_ARGS[c]);
        v9876Log('9876: opened ' + V9876_APP_ARGS[c]);
      }
      if (c === 'phoneScan') v9876Scan(function () {});
      else if (c === 'phoneStatus' || c === 'chargeProbe') v9876Status(function () {});
      else if (c === 'phoneFiles') v9876Files(V9876.s.currentDir, function () {});
      else if (c === 'phoneRead') v9876Read(String(value || V9876.s.read.path || ''), function () {});
      else if (c === 'phoneCharge') v9876Charge(String(value || 'on') !== 'off', function () {});
      else if (c === 'dataSync') v9876Files(V9876.s.currentDir, function () {});
      else if (c === 'audit9876') { var a = v9876FullAudit(); v9876Log('9876 audit: devices=' + a.devices + ' reads=' + a.reads); }
      else return v9876ArgOld.apply(this, arguments);
    };
  }

  /* ---------------- Boot & expose ---------------- */
  v9876Load();
  window.__simulator9876 = {
    version: VTESTER9876.version,
    release: VTESTER9876.release,
    apps: VTESTER9876.types.slice(),
    render: V9876_RENDER,
    flags: { all: V9876_KEYS.slice(), groups: V9876_ORDER.slice(), is: v9876Flag, set: v9876SetFlag, count: v9876OnCount },
    scan: v9876Scan,
    status: v9876Status,
    files: v9876Files,
    read: v9876Read,
    charge: v9876Charge,
    devices: function () { return V9876.s.devices.slice(); },
    select: function (serial) { V9876.s.selected = String(serial || ''); v9876Save(); return V9876.s.selected; },
    extensions: V9876_TEXT_EXT.slice(),
    dirs: V9876_DIRS.map(function (d) { return d[0]; }),
    audit: v9876FullAudit,
    export: v9876Export,
    state: V9876
  };
