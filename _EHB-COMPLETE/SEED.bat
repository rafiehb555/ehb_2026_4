@echo off
cd /d "%~dp0"
set LOG=%~dp0SEED-LOG.txt
echo SEED START %date% %time% > "%LOG%"
for %%B in (ehb-backoffice-be ehb-jps-be ehb-franchises-be) do (
  echo ============================== >> "%LOG%"
  echo   SEED %%B >> "%LOG%"
  echo ============================== >> "%LOG%"
  pushd "%~dp0%%B"
  call npm run seed >> "%LOG%" 2>&1
  popd
)
echo SEED-DONE >> "%LOG%"
