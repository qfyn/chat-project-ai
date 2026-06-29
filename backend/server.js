const express = require('express');
const cors = require('cors');
const sequelize = require('./config/database');

// 导入模型
const User = require('./models/User');
const Friend = require('./models/Friend');
const CallRecord = require('./models/CallRecord');

// 导入路由
const routes = require('./routes');

const app = express();
const PORT = process.env.PORT || 8080;

// 中间件
app.use(cors());
app.use(express.json());

// 注册路由
app.use('/api', routes);

// 健康检查
app.get('/health', (req, res) => {
  res.status(200).json({ message: '服务运行正常' });
});

// 数据库同步
const syncDatabase = async () => {
  try {
    // 自动创建表结构
    await sequelize.sync({ alter: true });
    console.log('数据库同步成功');
  } catch (error) {
    console.error('数据库同步失败:', error);
    process.exit(1);
  }
};

// 启动服务器
const startServer = async () => {
  try {
    // 同步数据库
    await syncDatabase();
    
    // 启动服务器
    app.listen(PORT, () => {
      console.log(`服务器运行在 http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('启动服务器失败:', error);
    process.exit(1);
  }
};

// 404错误处理
app.use((req, res) => {
  res.status(404).json({ error: 'Not found' });
});

// 全局错误处理中间件
app.use((err, req, res, next) => {
  console.error('Global error:', err);
  res.status(500).json({ 
    error: 'Internal server error',
    message: err.message || 'Unknown error occurred'
  });
});

// 全局未捕获异常处理
process.on('uncaughtException', (err) => {
  console.error('Uncaught exception:', err);
  // 服务器不会崩溃，会继续运行
});

// 全局未处理的Promise拒绝处理
process.on('unhandledRejection', (reason, promise) => {
  console.error('Unhandled rejection:', reason);
  // 服务器不会崩溃，会继续运行
});

// 启动服务器
startServer();