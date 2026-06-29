# 多轮对话聊天机器人

这是一个基于Vue 3 + Node.js + 多种AI服务的多轮对话聊天机器人项目。

## 功能特点

- 支持多轮对话，能够记住之前的对话内容
- 集成多种AI服务：OpenAI、Trace、豆包、DeepSeek、智谱
- 现代化的Web界面，基于Vue 3构建，支持响应式设计
- 前后端分离架构，使用Node.js + Express作为后端
- 模块化代码结构，易于维护和扩展
- 完善的错误处理和超时机制

## 技术栈

- **前端**：Vue 3, Vite, 组件化开发
- **后端**：Node.js, Express, 模块化架构
- **AI服务**：OpenAI, Trace, 豆包, DeepSeek, 智谱

## 环境要求

- Node.js 14.0或更高版本
- 各个AI服务的API密钥

## 安装步骤

1. 克隆或下载本项目到本地

2. 安装前端依赖：

   ```
   cd frontend
   npm install
   ```

3. 安装后端依赖：

   ```
   cd ../backend
   npm install
   ```

4. 配置API密钥：
   - 打开`backend/.env`文件
   - 填写各个AI服务的API密钥

## 使用方法

1. 启动后端服务器：

   ```
   cd backend
   npm start
   ```

2. 启动前端开发服务器：

   ```
   cd frontend
   npm run dev
   ```

3. 在浏览器中打开前端服务器的URL（通常是http://localhost:3000）

4. 从服务选择器中选择一个AI服务

5. 开始与聊天机器人对话

## 项目结构

```
├── frontend/          # 前端代码
│   ├── src/           # 源代码
│   │   ├── components/  # 组件目录
│   │   │   ├── ChatHeader.vue     # 聊天头部组件
│   │   │   ├── ChatHistory.vue    # 聊天历史组件
│   │   │   ├── ChatMessage.vue    # 消息组件
│   │   │   └── ChatInput.vue      # 输入组件
│   │   ├── api.js      # API通信模块
│   │   ├── App.vue     # 主组件
│   │   ├── main.js     # 入口文件
│   │   └── style.css   # 全局样式
│   ├── index.html      # HTML模板
│   ├── package.json    # 前端依赖
│   └── vite.config.js  # Vite配置
├── backend/           # 后端代码
│   ├── config.js       # 配置文件
│   ├── utils.js        # 工具函数
│   ├── conversation.js # 对话历史管理
│   ├── services/       # AI服务调用
│   │   ├── index.js    # 服务导出
│   │   ├── openai.js   # OpenAI服务
│   │   ├── trace.js    # Trace服务
│   │   ├── doubao.js   # 豆包服务
│   │   ├── deepseek.js # DeepSeek服务
│   │   └── zhipu.js    # 智谱服务
│   ├── controllers/    # 控制器
│   │   └── chatController.js # 聊天控制器
│   ├── routes/         # 路由
│   │   └── index.js    # 路由定义
│   ├── server.js       # 服务器主文件
│   ├── package.json    # 后端依赖
│   ├── .env            # 环境变量配置
│   └── README.md       # 后端说明文档
├── package.json       # 项目配置
└── README.md          # 项目说明文档
```

## 核心功能

- **多轮对话**：机器人会记住之前的对话内容，提供连贯的回应
- **多种AI服务**：支持OpenAI、Trace、豆包、DeepSeek、智谱等多种AI服务
- **实时交互**：前端界面实时显示对话内容，支持Enter键发送消息
- **错误处理**：当API调用失败时，会显示友好的错误提示
- **会话管理**：后端使用内存存储对话历史，支持多个会话
- **超时机制**：所有API调用都有20秒的超时限制，避免无限期等待
- **响应式设计**：聊天界面能够适应不同的屏幕尺寸

## 注意事项

- 使用本项目需要消耗各个AI服务的配额，请确保你的API密钥有足够的余额
- 对话历史会保存在内存中，服务器重启后会丢失
- 你可以根据需要调整代码中的参数，如模型选择、温度值和最大token数
- 前端开发服务器配置了代理，将API请求转发到后端服务器（http://localhost:8080）
- 确保在`.env`文件中正确配置了所有需要使用的AI服务的API密钥

## 故障排除

- **API连接错误**：检查API密钥是否正确配置，网络连接是否正常
- **服务不可用**：尝试切换到其他AI服务
- **响应超时**：检查网络连接，或尝试使用响应速度更快的AI服务
- **前端编译错误**：确保所有依赖已正确安装，Vue版本兼容

## 未来计划

- 添加更多AI服务支持
- 实现对话历史持久化存储
- 添加用户认证系统
- 优化前端界面，添加更多功能
- 实现聊天记录导出功能
