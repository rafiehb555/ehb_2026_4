@echo off
cd /d "%~dp0"
echo test paths > _H2-OUT.txt
for %%U in ("http://localhost:5100/" "http://localhost:5100/api/health" "http://localhost:5100/healthz" "http://localhost:8081/") do (
  curl -s -o nul -w "%%U -> %%{http_code}\n" %%U >> _H2-OUT.txt 2>&1
)
echo === api / body (mongo status) === >> _H2-OUT.txt
curl -s http://localhost:5100/api/health >> _H2-OUT.txt 2>&1
echo. >> _H2-OUT.txt
echo H2-DONE >> _H2-OUT.txt
