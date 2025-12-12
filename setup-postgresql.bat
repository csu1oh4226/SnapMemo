@echo off
chcp 65001 >nul
echo ====================================
echo PostgreSQL 데이터베이스 설정 도우미
echo ====================================
echo.

echo [1/3] PostgreSQL 서비스 확인 중...
sc query postgresql-x64-16 >nul 2>&1
if errorlevel 1 (
    echo PostgreSQL 서비스를 찾을 수 없습니다.
    echo.
    echo PostgreSQL이 설치되어 있지 않습니다.
    echo.
    echo 설치 방법:
    echo   1. https://www.postgresql.org/download/windows/ 접속
    echo   2. PostgreSQL 설치 프로그램 다운로드 및 실행
    echo   3. 설치 시 비밀번호를 "postgresql"로 설정
    echo   4. 설치 완료 후 이 스크립트를 다시 실행하세요
    echo.
    pause
    exit /b 1
) else (
    echo PostgreSQL 서비스가 설치되어 있습니다.
)

echo.
echo [2/3] PostgreSQL 서비스 상태 확인 중...
sc query postgresql-x64-16 | findstr "RUNNING" >nul
if errorlevel 1 (
    echo PostgreSQL 서비스가 실행되지 않았습니다. 시작 중...
    net start postgresql-x64-16
    if errorlevel 1 (
        echo 서비스 시작 실패. 관리자 권한으로 실행하세요.
        pause
        exit /b 1
    )
    echo PostgreSQL 서비스가 시작되었습니다.
) else (
    echo PostgreSQL 서비스가 실행 중입니다.
)

echo.
echo [3/3] 데이터베이스 생성 중...
echo PostgreSQL 비밀번호를 입력하세요 (기본: postgresql)

set PGPASSWORD=postgresql
set PG_PATH=C:\Program Files\PostgreSQL\16\bin

if not exist "%PG_PATH%\psql.exe" (
    echo PostgreSQL이 기본 경로에 설치되지 않았습니다.
    echo 수동으로 데이터베이스를 생성하세요:
    echo   CREATE DATABASE fluxnote_db;
    echo.
    pause
    exit /b 1
)

"%PG_PATH%\psql.exe" -U postgres -c "SELECT 1 FROM pg_database WHERE datname='fluxnote_db'" | findstr "1" >nul
if errorlevel 1 (
    echo 데이터베이스가 없습니다. 생성 중...
    "%PG_PATH%\psql.exe" -U postgres -c "CREATE DATABASE fluxnote_db;"
    if errorlevel 1 (
        echo 데이터베이스 생성 실패.
        echo 비밀번호가 올바른지 확인하세요.
        pause
        exit /b 1
    )
    echo 데이터베이스가 생성되었습니다.
) else (
    echo 데이터베이스가 이미 존재합니다.
)

echo.
echo ====================================
echo 설정 완료!
echo ====================================
echo.
echo 다음 단계:
echo   1. server/.env 파일 확인
echo   2. 백엔드 서버 재시작
echo   3. 회원가입/로그인 테스트
echo.
pause

