@echo off
chcp 65001 >nul
title Windows Simulator Full - 26350.5613
cd /d "%~dp0web"
echo Starting Tester simulator (66 releases, 11 languages)...
echo If the browser does not open, visit http://127.0.0.1:8765/index.html
echo Set W11SIM_PORT=8791 before running to use a different port.
echo.
python serve.py
