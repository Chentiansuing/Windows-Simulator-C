  /* ============================================================
     36.0 Build 60a — Milestone 2
     Snipping, Paint, Desktop Organizer, Video Hub, Video Cut,
     Notepad Save-As and F11 fullscreen
     ============================================================ */
  var V36M2 = {
    version: '36.0.0-build.60a-milestone.2-1',
    build: '60a',
    milestone: '2',
    types: ['sniptool', 'paint2', 'deskorganizer', 'videohub', 'videocut'],
    key: 'win11_v36m2_state'
  };
  function v36m2Default() {
    return { notepadSaveAs: true, fullscreenHint: true, paintColor: '#0067c0', paintSize: 3, organizeMode: 'type' };
  }
  V36M2.s = v36m2Default();
  try {
    var _v36m2 = JSON.parse(localStorage.getItem(V36M2.key) || '{}');
    if (_v36m2 && typeof _v36m2 === 'object') {
      Object.keys(V36M2.s).forEach(function (k) { if (typeof _v36m2[k] !== 'undefined') V36M2.s[k] = _v36m2[k]; });
    }
  } catch (e) {}
  function v36m2Save() { try { localStorage.setItem(V36M2.key, JSON.stringify(V36M2.s)); } catch (e) {} }
  function v36m2Esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function v36m2T(k) { return _t(k) || k; }
  function v36m2Head(title, sub, extra) {
    return '<div class="v29-head"><div><h2>' + v36m2Esc(title) + '</h2><p>' + v36m2Esc(sub) + '</p></div>' + (extra || '') + '</div>';
  }
  function v36m2Download(url, name) {
    var a = document.createElement('a'); a.href = url; a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
  }
  function v36m2Icon(color, glyph) {
    return '<svg viewBox="0 0 24 24"><rect x="2.2" y="2.2" width="19.6" height="19.6" rx="5.4" fill="' + color + '"/><text x="12" y="16" text-anchor="middle" font-size="8" font-weight="700" fill="#fff">' + glyph + '</text></svg>';
  }

  /* ---------- Snipping Tool ---------- */
  var V36M2_SNIP = { url: '' };
  function v36m2RenderSnip(body) {
    if (!body) return;
    body.className = 'v29-app v36m2-snip';
    body.innerHTML = v36m2Head(v36m2T('app_sniptool'), v36m2T('v36m2_snip_sub'), '<span class="v36m2-chip">PNG</span>') +
      '<div class="v36m2-toolbar"><button data-snip="capture">' + v36m2T('v36m2_capture') + '</button>' +
      '<button data-snip="demo">' + v36m2T('v36m2_demo') + '</button>' +
      '<button data-snip="save">' + v36m2T('v36m2_save_png') + '</button></div>' +
      '<div class="v36m2-snip-stage"><canvas id="v36m2SnipCanvas" width="640" height="360"></canvas>' +
      '<div id="v36m2SnipHint" class="v36m2-hint">' + v36m2T('v36m2_snip_hint') + '</div></div>';
    var canvas = body.querySelector('#v36m2SnipCanvas');
    var hint = body.querySelector('#v36m2SnipHint');
    var ctx = canvas.getContext('2d');
    ctx.fillStyle = '#eef3fb'; ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#9aa8b8'; ctx.font = '14px Segoe UI'; ctx.textAlign = 'center';
    ctx.fillText(v36m2T('v36m2_snip_placeholder'), canvas.width / 2, canvas.height / 2);
    body.querySelector('[data-snip="capture"]').onclick = function () {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getDisplayMedia) { toast(v36m2T('v36m2_snip_unsupported')); return; }
      navigator.mediaDevices.getDisplayMedia({ video: true }).then(function (stream) {
        var video = document.createElement('video');
        video.srcObject = stream; video.play();
        setTimeout(function () {
          ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
          V36M2_SNIP.url = canvas.toDataURL('image/png');
          hint.textContent = v36m2T('v36m2_snip_done');
          stream.getTracks().forEach(function (t) { t.stop(); });
        }, 350);
      }).catch(function () { toast(v36m2T('v36m2_snip_cancel')); });
    };
    body.querySelector('[data-snip="demo"]').onclick = function () {
      var g = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      g.addColorStop(0, '#0067c0'); g.addColorStop(1, '#8b5cf6');
      ctx.fillStyle = g; ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = 'rgba(255,255,255,.16)'; ctx.fillRect(40, 40, canvas.width - 80, canvas.height - 80);
      ctx.fillStyle = '#fff'; ctx.font = 'bold 28px Segoe UI'; ctx.textAlign = 'left';
      ctx.fillText('Winexplore 60a', 70, 110);
      ctx.font = '15px Segoe UI'; ctx.fillText(v36m2T('v36m2_snip_demo'), 70, 145);
      V36M2_SNIP.url = canvas.toDataURL('image/png');
      hint.textContent = v36m2T('v36m2_snip_done');
    };
    body.querySelector('[data-snip="save"]').onclick = function () {
      if (!V36M2_SNIP.url) { toast(v36m2T('v36m2_snip_first')); return; }
      v36m2Download(V36M2_SNIP.url, 'winexplore-snip.png');
    };
  }

  /* ---------- Paint ---------- */
  var V36M2_PAINT = { drawing: false, color: V36M2.s.paintColor, size: V36M2.s.paintSize, erase: false };
  function v36m2RenderPaint(body) {
    if (!body) return;
    body.className = 'v29-app v36m2-paint';
    body.innerHTML = v36m2Head(v36m2T('app_paint2'), v36m2T('v36m2_paint_sub'), '<span class="v36m2-chip">CANVAS</span>') +
      '<div class="v36m2-toolbar"><input id="v36m2Color" type="color" value="' + V36M2_PAINT.color + '">' +
      '<input id="v36m2Size" type="range" min="1" max="20" value="' + V36M2_PAINT.size + '">' +
      '<button data-paint="pen">' + v36m2T('v36m2_pen') + '</button>' +
      '<button data-paint="erase">' + v36m2T('v36m2_erase') + '</button>' +
      '<button data-paint="clear">' + v36m2T('v36m2_clear') + '</button>' +
      '<button data-paint="save">' + v36m2T('v36m2_save_png') + '</button></div>' +
      '<canvas id="v36m2PaintCanvas" width="760" height="420"></canvas>';
    var canvas = body.querySelector('#v36m2PaintCanvas'), ctx = canvas.getContext('2d');
    ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    function pos(e) { var r = canvas.getBoundingClientRect(); return { x: (e.clientX - r.left) * canvas.width / r.width, y: (e.clientY - r.top) * canvas.height / r.height }; }
    canvas.onmousedown = function (e) {
      V36M2_PAINT.drawing = true; var p = pos(e); ctx.beginPath(); ctx.moveTo(p.x, p.y);
    };
    canvas.onmousemove = function (e) {
      if (!V36M2_PAINT.drawing) return;
      var p = pos(e);
      ctx.strokeStyle = V36M2_PAINT.erase ? '#fff' : V36M2_PAINT.color;
      ctx.lineWidth = V36M2_PAINT.erase ? V36M2_PAINT.size * 3 : V36M2_PAINT.size;
      ctx.lineTo(p.x, p.y); ctx.stroke();
    };
    window.addEventListener('mouseup', function () { V36M2_PAINT.drawing = false; });
    body.querySelector('#v36m2Color').oninput = function () { V36M2_PAINT.color = this.value; V36M2.s.paintColor = this.value; v36m2Save(); V36M2_PAINT.erase = false; };
    body.querySelector('#v36m2Size').oninput = function () { V36M2_PAINT.size = Number(this.value); V36M2.s.paintSize = this.value; v36m2Save(); };
    body.querySelector('[data-paint="pen"]').onclick = function () { V36M2_PAINT.erase = false; };
    body.querySelector('[data-paint="erase"]').onclick = function () { V36M2_PAINT.erase = true; };
    body.querySelector('[data-paint="clear"]').onclick = function () { ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, canvas.width, canvas.height); };
    body.querySelector('[data-paint="save"]').onclick = function () { v36m2Download(canvas.toDataURL('image/png'), 'winexplore-paint.png'); };
  }

  /* ---------- Desktop Organizer ---------- */
  function v36m2RenderOrganizer(body) {
    if (!body) return;
    body.className = 'v29-app v36m2-organizer';
    var icons = document.querySelectorAll('#desktopIcons .desk-icon');
    body.innerHTML = v36m2Head(v36m2T('app_deskorganizer'), v36m2T('v36m2_org_sub'), '<span class="v36m2-chip">' + icons.length + '</span>') +
      '<div class="v36m2-toolbar"><select id="v36m2OrgMode"><option value="name">' + v36m2T('v36m2_by_name') + '</option><option value="type">' + v36m2T('v36m2_by_type') + '</option></select>' +
      '<button data-org="sort">' + v36m2T('v36m2_sort') + '</button><button data-org="reset">' + v36m2T('v36m2_reset') + '</button></div>' +
      '<div class="v36m2-org-grid">' + Array.prototype.map.call(icons, function (el) {
        return '<div class="v36m2-org-item"><span>' + (el.querySelector('svg') || '').outerHTML + '</span><b>' + v36m2Esc(el.textContent.trim()) + '</b></div>';
      }).join('') + '</div>';
    var mode = body.querySelector('#v36m2OrgMode');
    mode.value = V36M2.s.organizeMode;
    mode.onchange = function () { V36M2.s.organizeMode = mode.value; v36m2Save(); };
    body.querySelector('[data-org="sort"]').onclick = function () {
      var host = document.getElementById('desktopIcons');
      var arr = Array.prototype.slice.call(host.querySelectorAll('.desk-icon'));
      arr.sort(function (a, b) {
        var an = a.textContent.trim(), bn = b.textContent.trim();
        if (V36M2.s.organizeMode === 'type') return (a.dataset.open || '').localeCompare(b.dataset.open || '') || an.localeCompare(bn);
        return an.localeCompare(bn);
      });
      arr.forEach(function (el) { host.appendChild(el); });
      toast(v36m2T('v36m2_org_done'));
      v36m2RenderOrganizer(body);
    };
    body.querySelector('[data-org="reset"]').onclick = function () {
      var host = document.getElementById('desktopIcons');
      Array.prototype.slice.call(host.querySelectorAll('.desk-icon')).reverse().forEach(function (el) { host.appendChild(el); });
      toast(v36m2T('v36m2_org_reset'));
      v36m2RenderOrganizer(body);
    };
  }

  /* ---------- Video Hub ---------- */
  var V36M2_VIDEO = { url: '', name: '', tasks: [] };
  function v36m2VideoToolbar(id) {
    return '<div class="v36m2-toolbar"><label class="v36m2-upload">' + v36m2T('v36m2_upload_video') +
      '<input type="file" accept="video/*" id="' + id + '" hidden></label></div>';
  }
  function v36m2RenderVideoHub(body) {
    if (!body) return;
    body.className = 'v29-app v36m2-video';
    body.innerHTML = v36m2Head(v36m2T('app_videohub'), v36m2T('v36m2_video_sub'), '<span class="v36m2-chip">LOCAL</span>') +
      v36m2VideoToolbar('v36m2VideoInput') +
      '<div class="v36m2-video-layout"><div><video id="v36m2Video" controls playsinline></video>' +
      '<canvas id="v36m2Thumb" width="320" height="180"></canvas></div>' +
      '<div class="v36m2-tasks"><b>' + v36m2T('v36m2_tasks') + '</b><div id="v36m2TaskList">' + v36m2TaskHtml() + '</div>' +
      '<button data-video="thumb">' + v36m2T('v36m2_make_thumb') + '</button>' +
      '<button data-video="info">' + v36m2T('v36m2_make_info') + '</button>' +
      '<button data-video="notes">' + v36m2T('v36m2_make_notes') + '</button></div></div>';
    var input = body.querySelector('#v36m2VideoInput'), video = body.querySelector('#v36m2Video');
    input.onchange = function () {
      var f = input.files[0]; if (!f) return;
      if (V36M2_VIDEO.url) URL.revokeObjectURL(V36M2_VIDEO.url);
      V36M2_VIDEO.url = URL.createObjectURL(f); V36M2_VIDEO.name = f.name; V36M2_VIDEO.tasks = [];
      video.src = V36M2_VIDEO.url;
      video.onloadedmetadata = function () {
        V36M2_VIDEO.tasks.push(v36m2T('v36m2_task_loaded') + ': ' + Math.round(video.duration) + 's');
        body.querySelector('#v36m2TaskList').innerHTML = v36m2TaskHtml();
      };
      toast(v36m2T('v36m2_video_loaded'));
    };
    body.querySelector('[data-video="thumb"]').onclick = function () {
      if (!video.videoWidth) { toast(v36m2T('v36m2_video_first')); return; }
      var c = body.querySelector('#v36m2Thumb'); c.getContext('2d').drawImage(video, 0, 0, c.width, c.height);
      V36M2_VIDEO.tasks.push(v36m2T('v36m2_task_thumb')); body.querySelector('#v36m2TaskList').innerHTML = v36m2TaskHtml();
    };
    body.querySelector('[data-video="info"]').onclick = function () {
      if (!video.videoWidth) { toast(v36m2T('v36m2_video_first')); return; }
      V36M2_VIDEO.tasks.push(v36m2T('v36m2_task_info') + ': ' + video.videoWidth + '×' + video.videoHeight);
      body.querySelector('#v36m2TaskList').innerHTML = v36m2TaskHtml();
    };
    body.querySelector('[data-video="notes"]').onclick = function () {
      V36M2_VIDEO.tasks.push(v36m2T('v36m2_task_notes') + ': ' + V36M2_VIDEO.name);
      body.querySelector('#v36m2TaskList').innerHTML = v36m2TaskHtml();
    };
  }
  function v36m2TaskHtml() {
    return V36M2_VIDEO.tasks.length ? V36M2_VIDEO.tasks.map(function (x) { return '<div>' + v36m2Esc(x) + '</div>'; }).join('') : '<div class="v36m2-hint">' + v36m2T('v36m2_no_tasks') + '</div>';
  }

  /* ---------- Video Cut ---------- */
  var V36M2_CUT = { url: '', name: '', recorder: null };
  function v36m2RenderVideoCut(body) {
    if (!body) return;
    body.className = 'v29-app v36m2-video v36m2-cut';
    body.innerHTML = v36m2Head(v36m2T('app_videocut'), v36m2T('v36m2_cut_sub'), '<span class="v36m2-chip">WEBM</span>') +
      v36m2VideoToolbar('v36m2CutInput') +
      '<video id="v36m2CutVideo" controls playsinline></video>' +
      '<div class="v36m2-cut-row"><label>' + v36m2T('v36m2_start') + '<input id="v36m2Start" type="range" min="0" max="10" step="0.1" value="0"></label>' +
      '<label>' + v36m2T('v36m2_end') + '<input id="v36m2End" type="range" min="0" max="10" step="0.1" value="5"></label></div>' +
      '<div class="v36m2-toolbar"><button data-cut="preview">' + v36m2T('v36m2_preview_clip') + '</button>' +
      '<button data-cut="export">' + v36m2T('v36m2_export_clip') + '</button><span id="v36m2CutStatus"></span></div>';
    var input = body.querySelector('#v36m2CutInput'), video = body.querySelector('#v36m2CutVideo');
    var start = body.querySelector('#v36m2Start'), end = body.querySelector('#v36m2End'), status = body.querySelector('#v36m2CutStatus');
    input.onchange = function () {
      var f = input.files[0]; if (!f) return;
      if (V36M2_CUT.url) URL.revokeObjectURL(V36M2_CUT.url);
      V36M2_CUT.url = URL.createObjectURL(f); V36M2_CUT.name = f.name; video.src = V36M2_CUT.url;
      video.onloadedmetadata = function () { start.max = end.max = video.duration; end.value = Math.min(5, video.duration); };
    };
    body.querySelector('[data-cut="preview"]').onclick = function () {
      if (!video.src) { toast(v36m2T('v36m2_video_first')); return; }
      video.currentTime = Number(start.value); video.play();
      var check = setInterval(function () {
        if (video.currentTime >= Number(end.value) || video.paused) { video.pause(); clearInterval(check); }
      }, 100);
    };
    body.querySelector('[data-cut="export"]').onclick = function () {
      if (!video.src) { toast(v36m2T('v36m2_video_first')); return; }
      if (!video.captureStream || typeof MediaRecorder === 'undefined') { toast(v36m2T('v36m2_cut_unsupported')); return; }
      var s = Number(start.value), e = Number(end.value);
      if (e <= s) { toast(v36m2T('v36m2_cut_range')); return; }
      var stream = video.captureStream(), chunks = [];
      try { V36M2_CUT.recorder = new MediaRecorder(stream, { mimeType: 'video/webm' }); }
      catch (err) { toast(v36m2T('v36m2_cut_unsupported')); return; }
      V36M2_CUT.recorder.ondataavailable = function (ev) { if (ev.data.size) chunks.push(ev.data); };
      V36M2_CUT.recorder.onstop = function () {
        var blob = new Blob(chunks, { type: 'video/webm' }), url = URL.createObjectURL(blob);
        v36m2Download(url, 'winexplore-clip.webm'); status.textContent = v36m2T('v36m2_cut_done');
      };
      video.currentTime = s; video.play(); V36M2_CUT.recorder.start();
      status.textContent = v36m2T('v36m2_cutting');
      setTimeout(function () { if (V36M2_CUT.recorder.state !== 'inactive') V36M2_CUT.recorder.stop(); video.pause(); }, (e - s) * 1000);
    };
  }

  /* ---------- Notepad Save-As patch ---------- */
  var v36m2NotepadOld = AppWindows._renderNotepad;
  AppWindows._renderNotepad = function (body, opts) {
    v36m2NotepadOld.call(this, body, opts);
    var bar = body.querySelector('.np__bar'); if (!bar || !V36M2.s.notepadSaveAs) return;
    var saveAs = document.createElement('button');
    saveAs.className = 'np__btn v36m2-np-btn'; saveAs.textContent = v36m2T('v36m2_save_as');
    var openLocal = document.createElement('button');
    openLocal.className = 'np__btn v36m2-np-btn'; openLocal.textContent = v36m2T('v36m2_open_local');
    var file = document.createElement('input'); file.type = 'file'; file.accept = '.txt,.md,.json,.js,.css,.html'; file.hidden = true;
    bar.appendChild(saveAs); bar.appendChild(openLocal); bar.appendChild(file);
    saveAs.onclick = function () {
      var name = (body.querySelector('#npName').value || 'notes.txt').trim() || 'notes.txt';
      var text = body.querySelector('#npArea').value || '';
      var url = URL.createObjectURL(new Blob([text], { type: 'text/plain;charset=utf-8' }));
      v36m2Download(url, name); toast(v36m2T('v36m2_save_as_done'));
    };
    openLocal.onclick = function () { file.click(); };
    file.onchange = function () {
      var f = file.files[0]; if (!f) return;
      var reader = new FileReader();
      reader.onload = function () {
        body.querySelector('#npName').value = f.name;
        body.querySelector('#npArea').value = reader.result || '';
        body.querySelector('#npArea').dispatchEvent(new Event('input', { bubbles: true }));
        toast(v36m2T('v36m2_open_local_done'));
      };
      reader.readAsText(f);
    };
  };

  /* ---------- F11 fullscreen ---------- */
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'F11') return;
    e.preventDefault();
    if (document.fullscreenElement) document.exitFullscreen();
    else if (document.documentElement.requestFullscreen) document.documentElement.requestFullscreen();
  });

  /* ---------- 注册 ---------- */
  var v36m2RenderOld = AppWindows._renderContent;
  AppWindows._renderContent = function (win, type, opts) {
    if (type === 'sniptool') return v36m2RenderSnip(win.querySelector('.win-body'));
    if (type === 'paint2') return v36m2RenderPaint(win.querySelector('.win-body'));
    if (type === 'deskorganizer') return v36m2RenderOrganizer(win.querySelector('.win-body'));
    if (type === 'videohub') return v36m2RenderVideoHub(win.querySelector('.win-body'));
    if (type === 'videocut') return v36m2RenderVideoCut(win.querySelector('.win-body'));
    return v36m2RenderOld.call(this, win, type, opts);
  };
  var v36m2TitleOld = AppWindows._defaultTitle;
  AppWindows._defaultTitle = function (type) {
    if (type === 'sniptool') return v36m2T('app_sniptool');
    if (type === 'paint2') return v36m2T('app_paint2');
    if (type === 'deskorganizer') return v36m2T('app_deskorganizer');
    if (type === 'videohub') return v36m2T('app_videohub');
    if (type === 'videocut') return v36m2T('app_videocut');
    return v36m2TitleOld.call(this, type);
  };
  var v36m2IconOld = AppWindows._defaultIcon;
  AppWindows._defaultIcon = function (type) {
    if (type === 'sniptool') return v36m2Icon('#0f9d58', 'SC');
    if (type === 'paint2') return v36m2Icon('#e3008c', 'ART');
    if (type === 'deskorganizer') return v36m2Icon('#f0a500', 'ORG');
    if (type === 'videohub') return v36m2Icon('#8b5cf6', 'VID');
    if (type === 'videocut') return v36m2Icon('#c4312b', 'CUT');
    return v36m2IconOld.call(this, type);
  };
  if (typeof V27 !== 'undefined') V27.types = V27.types.concat(V36M2.types);
  if (typeof V231_CATS !== 'undefined') {
    V231_CATS.sniptool = 'creative'; V231_CATS.paint2 = 'creative';
    V231_CATS.deskorganizer = 'system'; V231_CATS.videohub = 'creative'; V231_CATS.videocut = 'creative';
  }

  /* ---------- 设置页 ---------- */
  if (typeof V34B2_PAGES !== 'undefined') {
    V34B2_PAGES.splice(1, 0, ['m2tools', 'set_m2tools', '<svg viewBox="0 0 16 16"><rect x="2" y="2" width="12" height="12" rx="2" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M5 5h6M5 8h6M5 11h4" stroke="currentColor" stroke-width="1.2"/></svg>']);
  }
  var v36m2BuildOld = v34b2BuildPage;
  v34b2BuildPage = function (body, page) {
    if (page === 'm2tools' && typeof v34b2Group === 'function') {
      var h = {}; V34B2.handlers = h;
      h.snip = function () { AppWindows.open('sniptool'); };
      h.paint = function () { AppWindows.open('paint2'); };
      h.organize = function () { AppWindows.open('deskorganizer'); };
      h.video = function () { AppWindows.open('videohub'); };
      h.cut = function () { AppWindows.open('videocut'); };
      h.saveas = function (v) { V36M2.s.notepadSaveAs = v; v36m2Save(); };
      h.fullscreen = function () { if (document.documentElement.requestFullscreen) document.documentElement.requestFullscreen(); };
      return [v34b2Group(_t('set_m2tools'), [
        v34b2Link('snip', _t('app_sniptool'), _t('v36m2_link_snip_d')),
        v34b2Link('paint', _t('app_paint2'), _t('v36m2_link_paint_d')),
        v34b2Link('organize', _t('app_deskorganizer'), _t('v36m2_link_org_d')),
        v34b2Link('video', _t('app_videohub'), _t('v36m2_link_video_d')),
        v34b2Link('cut', _t('app_videocut'), _t('v36m2_link_cut_d')),
        v34b2Switch('saveas', _t('v36m2_save_as'), _t('v36m2_saveas_d'), V36M2.s.notepadSaveAs),
        v34b2Link('fullscreen', _t('v36m2_f11'), _t('v36m2_f11_d'))
      ])];
    }
    return v36m2BuildOld.call(this, body, page);
  };

  /* ---------- 诊断与命令面板 ---------- */
  var v36m2ChecksOld = v34bChecks;
  v34bChecks = function () {
    return v36m2ChecksOld().concat([
      ['v36m2_c_snip', typeof v36m2RenderSnip === 'function'],
      ['v36m2_c_paint', typeof v36m2RenderPaint === 'function'],
      ['v36m2_c_video', typeof v36m2RenderVideoHub === 'function' && typeof v36m2RenderVideoCut === 'function']
    ]);
  };
  var v36m2CmdsOld = v27Commands;
  v27Commands = function () {
    return v36m2CmdsOld().concat([
      { id: 'app:sniptool', group: 'apps', label: _t('app_sniptool'), mark: 'SC' },
      { id: 'app:paint2', group: 'apps', label: _t('app_paint2'), mark: 'ART' },
      { id: 'app:deskorganizer', group: 'apps', label: _t('app_deskorganizer'), mark: 'ORG' },
      { id: 'app:videohub', group: 'apps', label: _t('app_videohub'), mark: 'VID' },
      { id: 'app:videocut', group: 'apps', label: _t('app_videocut'), mark: 'CUT' }
    ]);
  };

  document.addEventListener('langchange', function () {
    $$('.app-window').forEach(function (win) {
      if (V36M2.types.indexOf(win.dataset.type) >= 0) AppWindows._renderContent(win, win.dataset.type, {});
    });
  });
