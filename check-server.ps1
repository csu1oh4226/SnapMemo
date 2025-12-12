# 서버 상태 확인 스크립트

Write-Host "=== SnapMemo 서버 상태 확인 ===" -ForegroundColor Cyan
Write-Host ""

# 포트 5000 확인
Write-Host "[1] 백엔드 서버 (포트 5000) 확인 중..." -ForegroundColor Yellow
$port5000 = netstat -ano | findstr :5000
if ($port5000) {
    Write-Host "✓ 백엔드 서버가 실행 중입니다." -ForegroundColor Green
    Write-Host $port5000
} else {
    Write-Host "✗ 백엔드 서버가 실행되지 않았습니다." -ForegroundColor Red
    Write-Host "  해결 방법: cd server && npm start" -ForegroundColor Yellow
}

Write-Host ""

# 포트 3000 확인
Write-Host "[2] 프론트엔드 서버 (포트 3000) 확인 중..." -ForegroundColor Yellow
$port3000 = netstat -ano | findstr :3000
if ($port3000) {
    Write-Host "✓ 프론트엔드 서버가 실행 중입니다." -ForegroundColor Green
} else {
    Write-Host "✗ 프론트엔드 서버가 실행되지 않았습니다." -ForegroundColor Red
    Write-Host "  해결 방법: npm start" -ForegroundColor Yellow
}

Write-Host ""

# .env 파일 확인
Write-Host "[3] 환경 변수 파일 확인 중..." -ForegroundColor Yellow
if (Test-Path "server\.env") {
    Write-Host "✓ server/.env 파일이 존재합니다." -ForegroundColor Green
} else {
    Write-Host "✗ server/.env 파일이 없습니다." -ForegroundColor Red
    Write-Host "  해결 방법: server/.env 파일을 생성하세요." -ForegroundColor Yellow
}

Write-Host ""

# API 연결 테스트
Write-Host "[4] 백엔드 API 연결 테스트 중..." -ForegroundColor Yellow
try {
    $response = Invoke-WebRequest -Uri "http://localhost:5000/api/health" -TimeoutSec 2 -UseBasicParsing
    if ($response.StatusCode -eq 200) {
        Write-Host "✓ 백엔드 API에 연결되었습니다." -ForegroundColor Green
        Write-Host "  응답: $($response.Content)" -ForegroundColor Gray
    }
} catch {
    Write-Host "✗ 백엔드 API에 연결할 수 없습니다." -ForegroundColor Red
    Write-Host "  오류: $($_.Exception.Message)" -ForegroundColor Gray
}

Write-Host ""
Write-Host "=== 확인 완료 ===" -ForegroundColor Cyan

