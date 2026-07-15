@echo off
cd /d "%~dp0"
start "EHB-MAIN-API (5000)"       cmd /k "cd /d "%~dp0ehb-main-be" && npm run start:dev"
start "EHB-PSS-API (3001)"        cmd /k "cd /d "%~dp0ehb-pss-be" && npm run start:dev"
start "EHB-GOSELLR-API (3002)"    cmd /k "cd /d "%~dp0ehb-gosellr-be" && npm run start:dev"
start "EHB-JPS-API (3006)"        cmd /k "cd /d "%~dp0ehb-jps-be" && npm run start:dev"
start "EHB-FRANCHISES-API (3010)" cmd /k "cd /d "%~dp0ehb-franchises-be" && npm run start:dev"
start "EHB-BACKOFFICE-API (3011)" cmd /k "cd /d "%~dp0ehb-backoffice-be" && npm run start:dev"
echo All 6 backends starting in their own windows.
pause
