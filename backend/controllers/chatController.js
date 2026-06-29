const { callOpenAI, callTrace, callDoubao, callDeepSeek, callZhipu } = require('../services');
const { getConversationHistory, addMessageToHistory } = require('../conversation');

// 聊天API端点
const chat = async (req, res) => {
  try {
    // 验证请求参数
    if (!req.body || !req.body.message) {
      return res.status(400).json({ 
        error: 'Bad request',
        message: 'Message is required'
      });
    }
    
    const { message, service = 'openai' } = req.body;
    const sessionId = req.headers['x-session-id'] || 'default';
    
    // 验证消息长度
    if (message.length > 1000) {
      return res.status(400).json({ 
        error: 'Bad request',
        message: 'Message too long'
      });
    }
    
    // 获取对话历史
    const conversationHistory = getConversationHistory(sessionId);
    
    // 添加用户消息到对话历史
    addMessageToHistory(sessionId, 'user', message);
    
    let assistantResponse;
    
    // 根据指定的服务调用相应的API
    switch (service) {
      case 'openai':
        assistantResponse = await callOpenAI(conversationHistory);
        break;
      case 'trace':
        assistantResponse = await callTrace(conversationHistory);
        break;
      case 'doubao':
        assistantResponse = await callDoubao(conversationHistory);
        break;
      case 'deepseek':
        assistantResponse = await callDeepSeek(conversationHistory);
        break;
      case 'zhipu':
        assistantResponse = await callZhipu(conversationHistory);
        break;
      default:
        return res.status(400).json({ 
          error: 'Invalid service specified',
          message: `Service "${service}" is not supported`
        });
    }
    
    // 将助手的响应添加到对话历史
    addMessageToHistory(sessionId, 'assistant', assistantResponse);
    
    // 返回响应
    res.json({ 
      response: assistantResponse, 
      service: service,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Chat controller error:', error);
    res.status(500).json({ 
      error: 'Internal server error',
      message: error.message || 'Unknown error occurred'
    });
  }
};

// 健康检查端点
const health = (req, res) => {
  res.json({ status: 'ok' });
};

module.exports = {
  chat,
  health
};