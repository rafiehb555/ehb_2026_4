@echo off
cd /d "%~dp0"
set LOG=%~dp0FINISH-LOG.txt
echo FINISH START %date% %time% > "%LOG%"
echo == create ehb_user == >> "%LOG%"
docker exec ehb-postgres psql -U postgres -c "CREATE ROLE ehb_user WITH LOGIN PASSWORD 'MJCr7EmxId4inS7VG8xTzdSH74llenkCoU1vm1EwSBA7EzT1EU9E8KSDw5t6wR5Q' SUPERUSER;" >> "%LOG%" 2>&1
echo == create databases == >> "%LOG%"
for %%D in (ehb_main_db ehb_pss_db ehb_gosellr_db ehb_jps_db ehb_franchises_db ehb_backoffice_db) do docker exec ehb-postgres psql -U postgres -c "CREATE DATABASE %%D OWNER ehb_user;" >> "%LOG%" 2>&1
echo == prisma migrate deploy (6 backends) == >> "%LOG%"
for %%B in (ehb-main-be ehb-pss-be ehb-gosellr-be ehb-jps-be ehb-franchises-be ehb-backoffice-be) do (
  echo -- %%B -- >> "%LOG%"
  pushd "%~dp0%%B"
  call npx prisma migrate deploy >> "%LOG%" 2>&1
  popd
)
echo == kill old node == >> "%LOG%"
taskkill /F /IM node.exe /T >> "%LOG%" 2>&1
timeout /t 3 /nobreak >nul
echo == start backends == >> "%LOG%"
start "EHB-MAIN-API (5000)"       cmd /k "cd /d "%~dp0ehb-main-be" && npm run start:dev"
start "EHB-PSS-API (3001)"        cmd /k "cd /d "%~dp0ehb-pss-be" && npm run start:dev"
start "EHB-GOSELLR-API (3002)"    cmd /k "cd /d "%~dp0ehb-gosellr-be" && npm run start:dev"
start "EHB-JPS-API (3006)"        cmd /k "cd /d "%~dp0ehb-jps-be" && npm run start:dev"
start "EHB-FRANCHISES-API (3010)" cmd /k "cd /d "%~dp0ehb-franchises-be" && npm run start:dev"
start "EHB-BACKOFFICE-API (3011)" cmd /k "cd /d "%~dp0ehb-backoffice-be" && npm run start:dev"
echo == start frontends == >> "%LOG%"
start "EHB-LANDING (3000)"    cmd /k "cd /d "%~dp0ehb-landing-fe" && npm run dev"
start "EHB-MAIN-WEB (4000)"   cmd /k "cd /d "%~dp0ehb-main-fe" && npm run dev"
start "EHB-PSS-WEB (4001)"    cmd /k "cd /d "%~dp0ehb-pss-fe" && npm run dev"
start "EHB-GOSELLR-WEB (4002)" cmd /k "cd /d "%~dp0ehb-gosellr-fe" && npm run dev"
start "EHB-JPS-WEB (4006)"    cmd /k "cd /d "%~dp0ehb-jps-fe" && npm run dev"
start "EHB-FRANCHISES-WEB (4010)" cmd /k "cd /d "%~dp0ehb-franchises-fe" && npm run dev"
start "EHB-BACKOFFICE-WEB (4011)" cmd /k "cd /d "%~dp0ehb-backoffice-fe" && npm run dev"
echo FINISH-DONE >> "%LOG%"
