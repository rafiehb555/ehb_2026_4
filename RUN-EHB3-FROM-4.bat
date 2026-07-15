@echo off
title Run ehb_2026_3 (copy in folder 4)
echo Stopping original ehb3 on ports 3100/5100/8081...
for %%P in (3100 5100 8081) do (
  for /f "tokens=5" %%a in ('netstat -ano ^| findstr :%%P ^| findstr LISTENING') do taskkill /F /PID %%a >nul 2>&1
)
timeout /t 3 /nobreak >nul
echo Starting from D:\ehb_2026_4\ehb_2026_3 ...
call "D:\ehb_2026_4\ehb_2026_3\START-EHB3-CUSTOM-PORTS.bat"
