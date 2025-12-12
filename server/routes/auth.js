const express = require('express');
const jwt = require('jsonwebtoken');
const { Op } = require('sequelize');
const User = require('../models/User');

const router = express.Router();

// 회원가입
router.post('/signup', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: '이메일과 비밀번호를 입력해주세요.' });
    }

    if (password.length < 6) {
      return res.status(400).json({ message: '비밀번호는 최소 6자 이상이어야 합니다.' });
    }

    // 이메일 중복 확인
    const existingUser = await User.findOne({ 
      where: { email: email.toLowerCase().trim() } 
    });
    
    if (existingUser) {
      return res.status(400).json({ message: '이미 사용 중인 이메일입니다.' });
    }

    // 사용자 생성
    const user = await User.create({
      email: email.toLowerCase().trim(),
      password: password
    });

    // JWT 토큰 생성
    const token = jwt.sign(
      { userId: user.id },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.status(201).json({
      token,
      user: {
        id: user.id,
        email: user.email,
      },
    });
  } catch (error) {
    console.error('회원가입 오류:', error);
    
    // Sequelize 유효성 검사 오류
    if (error.name === 'SequelizeValidationError') {
      return res.status(400).json({ 
        message: error.errors[0]?.message || '입력값이 올바르지 않습니다.' 
      });
    }
    
    // 중복 키 오류
    if (error.name === 'SequelizeUniqueConstraintError') {
      return res.status(400).json({ message: '이미 사용 중인 이메일입니다.' });
    }
    
    // 데이터베이스 연결 오류
    if (error.name === 'SequelizeConnectionError' || error.name === 'SequelizeConnectionRefusedError') {
      return res.status(503).json({ 
        message: '데이터베이스에 연결할 수 없습니다. PostgreSQL이 실행 중인지 확인해주세요.',
        hint: 'PostgreSQL을 실행하거나 데이터베이스 설정을 확인하세요.'
      });
    }
    
    res.status(500).json({ 
      message: error.message || '서버 오류가 발생했습니다.',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});

// 로그인
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: '이메일과 비밀번호를 입력해주세요.' });
    }

    // 사용자 찾기
    const user = await User.findOne({ 
      where: { email: email.toLowerCase().trim() } 
    });
    
    if (!user) {
      return res.status(401).json({ message: '이메일 또는 비밀번호가 올바르지 않습니다.' });
    }

    // 비밀번호 확인
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ message: '이메일 또는 비밀번호가 올바르지 않습니다.' });
    }

    // JWT 토큰 생성
    const token = jwt.sign(
      { userId: user.id },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      token,
      user: {
        id: user.id,
        email: user.email,
      },
    });
  } catch (error) {
    console.error('로그인 오류:', error);
    
    // 데이터베이스 연결 오류
    if (error.name === 'SequelizeConnectionError' || error.name === 'SequelizeConnectionRefusedError') {
      return res.status(503).json({ 
        message: '데이터베이스에 연결할 수 없습니다. PostgreSQL이 실행 중인지 확인해주세요.'
      });
    }
    
    res.status(500).json({ 
      message: error.message || '서버 오류가 발생했습니다.',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});

module.exports = router;

