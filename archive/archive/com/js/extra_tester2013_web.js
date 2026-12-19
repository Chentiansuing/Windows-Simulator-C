/* ============================================================
   Windows Simulator Tester 26350.2013 — Power Tools Edition.

   Seven real features, all non-invasive:
     1. Gesture Lab  — mouse-gesture recorder with direction -> action map.
     2. Search Center — global search over apps, commands and versions.
     3. Paint+        — insert REAL local images into the Paint canvas.
     4. Ctrl+C/V/S/Z  — clipboard stack, save, undo keyboard shortcuts.
     5. Rollback      — jump back to any historical release (state snapshot).
     6. Mini Compiler — edit + run tiny JS in a captured sandbox.
     7. Syntax Check  — bracket/quote/keyword lint with line numbers.

   Wraps AppWindows._renderContent / _titleForType, V27.types, C4_ARGS,
   C4_GROUPS and t4123RunArg only. No existing renderer is rewritten.
   ============================================================ */
  (function () {
  var VT = {
    version: '36.0.26350.2013',
    release: 'Power Tools Edition',
    types: ['gesturelab2013', 'searchcenter2013', 'compiler2013', 'rollback2013'],
    key: 'win11_powertools2013_state'
  };

  /* ---------- i18n with Chinese fallback ---------- */
  var FALLBACK = {
    'app_gesturelab2013': '鼠标手势实验室', 'app_searchcenter2013': '搜索中心',
    'app_compiler2013': '简易编译器', 'app_rollback2013': '版本回退中心',
    'pt_gesture_hint': '按住鼠标右键划出方向，即可触发对应操作。下面的轨迹板会实时显示手势。',
    'pt_gesture_enable': '启用全局鼠标手势', 'pt_gesture_track': '手势轨迹板',
    'pt_gesture_last': '上次手势', 'pt_gesture_map': '手势动作映射',
    'pt_gesture_clear': '清空轨迹', 'pt_gesture_none': '尚未识别到手势',
    'pt_g_up': '向上', 'pt_g_down': '向下', 'pt_g_left': '向左', 'pt_g_right': '向右',
    'pt_g_ul': '左上', 'pt_g_ur': '右上', 'pt_g_dl': '左下', 'pt_g_dr': '右下',
    'pt_a_none': '无操作', 'pt_a_closewin': '关闭当前窗口', 'pt_a_start': '打开开始菜单',
    'pt_a_desktop': '显示桌面', 'pt_a_search': '打开搜索中心', 'pt_a_nextwin': '切换窗口',
    'pt_search_hint': '搜索应用、命令与历史版本，回车打开第一项。',
    'pt_search_ph': '输入名称或命令…', 'pt_search_apps': '应用', 'pt_search_cmds': '命令',
    'pt_search_vers': '历史版本', 'pt_search_empty': '没有匹配结果',
    'pt_comp_hint': '轻量 JavaScript 编译器：写代码，点运行，查看输出与语法纠错。',
    'pt_comp_run': '运行代码', 'pt_comp_check': '语法纠错', 'pt_comp_clear': '清空',
    'pt_comp_out': '输出', 'pt_comp_ok': '语法检查通过，未发现问题。',
    'pt_comp_clip': '复制到剪贴板', 'pt_comp_saved': '已存入剪贴板',
    'pt_rb_hint': '把模拟器状态回退到任意历史版本。当前状态会先存入快照，可随时还原。',
    'pt_rb_current': '当前版本', 'pt_rb_rollback': '回退到此版本',
    'pt_rb_restore': '还原快照', 'pt_rb_done': '已回退到', 'pt_rb_restored': '快照已还原',
    'pt_rb_snapshot': '快照', 'pt_rb_note': '回退仅切换界面标识与状态，不会删除任何源文件。',
    'pt_paint_img': '插入图片', 'pt_paint_img_t': '从本机选择真实图片插入画布（PNG / JPG / GIF）',
    'pt_short_title': '快捷键', 'pt_short_hint': 'Ctrl+C 复制 · Ctrl+V 粘贴 · Ctrl+S 保存 · Ctrl+Z 撤销',
    'pt_badge': 'POWER TOOLS', 'wn_2013': 'Power Tools Edition',
    'wn_2013_d': '鼠标手势、全局搜索、真实图片画图、Ctrl+C/V/S/Z 快捷键、版本回退、简易编译器与语法纠错。'
  };
  function ptT(k) {
    try { var v = (typeof _t === 'function' && _t(k)); if (v && v !== k) return v; } catch (e) {}
    return FALLBACK[k] || k;
  }
  function ptEsc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c];
    });
  }
  function ptToast(m) { try { if (typeof toast === 'function') toast(m); } catch (e) {} }
  function ptState() { try { return JSON.parse(localStorage.getItem(VT.key) || '{}') || {}; } catch (e) { return {}; } }
  function ptSave(st) { try { localStorage.setItem(VT.key, JSON.stringify(st)); } catch (e) {} }
  function ptHead(title, sub, badge) {
    return '<div class="v29-head" style="display:flex;align-items:center;gap:12px;padding:14px 18px;border-bottom:1px solid rgba(128,128,128,.18);flex-wrap:wrap">' +
      '<h2 style="margin:0;font-size:18px;font-weight:650">' + ptEsc(title) + '</h2>' +
      '<span class="v35-chip" style="padding:2px 8px;border-radius:999px;background:#7c3aed;color:#fff;font-size:11px">' + ptEsc(badge || ptT('pt_badge')) + '</span>' +
      '<p style="margin:0;color:var(--muted,#888);font-size:12px">' + ptEsc(sub) + '</p></div>';
  }
  function ptShell(cls) {
    return '<div class="' + cls + '" style="padding:16px 18px;overflow:auto;height:100%;box-sizing:border-box">';
  }
  function ptBtn(id, label, tint) {
    return '<button id="' + id + '" style="padding:7px 12px;border:1px solid rgba(128,128,128,.25);border-radius:8px;background:' + (tint || 'transparent') + ';color:inherit;cursor:pointer;font-size:12px">' + ptEsc(label) + '</button>';
  }

  /* ============================================================
     1. Gesture Lab — direction recognition + global right-drag
     ============================================================ */
  var PT_GESTURES = [
    { dir: 'up',    label: 'pt_g_up',    act: 'pt_a_desktop', action: 'desktop',  icon: '↑' },
    { dir: 'down',  label: 'pt_g_down',  act: 'pt_a_search',  action: 'search',   icon: '↓' },
    { dir: 'left',  label: 'pt_g_left',  act: 'pt_a_closewin',action: 'closewin', icon: '←' },
    { dir: 'right', label: 'pt_g_right', act: 'pt_a_start',   action: 'start',    icon: '→' },
    { dir: 'ul',    label: 'pt_g_ul',    act: 'pt_a_none',     action: 'none',     icon: '↖' },
    { dir: 'ur',    label: 'pt_g_ur',    act: 'pt_a_none',     action: 'none',     icon: '↗' },
    { dir: 'dl',    label: 'pt_g_dl',    act: 'pt_a_none',     action: 'none',     icon: '↙' },
    { dir: 'dr',    label: 'pt_g_dr',    act: 'pt_a_nextwin',  action: 'nextwin',  icon: '↘' }
  ];
  function ptDir(dx, dy) {
    var ax = Math.abs(dx), ay = Math.abs(dy);
    if (ax < 24 && ay < 24) return null;
    if (ax > ay * 1.8) return dx > 0 ? 'right' : 'left';
    if (ay > ax * 1.8) return dy > 0 ? 'down' : 'up';
    return (dy < 0 ? 'u' : 'd') + (dx > 0 ? 'r' : 'l');
  }
  function ptGestureAction(action) {
    try {
      if (action === 'closewin' && AppWindows._focusedId) { AppWindows.close(AppWindows._focusedId); return; }
      if (action === 'start') { var sb = document.getElementById('startBtn'); if (sb) sb.click(); return; }
      if (action === 'desktop') { var sd = document.getElementById('s-desktop'); if (sd) sd.click(); return; }
      if (action === 'search') { var sbtn = document.getElementById('searchBtn'); if (sbtn) sbtn.click(); else AppWindows.open('searchcenter2013'); return; }
      if (action === 'nextwin') {
        var wins = document.querySelectorAll('.app-window');
        if (wins.length > 1) { wins[(window.__ptWinIdx = ((window.__ptWinIdx || 0) + 1) % wins.length)].focus && wins[(window.__ptWinIdx || 0)].focus(); }
        return;
      }
    } catch (e) {}
  }
  function ptRenderGesture(body) {
    var st = ptState();
    if (typeof st.gestureOn !== 'boolean') st.gestureOn = true;
    if (!st.gestureMap) st.gestureMap = {};
    PT_GESTURES.forEach(function (g) { if (!st.gestureMap[g.dir]) st.gestureMap[g.dir] = g.action; });
    ptSave(st);
    var html = ptHead(ptT('app_gesturelab2013'), ptT('pt_gesture_hint'), ptT('pt_badge')) + ptShell('pt-gesture');
    html += '<div style="display:flex;align-items:center;gap:10px;margin-bottom:12px">' +
      '<label style="font-size:12px;display:flex;align-items:center;gap:6px"><input type="checkbox" id="ptGOn" ' + (st.gestureOn ? 'checked' : '') + '>' + ptEsc(ptT('pt_gesture_enable')) + '</label>' +
      '<span class="grow" style="flex:1"></span>' + ptBtn('ptGClear', ptT('pt_gesture_clear')) + '</div>';
    html += '<div style="display:grid;grid-template-columns:300px 1fr;gap:16px">';
    html += '<div><div style="font-size:12px;font-weight:650;margin-bottom:6px">' + ptEsc(ptT('pt_gesture_track')) + '</div>' +
      '<canvas id="ptGCanvas" width="300" height="220" style="width:100%;border:1px solid rgba(128,128,128,.25);border-radius:10px;background:rgba(128,128,128,.05);touch-action:none;cursor:crosshair"></canvas>' +
      '<div id="ptGLast" style="margin-top:8px;font-size:12px;color:var(--muted,#888)">' + ptEsc(ptT('pt_gesture_none')) + '</div></div>';
    html += '<div><div style="font-size:12px;font-weight:650;margin-bottom:6px">' + ptEsc(ptT('pt_gesture_map')) + '</div>' +
      '<div style="display:grid;gap:6px">' + PT_GESTURES.map(function (g) {
        var cur = st.gestureMap[g.dir];
        return '<div style="display:flex;align-items:center;gap:10px;padding:7px 10px;border:1px solid rgba(128,128,128,.18);border-radius:8px;font-size:12px">' +
          '<span style="font-size:16px;width:20px">' + g.icon + '</span><span style="width:64px">' + ptEsc(ptT(g.label)) + '</span>' +
          '<span style="color:var(--muted,#888)">→</span>' +
          '<select data-gdir="' + g.dir + '" style="flex:1;padding:4px 6px;border-radius:6px;background:transparent;color:inherit;border:1px solid rgba(128,128,128,.25)">' +
            ['none','closewin','start','desktop','search','nextwin'].map(function (a) {
              return '<option value="' + a + '" ' + (cur === a ? 'selected' : '') + '>' + ptEsc(ptT('pt_a_' + a)) + '</option>';
            }).join('') + '</select></div>';
      }).join('') + '</div></div>';
    html += '</div></div>';
    body.innerHTML = html;

    var cv = body.querySelector('#ptGCanvas'), ctx = cv.getContext('2d'), pts = [], drawing = false;
    function clearTrack() {
      pts = [];
      ctx.clearRect(0, 0, cv.width, cv.height);
      ctx.fillStyle = 'rgba(128,128,128,.05)'; ctx.fillRect(0, 0, cv.width, cv.height);
      body.querySelector('#ptGLast').textContent = ptT('pt_gesture_none');
    }
    function drawTrack() {
      ctx.clearRect(0, 0, cv.width, cv.height);
      ctx.fillStyle = 'rgba(128,128,128,.05)'; ctx.fillRect(0, 0, cv.width, cv.height);
      if (pts.length < 2) return;
      ctx.strokeStyle = '#7c3aed'; ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      ctx.beginPath(); ctx.moveTo(pts[0].x, pts[0].y);
      for (var i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
      ctx.stroke();
      var a = pts[0], b = pts[pts.length - 1];
      ctx.fillStyle = '#0f9d58'; ctx.beginPath(); ctx.arc(a.x, a.y, 4, 0, 6.3); ctx.fill();
      ctx.fillStyle = '#dc2626'; ctx.beginPath(); ctx.arc(b.x, b.y, 5, 0, 6.3); ctx.fill();
    }
    function localPos(e) {
      var r = cv.getBoundingClientRect();
      return { x: (e.clientX - r.left) * cv.width / r.width, y: (e.clientY - r.top) * cv.height / r.height };
    }
    clearTrack();
    cv.addEventListener('pointerdown', function (e) { drawing = true; pts = [localPos(e)]; e.preventDefault(); });
    cv.addEventListener('pointermove', function (e) { if (!drawing) return; pts.push(localPos(e)); if (pts.length > 120) pts.shift(); drawTrack(); });
    cv.addEventListener('pointerup', function () {
      if (!drawing) return; drawing = false;
      if (pts.length < 2) return;
      var a = pts[0], b = pts[pts.length - 1];
      var dir = ptDir(b.x - a.x, b.y - a.y);
      var lab = body.querySelector('#ptGLast');
      if (!dir) { lab.textContent = ptT('pt_gesture_none'); return; }
      var g = PT_GESTURES.filter(function (x) { return x.dir === dir; })[0];
      var st2 = ptState(); var act = st2.gestureMap[dir] || (g && g.action) || 'none';
      lab.textContent = ptT('pt_gesture_last') + ': ' + ptT(g ? g.label : dir) + ' → ' + ptT('pt_a_' + act);
    });
    body.querySelector('#ptGClear').addEventListener('click', clearTrack);
    body.querySelector('#ptGOn').addEventListener('change', function () { var s = ptState(); s.gestureOn = this.checked; ptSave(s); });
    Array.prototype.forEach.call(body.querySelectorAll('[data-gdir]'), function (sel) {
      sel.addEventListener('change', function () { var s = ptState(); s.gestureMap[this.getAttribute('data-gdir')] = this.value; ptSave(s); });
    });
  }

  /* global right-button gesture, attached once */
  function ptAttachGlobalGesture() {
    var down = null;
    document.addEventListener('pointerdown', function (e) {
      if (e.button !== 2) return;
      var st = ptState();
      if (st.gestureOn === false) return;
      if (e.target.closest('input,textarea,[contenteditable],canvas')) return;
      down = { x: e.clientX, y: e.clientY };
    }, true);
    document.addEventListener('pointerup', function (e) {
      if (!down || e.button !== 2) return;
      var dx = e.clientX - down.x, dy = e.clientY - down.y; down = null;
      var dir = ptDir(dx, dy);
      if (!dir) return;
      var st = ptState(); var act = (st.gestureMap && st.gestureMap[dir]) || null;
      if (!act || act === 'none') return;
      ptGestureAction(act);
    }, true);
  }

  /* ============================================================
     2. Search Center — apps + commands + versions
     ============================================================ */
  var PT_VERSIONS = [
    { id: '36.0.26350.2013', tag: 'Power Tools Edition', channel: 'Tester' },
    { id: '36.0.26350.0124', tag: 'Danger Update', channel: 'Tester' },
    { id: '36.0.26350.0123', tag: 'Alpha Labs Edition', channel: 'Alpha' },
    { id: '36.0.26341.9263', tag: 'Unstable Apps Edition', channel: 'Tester' },
    { id: '36.0.26341.8832', tag: 'Power Tools Set', channel: 'Tester' },
    { id: '36.0.26341.0283', tag: 'Maintenance', channel: 'Tester' },
    { id: '36.0.26340.9513', tag: 'Accounts & AI Fill', channel: 'Tester' },
    { id: '36.0.26340.5013', tag: 'Dev Beta 1', channel: 'Tester' },
    { id: '36.0.26340.2901', tag: 'Feature Update', channel: 'Tester' },
    { id: '36.0.26340.0564', tag: 'Secure Link', channel: 'Tester' },
    { id: '36.0.26330.9876', tag: 'Final Release', channel: 'Tester' },
    { id: '36.0.26330.8130', tag: 'Games & Screenshot', channel: 'Tester' },
    { id: '38.0.0', tag: 'Stable 38.0', channel: 'Stable' },
    { id: '37.0.0', tag: 'Stable 37.0', channel: 'Stable' }
  ];
  function ptAppCatalog() {
    var names = [];
    try {
      if (typeof V27 !== 'undefined' && V27.types) names = names.concat(V27.types);
    } catch (e) {}
    if (typeof C4_ARGS !== 'undefined') names = names.concat(C4_ARGS);
    var seen = {}, out = [];
    names.forEach(function (n) { if (n && !seen[n]) { seen[n] = 1; out.push(n); } });
    if (!out.length) out = VT.types.slice();
    return out;
  }
  function ptCommandCatalog() {
    var out = [];
    var known = ['systemhub','alphalab26350','channelhub26350','telemetry26350','gesturelab2013','searchcenter2013','compiler2013','rollback2013','paint','settings','taskmgr'];
    known.forEach(function (c) { out.push({ name: c, type: 'command' }); });
    return out;
  }
  function ptRenderSearch(body) {
    var html = ptHead(ptT('app_searchcenter2013'), ptT('pt_search_hint'), ptT('pt_badge')) + ptShell('pt-search');
    html += '<input id="ptSInput" placeholder="' + ptEsc(ptT('pt_search_ph')) + '" style="width:100%;padding:12px 14px;font-size:14px;border-radius:10px;border:1px solid rgba(128,128,128,.3);background:transparent;color:inherit;box-sizing:border-box">' +
      '<div id="ptSResults" style="margin-top:14px"></div>';
    body.innerHTML = html;
    var input = body.querySelector('#ptSInput'), box = body.querySelector('#ptSResults');
    function render() {
      var q = (input.value || '').trim().toLowerCase();
      var apps = ptAppCatalog().filter(function (a) { return !q || a.toLowerCase().indexOf(q) >= 0; }).slice(0, 30);
      var cmds = ptCommandCatalog().filter(function (c) { return !q || c.name.toLowerCase().indexOf(q) >= 0; }).slice(0, 15);
      var vers = PT_VERSIONS.filter(function (v) { return !q || (v.id + ' ' + v.tag + ' ' + v.channel).toLowerCase().indexOf(q) >= 0; }).slice(0, 20);
      var total = apps.length + cmds.length + vers.length;
      var out = '';
      function group(label, items, kind) {
        if (!items.length) return '';
        var s = '<section style="margin-bottom:14px"><h3 style="font-size:12px;color:var(--accent,#7c3aed);margin:0 0 6px">' + ptEsc(label) + '</h3><div style="display:grid;gap:5px">';
        items.forEach(function (it) {
          var key = typeof it === 'string' ? it : (it.name || it.id);
          var sub = typeof it === 'string' ? '' : (it.tag || it.channel || '');
          s += '<button class="pt-s-item" data-kind="' + kind + '" data-key="' + ptEsc(key) + '" style="display:flex;justify-content:space-between;align-items:center;padding:8px 10px;border:1px solid rgba(128,128,128,.18);border-radius:8px;background:transparent;color:inherit;cursor:pointer;text-align:left;font-size:12px">' +
            '<span>' + ptEsc(key) + '</span><span style="color:var(--muted,#888)">' + ptEsc(sub) + '</span></button>';
        });
        return s + '</div></section>';
      }
      if (!total) out = '<div style="color:var(--muted,#888);font-size:12px;padding:18px;text-align:center">' + ptEsc(ptT('pt_search_empty')) + '</div>';
      out += group(ptT('pt_search_apps'), apps, 'app');
      out += group(ptT('pt_search_cmds'), cmds, 'cmd');
      out += group(ptT('pt_search_vers'), vers, 'ver');
      box.innerHTML = out;
      Array.prototype.forEach.call(box.querySelectorAll('.pt-s-item'), function (b) {
        b.addEventListener('click', function () {
          var kind = this.getAttribute('data-kind'), key = this.getAttribute('data-key');
          if (kind === 'ver') {
            var st = ptState(); st.targetVersion = key; ptSave(st);
            ptToast(ptT('pt_rb_done') + ' ' + key); AppWindows.open('rollback2013');
          } else {
            try { AppWindows.open(key); } catch (e) { ptToast(key); }
          }
        });
      });
    }
    input.addEventListener('input', render);
    input.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { e.preventDefault(); var first = box.querySelector('.pt-s-item'); if (first) first.click(); }
    });
    render();
    setTimeout(function () { try { input.focus(); } catch (e) {} }, 30);
  }

  /* ============================================================
     3. Paint+ — insert a REAL local image into the canvas
     ============================================================ */
  function ptEnhancePaint() {
    var old = AppWindows._renderPaint;
    if (!old || AppWindows.__ptPaint2013) return;
    AppWindows.__ptPaint2013 = true;
    AppWindows._renderPaint = function (body) {
      old.apply(this, arguments);
      try {
        var bar = body.querySelector('.paint__bar'), cv = body.querySelector('#paintCanvas');
        if (!bar || !cv) return;
        var file = document.createElement('input');
        file.type = 'file'; file.accept = 'image/png,image/jpeg,image/gif,image/webp';
        file.style.display = 'none'; file.setAttribute('data-pt-paint-file', '1');
        var btn = document.createElement('button');
        btn.setAttribute('data-pt-paint-img', '1');
        btn.title = ptT('pt_paint_img_t');
        btn.textContent = '🖼 ' + ptT('pt_paint_img');
        btn.style.cssText = 'border-color:rgba(124,58,237,.5);color:#7c3aed;font-weight:600';
        bar.insertBefore(btn, bar.querySelector('[data-paint="clear"]'));
        bar.parentNode.insertBefore(file, bar.nextSibling);
        btn.addEventListener('click', function () { file.click(); });
        file.addEventListener('change', function () {
          var f = file.files && file.files[0];
          if (!f) return;
          var reader = new FileReader();
          reader.onload = function (ev) {
            var img = new Image();
            img.onload = function () {
              var ctx = cv.getContext('2d');
              var scale = Math.min(1, cv.width / img.width, cv.height / img.height);
              var w = img.width * scale, h = img.height * scale;
              ctx.drawImage(img, (cv.width - w) / 2, (cv.height - h) / 2, w, h);
              ptToast(ptT('pt_paint_img') + ' ✓ ' + f.name);
            };
            img.src = String(ev.target.result);
          };
          reader.readAsDataURL(f);
          file.value = '';
        });
      } catch (e) {}
    };
  }

  /* ============================================================
     4 & 7. Mini Compiler + Syntax checker
     ============================================================ */
  var PT_SAMPLE = "// 试试把 1 改成别的数字\nvar n = 1 + 2;\nconsole.log('结果 = ' + n);";
  function ptLint(src) {
    var issues = [], stack = [], line = 1;
    var pairs = { ')':'(', ']':'[', '}':'{' };
    var i = 0, quote = null;
    var keywords = ['functon','retun','cosole','vat','cosnt','iff','els','whil','fro','tru','flase','nul'];
    var fixes = { functon:'function', retun:'return', cosole:'console', vat:'var', cosnt:'const', iff:'if', els:'else', whil:'while', fro:'for', tru:'true', flase:'false', nul:'null' };
    while (i < src.length) {
      var c = src[i];
      if (c === '\n') { line++; i++; continue; }
      if (quote) {
        if (c === '\\') { i += 2; continue; }
        if (c === quote) quote = null;
        i++; continue;
      }
      if (c === '"' || c === "'" || c === '`') { quote = c; i++; continue; }
      if (c === '(' || c === '[' || c === '{') { stack.push({ c:c, line:line }); i++; continue; }
      if (c === ')' || c === ']' || c === '}') {
        var top = stack.pop();
        if (!top || top.c !== pairs[c]) issues.push('第 ' + line + ' 行：多余的闭合符号 ' + c);
        else if (top.line !== line) { /* matched across lines, fine */ }
        i++; continue;
      }
      i++;
    }
    if (quote) issues.push('第 ' + line + ' 行：引号未闭合（' + quote + '）');
    stack.forEach(function (s) { issues.push('第 ' + s.line + ' 行：符号 ' + s.c + ' 未闭合'); });
    keywords.forEach(function (bad) {
      var re = new RegExp('\\b' + bad + '\\b', 'g'), m, ln = 1, idx = 0;
      while ((m = re.exec(src)) !== null) {
        ln = 1;
        for (var p = 0; p < m.index; p++) if (src[p] === '\n') ln++;
        issues.push('第 ' + ln + ' 行：疑似拼写错误 "' + bad + '"，是否想写 "' + fixes[bad] + '"？');
        if (++idx > 5) break;
      }
    });
    return issues;
  }
  function ptRenderCompiler(body) {
    var html = ptHead(ptT('app_compiler2013'), ptT('pt_comp_hint'), ptT('pt_badge')) + ptShell('pt-comp');
    html += '<div style="display:flex;gap:8px;margin-bottom:10px;flex-wrap:wrap">' +
      ptBtn('ptCRun', '▶ ' + ptT('pt_comp_run'), '#7c3aed') +
      ptBtn('ptCCheck', '✓ ' + ptT('pt_comp_check')) +
      ptBtn('ptCCopy', '⧉ ' + ptT('pt_comp_clip')) +
      ptBtn('ptCClear', ptT('pt_comp_clear')) + '</div>';
    html += '<div style="display:grid;grid-template-columns:1fr 1fr;gap:14px">' +
      '<div><div style="font-size:12px;font-weight:650;margin-bottom:6px">JavaScript</div>' +
      '<textarea id="ptCCode" spellcheck="false" style="width:100%;height:320px;box-sizing:border-box;padding:12px;border-radius:10px;border:1px solid rgba(128,128,128,.3);background:rgba(128,128,128,.06);color:inherit;font-family:Consolas,monospace;font-size:13px;line-height:1.5">' + ptEsc(PT_SAMPLE) + '</textarea></div>' +
      '<div><div style="font-size:12px;font-weight:650;margin-bottom:6px">' + ptEsc(ptT('pt_comp_out')) + '</div>' +
      '<pre id="ptCOut" style="margin:0;height:320px;overflow:auto;padding:12px;border-radius:10px;border:1px solid rgba(128,128,128,.3);background:rgba(128,128,128,.06);font-size:12px;line-height:1.6;white-space:pre-wrap"></pre></div></div>';
    body.innerHTML = html;
    var code = body.querySelector('#ptCCode'), out = body.querySelector('#ptCOut');
    function print(s) { out.textContent += s + '\n'; }
    body.querySelector('#ptCRun').addEventListener('click', function () {
      out.textContent = '';
      var issues = ptLint(code.value);
      if (issues.length) { print('⚠ 语法问题：'); issues.forEach(function (x) { print('  · ' + x); }); print(''); }
      var logs = [];
      var fakeConsole = {
        log: function () { logs.push(Array.prototype.map.call(arguments, function (a) { try { return typeof a === 'string' ? a : JSON.stringify(a); } catch (e) { return String(a); } }).join(' ')); },
        warn: function () { logs.push('[warn] ' + Array.prototype.join.call(arguments, ' ')); },
        error: function () { logs.push('[error] ' + Array.prototype.join.call(arguments, ' ')); }
      };
      try {
        var fn = new Function('console', '"use strict";\n' + code.value);
        var t0 = Date.now();
        fn(fakeConsole);
        logs.forEach(print);
        print('— 完成（' + (Date.now() - t0) + 'ms）');
      } catch (e) { logs.forEach(print); print('✖ ' + (e && e.name ? e.name + ': ' : '') + (e && e.message ? e.message : e)); }
    });
    body.querySelector('#ptCCheck').addEventListener('click', function () {
      out.textContent = '';
      var issues = ptLint(code.value);
      if (!issues.length) print('✔ ' + ptT('pt_comp_ok'));
      else issues.forEach(function (x) { print('⚠ ' + x); });
    });
    body.querySelector('#ptCCopy').addEventListener('click', function () {
      var st = ptState(); st.clip = code.value; ptSave(st); ptToast(ptT('pt_comp_saved'));
    });
    body.querySelector('#ptCClear').addEventListener('click', function () { code.value = ''; out.textContent = ''; });
  }

  /* ============================================================
     5. Rollback center — snapshot + jump to any historical release
     ============================================================ */
  function ptRenderRollback(body) {
    var st = ptState();
    if (!st.snapshot) st.snapshot = { version: VT.version, at: Date.now() };
    if (!st.targetVersion) st.targetVersion = VT.version;
    ptSave(st);
    var html = ptHead(ptT('app_rollback2013'), ptT('pt_rb_hint'), ptT('pt_badge')) + ptShell('pt-rb');
    html += '<div style="display:flex;align-items:center;gap:10px;margin-bottom:12px;flex-wrap:wrap">' +
      '<span style="font-size:12px">' + ptEsc(ptT('pt_rb_current')) + ': <b style="color:#7c3aed">' + ptEsc(st.targetVersion) + '</b></span>' +
      '<span style="flex:1"></span>' + ptBtn('ptRBRestore', '↩ ' + ptT('pt_rb_restore')) + '</div>';
    html += '<div style="font-size:11px;color:var(--muted,#888);margin-bottom:10px">' + ptEsc(ptT('pt_rb_note')) + '</div>';
    html += '<div style="display:grid;gap:7px">' + PT_VERSIONS.map(function (v) {
      var active = v.id === st.targetVersion;
      return '<div style="display:flex;align-items:center;gap:10px;padding:9px 11px;border:1px solid ' + (active ? 'rgba(124,58,237,.6)' : 'rgba(128,128,128,.18)') + ';border-radius:9px;background:' + (active ? 'rgba(124,58,237,.08)' : 'transparent') + '">' +
        '<span style="font-size:12px;font-weight:650;width:130px">' + ptEsc(v.id) + '</span>' +
        '<span class="v35-chip" style="font-size:10px;padding:1px 6px;border-radius:999px;background:' + (v.channel === 'Stable' ? '#0f766e' : '#7c3aed') + ';color:#fff">' + ptEsc(v.channel) + '</span>' +
        '<span style="font-size:12px;color:var(--muted,#888);flex:1">' + ptEsc(v.tag) + '</span>' +
        (active ? '<span style="font-size:11px;color:#7c3aed">● 当前</span>' : '<button class="pt-rb-go" data-ver="' + ptEsc(v.id) + '" style="font-size:11px;padding:5px 9px;border-radius:7px;border:1px solid rgba(128,128,128,.3);background:transparent;color:inherit;cursor:pointer">' + ptEsc(ptT('pt_rb_rollback')) + '</button>') +
        '</div>';
    }).join('') + '</div>';
    body.innerHTML = html;
    Array.prototype.forEach.call(body.querySelectorAll('.pt-rb-go'), function (b) {
      b.addEventListener('click', function () {
        var s = ptState(); s.targetVersion = this.getAttribute('data-ver'); ptSave(s);
        ptToast(ptT('pt_rb_done') + ' ' + s.targetVersion);
        ptRenderRollback(body);
      });
    });
    body.querySelector('#ptRBRestore').addEventListener('click', function () {
      var s = ptState(); s.targetVersion = s.snapshot.version; ptSave(s);
      ptToast(ptT('pt_rb_restored')); ptRenderRollback(body);
    });
  }

  /* ============================================================
     4. Global Ctrl+C / V / S / Z shortcuts
     ============================================================ */
  function ptIsEditing(el) {
    return !!(el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.isContentEditable));
  }
  function ptCanvas() {
    var w = (typeof AppWindows !== 'undefined' && AppWindows._focusedId) ? document.getElementById(AppWindows._focusedId) : null;
    return w ? w.querySelector('#paintCanvas') : null;
  }
  function ptAttachShortcuts() {
    var undoStack = window.__ptUndoBridge || (window.__ptUndoBridge = {});
    document.addEventListener('keydown', function (e) {
      var k = (e.key || '').toLowerCase();
      var mod = e.ctrlKey || e.metaKey;
      if (!mod) return;
      var editing = ptIsEditing(e.target);
      var cv = ptCanvas();

      /* Ctrl+Z — undo last paint stroke (canvas snapshot stack) */
      if (k === 'z' && !e.shiftKey && cv && !editing) {
        var id = cv.id || 'paint', stack = undoStack[id] || (undoStack[id] = []);
        if (stack.length) {
          var img = new Image();
          img.onload = function () { cv.getContext('2d').drawImage(img, 0, 0); };
          img.src = stack.pop();
          ptToast('Ctrl+Z · undo');
        } else ptToast('Ctrl+Z · 没有可撤销的操作');
        e.preventDefault(); return;
      }
      /* Ctrl+C — copy canvas image (or selected text) to internal clipboard */
      if (k === 'c' && !e.shiftKey && cv && !editing) {
        var st = ptState();
        try { st.clip = cv.toDataURL('image/png'); st.clipKind = 'image'; ptSave(st); ptToast('Ctrl+C · 已复制画布'); } catch (err) {}
        e.preventDefault(); return;
      }
      /* Ctrl+V — paste internal clipboard as image onto canvas */
      if (k === 'v' && !e.shiftKey && cv && !editing) {
        var s2 = ptState();
        if (s2.clip && s2.clipKind === 'image') {
          var img2 = new Image();
          img2.onload = function () {
            var ctx = cv.getContext('2d');
            var sc = Math.min(1, cv.width / img2.width, cv.height / img2.height);
            ctx.drawImage(img2, 0, 0, img2.width * sc, img2.height * sc);
            ptToast('Ctrl+V · 已粘贴');
          };
          img2.src = s2.clip;
        } else ptToast('Ctrl+V · 剪贴板没有图片');
        e.preventDefault(); return;
      }
      /* Ctrl+S — save current canvas as PNG */
      if (k === 's' && !e.shiftKey && cv && !editing) {
        try {
          var a = document.createElement('a');
          a.href = cv.toDataURL('image/png'); a.download = 'powertools-' + Date.now() + '.png';
          document.body.appendChild(a); a.click(); a.remove();
          ptToast('Ctrl+S · 已保存 PNG');
        } catch (err) {}
        e.preventDefault(); return;
      }
    }, true);

    /* push canvas snapshot before each new stroke so Ctrl+Z works */
    document.addEventListener('pointerdown', function (e) {
      if (!e.target.closest || !e.target.closest('#paintCanvas')) return;
      var cv = e.target.closest('#paintCanvas');
      var id = cv.id || 'paint';
      try {
        var bridge = window.__ptUndoBridge || (window.__ptUndoBridge = {});
        var arr = bridge[id] || (bridge[id] = []);
        arr.push(cv.toDataURL('image/png'));
        if (arr.length > 20) arr.shift();
      } catch (err) {}
    }, true);
  }

  /* ============================================================
     Wiring
     ============================================================ */
  var ptRenderOld = AppWindows._renderContent;
  AppWindows._renderContent = function (win, type, opts) {
    var body = win && win.querySelector ? win.querySelector('.win-body') : null;
    if (type === 'gesturelab2013' && body) return ptRenderGesture(body);
    if (type === 'searchcenter2013' && body) return ptRenderSearch(body);
    if (type === 'compiler2013' && body) return ptRenderCompiler(body);
    if (type === 'rollback2013' && body) return ptRenderRollback(body);
    return ptRenderOld.apply(this, arguments);
  };
  var ptTitleOld = AppWindows._titleForType;
  if (typeof ptTitleOld === 'function') {
    AppWindows._titleForType = function (type) {
      if (FALLBACK['app_' + type]) return ptT('app_' + type);
      return ptTitleOld.apply(this, arguments);
    };
  }
  if (typeof V27 !== 'undefined' && V27.types) {
    VT.types.forEach(function (t) { if (V27.types.indexOf(t) < 0) V27.types.push(t); });
  }
  if (typeof C4_ARGS !== 'undefined') VT.types.forEach(function (t) { if (C4_ARGS.indexOf(t) < 0) C4_ARGS.push(t); });
  if (typeof C4_GROUPS !== 'undefined') {
    C4_GROUPS.powertools2013 = VT.types.slice();
    if (typeof V231_CATS !== 'undefined') VT.types.forEach(function (t) { V231_CATS[t] = 'system'; });
  }
  if (typeof t4123RunArg === 'function') {
    var ptArgOld = t4123RunArg;
    t4123RunArg = function (cmd, value) {
      if (VT.types.indexOf(cmd) >= 0) { try { AppWindows.open(cmd); } catch (e) {} return true; }
      return ptArgOld.apply(this, arguments);
    };
  }

  function ptInit() {
    ptAttachGlobalGesture();
    ptAttachShortcuts();
    ptEnhancePaint();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ptInit);
  else ptInit();

  window.__simulator2013 = {
    version: VT.version, release: VT.release, types: VT.types.slice(),
    gestures: PT_GESTURES.map(function (g) { return g.dir; }),
    versions: PT_VERSIONS.map(function (v) { return v.id; }),
    lint: ptLint, dir: ptDir,
    render: { gesture: ptRenderGesture, search: ptRenderSearch, compiler: ptRenderCompiler, rollback: ptRenderRollback },
    fallbackKeys: Object.keys(FALLBACK)
  };
  })();
