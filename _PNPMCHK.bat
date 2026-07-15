@echo off
cd /d "%~dp0"
echo === node === > _PNPMCHK-OUT.txt
node -v >> _PNPMCHK-OUT.txt 2>&1
echo === pnpm === >> _PNPMCHK-OUT.txt
call pnpm -v >> _PNPMCHK-OUT.txt 2>&1
echo === corepack === >> _PNPMCHK-OUT.txt
call corepack -v >> _PNPMCHK-OUT.txt 2>&1
echo === robocopy === >> _PNPMCHK-OUT.txt
robocopy /njh /njs 2>nul | find "ROBOCOPY" >> _PNPMCHK-OUT.txt 2>&1
where robocopy >> _PNPMCHK-OUT.txt 2>&1
echo PNPMCHK-DONE >> _PNPMCHK-OUT.txt
