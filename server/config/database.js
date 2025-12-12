const { Sequelize } = require('sequelize');
require('dotenv').config();

// PostgreSQL 데이터베이스 연결 설정
const sequelize = new Sequelize(
  process.env.DB_NAME || 'fluxnote_db',
  process.env.DB_USER || 'postgres',
  process.env.DB_PASSWORD || 'postgresql',
  {
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 5432,
    dialect: 'postgres',
    logging: process.env.NODE_ENV === 'development' ? console.log : false,
    pool: {
      max: 5,
      min: 0,
      acquire: 30000,
      idle: 10000
    }
  }
);

// 데이터베이스 연결 테스트
async function testConnection() {
  try {
    await sequelize.authenticate();
    console.log('✅ PostgreSQL 데이터베이스 연결 성공');
    return true;
  } catch (error) {
    console.error('❌ PostgreSQL 데이터베이스 연결 실패:', error.message);
    
    // 자세한 오류 정보
    if (error.original) {
      console.error('원본 오류:', error.original.message);
    }
    
    // 일반적인 오류 해결 방법
    if (error.message.includes('password authentication failed')) {
      console.error('💡 비밀번호가 올바르지 않습니다.');
      console.error('💡 server/.env 파일의 DB_PASSWORD를 확인하세요.');
      console.error('💡 pgAdmin에서 연결할 때 사용한 비밀번호를 사용하세요.');
    } else if (error.message.includes('database') && error.message.includes('does not exist')) {
      console.error('💡 데이터베이스가 존재하지 않습니다.');
      console.error('💡 다음 명령으로 데이터베이스를 생성하세요:');
      console.error('   CREATE DATABASE fluxnote_db;');
      console.error('💡 또는 pgAdmin에서 수동으로 생성하세요.');
    } else if (error.message.includes('ECONNREFUSED')) {
      console.error('💡 PostgreSQL 서비스가 실행 중인지 확인하세요.');
    }
    
    console.error('💡 PostgreSQL이 실행 중인지 확인하세요.');
    console.error('💡 데이터베이스 설정을 확인하세요 (server/.env)');
    return false;
  }
}

module.exports = { sequelize, testConnection };

