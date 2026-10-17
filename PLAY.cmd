@echo off
setlocal
cd /d "%~dp0"
if exist "LINE_OF_FIRE.html" (
  start "" "LINE_OF_FIRE.html"
) else (
  start "" "dist\LineOfFire.html"
)
endlocal
