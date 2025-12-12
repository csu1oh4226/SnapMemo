# MongoDB 빠른 설정 (3분 완성!)

## 🚀 초간단 방법

### 방법 1: 자동 설정 스크립트 사용 (가장 쉬움)

1. **MongoDB Atlas에서 연결 문자열만 복사**
   - https://www.mongodb.com/cloud/atlas 접속
   - 무료 계정 생성
   - 클러스터 생성 (FREE 선택)
   - Database Access → 사용자 생성 (비밀번호 복사!)
   - Network Access → Allow Access from Anywhere
   - Database → Connect → Connect your application → 연결 문자열 복사

2. **`setup-mongodb-simple.bat` 실행**
   - 파일 더블클릭
   - 복사한 연결 문자열 붙여넣기
   - 엔터
   - 완료!

3. **서버 재시작**
   - 백엔드 서버 재시작
   - "MongoDB 연결 성공" 확인

---

### 방법 2: 수동 설정

1. `server/.env` 파일 열기 (메모장으로)
2. 다음 내용으로 수정:

```
PORT=5000
MONGODB_URI=mongodb+srv://사용자이름:비밀번호@cluster0.xxxxx.mongodb.net/snapmemo?retryWrites=true&w=majority
JWT_SECRET=snapmemo-secret-key-2024-change-in-production
```

**중요:**
- `사용자이름` → MongoDB Atlas에서 만든 사용자 이름
- `비밀번호` → MongoDB Atlas에서 만든 비밀번호
- `cluster0.xxxxx` → 실제 클러스터 주소
- `/snapmemo` → 반드시 포함!

---

## 📝 체크리스트

설정 전:
- [ ] MongoDB Atlas 계정 있음
- [ ] 클러스터 생성 완료
- [ ] 사용자 생성 완료 (비밀번호 복사!)
- [ ] Network Access 설정 완료

설정 후:
- [ ] .env 파일에 MONGODB_URI 설정 완료
- [ ] 서버 재시작 완료
- [ ] "MongoDB 연결 성공" 메시지 확인
- [ ] 회원가입 테스트 성공

---

## 🆘 문제 해결

**"MongoDB 연결 실패"가 나오면:**
1. 비밀번호가 정확한지 확인 (특수문자 주의)
2. 연결 문자열에 `/snapmemo`가 있는지 확인
3. Network Access에서 IP가 허용되었는지 확인
4. 클러스터가 완전히 생성되었는지 확인

**비밀번호에 특수문자가 있으면:**
- URL 인코딩 필요할 수 있음
- 예: `@` → `%40`, `#` → `%23`

---

## 💬 도움이 필요하면

`MongoDB-간단-설정-가이드.md` 파일을 참고하세요.
더 자세한 단계별 설명이 있습니다.

