@echo off
echo ====================================
echo SnapMemo 실행 스크립트
echo ====================================
echo.

echo [1/4] 프론트엔드 의존성 설치 중...
call npm install
if errorlevel 1 (
    echo 프론트엔드 의존성 설치 실패
    pause
    exit /b 1
)

echo.
echo [2/4] 백엔드 의존성 설치 중...
cd server
call npm install
if errorlevel 1 (
    echo 백엔드 의존성 설치 실패
    pause
    exit /b 1
)
cd ..

echo.
echo [3/4] 백엔드 서버 시작 중...
start "SnapMemo Backend" cmd /k "cd server && npm start"

echo.
echo [4/4] 3초 후 프론트엔드 서버를 시작합니다...
timeout /t 3 /nobreak > nul

echo 프론트엔드 서버 시작 중...
start "SnapMemo Frontend" cmd /k "npm start"

echo.
echo ====================================
echo 서버가 시작되었습니다!
echo ====================================
echo 백엔드: http://localhost:5000
echo 프론트엔드: http://localhost:3000
echo.
echo 브라우저가 자동으로 열립니다.
echo 서버를 종료하려면 각 창을 닫으세요.
echo.
pause

