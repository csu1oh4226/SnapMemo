# 🎉 MongoDB 자동 설정 완료!

## ✅ 무엇이 변경되었나요?

이제 **별도의 MongoDB 설정 없이** 바로 메모 앱을 사용할 수 있습니다!

### 자동으로 작동하는 방식

1. **MongoDB Memory Server 자동 시작**
   - 서버를 시작하면 자동으로 MongoDB가 메모리에 시작됩니다
   - 별도 설치나 설정이 필요 없습니다
   - npm 패키지만으로 작동합니다

2. **외부 MongoDB 우선 사용**
   - `server/.env` 파일에 `MONGODB_URI`가 설정되어 있으면 외부 MongoDB 사용
   - 설정이 없으면 자동으로 Memory Server 사용

## 🚀 사용 방법

### 방법 1: 자동 설정 (가장 쉬움) - 추천!

**아무것도 하지 마세요!** 그냥 서버를 시작하면 됩니다:

```bash
cd server
npm install  # mongodb-memory-server 패키지 설치
npm start
```

서버가 시작되면 자동으로 MongoDB Memory Server가 시작됩니다:
```
🚀 MongoDB Memory Server를 자동으로 시작합니다...
✅ MongoDB Memory Server 연결 성공!
```

### 방법 2: 외부 MongoDB 사용 (선택사항)

영구 저장을 원하면 `server/.env` 파일에 MongoDB URI를 설정:

```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/snapmemo
```

## 📝 주의사항

### MongoDB Memory Server의 특징

✅ **장점:**
- 별도 설치/설정 불필요
- 즉시 사용 가능
- 개발/테스트에 완벽

⚠️ **제한사항:**
- 데이터가 메모리에만 저장됨
- 서버 재시작 시 데이터가 초기화됨
- 프로덕션 환경에는 부적합

### 영구 저장이 필요하면

1. **MongoDB Atlas 사용** (무료)
   - https://www.mongodb.com/cloud/atlas
   - 무료 계정 생성 후 연결 문자열 설정

2. **로컬 MongoDB 설치**
   - MongoDB Community Edition 설치
   - `MONGODB_URI=mongodb://localhost:27017/snapmemo` 설정

## 🎯 빠른 시작

1. **의존성 설치**
   ```bash
   cd server
   npm install
   ```

2. **서버 시작**
   ```bash
   npm start
   ```

3. **완료!**
   - 자동으로 MongoDB가 시작됩니다
   - 별도 설정 불필요!

## 💡 FAQ

**Q: 데이터가 사라지나요?**
A: Memory Server를 사용하면 서버 재시작 시 데이터가 초기화됩니다. 영구 저장이 필요하면 MongoDB Atlas를 설정하세요.

**Q: 프로덕션에서도 사용할 수 있나요?**
A: Memory Server는 개발/테스트용입니다. 프로덕션에서는 MongoDB Atlas나 로컬 MongoDB를 사용하세요.

**Q: 기존 MongoDB 설정은 어떻게 되나요?**
A: `server/.env`에 `MONGODB_URI`가 설정되어 있으면 그대로 사용됩니다. 설정이 없으면 자동으로 Memory Server를 사용합니다.

---

**이제 MongoDB 설정 걱정 없이 바로 사용하세요! 🎉**

