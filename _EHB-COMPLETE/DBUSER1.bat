@echo off
cd /d "%~dp0"
echo === columns of users === > DBUSER1-OUT.txt
docker exec ehb-postgres psql -U postgres -d ehb_main -c "SELECT column_name FROM information_schema.columns WHERE table_name='users' ORDER BY ordinal_position;" >> DBUSER1-OUT.txt 2>&1
echo === test1 row === >> DBUSER1-OUT.txt
docker exec ehb-postgres psql -U postgres -d ehb_main -c "SELECT * FROM users WHERE email='test1@gmail.com';" >> DBUSER1-OUT.txt 2>&1
echo DBUSER1-DONE >> DBUSER1-OUT.txt
