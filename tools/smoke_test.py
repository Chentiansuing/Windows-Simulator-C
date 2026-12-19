"""
smoke_test.py - launch simulator.exe, verify its windows exist, then close it.
Run after building:  python tools/smoke_test.py
Uses only the Python standard library + Win32 ctypes (no pywin32 needed).
"""
import os, sys, time, ctypes, subprocess

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
EXE  = os.path.join(ROOT, "simulator.exe")

if not os.path.exists(EXE):
    print(f"SKIP: {EXE} not built yet"); sys.exit(0)

u = ctypes.windll.user32
EnumWindowsProc = ctypes.WINFUNCTYPE(ctypes.c_bool, ctypes.c_void_p, ctypes.c_void_p)

def find_windows():
    found = []
    def cb(hwnd, lp):
        buf = ctypes.create_unicode_buffer(256)
        u.GetClassNameW(hwnd, buf, 256)
        if buf.value.startswith("Sim"):
            found.append((buf.value, hwnd))
        return True
    u.EnumWindows(EnumWindowsProc(cb), 0)
    return found

print(f"launching {EXE} ...")
proc = subprocess.Popen([EXE])
time.sleep(2.0)
wins = find_windows()
names = sorted(set(n for n, _ in wins))
print(f"windows found ({len(wins)}): {', '.join(names)}")

required = {"SimDesktop", "SimTaskbar"}
missing = required - set(names)
if missing:
    print(f"FAIL: missing window classes: {missing}")
    proc.terminate(); sys.exit(1)

print("OK: desktop and taskbar responded")
# gently close all simulator windows
for name, hwnd in wins:
    u.PostMessageW(hwnd, 0x0010, 0, 0)  # WM_CLOSE
time.sleep(0.5)
if proc.poll() is None:
    proc.terminate()
print("smoke test passed")
