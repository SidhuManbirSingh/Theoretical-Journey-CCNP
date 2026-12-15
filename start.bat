@echo off
setlocal
cd /d "%~dp0"

:: Ensure Node.js is on PATH
where node >nul 2>&1
if errorlevel 1 (
    if exist "C:\Program Files\nodejs\node.exe" (
        set "PATH=C:\Program Files\nodejs;%PATH%"
    )
)

where node >nul 2>&1
if errorlevel 1 (
    echo [ERROR] Node.js was not found. Install Node.js LTS and try again.
    pause
    exit /b 1
)

if not exist "node_modules" (
    echo Installing dependencies...
    call npm.cmd install
    if errorlevel 1 (
        echo [ERROR] npm install failed.
        pause
        exit /b 1
    )
)

echo Starting Theoretical Journey - CCNP at http://localhost:5173 ...
call npm.cmd run dev -- --open
if errorlevel 1 (
    echo [ERROR] Failed to start the dev server.
    pause
    exit /b 1
)
