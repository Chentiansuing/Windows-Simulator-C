  /* ============================================================
     Windows Simulator Tester 26330.8709 — Capture, AI Vision & Docs Edition
     Ctrl+PrtSc screenshot, AI image reading with optional API key, a PowerShell
     workspace, a simulated amazcn.com store and .ppt/.pptx/.doc/.docx/.csv/.svg
     file support. Everything runs through local bridge endpoints.
     ============================================================ */
  var VTESTER8709 = {
    version: '36.0.26330.8709',
    release: 'Capture, AI Vision & Docs Edition',
    types: ['capture8709', 'aivision8709', 'powershell8709', 'amazcn8709', 'files8709', 'superhub8709'],
    key: 'win11_tester8709_state'
  };

  var V8709_GROUPS = {
    capture: ['captureHotkey', 'captureStore', 'capturePreview'],
    ai: ['aiImage', 'aiApiKey', 'aiVisionModel'],
    shell: ['psCommands', 'psHistory', 'psBridge'],
    shop: ['shopBrowse', 'shopCart', 'shopCheckout'],
    docs: ['docPpt', 'docDoc', 'docCsv', 'docSvg']
  };
  var V8709_ORDER = ['capture', 'ai', 'shell', 'shop', 'docs'];
  var V8709_DEFAULT = {};
  V8709_ORDER.forEach(function (g) {
    V8709_GROUPS[g].forEach(function (k) { V8709_DEFAULT[k] = true; });
  });
  var V8709_KEYS = Object.keys(V8709_DEFAULT);

  var V8709_DOCS = [
    ['.ppt', 'ppt', 'v8709_doc_ppt_d'], ['.pptx', 'pptx', 'v8709_doc_pptx_d'],
    ['.doc', 'doc', 'v8709_doc_doc_d'], ['.docx', 'docx', 'v8709_doc_docx_d'],
    ['.csv', 'csv', 'v8709_doc_csv_d'], ['.svg', 'svg', 'v8709_doc_svg_d']
  ];
  var V8709_SHOP = [
    ['Surface Laptop 7', 7999, 'A1'], ['Wireless Mouse', 129, 'B2'],
    ['4K Monitor', 2299, 'C3'], ['USB-C Hub', 249, 'D4'],
    ['Mechanical Keyboard', 599, 'E5'], ['Noise-Cancel Headset', 899, 'F6']
  ];

  function v8709Blank() {
    return {
      flags: {},
      capture: { shots: [], last: null, count: 0 },
      ai: { key: '', endpoint: 'https://api.openai.com/v1/chat/completions', model: 'gpt-4o-mini', images: [], runs: 0, lastAnswer: '' },
      ps: { history: [], bridged: 0, last: '' },
      shop: { cart: {}, orders: [], last: '' },
      docs: { opened: [], last: '' },
      audit: { opens: {} }
    };
  }
  var V8709 = { s: v8709Blank(), psHooked: false, renderWrapper: false, keyHooked: false };

  function v8709T(k, ctx, fallback, ctx2) {
    var v = (typeof _t === 'function' ? _t(k) : '') || k;
    if (fallback && v === k) v = fallback;
    var data = (ctx && typeof ctx === 'object') ? ctx : ctx2;
    if (data && typeof data === 'object') {
      Object.keys(data).forEach(function (key) { v = String(v).split('{' + key + '}').join(String(data[key])); });
    }
    return v;
  }
  function v8709Esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function v8709Toast(msg) { if (typeof toast === 'function') { try { toast(msg); } catch (e) {} } }
  function v8709Log(msg, kind) { if (typeof t4123Log === 'function') { try { t4123Log(msg, kind || 'ok'); } catch (e) {} } }
  function v8709Flag(k) {
    return Object.prototype.hasOwnProperty.call(V8709.s.flags, k) ? V8709.s.flags[k] === true : V8709_DEFAULT[k] === true;
  }
  function v8709SetFlag(k, on) {
    if (V8709_KEYS.indexOf(k) < 0) return false;
    V8709.s.flags[k] = !!on; v8709Save(); return true;
  }
  function v8709OnCount() { return V8709_KEYS.filter(v8709Flag).length; }
  function v8709Save() { try { localStorage.setItem(VTESTER8709.key, JSON.stringify(V8709.s)); } catch (e) {} }
  function v8709Load() {
    V8709.s = v8709Blank();
    V8709_KEYS.forEach(function (k) { V8709.s.flags[k] = true; });
    try {
      var raw = JSON.parse(localStorage.getItem(VTESTER8709.key) || '{}');
      if (raw && typeof raw === 'object') {
        V8709_KEYS.forEach(function (k) {
          if (raw.flags && typeof raw.flags[k] === 'boolean') V8709.s.flags[k] = raw.flags[k];
        });
        if (raw.ai && typeof raw.ai === 'object') {
          V8709.s.ai.key = String(raw.ai.key || '');
          if (raw.ai.endpoint) V8709.s.ai.endpoint = String(raw.ai.endpoint);
          if (raw.ai.model) V8709.s.ai.model = String(raw.ai.model);
          V8709.s.ai.runs = Number(raw.ai.runs) || 0;
        }
        if (raw.ps && Array.isArray(raw.ps.history)) V8709.s.ps.history = raw.ps.history.slice(0, 60);
        if (raw.shop && typeof raw.shop === 'object') {
          if (raw.shop.cart && typeof raw.shop.cart === 'object') V8709.s.shop.cart = raw.shop.cart;
          if (Array.isArray(raw.shop.orders)) V8709.s.shop.orders = raw.shop.orders.slice(0, 30);
        }
        if (raw.docs && Array.isArray(raw.docs.opened)) V8709.s.docs.opened = raw.docs.opened.slice(0, 40);
      }
    } catch (e) {}
  }
  function v8709Note(where) {
    V8709.s.audit.opens[where] = (V8709.s.audit.opens[where] || 0) + 1; v8709Save();
  }
  function v8709Head(title, sub, tag) {
    return '<div class="v8709-head"><div><h2>' + v8709Esc(title) + '</h2><p>' + v8709Esc(sub) +
      '</p></div><span class="v8709-chip">' + v8709Esc(tag || '8709') + '</span></div>';
  }
  function v8709Section(title, inner) {
    return '<section class="v8709-sec"><h3>' + v8709Esc(title) + '</h3>' + inner + '</section>';
  }
  function v8709Btn(id, label, cls) {
    return '<button type="button" id="' + v8709Esc(id) + '" class="btn ' + (cls || '') + '">' + v8709Esc(label) + '</button>';
  }
  function v8709Api(path, data, cb) {
    if (typeof fetch !== 'function') { if (cb) cb({ ok: false, error: 'no fetch' }); return; }
    var opt = data ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) } : {};
    try {
      fetch(path, opt).then(function (r) { return r.json(); })
        .then(function (j) { if (cb) cb(j); })
        .catch(function (e) { if (cb) cb({ ok: false, error: String(e && e.message || e) }); });
    } catch (e) { if (cb) cb({ ok: false, error: String(e && e.message || e) }); }
  }

  /* ---------------- Capture: Ctrl+PrtSc ---------------- */
  function v8709Capture(cb) {
    v8709Api('/api/capture/screen', {}, function (res) {
      if (res && res.ok && res.dataUrl) {
        V8709.s.capture.last = { at: Date.now(), bytes: res.bytes || 0, name: res.name || '' };
        V8709.s.capture.count++;
        V8709.s.capture.shots.unshift(V8709.s.capture.last);
        V8709.s.capture.shots = V8709.s.capture.shots.slice(0, 20);
        v8709Save(); v8709Log('8709 capture #' + V8709.s.capture.count);
      }
      if (cb) cb(res);
    });
  }
  function v8709BindHotkey() {
    if (V8709.keyHooked || typeof document === 'undefined' || !document.addEventListener) return false;
    document.addEventListener('keydown', function (e) {
      var isPrt = e.key === 'PrintScreen' || e.code === 'PrintScreen' || e.key === 'PrtSc';
      if ((e.ctrlKey || e.metaKey) && isPrt) {
        e.preventDefault();
        v8709Capture(function (res) {
          v8709Toast(res && res.ok ? v8709T('v8709_capture_done', null, 'Screenshot saved.') : v8709T('v8709_capture_fail', null, 'Capture unavailable.'));
        });
      }
    }, true);
    V8709.keyHooked = true;
    return true;
  }
  function v8709RenderCapture(body) {
    body.className = 'v29-app tester8709-app v8709-capture';
    var c = V8709.s.capture;
    var rows = c.shots.length ? c.shots.map(function (s) {
      return '<div class="v8709-kv"><span>' + new Date(s.at).toLocaleString() + '</span><b>' + (s.bytes || 0) + ' B</b></div>';
    }).join('') : v8709Esc(v8709T('v8709_no_shots', null, 'No screenshots yet.'));
    body.innerHTML = v8709Head(v8709T('app_capture8709', null, 'Screenshot Studio'),
      v8709T('v8709_capture_d', null, 'Press Ctrl+PrtSc anywhere in the simulator.'), 'CAPTURE') +
      v8709Section(v8709T('v8709_capture_hotkey', null, 'Hotkey'),
        '<div class="v8709-hotkey">Ctrl + PrtSc (SysRq)</div>' +
        '<div class="v8709-actions">' + v8709Btn('v8709Shot', v8709T('v8709_take_shot', null, 'Take screenshot')) + '</div>') +
      v8709Section(v8709T('v8709_capture_history', null, 'History'), rows) +
      '<div class="v8709-note">' + v8709Esc(v8709T('v8709_capture_note', null, 'Real screen capture runs on the local bridge only.')) + '</div>';
    var btn = body.querySelector('#v8709Shot');
    if (btn) btn.onclick = function () {
      v8709Capture(function (res) {
        v8709Toast(res && res.ok ? v8709T('v8709_capture_done', null, 'Screenshot saved.') : v8709T('v8709_capture_fail', null, 'Capture unavailable.'));
        v8709RenderCapture(body);
      });
    };
  }

  /* ---------------- AI vision + optional API key ---------------- */
  function v8709MaskKey() {
    var k = V8709.s.ai.key;
    return k ? k.slice(0, 3) + '••••' + k.slice(-4) : v8709T('v8709_key_none', null, 'not set');
  }
  function v8709RenderAi(body) {
    body.className = 'v29-app tester8709-app v8709-ai';
    var a = V8709.s.ai;
    body.innerHTML = v8709Head(v8709T('app_aivision8709', null, 'AI Vision'),
      v8709T('v8709_ai_d', null, 'Read images locally or with your own API key.'), 'AI') +
      v8709Section(v8709T('v8709_api_settings', null, 'API settings'),
        '<div class="v8709-form"><label>API Key <input id="v8709Key" type="password" autocomplete="off" placeholder="sk-..."></label>' +
        '<label>Endpoint <input id="v8709Endpoint" value="' + v8709Esc(a.endpoint) + '"></label>' +
        '<label>Model <input id="v8709Model" value="' + v8709Esc(a.model) + '"></label>' +
        '<div class="v8709-actions">' + v8709Btn('v8709SaveKey', v8709T('v8709_save', null, 'Save')) +
        v8709Btn('v8709ClearKey', v8709T('v8709_clear', null, 'Clear key')) + '</div>' +
        '<div class="v8709-note">' + v8709Esc(v8709T('v8709_key_note', null, 'Active key: {k}', { k: v8709MaskKey() })) + '</div></div>') +
      v8709Section(v8709T('v8709_image_read', null, 'Read an image'),
        '<div class="v8709-form"><label>' + v8709Esc(v8709T('v8709_prompt', null, 'Question')) +
        ' <input id="v8709Prompt" placeholder="' + v8709Esc(v8709T('v8709_prompt_ph', null, 'What is in this image?')) + '"></label>' +
        '<label>' + v8709Esc(v8709T('v8709_image_file', null, 'Image file')) + ' <input id="v8709Image" type="file" accept="image/*"></label>' +
        '<canvas id="v8709Canvas" class="v8709-canvas" width="240" height="160"></canvas>' +
        '<div class="v8709-actions">' + v8709Btn('v8709Analyze', v8709T('v8709_analyze', null, 'Analyze')) + '</div>' +
        '<div class="v8709-answer" id="v8709Answer">' + v8709Esc(a.lastAnswer || v8709T('v8709_answer_ph', null, 'Answer will appear here.')) + '</div></div>');
    var keyEl = body.querySelector('#v8709Key');
    var saveBtn = body.querySelector('#v8709SaveKey');
    if (saveBtn) saveBtn.onclick = function () {
      a.key = (keyEl && keyEl.value || '').trim();
      a.endpoint = (body.querySelector('#v8709Endpoint') || {}).value || a.endpoint;
      a.model = (body.querySelector('#v8709Model') || {}).value || a.model;
      v8709Save(); v8709Log('8709 api key ' + (a.key ? 'set' : 'cleared'));
      v8709Toast(v8709T('v8709_saved', null, 'Saved.'));
    };
    var clearBtn = body.querySelector('#v8709ClearKey');
    if (clearBtn) clearBtn.onclick = function () { a.key = ''; v8709Save(); v8709RenderAi(body); };
    var fileEl = body.querySelector('#v8709Image');
    var canvas = body.querySelector('#v8709Canvas');
    if (fileEl) fileEl.onchange = function () {
      var f = fileEl.files && fileEl.files[0]; if (!f || !canvas) return;
      var ctx2 = canvas.getContext && canvas.getContext('2d');
      if (!ctx2) return;
      if (typeof createImageBitmap === 'function') {
        createImageBitmap(f).then(function (bmp) {
          ctx2.drawImage(bmp, 0, 0, canvas.width, canvas.height); a.images.unshift({ name: f.name, at: Date.now() });
          a.images = a.images.slice(0, 12); v8709Save();
        }).catch(function () {});
      } else {
        var reader = new FileReader();
        reader.onload = function () {
          var img = new Image(); img.onload = function () { ctx2.drawImage(img, 0, 0, canvas.width, canvas.height); };
          img.src = String(reader.result);
        };
        reader.readAsDataURL(f);
      }
    };
    var analyze = body.querySelector('#v8709Analyze');
    if (analyze) analyze.onclick = function () {
      var prompt = (body.querySelector('#v8709Prompt') || {}).value || v8709T('v8709_prompt_ph', null, 'What is in this image?');
      var answer = body.querySelector('#v8709Answer');
      a.runs++; v8709Save();
      if (a.key && canvas && typeof canvas.toDataURL === 'function') {
        v8709Api('/api/ai/vision', {
          endpoint: a.endpoint, model: a.model, key: a.key,
          image: canvas.toDataURL('image/jpeg', 0.7), prompt: prompt
        }, function (res) {
          a.lastAnswer = res && res.ok ? String(res.text || '') :
            v8709T('v8709_ai_fail', null, 'API call failed; using local description.');
          v8709Save(); if (answer) answer.textContent = a.lastAnswer;
        });
      } else {
        a.lastAnswer = v8709T('v8709_ai_local', null, 'Local mode: image loaded ({n}). Add an API key for vision answers.', { n: a.images.length ? a.images[0].name : 'preview' });
        v8709Save(); if (answer) answer.textContent = a.lastAnswer;
      }
    };
  }

  /* ---------------- PowerShell workspace ---------------- */
  var V8709_PS = {
    help: ['help', 'Get-Date', 'Get-ComputerInfo', 'Get-Process', 'Get-Wifi', 'echo'],
    run: function (line) {
      var raw = String(line || '').trim();
      if (!raw) return { ok: true, text: '' };
      V8709.s.ps.last = raw;
      V8709.s.ps.history.unshift({ at: Date.now(), cmd: raw });
      V8709.s.ps.history = V8709.s.ps.history.slice(0, 60);
      var cmd = raw.split(/\s+/)[0].toLowerCase();
      var out;
      if (cmd === 'help' || cmd === '?') out = V8709_PS.help.join('\n');
      else if (cmd === 'get-date') out = new Date().toString();
      else if (cmd === 'echo') out = raw.slice(4).trim();
      else if (cmd === 'get-computerinfo' || cmd === 'get-process' || cmd === 'get-wifi') {
        V8709.s.ps.bridged++;
        return { ok: true, bridged: true, cmd: cmd, text: v8709T('v8709_ps_bridge', null, 'Querying local bridge for {c}...', { c: cmd }) };
      } else out = v8709T('v8709_ps_unknown', null, "Command '{c}' is not available in the simulator.", { c: cmd });
      v8709Save();
      return { ok: true, text: out };
    }
  };
  function v8709RenderPs(body) {
    body.className = 'v29-app tester8709-app v8709-ps';
    var hist = V8709.s.ps.history.slice(0, 12).map(function (h) {
      return '<div class="v8709-ps-line"><span>PS&gt;</span> ' + v8709Esc(h.cmd) + '</div>';
    }).join('') || v8709Esc(v8709T('v8709_ps_empty', null, 'Type help to see commands.'));
    body.innerHTML = v8709Head(v8709T('app_powershell8709', null, 'PowerShell'),
      v8709T('v8709_ps_d', null, 'A safe command workspace with local bridge queries.'), 'POWERSHELL') +
      v8709Section(v8709T('v8709_ps_terminal', null, 'Terminal'),
        '<div class="v8709-terminal" id="v8709Term">' + hist + '</div>' +
        '<div class="v8709-form"><input id="v8709Cmd" placeholder="PS&gt; help">' +
        '<div class="v8709-actions">' + v8709Btn('v8709Run', v8709T('v8709_run', null, 'Run')) + '</div></div>') +
      '<div class="v8709-note">' + v8709Esc(v8709T('v8709_ps_note', null, 'Only fixed, read-only commands are forwarded to the bridge.')) + '</div>';
    var run = function () {
      var input = body.querySelector('#v8709Cmd'), term = body.querySelector('#v8709Term');
      var line = input && input.value; if (!line) return;
      var r = V8709_PS.run(line);
      if (input) input.value = '';
      if (term) term.innerHTML += '<div class="v8709-ps-line"><span>PS&gt;</span> ' + v8709Esc(line) + '</div>' +
        '<pre class="v8709-ps-out">' + v8709Esc(r.text) + '</pre>';
      if (r.bridged) {
        var path = r.cmd === 'get-wifi' ? '/api/wifi/status' : '/api/local/run';
        var payload = r.cmd === 'get-wifi' ? null : { cmd: 'systeminfo' };
        if (r.cmd === 'get-process') payload = { cmd: 'tasklist' };
        v8709Api(path, payload, function (res) {
          if (term && res) term.innerHTML += '<pre class="v8709-ps-out">' +
            v8709Esc(String(res.stdout || res.error || JSON.stringify(res)).slice(0, 1200)) + '</pre>';
        });
      }
    };
    var btn = body.querySelector('#v8709Run'); if (btn) btn.onclick = run;
    var input = body.querySelector('#v8709Cmd');
    if (input) input.onkeydown = function (e) { if (e.key === 'Enter') { e.preventDefault(); run(); } };
  }

  /* ---------------- amazcn.com store ---------------- */
  function v8709CartCount() {
    return Object.keys(V8709.s.shop.cart).reduce(function (a, k) { return a + (Number(V8709.s.shop.cart[k]) || 0); }, 0);
  }
  function v8709RenderShop(body) {
    body.className = 'v29-app tester8709-app v8709-shop';
    var items = V8709_SHOP.map(function (p) {
      var qty = V8709.s.shop.cart[p[2]] || 0;
      return '<div class="v8709-product"><div class="v8709-art">' + v8709Esc(p[2]) + '</div>' +
        '<b>' + v8709Esc(p[0]) + '</b><span>¥' + p[1] + '</span>' +
        '<div class="v8709-actions">' + v8709Btn('v8709Add_' + p[2], v8709T('v8709_add', null, 'Add') + (qty ? ' (' + qty + ')' : '')) + '</div></div>';
    }).join('');
    body.innerHTML = '<div class="v8709-browser-bar"><span>amazcn.com</span><b>' +
      v8709T('v8709_cart', null, 'Cart') + ': ' + v8709CartCount() + '</b></div>' +
      v8709Head('amazcn.com', v8709T('v8709_shop_d', null, 'A simulated shopping site - no real purchases.'), 'SHOP') +
      v8709Section(v8709T('v8709_products', null, 'Products'), '<div class="v8709-products">' + items + '</div>') +
      v8709Section(v8709T('v8709_checkout', null, 'Checkout'),
        '<div class="v8709-kv"><span>' + v8709Esc(v8709T('v8709_orders', null, 'Orders placed')) + '</span><b>' + V8709.s.shop.orders.length + '</b></div>' +
        '<div class="v8709-actions">' + v8709Btn('v8709Checkout', v8709T('v8709_checkout_btn', null, 'Place order')) +
        v8709Btn('v8709ClearCart', v8709T('v8709_clear_cart', null, 'Clear cart')) + '</div>');
    V8709_SHOP.forEach(function (p) {
      var btn = body.querySelector('#v8709Add_' + p[2]);
      if (btn) btn.onclick = function () {
        V8709.s.shop.cart[p[2]] = (V8709.s.shop.cart[p[2]] || 0) + 1;
        V8709.s.shop.last = p[0]; v8709Save(); v8709RenderShop(body);
      };
    });
    var co = body.querySelector('#v8709Checkout');
    if (co) co.onclick = function () {
      var count = v8709CartCount(); if (!count) { v8709Toast(v8709T('v8709_empty_cart', null, 'Cart is empty.')); return; }
      var total = Object.keys(V8709.s.shop.cart).reduce(function (sum, key) {
        var item = V8709_SHOP.filter(function (p) { return p[2] === key; })[0];
        return sum + (item ? item[1] * V8709.s.shop.cart[key] : 0);
      }, 0);
      var order = { at: Date.now(), items: V8709.s.shop.cart, total: total, id: 'AMZ-' + Date.now().toString().slice(-8) };
      V8709.s.shop.orders.unshift(order); V8709.s.shop.cart = {}; v8709Save();
      v8709Toast(v8709T('v8709_order_done', { id: order.id }, 'Order {id} placed.'));
      v8709RenderShop(body);
    };
    var cc = body.querySelector('#v8709ClearCart');
    if (cc) cc.onclick = function () { V8709.s.shop.cart = {}; v8709Save(); v8709RenderShop(body); };
  }

  /* ---------------- File support ---------------- */
  function v8709Ext(name) {
    var m = String(name || '').toLowerCase().match(/\.[a-z0-9]+$/); return m ? m[0] : '';
  }
  function v8709Supported(name) {
    return V8709_DOCS.some(function (d) { return d[0] === v8709Ext(name); });
  }
  function v8709RenderFiles(body) {
    body.className = 'v29-app tester8709-app v8709-files';
    var types = V8709_DOCS.map(function (d) {
      return '<div class="v8709-doctype"><b>' + d[0] + '</b><span>' + v8709Esc(v8709T(d[2], null, d[1])) + '</span></div>';
    }).join('');
    var opened = V8709.s.docs.opened.slice(0, 8).map(function (n) {
      return '<div class="v8709-kv"><span>' + v8709Esc(n) + '</span><b>✓</b></div>';
    }).join('') || v8709Esc(v8709T('v8709_docs_none', null, 'No files opened yet.'));
    body.innerHTML = v8709Head(v8709T('app_files8709', null, 'Document Viewer'),
      v8709T('v8709_docs_d', null, 'PPT, DOC, CSV and SVG previews through the local bridge.'), 'DOCS') +
      v8709Section(v8709T('v8709_supported', null, 'Supported formats'), '<div class="v8709-doctypes">' + types + '</div>') +
      v8709Section(v8709T('v8709_open_file', null, 'Open a file'),
        '<div class="v8709-form"><label>' + v8709Esc(v8709T('v8709_file_path', null, 'File path')) +
        ' <input id="v8709Path" placeholder="C:\\Users\\...\\report.docx"></label>' +
        '<div class="v8709-actions">' + v8709Btn('v8709Open', v8709T('v8709_open', null, 'Open')) + '</div>' +
        '<pre class="v8709-docout" id="v8709DocOut">' + v8709Esc(v8709T('v8709_docs_ph', null, 'Preview will appear here.')) + '</pre></div>') +
      v8709Section(v8709T('v8709_recent_docs', null, 'Recently opened'), opened);
    var btn = body.querySelector('#v8709Open');
    if (btn) btn.onclick = function () {
      var path = (body.querySelector('#v8709Path') || {}).value || '';
      if (!v8709Supported(path)) { v8709Toast(v8709T('v8709_unsupported', null, 'Unsupported file type.')); return; }
      v8709Api('/api/file/preview', { path: path }, function (res) {
        V8709.s.docs.opened.unshift(path); V8709.s.docs.last = path;
        V8709.s.docs.opened = V8709.s.docs.opened.slice(0, 40); v8709Save();
        var out = body.querySelector('#v8709DocOut');
        if (out) out.textContent = res && res.ok ? String(res.text || '').slice(0, 4000) :
          v8709T('v8709_doc_fail', null, 'Preview failed: {e}', { e: res && res.error || 'unknown' });
      });
    };
  }

  /* ---------------- Super hub ---------------- */
  function v8709FullAudit() {
    return {
      build: VTESTER8709.version,
      flags: { enabled: v8709OnCount(), total: V8709_KEYS.length },
      capture: { count: V8709.s.capture.count, hotkey: V8709.keyHooked },
      ai: { runs: V8709.s.ai.runs, hasKey: !!V8709.s.ai.key, images: V8709.s.ai.images.length },
      ps: { commands: V8709.s.ps.history.length, bridged: V8709.s.ps.bridged },
      shop: { cart: v8709CartCount(), orders: V8709.s.shop.orders.length },
      docs: { opened: V8709.s.docs.opened.length },
      opens: V8709.s.audit.opens
    };
  }
  function v8709Export() {
    var a = v8709FullAudit();
    v8709Log('8709 export: captures=' + a.capture.count + ' ai=' + a.ai.runs + ' ps=' + a.ps.commands + ' orders=' + a.shop.orders);
    v8709Toast(v8709T('v8709_export_done', null, 'Audit exported to the debug log.'));
    return a;
  }
  function v8709RenderHub(body) {
    body.className = 'v29-app tester8709-app v8709-hub';
    var links = [['capture8709', 'app_capture8709'], ['aivision8709', 'app_aivision8709'],
      ['powershell8709', 'app_powershell8709'], ['amazcn8709', 'app_amazcn8709'], ['files8709', 'app_files8709']];
    body.innerHTML = v8709Head(v8709T('app_superhub8709', null, '8709 Hub'),
      v8709T('v8709_hub_d', null, 'Everything added in this build.'), 'SUPER') +
      '<div class="v8709-links">' + links.map(function (p) {
        return '<button type="button" class="v8709-link" data-v8709-open="' + p[0] + '">' + v8709Esc(v8709T(p[1], null, p[0])) + '</button>';
      }).join('') + '</div>' +
      v8709Section(v8709T('v8709_audit', null, 'Live audit'),
        '<div class="v8709-kv"><span>' + v8709Esc(v8709T('v8709_flags_on', null, 'Flags on')) + '</span><b>' + v8709OnCount() + '/' + V8709_KEYS.length + '</b></div>' +
        '<div class="v8709-kv"><span>' + v8709Esc(v8709T('v8709_captures', null, 'Screenshots')) + '</span><b>' + V8709.s.capture.count + '</b></div>' +
        '<div class="v8709-kv"><span>' + v8709Esc(v8709T('v8709_orders', null, 'Orders placed')) + '</span><b>' + V8709.s.shop.orders.length + '</b></div>') +
      '<div class="v8709-actions">' + v8709Btn('v8709Export', v8709T('v8709_export', null, 'Export audit')) + '</div>';
    Array.prototype.forEach.call(body.querySelectorAll('[data-v8709-open]'), function (el) {
      el.onclick = function () { if (typeof AppWindows !== 'undefined' && AppWindows.open) AppWindows.open(el.getAttribute('data-v8709-open')); };
    });
    var exp = body.querySelector('#v8709Export');
    if (exp) exp.onclick = v8709Export;
  }

  var V8709_RENDER = {
    capture8709: v8709RenderCapture, aivision8709: v8709RenderAi,
    powershell8709: v8709RenderPs, amazcn8709: v8709RenderShop,
    files8709: v8709RenderFiles, superhub8709: v8709RenderHub
  };

  /* ---------------- Hooks ---------------- */
  if (typeof AppWindows !== 'undefined' && typeof AppWindows._renderContent === 'function') {
    var v8709ContentOld = AppWindows._renderContent;
    AppWindows._renderContent = function (win, type, opts) {
      var out = v8709ContentOld.apply(this, arguments);
      if (V8709_RENDER[type]) { v8709Note(type); return V8709_RENDER[type](win.querySelector('.win-body'), opts); }
      return out;
    };
    V8709.renderWrapper = true;
  }
  if (typeof V27 !== 'undefined') V27.types = V27.types.concat(VTESTER8709.types);
  if (typeof V231_CATS !== 'undefined') {
    V231_CATS.capture8709 = 'system'; V231_CATS.aivision8709 = 'productivity';
    V231_CATS.powershell8709 = 'system'; V231_CATS.amazcn8709 = 'entertainment';
    V231_CATS.files8709 = 'system'; V231_CATS.superhub8709 = 'system';
  }

  var V8709_ARGS = ['capture', 'captureProbe', 'aiVision', 'aiKey', 'psRun', 'shopOpen', 'filePreview', 'audit8709'];
  if (typeof C4_GROUPS !== 'undefined') {
    C4_GROUPS.super8709 = V8709_ARGS.slice();
    if (typeof C4_GROUP_LABEL !== 'undefined') C4_GROUP_LABEL.super8709 = 'c4_g_super8709';
  }
  if (typeof C4_ARGS !== 'undefined') {
    V8709_ARGS.forEach(function (a) { if (C4_ARGS.indexOf(a) < 0) C4_ARGS.push(a); });
  }
  if (typeof t4123RunArg === 'function') {
    var v8709ArgOld = t4123RunArg;
    t4123RunArg = function (cmd, value) {
      var c = String(cmd || '');
      var apps = { capture: 'capture8709', captureProbe: 'capture8709', aiVision: 'aivision8709', aiKey: 'aivision8709', psRun: 'powershell8709', shopOpen: 'amazcn8709', filePreview: 'files8709' };
      if (apps[c]) { if (typeof AppWindows !== 'undefined' && AppWindows.open) AppWindows.open(apps[c]); v8709Log('8709: opened ' + apps[c]); return; }
      if (c === 'capture') { v8709Capture(function () {}); return; }
      if (c === 'psRun') { var r = V8709_PS.run(String(value || 'help')); v8709Log('8709 ps: ' + String(r.text).slice(0, 80)); return; }
      if (c === 'audit8709') { var a = v8709FullAudit(); v8709Log('8709 audit: capture=' + a.capture.count + ' ai=' + a.ai.runs + ' ps=' + a.ps.commands); return; }
      return v8709ArgOld.apply(this, arguments);
    };
  }

  /* ---------------- Boot & expose ---------------- */
  v8709Load();
  v8709BindHotkey();
  window.__simulator8709 = {
    version: VTESTER8709.version,
    release: VTESTER8709.release,
    apps: VTESTER8709.types.slice(),
    render: V8709_RENDER,
    flags: { all: V8709_KEYS.slice(), groups: V8709_ORDER.slice(), is: v8709Flag, set: v8709SetFlag, count: v8709OnCount },
    capture: { take: v8709Capture, bindHotkey: v8709BindHotkey, history: function () { return V8709.s.capture.shots.slice(); }, count: function () { return V8709.s.capture.count; } },
    ai: { setKey: function (k) { V8709.s.ai.key = String(k || ''); v8709Save(); }, hasKey: function () { return !!V8709.s.ai.key; }, runs: function () { return V8709.s.ai.runs; }, images: function () { return V8709.s.ai.images.slice(); } },
    ps: { run: function (line) { return V8709_PS.run(line); }, history: function () { return V8709.s.ps.history.slice(); }, commands: V8709_PS.help.slice() },
    shop: { products: V8709_SHOP.map(function (p) { return p[0]; }), add: function (id) { if (V8709_SHOP.some(function (p) { return p[2] === id; })) { V8709.s.shop.cart[id] = (V8709.s.shop.cart[id] || 0) + 1; v8709Save(); return true; } return false; }, cartCount: v8709CartCount, orders: function () { return V8709.s.shop.orders.slice(); } },
    docs: { supported: v8709Supported, ext: v8709Ext, formats: V8709_DOCS.map(function (d) { return d[0]; }), opened: function () { return V8709.s.docs.opened.slice(); } },
    audit: v8709FullAudit,
    export: v8709Export,
    state: V8709
  };
