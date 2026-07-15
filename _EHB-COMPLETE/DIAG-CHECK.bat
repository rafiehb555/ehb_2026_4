@echo off
cd /d "%~dp0"
(
echo === NODE ===
node -v
echo === NPM ===
call npm -v
echo === PSQL VERSION ===
psql --version
echo === POSTGRES SERVICES ===
sc query state= all | findstr /I postgres
echo === PORT 5432 (postgres) ===
netstat -ano | findstr :5432
echo === PORT 6379 (redis) ===
netstat -ano | findstr :6379
echo === DOCKER ===
docker --version
echo === DONE ===
) > DIAG-OUTPUT.txt 2>&1
