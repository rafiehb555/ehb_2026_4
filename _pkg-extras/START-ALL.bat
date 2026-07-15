@echo off
title EHB 3100 - Full Stack (WEB + API + AI)
cd /d "%~dp0"
echo Starting API (5100), AI (8081), WEB (3100)... pehli baar npm install chalega (thoda time).
start "EHB-API 5100" cmd /k "cd /d "%~dp0services-api" && (if not exist node_modules npm install) && npm start"
start "EHB-AI 8081"  cmd /k "cd /d "%~dp0services-ai"  && (if not exist node_modules npm install) && npm start"
start "EHB-WEB 3100" cmd /k "cd /d "%~dp0ehb-home"     && (if not exist node_modules npm install) && npm run dev"
echo Browser 45 sec baad khulega...
timeout /t 45 /nobreak >nul
start "" http://localhost:3100/
