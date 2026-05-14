@echo off
cd /d "%~dp0"
echo [RUN-auto-push] EHB folder: %~dp0
echo [RUN-auto-push] Bari files ho to push mein waqt lag sakta hai.
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0auto-push-github.ps1"
set ERR=%ERRORLEVEL%
if %ERR% neq 0 pause
exit /b %ERR%
