@echo off
title Natura Island Local Server (http://localhost:18765/)
echo Starting http://localhost:18765/ ...
echo Close this window when you finish playing.
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0server.ps1" -OpenBrowser
pause
