# MongoDB 간단 설정 가이드 (5분 완성)

## 🚀 가장 쉬운 방법: MongoDB Atlas (무료)

### 1단계: 계정 만들기 (1분)
1. 브라우저에서 https://www.mongodb.com/cloud/atlas/register 접속
2. "Sign up with Google" 또는 이메일로 가입
3. 이메일 인증 완료

### 2단계: 클러스터 만들기 (2분)
1. 로그인 후 "Build a Database" 클릭
2. **"FREE"** 버튼 클릭 (M0 Sandbox)
3. Cloud Provider: **AWS** 선택
4. Region: **Seoul (ap-northeast-2)** 또는 가장 가까운 지역 선택
5. Cluster Name: 그대로 두기 (Cluster0)
6. **"Create"** 버튼 클릭
7. 약 3분 정도 기다리기 (클러스터 생성 중)

### 3단계: 사용자 만들기 (1분)
1. 왼쪽 메뉴에서 **"Database Access"** 클릭
2. **"Add New Database User"** 버튼 클릭
3. Authentication Method: **Password** 선택
4. Username: 원하는 이름 입력 (예: `snapmemo`)
5. Password: **"Autogenerate Secure Password"** 클릭 → 복사해두기!
6. Database User Privileges: **"Atlas admin"** 선택
7. **"Add User"** 버튼 클릭

### 4단계: 네트워크 접근 허용 (30초)
1. 왼쪽 메뉴에서 **"Network Access"** 클릭
2. **"Add IP Address"** 버튼 클릭
3. **"Allow Access from Anywhere"** 버튼 클릭 (0.0.0.0/0)
4. **"Confirm"** 버튼 클릭

### 5단계: 연결 문자열 복사 (30초)
1. 왼쪽 메뉴에서 **"Database"** 클릭
2. **"Connect"** 버튼 클릭
3. **"Connect your application"** 선택
4. Driver: **Node.js**, Version: **5.5 or later** 선택
5. 연결 문자열 복사 (예: `mongodb+srv://snapmemo:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority`)

### 6단계: .env 파일에 설정 (30초)
1. `server` 폴더로 이동
2. `.env` 파일 열기 (메모장으로)
3. 연결 문자열에서 `<password>`를 3단계에서 복사한 비밀번호로 변경
4. 연결 문자열 끝에 `/snapmemo` 추가

**예시:**
```
PORT=5000
MONGODB_URI=mongodb+srv://snapmemo:복사한비밀번호@cluster0.xxxxx.mongodb.net/snapmemo?retryWrites=true&w=majority
JWT_SECRET=snapmemo-secret-key-2024-change-in-production
```

### 7단계: 서버 재시작
백엔드 서버를 재시작하세요!

---

## ✅ 완료 확인

서버를 시작하면 터미널에 다음 메시지가 표시됩니다:
```
MongoDB 연결 성공
```

이제 회원가입이 정상 작동합니다!

---

## 🆘 문제 해결

### "MongoDB 연결 실패"가 나오면:
1. 비밀번호가 올바른지 확인 (특수문자 주의)
2. 연결 문자열에 `/snapmemo`가 포함되어 있는지 확인
3. Network Access에서 IP가 허용되었는지 확인
4. 클러스터가 완전히 생성되었는지 확인 (3분 정도 소요)

### 비밀번호를 잊어버렸다면:
1. Database Access 메뉴로 이동
2. 사용자 옆 "..." 클릭 → "Edit" → 새 비밀번호 설정

