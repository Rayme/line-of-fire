@echo off
setlocal
cd /d "%~dp0"

if not exist "node_modules\.bin\esbuild.cmd" (
  echo [build] Dependencies missing. Run: npm install
  exit /b 1
)

echo [build] Bundling src/main.js with esbuild CLI...
call "node_modules\.bin\esbuild.cmd" src\main.js --bundle --format=iife --target=chrome110 --outfile=dist\game.js --minify --legal-comments=none
if errorlevel 1 exit /b 1

echo [build] Assembling HTML and single-file build...
node build.mjs --assemble
if errorlevel 1 exit /b 1

endlocal
