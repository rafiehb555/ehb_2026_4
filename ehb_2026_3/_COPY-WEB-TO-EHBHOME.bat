@echo off
title Copy EHB web -> ehb-home
color 0A
set SRC=D:\ehb_2026_4\ehb_2026_3\apps\web
set DST=D:\ehb_2026_4\EHB-V1-001\EHB-V1-001\ehb-home
echo Copying %SRC%  ->  %DST%
echo (node_modules / .next / .turbo excluded; EHB-HOME.html preserved)
robocopy "%SRC%" "%DST%" /E /XD node_modules .next .turbo /XF *.tsbuildinfo *.log /R:1 /W:1 /NFL /NDL /NP
copy /Y "D:\ehb_2026_4\ehb_2026_3\tsconfig.base.json" "%DST%\tsconfig.base.json" >nul
echo.
echo ROBOCOPY-DONE  (code %ERRORLEVEL% : 0-7 = success)
dir "%DST%" /b
echo.
echo ==== COPY COMPLETE ====
pause
