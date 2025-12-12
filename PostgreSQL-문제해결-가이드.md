# PostgreSQL 연결 문제 해결 가이드

## 🔍 현재 상황

PostgreSQL이 설치되어 있고 실행 중이지만, 연결에 실패하고 있습니다.

## 🎯 해결 방법

### 1단계: 비밀번호 확인

PostgreSQL 설치 시 설정한 비밀번호를 확인하세요.

**확인 방법:**
1. pgAdmin 4 실행
2. 서버 연결 시도
3. 연결에 성공한 비밀번호를 사용

### 2단계: 환경 변수 수정

`server/.env` 파일을 열고 실제 비밀번호로 수정:

```
DB_HOST=localhost
DB_PORT=5432
DB_NAME=fluxnote_db
DB_USER=postgres
DB_PASSWORD=실제_비밀번호_입력
```

### 3단계: 데이터베이스 생성

**방법 A: pgAdmin 사용 (권장)**
1. pgAdmin 4 실행
2. 서버 연결
3. "Databases" 우클릭 → "Create" → "Database..."
4. Database name: `fluxnote_db`
5. "Save" 클릭

**방법 B: 스크립트 사용**
```powershell
fix-postgresql-password.bat
```

**방법 C: 명령줄**
```powershell
# psql 실행
cd "C:\Program Files\PostgreSQL\18\bin"
.\psql.exe -U postgres

# 비밀번호 입력 후
CREATE DATABASE fluxnote_db;
\q
```

### 4단계: 서버 재시작

```bash
cd server
npm start
```

## ✅ 확인 방법

서버 터미널에서 다음 메시지 확인:

```
✅ PostgreSQL 데이터베이스 연결 성공
📊 데이터베이스 테이블 동기화 완료
```

## 🆘 여전히 문제가 있으면

1. **비밀번호 확인**
   - pgAdmin에서 연결할 때 사용한 비밀번호
   - `server/.env`의 `DB_PASSWORD`와 일치하는지 확인

2. **데이터베이스 확인**
   - pgAdmin에서 `fluxnote_db` 데이터베이스가 있는지 확인
   - 없으면 생성

3. **서비스 확인**
   ```powershell
   Get-Service | Where-Object {$_.Name -like "*postgres*"}
   ```
   - Status가 "Running"인지 확인

4. **포트 확인**
   ```powershell
   netstat -ano | findstr :5432
   ```
   - 포트 5432가 사용 중인지 확인

## 💡 빠른 해결

1. `fix-postgresql-password.bat` 실행
2. 비밀번호 입력
3. 데이터베이스 자동 생성
4. `server/.env` 파일 수정
5. 서버 재시작

