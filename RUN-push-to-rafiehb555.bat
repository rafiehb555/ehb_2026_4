@echo off
cd /d "%~dp0"
echo [RUN-push] EHB folder: %~dp0
echo [RUN-push] Bari files ho to push mein waqt lag sakta hai.
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0push-to-rafiehb555-ehb_2026_4.ps1"
set ERR=%ERRORLEVEL%
if %ERR% neq 0 pause
exit /b %ERR%
