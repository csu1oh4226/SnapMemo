# PostgreSQL 설치 및 설정 가이드

## 🚀 빠른 설치 (Windows)

### 방법 1: PostgreSQL 공식 설치 프로그램 (권장)

1. **PostgreSQL 다운로드**
   - https://www.postgresql.org/download/windows/ 접속
   - "Download the installer" 클릭
   - 최신 버전 다운로드 (예: PostgreSQL 16)

2. **설치 과정**
   - 설치 프로그램 실행
   - 설치 경로: 기본값 사용 (C:\Program Files\PostgreSQL\16)
   - **중요:** 비밀번호 설정 시 `postgresql` 입력 (또는 원하는 비밀번호)
   - 포트: 기본값 5432 사용
   - Locale: 기본값 사용

3. **설치 완료 후**
   - PostgreSQL 서비스가 자동으로 시작됩니다
   - pgAdmin 4가 함께 설치됩니다 (선택사항)

### 방법 2: Chocolatey 사용 (명령줄)

```powershell
# Chocolatey가 설치되어 있다면
choco install postgresql16
```

---

## 📝 데이터베이스 생성

### 방법 1: pgAdmin 사용 (GUI)

1. pgAdmin 4 실행
2. 서버 연결 (비밀번호: postgresql)
3. Databases 우클릭 → Create → Database
4. Database name: `fluxnote_db`
5. Create 클릭

### 방법 2: 명령줄 사용 (psql)

1. **psql 실행**
   ```powershell
   # PostgreSQL 설치 경로로 이동
   cd "C:\Program Files\PostgreSQL\16\bin"
   
   # psql 실행
   .\psql.exe -U postgres
   ```

2. **비밀번호 입력**
   - 비밀번호: `postgresql` (또는 설치 시 설정한 비밀번호)

3. **데이터베이스 생성**
   ```sql
   CREATE DATABASE fluxnote_db;
   \q
   ```

### 방법 3: SQL 스크립트 실행

`create-database.sql` 파일을 생성하고 실행:

```sql
CREATE DATABASE fluxnote_db;
```

---

## ✅ 설치 확인

### 서비스 상태 확인
```powershell
Get-Service | Where-Object {$_.Name -like "*postgres*"}
```

### 포트 확인
```powershell
netstat -ano | findstr :5432
```

### 연결 테스트
```powershell
cd "C:\Program Files\PostgreSQL\16\bin"
.\psql.exe -U postgres -d fluxnote_db
```

---

## 🔧 환경 변수 확인

`server/.env` 파일이 다음과 같이 설정되어 있는지 확인:

```
DB_HOST=localhost
DB_PORT=5432
DB_NAME=fluxnote_db
DB_USER=postgres
DB_PASSWORD=postgresql
```

**중요:** 설치 시 설정한 비밀번호와 일치해야 합니다!

---

## 🆘 문제 해결

### "서비스를 찾을 수 없습니다"
- PostgreSQL이 설치되지 않았습니다
- 설치 프로그램을 다시 실행하세요

### "비밀번호가 맞지 않습니다"
- `server/.env` 파일의 `DB_PASSWORD`를 설치 시 설정한 비밀번호로 변경
- 또는 PostgreSQL 비밀번호를 `postgresql`로 변경

### "데이터베이스가 존재하지 않습니다"
- 데이터베이스를 생성하세요: `CREATE DATABASE fluxnote_db;`

### "포트 5432가 사용 중입니다"
- 다른 PostgreSQL 인스턴스가 실행 중일 수 있습니다
- 또는 `server/.env`에서 `DB_PORT`를 다른 포트로 변경

---

## 💡 빠른 시작 스크립트

PostgreSQL 설치 후 다음 스크립트를 실행하세요:

```powershell
# 데이터베이스 생성 스크립트
$env:PGPASSWORD="postgresql"
& "C:\Program Files\PostgreSQL\16\bin\psql.exe" -U postgres -c "CREATE DATABASE fluxnote_db;"
```

---

## 📚 추가 리소스

- PostgreSQL 공식 문서: https://www.postgresql.org/docs/
- Windows 설치 가이드: https://www.postgresql.org/docs/current/install-windows.html

