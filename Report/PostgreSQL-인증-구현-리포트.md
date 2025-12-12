# PostgreSQL 인증 기능 구현 리포트

## 📋 개요

PostgreSQL 데이터베이스를 사용하여 회원가입, 로그인, 로그아웃 기능을 구현했습니다.

---

## ✅ 구현된 기능

### 1. 회원가입 (Signup)
- 이메일과 비밀번호 입력
- 비밀번호 해시 처리 (bcrypt)
- 이메일 중복 확인
- JWT 토큰 자동 발급 및 로그인 상태로 전환

### 2. 로그인 (Login)
- 이메일과 비밀번호 인증
- JWT 토큰 발급
- 로그인 상태 유지 (localStorage)

### 3. 로그아웃 (Logout)
- 토큰 및 사용자 정보 삭제
- 로그인 페이지로 리다이렉트

### 4. 인증 보호 라우팅
- 로그인하지 않은 사용자는 메모 페이지 접근 불가
- 자동으로 로그인 페이지로 리다이렉트

### 5. 사용자별 메모 분리
- 각 사용자는 자신의 메모만 조회/수정/삭제 가능
- 다른 사용자의 메모 접근 시 권한 오류 반환

---

## 🗄️ 데이터베이스 설정

### PostgreSQL 연결 정보

```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=fluxnote_db
DB_USER=postgres
DB_PASSWORD=postgresql
```

### 추가 필수 환경 변수

`server/.env` 파일에 다음 변수도 추가해야 합니다:

```env
JWT_SECRET=your-secret-key-here-change-in-production
PORT=5000
NODE_ENV=development
```

**중요:** `JWT_SECRET`은 반드시 설정해야 합니다. 프로덕션 환경에서는 강력한 랜덤 문자열을 사용하세요.

---

## 📁 데이터베이스 스키마

### Users 테이블

