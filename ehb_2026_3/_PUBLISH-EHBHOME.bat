@echo off
title Publish EHB-HOME.html to public
color 0A
set SRC=D:\ehb_2026_4\EHB-V1-001\EHB-V1-001\ehb-home
echo Copying EHB-HOME.html into public folders (true disk)...
robocopy "%SRC%" "D:\ehb_2026_4\ehb_2026_3\apps\web\public" EHB-HOME.html /R:1 /W:1 /NFL /NDL /NP
robocopy "%SRC%" "%SRC%\public" EHB-HOME.html /R:1 /W:1 /NFL /NDL /NP
echo.
echo DONE - open: http://localhost:3100/EHB-HOME.html
pause
