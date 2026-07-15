@echo off
cd /d "%~dp0"
echo === ehb_main tables === > DBUSERS-OUT.txt
docker exec ehb-postgres psql -U postgres -d ehb_main -c "\dt" >> DBUSERS-OUT.txt 2>&1
echo === users in ehb_main === >> DBUSERS-OUT.txt
docker exec ehb-postgres psql -U postgres -d ehb_main -c "SELECT email, full_name, role, created_at FROM \"User\" ORDER BY created_at DESC LIMIT 10;" >> DBUSERS-OUT.txt 2>&1
docker exec ehb-postgres psql -U postgres -d ehb_main -c "SELECT email, full_name FROM users ORDER BY 1 LIMIT 10;" >> DBUSERS-OUT.txt 2>&1
echo DBUSERS-DONE >> DBUSERS-OUT.txt
