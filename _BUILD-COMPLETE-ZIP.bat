@echo off
title Build EHB COMPLETE stack zip
color 0A
set STAGE=D:\ehb_2026_4\_EHB-COMPLETE
if exist "%STAGE%" rmdir /S /Q "%STAGE%"
mkdir "%STAGE%"
echo [1/3] V1-001 apps (ehb-home + 13 apps) minus node_modules...
robocopy "D:\ehb_2026_4\EHB-V1-001\EHB-V1-001" "%STAGE%" /E /XD node_modules .next .turbo .git dist /XF *.log *.tsbuildinfo /NFL /NDL /NP
echo [2/3] 3100 backends (services-api 5100, services-ai 8081)...
robocopy "D:\ehb_2026_4\ehb_2026_3\services\api" "%STAGE%\services-api" /E /XD node_modules /XF *.log /NFL /NDL /NP
robocopy "D:\ehb_2026_4\ehb_2026_3\services\ai"  "%STAGE%\services-ai"  /E /XD node_modules /XF *.log /NFL /NDL /NP
echo [3/3] master bat + readme + zip...
copy /Y "D:\ehb_2026_4\_pkg-extras\INSTALL-AND-RUN-ALL.bat" "%STAGE%\" >nul
copy /Y "D:\ehb_2026_4\_pkg-extras\HOW-TO-RUN-COMPLETE.txt" "%STAGE%\" >nul
del /Q "%STAGE%\*.zip" 2>nul
powershell -NoProfile -Command "Compress-Archive -Path '%STAGE%\*' -DestinationPath 'D:\ehb_2026_4\EHB-COMPLETE-STACK.zip' -Force"
echo.
echo ==== DONE: D:\ehb_2026_4\EHB-COMPLETE-STACK.zip ====
pause
