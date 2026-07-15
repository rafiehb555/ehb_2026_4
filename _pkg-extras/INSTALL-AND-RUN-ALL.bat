@echo off
title EHB - INSTALL & RUN ALL (16 apps, 16 ports)
color 0A
cd /d "%~dp0"
echo ============================================================
echo   EHB COMPLETE STACK
echo   Pehli baar: har app ka npm install chalega (KAAFI time - 15-40 min).
echo   Windows band mat karein.
echo ============================================================
echo.

REM ---------- 1) install node_modules in every app (sequential) ----------
for %%D in (services-api services-ai ehb-home ehb-main-be ehb-pss-be ehb-gosellr-be ehb-jps-be ehb-franchises-be ehb-backoffice-be ehb-landing-fe ehb-main-fe ehb-pss-fe ehb-gosellr-fe ehb-jps-fe ehb-franchises-fe ehb-backoffice-fe) do (
  if exist "%%D\package.json" (
    if not exist "%%D\node_modules" (
      echo [install] %%D ...
      pushd "%%D"
      call npm install --no-audit --no-fund
      popd
    ) else (
      echo [skip] %%D  ^(node_modules mojood^)
    )
  )
)

REM ---------- 2) Postgres via Docker for V1 backends (optional) ----------
echo [db] Docker Postgres start...
docker start ehb-postgres 1>nul 2>nul
if errorlevel 1 docker run -d --name ehb-postgres -p 5433:5432 -e POSTGRES_PASSWORD=ehb -e POSTGRES_USER=postgres postgres:16 1>nul 2>nul
timeout /t 5 /nobreak >nul
for %%B in (ehb-main-be ehb-pss-be ehb-gosellr-be ehb-jps-be ehb-franchises-be ehb-backoffice-be) do (
  if exist "%%B\prisma" ( pushd "%%B" & call npx prisma migrate deploy 1>nul 2>nul & popd )
)

REM ---------- 3) start backends ----------
echo [start] backends...
start "API 5100"        cmd /k "cd /d "%~dp0services-api"      && npm start"
start "AI 8081"         cmd /k "cd /d "%~dp0services-ai"       && set AI_PORT=8081&& npm start"
start "MAIN-BE 5000"    cmd /k "cd /d "%~dp0ehb-main-be"       && npm run start:dev"
start "PSS-BE 3001"     cmd /k "cd /d "%~dp0ehb-pss-be"        && npm run start:dev"
start "GOSELLR-BE 3002" cmd /k "cd /d "%~dp0ehb-gosellr-be"    && npm run start:dev"
start "JPS-BE 3006"     cmd /k "cd /d "%~dp0ehb-jps-be"        && npm run start:dev"
start "FRAN-BE 3010"    cmd /k "cd /d "%~dp0ehb-franchises-be" && npm run start:dev"
start "BACKOFF-BE 3011" cmd /k "cd /d "%~dp0ehb-backoffice-be" && npm run start:dev"

REM ---------- 4) start frontends ----------
echo [start] frontends...
start "WEB 3100"        cmd /k "cd /d "%~dp0ehb-home"          && npm run dev"
start "LANDING 3000"    cmd /k "cd /d "%~dp0ehb-landing-fe"    && npm run dev"
start "MAIN 4000"       cmd /k "cd /d "%~dp0ehb-main-fe"       && npm run dev"
start "PSS 4001"        cmd /k "cd /d "%~dp0ehb-pss-fe"        && npm run dev"
start "GOSELLR 4002"    cmd /k "cd /d "%~dp0ehb-gosellr-fe"    && npm run dev"
start "JPS 4006"        cmd /k "cd /d "%~dp0ehb-jps-fe"        && npm run dev"
start "FRANCHISES 4010" cmd /k "cd /d "%~dp0ehb-franchises-fe" && npm run dev"
start "BACKOFFICE 4011" cmd /k "cd /d "%~dp0ehb-backoffice-fe" && npm run dev"

REM ---------- 5) open all localhost after warm-up ----------
echo Browsers 80 sec baad khulenge (pehli compile ka time)...
timeout /t 80 /nobreak >nul
for %%U in (3100 3000 4000 4001 4002 4006 4010 4011) do start "" http://localhost:%%U/
echo.
echo ==== SAB START HO GAYE. Ye + baaki windows KHULI rehne dein. ====
pause
