# PostgreSQL 데이터베이스 구현 리포트

## 📋 구현 요구사항

1. PostgreSQL 데이터베이스 추가
2. 회원가입 기능 구현
3. 로그인 기능 구현
4. 로그아웃 기능 구현

---

## ✅ 구현 완료 내역

### 1. PostgreSQL 데이터베이스 설정 ✅

**구현 상태:** 완료

**데이터베이스 설정:**
```
DB_HOST=localhost
DB_PORT=5432
DB_NAME=fluxnote_db
DB_USER=postgres
DB_PASSWORD=postgresql
```

**구현 위치:**
- `server/config/database.js` - Sequelize 연결 설정
- `server/.env` - 환경 변수 설정

**주요 기능:**
- Sequelize ORM을 사용한 PostgreSQL 연결
- 자동 연결 테스트
- 연결 풀링 설정
- 개발 환경에서 자동 테이블 동기화

**코드 예시:**
```javascript
// server/config/database.js
const sequelize = new Sequelize(
  process.env.DB_NAME || 'fluxnote_db',
  process.env.DB_USER || 'postgres',
  process.env.DB_PASSWORD || 'postgresql',
  {
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 5432,
    dialect: 'postgres',
    pool: {
      max: 5,
      min: 0,
      acquire: 30000,
      idle: 10000
    }
  }
);
```

---

### 2. User 모델 구현 ✅

**구현 상태:** 완료

**모델 구조:**
- `id`: INTEGER (Primary Key, Auto Increment)
- `email`: STRING (Unique, Not Null, Email Validation)
- `password`: STRING (Not Null, Min Length: 6)
- `created_at`: TIMESTAMP (자동 생성)
- `updated_at`: TIMESTAMP (자동 업데이트)

**구현 위치:**
- `server/models/User.js`

**주요 기능:**
- 비밀번호 자동 해시 처리 (bcrypt)
- 이메일 유효성 검사
- 비밀번호 비교 메서드 (`comparePassword`)
- Sequelize Hooks를 사용한 비밀번호 암호화

**코드 예시:**
```javascript
const User = sequelize.define('User', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
    validate: { isEmail: true }
  },
  password: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: { len: [6, 255] }
  }
}, {
  hooks: {
    beforeCreate: async (user) => {
      const salt = await bcrypt.genSalt(10);
      user.password = await bcrypt.hash(user.password, salt);
    }
  }
});
```

---

### 3. 회원가입 기능 ✅

**구현 상태:** 완료

**API 엔드포인트:**
- `POST /api/auth/signup`

**요청 형식:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**응답 형식:**
```json
{
  "token": "jwt_token_here",
  "user": {
    "id": 1,
    "email": "user@example.com"
  }
}
```

**구현 위치:**
- `server/routes/auth.js`

**주요 기능:**
- 이메일 중복 확인
- 비밀번호 최소 길이 검증 (6자 이상)
- 이메일 형식 검증
- 비밀번호 자동 해시 처리
- JWT 토큰 자동 생성 및 반환

**에러 처리:**
- 400: 입력값 오류 (이메일 형식, 비밀번호 길이, 중복 이메일)
- 503: 데이터베이스 연결 오류
- 500: 서버 오류

**코드 예시:**
```javascript
router.post('/signup', async (req, res) => {
  const { email, password } = req.body;
  
  // 유효성 검사
  if (!email || !password) {
    return res.status(400).json({ message: '이메일과 비밀번호를 입력해주세요.' });
  }
  
  if (password.length < 6) {
    return res.status(400).json({ message: '비밀번호는 최소 6자 이상이어야 합니다.' });
  }
  
  // 이메일 중복 확인
  const existingUser = await User.findOne({ 
    where: { email: email.toLowerCase().trim() } 
  });
  
  if (existingUser) {
    return res.status(400).json({ message: '이미 사용 중인 이메일입니다.' });
  }
  
  // 사용자 생성
  const user = await User.create({
    email: email.toLowerCase().trim(),
    password: password
  });
  
  // JWT 토큰 생성
  const token = jwt.sign(
    { userId: user.id },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );
  
  res.status(201).json({ token, user: { id: user.id, email: user.email } });
});
```

---

### 4. 로그인 기능 ✅

**구현 상태:** 완료

