@echo off
chcp 65001 >nul
echo ====================================
echo SnapMemo Server Startup
echo ====================================
echo.

echo [1/4] Installing frontend dependencies...
call npm install
if errorlevel 1 (
    echo Frontend dependency installation failed
    pause
    exit /b 1
)

echo.
echo [2/4] Installing backend dependencies...
cd server
call npm install
if errorlevel 1 (
    echo Backend dependency installation failed
    pause
    exit /b 1
)
cd ..

echo.
echo [3/4] Starting backend server...
start "SnapMemo Backend" cmd /k "cd server && npm start"

echo.
echo [4/4] Starting frontend server in 3 seconds...
timeout /t 3 /nobreak > nul

echo Starting frontend server...
start "SnapMemo Frontend" cmd /k "npm start"

echo.
echo ====================================
echo Servers are starting!
echo ====================================
echo Backend: http://localhost:5000
echo Frontend: http://localhost:3000
echo.
echo Browser will open automatically.
echo Close each window to stop the servers.
echo.
pause

