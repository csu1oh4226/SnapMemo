# 실행 방법

PowerShell 실행 정책 문제로 인해 배치 파일을 제공합니다.

## 방법 1: 배치 파일 사용 (권장)

### 1단계: 의존성 설치
`INSTALL.bat` 파일을 더블클릭하여 실행하거나:
```cmd
INSTALL.bat
```

### 2단계: 서버 실행
`RUN.bat` 파일을 더블클릭하여 실행하거나:
```cmd
RUN.bat
```

이 스크립트는:
- 백엔드 서버를 별도 창에서 실행
- 프론트엔드 서버를 별도 창에서 실행
- 브라우저가 자동으로 열립니다

## 방법 2: 수동 실행

### PowerShell 실행 정책 변경 (관리자 권한 필요)
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

그 후:
```powershell
# 의존성 설치
npm install
cd server
npm install
cd ..

# 백엔드 실행 (새 터미널)
cd server
npm start

# 프론트엔드 실행 (새 터미널)
npm start
```

## 방법 3: CMD 사용

명령 프롬프트(cmd)를 사용하면 실행 정책 문제가 없습니다:

```cmd
# 의존성 설치
npm install
cd server
npm install
cd ..

# 백엔드 실행 (새 CMD 창)
cd server
npm start

# 프론트엔드 실행 (새 CMD 창)
npm start
```

## MongoDB 확인

서버 실행 전에 MongoDB가 실행 중이어야 합니다:

### 로컬 MongoDB
- MongoDB 서비스가 실행 중인지 확인
- 또는 `mongod` 명령으로 수동 실행

### MongoDB Atlas
- `server/.env` 파일의 `MONGODB_URI`를 Atlas 연결 문자열로 변경

## 문제 해결

### "MongoDB 연결 실패" 오류
- MongoDB가 실행 중인지 확인
- `server/.env` 파일의 `MONGODB_URI` 확인

### 포트 충돌
- 포트 3000 또는 5000이 사용 중이면 다른 포트 사용
- 또는 해당 포트를 사용하는 프로세스 종료

