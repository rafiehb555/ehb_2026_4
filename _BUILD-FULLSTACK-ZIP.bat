@echo off
title Build EHB 3100 FULL-STACK zip
color 0A
set STAGE=D:\ehb_2026_4\_EHB-3100-FULL
if exist "%STAGE%" rmdir /S /Q "%STAGE%"
mkdir "%STAGE%"
echo [1/4] Frontend (ehb-home)...
robocopy "D:\ehb_2026_4\EHB-V1-001\EHB-V1-001\ehb-home" "%STAGE%\ehb-home" /E /XD node_modules .next .turbo /XF *.tsbuildinfo *.log /NFL /NDL /NP
echo [2/4] API (services-api :5100)...
robocopy "D:\ehb_2026_4\ehb_2026_3\services\api" "%STAGE%\services-api" /E /XD node_modules /XF *.log /NFL /NDL /NP
echo [3/4] AI (services-ai :8081)...
robocopy "D:\ehb_2026_4\ehb_2026_3\services\ai" "%STAGE%\services-ai" /E /XD node_modules /XF *.log /NFL /NDL /NP
echo [4/4] extras + zip...
copy /Y "D:\ehb_2026_4\_pkg-extras\START-ALL.bat" "%STAGE%\" >nul
copy /Y "D:\ehb_2026_4\_pkg-extras\HOW-TO-RUN.txt" "%STAGE%\" >nul
powershell -NoProfile -Command "Compress-Archive -Path '%STAGE%\*' -DestinationPath 'D:\ehb_2026_4\EHB-3100-FULLSTACK.zip' -Force"
echo.
echo ==== DONE: D:\ehb_2026_4\EHB-3100-FULLSTACK.zip ====
pause
