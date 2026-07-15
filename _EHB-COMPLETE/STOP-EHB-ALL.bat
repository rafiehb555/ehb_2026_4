@echo off
cd /d "%~dp0"
color 0C
echo Saare EHB node servers band kar raha hoon...
taskkill /F /IM node.exe /T >nul 2>&1
echo Node servers band.
echo (Docker Postgres chalta rehne diya hai. Poora band karna ho to: docker stop ehb-postgres)
pause
