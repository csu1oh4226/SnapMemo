@echo off
chcp 65001 >nul
echo ====================================
echo .env 파일 설정 도우미
echo ====================================
echo.

set ENV_FILE=server\.env

if exist "%ENV_FILE%" (
    echo [1/2] 기존 .env 파일 확인 중...
    findstr /C:"DB_PASSWORD" "%ENV_FILE%" >nul
    if errorlevel 1 (
        echo DB_PASSWORD가 설정되지 않았습니다.
        echo.
        echo [2/2] DB_PASSWORD 추가 중...
        echo. >> "%ENV_FILE%"
        echo # PostgreSQL Database Password >> "%ENV_FILE%"
        echo DB_PASSWORD=postgresql >> "%ENV_FILE%"
        echo DB_PASSWORD가 추가되었습니다.
    ) else (
        echo DB_PASSWORD가 이미 설정되어 있습니다.
    )
    
    findstr /C:"JWT_SECRET" "%ENV_FILE%" >nul
    if errorlevel 1 (
        echo JWT_SECRET이 설정되지 않았습니다.
        echo.
        echo JWT_SECRET 추가 중...
        echo. >> "%ENV_FILE%"
        echo # JWT Secret Key >> "%ENV_FILE%"
        echo JWT_SECRET=snapmemo-secret-key-2024 >> "%ENV_FILE%"
        echo JWT_SECRET이 추가되었습니다.
    ) else (
        echo JWT_SECRET이 이미 설정되어 있습니다.
    )
) else (
    echo [1/2] .env 파일이 없습니다. 생성 중...
    (
        echo # PostgreSQL Database Configuration
        echo DB_HOST=localhost
        echo DB_PORT=5432
        echo DB_NAME=fluxnote_db
        echo DB_USER=postgres
        echo DB_PASSWORD=postgresql
        echo.
        echo # JWT Secret Key
        echo JWT_SECRET=snapmemo-secret-key-2024
        echo.
        echo # Server Configuration
        echo PORT=5000
        echo NODE_ENV=development
    ) > "%ENV_FILE%"
    echo .env 파일이 생성되었습니다.
)

echo.
echo ====================================
echo 설정 완료!
echo ====================================
echo.
echo 다음 단계:
echo   1. server/.env 파일을 열어서 DB_PASSWORD를 확인하세요
echo   2. PostgreSQL 설치 시 설정한 비밀번호와 일치하는지 확인하세요
echo   3. 비밀번호가 다르면 수동으로 수정하세요
echo   4. 백엔드 서버를 재시작하세요
echo.
pause

