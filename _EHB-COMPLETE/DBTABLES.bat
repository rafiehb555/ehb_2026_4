@echo off
cd /d "%~dp0"
echo === table counts per db === > DBTABLES-OUT.txt
for %%D in (ehb_main ehb_pss ehb_gosellr ehb_jps ehb_franchises ehb_backoffice) do (
  echo --- %%D --- >> DBTABLES-OUT.txt
  docker exec ehb-postgres psql -U postgres -d %%D -c "SELECT count(*) AS tables FROM information_schema.tables WHERE table_schema='public';" >> DBTABLES-OUT.txt 2>&1
)
echo DBTABLES-DONE >> DBTABLES-OUT.txt
