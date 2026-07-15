@echo off
cd /d "%~dp0"
echo === create ehb_user === > DBUSER-SETUP-OUT.txt
docker exec ehb-postgres psql -U postgres -c "CREATE ROLE ehb_user WITH LOGIN PASSWORD 'MJCr7EmxId4inS7VG8xTzdSH74llenkCoU1vm1EwSBA7EzT1EU9E8KSDw5t6wR5Q' SUPERUSER;" >> DBUSER-SETUP-OUT.txt 2>&1
echo === create databases === >> DBUSER-SETUP-OUT.txt
for %%D in (ehb_main_db ehb_pss_db ehb_gosellr_db ehb_jps_db ehb_franchises_db ehb_backoffice_db) do docker exec ehb-postgres psql -U postgres -c "CREATE DATABASE %%D OWNER ehb_user;" >> DBUSER-SETUP-OUT.txt 2>&1
echo === verify login === >> DBUSER-SETUP-OUT.txt
docker exec ehb-postgres psql "postgresql://ehb_user:MJCr7EmxId4inS7VG8xTzdSH74llenkCoU1vm1EwSBA7EzT1EU9E8KSDw5t6wR5Q@localhost:5432/ehb_main_db" -c "SELECT current_user, current_database();" >> DBUSER-SETUP-OUT.txt 2>&1
echo DBUSER-SETUP-DONE >> DBUSER-SETUP-OUT.txt
