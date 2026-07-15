@echo off
title EHB Home (React) - http://localhost:3100
color 0A
echo Stopping static server + old node...
taskkill /F /IM python.exe /T >nul 2>&1
taskkill /F /IM node.exe /T >nul 2>&1
timeout /t 2 /nobreak >nul
cd /d "D:\ehb_2026_4\EHB-V1-001\EHB-V1-001\ehb-home"
if exist .next rmdir /S /Q .next >nul 2>&1
if not exist node_modules mklink /J node_modules "D:\ehb_2026_4\ehb_2026_3\apps\web\node_modules" >nul 2>&1
echo Starting Next dev on 3100 (log: ehb-home-next.log)...
start "" cmd /c "timeout /t 18 /nobreak >nul & start http://localhost:3100/"
call npm run dev > "D:\ehb_2026_4\EHB-V1-001\EHB-V1-001\ehb-home-next.log" 2>&1
echo.
echo ==== dev exited - see ehb-home-next.log ====
pause
