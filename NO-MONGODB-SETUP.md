# MongoDB 설정 없이 사용하기

## 🎉 자동 설정 완료!

이제 **MongoDB 설정 없이** 바로 메모 앱을 사용할 수 있습니다!

## 📁 JSON 파일 저장소

앱이 자동으로 `server/data/` 폴더에 데이터를 저장합니다:
- `users.json` - 사용자 정보
- `memos.json` - 메모 데이터

## 🚀 사용 방법

### 1. 서버 시작
```bash
cd server
npm start
```

서버가 시작되면 다음과 같은 메시지가 표시됩니다:
```
📁 JSON 파일 저장소를 사용합니다.
📁 데이터는 server/data/ 폴더에 저장됩니다.
```

### 2. 바로 사용!
- 회원가입
- 로그인
- 메모 작성/수정/삭제/검색

모든 기능이 정상 작동합니다!

## 💡 MongoDB로 전환하고 싶다면

나중에 MongoDB를 사용하고 싶다면:

1. MongoDB Atlas 설정 (또는 로컬 MongoDB 설치)
2. `server/.env` 파일에 추가:
   ```
   USE_MONGODB=true
   MONGODB_URI=mongodb+srv://...
   ```
3. 서버 재시작

자동으로 MongoDB로 전환됩니다!

## 📝 데이터 백업

JSON 파일 저장소를 사용하면 데이터 백업이 매우 쉽습니다:
- `server/data/` 폴더를 복사하면 모든 데이터가 백업됩니다
- 다른 컴퓨터로 옮기려면 폴더만 복사하면 됩니다

## ⚠️ 주의사항

- JSON 파일 저장소는 개발/테스트용으로 적합합니다
- 프로덕션 환경에서는 MongoDB 사용을 권장합니다
- 동시 접속이 많은 경우 MongoDB가 더 안정적입니다

## ✅ 완료!

이제 MongoDB 설정 없이 바로 사용할 수 있습니다! 🎉

