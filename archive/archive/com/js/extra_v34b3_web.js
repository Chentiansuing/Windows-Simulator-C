  /* ============================================================
     34.0 Beta 3 — Fluent 11 icons + Settings completion
     Fluent 风格矢量图标（不使用微软二进制素材）
     ============================================================ */
  var V34 = window.V34 || { types: [] };
  V34.version = '34.0.0-beta.3+5';
  V34.build = '5';

  var V34B3 = {
    icons: {
      settings: '<svg viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="v34b3g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#7ab8ff"/><stop offset="1" stop-color="#0067c0"/></linearGradient></defs><path fill="url(#v34b3g)" d="M10.3 2h3.4l.5 2.2c.6.2 1.2.5 1.7.8l2.1-1 2.4 2.4-1 2.1c.3.5.6 1.1.8 1.7l2.2.5v3.4l-2.2.5c-.2.6-.5 1.2-.8 1.7l1 2.1-2.4 2.4-2.1-1c-.5.3-1.1.6-1.7.8l-.5 2.2h-3.4l-.5-2.2c-.6-.2-1.2-.5-1.7-.8l-2.1 1-2.4-2.4 1-2.1c-.3-.5-.6-1.1-.8-1.7L2 13.7v-3.4l2.2-.5c.2-.6.5-1.2.8-1.7l-1-2.1 2.4-2.4 2.1 1c.5-.3 1.1-.6 1.7-.8L10.3 2Z"/><circle cx="12" cy="12" r="3.2" fill="#fff"/></svg>',
      explorer: '<svg viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="v34b3f" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#ffd76a"/><stop offset="1" stop-color="#f0a500"/></linearGradient></defs><path fill="#c98a16" d="M2 7a2 2 0 0 1 2-2h5l2 2.5h9a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7Z"/><path fill="url(#v34b3f)" d="M2 9h20l-2 10H4L2 9Z"/><path d="M2 9h20l-.5 2.5H2.5L2 9Z" fill="#fff" opacity=".28"/></svg>',
      edge: '<svg viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="v34b3e" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#0dd3ff"/><stop offset="1" stop-color="#0067c0"/></linearGradient></defs><circle cx="12" cy="12" r="10" fill="url(#v34b3e)"/><path d="M4.5 14.5C6 9.8 9.6 7 13.8 7c4.6 0 6.7 3 6.2 6.2-.3 2.3-2.5 4.3-5.2 4.3-3.3 0-5.4-2-7.6-1.8-.7.1-1.8.5-2.7 1Z" fill="#62e6ff" opacity=".92"/><path d="M8.7 17c2.4-1.6 4.6-2.2 6.8-1.5 1.1.4 1.8 1.1 2 2-3.1 1-6.4.9-8.8-.5Z" fill="#0a8fc4"/></svg>',
      store: '<svg viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="v34b3s" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#49b7ff"/><stop offset="1" stop-color="#0067b8"/></linearGradient></defs><path fill="url(#v34b3s)" d="M6 8h12l-1.2 11.5a2 2 0 0 1-2 1.8H9.2a2 2 0 0 1-2-1.8L6 8Z"/><path d="M9 8V6.2a3 3 0 0 1 6 0V8" fill="none" stroke="#fff" stroke-width="1.8"/></svg>',
      mail: '<svg viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="v34b3m" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#4fb3ff"/><stop offset="1" stop-color="#0f6cbd"/></linearGradient></defs><rect x="3" y="5" width="18" height="14" rx="2.5" fill="url(#v34b3m)"/><path d="M4 7l8 6 8-6" fill="none" stroke="#fff" stroke-width="1.7"/></svg>',
      photos: '<svg viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="v34b3p" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#6fc8ff"/><stop offset="1" stop-color="#2b6ed8"/></linearGradient></defs><rect x="3" y="5" width="18" height="14" rx="2.5" fill="url(#v34b3p)"/><circle cx="8.5" cy="9.5" r="1.8" fill="#fff"/><path d="M4 17l4.7-4.7 3 3 3.8-4.2 4.5 4.4" fill="none" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>',
      calc: '<svg viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="v34b3c" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#8fd36a"/><stop offset="1" stop-color="#2f7d32"/></linearGradient></defs><rect x="4" y="2.5" width="16" height="19" rx="2.5" fill="url(#v34b3c)"/><rect x="6.5" y="5" width="11" height="3.5" rx=".7" fill="#fff" opacity=".92"/><g fill="#fff"><circle cx="8" cy="12" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="16" cy="12" r="1.3"/><circle cx="8" cy="16.5" r="1.3"/><circle cx="12" cy="16.5" r="1.3"/><circle cx="16" cy="16.5" r="1.3"/></g></svg>',
      notepad: '<svg viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="v34b3n" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#a97bff"/><stop offset="1" stop-color="#5c2d91"/></linearGradient></defs><path fill="url(#v34b3n)" d="M5 2.5h9l5 5v14H5V2.5Z"/><path d="M14 2.5v5h5" fill="#43206b"/><g stroke="#fff" stroke-width="1.5" stroke-linecap="round"><path d="M8 12h8M8 15.5h8M8 19h5"/></g></svg>',
      cmd: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="3" width="20" height="18" rx="2.5" fill="#111827"/><path d="M6 9l3 3-3 3M11 16h6" fill="none" stroke="#4ec9b0" stroke-width="2" stroke-linecap="round"/></svg>',
      terminal: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="3" width="20" height="18" rx="2.5" fill="#111827"/><path d="M6 9l3 3-3 3M11 16h6" fill="none" stroke="#4ec9b0" stroke-width="2" stroke-linecap="round"/></svg>',
      taskmgr: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2.5" fill="#1f6feb"/><path d="M6.5 8h11M6.5 12h11M6.5 16h7" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/><circle cx="17" cy="16" r="2" fill="#7ee2b8"/></svg>',
      recycle: '<svg viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="v34b3r" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#9fd8ff"/><stop offset="1" stop-color="#5b7f9e"/></linearGradient></defs><path d="M6 8h12l-1.2 11.5a2 2 0 0 1-2 1.8H9.2a2 2 0 0 1-2-1.8L6 8Z" fill="url(#v34b3r)"/><path d="M9 8V6.4a3 3 0 0 1 6 0V8" fill="none" stroke="#3f5b73" stroke-width="1.6"/><path d="M10 12v6M14 12v6" stroke="#fff" stroke-width="1.3" opacity=".8"/></svg>',
      aerocenter: '<svg viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="v34b3a" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#65b8ff"/><stop offset=".5" stop-color="#b06bff"/><stop offset="1" stop-color="#ff9ec4"/></linearGradient></defs><circle cx="12" cy="12" r="10" fill="url(#v34b3a)"/><path d="M5.5 15c4-5.5 9-5.5 13 0" fill="none" stroke="#fff" stroke-width="1.7"/></svg>',
      diag: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l8 3v6.2c0 5-3.2 8.2-8 9.3-4.8-1.1-8-4.3-8-9.3V5.5l8-3Z" fill="#0f9d58"/><path d="M8.3 12l2.6 2.6 5-5.2" fill="none" stroke="#fff" stroke-width="1.9"/></svg>',
      setup: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="2.5" width="8.5" height="8.5" rx="1" fill="#0a84ff"/><rect x="13" y="2.5" width="8.5" height="8.5" rx="1" fill="#0a84ff"/><rect x="2.5" y="13" width="8.5" height="8.5" rx="1" fill="#0a84ff"/><rect x="13" y="13" width="8.5" height="8.5" rx="1" fill="#0a84ff"/></svg>'
    }
  };

  var v34b3IconOld = AppWindows._defaultIcon;
  AppWindows._defaultIcon = function (type) {
    return V34B3.icons[type] || v34b3IconOld.call(this, type);
  };

  function v34b3PatchStatic() {
    $$('[data-open]').forEach(function (el) {
      var svg = el.querySelector('svg');
      var icon = V34B3.icons[el.dataset.open];
      if (svg && icon) svg.outerHTML = icon;
    });
    $$('[data-app]').forEach(function (el) {
      var svg = el.querySelector('svg');
      var icon = V34B3.icons[el.dataset.app];
      if (svg && icon) svg.outerHTML = icon;
    });
  }
  var v34b3GoOld = go;
  go = function (id) { v34b3GoOld(id); v34b3PatchStatic(); };
  document.addEventListener('DOMContentLoaded', v34b3PatchStatic);
  document.addEventListener('langchange', v34b3PatchStatic);
