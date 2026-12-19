  /* ============================================================
     v23.1 引擎：开始菜单重置
     （精简固定项 / 分类应用列表 / 搜索 / 固定管理 / 恢复默认）
     风格与 v22/v23 保持一致：共享作用域 + localStorage 状态 + _t 多语言
     ============================================================ */
  var V231_PIN_KEY = 'win11_v231_start_pins';
  var V231_DEFAULT_PINS = [
    'edge', 'explorer', 'settings', 'wt', 'taskmgr', 'photos',
    'calc', 'notepad', 'mail', 'store', 'security', 'personalize'
  ];
  var V231_CATS = {
    edge: 'tools', explorer: 'productivity', settings: 'settings', photos: 'creative',
    calc: 'productivity', notepad: 'productivity', paint: 'creative', clock: 'tools',
    store: 'tools', cmd: 'system', player: 'creative', camera: 'creative',
    mail: 'productivity', weather: 'tools', printers: 'settings', bluetooth: 'settings',
    scheduler: 'system', eventviewer: 'system', sandbox: 'system', devmgr: 'system',
    diskmgmt: 'system', regedit: 'system', wt: 'system', services: 'system',
    taskmgr: 'system', calendar: 'productivity', todo: 'productivity',
    personalize: 'settings', update: 'system', sticky: 'productivity',
    focus: 'productivity', power: 'system', restore: 'system', phone: 'tools',
    snip: 'productivity', security: 'system', onedrive: 'productivity',
    maps: 'creative', recorder: 'creative'
  };
  var V231_CAT_ORDER = ['all', 'system', 'productivity', 'creative', 'settings', 'tools'];
  var v231Cat = 'all';
  var v231Mode = 'pins';

  function v231T(k, ctx) { return _t(k, ctx); }
  function v231Esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function v231Pins() {
    try {
      var raw = JSON.parse(localStorage.getItem(V231_PIN_KEY));
      if (Array.isArray(raw)) {
        var valid = $$('#startMenu .sm-grid .sm-app').map(function (a) { return a.dataset.open; });
        return raw.filter(function (x) { return valid.indexOf(x) >= 0; });
      }
    } catch (e) {}
    return V231_DEFAULT_PINS.slice();
  }
  function v231SavePins(pins) {
    try { localStorage.setItem(V231_PIN_KEY, JSON.stringify(pins)); } catch (e) {}
  }
  function v231Apps() {
    return $$('#startMenu .sm-grid .sm-app').map(function (a) {
      var ico = a.querySelector('.i14');
      var label = a.querySelector('[data-i18n]');
      var type = a.dataset.open;
      return {
        type: type,
        name: label ? label.textContent.trim() : a.textContent.trim(),
        icon: ico ? ico.outerHTML.replace('<span class="i14', '<span class="i14 i14--sm') : '',
        cat: V231_CATS[type] || 'tools'
      };
    }).filter(function (x) { return x.type && x.name; });
  }
  function v231Sort(a, b) { return a.name.localeCompare(b.name); }

  function v231ApplyPins() {
    var pins = v231Pins();
    $$('#startMenu .sm-grid .sm-app').forEach(function (a) {
      a.hidden = pins.indexOf(a.dataset.open) < 0;
    });
    var cnt = $('#v231Count');
    if (cnt) cnt.textContent = v231T('v231_count', { n: pins.length });
  }
  function v231SyncBtn() {
    var btn = $('#allAppsBtn');
    if (!btn) return;
    var key = showAllApps ? 'start_back' : 'start_all_apps';
    btn.dataset.i18n = key;
    btn.textContent = _t(key);
  }
  function v231Row(a, pins) {
    var on = pins.indexOf(a.type) >= 0;
    return '<div class="v231-row" data-open="' + v231Esc(a.type) + '">' + a.icon +
      '<span class="v231-name">' + v231Esc(a.name) + '</span>' +
      '<button class="v231-pin' + (on ? ' on' : '') + '" type="button" data-type="' + v231Esc(a.type) +
      '" title="' + v231Esc(v231T(on ? 'v231_unpin' : 'v231_pin')) + '">' + (on ? '\u2605' : '\u2606') + '</button></div>';
  }
  function v231RenderAll() {
    var list = $('#allAppsList');
    if (!list) return;
    var apps = v231Apps().sort(v231Sort);
    var pins = v231Pins();
    if (v231Cat !== 'all') {
      apps = apps.filter(function (a) { return a.cat === v231Cat; });
    }
    var tabs = V231_CAT_ORDER.map(function (c) {
      return '<button class="v231-cat' + (c === v231Cat ? ' on' : '') + '" type="button" data-cat="' + c + '">' +
        v231Esc(v231T('v231_cat_' + c)) + '</button>';
    }).join('');
    list.innerHTML = '<div class="v231-cats">' + tabs + '</div>' +
      '<div class="v231-hint">' + v231Esc(v231T('v231_hint')) + '</div>' +
      (apps.length
        ? '<div class="v231-rows">' + apps.map(function (a) { return v231Row(a, pins); }).join('') + '</div>'
        : '<div class="v231-empty">' + v231Esc(v231T('v231_empty')) + '</div>');
  }
  function v231RenderSearch(q) {
    var list = $('#allAppsList');
    if (!list) return;
    var pins = v231Pins();
    var apps = v231Apps().filter(function (a) {
      return a.name.toLowerCase().indexOf(q) >= 0 || a.type.indexOf(q) >= 0;
    }).sort(v231Sort);
    list.innerHTML = '<div class="v231-hint">' + v231Esc(v231T('v231_search_results')) + '</div>' +
      (apps.length
        ? '<div class="v231-rows">' + apps.map(function (a) { return v231Row(a, pins); }).join('') + '</div>'
        : '<div class="v231-empty">' + v231Esc(v231T('v231_empty')) + '</div>');
  }
  function v231Refresh() {
    var reset = $('#v231Reset');
    if (reset) reset.textContent = v231T('v231_reset');
    if (v231Mode === 'all') v231RenderAll();
    else if (v231Mode === 'search') {
      var input = $('#startSearch');
      if (input) v231RenderSearch(input.value.trim().toLowerCase());
    }
    v231ApplyPins();
  }
  function v231TogglePin(type) {
    if (!type) return;
    var pins = v231Pins(), i = pins.indexOf(type);
    if (i >= 0) { pins.splice(i, 1); toast(v231T('v231_unpinned_msg')); }
    else { pins.push(type); toast(v231T('v231_pinned_msg')); }
    v231SavePins(pins);
    v231ApplyPins();
    if (v231Mode === 'all') v231RenderAll();
    else if (v231Mode === 'search') {
      var input = $('#startSearch');
      if (input) v231RenderSearch(input.value.trim().toLowerCase());
    }
  }

  /* 覆写开始菜单的搜索 / 所有应用 / 关闭行为（同一作用域内的函数声明） */
  function filterStartApps() {
    var input = $('#startSearch'), empty = $('#startNoResults');
    var list = $('#allAppsList'), grid = $('#startMenu .sm-grid');
    if (!input || !empty || !list || !grid) return;
    var q = input.value.trim().toLowerCase();
    if (q) {
      v231Mode = 'search';
      grid.style.display = 'none';
      list.hidden = false;
      v231RenderSearch(q);
      empty.hidden = true;
      return;
    }
    empty.hidden = true;
    if (showAllApps) {
      v231Mode = 'all';
      grid.style.display = 'none';
      list.hidden = false;
      v231RenderAll();
    } else {
      v231Mode = 'pins';
      list.hidden = true;
      grid.style.display = '';
      v231ApplyPins();
    }
  }
  function toggleAllApps(force) {
    showAllApps = typeof force === 'boolean' ? force : !showAllApps;
    var input = $('#startSearch');
    if (input) input.value = '';
    filterStartApps();
    v231SyncBtn();
  }
  function closeStart() {
    var sm = $('#startMenu');
    if (sm) sm.classList.remove('open');
    var input = $('#startSearch');
    if (input) input.value = '';
    showAllApps = false;
    v231Cat = 'all';
    v231Mode = 'pins';
    v231SyncBtn();
    filterStartApps();
  }

  /* 工具栏与事件绑定 */
  (function v231Init() {
    var sm = $('#startMenu');
    if (!sm) return;
    sm.classList.add('v231-ready');

    var row = sm.querySelector('.sm-row');
    if (row && !$('#v231Reset')) {
      var tools = document.createElement('div');
      tools.className = 'v231-tools';
      tools.innerHTML = '<span class="v231-count" id="v231Count"></span>' +
        '<button class="v231-reset" id="v231Reset" type="button">' + v231Esc(v231T('v231_reset')) + '</button>';
      var allBtn = $('#allAppsBtn');
      if (allBtn) tools.appendChild(allBtn);
      row.appendChild(tools);
    }

    var list = $('#allAppsList');
    if (list) {
      list.classList.add('v231-list');
      list.addEventListener('click', function (e) {
        var pin = e.target.closest('.v231-pin');
        if (pin) { e.stopPropagation(); v231TogglePin(pin.dataset.type); return; }
        var tab = e.target.closest('.v231-cat');
        if (tab) { v231Cat = tab.dataset.cat; v231RenderAll(); return; }
        var item = e.target.closest('.v231-row');
        if (item) { openAppType(item.dataset.open); closeStart(); }
      });
    }

    var reset = $('#v231Reset');
    if (reset) reset.addEventListener('click', function (e) {
      e.stopPropagation();
      v231SavePins(V231_DEFAULT_PINS.slice());
      v231Cat = 'all';
      v231ApplyPins();
      if (v231Mode === 'all') v231RenderAll();
      toast(v231T('v231_reset_done'));
    });

    var search = $('#startSearch');
    if (search) search.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter') return;
      var first = $('#allAppsList .v231-row');
      if (first) { e.preventDefault(); e.stopPropagation(); openAppType(first.dataset.open); closeStart(); }
    });

    document.addEventListener('langchange', function () { setTimeout(v231Refresh, 0); });
    if (window.__i18n && window.__i18n.ready) window.__i18n.ready.then(v231Refresh);
    filterStartApps();
  })();
