@echo off
taskkill /F /IM node.exe /T >nul 2>&1
echo stopped > STOP-NODE-OUT.txt
