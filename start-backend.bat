@echo off
chcp 65001 >nul
echo ====================================
echo SnapMemo Backend Server
echo ====================================
echo.

cd server

echo Checking environment variables...
if not exist .env (
    echo .env file not found. Creating...
    (
        echo PORT=5000
        echo MONGODB_URI=mongodb://localhost:27017/snapmemo
        echo JWT_SECRET=snapmemo-secret-key-2024-change-in-production
    ) > .env
    echo .env file created.
)

echo.
echo Starting backend server...
echo Do not close this window while server is running.
echo.
echo Press Ctrl+C to stop the server.
echo.

node server.js

pause

