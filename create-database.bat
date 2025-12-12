@echo off
chcp 65001 >nul
echo ====================================
echo PostgreSQL 데이터베이스 생성
echo ====================================
echo.

set PGPASSWORD=1234
set PG_PATH=C:\Program Files\PostgreSQL\18\bin

if not exist "%PG_PATH%\psql.exe" (
    set PG_PATH=C:\Program Files\PostgreSQL\16\bin
)

if not exist "%PG_PATH%\psql.exe" (
    echo PostgreSQL이 기본 경로에 설치되지 않았습니다.
    echo.
    echo 수동으로 데이터베이스를 생성하세요:
    echo   1. pgAdmin 실행
    echo   2. postgres 데이터베이스에 연결
    echo   3. 다음 SQL 실행: CREATE DATABASE fluxnote_db;
    echo.
    pause
    exit /b 1
)

echo 데이터베이스 존재 여부 확인 중...
"%PG_PATH%\psql.exe" -U postgres -c "SELECT 1 FROM pg_database WHERE datname='fluxnote_db'" 2>nul | findstr "1" >nul
if errorlevel 1 (
    echo 데이터베이스가 없습니다. 생성 중...
    "%PG_PATH%\psql.exe" -U postgres -c "CREATE DATABASE fluxnote_db;" 2>nul
    if errorlevel 1 (
        echo.
        echo 데이터베이스 생성 실패.
        echo 비밀번호가 올바른지 확인하세요.
        echo.
        pause
        exit /b 1
    )
    echo.
    echo ✅ 데이터베이스가 생성되었습니다!
) else (
    echo.
    echo ✅ 데이터베이스가 이미 존재합니다.
)

echo.
echo ====================================
echo 완료!
echo ====================================
echo.
pause

