@echo off
cd /d "%~dp0"
echo === backend ports === > PORTS-OUT.txt
for %%P in (5000 3001 3002 3006 3010 3011) do (
  echo --- port %%P --- >> PORTS-OUT.txt
  netstat -ano | findstr :%%P | findstr LISTENING >> PORTS-OUT.txt 2>&1
)
echo === health checks === >> PORTS-OUT.txt
for %%U in ("http://localhost:5000" "http://localhost:3001" "http://localhost:3002" "http://localhost:3006" "http://localhost:3010" "http://localhost:3011") do (
  echo --- %%U --- >> PORTS-OUT.txt
  curl -s -o nul -w "HTTP %%{http_code}" %%U >> PORTS-OUT.txt 2>&1
  echo. >> PORTS-OUT.txt
)
echo PORTS-DONE >> PORTS-OUT.txt
