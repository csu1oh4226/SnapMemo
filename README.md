# SnapMemo

회원 인증 기능이 포함된 반응형 메모 웹 애플리케이션

## 기술 스택

- **Frontend**: React (CRA), React Router
- **State 관리**: Context API
- **Styling**: Styled-components
- **Backend**: Node.js + Express
- **Auth**: JWT 기반 인증
- **Database**: MongoDB (Mongoose)

## 설치 및 실행

### Frontend

```bash
npm install
npm start
```

개발 서버는 http://localhost:3000 에서 실행됩니다.

### Backend

```bash
cd server
npm install
npm start
```

백엔드 서버는 http://localhost:5000 에서 실행됩니다.

## 환경 변수

### Frontend (.env)

```
REACT_APP_API_URL=http://localhost:5000
```

### Backend (server/.env) - 선택사항

**🎉 자동 설정 완료! 이제 MongoDB 설정 없이 바로 사용할 수 있습니다!**

서버를 시작하면 자동으로 MongoDB Memory Server가 시작됩니다. 별도 설정이 필요 없습니다!

영구 저장을 원하면 `server/.env` 파일을 생성하고:

```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/snapmemo  # 또는 MongoDB Atlas URI
JWT_SECRET=your-secret-key-here
```

자세한 내용은 [자동-MongoDB-설정-완료.md](./자동-MongoDB-설정-완료.md)를 참고하세요.

## 프로젝트 구조

```
SnapMemo/
├── public/                 # 정적 파일
├── src/
│   ├── components/         # 재사용 가능한 컴포넌트
│   │   └── PrivateRoute.js # 인증 보호 라우트
│   ├── context/            # Context API
│   │   └── AuthContext.js  # 인증 상태 관리
│   ├── pages/              # 페이지 컴포넌트
│   │   ├── Login.js        # 로그인 페이지
│   │   ├── Signup.js       # 회원가입 페이지
│   │   └── Memos.js        # 메모 목록 페이지
│   ├── utils/              # 유틸리티
│   │   └── api.js          # API 호출 함수
│   ├── App.js              # 메인 App 컴포넌트
│   └── index.js            # 진입점
└── server/                 # 백엔드 서버
    ├── models/             # MongoDB 모델
    ├── routes/             # API 라우트
    ├── middleware/         # 미들웨어
    └── server.js           # 서버 진입점
```

## 기능

- ✅ 회원가입 / 로그인 / 로그아웃
- ✅ JWT 기반 인증
- ✅ 메모 생성 / 수정 / 삭제
- ✅ 사용자별 메모 분리
- ✅ 반응형 UI (모바일 / 태블릿 / 데스크탑)
- ✅ 인증 보호 라우팅
- ✅ 로그인 상태 유지 (localStorage)

## API 엔드포인트

### 인증
- `POST /api/auth/signup` - 회원가입
- `POST /api/auth/login` - 로그인

### 메모
- `GET /api/memos` - 메모 목록 조회
- `POST /api/memos` - 메모 생성
- `PUT /api/memos/:id` - 메모 수정
- `DELETE /api/memos/:id` - 메모 삭제

## 배포

자세한 배포 가이드는 [DEPLOYMENT.md](./DEPLOYMENT.md)를 참고하세요.

