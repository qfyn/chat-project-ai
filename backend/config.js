const dotenv = require('dotenv');
const OpenAI = require('openai');

// 加载环境变量
dotenv.config();

// 初始化AI客户端
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

module.exports = {
  openai,
  port: process.env.PORT || 8080
};