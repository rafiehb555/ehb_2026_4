@echo off
cd /d "%~dp0"
set LOG=%~dp0DB-SETUP-LOG.txt
echo Starting EHB Docker Postgres... > "%LOG%"
docker rm -f ehb-postgres >> "%LOG%" 2>&1
docker run -d --name ehb-postgres -p 5433:5432 -e POSTGRES_PASSWORD=ehb -e POSTGRES_USER=postgres postgres:16 >> "%LOG%" 2>&1
echo Waiting for Postgres... >> "%LOG%"
set /a tries=0
:waitloop
docker exec ehb-postgres pg_isready -U postgres >nul 2>&1
if not errorlevel 1 goto ready
set /a tries+=1
if %tries% GEQ 40 goto ready
timeout /t 2 /nobreak >nul
goto waitloop
:ready
for %%D in (ehb_main ehb_pss ehb_gosellr ehb_jps ehb_franchises ehb_backoffice) do docker exec ehb-postgres psql -U postgres -c "CREATE DATABASE %%D;" >> "%LOG%" 2>&1
echo === DATABASES === >> "%LOG%"
docker exec ehb-postgres psql -U postgres -c "\l" >> "%LOG%" 2>&1
echo DB-SETUP-DONE >> "%LOG%"
