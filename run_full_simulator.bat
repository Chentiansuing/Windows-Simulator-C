@echo off
chcp 65001 >nul
title Windows Simulator Full - 26350.5613
cd /d "%~dp0web"

echo ============================================
echo  Windows Simulator - Full Tester (66 releases)
echo ============================================
echo.

rem Prefer the real Python launcher `py` over the Microsoft Store `python` stub.
set PYEXE=
where py >nul 2>nul && set PYEXE=py
if "%PYEXE%"=="" (
  where python >nul 2>nul && set PYEXE=python
)
if "%PYEXE%"=="" (
  echo [ERROR] No Python found. Install Python 3 or set W11SIM_PYTHON.
  pause
  exit /b 1
)

if "%W11SIM_PORT%"=="" set W11SIM_PORT=8765
echo Using interpreter: %PYEXE%
echo Starting server on port %W11SIM_PORT% ...
echo Browser will open at http://127.0.0.1:%W11SIM_PORT%/index.html
echo Close this window to stop the server.
echo.
"%PYEXE%" serve.py
pause
