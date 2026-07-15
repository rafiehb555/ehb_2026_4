@echo off
cd /d "%~dp0"
echo === docker ps -a === > DPS-OUT.txt
docker ps -a >> DPS-OUT.txt 2>&1
echo === databases === >> DPS-OUT.txt
docker exec ehb-postgres psql -U postgres -c "\l" >> DPS-OUT.txt 2>&1
echo === port 5433 === >> DPS-OUT.txt
netstat -ano | findstr :5433 >> DPS-OUT.txt 2>&1
echo DPS-DONE >> DPS-OUT.txt
