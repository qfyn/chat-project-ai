# 聊天机器人后端服务

这是聊天机器人项目的后端服务，基于Node.js和Express构建，支持多种AI服务。

## 项目结构

```
backend/
├── config.js                # 环境变量和客户端初始化
├── utils.js                 # 公共工具函数
├── conversation.js          # 对话历史管理
├── services/                # AI服务调用函数
│   ├── index.js             # 导出所有服务
│   ├── openai.js            # OpenAI服务
│   ├── trace.js             # Trace服务
│   ├── doubao.js            # 豆包服务
│   ├── deepseek.js          # DeepSeek服务
│   └── zhipu.js             # 智谱服务
├── controllers/             # 控制器
│   └── chatController.js    # 聊天相关的请求处理
├── routes/                  # 路由
│   └── index.js             # API路由定义
├── server.js                # 服务器主文件
├── package.json             # 项目依赖
├── .env                     # 环境变量配置
└── README.md                # 后端说明文档
```

## 环境要求

- Node.js 14.0或更高版本
- 各个AI服务的API密钥

## 安装步骤

1. 安装依赖：

   ```
   npm install
   ```

2. 配置API密钥：
   - 打开`.env`文件
   - 填写各个AI服务的API密钥

## 环境变量配置

在`.env`文件中配置以下环境变量：

```
# API Keys
OPENAI_API_KEY=your_openai_api_key_here
TRACE_API_KEY=your_trace_api_key_here
DOUBAO_API_KEY=your_doubao_api_key_here
DEEPSEEK_API_KEY=your_deepseek_api_key_here
ZHIPU_API_KEY=your_zhipu_api_key_here

# Server Configuration
PORT=8080
```

## API端点

### POST /api/chat

用于与聊天机器人进行对话。

**请求体**：

```json
{
  "message": "你好",
  "service": "openai"
}
```

**参数说明**：

- `message`：用户发送的消息（必填）
- `service`：选择的AI服务，可选值：`openai`、`trace`、`doubao`、`deepseek`、`zhipu`，默认为`openai`

**响应**：

```json
{
  "response": "你好！我是你的聊天机器人，有什么可以帮助你的吗？",
  "service": "openai",
  "timestamp": "2026-04-10T12:00:00Z"
}
```

### GET /api/health

健康检查端点，用于检查服务器是否正常运行。

**响应**：

```json
{
  "status": "ok"
}
```

## 服务说明

- **OpenAI**：使用GPT-3.5-turbo模型
- **Trace**：使用Trace AI服务
- **豆包**：使用豆包大模型
- **DeepSeek**：使用DeepSeek大模型
- **智谱**：使用glm-5.1模型（支持reasoning_content字段）

## 错误处理

- **超时处理**：所有API调用都有20秒的超时限制
- **全局错误处理**：服务器配备了全局错误处理机制，确保不会因未捕获的异常而崩溃
- **详细错误信息**：返回详细的错误信息，帮助客户端诊断问题

## 对话历史管理

- **内存存储**：对话历史存储在内存中，每个会话有独立的对话历史
- **长度限制**：最多保存20条消息，以避免token超限
- **错误处理**：对话历史管理配备了错误处理，确保即使出现异常也能继续运行

## 启动服务器

```
npm start
```

服务器默认在8080端口运行。

## 故障排除

1. **API连接错误**：
   - 检查API密钥是否正确配置
   - 检查网络连接是否正常
   - 查看控制台日志中的详细错误信息

2. **服务不可用**：
   - 尝试切换到其他AI服务
   - 检查该服务的API密钥是否有效

3. **响应超时**：
   - 检查网络连接
   - 尝试使用响应速度更快的AI服务

4. **服务器崩溃**：
   - 查看控制台日志中的错误信息
   - 确保所有依赖已正确安装
   - 检查环境变量配置是否正确

## 性能优化

- **模块化架构**：代码采用模块化设计，易于维护和扩展
- **错误处理**：完善的错误处理机制，提高系统稳定性
- **超时机制**：所有API调用都有超时限制，避免无限期等待
- **对话历史管理**：限制对话历史长度，减少token使用量

## 未来计划

- 添加更多AI服务支持
- 实现对话历史持久化存储（如使用Redis或数据库）
- 添加用户认证系统
- 实现速率限制，防止API滥用
- 优化服务调用逻辑，提高响应速度
