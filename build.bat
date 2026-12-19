@echo off
chcp 65001 >nul
echo ============================================
echo  Windows Simulator C Edition - build script
echo  Version 36.0.26350.5613
echo ============================================
echo.

where gcc >nul 2>nul
if errorlevel 1 (
  echo [ERROR] gcc not found in PATH.
  echo Install MinGW-w64 and add its bin folder to PATH, then re-run.
  pause
  exit /b 1
)

echo Compiling...
gcc -std=c99 -O2 -Iinclude ^
  src/main.c src/theme.c src/util.c src/shell.c src/startmenu.c ^
  src/app_host.c src/apps_basic.c src/apps_files.c ^
  src/apps_tools.c src/apps_media.c src/launcher.c ^
  -mwindows -lcomctl32 -luser32 -lgdi32 -lkernel32 -lshell32 ^
  -liphlpapi -lws2_32 ^
  -o simulator.exe

if errorlevel 1 (
  echo [FAILED] compilation failed.
) else (
  echo [OK] Built simulator.exe
  echo Double-click simulator.exe to launch.
  echo Tip: run "simulator.exe --dark" to arm dark mode.
)
pause
