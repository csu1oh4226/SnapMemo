@echo off
chcp 65001 >nul
echo ====================================
echo PostgreSQL 비밀번호 및 데이터베이스 설정
echo ====================================
echo.

echo PostgreSQL이 설치되어 있고 실행 중입니다.
echo.
echo 이 스크립트는 데이터베이스를 생성하는데 도움을 줍니다.
echo.

echo [1/2] PostgreSQL 비밀번호 확인
echo.
echo PostgreSQL 설치 시 설정한 비밀번호를 입력하세요.
echo (기본값이 아닐 수 있습니다)
echo.
set /p PGPASSWORD="PostgreSQL 비밀번호: "

if "%PGPATH%"=="" (
    set PGPATH=C:\Program Files\PostgreSQL\18\bin
)

if not exist "%PGPATH%\psql.exe" (
    echo PostgreSQL이 기본 경로에 없습니다.
    echo 수동으로 pgAdmin을 사용하여 데이터베이스를 생성하세요.
    pause
    exit /b 1
)

echo.
echo [2/2] 데이터베이스 생성 중...
echo.

set PGPASSWORD=%PGPASSWORD%
"%PGPATH%\psql.exe" -U postgres -c "SELECT 1 FROM pg_database WHERE datname='fluxnote_db';" >nul 2>&1
if errorlevel 1 (
    echo 데이터베이스가 없습니다. 생성 중...
    "%PGPATH%\psql.exe" -U postgres -c "CREATE DATABASE fluxnote_db;"
    if errorlevel 1 (
        echo.
        echo 데이터베이스 생성 실패!
        echo 비밀번호가 올바른지 확인하세요.
        echo.
        echo 수동으로 생성하는 방법:
        echo   1. pgAdmin 4 실행
        echo   2. 서버 연결
        echo   3. Databases 우클릭 - Create - Database
        echo   4. 이름: fluxnote_db
        echo.
        pause
        exit /b 1
    )
    echo 데이터베이스가 생성되었습니다!
) else (
    echo 데이터베이스가 이미 존재합니다.
)

echo.
echo ====================================
echo 다음 단계
echo ====================================
echo.
echo server/.env 파일을 열고 DB_PASSWORD를 다음으로 설정하세요:
echo DB_PASSWORD=%PGPASSWORD%
echo.
echo 그 다음 서버를 재시작하세요.
echo.
pause

