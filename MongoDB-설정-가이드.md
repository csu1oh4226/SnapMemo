# MongoDB 설정 가이드

## 문제: "Operation `users.findOne()` buffering timed out"

이 오류는 MongoDB에 연결할 수 없을 때 발생합니다.

## 해결 방법

### 방법 1: MongoDB Atlas 사용 (권장 - 가장 쉬움)

MongoDB Atlas는 클라우드 기반 무료 MongoDB 서비스입니다.

#### 1단계: MongoDB Atlas 계정 생성
1. https://www.mongodb.com/cloud/atlas 접속
2. "Try Free" 클릭하여 무료 계정 생성

#### 2단계: 클러스터 생성
1. "Build a Database" 클릭
2. "FREE" 플랜 선택 (M0 Sandbox)
3. 클라우드 제공자와 지역 선택 (가장 가까운 지역 권장)
4. 클러스터 이름 입력 (예: "Cluster0")
5. "Create" 클릭

#### 3단계: 데이터베이스 사용자 생성
1. "Database Access" 메뉴 클릭
2. "Add New Database User" 클릭
3. Authentication Method: "Password" 선택
4. Username과 Password 입력 (기억해두세요!)
5. Database User Privileges: "Atlas admin" 선택
6. "Add User" 클릭

#### 4단계: 네트워크 접근 설정
1. "Network Access" 메뉴 클릭
2. "Add IP Address" 클릭
3. "Allow Access from Anywhere" 선택 (0.0.0.0/0)
   - 또는 현재 IP 주소만 허용
4. "Confirm" 클릭

#### 5단계: 연결 문자열 복사
1. "Database" 메뉴로 돌아가기
2. "Connect" 버튼 클릭
3. "Connect your application" 선택
4. Driver: "Node.js", Version: "5.5 or later" 선택
5. 연결 문자열 복사 (예: `mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority`)

#### 6단계: .env 파일 설정
`server/.env` 파일을 열고 `MONGODB_URI`를 수정:

```
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/snapmemo?retryWrites=true&w=majority
JWT_SECRET=snapmemo-secret-key-2024-change-in-production
```

**중요:** 
- `username`과 `password`를 실제 값으로 변경
- 연결 문자열 끝에 `/snapmemo` 추가 (데이터베이스 이름)

#### 7단계: 서버 재시작
백엔드 서버를 재시작하세요.

---

### 방법 2: 로컬 MongoDB 설치

#### Windows에서 MongoDB 설치
1. https://www.mongodb.com/try/download/community 접속
2. Windows용 MongoDB Community Server 다운로드
3. 설치 프로그램 실행
4. "Complete" 설치 선택
5. "Install MongoDB as a Service" 체크
6. 설치 완료

#### MongoDB 서비스 시작
```cmd
net start MongoDB
```

#### .env 파일 확인
`server/.env` 파일이 다음과 같이 설정되어 있는지 확인:

```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/snapmemo
JWT_SECRET=snapmemo-secret-key-2024-change-in-production
```

#### 서버 재시작
백엔드 서버를 재시작하세요.

---

## 연결 확인

서버를 시작한 후 터미널에서 다음 메시지를 확인하세요:

**성공:**
```
MongoDB 연결 성공
```

**실패:**
```
MongoDB 연결 실패: ...
```

## 빠른 테스트

브라우저에서 http://localhost:5000/api/health 접속하여 서버가 실행 중인지 확인하세요.

## 문제 해결

### MongoDB Atlas 연결 실패
- 사용자 이름과 비밀번호가 올바른지 확인
- Network Access에서 IP 주소가 허용되었는지 확인
- 연결 문자열에 `/snapmemo`가 포함되어 있는지 확인

### 로컬 MongoDB 연결 실패
- MongoDB 서비스가 실행 중인지 확인: `net start MongoDB`
- 포트 27017이 다른 프로세스에서 사용 중인지 확인
- 방화벽 설정 확인

### 여전히 타임아웃 오류
1. 서버를 완전히 종료하고 재시작
2. `server/.env` 파일의 `MONGODB_URI` 확인
3. MongoDB Atlas 사용 시 클러스터가 활성화되어 있는지 확인

