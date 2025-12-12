const express = require('express');
const Memo = require('../models/Memo');
const auth = require('../middleware/auth');

const router = express.Router();

// 모든 메모 가져오기 (로그인한 사용자의 메모만)
router.get('/', auth, async (req, res) => {
  try {
    const memos = await Memo.find({ user: req.user._id })
      .sort({ createdAt: -1 });
    res.json(memos);
  } catch (error) {
    console.error('메모 불러오기 오류:', error);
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

    const memo = new Memo({
      title,
      content,
      user: req.user._id,
    });

    await memo.save();
    res.status(201).json(memo);
  } catch (error) {
    console.error('메모 생성 오류:', error);
    res.status(500).json({ message: '서버 오류가 발생했습니다.' });
  }
});

// 메모 수정
router.put('/:id', auth, async (req, res) => {
  try {
    const { title, content } = req.body;
    const memo = await Memo.findById(req.params.id);

    if (!memo) {
      return res.status(404).json({ message: '메모를 찾을 수 없습니다.' });
    }

    // 메모 소유자 확인
    if (memo.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: '권한이 없습니다.' });
    }

    memo.title = title || memo.title;
    memo.content = content || memo.content;
    await memo.save();

    res.json(memo);
  } catch (error) {
    console.error('메모 수정 오류:', error);
    res.status(500).json({ message: '서버 오류가 발생했습니다.' });
  }
});

// 메모 삭제
router.delete('/:id', auth, async (req, res) => {
  try {
    const memo = await Memo.findById(req.params.id);

    if (!memo) {
      return res.status(404).json({ message: '메모를 찾을 수 없습니다.' });
    }

    // 메모 소유자 확인
    if (memo.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: '권한이 없습니다.' });
    }

    await memo.deleteOne();
    res.json({ message: '메모가 삭제되었습니다.' });
  } catch (error) {
    console.error('메모 삭제 오류:', error);
    res.status(500).json({ message: '서버 오류가 발생했습니다.' });
  }
});

module.exports = router;

