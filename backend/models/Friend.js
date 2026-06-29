const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const User = require('./User');

const Friend = sequelize.define('Friend', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  user_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: User,
      key: 'id'
    }
  },
  friend_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: User,
      key: 'id'
    }
  },
  status: {
    type: DataTypes.ENUM('pending', 'accepted'),
    defaultValue: 'pending'
  }
}, {
  tableName: 'friends',
  timestamps: true,
  updatedAt: true,
  indexes: [
    {
      unique: true,
      fields: ['user_id', 'friend_id']
    }
  ]
});

// 关联关系
User.belongsToMany(User, {
  through: Friend,
  as: 'friends',
  foreignKey: 'user_id',
  otherKey: 'friend_id'
});

module.exports = Friend;