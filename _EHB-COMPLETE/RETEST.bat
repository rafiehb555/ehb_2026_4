@echo off
cd /d "%~dp0"
echo ====== EHB FULL RETEST ====== > RETEST-OUT.txt
echo. >> RETEST-OUT.txt
echo --- FRONTENDS (expect 200) --- >> RETEST-OUT.txt
for %%U in ("Landing=http://localhost:3000" "Main=http://localhost:4000" "PSS=http://localhost:4001" "GoSellr=http://localhost:4002" "JPS=http://localhost:4006" "Franchises=http://localhost:4010" "Backoffice=http://localhost:4011") do (
  for /f "tokens=1,2 delims==" %%a in (%%U) do (
    curl -s -o nul -w "%%a  ^(%%b^)  HTTP %%{http_code}  time=%%{time_total}s" %%b >> RETEST-OUT.txt 2>&1
    echo. >> RETEST-OUT.txt
  )
)
echo. >> RETEST-OUT.txt
echo --- BACKENDS (server alive if not 000) --- >> RETEST-OUT.txt
for %%U in ("Main=http://localhost:5000/api" "PSS=http://localhost:3001/api" "GoSellr=http://localhost:3002/api" "JPS=http://localhost:3006/api" "Franchises=http://localhost:3010/api" "Backoffice=http://localhost:3011/api") do (
  for /f "tokens=1,2 delims==" %%a in (%%U) do (
    curl -s -o nul -w "%%a  ^(%%b^)  HTTP %%{http_code}" %%b >> RETEST-OUT.txt 2>&1
    echo. >> RETEST-OUT.txt
  )
)
echo. >> RETEST-OUT.txt
echo --- DOCKER POSTGRES --- >> RETEST-OUT.txt
docker exec ehb-postgres pg_isready -U postgres >> RETEST-OUT.txt 2>&1
echo --- REDIS PING --- >> RETEST-OUT.txt
docker exec ehb-redis redis-cli ping >> RETEST-OUT.txt 2>&1
echo RETEST-DONE >> RETEST-OUT.txt
