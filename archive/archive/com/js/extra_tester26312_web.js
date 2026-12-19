  /* ============================================================
     Windows Simulator Tester 26312.0123
     Real device connection, audio playback, imports, Night 2.0,
     home-grown Bang search engine and headphone output.
     ============================================================ */
  var VTESTER26312 = {
    version: '36.0.26312.0123',
    release: 'Devices, Audio & Bang Search',
    types: ['devicecenter', 'audioplayer', 'importhub', 'night2', 'bangsearch', 'connecthub'],
    key: 'win11_tester26312_state'
  };
  var V26312_GROUPS = {
    devices: ['deviceBluetooth', 'deviceUsb', 'deviceMedia', 'deviceMidi'],
    media: ['audioPlay', 'audioWave', 'audioSink', 'audioTone', 'importAudio', 'importPreview', 'importList'],
    night: ['nightMode2', 'nightSchedule', 'nightSystem', 'nightWarm'],
    search: ['bangSearch', 'bangHistory', 'bangShortcut', 'hubAudit']
  };
  var V26312_ORDER = ['devices', 'media', 'night', 'search'];
  var V26312_DEFAULT = {};
  V26312_ORDER.forEach(function (g) {
    V26312_GROUPS[g].forEach(function (k) { V26312_DEFAULT[k] = true; });
  });
  var V26312_KEYS = Object.keys(V26312_DEFAULT);
  var V26312 = {
    s: {
      flags: {}, devices: [], imports: [],
      audio: { name: '', playing: false, volume: 70, sink: '', loop: false },
      night: { mode: 'off', start: 19, end: 6, warm: 30, brightness: 100, contrast: 100, tone: 'blue' },
      bang: { history: [], queries: 0, hits: 0 }
    },
    objectUrls: [], audioEl: null, toneTimer: null, nightTimer: null, mediaStream: null
  };

  function v26312T(k, ctx) {
    var v = _t(k, ctx) || k;
    if (ctx && typeof ctx === 'object') {
      Object.keys(ctx).forEach(function (key) { v = String(v).split('{' + key + '}').join(String(ctx[key])); });
    }
    return v;
  }
  function v26312Esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function v26312Toast(msg) { if (typeof toast === 'function') { try { toast(msg); } catch (e) {} } }
  function v26312Flag(k) {
    return Object.prototype.hasOwnProperty.call(V26312.s.flags, k) ? V26312.s.flags[k] === true : V26312_DEFAULT[k] === true;
  }
  function v26312SetFlag(k, on) {
    if (V26312_KEYS.indexOf(k) < 0) return false;
    V26312.s.flags[k] = !!on;
    v26312Save(); v26312ApplyNight();
    return true;
  }
  function v26312OnCount() { return V26312_KEYS.filter(v26312Flag).length; }
  function v26312Save() { try { localStorage.setItem(VTESTER26312.key, JSON.stringify(V26312.s)); } catch (e) {} }
  function v26312Load() {
    V26312.s = {
      flags: {}, devices: [], imports: [],
      audio: { name: '', playing: false, volume: 70, sink: '', loop: false },
      night: { mode: 'off', start: 19, end: 6, warm: 30, brightness: 100, contrast: 100, tone: 'blue' },
      bang: { history: [], queries: 0, hits: 0 }
    };
    V26312_KEYS.forEach(function (k) { V26312.s.flags[k] = true; });
    try {
      var raw = JSON.parse(localStorage.getItem(VTESTER26312.key) || '{}');
      if (raw && typeof raw === 'object') {
        V26312_KEYS.forEach(function (k) {
          if (raw.flags && typeof raw.flags[k] === 'boolean') V26312.s.flags[k] = raw.flags[k];
        });
        ['devices', 'imports'].forEach(function (k) {
          if (Array.isArray(raw[k])) V26312.s[k] = raw[k].slice(0, 60).filter(function (x) { return x && typeof x === 'object'; });
        });
        if (raw.audio && typeof raw.audio === 'object') {
          Object.keys(V26312.s.audio).forEach(function (k) {
            if (typeof raw.audio[k] === typeof V26312.s.audio[k]) V26312.s.audio[k] = raw.audio[k];
          });
        }
        if (raw.night && typeof raw.night === 'object') {
          Object.keys(V26312.s.night).forEach(function (k) {
            if (typeof raw.night[k] === typeof V26312.s.night[k]) V26312.s.night[k] = raw.night[k];
          });
        }
        if (raw.bang && typeof raw.bang === 'object') {
          if (Array.isArray(raw.bang.history)) V26312.s.bang.history = raw.bang.history.slice(0, 12);
          if (typeof raw.bang.queries === 'number') V26312.s.bang.queries = raw.bang.queries;
          if (typeof raw.bang.hits === 'number') V26312.s.bang.hits = raw.bang.hits;
        }
      }
    } catch (e) {}
    v26312Save();
  }
  function v26312Download(data, name) {
    try {
      var url = URL.createObjectURL(new Blob([data], { type: 'application/json;charset=utf-8' }));
      var a = document.createElement('a'); a.href = url; a.download = name;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
    } catch (e) {}
  }
  function v26312Head(title, sub, chip) {
    return '<div class="v26312-head"><div><h2>' + v26312Esc(title) + '</h2><p>' + v26312Esc(sub) + '</p></div>' +
      '<span class="v26312-chip">' + v26312Esc(chip || '26312') + '</span></div>';
  }
  function v26312Body(body, cls, html) {
    if (!body) return;
    body.className = 'v29-app tester26312-app ' + cls;
    body.innerHTML = html;
  }
  function v26312BindExport(body, id, data) {
    var b = body.querySelector(id);
    if (b) b.onclick = function () {
      v26312Download(JSON.stringify(data(), null, 2), 'tester-26312-' + id.slice(1) + '.json');
      v26312Toast(v26312T('v26312_exported'));
    };
  }
  function v26312AddDevice(kind, name, id, extra) {
    var d = {
      id: v26312Uid('dev'), kind: String(kind || 'device'), name: String(name || v26312T('v26312_unknown')).slice(0, 90),
      deviceId: String(id || '').slice(0, 90), extra: String(extra || ''), at: new Date().toLocaleString(), connected: true
    };
    V26312.s.devices.unshift(d);
    V26312.s.devices = V26312.s.devices.slice(0, 40);
    v26312Save();
    return d;
  }
  function v26312Uid(p) { return p + '-' + Date.now().toString(36) + '-' + Math.floor(Math.random() * 100000).toString(36); }

  /* ============================================================
     1. Device Center — real browser-exposed device APIs
     ============================================================ */
  function v26312RenderDevices(body) {
    var caps = [
      ['v26312_cap_media', !!(navigator.mediaDevices && navigator.mediaDevices.enumerateDevices)],
      ['v26312_cap_bt', !!(navigator.bluetooth && navigator.bluetooth.requestDevice)],
      ['v26312_cap_usb', !!(navigator.usb && navigator.usb.requestDevice)],
      ['v26312_cap_midi', typeof navigator.requestMIDIAccess === 'function'],
      ['v26312_cap_sink', typeof HTMLAudioElement !== 'undefined' && typeof HTMLAudioElement.prototype.setSinkId === 'function']
    ];
    var rows = V26312.s.devices.map(function (d) {
      return '<div class="v26312-row"><div class="v26312-rowtop"><b>' + v26312Esc(d.name) + '</b>' +
        '<span class="v26312-tag">' + v26312Esc(d.kind) + '</span></div>' +
        '<p>' + v26312Esc(d.extra || d.deviceId || '') + '</p><small>' + v26312Esc(d.at) + '</small>' +
        '<div class="v26312-mini"><button data-disconnect="' + v26312Esc(d.id) + '">' + v26312T('v26312_disconnect') + '</button></div></div>';
    }).join('') || '<div class="v26312-empty">' + v26312T('v26312_empty') + '</div>';
    v26312Body(body, 'v26312-devices',
      v26312Head(v26312T('app_devicecenter'), v26312T('v26312_devices_sub'), V26312.s.devices.length + ' DEV') +
      '<div class="v26312-caps">' + caps.map(function (c) {
        return '<div><span>' + v26312Esc(v26312T(c[0])) + '</span><b class="' + (c[1] ? 'ok' : 'bad') + '">' +
          v26312Esc(v26312T(c[1] ? 'v26312_supported' : 'v26312_unsupported')) + '</b></div>';
      }).join('') + '</div>' +
      '<div class="v26312-actions"><button id="v26312ScanMedia">' + v26312T('v26312_scan_media') + '</button>' +
      '<button id="v26312Bt">' + v26312T('v26312_bt') + '</button>' +
      '<button id="v26312Usb">' + v26312T('v26312_usb') + '</button>' +
      '<button id="v26312Midi">' + v26312T('v26312_midi') + '</button>' +
      '<button id="v26312DevExport">' + v26312T('v26312_export') + '</button></div>' +
      '<div class="v26312-list">' + rows + '</div>' +
      '<p class="v26312-note">' + v26312Esc(v26312T('v26312_devices_note')) + '</p>');
    var scan = body.querySelector('#v26312ScanMedia');
    if (scan) scan.onclick = function () {
      if (!v26312Flag('deviceMedia') || !navigator.mediaDevices || !navigator.mediaDevices.enumerateDevices) {
        v26312Toast(v26312T('v26312_unsupported')); return;
      }
      navigator.mediaDevices.enumerateDevices().then(function (list) {
        (list || []).forEach(function (d) {
          v26312AddDevice(d.kind || 'media', d.label || v26312T('v26312_media_dev'), d.deviceId,
            v26312T('v26312_groups', { n: d.groupId ? String(d.groupId).slice(0, 8) : '-' }));
        });
        v26312RenderDevices(body);
        v26312Toast(v26312T('v26312_scanned', { n: (list || []).length }));
      }).catch(function () { v26312Toast(v26312T('v26312_denied')); });
    };
    var bt = body.querySelector('#v26312Bt');
    if (bt) bt.onclick = function () {
      if (!v26312Flag('deviceBluetooth') || !navigator.bluetooth) { v26312Toast(v26312T('v26312_unsupported')); return; }
      navigator.bluetooth.requestDevice({ acceptAllDevices: true }).then(function (d) {
        V26312._bt = d;
        v26312AddDevice('bluetooth', d.name || v26312T('v26312_unknown'), d.id, v26312T('v26312_bt_dev'));
        v26312RenderDevices(body);
      }).catch(function () { v26312Toast(v26312T('v26312_denied')); });
    };
    var usb = body.querySelector('#v26312Usb');
    if (usb) usb.onclick = function () {
      if (!v26312Flag('deviceUsb') || !navigator.usb) { v26312Toast(v26312T('v26312_unsupported')); return; }
      navigator.usb.requestDevice({ filters: [] }).then(function (d) {
        v26312AddDevice('usb', d.productName || v26312T('v26312_unknown'), d.serialNumber || '',
          'VID ' + d.vendorId + ' / PID ' + d.productId);
        v26312RenderDevices(body);
      }).catch(function () { v26312Toast(v26312T('v26312_denied')); });
    };
    var midi = body.querySelector('#v26312Midi');
    if (midi) midi.onclick = function () {
      if (!v26312Flag('deviceMidi') || typeof navigator.requestMIDIAccess !== 'function') {
        v26312Toast(v26312T('v26312_unsupported')); return;
      }
      navigator.requestMIDIAccess().then(function (access) {
        var inputs = access.inputs ? Array.from(access.inputs.values()) : [];
        inputs.forEach(function (d) { v26312AddDevice('midi', d.name || v26312T('v26312_unknown'), d.id, v26312T('v26312_midi_dev')); });
        v26312RenderDevices(body);
        v26312Toast(v26312T('v26312_scanned', { n: inputs.length }));
      }).catch(function () { v26312Toast(v26312T('v26312_denied')); });
    };
    body.querySelectorAll('[data-disconnect]').forEach(function (b) {
      b.onclick = function () {
        var d = V26312.s.devices.filter(function (x) { return x.id === b.dataset.disconnect; })[0];
        if (d && d.kind === 'bluetooth' && V26312._bt && V26312._bt.gatt) {
          try { V26312._bt.gatt.disconnect(); } catch (e) {}
        }
        V26312.s.devices = V26312.s.devices.filter(function (x) { return x.id !== (d && d.id); });
        v26312Save(); v26312RenderDevices(body);
      };
    });
    v26312BindExport(body, '#v26312DevExport', function () { return { build: VTESTER26312.version, devices: V26312.s.devices }; });
  }

  /* ============================================================
     2. Audio Player — real file playback + headphone sink
     ============================================================ */
  function v26312Outputs() {
    var out = [];
    if (!navigator.mediaDevices || !navigator.mediaDevices.enumerateDevices) return out;
    navigator.mediaDevices.enumerateDevices().then(function (list) {
      out = (list || []).filter(function (d) { return d.kind === 'audiooutput'; });
      V26312.outputs = out;
    }).catch(function () { V26312.outputs = []; });
    return out;
  }
  function v26312EnsureAudio() {
    if (V26312.audioEl) return V26312.audioEl;
    try {
      var a = document.createElement('audio');
      a.id = 'v26312Audio';
      a.preload = 'metadata';
      a.volume = (V26312.s.audio.volume || 70) / 100;
      a.addEventListener('ended', function () {
        V26312.s.audio.playing = false;
        if (V26312.s.audio.loop) { try { a.currentTime = 0; a.play(); } catch (e) {} }
        v26312Save();
      });
      V26312.audioEl = a;
      return a;
    } catch (e) { return null; }
  }
  function v26312MakeTone(freq, seconds) {
    try {
      var rate = 44100, n = Math.floor(rate * seconds), buf = new ArrayBuffer(44 + n * 2), view = new DataView(buf);
      function str(off, s) { for (var i = 0; i < s.length; i++) view.setUint8(off + i, s.charCodeAt(i)); }
      str(0, 'RIFF'); view.setUint32(4, 36 + n * 2, true); str(8, 'WAVE'); str(12, 'fmt ');
      view.setUint32(16, 16, true); view.setUint16(20, 1, true); view.setUint16(22, 1, true);
      view.setUint32(24, rate, true); view.setUint32(28, rate * 2, true);
      view.setUint16(32, 2, true); view.setUint16(34, 16, true); str(36, 'data'); view.setUint32(40, n * 2, true);
      for (var i = 0; i < n; i++) {
        var v = Math.sin(2 * Math.PI * freq * i / rate) * 0.22;
        view.setInt16(44 + i * 2, Math.max(-32767, Math.min(32767, v * 32767)), true);
      }
      return new Blob([buf], { type: 'audio/wav' });
    } catch (e) { return null; }
  }
  function v26312PlayTone() {
    if (!v26312Flag('audioTone')) return;
    var blob = v26312MakeTone(660, 1.1);
    if (!blob) { v26312Toast(v26312T('v26312_unsupported')); return; }
    var a = v26312EnsureAudio();
    if (!a) return;
    var url = URL.createObjectURL(blob);
    V26312.objectUrls.push(url);
    a.src = url; a.loop = false;
    V26312.s.audio.name = v26312T('v26312_tone_test');
    v26312Save();
    if (V26312.s.audio.sink && typeof a.setSinkId === 'function') {
      try { a.setSinkId(V26312.s.audio.sink).catch(function () {}); } catch (e) {}
    }
    try { a.play().then(function () { V26312.s.audio.playing = true; }).catch(function () {}); } catch (e) {}
  }
  function v26312RenderAudio(body) {
    var a = v26312EnsureAudio();
    var outputs = v26312Outputs();
    var sinkOpts = '<option value="">' + v26312T('v26312_default_output') + '</option>' + outputs.map(function (d) {
      return '<option value="' + v26312Esc(d.deviceId || '') + '" ' + (V26312.s.audio.sink === d.deviceId ? 'selected' : '') + '>' +
        v26312Esc(d.label || v26312T('v26312_headphones')) + '</option>';
    }).join('');
    v26312Body(body, 'v26312-audio',
      v26312Head(v26312T('app_audioplayer'), v26312T('v26312_audio_sub'), V26312.s.audio.playing ? 'PLAY' : 'IDLE') +
      '<div class="v26312-player"><div class="v26312-now"><b>' + v26312Esc(V26312.s.audio.name || v26312T('v26312_no_track')) + '</b>' +
      '<span>' + v26312Esc(v26312T('v26312_output') + ': ' + (V26312.s.audio.sink ? v26312T('v26312_headphones') : v26312T('v26312_default_output'))) + '</span></div>' +
      '<div class="v26312-wave" id="v26312Wave">' + Array.from({ length: 28 }, function (_, i) {
        return '<i style="height:' + (8 + (i * 7 % 26)) + '%"></i>';
      }).join('') + '</div>' +
      '<div class="v26312-actions"><label class="v26312-filebtn">' + v26312T('v26312_import_audio') +
      '<input type="file" id="v26312AudioFile" accept="audio/*" hidden></label>' +
      '<button id="v26312Play">' + v26312T('v26312_play') + '</button>' +
      '<button id="v26312Pause">' + v26312T('v26312_pause') + '</button>' +
      '<button id="v26312Stop">' + v26312T('v26312_stop') + '</button>' +
      '<button id="v26312Tone">' + v26312T('v26312_tone') + '</button>' +
      '<button id="v26312AudioExport">' + v26312T('v26312_export') + '</button></div>' +
      '<div class="v26312-params"><label>' + v26312T('v26312_volume') +
      '<input type="range" id="v26312Vol" min="0" max="100" value="' + V26312.s.audio.volume + '"></label>' +
      '<label>' + v26312T('v26312_output_device') + '<select id="v26312Sink">' + sinkOpts + '</select></label></div></div>' +
      '<p class="v26312-note">' + v26312Esc(v26312T('v26312_audio_note')) + '</p>');
    var file = body.querySelector('#v26312AudioFile');
    if (file) file.onchange = function () {
      var f = file.files && file.files[0];
      if (!f || !a) return;
      var url = URL.createObjectURL(f);
      V26312.objectUrls.push(url);
      a.src = url;
      V26312.s.audio.name = String(f.name).slice(0, 120);
      V26312.s.audio.playing = false;
      v26312Save(); v26312RenderAudio(body);
      v26312Toast(v26312T('v26312_imported'));
    };
    var play = body.querySelector('#v26312Play');
    if (play) play.onclick = function () {
      if (!v26312Flag('audioPlay') || !a || !a.src) { v26312Toast(v26312T('v26312_no_track')); return; }
      try { a.play().then(function () { V26312.s.audio.playing = true; v26312Save(); v26312RenderAudio(body); }).catch(function () {}); } catch (e) {}
    };
    var pause = body.querySelector('#v26312Pause');
    if (pause) pause.onclick = function () { if (a) { a.pause(); V26312.s.audio.playing = false; v26312Save(); v26312RenderAudio(body); } };
    var stop = body.querySelector('#v26312Stop');
    if (stop) stop.onclick = function () { if (a) { a.pause(); a.currentTime = 0; V26312.s.audio.playing = false; v26312Save(); v26312RenderAudio(body); } };
    var tone = body.querySelector('#v26312Tone');
    if (tone) tone.onclick = function () { v26312PlayTone(); v26312RenderAudio(body); };
    var vol = body.querySelector('#v26312Vol');
    if (vol) vol.oninput = function () {
      V26312.s.audio.volume = Number(vol.value);
      if (a) a.volume = V26312.s.audio.volume / 100;
      v26312Save();
    };
    var sink = body.querySelector('#v26312Sink');
    if (sink) sink.onchange = function () {
      V26312.s.audio.sink = sink.value;
      if (a && typeof a.setSinkId === 'function') {
        try { a.setSinkId(sink.value).then(function () { v26312Toast(v26312T('v26312_sink_set')); }).catch(function () { v26312Toast(v26312T('v26312_denied')); }); }
        catch (e) { v26312Toast(v26312T('v26312_unsupported')); }
      } else v26312Toast(v26312T('v26312_unsupported'));
      v26312Save(); v26312RenderAudio(body);
    };
    v26312BindExport(body, '#v26312AudioExport', function () {
      return { build: VTESTER26312.version, audio: V26312.s.audio, outputs: V26312.outputs || [] };
    });
  }

  /* ============================================================
     3. Import Hub — local file import with previews
     ============================================================ */
  function v26312Kind(file) {
    var t = String((file && file.type) || '').toLowerCase();
    if (t.indexOf('audio') === 0) return 'audio';
    if (t.indexOf('image') === 0) return 'image';
    if (t.indexOf('text') === 0 || /\.(txt|md|json|csv|js|css|html)$/i.test(String(file && file.name || ''))) return 'text';
    return 'other';
  }
  function v26312ImportFiles(files) {
    var added = 0;
    Array.prototype.forEach.call(files || [], function (f) {
      if (!f) return;
      var kind = v26312Kind(f);
      var rec = {
        id: v26312Uid('imp'), name: String(f.name || 'file').slice(0, 140), kind: kind,
        type: String(f.type || ''), size: Number(f.size) || 0, at: new Date().toLocaleString(), content: ''
      };
      if (kind === 'text' && f.size <= 120000 && typeof FileReader !== 'undefined') {
        var reader = new FileReader();
        reader.onload = function () { rec.content = String(reader.result || '').slice(0, 120000); v26312Save(); };
        reader.onerror = function () { v26312Toast(v26312T('v26312_import_fail')); };
        try { reader.readAsText(f); } catch (e) {}
      } else if ((kind === 'audio' || kind === 'image') && typeof URL.createObjectURL === 'function') {
        try {
          var url = URL.createObjectURL(f);
          V26312.objectUrls.push(url);
          rec.url = url;
        } catch (e) {}
      }
      V26312.s.imports.unshift(rec);
      added++;
    });
    V26312.s.imports = V26312.s.imports.slice(0, 40);
    v26312Save();
    if (added) v26312Toast(v26312T('v26312_imported_n', { n: added }));
  }
  function v26312RenderImport(body) {
    var rows = V26312.s.imports.map(function (r) {
      return '<div class="v26312-row"><div class="v26312-rowtop"><b>' + v26312Esc(r.name) + '</b>' +
        '<span class="v26312-tag">' + v26312Esc(r.kind) + '</span></div>' +
        '<p>' + v26312Esc(String(r.content || '').slice(0, 80) || v26312T('v26312_session_preview')) + '</p>' +
        '<small>' + v26312Esc(String(r.size)) + ' B · ' + v26312Esc(r.at) + '</small>' +
        '<div class="v26312-mini"><button data-preview="' + v26312Esc(r.id) + '">' + v26312T('v26312_preview') + '</button>' +
        '<button data-del-import="' + v26312Esc(r.id) + '">' + v26312T('v26312_delete') + '</button></div></div>';
    }).join('') || '<div class="v26312-empty">' + v26312T('v26312_empty') + '</div>';
    v26312Body(body, 'v26312-import',
      v26312Head(v26312T('app_importhub'), v26312T('v26312_import_sub'), V26312.s.imports.length + ' FILES') +
      '<label class="v26312-drop" id="v26312Drop"><b>' + v26312T('v26312_drop') + '</b>' +
      '<span>' + v26312T('v26312_drop_d') + '</span><input type="file" id="v26312Files" multiple hidden></label>' +
      '<div class="v26312-actions"><button id="v26312ImportClear">' + v26312T('v26312_clear') + '</button>' +
      '<button id="v26312ImportExport">' + v26312T('v26312_export') + '</button></div>' +
      '<div class="v26312-list">' + rows + '</div>' +
      '<p class="v26312-note">' + v26312Esc(v26312T('v26312_import_note')) + '</p>');
    var input = body.querySelector('#v26312Files');
    if (input) input.onchange = function () { v26312ImportFiles(input.files); v26312RenderImport(body); };
    var drop = body.querySelector('#v26312Drop');
    if (drop) {
      drop.ondragover = function (e) { e.preventDefault(); };
      drop.ondrop = function (e) {
        e.preventDefault();
        if (e.dataTransfer && e.dataTransfer.files) { v26312ImportFiles(e.dataTransfer.files); v26312RenderImport(body); }
      };
    }
    body.querySelectorAll('[data-preview]').forEach(function (b) {
      b.onclick = function () {
        var r = V26312.s.imports.filter(function (x) { return x.id === b.dataset.preview; })[0];
        if (!r) return;
        if (r.kind === 'text') v26312Toast(v26312T('v26312_preview_text', { n: r.name }));
        else if (r.kind === 'image' && r.url) window.open(r.url, '_blank', 'noopener,noreferrer');
        else if (r.kind === 'audio') {
          var a = v26312EnsureAudio();
          if (a && r.url) { a.src = r.url; V26312.s.audio.name = r.name; v26312Save(); v26312Toast(v26312T('v26312_send_audio')); }
        } else v26312Toast(v26312T('v26312_session_preview'));
      };
    });
    body.querySelectorAll('[data-del-import]').forEach(function (b) {
      b.onclick = function () {
        V26312.s.imports = V26312.s.imports.filter(function (x) { return x.id !== b.dataset.delImport; });
        v26312Save(); v26312RenderImport(body);
      };
    });
    var clear = body.querySelector('#v26312ImportClear');
    if (clear) clear.onclick = function () { V26312.s.imports = []; v26312Save(); v26312RenderImport(body); };
    v26312BindExport(body, '#v26312ImportExport', function () {
      return { build: VTESTER26312.version, imports: V26312.s.imports.map(function (r) {
        return { id: r.id, name: r.name, kind: r.kind, size: r.size, at: r.at };
      }) };
    });
  }

  /* ============================================================
     4. Night Mode 2.0 — schedule, system sync, warm tint
     ============================================================ */
  function v26312ShouldNight() {
    var n = V26312.s.night;
    if (n.mode === 'on') return true;
    if (n.mode === 'system') {
      try { return !!(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches); } catch (e) { return false; }
    }
    if (n.mode === 'auto') {
      var h = new Date().getHours(), start = Number(n.start) || 19, end = Number(n.end) || 6;
      return start > end ? (h >= start || h < end) : (h >= start && h < end);
    }
    return false;
  }
  function v26312ApplyNight() {
    var n = V26312.s.night, on = v26312ShouldNight() && v26312Flag('nightMode2');
    try {
      document.body.setAttribute('data-theme', on ? 'dark' : 'light');
      document.body.setAttribute('data-night', on && v26312Flag('nightWarm') ? '1' : '0');
      document.body.setAttribute('data-night-tone', String(n.tone || 'blue'));
      var root = document.documentElement;
      root.style.setProperty('--n2-warm', String(Number(n.warm) || 0));
      root.style.setProperty('--n2-bright', String(Number(n.brightness) || 100));
      root.style.setProperty('--n2-contrast', String(Number(n.contrast) || 100));
      if (typeof state !== 'undefined' && state.theme) state.theme.mode = on ? 'dark' : 'light';
      if (typeof applyTheme === 'function') applyTheme();
      if (typeof savePrefs === 'function') savePrefs();
    } catch (e) {}
    v26312Save();
  }
  function v26312RenderNight(body) {
    var n = V26312.s.night;
    var modes = [['off', 'v26312_night_off'], ['on', 'v26312_night_on'], ['auto', 'v26312_night_auto'], ['system', 'v26312_night_system']];
    var tones = [['blue', 'v26312_tone_blue'], ['black', 'v26312_tone_black'], ['warm', 'v26312_tone_warm']];
    v26312Body(body, 'v26312-night',
      v26312Head(v26312T('app_night2'), v26312T('v26312_night_sub'), v26312ShouldNight() ? 'NIGHT' : 'DAY') +
      '<div class="v26312-field"><b>' + v26312T('v26312_night_mode') + '</b><div class="v26312-chips">' +
      modes.map(function (m) {
        return '<button data-mode="' + m[0] + '" class="' + (n.mode === m[0] ? 'on' : '') + '">' + v26312T(m[1]) + '</button>';
      }).join('') + '</div></div>' +
      '<div class="v26312-field"><b>' + v26312T('v26312_schedule') + '</b><input type="number" id="v26312Start" min="0" max="23" value="' + n.start + '">' +
      ' — <input type="number" id="v26312End" min="0" max="23" value="' + n.end + '"></div>' +
      '<div class="v26312-field"><b>' + v26312T('v26312_tone_theme') + '</b><div class="v26312-chips">' +
      tones.map(function (t) {
        return '<button data-tone="' + t[0] + '" class="' + (n.tone === t[0] ? 'on' : '') + '">' + v26312T(t[1]) + '</button>';
      }).join('') + '</div></div>' +
      '<div class="v26312-params">' +
      '<label>' + v26312T('v26312_warm') + '<input type="range" id="v26312Warm" min="0" max="100" value="' + n.warm + '"><b>' + n.warm + '</b></label>' +
      '<label>' + v26312T('v26312_brightness') + '<input type="range" id="v26312Bright" min="60" max="120" value="' + n.brightness + '"><b>' + n.brightness + '</b></label>' +
      '<label>' + v26312T('v26312_contrast') + '<input type="range" id="v26312Contrast" min="80" max="130" value="' + n.contrast + '"><b>' + n.contrast + '</b></label></div>' +
      '<div class="v26312-actions"><button id="v26312NightApply">' + v26312T('v26312_apply') + '</button>' +
      '<button id="v26312NightExport">' + v26312T('v26312_export') + '</button></div>' +
      '<p class="v26312-note">' + v26312Esc(v26312T('v26312_night_note')) + '</p>');
    body.querySelectorAll('[data-mode]').forEach(function (b) {
      b.onclick = function () { n.mode = b.dataset.mode; v26312ApplyNight(); v26312RenderNight(body); };
    });
    body.querySelectorAll('[data-tone]').forEach(function (b) {
      b.onclick = function () { n.tone = b.dataset.tone; v26312ApplyNight(); v26312RenderNight(body); };
    });
    [['#v26312Start', 'start'], ['#v26312End', 'end']].forEach(function (p) {
      var el = body.querySelector(p[0]);
      if (el) el.onchange = function () { n[p[1]] = Math.max(0, Math.min(23, Number(el.value) || 0)); v26312ApplyNight(); };
    });
    [['#v26312Warm', 'warm'], ['#v26312Bright', 'brightness'], ['#v26312Contrast', 'contrast']].forEach(function (p) {
      var el = body.querySelector(p[0]);
      if (el) el.oninput = function () { n[p[1]] = Number(el.value); v26312ApplyNight(); };
    });
    var apply = body.querySelector('#v26312NightApply');
    if (apply) apply.onclick = function () { v26312ApplyNight(); v26312Toast(v26312T('v26312_applied')); };
    v26312BindExport(body, '#v26312NightExport', function () {
      return { build: VTESTER26312.version, night: V26312.s.night, active: v26312ShouldNight() };
    });
  }

  /* ============================================================
     5. Bang — home-grown search engine
     ============================================================ */
  var BANG_INDEX = [
    { id: 'b1', name: 'Notification Center 2.0', cat: 'app', app: 'notify2', keys: 'notification notice alert 通知 中心' },
    { id: 'b2', name: 'Quick Settings 2.0', cat: 'app', app: 'quick2', keys: 'quick settings wifi bluetooth 快速 设置' },
    { id: 'b3', name: 'Virtual Desktops 2.0', cat: 'app', app: 'desk2', keys: 'desktop workspace 虚拟 桌面' },
    { id: 'b4', name: 'File Manager 3.0', cat: 'app', app: 'files3', keys: 'file folder explorer 文件 管理' },
    { id: 'b5', name: 'System Monitor', cat: 'app', app: 'sysmon', keys: 'fps memory performance 系统 监视' },
    { id: 'b6', name: 'Theme Studio 2.0', cat: 'app', app: 'theme2', keys: 'theme accent wallpaper 主题' },
    { id: 'b7', name: 'Key Map', cat: 'app', app: 'keymap9001', keys: 'shortcut keyboard 快捷键' },
    { id: 'b8', name: 'Task Automation', cat: 'app', app: 'tasks9001', keys: 'automation rule event 自动化' },
    { id: 'b9', name: 'Design & Icons', cat: 'app', app: 'fluent3', keys: 'icon fluent material design 图标 设计' },
    { id: 'b10', name: 'Issue Feedback', cat: 'app', app: 'issuefeedback', keys: 'feedback report bug 反馈' },
    { id: 'b11', name: 'Fix Verification', cat: 'app', app: 'fixverify', keys: 'fix check verify 修复 验证' },
    { id: 'b12', name: 'Repair Center', cat: 'app', app: 'repairhub', keys: 'repair security 修复 中心' },
    { id: 'b13', name: 'Developer Release', cat: 'app', app: 'devrelease', keys: 'flags engine audit 开发者' },
    { id: 'b14', name: 'Epic Overview', cat: 'app', app: 'epic9001', keys: 'mega modules 总览' },
    { id: 'b15', name: 'Device Center', cat: 'app', app: 'devicecenter', keys: 'bluetooth usb midi device 设备' },
    { id: 'b16', name: 'Audio Player', cat: 'app', app: 'audioplayer', keys: 'audio music headphone 音频 播放' },
    { id: 'b17', name: 'Import Hub', cat: 'app', app: 'importhub', keys: 'import file 导入' },
    { id: 'b18', name: 'Night Mode 2.0', cat: 'app', app: 'night2', keys: 'dark night 黑夜 模式' },
    { id: 'b19', name: 'Bang Search', cat: 'app', app: 'bangsearch', keys: 'search engine bang 搜索 引擎' },
    { id: 'b20', name: 'Personalization', cat: 'set', page: 'personalization', keys: 'theme wallpaper color 个性化' },
    { id: 'b21', name: 'Privacy & Security', cat: 'set', page: 'privacy', keys: 'privacy security 隐私 安全' },
    { id: 'b22', name: 'System Settings', cat: 'set', page: 'system', keys: 'system display sound 系统 设置' },
    { id: 'b23', name: 'How to connect Bluetooth', cat: 'help', keys: 'bluetooth connect help 蓝牙 连接' },
    { id: 'b24', name: 'How to use headphones', cat: 'help', keys: 'headphone sink audio output help 耳机' }
  ];
  var BANG_PREFIX = { '!app': 'app', '!set': 'set', '!help': 'help', '!web': 'help' };
  function v26312BangSearch(raw) {
    var q = String(raw || '').trim().toLowerCase();
    if (!q) return [];
    var cat = '';
    if (v26312Flag('bangShortcut')) {
      Object.keys(BANG_PREFIX).forEach(function (p) {
        if (q.indexOf(p) === 0) { cat = BANG_PREFIX[p]; q = q.slice(p.length).trim(); }
      });
    }
    return BANG_INDEX.filter(function (r) {
      if (cat && r.cat !== cat) return false;
      if (!q) return true;
      var hay = String(r.name + ' ' + r.keys).toLowerCase();
      return q.split(/\s+/).every(function (word) { return hay.indexOf(word) >= 0; });
    }).slice(0, 12);
  }
  function v26312BangRun(r) {
    V26312.s.bang.hits++;
    if (r.app && typeof AppWindows !== 'undefined' && AppWindows.open) {
      try { AppWindows.open(r.app); } catch (e) {}
    } else if (r.page && typeof AppWindows !== 'undefined') {
      try { AppWindows.open('settings', { page: r.page }); } catch (e) {}
    }
    v26312Toast(v26312T('v26312_result_open', { n: r.name }));
    v26312Save();
  }
  function v26312RenderBang(body) {
    var input = null;
    try { input = document.querySelector('#v26312BangInput'); } catch (e) {}
    var q = String((input && input.value) || '');
    var results = q ? v26312BangSearch(q) : [];
    var rows = results.map(function (r) {
      var safe = v26312Esc(r.name);
      if (q) {
        var term = q.replace(/^!\w+\s*/, '').trim();
        if (term) safe = safe.replace(new RegExp('(' + term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'ig'), '<b>$1</b>');
      }
      return '<button class="v26312-result" data-result="' + v26312Esc(r.id) + '"><b>' + safe + '</b>' +
        '<span>' + v26312Esc(r.cat) + '</span><small>' + v26312Esc(r.keys.slice(0, 60)) + '</small></button>';
    }).join('') || '<div class="v26312-empty">' + (q ? v26312T('v26312_no_results') : v26312T('v26312_bang_hint')) + '</div>';
    var hist = V26312.s.bang.history.slice(0, 8).map(function (h) {
      return '<button data-history="' + v26312Esc(h) + '">' + v26312Esc(h) + '</button>';
    }).join('');
    var rate = V26312.s.bang.queries ? Math.round(V26312.s.bang.hits / V26312.s.bang.queries * 100) : 0;
    v26312Body(body, 'v26312-bang',
      v26312Head(v26312T('app_bangsearch'), v26312T('v26312_bang_sub'), BANG_INDEX.length + ' IDX') +
      '<div class="v26312-searchbar"><input id="v26312BangInput" placeholder="' + v26312Esc(v26312T('v26312_bang_ph')) + '" value="' + v26312Esc(q) + '">' +
      '<button id="v26312BangGo">' + v26312T('v26312_search') + '</button></div>' +
      '<div class="v26312-stats"><div><b>' + V26312.s.bang.queries + '</b><span>' + v26312T('v26312_queries') + '</span></div>' +
      '<div><b>' + V26312.s.bang.hits + '</b><span>' + v26312T('v26312_hits') + '</span></div>' +
      '<div><b>' + rate + '%</b><span>' + v26312T('v26312_hitrate') + '</span></div></div>' +
      '<div class="v26312-actions"><button id="v26312BangExport">' + v26312T('v26312_export') + '</button>' +
      '<button id="v26312BangClear">' + v26312T('v26312_clear') + '</button></div>' +
      (hist ? '<h3>' + v26312T('v26312_history') + '</h3><div class="v26312-chips">' + hist + '</div>' : '') +
      '<div class="v26312-results">' + rows + '</div>' +
      '<p class="v26312-note">' + v26312Esc(v26312T('v26312_bang_note')) + '</p>');
    var box = body.querySelector('#v26312BangInput');
    if (box) {
      box.oninput = function () { v26312RenderBang(body); var n = body.querySelector('#v26312BangInput'); if (n) { n.focus(); n.setSelectionRange(n.value.length, n.value.length); } };
      box.onkeydown = function (e) {
        if (e.key !== 'Enter') return;
        e.preventDefault();
        var text = String(box.value || '').trim();
        if (!text) return;
        V26312.s.bang.queries++;
        if (v26312Flag('bangHistory')) {
          V26312.s.bang.history = [text].concat(V26312.s.bang.history.filter(function (h) { return h !== text; })).slice(0, 12);
        }
        var hit = v26312BangSearch(text)[0];
        if (hit) v26312BangRun(hit);
        else v26312Toast(v26312T('v26312_no_results'));
        v26312Save(); v26312RenderBang(body);
      };
    }
    var go = body.querySelector('#v26312BangGo');
    if (go) go.onclick = function () {
      if (box && box.onkeydown) box.onkeydown({ key: 'Enter', preventDefault: function () {} });
    };
    body.querySelectorAll('[data-result]').forEach(function (b) {
      b.onclick = function () {
        var r = BANG_INDEX.filter(function (x) { return x.id === b.dataset.result; })[0];
        if (r) v26312BangRun(r);
      };
    });
    body.querySelectorAll('[data-history]').forEach(function (b) {
      b.onclick = function () { if (box) { box.value = b.dataset.history; box.focus(); v26312RenderBang(body); } };
    });
    var clear = body.querySelector('#v26312BangClear');
    if (clear) clear.onclick = function () { V26312.s.bang = { history: [], queries: 0, hits: 0 }; v26312Save(); v26312RenderBang(body); };
    v26312BindExport(body, '#v26312BangExport', function () {
      return { build: VTESTER26312.version, bang: V26312.s.bang, indexSize: BANG_INDEX.length };
    });
  }

  /* ============================================================
     6. Connect Hub overview + audit
     ============================================================ */
  var V26312_MODULES = [
    ['devicecenter', 'v26312_card_devices', 'v26312_card_devices_d'],
    ['audioplayer', 'v26312_card_audio', 'v26312_card_audio_d'],
    ['importhub', 'v26312_card_import', 'v26312_card_import_d'],
    ['night2', 'v26312_card_night', 'v26312_card_night_d'],
    ['bangsearch', 'v26312_card_bang', 'v26312_card_bang_d'],
    ['connecthub', 'v26312_card_hub', 'v26312_card_hub_d']
  ];
  function v26312Audit() {
    var prev = window.__simulator0123 && typeof window.__simulator0123.audit === 'function'
      ? window.__simulator0123.audit() : null;
    return {
      build: VTESTER26312.version,
      flags: { total: V26312_KEYS.length, enabled: v26312OnCount(), states: JSON.parse(JSON.stringify(V26312.s.flags)) },
      apps: VTESTER26312.types.slice(),
      registered: VTESTER26312.types.every(function (t) { return typeof V27 !== 'undefined' && V27.types.indexOf(t) >= 0; }),
      devices: V26312.s.devices.length,
      audio: { name: V26312.s.audio.name, sink: V26312.s.audio.sink, playing: V26312.s.audio.playing, hasElement: !!V26312.audioEl },
      imports: V26312.s.imports.length,
      night: { mode: V26312.s.night.mode, active: v26312ShouldNight(), tone: V26312.s.night.tone },
      bang: { index: BANG_INDEX.length, queries: V26312.s.bang.queries, hits: V26312.s.bang.hits },
      previousBuild: prev ? prev.build : '36.0.26311.0123',
      hooks: {
        devices: typeof v26312AddDevice === 'function' && /v26312Save/.test(String(v26312AddDevice)),
        audio: typeof v26312PlayTone === 'function' && /setSinkId/.test(String(v26312RenderAudio)),
        import: typeof v26312ImportFiles === 'function' && /FileReader/.test(String(v26312ImportFiles)),
        night: typeof v26312ApplyNight === 'function' && /data-theme/.test(String(v26312ApplyNight)),
        bang: typeof v26312BangSearch === 'function' && BANG_INDEX.length > 20
      }
    };
  }
  function v26312RenderHub(body) {
    var a = v26312Audit();
    var cards = V26312_MODULES.map(function (m) {
      return '<button class="v26312-card" data-open-app="' + m[0] + '"><b>' + v26312Esc(v26312T(m[1])) + '</b>' +
        '<span>' + v26312Esc(v26312T(m[2])) + '</span></button>';
    }).join('');
    v26312Body(body, 'v26312-hub',
      v26312Head(v26312T('app_connecthub'), v26312T('v26312_hub_sub'), 'MEGA') +
      '<div class="v26312-summary"><b>' + a.flags.enabled + '/' + a.flags.total + '</b><span>' + v26312T('v26312_on_count') + '</span>' +
      '<button id="v26312FlagsAll">' + v26312T('v26312_all_on') + '</button>' +
      '<button id="v26312HubExport">' + v26312T('v26312_export') + '</button></div>' +
      '<div class="v26312-cards">' + cards + '</div>' +
      '<div class="v26312-audit">' +
      '<div><span>' + v26312T('v26312_a_build') + '</span><b>' + a.build + '</b></div>' +
      '<div><span>' + v26312T('v26312_a_prev') + '</span><b>' + a.previousBuild + '</b></div>' +
      '<div><span>' + v26312T('v26312_a_registered') + '</span><b>' + (a.registered ? v26312T('v26312_ok') : v26312T('v26312_fail')) + '</b></div>' +
      '<div><span>' + v26312T('v26312_a_devices') + '</span><b>' + a.devices + '</b></div>' +
      '<div><span>' + v26312T('v26312_a_bang') + '</span><b>' + a.bang.index + ' / ' + a.bang.queries + '</b></div></div>' +
      '<p class="v26312-note">' + v26312Esc(v26312T('v26312_privacy_note')) + '</p>');
    body.querySelectorAll('[data-open-app]').forEach(function (b) { b.onclick = function () { AppWindows.open(b.dataset.openApp); }; });
    var all = body.querySelector('#v26312FlagsAll');
    if (all) all.onclick = function () {
      V26312_KEYS.forEach(function (k) { V26312.s.flags[k] = true; });
      v26312Save(); v26312ApplyNight(); v26312RenderHub(body);
    };
    v26312BindExport(body, '#v26312HubExport', v26312Audit);
  }

  /* ============================================================
     Registration
     ============================================================ */
  var V26312_PAGES = [
    ['devicecenter', 'set_devicecenter', '<svg viewBox="0 0 16 16"><rect x="2" y="3" width="12" height="9" rx="2" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M6 15h4" stroke="currentColor" stroke-width="1.2"/></svg>'],
    ['audioplayer', 'set_audioplayer', '<svg viewBox="0 0 16 16"><path d="M6 11V4l8-2v7" fill="none" stroke="currentColor" stroke-width="1.2"/><circle cx="4" cy="11" r="2" fill="none" stroke="currentColor" stroke-width="1.2"/><circle cx="12" cy="9" r="2" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>'],
    ['importhub', 'set_importhub', '<svg viewBox="0 0 16 16"><path d="M8 2v8M5 7l3 3 3-3M3 13h10" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>'],
    ['night2', 'set_night2', '<svg viewBox="0 0 16 16"><path d="M12 11A5 5 0 0 1 5 3a6 6 0 1 0 7 8z" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>'],
    ['bangsearch', 'set_bangsearch', '<svg viewBox="0 0 16 16"><circle cx="7" cy="7" r="4.5" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M10.5 10.5L14 14" stroke="currentColor" stroke-width="1.2"/></svg>'],
    ['connecthub', 'set_connecthub', '<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="2" fill="currentColor"/><circle cx="3" cy="4" r="1.5" fill="none" stroke="currentColor"/><circle cx="13" cy="4" r="1.5" fill="none" stroke="currentColor"/><circle cx="3" cy="12" r="1.5" fill="none" stroke="currentColor"/><circle cx="13" cy="12" r="1.5" fill="none" stroke="currentColor"/></svg>']
  ];
  if (typeof AppWindows !== 'undefined') {
    var v26312RenderOld = AppWindows._renderContent;
    AppWindows._renderContent = function (win, type, opts) {
      if (type === 'devicecenter') return v26312RenderDevices(win.querySelector('.win-body'));
      if (type === 'audioplayer') return v26312RenderAudio(win.querySelector('.win-body'));
      if (type === 'importhub') return v26312RenderImport(win.querySelector('.win-body'));
      if (type === 'night2') return v26312RenderNight(win.querySelector('.win-body'));
      if (type === 'bangsearch') return v26312RenderBang(win.querySelector('.win-body'));
      if (type === 'connecthub') return v26312RenderHub(win.querySelector('.win-body'));
      return v26312RenderOld.call(this, win, type, opts);
    };
    var v26312TitleOld = AppWindows._defaultTitle;
    AppWindows._defaultTitle = function (type) {
      var page = V26312_PAGES.filter(function (p) { return p[0] === type; })[0];
      if (page) return v26312T('app_' + type);
      return v26312TitleOld.call(this, type);
    };
    var v26312IconOld = AppWindows._defaultIcon;
    AppWindows._defaultIcon = function (type) {
      var page = V26312_PAGES.filter(function (p) { return p[0] === type; })[0];
      if (page) return page[2];
      return v26312IconOld.call(this, type);
    };
  }
  if (typeof V27 !== 'undefined') V27.types = V27.types.concat(VTESTER26312.types);
  if (typeof V231_CATS !== 'undefined') {
    V231_CATS.devicecenter = 'system'; V231_CATS.audioplayer = 'media';
    V231_CATS.importhub = 'files'; V231_CATS.night2 = 'personalization';
    V231_CATS.bangsearch = 'system'; V231_CATS.connecthub = 'system';
  }
  if (typeof V34B2_PAGES !== 'undefined') {
    V26312_PAGES.forEach(function (p, i) { V34B2_PAGES.splice(1 + i, 0, p); });
  }
  var v26312BuildOld = v34b2BuildPage;
  v34b2BuildPage = function (body, page) {
    var found = V26312_PAGES.filter(function (p) { return p[0] === page; })[0];
    if (found && typeof v34b2Group === 'function') {
      var h = {}; V34B2.handlers = h;
      h[page] = function () { AppWindows.open(page); };
      return [v34b2Group(v26312T(found[1]), [v34b2Link(page, v26312T('app_' + page), v26312T('v26312_link_' + page))])];
    }
    return v26312BuildOld.call(this, body, page);
  };
  var v26312ChecksOld = v34bChecks;
  v34bChecks = function () {
    var a = v26312Audit();
    return v26312ChecksOld().concat([
      ['v26312_diag_flags', a.flags.total === 19 && a.flags.enabled === 19],
      ['v26312_diag_apps', a.registered],
      ['v26312_diag_audio', a.hooks.audio && a.audio.hasElement],
      ['v26312_diag_import', a.hooks.import],
      ['v26312_diag_night', a.hooks.night],
      ['v26312_diag_bang', a.hooks.bang]
    ]);
  };
  var v26312CmdsOld = v27Commands;
  v27Commands = function () {
    return v26312CmdsOld().concat(VTESTER26312.types.map(function (t) {
      return { id: 'app:' + t, group: 'apps', label: v26312T('app_' + t), mark: '12' };
    }));
  };
  document.addEventListener('langchange', function () {
    $$('.app-window').forEach(function (win) {
      if (VTESTER26312.types.indexOf(win.dataset.type) >= 0) AppWindows._renderContent(win, win.dataset.type);
    });
  });
  if (typeof window.matchMedia === 'function') {
    try {
      var mq = window.matchMedia('(prefers-color-scheme: dark)');
      if (mq.addEventListener) mq.addEventListener('change', function () {
        if (V26312.s.night.mode === 'system') v26312ApplyNight();
      });
    } catch (e) {}
  }

  v26312Load();
  v26312EnsureAudio();
  v26312ApplyNight();
  if (!V26312.nightTimer) {
    V26312.nightTimer = setInterval(function () {
      if (V26312.s.night.mode === 'auto') v26312ApplyNight();
    }, 60000);
  }
  window.__simulator26312 = {
    version: VTESTER26312.version,
    flags: { all: V26312_KEYS.slice(), is: v26312Flag, set: v26312SetFlag, count: v26312OnCount },
    audit: v26312Audit,
    bang: v26312BangSearch,
    tone: v26312PlayTone,
    addDevice: v26312AddDevice,
    applyNight: v26312ApplyNight,
    state: V26312
  };
