@echo off
cd /d "%~dp0"
echo === ports (from folder 4 copy) === > _V3-OUT.txt
for %%P in (3100 5100 8081) do (
  netstat -ano | findstr :%%P | findstr LISTENING >> _V3-OUT.txt 2>&1
)
echo === health === >> _V3-OUT.txt
curl -s -o nul -w "web3100 -> %%{http_code}\n" http://localhost:3100 >> _V3-OUT.txt 2>&1
curl -s -o nul -w "api5100 -> %%{http_code}\n" http://localhost:5100/api/health >> _V3-OUT.txt 2>&1
curl -s -o nul -w "ai8081 -> %%{http_code}\n" http://localhost:8081/ >> _V3-OUT.txt 2>&1
curl -s http://localhost:5100/api/health >> _V3-OUT.txt 2>&1
echo. >> _V3-OUT.txt
echo === which folder is API running from? (cmdline) === >> _V3-OUT.txt
wmic process where "name='node.exe'" get ProcessId,CommandLine 2>nul | findstr /I "ehb_2026" >> _V3-OUT.txt 2>&1
echo V3-DONE >> _V3-OUT.txt
