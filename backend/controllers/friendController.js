const User = require('../models/User');
const Friend = require('../models/Friend');

// 获取好友列表
const getFriends = async (req, res) => {
  try {
    const user = req.user;
    
    // 查询用户的好友
    const friends = await Friend.findAll({
      where: {
        user_id: user.id,
        status: 'accepted'
      },
      include: [{
        model: User,
        as: 'friend',
        attributes: ['id', 'name', 'status']
      }]
    });
    
    // 格式化好友列表
    const friendList = friends.map(friend => friend.friend);
    
    res.status(200).json(friendList);
  } catch (error) {
    console.error('获取好友列表失败:', error);
    res.status(500).json({ message: '获取好友列表失败' });
  }
};

// 添加好友
const addFriend = async (req, res) => {
  try {
    const user = req.user;
    const { username } = req.body;
    
    // 查找好友用户
    const friendUser = await User.findOne({ where: { username } });
    if (!friendUser) {
      return res.status(404).json({ message: '用户不存在' });
    }
    
    // 检查是否已经是好友
    const existingFriendship = await Friend.findOne({
      where: {
        user_id: user.id,
        friend_id: friendUser.id
      }
    });
    
    if (existingFriendship) {
      return res.status(400).json({ message: '已经发送过好友请求或已是好友' });
    }
    
    // 创建好友请求
    await Friend.create({
      user_id: user.id,
      friend_id: friendUser.id,
      status: 'pending'
    });
    
    res.status(200).json({ message: '好友请求已发送' });
  } catch (error) {
    console.error('添加好友失败:', error);
    res.status(500).json({ message: '添加好友失败' });
  }
};

// 处理好友请求
const handleFriendRequest = async (req, res) => {
  try {
    const user = req.user;
    const { id, status } = req.body;
    
    // 查找好友请求
    const friendRequest = await Friend.findOne({
      where: {
        id,
        friend_id: user.id,
        status: 'pending'
      }
    });
    
    if (!friendRequest) {
      return res.status(404).json({ message: '好友请求不存在' });
    }
    
    // 更新好友请求状态
    if (status === 'accepted') {
      await friendRequest.update({ status: 'accepted' });
      
      // 创建反向好友关系
      await Friend.create({
        user_id: user.id,
        friend_id: friendRequest.user_id,
        status: 'accepted'
      });
      
      res.status(200).json({ message: '好友请求已接受' });
    } else if (status === 'rejected') {
      await friendRequest.destroy();
      res.status(200).json({ message: '好友请求已拒绝' });
    } else {
      res.status(400).json({ message: '无效的状态' });
    }
  } catch (error) {
    console.error('处理好友请求失败:', error);
    res.status(500).json({ message: '处理好友请求失败' });
  }
};

// 删除好友
const deleteFriend = async (req, res) => {
  try {
    const user = req.user;
    const { friendId } = req.params;
    
    // 删除双向好友关系
    await Friend.destroy({
      where: [
        { user_id: user.id, friend_id: friendId },
        { user_id: friendId, friend_id: user.id }
      ]
    });
    
    res.status(200).json({ message: '好友已删除' });
  } catch (error) {
    console.error('删除好友失败:', error);
    res.status(500).json({ message: '删除好友失败' });
  }
};

module.exports = {
  getFriends,
  addFriend,
  handleFriendRequest,
  deleteFriend
};