@echo off
REM ============================================================
REM   EHB (NAYA GITHUB CODE) - FRONTENDS SETUP (one-time)
REM   Ye sirf 7 naye frontends (ehb-*-fe) mein npm install karta hai.
REM   Internet zaroori hai. Pehli baar 5-15 min.
REM ============================================================
setlocal EnableDelayedExpansion
cd /d "%~dp0"
color 0B
where node >nul 2>nul
if errorlevel 1 (
  echo [X] Node.js install nahi hai. https://nodejs.org se v18/v20 install karein.
  pause & exit /b 1
)
for /f "delims=" %%v in ('node -v') do echo [OK] Node: %%v
set FE=ehb-landing-fe ehb-main-fe ehb-pss-fe ehb-gosellr-fe ehb-jps-fe ehb-franchises-fe ehb-backoffice-fe
for %%M in (%FE%) do (
  if exist "%%M\package.json" (
    echo ---------------------------------------------
    echo   Installing: %%M
    echo ---------------------------------------------
    pushd "%%M" & call npm install & popd
  ) else ( echo [SKIP] %%M ^(package.json nahi mila^) )
)
echo.
echo SETUP MUKAMMAL. Ab START-NEW-FRONTENDS.bat chalayein.
pause
