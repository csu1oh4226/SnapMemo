# 빠른 시작 가이드

## 실행 순서

### 1단계: 의존성 설치

**프론트엔드 의존성 설치:**
```bash
npm install
```

**백엔드 의존성 설치:**
```bash
cd server
npm install
cd ..
```

### 2단계: 환경 변수 설정

**프론트엔드 `.env` 파일 생성 (선택사항):**
프로젝트 루트에 `.env` 파일을 생성하고 다음 내용 추가:
```
REACT_APP_API_URL=http://localhost:5000
```
*참고: 이 파일이 없어도 기본값(http://localhost:5000)으로 동작합니다.*

**백엔드 `server/.env` 파일 생성 (필수):**
`server` 폴더에 `.env` 파일을 생성하고 다음 내용 추가:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/snapmemo
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
```

### 3단계: MongoDB 설정

**옵션 A: 로컬 MongoDB 사용**
- MongoDB를 로컬에 설치하고 실행
- 기본 연결: `mongodb://localhost:27017/snapmemo`

**옵션 B: MongoDB Atlas 사용 (권장)**
1. https://www.mongodb.com/cloud/atlas 에서 무료 계정 생성
2. 클러스터 생성
3. Database Access에서 사용자 생성
4. Network Access에서 IP 추가 (0.0.0.0/0로 모든 IP 허용 가능)
5. Connect → Connect your application에서 연결 문자열 복사
6. `server/.env`의 `MONGODB_URI`에 연결 문자열 설정

### 4단계: 서버 실행

**터미널 1 - 백엔드 서버 실행:**
```bash
cd server
npm start
```
서버가 성공적으로 실행되면:
```
서버가 포트 5000에서 실행 중입니다.
MongoDB 연결 성공
```

**터미널 2 - 프론트엔드 서버 실행:**
```bash
npm start
```
브라우저가 자동으로 열리고 http://localhost:3000 에서 앱이 실행됩니다.

## 실행 확인

1. 브라우저에서 http://localhost:3000 접속
2. "회원가입" 클릭하여 계정 생성
3. 로그인 후 메모 작성 테스트

## 문제 해결

### MongoDB 연결 실패
- MongoDB가 실행 중인지 확인
- `MONGODB_URI` 환경 변수가 올바른지 확인
- MongoDB Atlas 사용 시 IP 화이트리스트 확인

### 포트 충돌
- 포트 3000 또는 5000이 이미 사용 중인 경우 다른 포트 사용
- 또는 해당 포트를 사용하는 프로세스 종료

### 의존성 설치 오류
- Node.js 버전 확인 (권장: v16 이상)
- `npm cache clean --force` 후 재시도

