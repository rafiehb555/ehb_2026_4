@echo off
cd /d "%~dp0"
echo restarting > RESTART-OUT.txt
taskkill /F /IM node.exe /T >> RESTART-OUT.txt 2>&1
timeout /t 6 /nobreak >nul
start "EHB-MAIN-API (5000)"       cmd /k "cd /d "%~dp0ehb-main-be" && npm run start:dev"
start "EHB-PSS-API (3001)"        cmd /k "cd /d "%~dp0ehb-pss-be" && npm run start:dev"
start "EHB-GOSELLR-API (3002)"    cmd /k "cd /d "%~dp0ehb-gosellr-be" && npm run start:dev"
start "EHB-JPS-API (3006)"        cmd /k "cd /d "%~dp0ehb-jps-be" && npm run start:dev"
start "EHB-FRANCHISES-API (3010)" cmd /k "cd /d "%~dp0ehb-franchises-be" && npm run start:dev"
start "EHB-BACKOFFICE-API (3011)" cmd /k "cd /d "%~dp0ehb-backoffice-be" && npm run start:dev"
start "EHB-LANDING (3000)"    cmd /k "cd /d "%~dp0ehb-landing-fe" && npm run dev"
start "EHB-MAIN-WEB (4000)"   cmd /k "cd /d "%~dp0ehb-main-fe" && npm run dev"
start "EHB-PSS-WEB (4001)"    cmd /k "cd /d "%~dp0ehb-pss-fe" && npm run dev"
start "EHB-GOSELLR-WEB (4002)" cmd /k "cd /d "%~dp0ehb-gosellr-fe" && npm run dev"
start "EHB-JPS-WEB (4006)"    cmd /k "cd /d "%~dp0ehb-jps-fe" && npm run dev"
start "EHB-FRANCHISES-WEB (4010)" cmd /k "cd /d "%~dp0ehb-franchises-fe" && npm run dev"
start "EHB-BACKOFFICE-WEB (4011)" cmd /k "cd /d "%~dp0ehb-backoffice-fe" && npm run dev"
echo RESTART-DONE >> RESTART-OUT.txt
