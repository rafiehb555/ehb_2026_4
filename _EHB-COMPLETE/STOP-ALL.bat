@echo off
REM ============================================================
REM   EHB V1 - SAARI SERVICES BAND KARO
REM   Saare node processes ko band kar deta hai.
REM ============================================================
color 0C
echo.
echo  Saari EHB services (node) band ki ja rahi hain...
taskkill /F /IM node.exe >nul 2>nul
if errorlevel 1 (
  echo  Koi node process chal nahi raha tha.
) else (
  echo  [OK] Sab band ho gaya.
)
echo.
pause
