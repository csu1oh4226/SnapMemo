@echo off
chcp 65001 >nul
echo ====================================
echo SnapMemo Dependency Installation
echo ====================================
echo.

echo [1/2] Installing frontend dependencies...
call npm install
if errorlevel 1 (
    echo Frontend dependency installation failed
    pause
    exit /b 1
)

echo.
echo [2/2] Installing backend dependencies...
cd server
call npm install
if errorlevel 1 (
    echo Backend dependency installation failed
    pause
    exit /b 1
)
cd ..

echo.
echo ====================================
echo Dependency installation completed!
echo ====================================
echo.
echo Next steps:
echo 1. Make sure MongoDB is running
echo 2. Run RUN.bat to start the servers
echo.
pause

