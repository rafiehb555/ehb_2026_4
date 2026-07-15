@echo off
cd /d "%~dp0"
echo === NODE === > DIAG-OUTPUT.txt
node -v >> DIAG-OUTPUT.txt 2>&1
echo === NPM === >> DIAG-OUTPUT.txt
call npm -v >> DIAG-OUTPUT.txt 2>&1
echo === PSQL VERSION === >> DIAG-OUTPUT.txt
psql --version >> DIAG-OUTPUT.txt 2>&1
echo === POSTGRES SERVICES === >> DIAG-OUTPUT.txt
sc query state= all | findstr /I postgres >> DIAG-OUTPUT.txt 2>&1
echo === PORT 5432 === >> DIAG-OUTPUT.txt
netstat -ano | findstr :5432 >> DIAG-OUTPUT.txt 2>&1
echo === PORT 6379 REDIS === >> DIAG-OUTPUT.txt
netstat -ano | findstr :6379 >> DIAG-OUTPUT.txt 2>&1
echo === DOCKER === >> DIAG-OUTPUT.txt
docker --version >> DIAG-OUTPUT.txt 2>&1
echo === DONE === >> DIAG-OUTPUT.txt
