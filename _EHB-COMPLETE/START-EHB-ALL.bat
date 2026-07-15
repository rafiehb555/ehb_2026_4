@echo off
setlocal EnableDelayedExpansion
cd /d "%~dp0"
title EHB - START ALL
color 0A
echo ============================================================
echo    EHB - STARTING FULL STACK (DB + 6 backends + 7 frontends)
echo ============================================================
echo.

REM ---------- 0) stop old node dev servers (clean start) ----------
echo [0/4] Purane node servers band kar raha hoon...
taskkill /F /IM node.exe /T >nul 2>&1
timeout /t 3 /nobreak >nul

REM ---------- 1) Postgres (Docker) ----------
echo [1/4] Docker Postgres start...
docker start ehb-postgres >nul 2>&1
if errorlevel 1 (
  echo     Container nahi mila - naya bana raha hoon...
  docker run -d --name ehb-postgres -p 5433:5432 -e POSTGRES_PASSWORD=ehb -e POSTGRES_USER=postgres postgres:16 >nul 2>&1
  echo     Postgres ready hone ka intezar...
  set /a t=0
  :waitpg
  docker exec ehb-postgres pg_isready -U postgres >nul 2>&1
  if not errorlevel 1 goto pgready
  set /a t+=1
  if !t! GEQ 40 goto pgready
  timeout /t 2 /nobreak >nul
  goto waitpg
  :pgready
  echo     ehb_user + databases bana raha hoon...
  docker exec ehb-postgres psql -U postgres -c "CREATE ROLE ehb_user WITH LOGIN PASSWORD 'MJCr7EmxId4inS7VG8xTzdSH74llenkCoU1vm1EwSBA7EzT1EU9E8KSDw5t6wR5Q' SUPERUSER;" >nul 2>&1
  for %%D in (ehb_main_db ehb_pss_db ehb_gosellr_db ehb_jps_db ehb_franchises_db ehb_backoffice_db) do docker exec ehb-postgres psql -U postgres -c "CREATE DATABASE %%D OWNER ehb_user;" >nul 2>&1
  echo     Migrations chala raha hoon...
  for %%B in (ehb-main-be ehb-pss-be ehb-gosellr-be ehb-jps-be ehb-franchises-be ehb-backoffice-be) do (
    pushd "%~dp0%%B" & call npx prisma migrate deploy >nul 2>&1 & popd
  )
  echo     Backoffice admin seed...
  pushd "%~dp0ehb-backoffice-be" & call npm run seed >nul 2>&1 & popd
)
timeout /t 3 /nobreak >nul
echo     Postgres OK (localhost:5433)

REM ---------- 2) Backends ----------
echo [2/4] Backends start (5000/3001/3002/3006/3010/3011)...
start "EHB-MAIN-API (5000)"       cmd /k "cd /d "%~dp0ehb-main-be" && npm run start:dev"
start "EHB-PSS-API (3001)"        cmd /k "cd /d "%~dp0ehb-pss-be" && npm run start:dev"
start "EHB-GOSELLR-API (3002)"    cmd /k "cd /d "%~dp0ehb-gosellr-be" && npm run start:dev"
start "EHB-JPS-API (3006)"        cmd /k "cd /d "%~dp0ehb-jps-be" && npm run start:dev"
start "EHB-FRANCHISES-API (3010)" cmd /k "cd /d "%~dp0ehb-franchises-be" && npm run start:dev"
start "EHB-BACKOFFICE-API (3011)" cmd /k "cd /d "%~dp0ehb-backoffice-be" && npm run start:dev"

REM ---------- 3) Frontends ----------
echo [3/4] Frontends start (3000/4000/4001/4002/4006/4010/4011)...
start "EHB-LANDING (3000)"        cmd /k "cd /d "%~dp0ehb-landing-fe" && npm run dev"
start "EHB-MAIN-WEB (4000)"       cmd /k "cd /d "%~dp0ehb-main-fe" && npm run dev"
start "EHB-PSS-WEB (4001)"        cmd /k "cd /d "%~dp0ehb-pss-fe" && npm run dev"
start "EHB-GOSELLR-WEB (4002)"    cmd /k "cd /d "%~dp0ehb-gosellr-fe" && npm run dev"
start "EHB-HOME (3100)"      cmd /k "cd /d "%~dp0ehb-home" && (if not exist node_modules npm install) && npm run dev"
start "EHB-JPS-WEB (4006)"        cmd /k "cd /d "%~dp0ehb-jps-fe" && npm run dev"
start "EHB-FRANCHISES-WEB (4010)" cmd /k "cd /d "%~dp0ehb-franchises-fe" && npm run dev"
start "EHB-BACKOFFICE-WEB (4011)" cmd /k "cd /d "%~dp0ehb-backoffice-fe" && npm run dev"

REM ---------- 4) Browser tabs ----------
echo [4/4] Servers compile ho rahe hain... 40 sec baad browser khulega.
timeout /t 40 /nobreak >nul
start "" http://localhost:3000
start "" http://localhost:4000
start "" http://localhost:4001
start "" http://localhost:4002
start "" http://localhost:3100
start "" http://localhost:4006
start "" http://localhost:4010
start "" http://localhost:4011

echo.
echo ============================================================
echo   SAB LAUNCH HO GAYA!
echo   Frontends: 3000 4000 4001 4002 4006 4010 4011
echo   Backends : 5000 3001 3002 3006 3010 3011
echo   DB: Docker Postgres localhost:5433  ^| Redis 6379
echo ============================================================
echo   Band karne ke liye: STOP-EHB-ALL.bat
pause