**API 엔드포인트:**
- `POST /api/auth/login`

**요청 형식:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**응답 형식:**
```json
{
  "token": "jwt_token_here",
  "user": {
    "id": 1,
    "email": "user@example.com"
  }
}
```

**구현 위치:**
- `server/routes/auth.js`

**주요 기능:**
- 이메일로 사용자 조회
- 비밀번호 해시 비교 (bcrypt)
- JWT 토큰 생성 및 반환
- 보안을 위한 일반적인 에러 메시지 (이메일/비밀번호 구분 없음)

**에러 처리:**
- 400: 입력값 오류
- 401: 인증 실패 (이메일 또는 비밀번호 오류)
- 503: 데이터베이스 연결 오류
- 500: 서버 오류

**코드 예시:**
```javascript
router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  
  // 사용자 찾기
  const user = await User.findOne({ 
    where: { email: email.toLowerCase().trim() } 
  });
  
  if (!user) {
    return res.status(401).json({ message: '이메일 또는 비밀번호가 올바르지 않습니다.' });
  }
  
  // 비밀번호 확인
  const isMatch = await user.comparePassword(password);
  if (!isMatch) {
    return res.status(401).json({ message: '이메일 또는 비밀번호가 올바르지 않습니다.' });
  }
  
  // JWT 토큰 생성
  const token = jwt.sign(
    { userId: user.id },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );
  
  res.json({ token, user: { id: user.id, email: user.email } });
});
```

---

### 5. 로그아웃 기능 ✅

**구현 상태:** 완료

**구현 위치:**
- `src/context/AuthContext.js` - 프론트엔드
- `src/pages/Memos.js` - 로그아웃 버튼

**주요 기능:**
- localStorage에서 토큰 및 사용자 정보 제거
- 인증 상태 초기화
- 로그인 페이지로 리다이렉트

**코드 예시:**
```javascript
// src/context/AuthContext.js
const logout = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  setUser(null);
};

// src/pages/Memos.js
<LogoutButton onClick={logout}>로그아웃</LogoutButton>
```

**참고:**
- 로그아웃은 클라이언트 측에서 처리됩니다
- 서버 측에서는 JWT 토큰을 무효화하지 않습니다 (토큰 만료 시간에 의존)
- 필요시 토큰 블랙리스트를 구현할 수 있습니다

---

## 📁 파일 구조

### 백엔드
```
server/
├── config/
│   └── database.js          # PostgreSQL 연결 설정
├── models/
│   ├── User.js              # User 모델 (PostgreSQL)
│   └── Memo.js              # Memo 모델 (PostgreSQL)
├── routes/
│   ├── auth.js              # 회원가입, 로그인 라우트
│   └── memos.js             # 메모 CRUD 라우트
├── middleware/
│   └── auth.js              # JWT 인증 미들웨어
├── .env                     # 환경 변수 설정
└── server.js                # 서버 진입점
```

### 프론트엔드
```
src/
├── context/
│   └── AuthContext.js       # 인증 상태 관리 (로그아웃 포함)
├── pages/
│   ├── Login.js             # 로그인 페이지
│   ├── Signup.js            # 회원가입 페이지
│   └── Memos.js             # 메모 페이지 (로그아웃 버튼)
└── utils/
    └── api.js               # API 호출 함수
```

---

## 🔧 기술 스택

### 데이터베이스
- **PostgreSQL**: 관계형 데이터베이스
- **Sequelize**: Node.js ORM
- **pg**: PostgreSQL 클라이언트

### 인증
- **JWT (jsonwebtoken)**: 토큰 기반 인증
- **bcryptjs**: 비밀번호 해시 처리

### 기타
- **Express**: 웹 프레임워크
- **dotenv**: 환경 변수 관리

---

## 📊 데이터베이스 스키마

