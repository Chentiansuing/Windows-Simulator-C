@echo off
setlocal EnableDelayedExpansion

rem ============================================================
rem Windows Simulator Tester - Debugging API launcher
rem Build 26340.0564 — original 61 + 3265 (12) + 5032 (8) + 6012 (8) + 7001 (8) + 8001 (8) + 8130 (8) + 8709 (8) + 9876 (8) kept,
rem 8 new 0564 smart-pen / secure-link commands added (137 total).
rem Usage:
rem   "Debugging API.bat" changeUI clickON newFile
rem   "Debugging API.bat" netstat pingLocal connectionReport perfStart benchmark
rem   "Debugging API.bat" bridgeLab aiCompanion privacyShield gameVault api3265
rem   "Debugging API.bat" sandboxLab focusLab iconStudio api5032 sandboxProbe
rem   "Debugging API.bat" wallpaperLab widgetLab superHub6012 api6012
rem   "Debugging API.bat" biosLab biosSetup layoutLab keyMap
rem   "Debugging API.bat" awardCenter run2 settings2 procProbe
rem   "Debugging API.bat" fontLab fontApply fontPreset fontProbe
rem   "Debugging API.bat" arcade deviceProbe wifiScan wifiStatus
rem   "Debugging API.bat" capture captureProbe aiVision aiKey
rem   "Debugging API.bat" psRun shopOpen filePreview audit8709
rem   "Debugging API.bat" phoneScan phoneStatus phoneFiles phoneRead
rem   "Debugging API.bat" phoneCharge chargeProbe dataSync audit9876
rem   "Debugging API.bat" penScan penPair penInk sslProbe
rem   "Debugging API.bat" http200 startCompact darkOn audit0564
rem   "Debugging API.bat" wifiConnect wifiDrop netMode netProbe
rem   "Debugging API.bat" settingsHub hubLaunch hubProbe mergeAudit
rem   137 parameters in 15 groups; run "Debugging API.bat" apiList for the full list.
rem ============================================================

set "ARGS="
:join
if "%~1"=="" goto run
if defined ARGS set "ARGS=!ARGS!,"
set "ARGS=!ARGS!%~1"
shift
goto join

:run
if not defined ARGS set "ARGS=ver"

set "PORT=8765"
if defined LOCALHOST_PORT set "PORT=%LOCALHOST_PORT%"

rem 8709 addition: keep a local launch log, never leave this machine.
set "LOGDIR=%TEMP%\windows-simulator-tester"
if not exist "%LOGDIR%" mkdir "%LOGDIR%" 2>nul
set "LOGFILE=%LOGDIR%\debug-0564.log"
echo [%DATE% %TIME%] build=26340.0564 args=!ARGS! >> "%LOGFILE%" 2>nul

echo Starting Windows Simulator Tester 26340.0564 debugging session...
echo URL: http://localhost:!PORT!/index.html?devtools=1^&debug=!ARGS!
echo Debug API: 137 parameters in 15 groups (61 original + 12 x 3265 + 8 x 5032 + 8 x 6012 + 8 x 7001 + 8 x 8001 + 8 x 8130 + 8 x 8709 + 8 x 9876 + 8 x 0564).
echo New 0564: penScan, penPair, penInk, sslProbe,
echo             http200, startCompact, darkOn, audit0564
echo.
echo Log: %LOGFILE%
echo If the server is not running, execute: python serve.py
echo.

if /I "%DEBUG_NO_OPEN%"=="1" goto done
start "" "http://localhost:!PORT!/index.html?devtools=1&debug=!ARGS!"

:done
endlocal
