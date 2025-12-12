@echo off
chcp 65001 >nul
cls
echo ====================================
echo MongoDB Atlas 간단 설정 도우미
echo ====================================
echo.
echo 이 도우미는 MongoDB Atlas 연결 문자열을 설정하는데 도움을 줍니다.
echo.
echo 먼저 MongoDB Atlas에서 연결 문자열을 준비하세요:
echo   1. https://www.mongodb.com/cloud/atlas 접속
echo   2. 무료 계정 생성 및 클러스터 생성
echo   3. Database Access에서 사용자 생성 (비밀번호 복사!)
echo   4. Network Access에서 IP 허용 (Allow Access from Anywhere)
echo   5. Database - Connect - Connect your application
echo   6. 연결 문자열 복사
echo.
echo ====================================
echo.

set /p mongouri="MongoDB Atlas 연결 문자열을 붙여넣으세요: "

if "%mongouri%"=="" (
    echo 연결 문자열이 입력되지 않았습니다.
    pause
    exit /b 1
)

echo.
echo 연결 문자열 확인 중...

REM 연결 문자열에 /snapmemo가 없으면 추가
echo %mongouri% | findstr /C:"/snapmemo" >nul
if errorlevel 1 (
    echo 연결 문자열에 데이터베이스 이름 추가 중...
    REM ?가 있으면 그 앞에, 없으면 끝에 추가
    echo %mongouri% | findstr /C:"?" >nul
    if errorlevel 1 (
        set "mongouri=%mongouri%/snapmemo"
    ) else (
        set "mongouri=%mongouri:/?=/snapmemo?%"
    )
)

echo.
echo .env 파일 생성 중...

(
    echo PORT=5000
    echo MONGODB_URI=%mongouri%
    echo JWT_SECRET=snapmemo-secret-key-2024-change-in-production
) > server\.env

echo.
echo ====================================
echo 설정 완료!
echo ====================================
echo.
echo server\.env 파일이 생성되었습니다.
echo.
echo 다음 단계:
echo   1. 백엔드 서버를 재시작하세요
echo   2. 서버 터미널에서 "MongoDB 연결 성공" 메시지 확인
echo   3. 회원가입을 다시 시도하세요
echo.
echo 연결 문자열: %mongouri%
echo.
pause

