# Changelog — Windows Simulator line

This file carries the complete version history of the Windows Simulator project. `26350.5613` is the C-shell edition in its own repository; it bundles all 66 releases of the browser line as working code.

## 26350.5613 — C shell + complete bundled simulator (this repository)

- **Full Tester simulator bundled verbatim** in `web/` — all 66 releases, 59 merged JS modules, ~40 localhost APIs, 11 offline languages, every subsystem (AI, devices, Wi-Fi, games, compiler, gestures, rollback, …). Nothing rewritten or trimmed.
- `web/serve.py` (1419-line backend) kept byte-for-byte unchanged — the proven, bug-free API layer. Verified: 15/15 GET endpoints + all static assets return 200.
- Native Win32 C shell: gradient wallpaper, app-tile grid, double-click to launch, right-click theme toggle.
- Working Start menu with live search; taskbar with pinned apps and clock.
- **C launcher** (`src/launcher.c`): locates Python, spawns the backend hidden, polls the port, opens the browser; `Full Sim` tile and `run_full_simulator.bat` boot the whole thing in one step.
- 15 lightweight native apps: Files, Notepad, Paint, Terminal, Calculator, Settings, Task Manager, Sticky Notes, Weather, Arcade, Fetch, World Clock, Diagnostics, What's New, About.
- Rebuild sources (`work/`: `all.js`, `all.py`, `build_multi.py`, 217 parts) and 176 archived pre-merge sources included — the full simulator can be rebuilt from source.
- Compiles cleanly with GCC 16.2.0 (C99, `-Wall -Wextra -Wpedantic`, 0 warnings / 0 errors); Win32 smoke test passed.
- Hidden `--dark` mode retained from the 26340 line.

## Browser-based line (carried forward as working code in `web/`)

- **26350.2013 — Power Tools Edition**: mouse gestures, global search, real-image Paint, Ctrl+C/V/S/Z, version rollback, mini compiler, syntax checker.
- **26350.0124 — [Danger Update]**: merged 172 sources into `all.py` / `all.js`, archived originals by extension, unified centers into System Center.
- **26350.0123 — Alpha Labs Edition**: experiment lab, channel board, diagnostics; Alpha | Unstable channel.
- **26341.9263 — Unstable Apps Edition**: photo viewer, archive tool, disk cleaner with action-triggered rough edges.
- **26341.8832 — Power Tools Edition**: AI butler, File Explorer Pro, multi-user lock, Widget Studio.
- **26341.0283** — series opener. **26340.9513** — efficiency & account. **26340.5013** — developer release. **26340.2901** — stability. **26340.0564** — smart pen & secure link. **26330.9876** — phone link final. **26330.8709** — capture, AI vision & docs. **26330.8130** — games, devices & network. **26330.8001** — settings unified. **26330.7001** — BIOS & desktop. **26330.6012** — wallpaper & widget. **26330.5032** — sandbox & focus. **26330.3265** — super hub. **26330.2139a** — bridge, runtime & search. **26330.0123** — AI, security, cloud & games. **26312 / 26311 / 26310** series and all 36.0 alpha/beta builds before them.

For the full 66-entry detail of the browser line, see the `CHANGELOG.md` in the `Windows-Simulator-Tester` repository.
