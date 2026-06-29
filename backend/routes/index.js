const express = require('express');
const router = express.Router();

// 导入控制器
const authController = require('../controllers/authController');
const friendController = require('../controllers/friendController');
const callController = require('../controllers/callController');
const chatController = require('../controllers/chatController');

// 导入中间件
const auth = require('../middleware/auth');

// 认证路由
router.post('/auth/register', authController.register);
router.post('/auth/login', authController.login);
router.get('/users/me', auth, authController.getCurrentUser);
router.put('/users/status', auth, authController.updateStatus);

// 好友路由
router.get('/friends', auth, friendController.getFriends);
router.post('/friends', auth, friendController.addFriend);
router.put('/friends/:id', auth, friendController.handleFriendRequest);
router.delete('/friends/:friendId', auth, friendController.deleteFriend);

// 通话路由
router.post('/calls', auth, callController.initiateCall);
router.put('/calls/:id', auth, callController.updateCallStatus);
router.get('/calls', auth, callController.getCallRecords);

// 聊天路由
router.post('/chat', auth, chatController.sendMessage);

module.exports = router;