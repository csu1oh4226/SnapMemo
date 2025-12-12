# MongoDB Atlas 설정 - 스크린샷과 함께

## 📸 단계별 스크린샷 가이드

### 1단계: 회원가입 (1분)
1. 브라우저 열기
2. 주소창에 입력: `mongodb.com/cloud/atlas/register`
3. "Sign up with Google" 또는 이메일 입력
4. 이메일 인증 완료

### 2단계: 클러스터 생성 (2분)
1. 로그인 후 보이는 화면에서 **"Build a Database"** 큰 버튼 클릭
2. **"FREE"** 버튼 클릭 (왼쪽에 있음)
3. Cloud Provider: **AWS** 선택
4. Region: 드롭다운에서 **"Seoul (ap-northeast-2)"** 선택
5. Cluster Name: 그대로 두기
6. **"Create"** 버튼 클릭
7. 3분 정도 기다리기 (진행 표시줄 보임)

### 3단계: 사용자 생성 (1분)
1. 왼쪽 사이드바에서 **"Database Access"** 클릭
2. **"Add New Database User"** 버튼 클릭
3. Authentication Method: **"Password"** 선택
4. Username: `snapmemo` 입력
5. Password: **"Autogenerate Secure Password"** 클릭
6. **중요:** 나타난 비밀번호를 복사해서 메모장에 저장!
7. Database User Privileges: **"Atlas admin"** 선택
8. **"Add User"** 버튼 클릭

### 4단계: 네트워크 허용 (30초)
1. 왼쪽 사이드바에서 **"Network Access"** 클릭
2. **"Add IP Address"** 버튼 클릭
3. **"Allow Access from Anywhere"** 버튼 클릭
4. **"Confirm"** 버튼 클릭

### 5단계: 연결 문자열 복사 (30초)
1. 왼쪽 사이드바에서 **"Database"** 클릭
2. 클러스터 카드에서 **"Connect"** 버튼 클릭
3. **"Connect your application"** 선택
4. Driver: **"Node.js"** 선택
5. Version: **"5.5 or later"** 선택
6. 연결 문자열 복사 (예: `mongodb+srv://snapmemo:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority`)

### 6단계: .env 파일 설정 (1분)
1. `setup-mongodb-simple.bat` 파일 실행
2. 복사한 연결 문자열 붙여넣기
3. 엔터 키 누르기
4. 완료!

---

## 🎯 빠른 체크리스트

- [ ] MongoDB Atlas 계정 생성 완료
- [ ] 클러스터 생성 완료 (FREE 플랜)
- [ ] 데이터베이스 사용자 생성 완료 (비밀번호 복사!)
- [ ] Network Access 설정 완료 (0.0.0.0/0)
- [ ] 연결 문자열 복사 완료
- [ ] setup-mongodb-simple.bat 실행 완료
- [ ] 백엔드 서버 재시작 완료
- [ ] "MongoDB 연결 성공" 메시지 확인

---

## 💡 팁

- 비밀번호는 특수문자가 포함되어 있으므로 정확히 복사하세요
- 연결 문자열에서 `<password>`를 실제 비밀번호로 바꿔야 합니다
- setup-mongodb-simple.bat가 자동으로 `/snapmemo`를 추가해줍니다

---

## ❓ 자주 묻는 질문

**Q: 비밀번호를 잊어버렸어요**
A: Database Access 메뉴에서 사용자 옆 "..." 클릭 → Edit → 새 비밀번호 설정

**Q: 연결 문자열이 뭔가요?**
A: MongoDB에 접속하기 위한 주소입니다. 사용자 이름, 비밀번호, 서버 주소가 포함되어 있습니다.

**Q: 무료로 사용할 수 있나요?**
A: 네, M0 Sandbox 플랜은 무료입니다. (512MB 저장공간)

