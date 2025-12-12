@echo off
echo ====================================
echo SnapMemo 의존성 설치 스크립트
echo ====================================
echo.

echo [1/2] 프론트엔드 의존성 설치 중...
call npm install
if errorlevel 1 (
    echo 프론트엔드 의존성 설치 실패
    pause
    exit /b 1
)

echo.
echo [2/2] 백엔드 의존성 설치 중...
cd server
call npm install
if errorlevel 1 (
    echo 백엔드 의존성 설치 실패
    pause
    exit /b 1
)
cd ..

echo.
echo ====================================
echo 의존성 설치가 완료되었습니다!
echo ====================================
echo.
echo 다음 단계:
echo 1. MongoDB가 실행 중인지 확인하세요
echo 2. RUN.bat 파일을 실행하여 서버를 시작하세요
echo.
pause

