@echo off
chcp 65001 >nul
echo ====================================
echo Fix Mongoose Dependency Issue
echo ====================================
echo.

echo [1/3] Removing existing node_modules...
if exist node_modules (
    rmdir /s /q node_modules
    echo node_modules removed
) else (
    echo node_modules folder not found
)

echo.
echo [2/3] Removing package-lock.json...
if exist package-lock.json (
    del /f package-lock.json
    echo package-lock.json removed
) else (
    echo package-lock.json file not found
)

echo.
echo [3/3] Reinstalling dependencies...
call npm install

if errorlevel 1 (
    echo.
    echo Dependency installation failed!
    echo Try cleaning npm cache and retry:
    echo   npm cache clean --force
    echo   npm install
    pause
    exit /b 1
)

echo.
echo ====================================
echo Dependencies reinstalled successfully!
echo ====================================
echo.
echo You can now start the server:
echo   npm start
echo.
pause

