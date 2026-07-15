@echo off
REM ============================================================
REM   EHB V1 - SAARA PROJECT LOCAL PER LIVE KARO
REM   Har service apni alag window mein khulegi.
REM   Band karne ke liye STOP-ALL.bat chalayein (ya windows close karein).
REM ============================================================
setlocal EnableDelayedExpansion
cd /d "%~dp0"
color 0A
echo.
echo  ============================================================
echo    EHB V1 - STARTING ALL SERVICES
echo  ============================================================
echo.

REM ---- MongoDB chal raha hai? (port 27017) ----
netstat -ano | findstr ":27017" >nul 2>nul
if errorlevel 1 (
  echo  [!] MongoDB ^(27017^) chalta nazar nahi aa raha.
  echo      Backends ko DB chahiye. MongoDB start karein phir dobara chalayein.
  echo      ^(Frontends phir bhi khul jayenge.^)
) else (
  echo  [OK] MongoDB port 27017 active.
)

REM ---- Redis chal raha hai? (port 6379) - sirf PSS ke liye ----
netstat -ano | findstr ":6379" >nul 2>nul
if errorlevel 1 (
  echo  [!] Redis ^(6379^) nahi mila - PSS backend ko iski zaroorat ho sakti hai.
) else (
  echo  [OK] Redis port 6379 active.
)
echo.
echo  Services khul rahi hain... har ek apni window mein.
echo.

REM ================= BACKENDS =================
start "EHB-MAIN-API (5000)"   cmd /k "cd /d "%~dp0ehb-main\backend" && npm run start:dev"
start "EHB-PSS-API (3001)"    cmd /k "cd /d "%~dp0ehb-pss\backend" && npm run start:dev"
start "EHB-GOSELLR-API (3002)" cmd /k "cd /d "%~dp0ehb-gosellr\backend" && npm run start:dev"
start "EHB-JPS-API (3006)"    cmd /k "cd /d "%~dp0ehb-jps\backend" && npm run start:dev"

REM ================= FRONTENDS =================
start "EHB-LANDING (3000)"    cmd /k "cd /d "%~dp0ehb-landing" && npm run dev"
start "EHB-MAIN-WEB (4000)"   cmd /k "cd /d "%~dp0ehb-main\frontend" && npm run dev"
start "EHB-PSS-WEB (4001)"    cmd /k "cd /d "%~dp0ehb-pss\frontend" && npm run dev"
start "EHB-GOSELLR-WEB (4002)" cmd /k "cd /d "%~dp0ehb-gosellr\frontend" && npm run dev"
start "EHB-JPS-WEB (4006)"    cmd /k "cd /d "%~dp0ehb-jps\frontend" && npm run dev"

echo  Servers compile ho rahe hain (pehli baar 1-2 min lag sakte hain)...
echo  Browser 25 second baad khul jayega.
timeout /t 25 /nobreak >nul

REM ---- Browser tabs open ----
start "" http://localhost:3000
start "" http://localhost:4000
start "" http://localhost:4001
start "" http://localhost:4002
start "" http://localhost:4006

echo.
echo  ============================================================
echo    SAB LAUNCH HO GAYA. Ports:
echo      Landing  http://localhost:3000
echo      Main     http://localhost:4000   (API 5000)
echo      PSS      http://localhost:4001   (API 3001)
echo      GoSellr  http://localhost:4002   (API 3002)
echo      JPS      http://localhost:4006   (API 3006)
echo  ============================================================
echo  Agar koi page na khule to us service ki window mein error dekhein.
echo.
pause
