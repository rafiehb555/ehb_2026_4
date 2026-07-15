@echo off
cd /d "%~dp0"
echo === backend HTTP === > HEALTH-OUT.txt
for %%U in ("http://localhost:5000/api" "http://localhost:3001/api" "http://localhost:3002/api" "http://localhost:3006/api" "http://localhost:3010/api" "http://localhost:3011/api") do (
  curl -s -o nul -w "%%U -> HTTP %%{http_code}" %%U >> HEALTH-OUT.txt 2>&1
  echo. >> HEALTH-OUT.txt
)
echo HEALTH-DONE >> HEALTH-OUT.txt
