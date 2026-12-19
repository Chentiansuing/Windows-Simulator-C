# Windows Simulator — C Edition

A **native Win32 rewrite** of the Windows Simulator, written from scratch in pure C with the Win32 API. No browser, no Python, no JavaScript, no third-party libraries. It is a real `.exe` you double-click to run.

> **Version:** `36.0.26350.5613`
> **Channel:** Tester (C rewrite) · Alpha | Unstable
> **Repository:** Windows-Simulator-C (independent)

---

## Quick start

> **Build status:** verified to compile cleanly with GCC 16.2.0 (MinGW-w64, C99, `-Wall -Wextra -Wpedantic`, **0 warnings / 0 errors**) and passed a Win32 smoke test (desktop + taskbar windows respond).

**Build it** (needs MinGW-w64 / gcc on PATH):

```bat
build.bat
```

or with make:

```bat
make
```

**Run it:** double-click `simulator.exe`, or:

```bat
simulator.exe
simulator.exe --dark   :: arm the hidden dark mode once
```

---

## What's in the box

A working desktop shell entirely in C:

| Part | Behaviour |
| --- | --- |
| **Desktop** | Gradient wallpaper, version watermark, a grid of app tiles. Double-click a tile to launch. Right-click toggles light/dark (hidden, no on-screen hint). |
| **Start menu** | Click **START** on the taskbar; type in the search box to filter all 15 apps; click a result to launch. Top-right exits. |
| **Taskbar** | Pinned app buttons, a live clock, and the version tag. |
| **Theme engine** | Light and dark palettes; switches repaint every window. Also toggled from Settings or the `theme` terminal command. |

### Built-in apps (15, all interactive)

- **Files** — type a real path and browse actual directories (D/F, sizes).
- **Notepad** — a real multi-line editor with save-to-disk via a native dialog.
- **Paint** — draw with the mouse in six colors; clear the canvas.
- **Terminal** — a working command interpreter: `help`, `ver`, `echo`, `cls`, `date`, `dir`, `apps`, `theme`, `whoami`, `exit`.
- **Calculator** — a clickable four-function calculator.
- **Settings** — toggle theme, jump to About.
- **Task Manager** — live-style list of the simulator's processes.
- **Sticky Notes** — an editable notepad that stays on top while open.
- **Weather** — a simulated local forecast (no network).
- **Arcade** — a click reaction game with a running score.
- **Fetch** — a local AI-mail-draft helper (no network).
- **World Clock** — local, UTC and city times.
- **Diagnostics** — real memory/user/system stats and a health report.
- **What's New** — the 5613 rewrite notes.
- **About** — product identity and licensing.

---

## Architecture

```
include/sim.h          shared header: identity, globals, app registry, APIs
src/main.c             WinMain, global state, 15-app registry
src/theme.c            light/dark palette, fonts, color mix
src/util.c             helpers, window centering, close-all
src/shell.c            class registration, desktop, taskbar, clock, message loop
src/startmenu.c        Start menu with live search
src/app_host.c         app class registration & window helpers
src/apps_basic.c       About, Settings, Calculator, Task Manager, Notes
src/apps_files.c       File Explorer, Notepad
src/apps_tools.c       Terminal, Diagnostics, Weather, Clock, What's New, Fetch
src/apps_media.c       Paint, Arcade
```

Every app registers its own window class and runs its own `WndProc` — no framework, just the Win32 message loop.

---

## Version history

Every historical release is carried forward in spirit. See [CHANGELOG.md](CHANGELOG.md) for the full 66-release history of the simulator line, from `26350.2013 Power Tools` through `0124 Danger Update`, `0123 Alpha Labs`, `9263`, `8832`, `0283`, `9513` and every build before.

`26350.5613` marks the point where the project moved from a browser-based simulator to a native C application.

---

## License & notes

MIT License. Copyright (c) 2026 Chentiansuing.

Made with AI. No obfuscation. No affiliation with Microsoft or Windows. Any resemblance to actual persons or events is purely coincidental.

Any problems: please open a pull request or discussion.
