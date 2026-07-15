@echo off
cd /d "%~dp0"
set O=%~dp0FINALTEST-OUT.txt
echo ===== PORTS ===== > "%O%"
netstat -ano | findstr LISTENING | findstr ":5000 :3001 :3002 :3006 :3010 :3011 :3000 :4000 :4001 :4002 :4006 :4010 :4011" >> "%O%" 2>&1
echo. >> "%O%"
echo ===== FRESH SIGNUP TEST (main-be 5000 /auth/register) ===== >> "%O%"
curl -s -X POST http://localhost:5000/auth/register -H "Content-Type: application/json" -d "{\"full_name\":\"Fresh Test\",\"email\":\"freshtest_ehb@gmail.com\",\"password\":\"Test@12345\",\"phone\":\"03001234567\"}" -w "\n=HTTP %%{http_code}=\n" >> "%O%" 2>&1
echo. >> "%O%"
echo ===== DB row for fresh email ===== >> "%O%"
docker exec ehb-postgres psql "postgresql://ehb_user:MJCr7EmxId4inS7VG8xTzdSH74llenkCoU1vm1EwSBA7EzT1EU9E8KSDw5t6wR5Q@localhost:5433/ehb_main_db" -c "SELECT email, full_name, is_verified FROM users WHERE email='freshtest_ehb@gmail.com';" >> "%O%" 2>&1
echo FINALTEST-DONE >> "%O%"
