# Windows Simulator — C Edition

A **native Win32 C shell** that wraps the **complete, unmodified Windows Simulator Tester** — every one of its 66 releases, 59 web modules, ~40 backend APIs, 11 language packs and all subsystems. The native part is a real double-clickable `.exe`; the full simulator is bundled verbatim and launched from it.

> **Version:** `36.0.26350.5613`
> **Channel:** Tester (C shell + full bundled simulator) · Alpha | Unstable
> **Repository:** Windows-Simulator-C (independent)

---

## Quick start

> **Build status:** the C shell compiles cleanly with GCC 16.2.0 (MinGW-w64, C99, `-Wall -Wextra -Wpedantic`, **0 warnings / 0 errors**) and passed a Win32 smoke test. The bundled backend was booted and **15/15 GET APIs + all static assets returned 200**.

Simplest: **double-click `simulator.exe`**. It shows the native desktop and automatically boots the full simulator + opens your browser. To see only the lightweight native desktop, run `simulator.exe --shell-only`.

Other ways to run the **full simulator** (all equivalent):

```bat
run_full_simulator.bat          :: one-click: starts server + opens browser
```

or double-click `simulator.exe` → click the **Full Sim** tile, or:

```bat
cd web && py serve.py
```

Then open **<http://127.0.0.1:8765/index.html>** (the `:8765` port is required).

> **Note on Python:** on Windows, `python.exe` under `WindowsApps` is a Microsoft Store redirector stub — it does not run scripts. The launcher and the BAT both prefer the real `py` launcher (and verify each candidate with `--version`), so the simulator works even when only the Store stub is on `PATH`. You can force a specific interpreter with `set W11SIM_PYTHON=C:\path\to\python.exe`.

Need a different port? `set W11SIM_PORT=8791` before launching, then open `http://127.0.0.1:8791/index.html`. The C launcher reads the same variable.

**Build the native shell** (needs MinGW-w64 / gcc on PATH): `build.bat` or `make`.

---

## What's actually inside

### 1. The complete Tester simulator — bundled verbatim (`web/`)

Nothing was rewritten or trimmed. This is the full browser simulator carried forward release-by-release, so **all features from all 66 versions are present**:

- **Shell & desktop** — Fluent UI, themes, wallpapers, icon packs, BIOS POST simulation, layouts, context menus, Run 2.0, Command Palette, task manager, virtual desktops.
- **Productivity** — File Explorer Pro, Notepad, Paint (with real image insert + Ctrl+C/V/S/Z), Photos, Snipping Tool, calendar, clipboard, widgets, text & color tools.
- **AI & assistants** — local intent-routing butlers, Copilot sessions, AI mail fill, AI vision (bring-your-own-key).
- **Devices & network** — phone link, smart pen, Bluetooth, real Wi-Fi scanning via the local bridge, device readouts, connectivity hub.
- **Developer tools** — Debugging API, mini compiler, syntax check, local runtime, certutil, bridge lab, search lab.
- **Games** — snake, tetris, 2048, minesweeper, reaction game, arcade with saved scores.
- **Systems** — unified Settings Hub, feature flags, diagnostics center, audit & JSON export, 11 offline languages.
- **26350.2013 Power Tools** — mouse gestures, search center, version rollback, real-image paint, compiler, linter.

**Backend** (`web/serve.py`, 1419 lines, unchanged) exposes ~40 whitelisted, localhost-only `/api/*` endpoints: AI butler/mailfill/vision, bridge & local runtime, filesystem, Wi-Fi, phone/pen devices, capture, SSL/HTTP probes, system stats, theme, mail (SMTP/IMAP).

### 2. The native C shell (`simulator.exe`)

A real Win32 desktop, independent of any browser, with 15 lightweight native apps:

| Part | Behaviour |
| --- | --- |
| **Desktop** | Gradient wallpaper, version watermark, app-tile grid. Double-click to launch; right-click toggles light/dark. |
| **Start menu** | Click **START**, type to filter apps, click to launch. |
| **Taskbar** | Pinned app buttons, live clock, version tag. |
| **Full Sim tile** | Boots the bundled Python backend and opens the complete browser simulator. |

Native apps: Files, Notepad, Paint (mouse drawing), Terminal (`help`/`ver`/`echo`/`cls`/`date`/`dir`/`apps`/`theme`/`whoami`/`exit`), Calculator, Settings, Task Manager, Sticky Notes, Weather, Arcade, Fetch, World Clock, Diagnostics, What's New, About.

### 3. C launcher (`src/launcher.c`)

The bridge between the two halves: locates Python (`W11SIM_PYTHON` override → PATH → common install dirs), spawns `web/serve.py` hidden with `W11SIM_NO_BROWSER=1`, polls `127.0.0.1:<port>` until ready, then opens the system browser. `sim_launcher_stop()` terminates the server. No external C libraries — just Win32 + Winsock.

---

## Architecture

```
web/                       the full Tester simulator, VERBATIM (96 files)
  index.html               single-page shell (loaded by all releases)
  scripts/app.js           1.9 MB — all 59 modules, merged
  scripts/locales_builtin.js  11 offline language packs
  styles/                  per-release CSS (60+ files)
  locales/                 11 JSON language sources
  serve.py                 localhost-only Python API backend (UNCHANGED)
work/                      rebuild sources for the web simulator
  all.js / all.py          merged modules + locale patches
  build_multi.py           version/injection build chain
  parts/                   217 UI fragments
  assets/wallpapers/       wallpaper sources
archive/                   original 176 pre-merge sources (git history intact)
src/launcher.c             C → Python bridge and browser launch
src/*.c                    native shell + 15 apps (C99, Win32 only)
include/sim.h              shared header: identity, registry, APIs
```

Every native app registers its own window class and `WndProc` — no framework, just the Win32 message loop. The browser half is the proven, unmodified Tester build; mixing C (native shell + launcher) with Python (backend) is deliberate — it keeps every API bug-free instead of re-implementing 1419 lines and re-introducing bugs.

---

## Version history

All 66 historical releases are carried forward **as working code** in `web/`. See [CHANGELOG.md](CHANGELOG.md) for the full version-by-version history, from `26350.2013 Power Tools` through `0124 Danger Update`, `0123 Alpha Labs`, `9263`, `8832`, `0283`, `9513` and every build before.

`26350.5613` marks the point where the project gained a native C shell and bundled the complete simulator inside it — full functionality, no compromises.

---

## License & notes

MIT License. Copyright (c) 2026 Chentiansuing.

Made with AI. No obfuscation. No affiliation with Microsoft or Windows. Any resemblance to actual persons or events is purely coincidental.

Any problems: please open a pull request or discussion.
