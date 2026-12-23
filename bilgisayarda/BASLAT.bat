@echo off
cd /d "%~dp0"
if not exist node_modules\three call npm install --no-audit --no-fund || goto son
call npx playwright install chromium || goto son
node ciz.cjs %*
if exist cikti start "" cikti
:son
pause
