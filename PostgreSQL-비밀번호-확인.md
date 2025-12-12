# PostgreSQL 비밀번호 확인 및 데이터베이스 생성

## 🔑 비밀번호 문제 해결

PostgreSQL 비밀번호가 `postgresql`이 아닌 것 같습니다.

## 해결 방법

### 방법 1: pgAdmin 사용 (가장 쉬움)

1. **pgAdmin 4 실행**
   - 시작 메뉴에서 "pgAdmin 4" 검색 및 실행

2. **서버 연결**
   - 왼쪽에서 "Servers" → "PostgreSQL 18" 확장
   - 비밀번호 입력 (설치 시 설정한 비밀번호)
   - 연결 성공

3. **데이터베이스 생성**
   - "Databases" 우클릭 → "Create" → "Database..."
   - Database name: `fluxnote_db`
   - "Save" 클릭

4. **비밀번호 확인**
   - pgAdmin에서 연결할 때 사용한 비밀번호를 확인
   - `server/.env` 파일의 `DB_PASSWORD`를 해당 비밀번호로 변경

### 방법 2: 비밀번호 재설정

1. **pgAdmin 실행**
2. 서버 연결
3. "Login/Group Roles" → "postgres" 우클릭 → "Properties"
4. "Definition" 탭에서 비밀번호 변경
5. 새 비밀번호를 `postgresql`로 설정
6. `server/.env` 파일도 확인

### 방법 3: 환경 변수 확인

`server/.env` 파일을 열고 실제 비밀번호로 수정:

```
DB_HOST=localhost
DB_PORT=5432
DB_NAME=fluxnote_db
DB_USER=postgres
DB_PASSWORD=실제_비밀번호_여기에_입력
```

## 📝 데이터베이스 생성 SQL

pgAdmin의 Query Tool에서 실행:

```sql
CREATE DATABASE fluxnote_db;
```

또는 psql에서:

```sql
-- psql 실행 (비밀번호 입력 필요)
psql -U postgres

-- 데이터베이스 생성
CREATE DATABASE fluxnote_db;

-- 종료
\q
```

## ✅ 확인 방법

데이터베이스가 생성되었는지 확인:

```sql
-- pgAdmin Query Tool에서
SELECT datname FROM pg_database WHERE datname = 'fluxnote_db';
```

결과가 나오면 성공!

