const express = require('express');
const { Op } = require('sequelize');
const Memo = require('../models/Memo');
const auth = require('../middleware/auth');

const router = express.Router();

// 모든 메모 가져오기 (로그인한 사용자의 메모만)
// 검색 쿼리 파라미터 지원: ?search=검색어
router.get('/', auth, async (req, res) => {
  try {
    const { search } = req.query;
    const where = { userId: req.user.id };

    // 검색어가 있으면 제목 또는 내용에서 검색
    if (search && search.trim()) {
      where[Op.or] = [
        { title: { [Op.iLike]: `%${search.trim()}%` } },
        { content: { [Op.iLike]: `%${search.trim()}%` } }
      ];
    }

    const memos = await Memo.findAll({
      where,
      order: [['created_at', 'DESC']]
    });
    res.json(memos);
  } catch (error) {
    console.error('메모 불러오기 오류:', error);
    
    // PostgreSQL 연결 오류인 경우
    if (error.name === 'SequelizeConnectionError' || 
        error.name === 'SequelizeConnectionRefusedError' ||
        error.message.includes('password authentication failed') ||
        error.message.includes('ECONNREFUSED')) {
      return res.status(503).json({ 
        message: '데이터베이스 연결 오류입니다. PostgreSQL이 실행 중인지 확인해주세요.'
      });
    }
    
    res.status(500).json({ message: '서버 오류가 발생했습니다.' });
  }
});

// 메모 생성
router.post('/', auth, async (req, res) => {
  try {
    const { title, content } = req.body;

    if (!title || !content) {
      return res.status(400).json({ message: '제목과 내용을 입력해주세요.' });
    }

    // 메모 생성
    const memo = await Memo.create({
      title,
      content,
      userId: req.user.id
    });
    res.status(201).json(memo);
  } catch (error) {
    console.error('메모 생성 오류:', error);
    console.error('에러 상세:', error.message);
    console.error('에러 스택:', error.stack);
    
    // PostgreSQL 연결 오류인 경우
    if (error.name === 'SequelizeConnectionError' || 
        error.name === 'SequelizeConnectionRefusedError' ||
        error.message.includes('password authentication failed') ||
        error.message.includes('ECONNREFUSED') ||
        error.message.includes('connect')) {
      return res.status(503).json({ 
        message: '데이터베이스 연결 오류입니다. PostgreSQL이 실행 중인지 확인해주세요.',
        hint: 'PostgreSQL 서비스를 시작하거나 데이터베이스 설정을 확인하세요.'
      });
    }
    
    // 데이터베이스가 존재하지 않는 경우
    if (error.message.includes('database') && error.message.includes('does not exist')) {
      return res.status(503).json({ 
        message: '데이터베이스가 존재하지 않습니다.',
        hint: 'CREATE DATABASE fluxnote_db; 명령으로 데이터베이스를 생성하세요.'
      });
    }
    
    // 비밀번호 인증 실패
    if (error.message.includes('password authentication failed')) {
      return res.status(503).json({ 
        message: '데이터베이스 비밀번호가 올바르지 않습니다.',
        hint: 'server/.env 파일의 DB_PASSWORD를 확인하세요.'
      });
    }
    
    res.status(500).json({ 
      message: '메모 저장에 실패했습니다.',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});

// 메모 수정
router.put('/:id', auth, async (req, res) => {
  try {
    const { title, content } = req.body;
    const memo = await Memo.findByPk(req.params.id);

    if (!memo) {
      return res.status(404).json({ message: '메모를 찾을 수 없습니다.' });
    }

    // 메모 소유자 확인
    if (memo.userId !== req.user.id) {
      return res.status(403).json({ message: '권한이 없습니다.' });
    }

    // 메모 수정
    memo.title = title || memo.title;
    memo.content = content || memo.content;
    await memo.save();
    
    res.json(memo);
  } catch (error) {
    console.error('메모 수정 오류:', error);
    
    // PostgreSQL 연결 오류인 경우
    if (error.name === 'SequelizeConnectionError' || 
        error.name === 'SequelizeConnectionRefusedError' ||
        error.message.includes('password authentication failed') ||
        error.message.includes('ECONNREFUSED')) {
      return res.status(503).json({ 
        message: '데이터베이스 연결 오류입니다. PostgreSQL이 실행 중인지 확인해주세요.'
      });
    }
    
    res.status(500).json({ message: '서버 오류가 발생했습니다.' });
  }
});

// 메모 삭제
router.delete('/:id', auth, async (req, res) => {
  try {
    const memo = await Memo.findByPk(req.params.id);

    if (!memo) {
      return res.status(404).json({ message: '메모를 찾을 수 없습니다.' });
    }

    // 메모 소유자 확인
    if (memo.userId !== req.user.id) {
      return res.status(403).json({ message: '권한이 없습니다.' });
    }

    // 메모 삭제
    await memo.destroy();
    res.json({ message: '메모가 삭제되었습니다.' });
  } catch (error) {
    console.error('메모 삭제 오류:', error);
    
    // PostgreSQL 연결 오류인 경우
    if (error.name === 'SequelizeConnectionError' || 
        error.name === 'SequelizeConnectionRefusedError' ||
        error.message.includes('password authentication failed') ||
        error.message.includes('ECONNREFUSED')) {
      return res.status(503).json({ 
        message: '데이터베이스 연결 오류입니다. PostgreSQL이 실행 중인지 확인해주세요.'
      });
    }
    
    res.status(500).json({ message: '서버 오류가 발생했습니다.' });
  }
});

module.exports = router;

