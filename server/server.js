const express = require('express');
const cors = require('cors');
const { sequelize, testConnection } = require('./config/database');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/memos', require('./routes/memos'));

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is running' });
});

const PORT = process.env.PORT || 5000;

// 데이터베이스 연결 및 서버 시작
async function startServer() {
  try {
    // 서버 먼저 시작 (데이터베이스 연결과 독립적으로)
    app.listen(PORT, () => {
      console.log(`서버가 포트 ${PORT}에서 실행 중입니다.`);
      console.log(`Health check: http://localhost:${PORT}/api/health`);
    });
    
    // 데이터베이스 연결 테스트 (비동기)
    testConnection().then(async (isConnected) => {
      if (isConnected) {
        // 테이블 동기화 (개발 환경)
        if (process.env.NODE_ENV !== 'production') {
          try {
            await sequelize.sync({ alter: true });
            console.log('📊 데이터베이스 테이블 동기화 완료');
          } catch (syncError) {
            console.error('테이블 동기화 오류:', syncError.message);
          }
        }
      } else {
        console.log('⚠️  경고: 데이터베이스 연결이 실패했습니다. API는 작동하지만 데이터베이스 작업이 실패할 수 있습니다.');
        console.log('💡 PostgreSQL이 실행 중인지 확인하거나 데이터베이스를 생성하세요:');
        console.log('   CREATE DATABASE fluxnote_db;');
      }
    }).catch((error) => {
      console.error('데이터베이스 연결 오류:', error.message);
    });
  } catch (error) {
    console.error('서버 시작 오류:', error);
    process.exit(1);
  }
}

startServer();

// 서버 종료 시 정리
process.on('SIGINT', async () => {
  await sequelize.close();
  console.log('데이터베이스 연결 종료됨');
  process.exit(0);
});
