const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const User = require('./User');

const CallRecord = sequelize.define('CallRecord', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  caller_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: User,
      key: 'id'
    }
  },
  callee_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: User,
      key: 'id'
    }
  },
  call_type: {
    type: DataTypes.ENUM('voice', 'video'),
    allowNull: false
  },
  start_time: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  },
  end_time: {
    type: DataTypes.DATE,
    allowNull: true
  },
  duration: {
    type: DataTypes.INTEGER,
    allowNull: true
  },
  status: {
    type: DataTypes.ENUM('initiated', 'answered', 'ended', 'missed'),
    defaultValue: 'initiated'
  }
}, {
  tableName: 'call_records',
  timestamps: false
});

// 关联关系
User.hasMany(CallRecord, {
  as: 'outgoingCalls',
  foreignKey: 'caller_id'
});

User.hasMany(CallRecord, {
  as: 'incomingCalls',
  foreignKey: 'callee_id'
});

module.exports = CallRecord;