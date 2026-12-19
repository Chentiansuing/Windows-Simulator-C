  /* ============================================================
     Windows Simulator Dev 26320.2410
     Real files, removable media, real snipping, Base64 and web
     ============================================================ */
  var VDEV2410 = {
    version: '36.0.26320.2410',
    types: ['realfile', 'removable', 'base64'],
    key: 'win11_dev2410_state',
    files: [],
    devices: []
  };
  function vDevT(k) { return _t(k) || k; }
  function vDevEsc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function vDevSize(n) {
    if (n < 1024) return n + ' B';
    if (n < 1048576) return (n / 1024).toFixed(1) + ' KB';
    return (n / 1048576).toFixed(1) + ' MB';
  }
  function vDevDownload(data, name, type) {
    var url = typeof data === 'string' && data.indexOf('data:') === 0 ? data : URL.createObjectURL(new Blob([data], { type: type || 'application/octet-stream' }));
    var a = document.createElement('a'); a.href = url; a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
  }
  function vDevHead(title, sub, extra) {
    return '<div class="v29-head"><div><h2>' + vDevEsc(title) + '</h2><p>' + vDevEsc(sub) + '</p></div>' + (extra || '') + '</div>';
  }
  function vDevChip(text) { return '<span class="dev-chip">' + vDevEsc(text) + '</span>'; }

  /* ---------- Real files ---------- */
  function vDevFileRow(f, i) {
    return '<div class="dev-row"><span class="dev-file-icon">' + (/\.(png|jpg|jpeg|gif|webp)$/i.test(f.name) ? 'IMG' : 'TXT') + '</span>' +
      '<div><b>' + vDevEsc(f.name) + '</b><small>' + vDevSize(f.size) + ' · ' + vDevEsc(f.type || 'file') + '</small></div>' +
      '<button data-view="' + i + '">' + vDevEsc(vDevT('dev_view')) + '</button></div>';
  }
  function vDevRenderFiles(body) {
    if (!body) return;
    body.className = 'v29-app dev-app';
    body.innerHTML = vDevHead(vDevT('app_realfile'), vDevT('dev_files_sub'), vDevChip('FILE API')) +
      '<div class="dev-tools"><label class="dev-btn">' + vDevEsc(vDevT('dev_open_file')) + '<input id="devFileInput" type="file" multiple hidden></label>' +
      (window.showOpenFilePicker ? '<button id="devNativeOpen">' + vDevEsc(vDevT('dev_native_open')) + '</button>' : '') +
      '<button id="devSaveText">' + vDevEsc(vDevT('dev_save_text')) + '</button></div>' +
      '<div class="dev-drop" id="devDrop">' + vDevEsc(vDevT('dev_drop')) + '</div>' +
      '<div class="dev-list">' + (VDEV2410.files.length ? VDEV2410.files.map(vDevFileRow).join('') : '<div class="dev-empty">' + vDevEsc(vDevT('dev_no_files')) + '</div>') + '</div>' +
      '<textarea id="devFileText" class="dev-text" placeholder="' + vDevEsc(vDevT('dev_file_text')) + '"></textarea>';
    var input = body.querySelector('#devFileInput');
    if (input) input.onchange = function () { vDevAddFiles(Array.prototype.slice.call(input.files || []), body); };
    var drop = body.querySelector('#devDrop');
    drop.ondragover = function (e) { e.preventDefault(); };
    drop.ondrop = function (e) { e.preventDefault(); vDevAddFiles(Array.prototype.slice.call(e.dataTransfer.files || []), body); };
    var nativeOpen = body.querySelector('#devNativeOpen');
    if (nativeOpen) nativeOpen.onclick = function () {
      window.showOpenFilePicker({ multiple: true }).then(function (handles) {
        Promise.all(handles.map(function (h) { return h.getFile(); })).then(function (files) { vDevAddFiles(files, body); });
      }).catch(function () {});
    };
    body.querySelector('#devSaveText').onclick = function () {
      var text = body.querySelector('#devFileText').value || '';
      var name = 'winexplore-note.txt';
      if (window.showSaveFilePicker) {
        window.showSaveFilePicker({ suggestedName: name, types: [{ description: 'Text', accept: { 'text/plain': ['.txt'] } }] }).then(function (h) {
          return h.createWritable().then(function (w) { return w.write(text).then(function () { return w.close(); }); });
        }).then(function () { toast(vDevT('dev_saved')); }).catch(function () {});
      } else { vDevDownload(text, name, 'text/plain;charset=utf-8'); toast(vDevT('dev_saved')); }
    };
    body.querySelectorAll('[data-view]').forEach(function (b) {
      b.onclick = function () {
        var f = VDEV2410.files[Number(b.dataset.view)]; if (!f) return;
        var reader = new FileReader();
        reader.onload = function () { body.querySelector('#devFileText').value = String(reader.result || '').slice(0, 200000); };
        reader.onerror = function () { toast(vDevT('dev_read_fail')); };
        reader.readAsText(f);
      };
    });
  }
  function vDevAddFiles(files, body) {
    files.forEach(function (f) { VDEV2410.files.unshift({ name: f.name, size: f.size, type: f.type, file: f }); });
    VDEV2410.files = VDEV2410.files.slice(0, 30);
    vDevRenderFiles(body);
    toast(vDevT('dev_files_added'));
  }

  /* ---------- Removable media ---------- */
  function vDevRenderRemovable(body) {
    if (!body) return;
    body.className = 'v29-app dev-app';
    body.innerHTML = vDevHead(vDevT('app_removable'), vDevT('dev_removable_sub'), vDevChip('USB / CD')) +
      '<div class="dev-tools"><label class="dev-btn">' + vDevEsc(vDevT('dev_pick_volume')) + '<input id="devVolumeInput" type="file" webkitdirectory multiple hidden></label>' +
      '<button id="devUsbScan">' + vDevEsc(vDevT('dev_usb_scan')) + '</button></div>' +
      '<div class="dev-list" id="devVolumeList">' + VDEV2410.files.slice(0, 20).map(function (f) {
        return '<div class="dev-row"><span class="dev-file-icon">VOL</span><div><b>' + vDevEsc(f.name) + '</b><small>' + vDevSize(f.size) + '</small></div></div>';
      }).join('') || '<div class="dev-empty">' + vDevEsc(vDevT('dev_no_volume')) + '</div>' + '</div>' +
      '<div class="dev-list" id="devUsbList">' + (VDEV2410.devices.length ? VDEV2410.devices.map(function (d) {
        return '<div class="dev-row"><span class="dev-file-icon">USB</span><div><b>' + vDevEsc(d.productName || 'USB device') + '</b><small>' + vDevEsc(String(d.vendorId || '')) + ':' + vDevEsc(String(d.productId || '')) + '</small></div></div>';
      }).join('') : '<div class="dev-empty">' + vDevEsc(vDevT('dev_no_usb')) + '</div>') + '</div>';
    var vi = body.querySelector('#devVolumeInput');
    if (vi) vi.onchange = function () {
      VDEV2410.files = Array.prototype.slice.call(vi.files || []).map(function (f) {
        return { name: f.webkitRelativePath || f.name, size: f.size, type: f.type, file: f };
      }).slice(0, 100);
      vDevRenderRemovable(body); toast(vDevT('dev_volume_read'));
    };
    body.querySelector('#devUsbScan').onclick = function () {
      if (!navigator.usb) { toast(vDevT('dev_usb_unsupported')); return; }
      navigator.usb.getDevices().then(function (ds) {
        if (!ds.length && navigator.usb.requestDevice) return navigator.usb.requestDevice({ filters: [] }).then(function (d) { return [d]; });
        return ds;
      }).then(function (ds) { VDEV2410.devices = ds; vDevRenderRemovable(body); }).catch(function () {});
    };
  }

  /* ---------- Base64 ---------- */
  function vDevB64(bytes) {
    var bin = '', i, c;
    for (i = 0; i < bytes.length; i += 0x8000) {
      c = Array.prototype.slice.call(bytes.subarray(i, i + 0x8000));
      bin += String.fromCharCode.apply(null, c);
    }
    return btoa(bin);
  }
  function vDevUnb64(s) {
    var bin = atob(s.replace(/\s/g, '')), out = new Uint8Array(bin.length), i;
    for (i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }
  function vDevRenderBase64(body) {
    if (!body) return;
    body.className = 'v29-app dev-app';
    body.innerHTML = vDevHead(vDevT('app_base64'), vDevT('dev_b64_sub'), vDevChip('BASE64')) +
      '<div class="dev-tabs"><button data-b64="text" class="on">' + vDevEsc(vDevT('dev_b64_text')) + '</button><button data-b64="file">' + vDevEsc(vDevT('dev_b64_file')) + '</button></div>' +
      '<div id="devB64TextPanel"><textarea id="devB64In" placeholder="' + vDevEsc(vDevT('dev_b64_in')) + '"></textarea>' +
      '<div class="dev-tools"><button id="devB64Encode">' + vDevEsc(vDevT('dev_encode')) + '</button><button id="devB64Decode">' + vDevEsc(vDevT('dev_decode')) + '</button></div>' +
      '<textarea id="devB64Out" placeholder="' + vDevEsc(vDevT('dev_b64_out')) + '"></textarea></div>' +
      '<div id="devB64FilePanel" hidden><label class="dev-btn">' + vDevEsc(vDevT('dev_pick_file')) + '<input id="devB64File" type="file" hidden></label>' +
      '<textarea id="devB64FileOut" placeholder="' + vDevEsc(vDevT('dev_b64_out')) + '"></textarea>' +
      '<div class="dev-tools"><button id="devB64ToFile">' + vDevEsc(vDevT('dev_b64_to_file')) + '</button></div></div>';
    body.querySelectorAll('[data-b64]').forEach(function (b) {
      b.onclick = function () {
        body.querySelectorAll('[data-b64]').forEach(function (x) { x.classList.toggle('on', x === b); });
        body.querySelector('#devB64TextPanel').hidden = b.dataset.b64 !== 'text';
        body.querySelector('#devB64FilePanel').hidden = b.dataset.b64 !== 'file';
      };
    });
    body.querySelector('#devB64Encode').onclick = function () {
      body.querySelector('#devB64Out').value = vDevB64(new TextEncoder().encode(body.querySelector('#devB64In').value));
    };
    body.querySelector('#devB64Decode').onclick = function () {
      try {
        var bytes = vDevUnb64(body.querySelector('#devB64In').value);
        body.querySelector('#devB64Out').value = new TextDecoder().decode(bytes);
      } catch (e) { toast(vDevT('dev_b64_fail')); }
    };
    body.querySelector('#devB64File').onchange = function () {
      var f = this.files && this.files[0]; if (!f) return;
      var reader = new FileReader();
      reader.onload = function () {
        try { body.querySelector('#devB64FileOut').value = vDevB64(new Uint8Array(reader.result)); }
        catch (e) { toast(vDevT('dev_read_fail')); }
      };
      reader.onerror = function () { toast(vDevT('dev_read_fail')); };
      reader.readAsArrayBuffer(f);
    };
    body.querySelector('#devB64ToFile').onclick = function () {
      try { vDevDownload(vDevUnb64(body.querySelector('#devB64FileOut').value), 'decoded.bin'); }
      catch (e) { toast(vDevT('dev_b64_fail')); }
    };
  }

  /* ---------- Real snipping ---------- */
  var VDEV_SNIP = { stream: null, rect: null, start: null, drawing: false, canvas: null };
  function vDevRenderSnip(body) {
    if (!body) return;
    body.className = 'v29-app dev-app';
    body.innerHTML = vDevHead(vDevT('app_sniptool'), vDevT('dev_snip_sub'), vDevChip('LIVE')) +
      '<div class="dev-tools"><button id="devSnipCapture">' + vDevEsc(vDevT('dev_snip_capture')) + '</button>' +
      '<button id="devSnipFull">' + vDevEsc(vDevT('dev_snip_full')) + '</button>' +
      '<button id="devSnipCrop">' + vDevEsc(vDevT('dev_snip_crop')) + '</button>' +
      '<button id="devSnipCopy">' + vDevEsc(vDevT('dev_snip_copy')) + '</button></div>' +
      '<div class="dev-stage" id="devSnipStage"><canvas id="devSnipCanvas" width="900" height="520"></canvas><div class="dev-crop" id="devCrop"></div></div>' +
      '<div class="dev-hint" id="devSnipHint">' + vDevEsc(vDevT('dev_snip_hint')) + '</div>';
    var canvas = body.querySelector('#devSnipCanvas'), ctx = canvas.getContext('2d'), crop = body.querySelector('#devCrop'), hint = body.querySelector('#devSnipHint');
    VDEV_SNIP.canvas = canvas;
    ctx.fillStyle = '#eef3fb'; ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#9aa8b8'; ctx.font = '15px Segoe UI'; ctx.textAlign = 'center';
    ctx.fillText(vDevT('dev_snip_placeholder'), canvas.width / 2, canvas.height / 2);
    function setRect() {
      if (!VDEV_SNIP.rect) return;
      var r = VDEV_SNIP.rect;
      crop.style.left = r.x + 'px'; crop.style.top = r.y + 'px';
      crop.style.width = r.w + 'px'; crop.style.height = r.h + 'px';
    }
    function pos(e) {
      var b = canvas.getBoundingClientRect();
      return { x: Math.max(0, Math.min(canvas.width, (e.clientX - b.left) * canvas.width / b.width)), y: Math.max(0, Math.min(canvas.height, (e.clientY - b.top) * canvas.height / b.height)) };
    }
    canvas.onmousedown = function (e) { var p = pos(e); VDEV_SNIP.start = p; VDEV_SNIP.rect = { x: p.x, y: p.y, w: 0, h: 0 }; VDEV_SNIP.drawing = true; setRect(); };
    canvas.onmousemove = function (e) {
      if (!VDEV_SNIP.drawing) return;
      var p = pos(e), s = VDEV_SNIP.start;
      VDEV_SNIP.rect = { x: Math.min(s.x, p.x), y: Math.min(s.y, p.y), w: Math.abs(p.x - s.x), h: Math.abs(p.y - s.y) };
      setRect();
    };
    window.addEventListener('mouseup', function () { VDEV_SNIP.drawing = false; });
    function cropped() {
      var r = VDEV_SNIP.rect;
      if (!r || r.w < 2 || r.h < 2) return null;
      var c = document.createElement('canvas'); c.width = r.w; c.height = r.h;
      c.getContext('2d').drawImage(canvas, r.x, r.y, r.w, r.h, 0, 0, r.w, r.h);
      return c;
    }
    body.querySelector('#devSnipCapture').onclick = function () {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getDisplayMedia) { toast(vDevT('dev_snip_unsupported')); return; }
      navigator.mediaDevices.getDisplayMedia({ video: { frameRate: 1 } }).then(function (stream) {
        VDEV_SNIP.stream = stream;
        // 6051: 统一释放轨道，避免屏幕共享指示器在取消/失败时永不消失
        function release() {
          try { stream.getTracks().forEach(function (t) { t.stop(); }); } catch (e) {}
          if (VDEV_SNIP.stream === stream) VDEV_SNIP.stream = null;
        }
        var finished = false;
        function finish(ok) {
          if (finished) return; finished = true;
          clearTimeout(guard);
          try { if (ok) { ctx.drawImage(video, 0, 0, canvas.width, canvas.height); hint.textContent = vDevT('dev_snip_done'); } }
          catch (e) { toast(vDevT('dev_snip_cancel')); }
          release();
        }
        var video = document.createElement('video'); video.srcObject = stream;
        // 用户从浏览器自带的“停止共享”结束：轨道 ended 时清理引用
        stream.getVideoTracks().forEach(function (t) { t.onended = function () { if (!finished) { finished = true; clearTimeout(guard); VDEV_SNIP.stream = null; } }; });
        var guard = setTimeout(function () { finish(false); }, 8000); // 兜底：元数据迟迟不来也必须释放
        video.onloadedmetadata = function () { finish(true); };
        video.onerror = function () { finish(false); };
        var played = video.play();
        if (played && typeof played.catch === 'function') played.catch(function () { finish(false); });
      }).catch(function () { toast(vDevT('dev_snip_cancel')); });
    };
    body.querySelector('#devSnipFull').onclick = function () { vDevDownload(canvas.toDataURL('image/png'), 'dev-full-snip.png'); };
    body.querySelector('#devSnipCrop').onclick = function () {
      var c = cropped(); if (!c) { toast(vDevT('dev_snip_no_crop')); return; }
      vDevDownload(c.toDataURL('image/png'), 'dev-crop-snip.png');
    };
    body.querySelector('#devSnipCopy').onclick = function () {
      var c = cropped() || canvas;
      if (!navigator.clipboard || !window.ClipboardItem) { toast(vDevT('dev_copy_unsupported')); return; }
      c.toBlob(function (blob) { navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]).then(function () { toast(vDevT('dev_copied')); }).catch(function () {}); });
    };
  }

  /* ---------- Browser with allowed real pages ---------- */
  var VDEV_ALLOWED = ['example.com', 'www.example.com', 'www.w3.org', 'developer.mozilla.org', 'en.wikipedia.org', 'www.wikipedia.org'];
  function vDevAllowed(url) {
    try {
      var u = new URL(url);
      return u.protocol === 'https:' && VDEV_ALLOWED.some(function (h) { return u.hostname === h || u.hostname.endsWith('.' + h); });
    } catch (e) { return false; }
  }
  /* 26310.6012: block javascript:/data: schemes on external links. */
  function vDevSafeHref(u) {
    try {
      var x = new URL(String(u || ''), location.href);
      return (x.protocol === 'http:' || x.protocol === 'https:') ? x.href : 'https://example.com/';
    } catch (e) { return 'https://example.com/'; }
  }
  var vDevEdgeOld = AppWindows._renderEdge;
  function vDevRenderEdge(body, url) {
    var target = url || 'https://example.com/';
    body.className = 'v29-app dev-browser';
    body.innerHTML = vDevHead(vDevT('app_realbrowser'), vDevT('dev_browser_sub'), vDevChip('IFRAME')) +
      '<div class="dev-address"><button id="devBack">' + vDevEsc(vDevT('dev_back')) + '</button><input id="devUrl" value="' + vDevEsc(target) + '"><button id="devGo">' + vDevEsc(vDevT('dev_go')) + '</button><a id="devExternal" target="_blank" rel="noopener noreferrer">' + vDevEsc(vDevT('dev_external')) + '</a></div>' +
      '<div class="dev-quick">' + VDEV_ALLOWED.slice(0, 4).map(function (h) {
        return '<button data-url="https://' + h + '/">' + vDevEsc(h) + '</button>';
      }).join('') + '</div>' +
      '<div id="devBrowserNotice" class="dev-hint"></div>' +
      '<iframe id="devFrame" title="simulated browser" sandbox="allow-scripts allow-same-origin allow-forms allow-popups"></iframe>';
    var frame = body.querySelector('#devFrame'), input = body.querySelector('#devUrl'), notice = body.querySelector('#devBrowserNotice'), ext = body.querySelector('#devExternal');
    function go(u) {
      input.value = u; ext.href = vDevSafeHref(u);
      if (!vDevAllowed(u)) {
        frame.removeAttribute('src');
        notice.textContent = vDevT('dev_blocked');
        return;
      }
      notice.textContent = vDevT('dev_frame_note');
      frame.src = u;
    }
    body.querySelector('#devGo').onclick = function () { go(input.value.trim()); };
    input.onkeydown = function (e) { if (e.key === 'Enter') go(input.value.trim()); };
    body.querySelector('#devBack').onclick = function () { if (frame.contentWindow && frame.contentWindow.history.length > 1) frame.contentWindow.history.back(); };
    body.querySelectorAll('[data-url]').forEach(function (b) { b.onclick = function () { go(b.dataset.url); }; });
    go(target);
  }

  /* ---------- Register ---------- */
  var vDevRenderOld = AppWindows._renderContent;
  AppWindows._renderContent = function (win, type, opts) {
    var body = win.querySelector('.win-body');
    if (type === 'realfile') return vDevRenderFiles(body);
    if (type === 'removable') return vDevRenderRemovable(body);
    if (type === 'base64') return vDevRenderBase64(body);
    if (type === 'sniptool') return vDevRenderSnip(body);
    if (type === 'edge') return vDevRenderEdge(body, opts && opts.url);
    return vDevRenderOld.call(this, win, type, opts);
  };
  var vDevTitleOld = AppWindows._defaultTitle;
  AppWindows._defaultTitle = function (type) {
    if (type === 'realfile') return vDevT('app_realfile');
    if (type === 'removable') return vDevT('app_removable');
    if (type === 'base64') return vDevT('app_base64');
    if (type === 'edge') return vDevT('app_realbrowser');
    return vDevTitleOld.call(this, type);
  };
  var vDevIconOld = AppWindows._defaultIcon;
  AppWindows._defaultIcon = function (type) {
    if (type === 'realfile') return vDevIcon('#0f9d58', 'FILE');
    if (type === 'removable') return vDevIcon('#f0a500', 'USB');
    if (type === 'base64') return vDevIcon('#8b5cf6', 'B64');
    if (type === 'edge') return vDevIcon('#0067c0', 'WEB');
    return vDevIconOld.call(this, type);
  };
  function vDevIcon(color, glyph) {
    return '<svg viewBox="0 0 24 24"><rect x="2.2" y="2.2" width="19.6" height="19.6" rx="5.4" fill="' + color + '"/><text x="12" y="16" text-anchor="middle" font-size="7" font-weight="700" fill="#fff">' + glyph + '</text></svg>';
  }
  if (typeof V27 !== 'undefined') V27.types = V27.types.concat(VDEV2410.types);
  if (typeof V231_CATS !== 'undefined') {
    V231_CATS.realfile = 'system'; V231_CATS.removable = 'system'; V231_CATS.base64 = 'system';
  }

  /* ---------- Settings, diagnostics, commands ---------- */
  if (typeof V34B2_PAGES !== 'undefined') {
    V34B2_PAGES.splice(1, 0, ['dev2410', 'set_dev2410', '<svg viewBox="0 0 16 16"><path d="M3 5h10v8H3zM5 3h6" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>']);
  }
  var vDevBuildOld = v34b2BuildPage;
  v34b2BuildPage = function (body, page) {
    if (page === 'dev2410' && typeof v34b2Group === 'function') {
      var h = {}; V34B2.handlers = h;
      h.files = function () { AppWindows.open('realfile'); };
      h.removable = function () { AppWindows.open('removable'); };
      h.base64 = function () { AppWindows.open('base64'); };
      h.snip = function () { AppWindows.open('sniptool'); };
      h.browser = function () { AppWindows.open('edge'); };
      return [v34b2Group(_t('set_dev2410'), [
        v34b2Link('files', _t('app_realfile'), _t('dev_link_files_d')),
        v34b2Link('removable', _t('app_removable'), _t('dev_link_removable_d')),
        v34b2Link('base64', _t('app_base64'), _t('dev_link_base64_d')),
        v34b2Link('snip', _t('app_sniptool'), _t('dev_link_snip_d')),
        v34b2Link('browser', _t('app_realbrowser'), _t('dev_link_browser_d'))
      ])];
    }
    return vDevBuildOld.call(this, body, page);
  };
  var vDevChecksOld = v34bChecks;
  v34bChecks = function () {
    return vDevChecksOld().concat([
      ['dev_c_files', typeof vDevRenderFiles === 'function'],
      ['dev_c_b64', typeof vDevB64 === 'function' && typeof vDevUnb64 === 'function'],
      ['dev_c_web', VDEV_ALLOWED.length >= 4]
    ]);
  };
  var vDevCmdsOld = v27Commands;
  v27Commands = function () {
    return vDevCmdsOld().concat([
      { id: 'app:realfile', group: 'apps', label: _t('app_realfile'), mark: 'FILE' },
      { id: 'app:removable', group: 'apps', label: _t('app_removable'), mark: 'USB' },
      { id: 'app:base64', group: 'apps', label: _t('app_base64'), mark: 'B64' }
    ]);
  };

  document.addEventListener('langchange', function () {
    $$('.app-window').forEach(function (win) {
      if (VDEV2410.types.indexOf(win.dataset.type) >= 0 || win.dataset.type === 'edge' || win.dataset.type === 'sniptool') {
        AppWindows._renderContent(win, win.dataset.type, {});
      }
    });
  });
