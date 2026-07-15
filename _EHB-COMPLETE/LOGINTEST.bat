@echo off
cd /d "%~dp0"
set O=%~dp0LOGINTEST-OUT.txt
echo === BACKOFFICE login (admin@ehb.local / changeme-admin-pass) === > "%O%"
curl -s -X POST http://localhost:3011/auth/login -H "Content-Type: application/json" -d "{\"email\":\"admin@ehb.local\",\"password\":\"changeme-admin-pass\"}" -w "\n=HTTP %%{http_code}=\n" >> "%O%" 2>&1
echo. >> "%O%"
echo === MAIN login (freshtest_ehb@gmail.com / Test@12345) === >> "%O%"
curl -s -X POST http://localhost:5000/auth/login -H "Content-Type: application/json" -d "{\"email\":\"freshtest_ehb@gmail.com\",\"password\":\"Test@12345\"}" -w "\n=HTTP %%{http_code}=\n" >> "%O%" 2>&1
echo. >> "%O%"
echo === PSS admin-key check: GET /api/platforms WITH correct key === >> "%O%"
curl -s -o nul -w "with key -> HTTP %%{http_code}\n" -H "x-ehb-admin-key: changeme-ehb-admin-key" http://localhost:3001/api/platforms >> "%O%" 2>&1
echo === PSS WITHOUT key (should be 401) === >> "%O%"
curl -s -o nul -w "no key -> HTTP %%{http_code}\n" http://localhost:3001/api/platforms >> "%O%" 2>&1
echo LOGINTEST-DONE >> "%O%"
