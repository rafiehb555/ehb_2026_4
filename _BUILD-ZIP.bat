@echo off
title Build EHB prototypes ZIP
color 0A
set STAGE=D:\ehb_2026_4\_DEVAI-PKG
if exist "%STAGE%" rmdir /S /Q "%STAGE%"
mkdir "%STAGE%\assets\logos"
echo Copying (true disk)...
copy /Y "D:\ehb_2026_4\EHB-DEV-AI.html" "%STAGE%\" >nul
copy /Y "D:\ehb_2026_4\EHB-V1-001\EHB-V1-001\ehb-jps\EHB-JPS-PROTOTYPE.html" "%STAGE%\" >nul
copy /Y "D:\ehb_2026_4\EHB-V1-001\EHB-V1-001\ehb-home\public\EHB-HOME.html" "%STAGE%\" >nul
copy /Y "D:\ehb_2026_4\EHB-MASTER-PROTOTYPE.html" "%STAGE%\" >nul
copy /Y "D:\ehb_2026_4\EHB-AI-MARKETPLACE.html" "%STAGE%\" >nul
copy /Y "D:\ehb_2026_4\WORK-MANIFEST.md" "%STAGE%\" >nul
robocopy "D:\ehb_2026_4\assets\logos" "%STAGE%\assets\logos" /E /NFL /NDL /NP >nul
echo Zipping...
powershell -NoProfile -Command "Compress-Archive -Path '%STAGE%\*' -DestinationPath 'D:\ehb_2026_4\EHB-PROTOTYPES-FULL.zip' -Force"
echo.
echo ==== DONE: D:\ehb_2026_4\EHB-PROTOTYPES-FULL.zip ====
pause
