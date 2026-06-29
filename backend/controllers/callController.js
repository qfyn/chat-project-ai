const { Op } = require('sequelize');
const CallRecord = require('../models/CallRecord');

// 发起通话
const initiateCall = async (req, res) => {
  try {
    const user = req.user;
    const { callee_id, call_type } = req.body;
    
    // 创建通话记录
    const callRecord = await CallRecord.create({
      caller_id: user.id,
      callee_id,
      call_type,
      status: 'initiated'
    });
    
    res.status(200).json({
      message: '通话已发起',
      call: callRecord
    });
  } catch (error) {
    console.error('发起通话失败:', error);
    res.status(500).json({ message: '发起通话失败' });
  }
};

// 更新通话状态
const updateCallStatus = async (req, res) => {
  try {
    const user = req.user;
    const { id } = req.params;
    const { status, end_time } = req.body;
    
    // 查找通话记录
    const callRecord = await CallRecord.findByPk(id);
    if (!callRecord) {
      return res.status(404).json({ message: '通话记录不存在' });
    }
    
    // 检查权限
    if (callRecord.caller_id !== user.id && callRecord.callee_id !== user.id) {
      return res.status(403).json({ message: '无权操作此通话' });
    }
    
    // 更新通话状态
    const updateData = { status };
    
    if (end_time && status === 'ended') {
      updateData.end_time = end_time;
      // 计算通话时长
      const startTime = new Date(callRecord.start_time);
      const endTime = new Date(end_time);
      updateData.duration = Math.floor((endTime - startTime) / 1000);
    }
    
    await callRecord.update(updateData);
    
    res.status(200).json({
      message: '通话状态已更新',
      call: callRecord
    });
  } catch (error) {
    console.error('更新通话状态失败:', error);
    res.status(500).json({ message: '更新通话状态失败' });
  }
};

// 获取通话记录
const getCallRecords = async (req, res) => {
  try {
    const user = req.user;
    
    // 查询用户的通话记录
    const callRecords = await CallRecord.findAll({
      where: {
        [Op.or]: [
          { caller_id: user.id },
          { callee_id: user.id }
        ]
      },
      order: [['start_time', 'DESC']]
    });
    
    res.status(200).json(callRecords);
  } catch (error) {
    console.error('获取通话记录失败:', error);
    res.status(500).json({ message: '获取通话记录失败' });
  }
};

module.exports = {
  initiateCall,
  updateCallStatus,
  getCallRecords
};