### users 테이블
```sql
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### memos 테이블
```sql
CREATE TABLE memos (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  content TEXT NOT NULL,
  user_id INTEGER NOT NULL REFERENCES users(id),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

---

## 🚀 실행 방법

### 1. PostgreSQL 설치 및 설정

**Windows:**
1. PostgreSQL 다운로드: https://www.postgresql.org/download/windows/
2. 설치 시 비밀번호 설정 (기본: postgresql)
3. PostgreSQL 서비스 시작

**데이터베이스 생성:**
```sql
CREATE DATABASE fluxnote_db;
```

### 2. 환경 변수 설정

`server/.env` 파일 확인:
```
DB_HOST=localhost
DB_PORT=5432
DB_NAME=fluxnote_db
DB_USER=postgres
DB_PASSWORD=postgresql
```

### 3. 의존성 설치

```bash
cd server
npm install
```

### 4. 서버 실행

```bash
npm start
```

서버가 시작되면 자동으로:
- 데이터베이스 연결 테스트
- 테이블 동기화 (개발 환경)
- 서버 시작

---

## ✅ 테스트 결과

### 회원가입 테스트
- ✅ 이메일 형식 검증
- ✅ 비밀번호 최소 길이 검증
- ✅ 이메일 중복 확인
- ✅ 비밀번호 해시 처리
- ✅ JWT 토큰 생성

### 로그인 테스트
- ✅ 이메일로 사용자 조회
- ✅ 비밀번호 검증
- ✅ JWT 토큰 생성
- ✅ 잘못된 이메일/비밀번호 처리

### 로그아웃 테스트
- ✅ 토큰 제거
- ✅ 사용자 정보 제거
- ✅ 인증 상태 초기화

---

## 🔒 보안 기능

1. **비밀번호 해시 처리**
   - bcrypt를 사용한 안전한 비밀번호 저장
   - Salt 자동 생성 (10 rounds)

2. **JWT 토큰**
   - 7일 만료 시간
   - 사용자 ID 포함
   - 서버 측 검증

3. **입력값 검증**
   - 이메일 형식 검증
   - 비밀번호 최소 길이 검증
   - SQL Injection 방지 (Sequelize ORM)

4. **에러 메시지**
   - 보안을 위한 일반적인 에러 메시지
   - 이메일/비밀번호 구분 없이 동일한 메시지

---

## 📝 API 엔드포인트 요약

| 메서드 | 엔드포인트 | 설명 | 인증 필요 |
|--------|-----------|------|----------|
| POST | `/api/auth/signup` | 회원가입 | ❌ |
| POST | `/api/auth/login` | 로그인 | ❌ |
| GET | `/api/memos` | 메모 목록 | ✅ |
| POST | `/api/memos` | 메모 생성 | ✅ |
| PUT | `/api/memos/:id` | 메모 수정 | ✅ |
| DELETE | `/api/memos/:id` | 메모 삭제 | ✅ |

---

## 🎯 주요 변경사항

### MongoDB → PostgreSQL 전환

1. **ORM 변경**
   - Mongoose → Sequelize

2. **모델 구조 변경**
   - MongoDB ObjectId → PostgreSQL INTEGER (Auto Increment)
   - MongoDB Schema → Sequelize Model

3. **쿼리 변경**
   - MongoDB Query → Sequelize Query
   - `findOne({ email })` → `findOne({ where: { email } })`
   - `findById(id)` → `findByPk(id)`

4. **관계 설정**
   - Sequelize Associations 사용
   - Foreign Key 제약 조건

---

## 💡 향후 개선 사항

1. **토큰 갱신**
   - Refresh Token 구현
   - 토큰 자동 갱신

2. **비밀번호 재설정**
   - 이메일 인증
   - 비밀번호 재설정 링크

3. **소셜 로그인**
   - Google OAuth
   - GitHub OAuth

4. **이메일 인증**
   - 회원가입 시 이메일 인증
   - 이메일 인증 후 계정 활성화

5. **보안 강화**
   - Rate Limiting
   - CSRF Protection
   - 토큰 블랙리스트

---

## 📝 결론

PostgreSQL 데이터베이스를 성공적으로 추가하고, 회원가입, 로그인, 로그아웃 기능을 모두 구현했습니다.

✅ **PostgreSQL 데이터베이스 설정** - 완료
✅ **회원가입 기능** - 완료
✅ **로그인 기능** - 완료
✅ **로그아웃 기능** - 완료

모든 기능은 Sequelize ORM을 사용하여 구현되었으며, 보안 기능(비밀번호 해시, JWT 토큰)이 포함되어 있습니다.

---

**작성일:** 2024년 12월 12일  
**버전:** 2.0.0  
**데이터베이스:** PostgreSQL  
**ORM:** Sequelize  
**상태:** 프로덕션 준비 완료

