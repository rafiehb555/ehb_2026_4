@echo off
cd /d "%~dp0"
set O=%~dp0PSSAUTH-OUT.txt
echo === PSS NextAuth admin-key login test === > "%O%"
powershell -NoProfile -Command "$ErrorActionPreference='Stop'; try { $s=New-Object Microsoft.PowerShell.Commands.WebRequestSession; $c=(Invoke-RestMethod -Uri 'http://localhost:4001/api/auth/csrf' -WebSession $s).csrfToken; $b=@{csrfToken=$c; adminKey='changeme-ehb-admin-key'; json='true'}; $r=Invoke-RestMethod -Uri 'http://localhost:4001/api/auth/callback/admin-key' -Method Post -Body $b -WebSession $s; 'RESULT_URL=' + $r.url } catch { 'ERROR=' + $_.Exception.Message }" >> "%O%" 2>&1
echo === session check === >> "%O%"
powershell -NoProfile -Command "try { $s=New-Object Microsoft.PowerShell.Commands.WebRequestSession; $c=(Invoke-RestMethod -Uri 'http://localhost:4001/api/auth/csrf' -WebSession $s).csrfToken; $b=@{csrfToken=$c; adminKey='changeme-ehb-admin-key'; json='true'}; [void](Invoke-RestMethod -Uri 'http://localhost:4001/api/auth/callback/admin-key' -Method Post -Body $b -WebSession $s); $sess=Invoke-RestMethod -Uri 'http://localhost:4001/api/auth/session' -WebSession $s; 'SESSION=' + ($sess | ConvertTo-Json -Compress) } catch { 'ERR2=' + $_.Exception.Message }" >> "%O%" 2>&1
echo PSSAUTH-DONE >> "%O%"
