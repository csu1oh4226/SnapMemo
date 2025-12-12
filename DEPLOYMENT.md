# 배포 가이드

## Frontend 배포 (Vercel)

### 1. Vercel 계정 생성 및 프로젝트 연결

```bash
# Vercel CLI 설치
npm i -g vercel

# 프로젝트 배포
vercel
```

또는 Vercel 웹사이트에서 GitHub 저장소를 연결하여 자동 배포 설정

### 2. 환경 변수 설정

Vercel 대시보드에서 환경 변수 추가:
- `REACT_APP_API_URL`: 백엔드 API URL (예: https://your-backend.onrender.com)

### 3. 빌드 설정

Vercel은 자동으로 CRA 프로젝트를 감지하여 빌드합니다.

---

## Backend 배포 (Render 또는 Railway)

### Render 배포

1. Render.com에 계정 생성
2. "New Web Service" 선택
3. GitHub 저장소 연결
4. 설정:
   - **Build Command**: `cd server && npm install`
   - **Start Command**: `cd server && npm start`
   - **Environment**: Node
5. 환경 변수 추가:
   - `PORT`: 5000 (또는 Render가 자동 할당)
   - `MONGODB_URI`: MongoDB Atlas 연결 문자열
   - `JWT_SECRET`: 강력한 비밀 키

### Railway 배포

1. Railway.app에 계정 생성
2. "New Project" → "Deploy from GitHub repo"
3. 저장소 선택 후 배포
4. 환경 변수 추가 (Settings → Variables)
   - `MONGODB_URI`
   - `JWT_SECRET`
   - `PORT` (선택사항)

### MongoDB Atlas 설정

1. MongoDB Atlas 계정 생성 (https://www.mongodb.com/cloud/atlas)
2. 클러스터 생성
3. Database Access에서 사용자 생성
4. Network Access에서 IP 주소 추가 (0.0.0.0/0로 모든 IP 허용 가능)
5. Connect → Connect your application에서 연결 문자열 복사
6. 연결 문자열을 `MONGODB_URI`에 설정

---

## 로컬 개발 환경 설정

### Frontend

1. `.env` 파일 생성:
```
REACT_APP_API_URL=http://localhost:5000
```

2. 의존성 설치 및 실행:
```bash
npm install
npm start
```

### Backend

1. `server/.env` 파일 생성:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/snapmemo
JWT_SECRET=your-secret-key-here
```

2. MongoDB 로컬 설치 또는 MongoDB Atlas 사용

3. 의존성 설치 및 실행:
```bash
cd server
npm install
npm start
```

---

## 보안 주의사항

- 프로덕션 환경에서는 반드시 강력한 `JWT_SECRET` 사용
- MongoDB Atlas의 경우 IP 화이트리스트 설정 권장
- 환경 변수는 절대 Git에 커밋하지 않기
- HTTPS 사용 권장

