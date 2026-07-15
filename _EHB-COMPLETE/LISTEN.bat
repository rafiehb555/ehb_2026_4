@echo off
cd /d "%~dp0"
netstat -ano | findstr LISTENING > LISTEN-OUT.txt
echo LISTEN-DONE >> LISTEN-OUT.txt
