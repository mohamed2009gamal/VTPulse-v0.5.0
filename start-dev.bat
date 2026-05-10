@echo off
echo ========================================
echo Starting Development Environment
echo ========================================
echo.

REM Check if MongoDB is running (optional check)
echo [1/3] Checking MongoDB...
where mongo >nul 2>nul
if %errorlevel% neq 0 (
    echo   Note: MongoDB not found in PATH. Ensure it's running manually.
) else (
    echo   MongoDB found in PATH.
)

REM Start backend server
echo.
echo [2/3] Starting Backend Server (port 4000)...
start "Backend Server" cmd /k "cd /d d:\coding\portfolio\backend && node index.js"

REM Wait a moment for backend to start
timeout /t 3 /nobreak >nul

REM Start frontend
echo [3/3] Starting Frontend (port 3000)...
start "Frontend Dev Server" cmd /k "cd /d d:\coding\portfolio && npm start"

echo.
echo ========================================
echo Both servers are starting!
echo - Backend: http://localhost:4000
echo - Frontend: http://localhost:3000
echo ========================================
echo.
echo Press any key to open the frontend in your browser...
pause >nul

start http://localhost:3000
