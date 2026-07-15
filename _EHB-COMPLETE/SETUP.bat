@echo off
REM ============================================================
REM   EHB V1 - NAYE PC PER SETUP (one-time install)
REM   Ye file double-click karein. Har module mein npm install
REM   chalega. Internet zaroori hai (pehli baar).
REM ============================================================
setlocal EnableDelayedExpansion
cd /d "%~dp0"
color 0B
echo.
echo  ============================================================
echo    EHB V1 - LOCAL SETUP
echo  ============================================================
echo.

REM ---- 1) Node.js check ----
where node >nul 2>nul
if errorlevel 1 (
  echo  [X] Node.js install nahi hai.
  echo      Yahan se LTS install karein: https://nodejs.org  ^(v18 ya v20^)
  echo      Install ke baad ye file dobara chalayein.
  echo.
  pause
  exit /b 1
)
for /f "delims=" %%v in ('node -v') do set NODEV=%%v
echo  [OK] Node.js mila: !NODEV!
echo.

REM ---- 2) Har module mein install ----
set MODULES=ehb-landing ehb-main\backend ehb-main\frontend ehb-pss\backend ehb-pss\frontend ehb-gosellr\backend ehb-gosellr\frontend ehb-jps\backend ehb-jps\frontend

for %%M in (%MODULES%) do (
  if exist "%%M\package.json" (
    echo  ----------------------------------------------------------
    echo    Installing: %%M
    echo  ----------------------------------------------------------
    pushd "%%M"
    call npm install
    if errorlevel 1 (
      echo  [X] %%M  install FAIL hua. Upar error dekhein.
    ) else (
      echo  [OK] %%M  install ho gaya.
    )
    popd
    echo.
  ) else (
    echo  [SKIP] %%M  ^(package.json nahi mila^)
  )
)

echo.
echo  ============================================================
echo    SETUP MUKAMMAL.
echo    Ab project chalane ke liye  START-ALL.bat  double-click karein.
echo    Yaad rahe: MongoDB ^(aur PSS ke liye Redis^) chalu hona chahiye.
echo    Tafseel ke liye README-LOCAL-SETUP.md parhein.
echo  ============================================================
echo.
pause
