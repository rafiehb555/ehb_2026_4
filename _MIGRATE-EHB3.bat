@echo off
title Migrate ehb_2026_3 -> ehb_2026_4
set SRC=D:\ehb_2026_3
set DST=D:\ehb_2026_4\ehb_2026_3
set LOG=D:\ehb_2026_4\_MIGRATE-LOG.txt
echo MIGRATE START %date% %time% > "%LOG%"
echo == robocopy source (excluding node_modules/.git/caches/backup/zips) == >> "%LOG%"
robocopy "%SRC%" "%DST%" /E /XD node_modules .git .turbo .mypy_cache .stfolder .storybook backup /XF *.zip *.rar /NFL /NDL /NP /R:1 /W:1 >> "%LOG%" 2>&1
echo robocopy exitcode %errorlevel% >> "%LOG%"
echo == pnpm install in dest == >> "%LOG%"
cd /d "%DST%"
call pnpm install >> "%LOG%" 2>&1
echo pnpm exitcode %errorlevel% >> "%LOG%"
echo MIGRATE-DONE >> "%LOG%"
