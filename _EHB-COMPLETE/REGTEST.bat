@echo off
cd /d "%~dp0"
curl -s -X POST http://localhost:3002/api/auth/register -H "Content-Type: application/json" -d "{\"email\":\"test_ehb_1@ehb.dev\",\"password\":\"Test@12345\",\"full_name\":\"Test User\",\"role\":\"buyer\"}" -w "\n=HTTP %%{http_code}=\n" > REG-OUT.txt 2>&1
echo REGTEST-DONE >> REG-OUT.txt
