@echo off
title Zip ehb-home project (no node_modules)
color 0A
set SRC=D:\ehb_2026_4\EHB-V1-001\EHB-V1-001\ehb-home
set STAGE=D:\ehb_2026_4\_EHB-HOME-SRC
if exist "%STAGE%" rmdir /S /Q "%STAGE%"
echo Copying source (excluding node_modules / .next / .turbo)...
robocopy "%SRC%" "%STAGE%" /E /XD node_modules .next .turbo /XF *.tsbuildinfo *.log /NFL /NDL /NP
> "%STAGE%\HOW-TO-RUN.txt" echo EHB HOME - Next.js project (localhost:3100)
>> "%STAGE%\HOW-TO-RUN.txt" echo ==============================================
>> "%STAGE%\HOW-TO-RUN.txt" echo 1) Node.js 20+ install hona chahiye (nodejs.org).
>> "%STAGE%\HOW-TO-RUN.txt" echo 2) Is folder mein terminal/CMD kholein.
>> "%STAGE%\HOW-TO-RUN.txt" echo 3) npm install        (pehli baar - deps install)
>> "%STAGE%\HOW-TO-RUN.txt" echo 4) npm run dev         (server start on http://localhost:3100)
>> "%STAGE%\HOW-TO-RUN.txt" echo 5) Browser: http://localhost:3100/
>> "%STAGE%\HOW-TO-RUN.txt" echo.
>> "%STAGE%\HOW-TO-RUN.txt" echo Home design: public/EHB-HOME.html  ^| Pages: app/**  ^| Components: components/**
echo Zipping...
powershell -NoProfile -Command "Compress-Archive -Path '%STAGE%\*' -DestinationPath 'D:\ehb_2026_4\ehb-home-PROJECT.zip' -Force"
echo.
echo ==== DONE: D:\ehb_2026_4\ehb-home-PROJECT.zip ====
pause
