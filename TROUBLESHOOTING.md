# 문제 해결 가이드

## 회원가입 실패 문제

### 1. 백엔드 서버 확인
백엔드 서버가 실행 중인지 확인:
- 터미널에서 `cd server && npm start` 실행
- "서버가 포트 5000에서 실행 중입니다." 메시지 확인
- http://localhost:5000/api/health 접속하여 "OK" 응답 확인

### 2. MongoDB 연결 확인

#### 로컬 MongoDB 사용 시
```bash
# MongoDB 서비스가 실행 중인지 확인 (Windows)
net start MongoDB

# 또는 MongoDB를 수동으로 시작
mongod
```

#### MongoDB Atlas 사용 시
1. `server/.env` 파일 확인:
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/snapmemo
```

2. MongoDB Atlas에서:
   - Database Access에서 사용자 생성 확인
   - Network Access에서 IP 주소 추가 (0.0.0.0/0로 모든 IP 허용 가능)
   - 연결 문자열이 올바른지 확인

### 3. 환경 변수 확인
`server/.env` 파일이 존재하고 다음 내용이 포함되어 있는지 확인:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/snapmemo
JWT_SECRET=your-secret-key-here
```

### 4. 네트워크 오류
브라우저 개발자 도구(F12) → Network 탭에서:
- 회원가입 요청이 전송되는지 확인
- 응답 상태 코드 확인 (500, 404, CORS 오류 등)
- 에러 메시지 확인

### 5. CORS 오류
백엔드 서버의 `server.js`에서 CORS가 설정되어 있는지 확인:
```javascript
app.use(cors());
```

### 6. 일반적인 해결 방법

1. **서버 재시작**
   - 백엔드 서버 중지 후 재시작
   - 프론트엔드 서버 중지 후 재시작

2. **포트 충돌 확인**
   - 포트 5000이 다른 프로세스에서 사용 중인지 확인
   - 포트 3000이 다른 프로세스에서 사용 중인지 확인

3. **의존성 재설치**
   ```bash
   # 프론트엔드
   rm -rf node_modules package-lock.json
   npm install
   
   # 백엔드
   cd server
   rm -rf node_modules package-lock.json
   npm install
   ```

4. **브라우저 캐시 삭제**
   - 브라우저 개발자 도구 → Application → Clear storage

## 에러 메시지별 해결 방법

### "서버에 연결할 수 없습니다"
- 백엔드 서버가 실행 중인지 확인
- `REACT_APP_API_URL` 환경 변수 확인

### "데이터베이스 연결 오류입니다"
- MongoDB가 실행 중인지 확인
- `MONGODB_URI` 환경 변수 확인
- MongoDB Atlas 사용 시 연결 문자열 확인

### "이미 사용 중인 이메일입니다"
- 다른 이메일로 시도
- 또는 해당 이메일로 로그인 시도

### CORS 오류
- 백엔드 서버의 CORS 설정 확인
- 프론트엔드 URL이 CORS 허용 목록에 있는지 확인

