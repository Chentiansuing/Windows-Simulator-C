  /* ============================================================
     v28.0 引擎：SUPER FULL UPDATE
     真实文件查看 / 文件分析 / 文本工具 / 颜色工作室 / 服务器文件
     文件访问一律由用户显式选择，只读，不上传
     ============================================================ */
  var V28 = {
    key: 'win11_v28_state',
    types: ['realfiles', 'analyzer', 'texttools', 'colorstudio', 'serverfiles'],
    files: []
  };

  function v28Default() {
    return { text: '', color: '#0067c0' };
  }
  function v28Load() {
    var s = v28Default();
    try {
      var raw = localStorage.getItem(V28.key);
      if (!raw) return s;
      var p = JSON.parse(raw);
      if (typeof p.text === 'string') s.text = p.text.slice(0, 20000);
      if (typeof p.color === 'string' && /^#[0-9a-f]{6}$/i.test(p.color)) s.color = p.color;
    } catch (e) {}
    return s;
  }
  function v28Save() {
    try { localStorage.setItem(V28.key, JSON.stringify(V28.s)); } catch (e) {}
  }
  V28.s = v28Load();

  function v28Esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function v28Size(n) {
    n = Number(n) || 0;
    if (n < 1024) return n + ' B';
    if (n < 1048576) return (n / 1024).toFixed(1) + ' KB';
    if (n < 1073741824) return (n / 1048576).toFixed(1) + ' MB';
    return (n / 1073741824).toFixed(2) + ' GB';
  }
  function v28Ext(name) {
    var m = /\.([a-z0-9]{1,8})$/i.exec(String(name || ''));
    return m ? m[1].toLowerCase() : '(none)';
  }
  function v28Rgb(hex) {
    var h = String(hex || '#0067c0').replace('#', '');
    return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
  }
  function v28Hex(rgb) {
    return '#' + rgb.map(function (v) {
      return Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0');
    }).join('');
  }
  function v28Shade(hex, amt) {
    return v28Hex(v28Rgb(hex).map(function (v) { return v + amt; }));
  }
  function v28Copy(text) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).catch(function () {});
        return;
      }
    } catch (e) {}
    var ta = document.createElement('textarea');
    ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); } catch (e) {}
    ta.remove();
  }
  function v28B64(s) {
    try { return btoa(unescape(encodeURIComponent(s))); } catch (e) { return ''; }
  }
  function v28Unb64(s) {
    try { return decodeURIComponent(escape(atob(s))); } catch (e) { return ''; }
  }

  /* ---------- 真实文件查看 ---------- */
  function v28RenderFiles(body) {
    body.className = 'v28-app v28-files';
    body.innerHTML =
      '<div class="v28-head"><div><h2 data-i18n="app_realfiles">' + v28Esc(_t('app_realfiles')) + '</h2>' +
        '<p data-i18n="v28_files_note">' + v28Esc(_t('v28_files_note')) + '</p></div>' +
        '<div class="v28-head-actions">' +
          '<button type="button" class="btn" id="v28PickFolder" data-i18n="v28_pick_folder">' + v28Esc(_t('v28_pick_folder')) + '</button>' +
          '<button type="button" class="btn" id="v28PickFiles" data-i18n="v28_pick_files">' + v28Esc(_t('v28_pick_files')) + '</button>' +
        '</div></div>' +
      '<input type="file" id="v28FolderInput" class="v28-hidden" webkitdirectory directory multiple>' +
      '<input type="file" id="v28FileInput" class="v28-hidden" multiple>' +
      '<div class="v28-drop" id="v28Drop"><b data-i18n="v28_drop_title">' + v28Esc(_t('v28_drop_title')) + '</b>' +
        '<span data-i18n="v28_drop_sub">' + v28Esc(_t('v28_drop_sub')) + '</span></div>' +
      '<div class="v28-file-grid">' +
        '<div class="v28-file-list" id="v28FileList"></div>' +
        '<div class="v28-file-preview" id="v28FilePreview"><span data-i18n="v28_preview_hint">' + v28Esc(_t('v28_preview_hint')) + '</span></div>' +
      '</div>';

    var folderInput = body.querySelector('#v28FolderInput');
    var fileInput = body.querySelector('#v28FileInput');
    var list = body.querySelector('#v28FileList');
    var preview = body.querySelector('#v28FilePreview');
    var drop = body.querySelector('#v28Drop');

    function renderList() {
      if (!V28.files.length) {
        list.innerHTML = '<div class="v28-empty" data-i18n="v28_files_empty">' + v28Esc(_t('v28_files_empty')) + '</div>';
        return;
      }
      list.innerHTML = V28.files.slice(0, 500).map(function (f, i) {
        return '<button type="button" class="v28-file-item" data-file="' + i + '">' +
          '<span class="v28-file-ic">' + v28Esc(v28Ext(f.name).slice(0, 3).toUpperCase()) + '</span>' +
          '<span class="v28-file-meta"><b>' + v28Esc(f.name) + '</b><small>' + v28Size(f.size) + ' · ' +
          new Date(f.lastModified).toLocaleDateString() + '</small></span></button>';
      }).join('') + (V28.files.length > 500
        ? '<div class="v28-more" data-i18n="v28_files_more">' + v28Esc(_t('v28_files_more')) + '</div>' : '');
    }
    function showFile(i) {
      var f = V28.files[i];
      if (!f) return;
      list.querySelectorAll('.v28-file-item').forEach(function (b) {
        b.classList.toggle('on', Number(b.dataset.file) === i);
      });
      var head = '<div class="v28-preview-head"><b>' + v28Esc(f.name) + '</b><span>' + v28Size(f.size) + '</span></div>';
      var isImage = /^image\//.test(f.type) || /\.(png|jpe?g|gif|webp|bmp|svg)$/i.test(f.name);
      var isText = /^text\//.test(f.type) || /\.(txt|md|json|js|css|html?|csv|log|xml|yml|yaml|ini|bat|py)$/i.test(f.name);
      if (isImage) {
        var fr = new FileReader();
        fr.onload = function () {
          if (body.isConnected) preview.innerHTML = head + '<img class="v28-preview-img" src="' + fr.result + '" alt="">';
        };
        fr.readAsDataURL(f);
        return;
      }
      if (isText) {
        var rt = new FileReader();
        rt.onload = function () {
          if (body.isConnected) preview.innerHTML = head + '<pre class="v28-preview-text">' + v28Esc(String(rt.result).slice(0, 200000)) + '</pre>';
        };
        rt.readAsText(f);
        return;
      }
      preview.innerHTML = head + '<div class="v28-preview-binary" data-i18n="v28_preview_binary">' + v28Esc(_t('v28_preview_binary')) + '</div>';
    }
    function accept(files) {
      V28.files = Array.prototype.slice.call(files || []).slice(0, 2000);
      renderList();
      if (V28.files.length) showFile(0);
    }
    body.querySelector('#v28PickFolder').onclick = function () { folderInput.click(); };
    body.querySelector('#v28PickFiles').onclick = function () { fileInput.click(); };
    folderInput.onchange = function () { accept(this.files); };
    fileInput.onchange = function () { accept(this.files); };
    ['dragenter', 'dragover'].forEach(function (ev) {
      drop.addEventListener(ev, function (e) { e.preventDefault(); drop.classList.add('over'); });
    });
    ['dragleave', 'drop'].forEach(function (ev) {
      drop.addEventListener(ev, function (e) { e.preventDefault(); drop.classList.remove('over'); });
    });
    drop.addEventListener('drop', function (e) { accept(e.dataTransfer.files); });
    body.onclick = function (e) {
      var it = e.target.closest('[data-file]');
      if (it) showFile(Number(it.dataset.file));
    };
    renderList();
  }

  /* ---------- 文件分析 ---------- */
  function v28RenderAnalyzer(body) {
    body.className = 'v28-app v28-analyzer';
    if (!V28.files.length) {
      body.innerHTML = '<div class="v28-empty">' + v28Esc(_t('v28_analyze_empty')) +
        '<button type="button" class="btn" data-open-app="realfiles" data-i18n="v28_pick_folder">' + v28Esc(_t('v28_pick_folder')) + '</button></div>';
      body.onclick = function (e) {
        if (e.target.closest('[data-open-app]')) AppWindows.open('realfiles');
      };
      return;
    }
    var total = 0, byExt = {};
    V28.files.forEach(function (f) {
      total += f.size || 0;
      var ext = v28Ext(f.name);
      byExt[ext] = (byExt[ext] || 0) + (f.size || 0);
    });
    var exts = Object.keys(byExt).sort(function (a, b) { return byExt[b] - byExt[a]; }).slice(0, 8);
    var top = V28.files.slice().sort(function (a, b) { return (b.size || 0) - (a.size || 0); }).slice(0, 8);
    body.innerHTML =
      '<div class="v28-head"><div><h2 data-i18n="app_analyzer">' + v28Esc(_t('app_analyzer')) + '</h2>' +
        '<p data-i18n="v28_analyze_sub">' + v28Esc(_t('v28_analyze_sub')) + '</p></div>' +
        '<div class="v28-stat"><b>' + V28.files.length + '</b><span data-i18n="v28_analyze_files">' + v28Esc(_t('v28_analyze_files')) + '</span></div></div>' +
      '<div class="v28-summary"><div><b>' + v28Size(total) + '</b><span data-i18n="v28_analyze_total">' + v28Esc(_t('v28_analyze_total')) + '</span></div>' +
        '<div><b>' + exts.length + '</b><span data-i18n="v28_analyze_types">' + v28Esc(_t('v28_analyze_types')) + '</span></div></div>' +
      '<div class="v28-section"><b data-i18n="v28_analyze_bytype">' + v28Esc(_t('v28_analyze_bytype')) + '</b>' +
        exts.map(function (ext) {
          var pct = total ? Math.round(byExt[ext] / total * 100) : 0;
          return '<div class="v28-bar-row"><span>.' + v28Esc(ext) + '</span><div class="v28-bar"><i style="width:' + pct + '%"></i></div><b>' + pct + '%</b></div>';
        }).join('') + '</div>' +
      '<div class="v28-section"><b data-i18n="v28_analyze_largest">' + v28Esc(_t('v28_analyze_largest')) + '</b>' +
        top.map(function (f) {
          return '<div class="v28-rank"><span>' + v28Esc(f.name) + '</span><b>' + v28Size(f.size) + '</b></div>';
        }).join('') + '</div>';
  }

  /* ---------- 文本工具 ---------- */
  function v28RenderTextTools(body) {
    body.className = 'v28-app v28-texttools';
    body.innerHTML =
      '<div class="v28-head"><div><h2 data-i18n="app_texttools">' + v28Esc(_t('app_texttools')) + '</h2>' +
        '<p data-i18n="v28_text_sub">' + v28Esc(_t('v28_text_sub')) + '</p></div></div>' +
      '<textarea id="v28Text" spellcheck="false" placeholder="' + v28Esc(_t('v28_text_ph')) + '">' + v28Esc(V28.s.text) + '</textarea>' +
      '<div class="v28-text-stats" id="v28TextStats"></div>' +
      '<div class="v28-btn-row">' +
        '<button type="button" class="btn" data-text="upper">' + v28Esc(_t('v28_text_upper')) + '</button>' +
        '<button type="button" class="btn" data-text="lower">' + v28Esc(_t('v28_text_lower')) + '</button>' +
        '<button type="button" class="btn" data-text="title">' + v28Esc(_t('v28_text_title')) + '</button>' +
        '<button type="button" class="btn" data-text="reverse">' + v28Esc(_t('v28_text_reverse')) + '</button>' +
        '<button type="button" class="btn" data-text="b64">Base64</button>' +
        '<button type="button" class="btn" data-text="unb64">Base64 −</button>' +
        '<button type="button" class="btn primary" data-text="copy">' + v28Esc(_t('v28_text_copy')) + '</button>' +
        '<button type="button" class="btn" data-text="clear">' + v28Esc(_t('v28_text_clear')) + '</button>' +
      '</div>';
    var ta = body.querySelector('#v28Text');
    var stats = body.querySelector('#v28TextStats');
    function updateStats() {
      var v = ta.value;
      var words = v.trim() ? v.trim().split(/\s+/).length : 0;
      var lines = v ? v.split(/\r?\n/).length : 0;
      stats.innerHTML = '<span>' + v.length + ' ' + v28Esc(_t('v28_text_chars')) + '</span>' +
        '<span>' + words + ' ' + v28Esc(_t('v28_text_words')) + '</span>' +
        '<span>' + lines + ' ' + v28Esc(_t('v28_text_lines')) + '</span>';
    }
    ta.addEventListener('input', function () {
      V28.s.text = ta.value.slice(0, 20000); v28Save(); updateStats();
    });
    body.onclick = function (e) {
      var b = e.target.closest('[data-text]');
      if (!b) return;
      var act = b.dataset.text, v = ta.value;
      if (act === 'upper') ta.value = v.toUpperCase();
      else if (act === 'lower') ta.value = v.toLowerCase();
      else if (act === 'title') ta.value = v.replace(/\b\w/g, function (c) { return c.toUpperCase(); });
      else if (act === 'reverse') ta.value = v.split('').reverse().join('');
      else if (act === 'b64') ta.value = v28B64(v);
      else if (act === 'unb64') ta.value = v28Unb64(v);
      else if (act === 'copy') { v28Copy(ta.value); toast(_t('v28_text_copied')); return; }
      else if (act === 'clear') ta.value = '';
      V28.s.text = ta.value.slice(0, 20000); v28Save(); updateStats();
    };
    updateStats();
  }

  /* ---------- 颜色工作室 ---------- */
  function v28RenderColorStudio(body) {
    body.className = 'v28-app v28-colorstudio';
    body.innerHTML =
      '<div class="v28-head"><div><h2 data-i18n="app_colorstudio">' + v28Esc(_t('app_colorstudio')) + '</h2>' +
        '<p data-i18n="v28_color_sub">' + v28Esc(_t('v28_color_sub')) + '</p></div></div>' +
      '<div class="v28-color-main"><input type="color" id="v28Color" value="' + v28Esc(V28.s.color) + '">' +
        '<div><b id="v28ColorHex">' + v28Esc(V28.s.color.toUpperCase()) + '</b>' +
        '<span id="v28ColorRgb">RGB(' + v28Rgb(V28.s.color).join(', ') + ')</span>' +
        '<button type="button" class="btn" id="v28ColorCopy" data-i18n="v28_color_copy">' + v28Esc(_t('v28_color_copy')) + '</button></div></div>' +
      '<div class="v28-section"><b data-i18n="v28_color_palette">' + v28Esc(_t('v28_color_palette')) + '</b>' +
        '<div class="v28-palette" id="v28Palette"></div></div>';
    var input = body.querySelector('#v28Color');
    function apply() {
      var hex = V28.s.color;
      input.value = hex;
      body.querySelector('#v28ColorHex').textContent = hex.toUpperCase();
      body.querySelector('#v28ColorRgb').textContent = 'RGB(' + v28Rgb(hex).join(', ') + ')';
      var shades = [-72, -48, -24, 0, 24, 48, 72];
      body.querySelector('#v28Palette').innerHTML = shades.map(function (a) {
        var c = v28Shade(hex, a);
        return '<button type="button" class="v28-swatch" data-color="' + c + '" style="background:' + c + '" title="' + c + '"></button>';
      }).join('');
    }
    input.addEventListener('input', function () { V28.s.color = this.value; v28Save(); apply(); });
    body.onclick = function (e) {
      if (e.target.closest('#v28ColorCopy')) { v28Copy(V28.s.color.toUpperCase()); toast(_t('v28_text_copied')); return; }
      var sw = e.target.closest('[data-color]');
      if (sw) { V28.s.color = sw.dataset.color; v28Save(); apply(); v28Copy(V28.s.color.toUpperCase()); }
    };
    apply();
  }

  /* ---------- 服务器文件 ---------- */
  function v28RenderServerFiles(body) {
    body.className = 'v28-app v28-serverfiles';
    body.innerHTML =
      '<div class="v28-head"><div><h2 data-i18n="app_serverfiles">' + v28Esc(_t('app_serverfiles')) + '</h2>' +
        '<p data-i18n="v28_server_sub">' + v28Esc(_t('v28_server_sub')) + '</p></div>' +
        '<button type="button" class="btn" id="v28ServerRefresh" data-i18n="v28_server_refresh">' + v28Esc(_t('v28_server_refresh')) + '</button></div>' +
      '<div class="v28-server-info" id="v28ServerInfo"></div>' +
      '<div class="v28-file-grid"><div class="v28-file-list" id="v28ServerList"></div>' +
        '<div class="v28-file-preview" id="v28ServerPreview"><span data-i18n="v28_preview_hint">' + v28Esc(_t('v28_preview_hint')) + '</span></div></div>';
    var info = body.querySelector('#v28ServerInfo');
    var list = body.querySelector('#v28ServerList');
    var preview = body.querySelector('#v28ServerPreview');
    function loadList() {
      info.textContent = _t('v28_server_loading');
      fetch('api/list', { cache: 'no-store' })
        .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
        .then(function (j) {
          if (!body.isConnected) return;
          info.textContent = j.dir || '';
          var files = j.files || [];
          list.innerHTML = files.length ? files.map(function (f, i) {
            return '<button type="button" class="v28-file-item" data-server="' + i + '">' +
              '<span class="v28-file-ic">' + v28Esc(v28Ext(f.name).slice(0, 3).toUpperCase()) + '</span>' +
              '<span class="v28-file-meta"><b>' + v28Esc(f.name) + '</b><small>' + v28Size(f.size) + '</small></span></button>';
          }).join('') : '<div class="v28-empty" data-i18n="v28_server_empty">' + v28Esc(_t('v28_server_empty')) + '</div>';
          list._files = files;
        })
        .catch(function () {
          if (!body.isConnected) return;
          info.textContent = _t('v28_server_error');
          list.innerHTML = '<div class="v28-empty">' + v28Esc(_t('v28_server_error')) + '</div>';
        });
    }
    body.querySelector('#v28ServerRefresh').onclick = loadList;
    body.onclick = function (e) {
      var b = e.target.closest('[data-server]');
      if (!b || !list._files) return;
      var f = list._files[Number(b.dataset.server)];
      if (!f) return;
      list.querySelectorAll('.v28-file-item').forEach(function (x) { x.classList.toggle('on', x === b); });
      preview.textContent = _t('v28_server_loading');
      fetch('api/load?name=' + encodeURIComponent(f.name), { cache: 'no-store' })
        .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
        .then(function (j) {
          if (body.isConnected) preview.innerHTML = '<div class="v28-preview-head"><b>' + v28Esc(f.name) + '</b><span>' + v28Size(f.size) + '</span></div>' +
            '<pre class="v28-preview-text">' + v28Esc(String(j.content || '').slice(0, 200000)) + '</pre>';
        })
        .catch(function () { if (body.isConnected) preview.textContent = _t('v28_server_error'); });
    };
    loadList();
  }

  /* ---------- 接入 AppWindows ---------- */
  var v28RenderOld = AppWindows._renderContent;
  AppWindows._renderContent = function (win, type, opts) {
    var body = win.querySelector('.win-body');
    if (type === 'realfiles') return v28RenderFiles(body);
    if (type === 'analyzer') return v28RenderAnalyzer(body);
    if (type === 'texttools') return v28RenderTextTools(body);
    if (type === 'colorstudio') return v28RenderColorStudio(body);
    if (type === 'serverfiles') return v28RenderServerFiles(body);
    return v28RenderOld.call(this, win, type, opts);
  };
  var v28TitleOld = AppWindows._defaultTitle;
  AppWindows._defaultTitle = function (type) {
    var map = {
      realfiles: _t('app_realfiles'), analyzer: _t('app_analyzer'),
      texttools: _t('app_texttools'), colorstudio: _t('app_colorstudio'),
      serverfiles: _t('app_serverfiles')
    };
    return map[type] || v28TitleOld.call(this, type);
  };
  var v28IconOld = AppWindows._defaultIcon;
  AppWindows._defaultIcon = function (type) {
    var ic = {
      realfiles: '<svg viewBox="0 0 16 16"><path d="M2 4h5l1.5 2H14v6H2V4Z" fill="#f5c04a" stroke="#c99a2e" stroke-width="1"/></svg>',
      analyzer: '<svg viewBox="0 0 16 16"><rect x="2" y="2" width="12" height="12" rx="2" fill="#0f7b6c"/><path d="M5 10h1.5M8.5 7H10M5 5h2M8.5 12h4" stroke="#fff" stroke-width="1.3"/></svg>',
      texttools: '<svg viewBox="0 0 16 16"><rect x="2" y="2" width="12" height="12" rx="2" fill="#5c2d91"/><path d="M5 5h6M8 5v6" stroke="#fff" stroke-width="1.3"/></svg>',
      colorstudio: '<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="6" fill="#0067c0"/><circle cx="6" cy="6" r="2" fill="#fff"/></svg>',
      serverfiles: '<svg viewBox="0 0 16 16"><rect x="2" y="3" width="12" height="4" rx="1" fill="#4a5a6b"/><rect x="2" y="9" width="12" height="4" rx="1" fill="#2b88d8"/></svg>'
    };
    return ic[type] || v28IconOld.call(this, type);
  };
  if (typeof V231_CATS !== 'undefined') {
    V231_CATS.realfiles = 'system';
    V231_CATS.analyzer = 'system';
    V231_CATS.texttools = 'productivity';
    V231_CATS.colorstudio = 'creative';
    V231_CATS.serverfiles = 'settings';
  }

  /* ---------- 扩展命令面板 ---------- */
  var v28CommandsOld = v27Commands;
  v27Commands = function () {
    return v28CommandsOld().concat([
      { id: 'app:realfiles', group: 'apps', label: _t('app_realfiles'), mark: 'F' },
      { id: 'app:analyzer', group: 'apps', label: _t('app_analyzer'), mark: 'A' },
      { id: 'app:texttools', group: 'apps', label: _t('app_texttools'), mark: 'T' },
      { id: 'app:colorstudio', group: 'apps', label: _t('app_colorstudio'), mark: 'C' },
      { id: 'app:serverfiles', group: 'apps', label: _t('app_serverfiles'), mark: 'S' },
      { id: 'act:realfiles', group: 'actions', label: _t('v28_act_real'), mark: '⌕' },
      { id: 'act:analyzer', group: 'actions', label: _t('v28_act_analyze'), mark: '▤' }
    ]);
  };
  var v28RunOld = v27RunCommand;
  v27RunCommand = function (id) {
    if (id === 'act:realfiles') { AppWindows.open('realfiles'); return; }
    if (id === 'act:analyzer') { AppWindows.open('analyzer'); return; }
    return v28RunOld(id);
  };

  document.addEventListener('langchange', function () {
    $$('.app-window').forEach(function (win) {
      if (V28.types.indexOf(win.dataset.type) >= 0) {
        AppWindows._renderContent(win, win.dataset.type, {});
      }
    });
    _apply();
  });
