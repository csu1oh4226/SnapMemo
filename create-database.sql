-- PostgreSQL 데이터베이스 생성 스크립트
-- 실행 방법: psql -U postgres -f create-database.sql

-- 데이터베이스가 이미 존재하면 에러 발생 (무시 가능)
CREATE DATABASE fluxnote_db;

-- 연결 확인
\c fluxnote_db

-- 데이터베이스 생성 완료 메시지
SELECT 'Database fluxnote_db created successfully!' AS message;

