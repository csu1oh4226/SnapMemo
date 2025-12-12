@echo off
chcp 65001 >nul
echo ====================================
echo MongoDB Setup Helper
echo ====================================
echo.

echo This script will help you set up MongoDB for SnapMemo.
echo.
echo Choose an option:
echo   1. Use MongoDB Atlas (Cloud - Recommended)
echo   2. Use Local MongoDB
echo   3. Check current MongoDB connection
echo.

set /p choice="Enter your choice (1-3): "

if "%choice%"=="1" goto atlas
if "%choice%"=="2" goto local
if "%choice%"=="3" goto check
goto end

:atlas
echo.
echo ====================================
echo MongoDB Atlas Setup
echo ====================================
echo.
echo Please follow these steps:
echo.
echo 1. Go to https://www.mongodb.com/cloud/atlas
echo 2. Create a free account
echo 3. Create a free cluster (M0 Sandbox)
echo 4. Create a database user
echo 5. Add your IP to Network Access (or 0.0.0.0/0 for all)
echo 6. Click "Connect" and copy the connection string
echo.
echo Example connection string:
echo mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/snapmemo?retryWrites=true^&w=majority
echo.
set /p mongouri="Paste your MongoDB Atlas connection string: "

if not exist server\.env (
    echo Creating server\.env file...
)

(
    echo PORT=5000
    echo MONGODB_URI=%mongouri%
    echo JWT_SECRET=snapmemo-secret-key-2024-change-in-production
) > server\.env

echo.
echo MongoDB Atlas connection string has been saved to server\.env
echo Please restart your backend server.
goto end

:local
echo.
echo ====================================
echo Local MongoDB Setup
echo ====================================
echo.
echo Checking if MongoDB service is running...
sc query MongoDB | find "RUNNING" >nul
if errorlevel 1 (
    echo MongoDB service is not running.
    echo.
    echo Please start MongoDB service:
    echo   net start MongoDB
    echo.
    echo Or install MongoDB from:
    echo   https://www.mongodb.com/try/download/community
) else (
    echo MongoDB service is running.
)

if not exist server\.env (
    echo Creating server\.env file...
    (
        echo PORT=5000
        echo MONGODB_URI=mongodb://localhost:27017/snapmemo
        echo JWT_SECRET=snapmemo-secret-key-2024-change-in-production
    ) > server\.env
    echo.
    echo Local MongoDB configuration has been saved to server\.env
) else (
    echo.
    echo server\.env file already exists.
    echo Current MONGODB_URI: mongodb://localhost:27017/snapmemo
)

echo.
echo Please restart your backend server.
goto end

:check
echo.
echo ====================================
echo Checking MongoDB Connection
echo ====================================
echo.

if not exist server\.env (
    echo server\.env file not found!
    echo Please run setup first (option 1 or 2).
    goto end
)

echo Reading server\.env...
findstr "MONGODB_URI" server\.env

echo.
echo Testing connection...
echo Please check your backend server terminal for connection status.
echo.
echo If you see "MongoDB 연결 성공", your connection is working.
echo If you see "MongoDB 연결 실패", please check your settings.
goto end

:end
echo.
pause

