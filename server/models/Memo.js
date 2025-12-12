const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

// Memo 모델 정의
const Memo = sequelize.define('Memo', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  title: {
    type: DataTypes.STRING,
    allowNull: false
  },
  content: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: true,
    defaultValue: 1 // 기본 사용자 ID
  }
}, {
  tableName: 'memos',
  timestamps: true,
  underscored: true
});

module.exports = Memo;
