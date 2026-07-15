@echo off
cd /d "%~dp0"
echo === test host 5432 as ehb_user === > DBTEST5432-OUT.txt
docker exec ehb-postgres psql "postgresql://ehb_user:MJCr7EmxId4inS7VG8xTzdSH74llenkCoU1vm1EwSBA7EzT1EU9E8KSDw5t6wR5Q@host.docker.internal:5432/ehb_main_db" -c "SELECT current_database(), count(*) FROM information_schema.tables WHERE table_schema='public';" >> DBTEST5432-OUT.txt 2>&1
echo === list DBs on host 5432 === >> DBTEST5432-OUT.txt
docker exec ehb-postgres psql "postgresql://ehb_user:MJCr7EmxId4inS7VG8xTzdSH74llenkCoU1vm1EwSBA7EzT1EU9E8KSDw5t6wR5Q@host.docker.internal:5432/postgres" -c "\l" >> DBTEST5432-OUT.txt 2>&1
echo DBTEST5432-DONE >> DBTEST5432-OUT.txt
