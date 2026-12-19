# Changelog — Windows Simulator line

This file carries the complete version history of the Windows Simulator project. The browser-based line (`README`/`work` repository) ended at `36.0.26350.2013`; `26350.5613` is the native C rewrite in its own repository.

## 26350.5613 — Native C Rewrite (this repository)

- Entire simulator rebuilt from scratch in pure C with the Win32 API — no browser, no Python, no dependencies.
- Native desktop shell: gradient wallpaper, app-tile grid, double-click to launch, right-click theme toggle.
- Working Start menu with live search over all apps; taskbar with pinned apps and clock.
- Light/dark theme engine that repaints every window.
- 15 real interactive apps: Files, Notepad, Paint, Terminal (command interpreter), Calculator, Settings, Task Manager, Sticky Notes, Weather, Arcade, Fetch, World Clock, Diagnostics, What's New, About.
- Hidden `--dark` mode retained from the 26340 line.

## Browser-based line (carried forward in spirit)

- **26350.2013 — Power Tools Edition**: mouse gestures, global search, real-image Paint, Ctrl+C/V/S/Z, version rollback, mini compiler, syntax checker.
- **26350.0124 — [Danger Update]**: merged 172 sources into `all.py` / `all.js`, archived originals by extension, unified centers into System Center.
- **26350.0123 — Alpha Labs Edition**: experiment lab, channel board, diagnostics; Alpha | Unstable channel.
- **26341.9263 — Unstable Apps Edition**: photo viewer, archive tool, disk cleaner with action-triggered rough edges.
- **26341.8832 — Power Tools Edition**: AI butler, File Explorer Pro, multi-user lock, Widget Studio.
- **26341.0283** — series opener. **26340.9513** — efficiency & account. **26340.5013** — developer release. **26340.2901** — stability. **26340.0564** — smart pen & secure link. **26330.9876** — phone link final. **26330.8709** — capture, AI vision & docs. **26330.8130** — games, devices & network. **26330.8001** — settings unified. **26330.7001** — BIOS & desktop. **26330.6012** — wallpaper & widget. **26330.5032** — sandbox & focus. **26330.3265** — super hub. **26330.2139a** — bridge, runtime & search. **26330.0123** — AI, security, cloud & games. **26312 / 26311 / 26310** series and all 36.0 alpha/beta builds before them.

For the full 66-entry detail of the browser line, see the `CHANGELOG.md` in the `Windows-Simulator-Tester` repository.
