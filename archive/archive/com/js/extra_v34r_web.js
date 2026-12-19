  /* ============================================================
     34.0 Release — important apps + enhanced Disk Management
     ============================================================ */
  var V34 = window.V34 || { types: [] };
  V34.version = '34.0.0+1';
  V34.build = '1';

  var V34R = {
    key: 'win11_v34_release',
    types: ['controlcenter', 'performance', 'releasehub'],
    s: { storageSense: false }
  };
  try {
    var _r = JSON.parse(localStorage.getItem(V34R.key) || '{}');
    if (typeof _r.storageSense === 'boolean') V34R.s.storageSense = _r.storageSense;
  } catch (e) {}
  function v34rSave() { try { localStorage.setItem(V34R.key, JSON.stringify(V34R.s)); } catch (e) {} }
  function v34rEsc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  /* ---------- Disk Management ---------- */
  function v34rDiskTotals() {
    var total = 0, free = 0;
    (state.disk || []).forEach(function (p) { total += p.total || 0; free += p.free || 0; });
    return { total: total, free: free, used: Math.max(0, total - free) };
  }
  function v34rHealth(p) {
    if (p.unallocated) return ['', 'v34r-muted'];
    var used = p.total ? (p.total - p.free) / p.total : 0;
    if (used > .88) return [_t('v34r_health_full'), 'v34r-bad'];
    if (used > .65) return [_t('v34r_health_busy'), 'v34r-warn'];
    return [_t('v34r_health_ok'), 'v34r-ok'];
  }
  function v34rRenderDisk(body) {
    if (!body) return;
    var t = v34rDiskTotals();
    var files = Object.keys(state.tempFiles || {}).length;
    var parts = state.disk || [];
    body.className = 'v29-app v34r-disk';
    body.innerHTML =
      '<div class="v29-head"><div><h2>' + v34rEsc(_t('app_diskmgmt')) + '</h2><p>' + v34rEsc(_t('v34r_disk_sub')) + '</p></div>' +
        '<button type="button" class="v34r-btn" data-act="refresh">' + v34rEsc(_t('v34r_refresh')) + '</button></div>' +
      '<div class="v34r-stats">' +
        '<div><span>' + v34rEsc(_t('v34r_capacity')) + '</span><b>' + fmtSize(t.total) + '</b></div>' +
        '<div><span>' + v34rEsc(_t('v34r_used')) + '</span><b>' + fmtSize(t.used) + '</b></div>' +
        '<div><span>' + v34rEsc(_t('v34r_free')) + '</span><b>' + fmtSize(t.free) + '</b></div>' +
        '<div><span>' + v34rEsc(_t('v34r_files')) + '</span><b>' + files + '</b></div>' +
      '</div>' +
      '<div class="v34r-map">' + parts.map(function (p) {
        var w = t.total ? Math.max(1.5, (p.total / t.total) * 100) : 0;
        return '<span class="' + (p.unallocated ? 'unalloc' : '') + '" style="width:' + w + '%" title="' + v34rEsc(diskName(p)) + '"></span>';
      }).join('') + '</div>' +
      '<div class="v34r-legend">' + parts.map(function (p, i) {
        return '<span><i class="' + (p.unallocated ? 'unalloc' : '') + '"></i>' + v34rEsc(p.unallocated ? _t('disk_drive_unalloc') : _t('disk_drive_part', { n: i + 1 })) + '</span>';
      }).join('') + '</div>' +
      '<div class="v34r-table">' + parts.map(function (p, i) {
        var h = v34rHealth(p);
        return '<div class="v34r-disk-row" data-id="' + p.id + '">' +
          '<b>' + v34rEsc(p.unallocated ? _t('disk_drive_unalloc') : _t('disk_drive_part', { n: i + 1 })) + '</b>' +
          '<span>' + v34rEsc(p.unallocated ? '—' : diskName(p)) + '</span>' +
          '<span>' + fmtSize(p.total) + '</span>' +
          '<span>' + fmtSize(p.free) + '</span>' +
          '<span class="' + h[1] + '">' + v34rEsc(h[0] || (p.unallocated ? _t('disk_info_unalloc') : '')) + '</span>' +
          '<div class="v34r-ops">' +
            (p.unallocated
              ? '<button data-act="new">' + v34rEsc(_t('v34r_new_volume')) + '</button>'
              : '<button data-act="format">' + v34rEsc(_t('v34r_format')) + '</button>' +
                '<button data-act="shrink">' + v34rEsc(_t('v34r_shrink')) + '</button>' +
                '<button data-act="extend">' + v34rEsc(_t('v34r_extend')) + '</button>' +
                '<button data-act="delete" class="danger">' + v34rEsc(_t('v34r_delete')) + '</button>') +
          '</div></div>';
      }).join('') + '</div>';

    body.onclick = function (e) {
      var btn = e.target.closest('[data-act]');
      if (!btn) return;
      var row = btn.closest('[data-id]');
      var p = row && (state.disk || []).filter(function (x) { return x.id === row.dataset.id; })[0];
      var act = btn.dataset.act;
      if (act === 'refresh') { renderDisk(); }
      else if (p && act === 'format') { p.free = p.total; renderDisk(); }
      else if (p && act === 'shrink') {
        var take = Math.min(5, Math.max(0, p.free - .1));
        if (take > 0) { p.total -= take; p.free -= take; addUnallocated(take); }
        renderDisk();
      } else if (p && act === 'extend') {
        var un = (state.disk || []).filter(function (x) { return x.unallocated; })[0];
        if (un) {
          var add = Math.min(5, un.total);
          p.total += add; p.free += add; un.total -= add; un.free -= add;
          if (un.total <= .05) state.disk.splice(state.disk.indexOf(un), 1);
        }
        renderDisk();
      } else if (p && act === 'delete') { removePartition(p.id); }
      else if (p && act === 'new') { doNewPartition(Math.min(10 * 1024, Math.round((p.total || 0) * 1024))); }
      v34rRenderDisk(body);
    };
  }

  /* ---------- Control Center ---------- */
  function v34rRenderControl(body) {
    var q = state.quickTiles || {};
    body.className = 'v29-app v34r-control';
    body.innerHTML =
      '<div class="v29-head"><div><h2>' + v34rEsc(_t('app_controlcenter')) + '</h2><p>' + v34rEsc(_t('v34r_control_sub')) + '</p></div></div>' +
      '<div class="v34r-tiles">' +
        [['wifi', _t('v34b2_wifi')], ['bt', _t('v34b2_bt')], ['night', _t('v34r_night')]].map(function (x) {
          return '<label class="v34r-tile' + (q[x[0]] ? ' on' : '') + '"><input type="checkbox" data-q="' + x[0] + '" ' + (q[x[0]] ? 'checked' : '') + '><span>' + v34rEsc(x[1]) + '</span></label>';
        }).join('') +
        '<label class="v34r-tile' + (state.aeroGlass ? ' on' : '') + '"><input type="checkbox" data-q="aero" ' + (state.aeroGlass ? 'checked' : '') + '><span>' + v34rEsc(_t('v34b2_transparency')) + '</span></label>' +
      '</div>' +
      '<div class="v34r-sliders">' +
        '<label>' + v34rEsc(_t('v34r_brightness')) + '<input type="range" min="10" max="100" value="' + state.brightness + '" data-s="brightness"><b>' + state.brightness + '%</b></label>' +
        '<label>' + v34rEsc(_t('v34r_volume')) + '<input type="range" min="0" max="100" value="' + state.volume + '" data-s="volume"><b>' + state.volume + '%</b></label>' +
      '</div>';
    body.onchange = function (e) {
      var qk = e.target.dataset.q;
      if (!qk) return;
      if (qk === 'aero') state.aeroGlass = e.target.checked;
      else state.quickTiles[qk] = e.target.checked;
      applyTheme(); savePrefs(); syncQuickPanel();
      v34rRenderControl(body);
    };
    body.oninput = function (e) {
      var sk = e.target.dataset.s;
      if (!sk) return;
      state[sk] = Number(e.target.value);
      var b = e.target.parentElement.querySelector('b'); if (b) b.textContent = state[sk] + '%';
      syncQuickPanel(); savePrefs();
    };
  }

  /* ---------- Performance ---------- */
  function v34rRenderPerf(body) {
    var wins = Object.keys(state.openWindows || {}).length;
    var metrics = [
      [_t('v34r_cpu'), 38], [_t('v34r_memory'), 56], [_t('v34r_gpu'), 24], [_t('v34r_disk_usage'), wins * 6 + 12]
    ];
    body.className = 'v29-app v34r-perf';
    body.innerHTML =
      '<div class="v29-head"><div><h2>' + v34rEsc(_t('app_performance')) + '</h2><p>' + v34rEsc(_t('v34r_perf_sub')) + '</p></div></div>' +
      '<div class="v34r-metrics">' + metrics.map(function (m) {
        return '<div class="v34r-metric"><span>' + v34rEsc(m[0]) + '</span><div><i style="width:' + m[1] + '%"></i></div><b>' + m[1] + '%</b></div>';
      }).join('') + '</div>' +
      '<div class="v34r-proc"><b>' + v34rEsc(_t('v34r_processes')) + ' · ' + wins + '</b>' +
        '<div>' + (Object.keys(state.openWindows || {}).map(function (id) {
          var w = state.openWindows[id];
          return '<span>' + v34rEsc(w.querySelector('.win-title') ? w.querySelector('.win-title').textContent : w.dataset.type) + '</span>';
        }).join('') || '<span>' + v34rEsc(_t('v34r_none')) + '</span>') + '</div></div>';
  }

  /* ---------- Release Hub ---------- */
  function v34rRenderRelease(body) {
    var items = [
      ['v34r_rel_disk', 'v34r_rel_disk_d'], ['v34r_rel_apps', 'v34r_rel_apps_d'],
      ['v34r_rel_settings', 'v34r_rel_settings_d'], ['v34r_rel_icons', 'v34r_rel_icons_d']
    ];
    body.className = 'v29-app v34r-release';
    body.innerHTML =
      '<div class="v29-head"><div><h2>' + v34rEsc(_t('app_releasehub')) + '</h2><p>' + v34rEsc(_t('v34r_release_sub')) + '</p></div><span class="v34r-chip">34.0</span></div>' +
      '<div class="v34r-rel-list">' + items.map(function (x) {
        return '<div class="v34r-rel"><b>' + v34rEsc(_t(x[0])) + '</b><span>' + v34rEsc(_t(x[1])) + '</span></div>';
      }).join('') + '</div>';
  }

  /* ---------- 应用注册 ---------- */
  var v34rRenderOld = AppWindows._renderContent;
  AppWindows._renderContent = function (win, type, opts) {
    if (type === 'diskmgmt') return v34rRenderDisk(win.querySelector('.win-body'));
    if (type === 'controlcenter') return v34rRenderControl(win.querySelector('.win-body'));
    if (type === 'performance') return v34rRenderPerf(win.querySelector('.win-body'));
    if (type === 'releasehub') return v34rRenderRelease(win.querySelector('.win-body'));
    return v34rRenderOld.call(this, win, type, opts);
  };
  var v34rTitleOld = AppWindows._defaultTitle;
  AppWindows._defaultTitle = function (type) {
    var map = { diskmgmt: 'app_diskmgmt', controlcenter: 'app_controlcenter', performance: 'app_performance', releasehub: 'app_releasehub' };
    return map[type] ? _t(map[type]) : v34rTitleOld.call(this, type);
  };
  var v34rIconOld = AppWindows._defaultIcon;
  AppWindows._defaultIcon = function (type) {
    if (V34B3.icons[type]) return V34B3.icons[type];
    return v34rIconOld.call(this, type);
  };
  if (typeof V34B3 !== 'undefined') {
    V34B3.icons.diskmgmt = '<svg viewBox="0 0 24 24"><rect x="2.5" y="4" width="19" height="16" rx="2.5" fill="#2f6fbf"/><path d="M3 9h18" stroke="#fff" stroke-width="1.4"/><circle cx="17.5" cy="16" r="1.6" fill="#7ee2b8"/></svg>';
    V34B3.icons.controlcenter = '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="4" fill="#0f6cbd"/><g stroke="#fff" stroke-width="1.5"><path d="M6.5 8h11M6.5 12h11M6.5 16h7"/></g></svg>';
    V34B3.icons.performance = '<svg viewBox="0 0 24 24"><path d="M3 18h18" stroke="#0f9d58" stroke-width="1.8"/><path d="M5 15l4-5 3 3 6-7" fill="none" stroke="#0f9d58" stroke-width="2"/></svg>';
    V34B3.icons.releasehub = '<svg viewBox="0 0 24 24"><rect x="4" y="3" width="16" height="18" rx="2" fill="#8b5cf6"/><path d="M8 8h8M8 12h8M8 16h5" stroke="#fff" stroke-width="1.6"/></svg>';
  }
  if (typeof V27 !== 'undefined') V27.types = V27.types.concat(V34R.types);
  if (typeof V231_CATS !== 'undefined') {
    V231_CATS.controlcenter = 'system'; V231_CATS.performance = 'system'; V231_CATS.releasehub = 'system';
  }

  /* ---------- 设置：存储页 ---------- */
  if (typeof V34B2_PAGES !== 'undefined') {
    V34B2_PAGES.splice(2, 0, ['storage', 'set_storage', '<svg viewBox="0 0 16 16"><rect x="2" y="3" width="12" height="10" rx="2" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M3.5 6h9M3.5 9h9" stroke="currentColor" stroke-width="1.2"/></svg>']);
  }
  var v34rBuildOld = v34b2BuildPage;
  v34b2BuildPage = function (body, page) {
    if (page === 'storage' && typeof v34b2Group === 'function') {
      var h = {}; V34B2.handlers = h;
      var t = v34rDiskTotals();
      h.disk = function () { AppWindows.open('diskmgmt'); };
      h.sense = function (v) { V34R.s.storageSense = v; v34rSave(); };
      return [v34b2Group(_t('set_storage'), [
        '<div class="v34b2-card v34b2-row" data-search="storage"><div class="v34b2-row-text"><b>' + v34rEsc(_t('v34r_capacity')) + '</b><span>' + fmtSize(t.free) + ' / ' + fmtSize(t.total) + '</span></div><b class="v34b2-value">' + Math.round((t.used / Math.max(1, t.total)) * 100) + '%</b></div>',
        v34b2Link('disk', _t('v34r_open_disk'), _t('v34r_open_disk_d')),
        v34b2Switch('sense', _t('v34r_storage_sense'), _t('v34r_storage_sense_d'), V34R.s.storageSense)
      ])];
    }
    return v34rBuildOld.call(this, body, page);
  };

  /* ---------- 诊断中心扩展 ---------- */
  var v34rChecksOld = v34bChecks;
  v34bChecks = function () {
    return v34rChecksOld().concat([
      ['v34r_c_disk', typeof v34rRenderDisk === 'function'],
      ['v34r_c_apps', V34R.types.every(function (t) { return (V27.types || []).indexOf(t) >= 0; })],
      ['v34r_c_storage', (V34B2_PAGES || []).some(function (p) { return p[0] === 'storage'; })]
    ]);
  };

  /* ---------- 命令面板 ---------- */
  var v34rCmdsOld = v27Commands;
  v27Commands = function () {
    return v34rCmdsOld().concat([
      { id: 'app:diskmgmt', group: 'apps', label: _t('app_diskmgmt'), mark: '▤' },
      { id: 'app:controlcenter', group: 'apps', label: _t('app_controlcenter'), mark: '☰' },
      { id: 'app:performance', group: 'apps', label: _t('app_performance'), mark: '⌁' },
      { id: 'app:releasehub', group: 'apps', label: _t('app_releasehub'), mark: '★' }
    ]);
  };

  document.addEventListener('langchange', function () {
    $$('.app-window').forEach(function (win) {
      var t = win.dataset.type;
      if (t === 'diskmgmt' || t === 'controlcenter' || t === 'performance' || t === 'releasehub') {
        AppWindows._renderContent(win, t, {});
      }
    });
  });
