@echo off
chcp 65001 >nul
cd /d "%~dp0"
set PYTHONUNBUFFERED=1
set W11SIM_NO_BROWSER=1
if /I "%~1"=="--dark" set W11SIM_DARK=1

rem === Find a REAL Python; never trust the Microsoft Store stub in WindowsApps ===
set "PYEXE="
if exist "%LOCALAPPDATA%\Python\bin\python.exe" set "PYEXE=%LOCALAPPDATA%\Python\bin\python.exe"
if not defined PYEXE if exist "%USERPROFILE%\.workbuddy\binaries\python\versions\3.13.12\python.exe" set "PYEXE=%USERPROFILE%\.workbuddy\binaries\python\versions\3.13.12\python.exe"
if not defined PYEXE (
  for /f "delims=" %%P in ('where python 2^>nul ^| findstr /I /V /C:"WindowsApps"') do if not defined PYEXE set "PYEXE=%%P"
)
if not defined PYEXE (
  echo [ERROR] No real Python found. Install Python from python.org, then retry.
  pause
  exit /b 1
)

echo Using Python: %PYEXE%
start "Windows11Sim" /min cmd /c ""%PYEXE%" serve.py > "%~dp0server.log" 2>&1"
echo Server starting in background (minimized window).
echo Open http://127.0.0.1:8765/index.html
echo Do not open http://127.0.0.1 - that is port 80.

rem === Verify the port is really listening before claiming success ===
set /a W11SIM_TRIES=0
:check
ping -n 2 127.0.0.1 >nul
netstat -ano | findstr /C:":8765" | findstr /I /C:"LISTENING" >nul
if not errorlevel 1 goto ok
set /a W11SIM_TRIES+=1
if %W11SIM_TRIES% LSS 10 goto check
echo [ERROR] Server did not start. Read %~dp0server.log for details.
pause
exit /b 1
:ok
echo Server is running. Happy browsing, master.
start "" msedge --app=http://127.0.0.1:8765/index.html
exit /b 0