```sql
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

**필드 설명:**
- `id`: 사용자 고유 ID (자동 증가)
- `email`: 이메일 주소 (유니크, 이메일 형식 검증)
- `password`: 해시된 비밀번호 (bcrypt, 최소 6자)
- `created_at`: 생성 시간
- `updated_at`: 수정 시간

### Memos 테이블

```sql
CREATE TABLE memos (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  content TEXT NOT NULL,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

**필드 설명:**
- `id`: 메모 고유 ID (자동 증가)
- `title`: 메모 제목
- `content`: 메모 내용
- `user_id`: 사용자 ID (외래 키)
- `created_at`: 생성 시간
- `updated_at`: 수정 시간

**관계:**
- `users` 1:N `memos` (한 사용자는 여러 메모를 가질 수 있음)
- `user_id`는 `users.id`를 참조하며, 사용자 삭제 시 메모도 함께 삭제됨 (CASCADE)

---

## 🔧 구현 세부사항

### 백엔드

#### 1. User 모델 (`server/models/User.js`)

**주요 기능:**
- Sequelize 모델 정의
- 이메일 유니크 제약조건
- 비밀번호 자동 해시 (beforeCreate, beforeUpdate 훅)
- `comparePassword` 메서드로 비밀번호 검증

**코드 예시:**
```javascript
User.prototype.comparePassword = async function(candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};
```

#### 2. Memo 모델 (`server/models/Memo.js`)

**주요 기능:**
- Sequelize 모델 정의
- User 모델과의 관계 설정 (belongsTo, hasMany)
- 외래 키 제약조건

#### 3. 인증 미들웨어 (`server/middleware/auth.js`)

**기능:**
- JWT 토큰 검증
- Authorization 헤더에서 토큰 추출
- 사용자 정보를 `req.user`에 추가
- 토큰이 없거나 유효하지 않으면 401 에러 반환

**사용 예시:**
```javascript
router.get('/', auth, async (req, res) => {
  // req.user.id로 현재 로그인한 사용자 ID 접근
});
```

#### 4. 인증 라우트 (`server/routes/auth.js`)

**엔드포인트:**

**POST `/api/auth/signup`**
- 요청: `{ email: string, password: string }`
- 응답: `{ token: string, user: { id: number, email: string } }`
- 에러 처리:
  - 이메일 중복: 400
  - 비밀번호 길이 부족: 400
  - 데이터베이스 연결 오류: 503

**POST `/api/auth/login`**
- 요청: `{ email: string, password: string }`
- 응답: `{ token: string, user: { id: number, email: string } }`
- 에러 처리:
  - 사용자 없음: 401
  - 비밀번호 불일치: 401
  - 데이터베이스 연결 오류: 503

#### 5. 메모 라우트 (`server/routes/memos.js`)

**변경사항:**
- 모든 엔드포인트에 `auth` 미들웨어 추가
- 사용자별 메모 필터링 (`where: { userId: req.user.id }`)
- 메모 수정/삭제 시 소유자 확인

**엔드포인트:**
- `GET /api/memos` - 사용자의 메모 목록 조회
- `POST /api/memos` - 새 메모 생성
- `PUT /api/memos/:id` - 메모 수정 (소유자만)
- `DELETE /api/memos/:id` - 메모 삭제 (소유자만)

### 프론트엔드

#### 1. AuthContext (`src/context/AuthContext.js`)

**기능:**
- 전역 인증 상태 관리
- localStorage에 토큰 및 사용자 정보 저장
- `signup`, `login`, `logout` 함수 제공
- 페이지 새로고침 시 로그인 상태 유지

**사용 예시:**
```javascript
const { user, login, logout } = useAuth();
```

#### 2. PrivateRoute (`src/components/PrivateRoute.js`)

**기능:**
- 인증되지 않은 사용자 차단
- 로그인 페이지로 자동 리다이렉트
- 로딩 상태 처리

#### 3. Login 페이지 (`src/pages/Login.js`)

**기능:**
- 이메일/비밀번호 입력 폼
- 로그인 처리 및 에러 표시
- 회원가입 페이지 링크

#### 4. Signup 페이지 (`src/pages/Signup.js`)

**기능:**
- 이메일/비밀번호/비밀번호 확인 입력 폼
- 비밀번호 일치 검증
- 회원가입 처리 및 에러 표시
- 로그인 페이지 링크

#### 5. Memos 페이지 (`src/pages/Memos.js`)

**변경사항:**
- 사용자 이메일 표시
- 로그아웃 버튼 추가
- `useAuth` 훅 사용

#### 6. API 클라이언트 (`src/utils/api.js`)

**기능:**
- JWT 토큰 자동 추가 (요청 인터셉터)
- 401 에러 시 자동 로그아웃 및 리다이렉트
- `signup`, `login` 함수 제공

---

## 🔐 보안 기능

### 1. 비밀번호 해시
- bcrypt를 사용한 비밀번호 해시
- Salt rounds: 10
- 평문 비밀번호는 데이터베이스에 저장되지 않음

### 2. JWT 토큰
- 토큰 만료 시간: 7일
- Authorization 헤더를 통한 전송
- 토큰 검증 실패 시 401 에러

### 3. 사용자별 데이터 분리
- 각 사용자는 자신의 메모만 접근 가능
- 다른 사용자의 메모 수정/삭제 시도 시 403 에러

### 4. 입력 검증
- 이메일 형식 검증
- 비밀번호 최소 길이 검증 (6자)
- Sequelize 유효성 검사

---

## 📊 API 엔드포인트 요약

| 메서드 | 엔드포인트 | 인증 필요 | 설명 |
|--------|-----------|----------|------|
| POST | `/api/auth/signup` | ❌ | 회원가입 |
| POST | `/api/auth/login` | ❌ | 로그인 |
| GET | `/api/memos` | ✅ | 메모 목록 조회 |
| POST | `/api/memos` | ✅ | 메모 생성 |
| PUT | `/api/memos/:id` | ✅ | 메모 수정 |
| DELETE | `/api/memos/:id` | ✅ | 메모 삭제 |

---

## 🚀 사용 방법

### 1. 환경 변수 설정

`server/.env` 파일 생성 및 설정:

```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=fluxnote_db
DB_USER=postgres
DB_PASSWORD=postgresql
JWT_SECRET=your-secret-key-here-change-in-production
PORT=5000
NODE_ENV=development
```

### 2. 데이터베이스 생성

PostgreSQL에서 데이터베이스 생성:

```sql
CREATE DATABASE fluxnote_db;
```

### 3. 서버 실행

```bash
cd server
npm install
node server.js
```

서버가 시작되면 Sequelize가 자동으로 테이블을 생성합니다 (`sequelize.sync({ alter: true })`).

### 4. 프론트엔드 실행

```bash
npm install
npm start
```

### 5. 사용 흐름

1. **회원가입**
   - http://localhost:3000/signup 접속
   - 이메일과 비밀번호 입력
   - 회원가입 완료 시 자동 로그인

2. **로그인**
   - http://localhost:3000/login 접속
   - 이메일과 비밀번호 입력
   - 로그인 완료 시 메모 페이지로 이동

3. **메모 관리**
   - 로그인 후 메모 작성/수정/삭제 가능
   - 자신의 메모만 표시됨

4. **로그아웃**
   - 메모 페이지의 "로그아웃" 버튼 클릭
   - 로그인 페이지로 리다이렉트

---

## 🔄 인증 흐름

### 회원가입 흐름

```
1. 사용자가 이메일/비밀번호 입력
2. 프론트엔드: POST /api/auth/signup
3. 백엔드: 이메일 중복 확인
4. 백엔드: 비밀번호 해시 처리
5. 백엔드: 사용자 생성
6. 백엔드: JWT 토큰 생성
7. 프론트엔드: 토큰을 localStorage에 저장
8. 프론트엔드: 메모 페이지로 리다이렉트
```

### 로그인 흐름

```
1. 사용자가 이메일/비밀번호 입력
2. 프론트엔드: POST /api/auth/login
3. 백엔드: 사용자 조회
4. 백엔드: 비밀번호 검증
5. 백엔드: JWT 토큰 생성
6. 프론트엔드: 토큰을 localStorage에 저장
7. 프론트엔드: 메모 페이지로 리다이렉트
```

### 메모 조회 흐름

```
1. 프론트엔드: GET /api/memos (Authorization 헤더에 토큰 포함)
2. 백엔드: auth 미들웨어에서 토큰 검증
3. 백엔드: req.user에 사용자 정보 추가
4. 백엔드: WHERE userId = req.user.id로 메모 필터링
5. 백엔드: 사용자의 메모만 반환
```

---

## ⚠️ 주의사항

### 1. JWT_SECRET 설정
- 반드시 `server/.env`에 `JWT_SECRET`을 설정해야 합니다
- 프로덕션 환경에서는 강력한 랜덤 문자열을 사용하세요
- 예: `openssl rand -base64 32`

### 2. PostgreSQL 실행
- PostgreSQL 서비스가 실행 중이어야 합니다
- 데이터베이스 `fluxnote_db`가 생성되어 있어야 합니다

### 3. 데이터베이스 연결
- 서버 시작 시 데이터베이스 연결을 확인합니다
- 연결 실패 시 경고 메시지가 표시되지만 서버는 계속 실행됩니다
- API 호출 시 데이터베이스 오류가 발생할 수 있습니다

### 4. 테이블 동기화
- 개발 환경에서는 `sequelize.sync({ alter: true })`로 자동 동기화됩니다
- 프로덕션 환경에서는 마이그레이션을 사용하는 것이 좋습니다

---

## 📝 변경된 파일 목록

### 백엔드
- ✅ `server/models/User.js` - User 모델 (이미 존재)
- ✅ `server/models/Memo.js` - User 관계 추가
- ✅ `server/middleware/auth.js` - 인증 미들웨어 (이미 존재)
- ✅ `server/routes/auth.js` - 인증 라우트 (이미 존재)
- ✅ `server/routes/memos.js` - 인증 미들웨어 추가
- ✅ `server/server.js` - auth 라우트 추가

### 프론트엔드
- ✅ `src/App.js` - AuthProvider 및 인증 라우팅 추가
- ✅ `src/context/AuthContext.js` - 인증 Context (이미 존재)
- ✅ `src/components/PrivateRoute.js` - 인증 보호 라우트 (이미 존재)
- ✅ `src/pages/Login.js` - 로그인 페이지 (이미 존재)
- ✅ `src/pages/Signup.js` - 회원가입 페이지 (이미 존재)
- ✅ `src/pages/Memos.js` - 로그아웃 기능 추가
- ✅ `src/utils/api.js` - JWT 토큰 인터셉터 및 인증 함수 추가

---

## ✅ 완료 내역

- ✅ PostgreSQL 데이터베이스 설정
- ✅ User 모델 구현
- ✅ Memo 모델에 User 관계 추가
- ✅ 회원가입 API 구현
- ✅ 로그인 API 구현
- ✅ JWT 토큰 인증 구현
- ✅ 인증 미들웨어 구현
- ✅ 메모 API에 인증 적용
- ✅ 사용자별 메모 분리
- ✅ 프론트엔드 인증 Context 구현
- ✅ 로그인/회원가입 페이지 구현
- ✅ 인증 보호 라우팅 구현
- ✅ 로그아웃 기능 구현

---

## 🔍 테스트 방법

### 1. 회원가입 테스트
```bash
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

### 2. 로그인 테스트
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

### 3. 메모 조회 테스트 (토큰 필요)
```bash
curl -X GET http://localhost:5000/api/memos \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

---

**작성일:** 2024년 12월 12일  
**버전:** 4.0.0  
**상태:** 완료

