@echo off
REM Redis ko Docker mein start karta hai (port 6379).
REM Ye V1 ka PSS backend + ehb_2026_3 API dono ke liye zaroori hai.
title Redis Starter (Docker)
color 0C
echo.
echo  Docker Desktop start kar raha hoon (agar pehle se band hai)...
start "" "C:\Program Files\Docker\Docker\Docker Desktop.exe"
echo  35 second intezaar - Docker daemon boot ho raha hai...
timeout /t 35 /nobreak >nul

echo.
echo  Redis container start/create kar raha hoon...
docker start ehb-redis 2>nul || docker run -d --name ehb-redis -p 6379:6379 redis:7

echo.
echo  Status:
docker ps --filter name=ehb-redis
echo.
echo  Agar upar container nahi dikha to Docker Desktop ke poori tarah
echo  start hone ka intezaar karein aur ye file dobara chalayein.
pause
