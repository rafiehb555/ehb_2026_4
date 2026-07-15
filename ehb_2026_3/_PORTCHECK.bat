@echo off
cd /d "%~dp0"
echo === ports === > _PORTCHECK-OUT.txt
for %%P in (3100 5100 8081) do (
  echo --- %%P --- >> _PORTCHECK-OUT.txt
  netstat -ano | findstr :%%P | findstr LISTENING >> _PORTCHECK-OUT.txt 2>&1
)
echo === API health === >> _PORTCHECK-OUT.txt
curl -s -o nul -w "api5100 HTTP %%{http_code}\n" http://localhost:5100/health >> _PORTCHECK-OUT.txt 2>&1
curl -s -o nul -w "ai8081 HTTP %%{http_code}\n" http://localhost:8081/health >> _PORTCHECK-OUT.txt 2>&1
curl -s -o nul -w "web3100 HTTP %%{http_code}\n" http://localhost:3100 >> _PORTCHECK-OUT.txt 2>&1
echo PORTCHECK-DONE >> _PORTCHECK-OUT.txt
