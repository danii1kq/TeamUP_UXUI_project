@echo off
setlocal
cd /d "%~dp0"
where.exe npm.cmd >nul 2>nul
if errorlevel 1 (
  echo Install Node.js and npm before starting TeamUp.
  pause
  exit /b 1
)
if not exist "node_modules\.bin\vite.cmd" (
  call npm.cmd ci
  if errorlevel 1 (
    pause
    exit /b 1
  )
)
call npm.cmd run dev -- --port 5173 --strictPort --open
if errorlevel 1 pause
