# PostgreSQL 빠른 시작 가이드

## ⚡ 5분 안에 설정하기

### 1단계: PostgreSQL 설치 (3분)

1. https://www.postgresql.org/download/windows/ 접속
2. "Download the installer" 클릭
3. 설치 프로그램 실행
4. **중요:** 비밀번호를 `postgresql`로 설정
5. 포트: 5432 (기본값)
6. 설치 완료

### 2단계: 데이터베이스 생성 (1분)

**옵션 A: 스크립트 사용 (가장 쉬움)**
```powershell
# setup-postgresql.bat 파일 실행
setup-postgresql.bat
```

**옵션 B: 수동 생성**
1. pgAdmin 4 실행
2. 서버 연결 (비밀번호: postgresql)
3. Databases 우클릭 → Create → Database
4. 이름: `fluxnote_db`
5. Create 클릭

**옵션 C: 명령줄**
```powershell
cd "C:\Program Files\PostgreSQL\16\bin"
.\psql.exe -U postgres
# 비밀번호 입력: postgresql
CREATE DATABASE fluxnote_db;
\q
```

### 3단계: 환경 변수 확인 (30초)

`server/.env` 파일 확인:
```
DB_HOST=localhost
DB_PORT=5432
DB_NAME=fluxnote_db
DB_USER=postgres
DB_PASSWORD=postgresql
```

### 4단계: 서버 재시작 (30초)

```bash
cd server
npm start
```

서버가 시작되면:
```
✅ PostgreSQL 데이터베이스 연결 성공
📊 데이터베이스 테이블 동기화 완료
```

---

## ✅ 확인 방법

### PostgreSQL 서비스 확인
```powershell
Get-Service | Where-Object {$_.Name -like "*postgres*"}
```

### 데이터베이스 연결 테스트
```powershell
cd "C:\Program Files\PostgreSQL\16\bin"
.\psql.exe -U postgres -d fluxnote_db
```

### 서버 로그 확인
서버 터미널에서 다음 메시지 확인:
- ✅ `PostgreSQL 데이터베이스 연결 성공`
- ✅ `데이터베이스 테이블 동기화 완료`

---

## 🆘 문제 해결

### "PostgreSQL 서비스를 찾을 수 없습니다"
→ PostgreSQL이 설치되지 않았습니다. 설치하세요.

### "비밀번호가 맞지 않습니다"
→ `server/.env`의 `DB_PASSWORD`를 설치 시 설정한 비밀번호로 변경

### "데이터베이스가 존재하지 않습니다"
→ 데이터베이스를 생성하세요: `CREATE DATABASE fluxnote_db;`

### "포트 5432가 사용 중입니다"
→ 다른 PostgreSQL 인스턴스가 실행 중이거나 포트를 변경하세요

---

## 💡 팁

- **비밀번호 기억하기:** 설치 시 설정한 비밀번호를 `server/.env`에 정확히 입력
- **서비스 자동 시작:** PostgreSQL 서비스가 자동으로 시작되도록 설정 권장
- **pgAdmin 사용:** GUI로 데이터베이스를 관리하려면 pgAdmin 4 사용

---

**설정이 완료되면 서버를 재시작하고 회원가입/로그인을 테스트하세요!**

