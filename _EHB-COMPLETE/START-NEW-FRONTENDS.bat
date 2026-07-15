@echo off
REM ============================================================
REM   EHB (NAYA CODE) - SAARE FRONTENDS LOCAL PER CHALAO
REM   Har frontend apni window mein. DB ki zaroorat nahi (UI only).
REM   Band karne ke liye windows close karein.
REM ============================================================
setlocal
cd /d "%~dp0"
color 0A
echo Frontends khul rahe hain... (pehli baar compile slow ho sakta hai)
start "EHB-LANDING (3000)"    cmd /k "cd /d "%~dp0ehb-landing-fe" && npm run dev"
start "EHB-MAIN-WEB (4000)"   cmd /k "cd /d "%~dp0ehb-main-fe" && npm run dev"
start "EHB-PSS-WEB (4001)"    cmd /k "cd /d "%~dp0ehb-pss-fe" && npm run dev"
start "EHB-GOSELLR-WEB (4002)" cmd /k "cd /d "%~dp0ehb-gosellr-fe" && npm run dev"
start "EHB-HOME (3100)"      cmd /k "cd /d "%~dp0ehb-home" && (if not exist node_modules npm install) && npm run dev"
start "EHB-JPS-WEB (4006)"    cmd /k "cd /d "%~dp0ehb-jps-fe" && npm run dev"
start "EHB-FRANCHISES-WEB (4010)" cmd /k "cd /d "%~dp0ehb-franchises-fe" && npm run dev"
start "EHB-BACKOFFICE-WEB (4011)" cmd /k "cd /d "%~dp0ehb-backoffice-fe" && npm run dev"
echo Browser 30 second baad khulega...
timeout /t 30 /nobreak >nul
start "" http://localhost:3000
start "" http://localhost:4000
start "" http://localhost:4001
start "" http://localhost:4002
start "" http://localhost:3100
start "" http://localhost:4006
start "" http://localhost:4010
start "" http://localhost:4011
echo.
echo SAB LAUNCH: Landing 3000 ^| Main 4000 ^| PSS 4001 ^| GoSellr 4002 ^| JPS 4006 ^| Franchises 4010 ^| Backoffice 4011
pause
