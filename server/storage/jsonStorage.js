const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');

const DATA_DIR = path.join(__dirname, '../data');
const USERS_FILE = path.join(DATA_DIR, 'users.json');
const MEMOS_FILE = path.join(DATA_DIR, 'memos.json');

// 데이터 디렉토리 생성
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

// 파일 초기화
function initFile(filePath, defaultValue = []) {
  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, JSON.stringify(defaultValue, null, 2), 'utf8');
  }
}

initFile(USERS_FILE, []);
initFile(MEMOS_FILE, []);

// 파일 읽기
function readFile(filePath) {
  try {
    const data = fs.readFileSync(filePath, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    return [];
  }
}

// 파일 쓰기
function writeFile(filePath, data) {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
}

// User 모델 대체
const UserModel = {
  async findOne(query) {
    const users = readFile(USERS_FILE);
    return users.find(user => {
      if (query.email) return user.email === query.email;
      if (query._id) return user._id === query._id;
      return false;
    }) || null;
  },

  async findById(id) {
    const users = readFile(USERS_FILE);
    return users.find(user => user._id === id) || null;
  },

  async create(userData) {
    const users = readFile(USERS_FILE);
    const newUser = {
      _id: `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      email: userData.email,
      password: userData.password, // 이미 해시된 비밀번호
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    users.push(newUser);
    writeFile(USERS_FILE, users);
    return newUser;
  }
};

// Memo 모델 대체
const MemoModel = {
  async find(query) {
    const memos = readFile(MEMOS_FILE);
    let filtered = memos;

    // 사용자 필터
    if (query.user) {
      filtered = filtered.filter(memo => memo.user === query.user);
    }

    // 검색 필터
    if (query.$or) {
      const searchRegex = new RegExp(query.$or[0].title?.source || query.$or[0].content?.source || '', 'i');
      filtered = filtered.filter(memo => {
        return query.$or.some(condition => {
          if (condition.title) {
            return searchRegex.test(memo.title);
          }
          if (condition.content) {
            return searchRegex.test(memo.content);
          }
          return false;
        });
      });
    }

    return filtered;
  },

  async findById(id) {
    const memos = readFile(MEMOS_FILE);
    return memos.find(memo => memo._id === id) || null;
  },

  async create(memoData) {
    const memos = readFile(MEMOS_FILE);
    const newMemo = {
      _id: `memo_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      title: memoData.title,
      content: memoData.content,
      user: memoData.user,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    memos.push(newMemo);
    writeFile(MEMOS_FILE, memos);
    return newMemo;
  },

  async update(id, updateData) {
    const memos = readFile(MEMOS_FILE);
    const index = memos.findIndex(memo => memo._id === id);
    if (index !== -1) {
      memos[index] = {
        ...memos[index],
        ...updateData,
        updatedAt: new Date().toISOString()
      };
      writeFile(MEMOS_FILE, memos);
      return memos[index];
    }
    return null;
  },

  async delete(id) {
    const memos = readFile(MEMOS_FILE);
    const filtered = memos.filter(memo => memo._id !== id);
    writeFile(MEMOS_FILE, filtered);
    return true;
  },

  async findByIdAndUpdate(id, update, options) {
    const memos = readFile(MEMOS_FILE);
    const index = memos.findIndex(memo => memo._id === id);
    if (index !== -1) {
      const updated = {
        ...memos[index],
        ...(update.$set || update),
        updatedAt: new Date().toISOString()
      };
      memos[index] = updated;
      writeFile(MEMOS_FILE, memos);
      return updated;
    }
    return null;
  }
};

module.exports = {
  UserModel,
  MemoModel
};

