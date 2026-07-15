@echo off
cd /d "%~dp0"
set LOG=%~dp0SETUP-BACKENDS-LOG.txt
echo EHB Backend setup start %date% %time% > "%LOG%"
for %%B in (ehb-main-be ehb-pss-be ehb-gosellr-be ehb-jps-be ehb-franchises-be ehb-backoffice-be) do (
  echo ============================================== >> "%LOG%"
  echo   %%B : npm install >> "%LOG%"
  pushd "%~dp0%%B"
  call npm install >> "%LOG%" 2>&1
  echo   %%B : prisma generate >> "%LOG%"
  call npx prisma generate >> "%LOG%" 2>&1
  echo   %%B : prisma migrate deploy >> "%LOG%"
  call npx prisma migrate deploy >> "%LOG%" 2>&1
  popd
  echo   %%B DONE >> "%LOG%"
)
echo ALL-BACKENDS-SETUP-DONE >> "%LOG%"
