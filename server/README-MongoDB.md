# MongoDB 자동 설정 가이드

## 🎉 자동 설정 완료!

이제 **별도의 MongoDB 설정 없이** 바로 사용할 수 있습니다!

## 🚀 빠른 시작

### 1단계: 의존성 설치
```bash
cd server
npm install
```

### 2단계: 서버 시작
```bash
npm start
```

**끝!** 자동으로 MongoDB가 시작됩니다.

## 📝 작동 방식

1. **자동 모드 (기본)**
   - `server/.env` 파일이 없거나 `MONGODB_URI`가 설정되지 않으면
   - 자동으로 MongoDB Memory Server가 시작됩니다
   - 별도 설치나 설정이 필요 없습니다!

2. **외부 MongoDB 사용 (선택사항)**
   - `server/.env` 파일에 `MONGODB_URI`를 설정하면
   - 외부 MongoDB (MongoDB Atlas 또는 로컬)를 사용합니다

## 💡 예시

### 자동 모드 (추천)
```bash
# .env 파일 없이 그냥 시작
cd server
npm start
# ✅ 자동으로 MongoDB Memory Server 시작!
```

### 외부 MongoDB 사용
```bash
# server/.env 파일 생성
PORT=5000
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/snapmemo
JWT_SECRET=your-secret-key

# 서버 시작
npm start
# ✅ 외부 MongoDB에 연결
```

## ⚠️ 주의사항

**MongoDB Memory Server:**
- ✅ 개발/테스트에 완벽
- ✅ 별도 설정 불필요
- ⚠️ 서버 재시작 시 데이터 초기화
- ⚠️ 프로덕션에는 부적합

**영구 저장이 필요하면:**
- MongoDB Atlas 사용 (무료): https://www.mongodb.com/cloud/atlas
- 또는 로컬 MongoDB 설치

## 🆘 문제 해결

**"MongoDB 연결 실패"가 나오면:**
1. `npm install`이 완료되었는지 확인
2. `mongodb-memory-server` 패키지가 설치되었는지 확인
3. 서버를 재시작해보세요

**더 자세한 내용:**
- [자동-MongoDB-설정-완료.md](../자동-MongoDB-설정-완료.md) 참고

