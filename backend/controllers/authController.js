const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

// 注册
const register = async (req, res) => {
  try {
    const { username, password, name } = req.body;
    
    // 检查用户名是否已存在
    const existingUser = await User.findOne({ where: { username } });
    if (existingUser) {
      return res.status(400).json({ message: '用户名已存在' });
    }
    
    // 加密密码
    const hashedPassword = await bcrypt.hash(password, 10);
    
    // 创建用户
    const user = await User.create({
      username,
      password: hashedPassword,
      name
    });
    
    // 生成token
    const token = jwt.sign({ id: user.id }, 'secret_key', { expiresIn: '24h' });
    
    res.status(201).json({
      message: '注册成功',
      user: {
        id: user.id,
        username: user.username,
        name: user.name,
        status: user.status
      },
      token
    });
  } catch (error) {
    console.error('注册失败:', error);
    res.status(500).json({ message: '注册失败' });
  }
};

// 登录
const login = async (req, res) => {
  try {
    const { username, password } = req.body;
    
    // 查找用户
    const user = await User.findOne({ where: { username } });
    if (!user) {
      return res.status(401).json({ message: '用户名或密码错误' });
    }
    
    // 验证密码
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({ message: '用户名或密码错误' });
    }
    
    // 更新用户状态为在线
    await user.update({ status: 'online' });
    
    // 生成token
    const token = jwt.sign({ id: user.id }, 'secret_key', { expiresIn: '24h' });
    
    res.status(200).json({
      message: '登录成功',
      user: {
        id: user.id,
        username: user.username,
        name: user.name,
        status: user.status
      },
      token
    });
  } catch (error) {
    console.error('登录失败:', error);
    res.status(500).json({ message: '登录失败' });
  }
};

// 获取当前用户信息
const getCurrentUser = async (req, res) => {
  try {
    const user = await User.findByPk(req.user.id, {
      attributes: ['id', 'username', 'name', 'status']
    });
    
    if (!user) {
      return res.status(404).json({ message: '用户不存在' });
    }
    
    res.status(200).json(user);
  } catch (error) {
    console.error('获取用户信息失败:', error);
    res.status(500).json({ message: '获取用户信息失败' });
  }
};

// 更新用户状态
const updateStatus = async (req, res) => {
  try {
    const { status } = req.body;
    
    await req.user.update({ status });
    
    res.status(200).json({
      message: '状态更新成功',
      user: {
        id: req.user.id,
        username: req.user.username,
        name: req.user.name,
        status: req.user.status
      }
    });
  } catch (error) {
    console.error('更新状态失败:', error);
    res.status(500).json({ message: '更新状态失败' });
  }
};

module.exports = {
  register,
  login,
  getCurrentUser,
  updateStatus
};