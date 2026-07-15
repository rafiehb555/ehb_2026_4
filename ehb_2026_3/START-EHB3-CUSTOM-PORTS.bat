@echo off
REM EHB_2026_3 ko custom ports per live karta hai taake doosre EHB projects se clash na ho.
REM WEB 3100 / API 5100 / AI 8081  (pnpm ki zaroorat nahi - direct node/npx)
title EHB_2026_3 - Custom Ports Launcher
color 0A
echo.
echo  ============================================
echo    EHB_2026_3  -  WEB 3100 / API 5100 / AI 8081
echo  ============================================
echo.

start "EHB3-API (5100)" cmd /k "cd /d "%~dp0services\api" && set API_PORT=5100&& node --watch src/index.js"
start "EHB3-AI (8081)" cmd /k "cd /d "%~dp0services\ai" && set AI_PORT=8081&& node --watch src/index.js"
start "EHB3-WEB (3100)" cmd /k "cd /d "%~dp0apps\web" && set NEXT_PUBLIC_API_URL=http://localhost:5100&& set NEXT_PUBLIC_AI_URL=http://localhost:8081&& set API_SERVICE_URL=http://localhost:5100&& set AI_SERVICE_URL=http://localhost:8081&& set NEXT_TELEMETRY_DISABLED=1&& npx next dev -p 3100"

echo  Browser 30 second baad khulega: http://localhost:3100
timeout /t 30 /nobreak >nul
start "" http://localhost:3100
exit
