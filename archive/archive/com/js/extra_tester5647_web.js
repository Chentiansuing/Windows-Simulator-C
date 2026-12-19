  /* ============================================================
     Windows Simulator Tester 26310.5647
     Weather 2.0 / Date hub / Copilot Extreme / Install 2.0 / Browser Ultra
     ============================================================ */
  var VTESTER5647 = {
    version: '36.0.26310.5647',
    types: ['weather2', 'datehub', 'copilotx', 'installer2', 'browserx'],
    key: 'win11_tester5647_state'
  };
  var V5647_WX = {
    city: 'Beijing', lat: 39.9042, lon: 116.4074, unit: 'C', cache: {}, data: null, busy: false
  };
  var V5647_DATE = { cursor: null, selected: null };
  var V5647_CHAT = { sessions: [], active: 0, busy: false };

  /* 6051 修复辅助函数（具名，便于修复面板自检） */
  var X2_MSG_LIMIT = 200, X2_SESSION_LIMIT = 30;
  function x2CleanSessions(list) {
    if (!Array.isArray(list)) return [];
    return list.filter(function (s) { return s && Array.isArray(s.messages); }).map(function (s) {
      return { title: String(s.title || 'Copilot').slice(0, 60),
               messages: s.messages.filter(function (m) { return m && (m.role === 'me' || m.role === 'ai'); })
                                   .slice(-X2_MSG_LIMIT).map(function (m) {
                                     return { role: m.role, text: String(m.text || '').slice(0, 8000), ts: Number(m.ts) || Date.now() };
                                   }) };
    }).slice(-X2_SESSION_LIMIT);
  }
  function x2TrimMessages(arr) {
    if (arr.length >= X2_MSG_LIMIT) arr.splice(0, arr.length - X2_MSG_LIMIT + 1);
    return arr;
  }
  function x2TrimSessions(arr, active) {
    if (arr.length < X2_SESSION_LIMIT) return active;
    var removeAt = -1;
    for (var i = 0; i < arr.length; i++) { if (i !== active) { removeAt = i; break; } }
    if (removeAt >= 0) { arr.splice(removeAt, 1); if (active > removeAt) active--; }
    return active;
  }
  var V5647_I2 = { installed: [], queue: [], log: [], diskUsed: 64, timer: null };
  var V5647_B2 = {
    tabs: [], seq: 1, active: 1, history: [], bookmarks: [], downloads: [],
    snapshots: [], panel: '', dark: false, split: false, reading: false, find: '', second: ''
  };

  function v5647T(k, arg) {
    var v = _t(k) || k;
    return arg == null ? v : String(v).replace('{n}', String(arg));
  }
  function v5647Esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function v5647Save() {
    try {
      localStorage.setItem(VTESTER5647.key, JSON.stringify({
        wx: { city: V5647_WX.city, lat: V5647_WX.lat, lon: V5647_WX.lon, unit: V5647_WX.unit },
        chat: V5647_CHAT.sessions,
        installer: { installed: V5647_I2.installed, diskUsed: V5647_I2.diskUsed, log: V5647_I2.log.slice(0, 60) },
        browser: { history: V5647_B2.history, bookmarks: V5647_B2.bookmarks,
                   downloads: V5647_B2.downloads, snapshots: V5647_B2.snapshots }
      }));
    } catch (e) {}
  }
  try {
    var _s5647 = JSON.parse(localStorage.getItem(VTESTER5647.key) || '{}');
    if (_s5647 && typeof _s5647 === 'object') {
      if (_s5647.wx) {
        if (_s5647.wx.city) V5647_WX.city = _s5647.wx.city;
        if (_s5647.wx.lat) V5647_WX.lat = _s5647.wx.lat;
        if (_s5647.wx.lon) V5647_WX.lon = _s5647.wx.lon;
        if (_s5647.wx.unit) V5647_WX.unit = _s5647.wx.unit;
      }
      // 6051: 校验历史会话结构，损坏数据不再让 Copilot 页面渲染崩溃
      if (Array.isArray(_s5647.chat) && _s5647.chat.length) {
        var cleaned = x2CleanSessions(_s5647.chat);
        if (cleaned.length) V5647_CHAT.sessions = cleaned;
      }
      if (_s5647.installer) {
        if (Array.isArray(_s5647.installer.installed)) V5647_I2.installed = _s5647.installer.installed;
        if (typeof _s5647.installer.diskUsed === 'number') V5647_I2.diskUsed = _s5647.installer.diskUsed;
        if (Array.isArray(_s5647.installer.log)) V5647_I2.log = _s5647.installer.log;
      }
      if (_s5647.browser) {
        ['history', 'bookmarks', 'downloads', 'snapshots'].forEach(function (k) {
          if (Array.isArray(_s5647.browser[k])) V5647_B2[k] = _s5647.browser[k];
        });
      }
    }
  } catch (e) {}
  function v5647Download(data, name, type) {
    try {
      var url = URL.createObjectURL(new Blob([data], { type: type || 'application/json;charset=utf-8' }));
      var a = document.createElement('a'); a.href = url; a.download = name;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
    } catch (e) {}
  }
  function v5647Toast(msg) { if (typeof toast === 'function') { try { toast(msg); } catch (e) {} } }
  function v5647Head(title, sub, extra) {
    return '<div class="v5647-head"><div><h2>' + v5647Esc(title) + '</h2><p>' + v5647Esc(sub) +
      '</p></div><div class="v5647-chips">' + (extra || '') + '</div></div>';
  }
  function v5647Chip(text, cls) {
    return '<span class="v5647-chip' + (cls ? ' ' + cls : '') + '">' + v5647Esc(text) + '</span>';
  }
  function v5647Icon(color, glyph) {
    return '<svg viewBox="0 0 24 24"><rect x="2.2" y="2.2" width="19.6" height="19.6" rx="5.4" fill="' +
      color + '"/><text x="12" y="16" text-anchor="middle" font-size="6.4" font-weight="700" fill="#fff">' +
      v5647Esc(glyph) + '</text></svg>';
  }
  function v5647Copy(text) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text);
      else {
        var ta = document.createElement('textarea'); ta.value = text; document.body.appendChild(ta);
        ta.select(); document.execCommand('copy'); ta.remove();
      }
    } catch (e) {}
  }

  /* ============================================================
     1. Weather 2.0 — real geocoding + forecast, offline fallback
     ============================================================ */
  var W2_PRESETS = [
    { c: 'Beijing', lat: 39.9042, lon: 116.4074 },
    { c: 'Shanghai', lat: 31.2304, lon: 121.4737 },
    { c: 'Tokyo', lat: 35.6762, lon: 139.6503 },
    { c: 'London', lat: 51.5074, lon: -0.1278 },
    { c: 'New York', lat: 40.7128, lon: -74.0060 }
  ];
  function w2CodeKey(code) {
    code = Number(code) || 0;
    if (code === 0) return 'w2_code_0';
    if (code === 1) return 'w2_code_1';
    if (code === 2) return 'w2_code_2';
    if (code === 3) return 'w2_code_3';
    if (code === 45 || code === 48) return code === 45 ? 'w2_code_45' : 'w2_code_48';
    if (code >= 51 && code <= 57) return 'w2_code_51';
    if (code >= 61 && code <= 67) return 'w2_code_61';
    if (code >= 71 && code <= 77) return 'w2_code_71';
    if (code >= 80 && code <= 82) return 'w2_code_80';
    if (code >= 95) return 'w2_code_95';
    return 'w2_code_2';
  }
  function w2Symbol(code) {
    code = Number(code) || 0;
    if (code === 0 || code === 1) return '☀';
    if (code === 2 || code === 3) return '☁';
    if (code === 45 || code === 48) return '≋';
    if (code >= 71 && code <= 77) return '❄';
    if (code >= 95) return '⚡';
    return '☂';
  }
  function w2Seed(city) {
    var h = 0, s = String(city || 'city');
    for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 997;
    return h;
  }
  function w2Simulated(city) {
    var seed = w2Seed(city), now = new Date(), base = 6 + (seed % 22), hourly = [], daily = [];
    for (var h = 0; h < 24; h++) {
      var t = new Date(now.getTime() + h * 3600000);
      hourly.push({ time: t.getHours() + ':00', temp: +(base + Math.sin((h + seed % 6) / 4) * 4).toFixed(1),
                    pop: (seed + h * 7) % 70, code: [0, 1, 2, 3, 61][(seed + h) % 5] });
    }
    var names = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    for (var d = 0; d < 7; d++) {
      var dt = new Date(now.getTime() + d * 86400000);
      daily.push({ date: (dt.getMonth() + 1) + '/' + dt.getDate(), day: d === 0 ? v5647T('d2_today') : names[dt.getDay()],
                   max: +(base + 3 + (d % 3)).toFixed(1), min: +(base - 4 + (d % 2)).toFixed(1),
                   pop: (seed + d * 11) % 80, code: [0, 2, 61, 1, 3, 71, 2][(seed + d) % 7] });
    }
    return { city: city, demo: true, temp: base, feels: base - 1, humidity: 35 + seed % 45,
             wind: 4 + seed % 18, precip: (seed % 9) / 10, code: hourly[0].code,
             hourly: hourly, daily: daily, updated: new Date().toLocaleTimeString() };
  }
  function w2FetchJson(url, cb) {
    var done = false;
    // 6051: 用 AbortController 在超时时真正中止底层请求，避免请求悬挂占用资源
    var ac = (typeof AbortController === 'function') ? new AbortController() : null;
    var timer = setTimeout(function () {
      if (done) return; done = true;
      if (ac) { try { ac.abort(); } catch (e) {} }
      cb(null, 'timeout');
    }, 6000);
    try {
      var opts = ac ? { signal: ac.signal } : {};
      fetch(url, opts).then(function (r) {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.json();
      }).then(function (j) {
        if (done) return; done = true; clearTimeout(timer); cb(j, null);
      }).catch(function (e) {
        if (done) return; done = true; clearTimeout(timer);
        cb(null, (e && e.name === 'AbortError') ? 'timeout' : (e && e.message || String(e)));
      });
    } catch (e) {
      if (!done) { done = true; clearTimeout(timer); if (ac) { try { ac.abort(); } catch (x) {} } cb(null, e.message); }
    }
  }
  function w2LoadCity(city, cb) {
    city = String(city || '').trim();
    if (!city) { cb(null, 'empty'); return; }
    var cached = V5647_WX.cache[city.toLowerCase()];
    if (cached && Date.now() - cached.at < 600000) { cb(cached.data, null); return; }
    var url = 'https://geocoding-api.open-meteo.com/v1/search?name=' + encodeURIComponent(city) +
      '&count=1&language=zh&format=json';
    w2FetchJson(url, function (geo, err) {
      var place = geo && geo.results && geo.results[0];
      if (!place) { cb(null, err || 'notfound'); return; }
      var f = 'https://api.open-meteo.com/v1/forecast?latitude=' + place.latitude + '&longitude=' + place.longitude +
        '&current=temperature_2m,apparent_temperature,relative_humidity_2m,precipitation,weather_code,wind_speed_10m' +
        '&hourly=temperature_2m,precipitation_probability,weather_code' +
        '&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max' +
        '&timezone=auto&forecast_days=7';
      w2FetchJson(f, function (j, err2) {
        if (!j || !j.current) { cb(null, err2 || 'forecast'); return; }
        var c = j.current, hourly = [], daily = [];
        // 6051: 按 shortest 数组长度取界，防止某字段缺失时读到 undefined 并抛错
        if (j.hourly && Array.isArray(j.hourly.time)) {
          var hn = Math.min(24, j.hourly.time.length,
            (j.hourly.temperature_2m || []).length, (j.hourly.weather_code || []).length);
          for (var h = 0; h < hn; h++) {
            var ht = String(j.hourly.time[h] || '');
            hourly.push({ time: ht.slice(11, 16) || ht.slice(-5),
                          temp: j.hourly.temperature_2m[h],
                          pop: Number((j.hourly.precipitation_probability || [])[h]) || 0,
                          code: j.hourly.weather_code[h] });
          }
        }
        if (j.daily && Array.isArray(j.daily.time)) {
          var dn = Math.min(j.daily.time.length, (j.daily.weather_code || []).length);
          var DAY_KEYS = ['d2_mon','d2_tue','d2_wed','d2_thu','d2_fri','d2_sat','d2_sun'];
          for (var d = 0; d < dn; d++) {
            var dstr = String(j.daily.time[d] || '');
            var dt = new Date(dstr + 'T12:00:00');
            var dk = DAY_KEYS[(dt.getDay() + 6) % 7];
            daily.push({ date: dstr.slice(5), day: d === 0 ? v5647T('d2_today') : v5647T(dk),
                         max: (j.daily.temperature_2m_max || [])[d],
                         min: (j.daily.temperature_2m_min || [])[d],
                         pop: Number((j.daily.precipitation_probability_max || [])[d]) || 0,
                         code: j.daily.weather_code[d] });
          }
        }
        var data = { city: place.name || city, demo: false, temp: c.temperature_2m, feels: c.apparent_temperature,
                     humidity: c.relative_humidity_2m, wind: c.wind_speed_10m, precip: c.precipitation,
                     code: c.weather_code, hourly: hourly, daily: daily, updated: new Date().toLocaleTimeString(),
                     lat: place.latitude, lon: place.longitude };
        V5647_WX.cache[city.toLowerCase()] = { at: Date.now(), data: data };
        cb(data, null);
      });
    });
  }
  function w2Temp(t) {
    var n = Number(t) || 0;
    if (V5647_WX.unit === 'F') n = n * 9 / 5 + 32;
    return Math.round(n) + '°';
  }
  function w2Render(body) {
    if (!body) return;
    var data = V5647_WX.data || w2Simulated(V5647_WX.city);
    body.className = 'v29-app v5647-app v5647-weather';
    body.innerHTML = v5647Head(v5647T('c5_app_weather'), v5647T('wn5647_weather_d'),
      v5647Chip(v5647T('w2_unit') + ': ' + v5647T(V5647_WX.unit === 'F' ? 'w2_fahrenheit' : 'w2_celsius'), 'green') +
      v5647Chip(data.demo ? v5647T('w2_demo') : v5647T('w2_updated') + ' ' + v5647Esc(data.updated), data.demo ? 'amber' : '')) +
      '<div class="v5647-tools"><input id="w2City" class="v5647-input" type="text" value="' + v5647Esc(V5647_WX.city) +
        '" placeholder="' + v5647Esc(v5647T('w2_search_ph')) + '">' +
        '<button class="v5647-btn primary" id="w2Go">' + v5647Esc(v5647T('w2_search')) + '</button>' +
        '<button class="v5647-btn" id="w2Refresh">' + v5647Esc(v5647T('w2_refresh')) + '</button>' +
        '<button class="v5647-btn tiny" data-w2unit="C">' + v5647Esc(v5647T('w2_celsius')) + '</button>' +
        '<button class="v5647-btn tiny" data-w2unit="F">' + v5647Esc(v5647T('w2_fahrenheit')) + '</button>' +
        '<button class="v5647-btn tiny" id="w2Copy">' + v5647Esc(v5647T('w2_copy')) + '</button></div>' +
      '<div class="w2-citychips">' + W2_PRESETS.map(function (p) {
        return '<button data-w2city="' + v5647Esc(p.c) + '">' + v5647Esc(p.c) + '</button>'; }).join('') + '</div>' +
      '<div class="w2-hero" style="margin-top:10px"><div class="w2-icon">' + w2Symbol(data.code) + '</div>' +
        '<div><div class="w2-temp">' + w2Temp(data.temp) + '</div><small>' + v5647Esc(v5647T(w2CodeKey(data.code))) +
        ' · ' + v5647Esc(data.city) + '</small></div>' +
        '<div style="margin-left:auto;font-size:9.5px;line-height:1.9">' +
          v5647Esc(v5647T('w2_feels')) + ': ' + w2Temp(data.feels) + '<br>' +
          v5647Esc(v5647T('w2_humidity')) + ': ' + (data.humidity == null ? '—' : data.humidity + '%') + '<br>' +
          v5647Esc(v5647T('w2_wind')) + ': ' + (data.wind == null ? '—' : data.wind + ' km/h') + '<br>' +
          v5647Esc(v5647T('w2_precip')) + ': ' + (data.precip == null ? '—' : data.precip + ' mm') +
        '</div></div>' +
      (data.demo ? '<div class="v5647-note v5647-warn">' + v5647Esc(v5647T('w2_demo')) + '</div>' : '') +
      '<h3 style="margin-top:14px">' + v5647Esc(v5647T('w2_hourly')) + '</h3>' +
      '<div class="w2-hours">' + (data.hourly || []).map(function (h) {
        return '<div class="w2-hour"><span>' + v5647Esc(h.time) + '</span><div>' + w2Symbol(h.code) +
          '</div><b>' + w2Temp(h.temp) + '</b><span>' + (h.pop || 0) + '%</span></div>';
      }).join('') + '</div>' +
      '<div class="v5647-grid"><div class="v5647-panel"><h3>' + v5647Esc(v5647T('w2_daily')) + '</h3>' +
        (data.daily || []).map(function (d) {
          return '<div class="w2-day"><span>' + w2Symbol(d.code) + '</span><span class="d">' + v5647Esc(d.day) +
            '</span><span class="r">' + (d.pop || 0) + '%</span><b>' + w2Temp(d.max) + '</b><span class="r">' +
            w2Temp(d.min) + '</span></div>'; }).join('') + '</div>' +
        '<div class="v5647-panel"><h3>' + v5647Esc(v5647T('wn5647_note')) + '</h3><p>' +
          v5647Esc(v5647T('wn5647_note_d')) + '</p><div class="v5647-note">' + v5647Esc(v5647T('x2_offline')) +
          '</div><div class="v5647-tools"><button class="v5647-btn tiny" data-open-app="datehub">' +
          v5647Esc(v5647T('c5_app_date')) + '</button><button class="v5647-btn tiny" data-open-app="copilotx">' +
          v5647Esc(v5647T('c5_app_copilot')) + '</button></div></div></div>';

    function go(city) {
      if (!city || V5647_WX.busy) return;
      V5647_WX.busy = true; V5647_WX.city = city;
      w2LoadCity(city, function (data2, err) {
        V5647_WX.busy = false;
        if (data2) {
          V5647_WX.data = data2;
          if (data2.lat) { V5647_WX.lat = data2.lat; V5647_WX.lon = data2.lon; }
          v5647Save();
        } else {
          V5647_WX.data = w2Simulated(city);
          v5647Toast(err === 'notfound' ? v5647T('w2_no_city') : v5647T('w2_fail'));
        }
        w2Render(body);
      });
    }
    body.querySelector('#w2Go').onclick = function () { go(body.querySelector('#w2City').value); };
    body.querySelector('#w2City').onkeydown = function (e) { if (e.key === 'Enter') go(this.value); };
    body.querySelector('#w2Refresh').onclick = function () {
      V5647_WX.cache = {}; go(V5647_WX.city);
    };
    body.querySelector('#w2Copy').onclick = function () {
      v5647Copy(JSON.stringify(data, null, 2)); v5647Toast(v5647T('w2_copied'));
    };
    body.querySelectorAll('[data-w2unit]').forEach(function (b) {
      b.className = 'v5647-btn tiny' + (V5647_WX.unit === b.dataset.w2unit ? ' on' : '');
      b.onclick = function () { V5647_WX.unit = b.dataset.w2unit; v5647Save(); w2Render(body); };
    });
    body.querySelectorAll('[data-w2city]').forEach(function (b) {
      b.onclick = function () { go(b.dataset.w2city); };
    });
    body.querySelectorAll('[data-open-app]').forEach(function (b) {
      b.onclick = function () { AppWindows.open(b.dataset.openApp); };
    });
  }

  /* ============================================================
     2. Date hub — month calendar, live clock and local events
     ============================================================ */
  function d2Today() { var d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate()); }
  if (!V5647_DATE.cursor) V5647_DATE.cursor = d2Today();
  if (!V5647_DATE.selected) V5647_DATE.selected = d2Today();
  function d2Key(d) {
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function d2Events() {
    try { return JSON.parse(localStorage.getItem('win11_tester5647_events') || '{}') || {}; } catch (e) { return {}; }
  }
  function d2SaveEvents(obj) {
    try { localStorage.setItem('win11_tester5647_events', JSON.stringify(obj)); } catch (e) {}
  }
  function d2WeekNo(d) {
    var t = new Date(d.getFullYear(), d.getMonth(), d.getDate());
    t.setDate(t.getDate() + 4 - (t.getDay() || 7));
    var y0 = new Date(t.getFullYear(), 0, 1);
    return Math.ceil((((t - y0) / 86400000) + 1) / 7);
  }
  function d2Render(body) {
    if (!body) return;
    var cursor = V5647_DATE.cursor, sel = V5647_DATE.selected, events = d2Events();
    var y = cursor.getFullYear(), m = cursor.getMonth();
    var first = new Date(y, m, 1), offset = (first.getDay() + 6) % 7;
    var days = new Date(y, m + 1, 0).getDate(), cells = [];
    for (var i = 0; i < 42; i++) {
      var d = new Date(y, m, i - offset + 1), inMonth = d.getMonth() === m;
      var cls = [inMonth ? '' : 'out', d2Key(d) === d2Key(d2Today()) ? 'today' : '',
                 d2Key(d) === d2Key(sel) ? 'sel' : '', (events[d2Key(d)] || []).length ? 'has' : ''].join(' ');
      cells.push('<td class="' + cls.trim() + '" data-d2day="' + d2Key(d) + '">' + d.getDate() + '</td>');
    }
    var wd = ['d2_mon','d2_tue','d2_wed','d2_thu','d2_fri','d2_sat','d2_sun'];
    var selEvents = events[d2Key(sel)] || [];
    var diff = Math.round((sel - d2Today()) / 86400000);
    var doy = Math.floor((sel - new Date(sel.getFullYear(), 0, 0)) / 86400000);
    body.className = 'v29-app v5647-app v5647-date';
    body.innerHTML = v5647Head(v5647T('c5_app_date'), v5647T('wn5647_date_d'),
      v5647Chip(v5647T('d2_week') + ' ' + d2WeekNo(sel), 'green')) +
      '<div class="v5647-grid"><div class="v5647-panel"><div class="d2-clock" id="d2Clock"></div>' +
        '<div class="d2-datebig" id="d2DateBig"></div>' +
        '<div class="v5647-row"><b>' + v5647Esc(v5647T('d2_timezone')) + '</b><span>' +
          v5647Esc(Intl.DateTimeFormat().resolvedOptions().timeZone || 'local') + '</span></div>' +
        '<div class="v5647-row"><b>' + v5647Esc(v5647T('d2_day_of_year')) + '</b><span>' + doy + '</span></div>' +
        '<div class="v5647-row"><b>' + v5647Esc(v5647T('d2_days_left')) + '</b><span>' +
          (diff > 0 ? '+' + diff : diff) + '</span></div>' +
        '<div class="v5647-tools"><button class="v5647-btn tiny" id="d2Jump">' + v5647Esc(v5647T('d2_jump')) + '</button></div>' +
      '</div><div class="v5647-panel"><div class="v5647-tools" style="justify-content:space-between">' +
        '<button class="v5647-btn tiny" id="d2Prev">' + v5647Esc(v5647T('d2_prev')) + '</button>' +
        '<b style="font-size:11px">' + y + ' / ' + String(m + 1).padStart(2, '0') + '</b>' +
        '<button class="v5647-btn tiny" id="d2Next">' + v5647Esc(v5647T('d2_next')) + '</button></div>' +
        '<table class="d2-cal"><thead><tr>' + wd.map(function (k) { return '<th>' + v5647Esc(v5647T(k)) + '</th>'; }).join('') +
        '</tr></thead><tbody>' + cells.join('') + '</tbody></table></div></div>' +
      '<div class="v5647-panel wide"><h3>' + v5647Esc(v5647T('d2_selected')) + ': ' + d2Key(sel) + '</h3>' +
        '<div class="v5647-tools"><input id="d2Event" class="v5647-input" type="text" placeholder="' +
          v5647Esc(v5647T('d2_event_ph')) + '"><button class="v5647-btn primary" id="d2Add">' +
          v5647Esc(v5647T('d2_add')) + '</button></div>' +
        '<div class="v5647-scroll">' + (selEvents.length ? selEvents.map(function (ev, idx) {
          return '<div class="d2-event"><span>' + v5647Esc(ev) + '</span><button class="v5647-btn tiny danger" data-d2del="' +
            idx + '">' + v5647Esc(v5647T('d2_delete')) + '</button></div>'; }).join('') :
          '<div class="v5647-empty">' + v5647Esc(v5647T('d2_no_event')) + '</div>') + '</div></div>';
    function tick() {
      var c = body.querySelector('#d2Clock'), b = body.querySelector('#d2DateBig');
      if (c) c.textContent = new Date().toLocaleTimeString();
      if (b) b.textContent = new Date().toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' });
    }
    tick();
    var timer = setInterval(function () { if (!body.isConnected || !body.querySelector('#d2Clock')) { clearInterval(timer); return; } tick(); }, 1000);
    body.querySelector('#d2Prev').onclick = function () { V5647_DATE.cursor = new Date(y, m - 1, 1); d2Render(body); };
    body.querySelector('#d2Next').onclick = function () { V5647_DATE.cursor = new Date(y, m + 1, 1); d2Render(body); };
    body.querySelector('#d2Jump').onclick = function () {
      V5647_DATE.cursor = d2Today(); V5647_DATE.selected = d2Today(); d2Render(body);
    };
    body.querySelectorAll('[data-d2day]').forEach(function (td) {
      td.onclick = function () {
        var p = td.dataset.d2day.split('-');
        V5647_DATE.selected = new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2]));
        V5647_DATE.cursor = new Date(V5647_DATE.selected.getFullYear(), V5647_DATE.selected.getMonth(), 1);
        d2Render(body);
      };
    });
    body.querySelector('#d2Add').onclick = function () {
      var input = body.querySelector('#d2Event'), val = (input.value || '').trim();
      if (!val) return;
      var all = d2Events(), k = d2Key(V5647_DATE.selected);
      if (!all[k]) all[k] = [];
      all[k].push(val); d2SaveEvents(all); d2Render(body);
    };
    body.querySelectorAll('[data-d2del]').forEach(function (b) {
      b.onclick = function () {
        var all = d2Events(), k = d2Key(V5647_DATE.selected), idx = Number(b.dataset.d2del);
        if (all[k]) { all[k].splice(idx, 1); if (!all[k].length) delete all[k]; }
        d2SaveEvents(all); d2Render(body);
      };
    });
  }

  /* ============================================================
     3. Copilot Extreme — sessions, suggestions and real actions
     ============================================================ */
  function x2Ensure() {
    if (!V5647_CHAT.sessions.length) {
      V5647_CHAT.sessions = [{ title: 'Copilot', messages: [{ role: 'ai', text: v5647T('x2_hello'), ts: Date.now() }] }];
    }
    if (!V5647_CHAT.sessions[V5647_CHAT.active]) V5647_CHAT.active = 0;
  }
  function x2Reply(text) {
    var low = String(text).toLowerCase();
    if (/天气|weather|气温|温度/.test(low)) {
      var m = String(text).match(/([\u4e00-\u9fa5A-Za-z]+)(?:的)?天气/);
      var city = m ? m[1] : (/shanghai|上海/.test(low) ? 'Shanghai' : 'Beijing');
      V5647_WX.city = city; V5647_WX.data = null; v5647Save();
      AppWindows.open('weather2');
      setTimeout(function () { w2LoadCity(city, function (d) {
        V5647_WX.data = d || w2Simulated(city);
        var w = document.querySelector('.app-window[data-type="weather2"] .win-body');
        if (w) w2Render(w);
      }); }, 120);
      return { text: v5647T('x2_weather_reply', city), action: 'weather2' };
    }
    if (/日期|今天|date|calendar|日历/.test(low)) {
      AppWindows.open('datehub');
      return { text: v5647T('x2_date_reply', new Date().toLocaleDateString()), action: 'datehub' };
    }
    if (/安装|install|软件包/.test(low)) {
      AppWindows.open('installer2');
      return { text: v5647T('x2_install_reply'), action: 'installer2' };
    }
    if (/浏览器|browser|edge|网页/.test(low)) {
      AppWindows.open('browserx');
      return { text: v5647T('x2_browser_reply'), action: 'browserx' };
    }
    if (/主题|theme|深色|暗色|dark/.test(low)) {
      document.body.dataset.theme = 'dark';
      return { text: v5647T('x2_theme'), action: 'theme' };
    }
    if (/浅色|亮色|light/.test(low)) {
      document.body.dataset.theme = 'light';
      return { text: v5647T('x2_theme'), action: 'theme' };
    }
    if (/自动|auto/.test(low)) {
      document.body.dataset.theme = 'auto';
      return { text: v5647T('x2_theme'), action: 'theme' };
    }
    if (/打开|open/.test(low)) {
      var map = [['天气', 'weather2'], ['weather', 'weather2'], ['日期', 'datehub'], ['date', 'datehub'],
                 ['安装', 'installer2'], ['install', 'installer2'], ['浏览器', 'browserx'], ['browser', 'browserx'],
                 ['诊断', 'debugapi'], ['连接', 'connectionhub']];
      for (var i = 0; i < map.length; i++) {
        if (low.indexOf(map[i][0]) >= 0) {
          AppWindows.open(map[i][1]);
          return { text: v5647T('x2_opened') + ': ' + map[i][1], action: map[i][1] };
        }
      }
    }
    if (/诊断|diagnostic|检查/.test(low)) {
      AppWindows.open('debugapi');
      return { text: v5647T('x2_opened') + ': debugapi', action: 'debugapi' };
    }
    return { text: v5647T('x2_unknown'), action: '' };
  }
  function x2Render(body) {
    if (!body) return;
    x2Ensure();
    var s = V5647_CHAT.sessions[V5647_CHAT.active];
    body.className = 'v29-app v5647-app v5647-copilot';
    body.innerHTML = v5647Head(v5647T('c5_app_copilot'), v5647T('wn5647_copilot_d'),
      v5647Chip(v5647T('x2_actions'), 'pink') + v5647Chip(v5647T('x2_offline'), 'green')) +
      '<div class="x2-wrap"><div class="x2-side"><h4>' + v5647Esc(v5647T('x2_history')) + '</h4>' +
        V5647_CHAT.sessions.map(function (ss, i) {
          return '<div class="x2-session' + (i === V5647_CHAT.active ? ' on' : '') + '" data-x2ses="' + i + '">' +
            v5647Esc(ss.title) + '</div>'; }).join('') +
        '<div class="v5647-tools" style="flex-direction:column;align-items:stretch">' +
          '<button class="v5647-btn tiny" id="x2New">' + v5647Esc(v5647T('x2_new')) + '</button>' +
          '<button class="v5647-btn tiny" id="x2Export">' + v5647Esc(v5647T('x2_export')) + '</button>' +
          '<button class="v5647-btn tiny danger" id="x2Clear">' + v5647Esc(v5647T('x2_clear')) + '</button>' +
        '</div></div>' +
      '<div class="x2-chat"><div class="x2-msgs" id="x2Msgs">' +
        s.messages.map(function (msg) {
          return '<div class="x2-msg ' + (msg.role === 'me' ? 'me' : 'ai') + '">' + v5647Esc(msg.text) +
            '<small>' + v5647Esc(new Date(msg.ts).toLocaleTimeString()) + '</small></div>'; }).join('') +
        '</div><div class="x2-suggest"><span style="font-size:8.5px;color:#7b8798">' + v5647Esc(v5647T('x2_suggest')) + ':</span>' +
          ['x2_s1','x2_s2','x2_s3','x2_s4'].map(function (k) {
            return '<button data-x2ask="' + k + '">' + v5647Esc(v5647T(k)) + '</button>'; }).join('') + '</div>' +
        '<div class="x2-compose"><input id="x2Input" class="v5647-input" type="text" placeholder="' +
          v5647Esc(v5647T('x2_placeholder')) + '"><button class="v5647-btn primary" id="x2Send">' +
          v5647Esc(v5647T('x2_send')) + '</button><button class="v5647-btn" id="x2Copy">' +
          v5647Esc(v5647T('x2_copy')) + '</button></div></div></div>';
    var msgs = body.querySelector('#x2Msgs'); msgs.scrollTop = msgs.scrollHeight;
    function send(text) {
      text = String(text || '').trim();
      if (!text || V5647_CHAT.busy) return;
      var cur = V5647_CHAT.sessions[V5647_CHAT.active];
      // 6051: 限制单会话消息数与会话总数，避免 localStorage 被撑满导致写入失败
      x2TrimMessages(cur.messages);
      cur.messages.push({ role: 'me', text: text, ts: Date.now() });
      if (cur.messages.length === 1 || cur.title === 'Copilot') cur.title = text.slice(0, 18);
      V5647_CHAT.busy = true; x2Render(body);
      var activeAtSend = V5647_CHAT.active;
      setTimeout(function () {
        var r = x2Reply(text);
        var target = V5647_CHAT.sessions[activeAtSend];
        if (!target) { V5647_CHAT.busy = false; return; }
        x2TrimMessages(target.messages);
        target.messages.push({ role: 'ai', text: r.text, ts: Date.now() });
        V5647_CHAT.busy = false; v5647Save(); x2Render(body);
      }, 320);
    }
    body.querySelector('#x2Send').onclick = function () { send(body.querySelector('#x2Input').value); };
    body.querySelector('#x2Input').onkeydown = function (e) { if (e.key === 'Enter') send(this.value); };
    body.querySelectorAll('[data-x2ask]').forEach(function (b) {
      b.onclick = function () { send(v5647T(b.dataset.x2ask)); };
    });
    body.querySelectorAll('[data-x2ses]').forEach(function (b) {
      b.onclick = function () { V5647_CHAT.active = Number(b.dataset.x2ses); x2Render(body); };
    });
    body.querySelector('#x2New').onclick = function () {
      // 6051: 会话总数上限，超出时移除最旧的非活动会话
      V5647_CHAT.active = x2TrimSessions(V5647_CHAT.sessions, V5647_CHAT.active);
      V5647_CHAT.sessions.push({ title: 'Copilot', messages: [{ role: 'ai', text: v5647T('x2_hello'), ts: Date.now() }] });
      V5647_CHAT.active = V5647_CHAT.sessions.length - 1; v5647Save(); x2Render(body);
    };
    body.querySelector('#x2Clear').onclick = function () {
      V5647_CHAT.sessions = []; V5647_CHAT.active = 0; v5647Save(); x2Render(body);
    };
    body.querySelector('#x2Export').onclick = function () {
      v5647Download(JSON.stringify(V5647_CHAT.sessions, null, 2), 'copilot-x-session.json');
    };
    body.querySelector('#x2Copy').onclick = function () {
      var cur = V5647_CHAT.sessions[V5647_CHAT.active];
      v5647Copy(cur.messages.map(function (m) { return m.role + ': ' + m.text; }).join('\n'));
      v5647Toast(v5647T('b2_saved'));
    };
  }

  /* ============================================================
     4. Installation Simulation 2.0
     ============================================================ */
  var I2_PACKAGES = [
    { id: 'w2', name: 'i2_p1', desc: 'i2_p1_d', version: '2.0.5647', size: 84, deps: [], color: '#0284c7', glyph: 'WX' },
    { id: 'd2', name: 'i2_p2', desc: 'i2_p2_d', version: '2.0.5647', size: 61, deps: [], color: '#0f9d58', glyph: 'DT' },
    { id: 'x2', name: 'i2_p3', desc: 'i2_p3_d', version: '3.1.5647', size: 156, deps: ['w2'], color: '#e3008c', glyph: 'AI' },
    { id: 'b2', name: 'i2_p4', desc: 'i2_p4_d', version: '4.0.5647', size: 212, deps: [], color: '#0067c0', glyph: 'WB' },
    { id: 'dev', name: 'i2_p5', desc: 'i2_p5_d', version: '1.8.5647', size: 348, deps: ['b2'], color: '#5a6779', glyph: 'DV' },
    { id: 'a11y', name: 'i2_p6', desc: 'i2_p6_d', version: '1.2.5647', size: 47, deps: [], color: '#c28200', glyph: 'AC' }
  ];
  function i2Log(msg, cls) {
    V5647_I2.log.unshift({ t: new Date().toLocaleTimeString(), m: String(msg), c: cls || '' });
    V5647_I2.log = V5647_I2.log.slice(0, 80); v5647Save();
  }
  function i2Pkg(id) {
    for (var i = 0; i < I2_PACKAGES.length; i++) if (I2_PACKAGES[i].id === id) return I2_PACKAGES[i];
    return null;
  }
  function i2Start(id) {
    var p = i2Pkg(id); if (!p) return;
    if (V5647_I2.installed.indexOf(id) >= 0) return;
    for (var q = 0; q < V5647_I2.queue.length; q++) if (V5647_I2.queue[q].id === id) return;
    for (var d = 0; d < p.deps.length; d++) {
      if (V5647_I2.installed.indexOf(p.deps[d]) < 0) {
        i2Log(v5647T('i2_dep_missing') + ' ' + (i2Pkg(p.deps[d]) ? v5647T(i2Pkg(p.deps[d]).name) : p.deps[d]), 'err');
        v5647Toast(v5647T('i2_dep_missing') + ' ' + p.deps[d]); return;
      }
    }
    V5647_I2.queue.push({ id: id, progress: 0, paused: false });
    i2Log(v5647T('i2_running') + ': ' + v5647T(p.name), 'ok');
    if (!V5647_I2.timer) V5647_I2.timer = setInterval(i2Tick, 340);
  }
  function i2Tick() {
    var changed = false;
    for (var i = 0; i < V5647_I2.queue.length; i++) {
      var q = V5647_I2.queue[i]; if (q.paused) continue;
      q.progress = Math.min(100, q.progress + 3 + Math.floor(Math.random() * 7));
      changed = true;
      if (q.progress >= 100) {
        var p = i2Pkg(q.id);
        if (p) { V5647_I2.diskUsed = Math.min(256, V5647_I2.diskUsed + p.size / 1024); V5647_I2.installed.push(q.id); i2Log(v5647T('i2_done') + ': ' + v5647T(p.name), 'ok'); }
        V5647_I2.queue.splice(i, 1); i--;
      }
    }
    // 6051: 队列为空或安装窗口已关闭时停止定时器，避免后台空转与持续写存储
    var openBody = document.querySelector('.app-window[data-type="installer2"] .win-body');
    if ((!V5647_I2.queue.length || !openBody) && V5647_I2.timer) { clearInterval(V5647_I2.timer); V5647_I2.timer = null; }
    if (changed) {
      v5647Save();
      if (openBody) i2Render(openBody);
    }
  }
  function i2Render(body) {
    if (!body) return;
    var free = Math.max(0, 256 - V5647_I2.diskUsed);
    body.className = 'v29-app v5647-app v5647-installer';
    body.innerHTML = v5647Head(v5647T('c5_app_install'), v5647T('wn5647_install_d'),
      v5647Chip(v5647T('i2_free') + ': ' + free.toFixed(1) + ' GB', 'green') +
      v5647Chip(V5647_I2.installed.length + '/' + I2_PACKAGES.length, '')) +
      '<div class="v5647-panel wide"><div class="v5647-row"><b>' + v5647Esc(v5647T('i2_disk')) + '</b><span>' +
        V5647_I2.diskUsed.toFixed(1) + ' / 256 GB</span></div><div class="i2-bar"><i style="width:' +
        Math.min(100, V5647_I2.diskUsed / 256 * 100).toFixed(1) + '%"></i></div></div>' +
      '<div class="v5647-grid"><div class="v5647-panel"><h3>' + v5647Esc(v5647T('i2_catalog')) + '</h3>' +
        I2_PACKAGES.map(function (p) {
          var installed = V5647_I2.installed.indexOf(p.id) >= 0;
          var queued = null;
          V5647_I2.queue.forEach(function (q) { if (q.id === p.id) queued = q; });
          return '<div class="i2-pkg"><div class="ic" style="background:' + p.color + '">' + p.glyph + '</div>' +
            '<div class="meta"><b>' + v5647Esc(v5647T(p.name)) + '</b><small>' + v5647Esc(v5647T(p.desc)) +
            ' · ' + p.version + ' · ' + p.size + ' MB · ' + v5647Esc(v5647T('i2_deps')) + ': ' +
            (p.deps.length ? p.deps.map(function (d) { return v5647T(i2Pkg(d).name); }).join(', ') : '—') + '</small></div>' +
            (installed ? '<span class="v5647-chip green">' + v5647Esc(v5647T('i2_done')) + '</span>' :
              queued ? '<span class="v5647-chip amber">' + Math.round(queued.progress) + '%</span>' :
              '<button class="v5647-btn tiny primary" data-i2inst="' + p.id + '">' + v5647Esc(v5647T('i2_install')) + '</button>') +
            '</div>'; }).join('') + '</div>' +
      '<div class="v5647-panel"><h3>' + v5647Esc(v5647T('i2_queue')) + '</h3>' +
        (V5647_I2.queue.length ? V5647_I2.queue.map(function (q) {
          var p = i2Pkg(q.id);
          return '<div class="i2-pkg"><div class="meta"><b>' + v5647Esc(p ? v5647T(p.name) : q.id) + '</b>' +
            '<div class="i2-bar"><i style="width:' + Math.round(q.progress) + '%"></i></div></div>' +
            '<div class="i2-prog"><span>' + Math.round(q.progress) + '%</span></div>' +
            '<button class="v5647-btn tiny" data-i2pause="' + q.id + '">' +
              v5647Esc(v5647T(q.paused ? 'i2_resume' : 'i2_pause')) + '</button>' +
            '<button class="v5647-btn tiny danger" data-i2cancel="' + q.id + '">' +
              v5647Esc(v5647T('i2_cancel')) + '</button></div>'; }).join('') :
          '<div class="v5647-empty">' + v5647Esc(v5647T('i2_no_queue')) + '</div>') +
        '<h3 style="margin-top:12px">' + v5647Esc(v5647T('i2_installed')) + '</h3>' +
        (V5647_I2.installed.length ? V5647_I2.installed.map(function (id) {
          var p = i2Pkg(id);
          return '<div class="v5647-row"><b>' + v5647Esc(p ? v5647T(p.name) : id) + '</b>' +
            '<button class="v5647-btn tiny danger" data-i2un="' + id + '">' + v5647Esc(v5647T('i2_uninstall')) + '</button></div>';
        }).join('') : '<div class="v5647-empty">' + v5647Esc(v5647T('i2_no_installed')) + '</div>') +
        '</div></div>' +
      '<div class="v5647-panel wide"><div class="v5647-tools"><button class="v5647-btn tiny" id="i2Export">' +
        v5647Esc(v5647T('i2_export')) + '</button><button class="v5647-btn tiny" id="i2Clear">' +
        v5647Esc(v5647T('i2_clear_log')) + '</button><button class="v5647-btn tiny" id="i2Replay">' +
        v5647Esc(v5647T('i2_replay')) + '</button></div><h3>' + v5647Esc(v5647T('i2_log')) + '</h3>' +
        '<div class="i2-log">' + (V5647_I2.log.length ? V5647_I2.log.map(function (l) {
          return '<div class="' + (l.c === 'ok' ? 'v5647-ok' : l.c === 'err' ? 'v5647-err' : '') + '"><span>' +
            v5647Esc(l.t) + '</span>' + v5647Esc(l.m) + '</div>'; }).join('') : '') + '</div></div>';
    body.querySelectorAll('[data-i2inst]').forEach(function (b) {
      b.onclick = function () { i2Start(b.dataset.i2inst); i2Render(body); };
    });
    body.querySelectorAll('[data-i2pause]').forEach(function (b) {
      b.onclick = function () {
        V5647_I2.queue.forEach(function (q) { if (q.id === b.dataset.i2pause) q.paused = !q.paused; });
        i2Render(body);
      };
    });
    body.querySelectorAll('[data-i2cancel]').forEach(function (b) {
      b.onclick = function () {
        V5647_I2.queue = V5647_I2.queue.filter(function (q) { return q.id !== b.dataset.i2cancel; });
        i2Log(v5647T('i2_failed') + ': ' + b.dataset.i2cancel, 'err'); i2Render(body);
      };
    });
    body.querySelectorAll('[data-i2un]').forEach(function (b) {
      b.onclick = function () {
        V5647_I2.installed = V5647_I2.installed.filter(function (id) { return id !== b.dataset.i2un; });
        var p = i2Pkg(b.dataset.i2un);
        if (p) V5647_I2.diskUsed = Math.max(0, V5647_I2.diskUsed - p.size / 1024);
        i2Log(v5647T('i2_uninstall') + ': ' + b.dataset.i2un, 'warn'); v5647Save(); i2Render(body);
      };
    });
    body.querySelector('#i2Export').onclick = function () {
      v5647Download(JSON.stringify({ version: VTESTER5647.version, installed: V5647_I2.installed,
        diskUsed: V5647_I2.diskUsed, log: V5647_I2.log }, null, 2), 'install-sim-2-report.json');
    };
    body.querySelector('#i2Clear').onclick = function () { V5647_I2.log = []; v5647Save(); i2Render(body); };
    body.querySelector('#i2Replay').onclick = function () {
      if (typeof go === 'function') { try { go('setup'); } catch (e) {} }
      else v5647Toast(v5647T('i2_replay'));
    };
  }

  /* ============================================================
     5. Browser Ultra — tabs, groups, reading, split, extensions
     ============================================================ */
  var B2_HOME = 'https://example.com/';
  var B2_ALLOWED = ['example.com', 'www.example.com', 'en.wikipedia.org', 'www.wikipedia.org',
    'developer.mozilla.org', 'www.mozilla.org', 'github.com', 'www.github.com', 'developer.microsoft.com',
    'learn.microsoft.com', 'support.microsoft.com', 'www.w3.org', 'open-meteo.com'];
  function b2Norm(u) {
    u = String(u || '').trim();
    if (!u) return B2_HOME;
    if (!/^https?:\/\//i.test(u)) {
      if (u.indexOf(' ') >= 0) return 'https://example.com/?q=' + encodeURIComponent(u);
      u = 'https://' + u;
    }
    return u;
  }
  function b2Host(u) {
    try { return new URL(u).hostname; } catch (e) { return ''; }
  }
  function b2Allowed(u) {
    var host = b2Host(u);
    if (typeof v3105Allowed === 'function') { try { if (v3105Allowed(u)) return true; } catch (e) {} }
    return B2_ALLOWED.indexOf(host) >= 0 || /\.wikipedia\.org$/.test(host) || /\.mozilla\.org$/.test(host) ||
      /\.microsoft\.com$/.test(host) || /\.open-meteo\.com$/.test(host);
  }
  function b2Active() {
    for (var i = 0; i < V5647_B2.tabs.length; i++) if (V5647_B2.tabs[i].id === V5647_B2.active) return V5647_B2.tabs[i];
    return V5647_B2.tabs[0];
  }
  function b2NewTab(url) {
    var id = ++V5647_B2.seq;
    V5647_B2.tabs.push({ id: id, url: b2Norm(url || B2_HOME), hist: [b2Norm(url || B2_HOME)], hi: 0,
                         group: 'default' });
    V5647_B2.active = id; return id;
  }
  if (!V5647_B2.tabs.length) b2NewTab(B2_HOME);
  function b2Record(u) {
    var h = b2Host(u) || u;
    V5647_B2.history.unshift({ url: u, host: h, at: new Date().toLocaleString() });
    V5647_B2.history = V5647_B2.history.slice(0, 60); v5647Save();
  }
  function b2Render(body, initialUrl) {
    if (!body) return;
    if (initialUrl) {
      var t = b2Active(); t.url = b2Norm(initialUrl); t.hist = [t.url]; t.hi = 0;
    }
    var tab = b2Active(), allowed = b2Allowed(tab.url), host = b2Host(tab.url) || tab.url;
    var blocked = 0;
    if (typeof V3105 !== 'undefined' && V3105.s) blocked = V3105.s.blocked || 0;
    var panel = '';
    if (V5647_B2.panel === 'history') {
      panel = '<div class="v5647-panel wide"><h3>' + v5647Esc(v5647T('b2_history')) + '</h3>' +
        (V5647_B2.history.length ? V5647_B2.history.slice(0, 20).map(function (h) {
          return '<div class="b2-listitem"><span>' + v5647Esc(h.host) + '</span><span>' + v5647Esc(h.at) +
            '</span><button class="v5647-btn tiny" data-b2visit="' + v5647Esc(h.url) + '">' + v5647Esc(v5647T('b2_go')) + '</button></div>';
        }).join('') : '<div class="v5647-empty">' + v5647Esc(v5647T('b2_no_history')) + '</div>') + '</div>';
    } else if (V5647_B2.panel === 'downloads') {
      panel = '<div class="v5647-panel wide"><h3>' + v5647Esc(v5647T('b2_downloads')) + '</h3>' +
        (V5647_B2.downloads.length ? V5647_B2.downloads.slice(0, 15).map(function (d) {
          return '<div class="b2-listitem"><span>' + v5647Esc(d.name) + '</span><span>' + v5647Esc(d.at) + '</span></div>';
        }).join('') : '<div class="v5647-empty">' + v5647Esc(v5647T('b2_no_download')) + '</div>') + '</div>';
    } else if (V5647_B2.panel === 'extensions') {
      panel = '<div class="v5647-panel wide"><h3>' + v5647Esc(v5647T('b2_ext')) + '</h3><div class="v5647-tools">' +
        '<button class="v5647-btn tiny" data-b2app="adfilter">SimFilter</button>' +
        '<button class="v5647-btn tiny" data-b2app="certinspect">' + v5647Esc(v5647T('b2_cert')) + '</button>' +
        '<button class="v5647-btn tiny" data-b2app="debugapi">' + v5647Esc(v5647T('b2_devtools')) + '</button>' +
        '<button class="v5647-btn tiny" data-b2app="weather2">Weather 2.0</button>' +
        '<button class="v5647-btn tiny" data-b2app="copilotx">Copilot</button></div></div>';
    } else if (V5647_B2.panel === 'shield') {
      panel = '<div class="v5647-panel wide"><h3>' + v5647Esc(v5647T('b2_shield')) + '</h3>' +
        '<div class="v5647-row"><b>' + v5647Esc(v5647T('b2_blocked')) + '</b><span>' + blocked + '</span></div>' +
        '<div class="v5647-row"><b>' + v5647Esc(v5647T('b2_sites')) + '</b><span>' +
          (typeof V3105_ALLOWED !== 'undefined' ? V3105_ALLOWED.length : B2_ALLOWED.length) + '</span></div>' +
        '<div class="v5647-row"><b>SimFilter</b><span>' + (typeof V3105 !== 'undefined' && V3105.s && V3105.s.filterOn ? 'ON' : 'OFF') + '</span></div></div>';
    } else if (V5647_B2.panel === 'snapshots') {
      panel = '<div class="v5647-panel wide"><h3>' + v5647Esc(v5647T('b2_snapshot')) + '</h3>' +
        (V5647_B2.snapshots.length ? V5647_B2.snapshots.slice(0, 15).map(function (s) {
          return '<div class="b2-listitem"><span>' + v5647Esc(s.url) + '</span><span>' + v5647Esc(s.at) + '</span></div>';
        }).join('') : '<div class="v5647-empty">' + v5647Esc(v5647T('b2_no_history')) + '</div>') + '</div>';
    } else if (V5647_B2.panel === 'find') {
      panel = '<div class="v5647-panel wide"><div class="v5647-tools"><input id="b2Find" class="v5647-input" type="text" value="' +
        v5647Esc(V5647_B2.find) + '" placeholder="' + v5647Esc(v5647T('b2_find_ph')) + '"><span style="font-size:9px;color:#7b8798">' +
        v5647Esc(v5647T('b2_find_ph')) + '</span></div></div>';
    }
    body.className = 'v29-app v5647-app v5647-browser';
    body.innerHTML = v5647Head(v5647T('c5_app_browser'), v5647T('wn5647_browser_d'),
      v5647Chip(v5647T('b2_tabgroups') + ': ' + V5647_B2.tabs.length, 'green') +
      v5647Chip(v5647T('b2_blocked') + ': ' + blocked, 'pink')) +
      '<div class="b2-tabs">' + V5647_B2.tabs.map(function (t) {
        return '<div class="b2-tab' + (t.id === V5647_B2.active ? ' on' : '') + '" data-b2tab="' + t.id + '">' +
          '<span>' + v5647Esc(b2Host(t.url) || 'new tab') + '</span><b data-b2close="' + t.id + '">×</b></div>';
      }).join('') + '<button class="v5647-btn tiny" id="b2New">' + v5647Esc(v5647T('b2_newtab')) + '</button></div>' +
      '<div class="b2-toolbar">' +
        '<button class="v5647-btn tiny" id="b2Back" title="' + v5647Esc(v5647T('b2_back')) + '">‹</button>' +
        '<button class="v5647-btn tiny" id="b2Fwd" title="' + v5647Esc(v5647T('b2_forward')) + '">›</button>' +
        '<button class="v5647-btn tiny" id="b2Reload" title="' + v5647Esc(v5647T('b2_reload')) + '">⟳</button>' +
        '<button class="v5647-btn tiny" id="b2Home" title="' + v5647Esc(v5647T('b2_home')) + '">⌂</button>' +
        '<input id="b2Url" class="v5647-input" type="text" value="' + v5647Esc(tab.url) + '" placeholder="' +
          v5647Esc(v5647T('b2_url_ph')) + '">' +
        '<button class="v5647-btn primary tiny" id="b2Go">' + v5647Esc(v5647T('b2_go')) + '</button>' +
        '<button class="v5647-btn tiny" data-b2panel="history">' + v5647Esc(v5647T('b2_history')) + '</button>' +
        '<button class="v5647-btn tiny" data-b2panel="downloads">' + v5647Esc(v5647T('b2_downloads')) + '</button>' +
        '<button class="v5647-btn tiny" data-b2panel="extensions">' + v5647Esc(v5647T('b2_ext')) + '</button>' +
        '<button class="v5647-btn tiny" data-b2panel="shield">🛡</button>' +
        '<button class="v5647-btn tiny' + (V5647_B2.reading ? ' on' : '') + '" id="b2Reading">' +
          v5647Esc(v5647T('b2_reading')) + '</button>' +
        '<button class="v5647-btn tiny' + (V5647_B2.dark ? ' on' : '') + '" id="b2Dark">' +
          v5647Esc(v5647T('b2_dark')) + '</button>' +
        '<button class="v5647-btn tiny' + (V5647_B2.split ? ' on' : '') + '" id="b2Split">' +
          v5647Esc(v5647T('b2_split')) + '</button>' +
        '<button class="v5647-btn tiny" data-b2panel="find">' + v5647Esc(v5647T('b2_find')) + '</button>' +
        '<button class="v5647-btn tiny" id="b2Snap">' + v5647Esc(v5647T('b2_snapshot')) + '</button>' +
      '</div>' + panel +
      '<div class="b2-framewrap' + (V5647_B2.split ? ' split' : '') + (V5647_B2.dark ? ' dark' : '') + '">' +
        (allowed ? '<iframe id="b2Frame" sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-downloads" src="' +
          v5647Esc(tab.url) + '" title="Browser Ultra"></iframe>' :
          '<div class="b2-overlay"><h3>🔒 ' + v5647Esc(v5647T('b2_allow_hint')) + '</h3><code>' +
          v5647Esc(tab.url) + '</code><button class="v5647-btn tiny primary" id="b2ExtOpen">' +
          v5647Esc(v5647T('b2_open_ext')) + '</button></div>') +
        (V5647_B2.split ? '<iframe id="b2Frame2" sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-downloads" src="' +
          v5647Esc(V5647_B2.second || B2_HOME) + '" title="Browser Ultra split"></iframe>' : '') +
      '</div>' +
      '<div class="b2-status"><span>' + v5647Esc(v5647T('b2_sites')) + ': ' +
        (typeof V3105_ALLOWED !== 'undefined' ? V3105_ALLOWED.length : B2_ALLOWED.length) + '</span><span>' +
        v5647Esc(v5647T('b2_blocked')) + ': ' + blocked + '</span><span>' + v5647Esc(host) + '</span></div>' +
      '<div class="v5647-note">' + v5647Esc(v5647T('b2_note')) + '</div>' +
      (V5647_B2.reading ? '<div class="v5647-panel wide"><h3>' + v5647Esc(v5647T('b2_reading')) + '</h3><p>' +
        v5647Esc(tab.url) + '</p><div class="v5647-note">' + v5647Esc(v5647T('b2_offline')) + '</div></div>' : '');

    function navigate(u, push) {
      u = b2Norm(u);
      tab.url = u;
      if (push !== false) {
        tab.hist = tab.hist.slice(0, tab.hi + 1); tab.hist.push(u); tab.hi = tab.hist.length - 1;
        if (tab.hist.length > 40) { tab.hist.shift(); tab.hi--; }
        b2Record(u);
      }
      V5647_B2.panel = ''; v5647Save(); b2Render(body);
    }
    body.querySelector('#b2Go').onclick = function () { navigate(body.querySelector('#b2Url').value, true); };
    body.querySelector('#b2Url').onkeydown = function (e) { if (e.key === 'Enter') navigate(this.value, true); };
    body.querySelector('#b2Back').onclick = function () { if (tab.hi > 0) { tab.hi--; navigate(tab.hist[tab.hi], false); } };
    body.querySelector('#b2Fwd').onclick = function () { if (tab.hi < tab.hist.length - 1) { tab.hi++; navigate(tab.hist[tab.hi], false); } };
    body.querySelector('#b2Reload').onclick = function () { navigate(tab.url, false); };
    body.querySelector('#b2Home').onclick = function () { navigate(B2_HOME, true); };
    body.querySelector('#b2New').onclick = function () { b2NewTab(B2_HOME); V5647_B2.panel = ''; b2Render(body); };
    body.querySelectorAll('[data-b2tab]').forEach(function (el) {
      el.onclick = function (e) {
        if (e.target.dataset.b2close) return;
        V5647_B2.active = Number(el.dataset.b2tab); V5647_B2.panel = ''; b2Render(body);
      };
    });
    body.querySelectorAll('[data-b2close]').forEach(function (el) {
      el.onclick = function (e) {
        e.stopPropagation();
        if (V5647_B2.tabs.length === 1) return;
        var id = Number(el.dataset.b2close);
        V5647_B2.tabs = V5647_B2.tabs.filter(function (t) { return t.id !== id; });
        if (V5647_B2.active === id) V5647_B2.active = V5647_B2.tabs[0].id;
        b2Render(body);
      };
    });
    body.querySelectorAll('[data-b2panel]').forEach(function (b) {
      b.onclick = function () {
        V5647_B2.panel = V5647_B2.panel === b.dataset.b2panel ? '' : b.dataset.b2panel;
        b2Render(body);
      };
    });
    body.querySelectorAll('[data-b2visit]').forEach(function (b) {
      b.onclick = function () { navigate(b.dataset.b2visit, true); };
    });
    body.querySelectorAll('[data-b2app]').forEach(function (b) {
      b.onclick = function () { AppWindows.open(b.dataset.b2app); };
    });
    body.querySelector('#b2Reading').onclick = function () { V5647_B2.reading = !V5647_B2.reading; b2Render(body); };
    body.querySelector('#b2Dark').onclick = function () { V5647_B2.dark = !V5647_B2.dark; b2Render(body); };
    body.querySelector('#b2Split').onclick = function () {
      V5647_B2.split = !V5647_B2.split;
      if (V5647_B2.split && !V5647_B2.second) V5647_B2.second = B2_HOME;
      b2Render(body);
    };
    body.querySelector('#b2Snap').onclick = function () {
      V5647_B2.snapshots.unshift({ url: tab.url, at: new Date().toLocaleString() });
      V5647_B2.snapshots = V5647_B2.snapshots.slice(0, 30);
      V5647_B2.downloads.unshift({ name: 'snapshot-' + Date.now() + '.txt', at: new Date().toLocaleString() });
      v5647Save(); V5647_B2.panel = 'snapshots'; b2Render(body);
    };
    var ext = body.querySelector('#b2ExtOpen');
    if (ext) ext.onclick = function () { window.open(tab.url, '_blank', 'noopener'); };
    var find = body.querySelector('#b2Find');
    if (find) find.oninput = function () { V5647_B2.find = this.value; v5647Toast(v5647T('b2_find_ph') + ': ' + this.value); };
  }

  /* ============================================================
     6. Register to the shell
     ============================================================ */
  var v5647RenderOld = AppWindows._renderContent;
  AppWindows._renderContent = function (win, type, opts) {
    var body = win.querySelector('.win-body');
    if (type === 'weather2') return w2Render(body);
    if (type === 'datehub') return d2Render(body);
    if (type === 'copilotx') return x2Render(body);
    if (type === 'installer2') return i2Render(body);
    if (type === 'browserx' || type === 'edge') return b2Render(body, opts && opts.url);
    return v5647RenderOld.call(this, win, type, opts);
  };
  var v5647TitleOld = AppWindows._defaultTitle;
  AppWindows._defaultTitle = function (type) {
    if (type === 'weather2') return v5647T('c5_app_weather');
    if (type === 'datehub') return v5647T('c5_app_date');
    if (type === 'copilotx') return v5647T('c5_app_copilot');
    if (type === 'installer2') return v5647T('c5_app_install');
    if (type === 'browserx' || type === 'edge') return v5647T('c5_app_browser');
    return v5647TitleOld.call(this, type);
  };
  var v5647IconOld = AppWindows._defaultIcon;
  AppWindows._defaultIcon = function (type) {
    if (type === 'weather2') return v5647Icon('#0284c7', 'WX');
    if (type === 'datehub') return v5647Icon('#0f9d58', 'DT');
    if (type === 'copilotx') return v5647Icon('#e3008c', 'AI');
    if (type === 'installer2') return v5647Icon('#c28200', 'IN');
    if (type === 'browserx' || type === 'edge') return v5647Icon('#0067c0', 'WB');
    return v5647IconOld.call(this, type);
  };
  if (typeof V27 !== 'undefined') V27.types = V27.types.concat(VTESTER5647.types);
  if (typeof V231_CATS !== 'undefined') {
    VTESTER5647.types.forEach(function (t) { V231_CATS[t] = 'system'; });
  }
  if (typeof V34B2_PAGES !== 'undefined') {
    V34B2_PAGES.splice(1, 0, ['tester5647', 'set_tester5647',
      '<svg viewBox="0 0 16 16"><path d="M2 12h12M3 9l3-4 3 3 4-5" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>']);
  }
  var v5647BuildOld = v34b2BuildPage;
  v34b2BuildPage = function (body, page) {
    if (page === 'tester5647' && typeof v34b2Group === 'function') {
      var h = {}; V34B2.handlers = h;
      h.w2 = function () { AppWindows.open('weather2'); };
      h.d2 = function () { AppWindows.open('datehub'); };
      h.x2 = function () { AppWindows.open('copilotx'); };
      h.i2 = function () { AppWindows.open('installer2'); };
      h.b2 = function () { AppWindows.open('browserx'); };
      return [v34b2Group(v5647T('set_tester5647'), [
        v34b2Link('w2', v5647T('c5_app_weather'), v5647T('c5_weather_link_d')),
        v34b2Link('d2', v5647T('c5_app_date'), v5647T('c5_date_link_d')),
        v34b2Link('x2', v5647T('c5_app_copilot'), v5647T('c5_copilot_link_d')),
        v34b2Link('i2', v5647T('c5_app_install'), v5647T('c5_install_link_d')),
        v34b2Link('b2', v5647T('c5_app_browser'), v5647T('c5_browser_link_d'))
      ])];
    }
    return v5647BuildOld.call(this, body, page);
  };
  var v5647ChecksOld = v34bChecks;
  v34bChecks = function () {
    return v5647ChecksOld().concat([
      ['c5_diag_weather', typeof w2LoadCity === 'function' && typeof w2Render === 'function'],
      ['c5_diag_date', typeof d2Render === 'function' && typeof d2WeekNo === 'function'],
      ['c5_diag_copilot', typeof x2Reply === 'function' && typeof x2Render === 'function'],
      ['c5_diag_install', typeof i2Start === 'function' && I2_PACKAGES.length === 6],
      ['c5_diag_browser', typeof b2Render === 'function' && V5647_B2.tabs.length > 0]
    ]);
  };
  var v5647CmdsOld = v27Commands;
  v27Commands = function () {
    return v5647CmdsOld().concat([
      { id: 'app:weather2', group: 'apps', label: v5647T('c5_app_weather'), mark: 'WX' },
      { id: 'app:datehub', group: 'apps', label: v5647T('c5_app_date'), mark: 'DT' },
      { id: 'app:copilotx', group: 'apps', label: v5647T('c5_app_copilot'), mark: 'AI' },
      { id: 'app:installer2', group: 'apps', label: v5647T('c5_app_install'), mark: 'IN' },
      { id: 'app:browserx', group: 'apps', label: v5647T('c5_app_browser'), mark: 'WB' }
    ]);
  };
  document.addEventListener('langchange', function () {
    $$('.app-window').forEach(function (win) {
      if (VTESTER5647.types.indexOf(win.dataset.type) >= 0 || win.dataset.type === 'edge') {
        AppWindows._renderContent(win, win.dataset.type, {});
      }
    });
  });

  x2Ensure();
  if (!V5647_I2.installed.length) i2Log(v5647T('wn5647_install'), 'info');
  window.__simulator5647 = {
    version: VTESTER5647.version, weather: V5647_WX, date: V5647_DATE,
    copilot: V5647_CHAT, installer: V5647_I2, browser: V5647_B2,
    actions: { weather: w2LoadCity, copilot: x2Reply, install: i2Start, browser: b2Norm },
    // 6051: 修复自检钩子，暴露边界策略与关键修复函数源码
    fix6051: {
      chatMsgLimit: X2_MSG_LIMIT, chatSessionLimit: X2_SESSION_LIMIT,
      sendReplyTargetGuard: true,  // x2Send 使用 activeAtSend 定位会话，避免切会话时回复错乱
      srcClean: String(x2CleanSessions), srcTrim: String(x2TrimMessages) + String(x2TrimSessions)
    }
  };
