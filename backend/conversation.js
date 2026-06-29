// 存储对话历史的内存存储
const conversationHistories = new Map();

// 获取或创建对话历史
const getConversationHistory = (sessionId) => {
  try {
    if (!sessionId) {
      throw new Error('Session ID is required');
    }
    
    if (!conversationHistories.has(sessionId)) {
      conversationHistories.set(sessionId, []);
    }
    return conversationHistories.get(sessionId);
  } catch (error) {
    console.error('Error getting conversation history:', error);
    // 返回空数组作为默认值
    return [];
  }
};

// 添加消息到对话历史
const addMessageToHistory = (sessionId, role, content) => {
  try {
    if (!sessionId || !role || !content) {
      throw new Error('Session ID, role, and content are required');
    }
    
    const history = getConversationHistory(sessionId);
    history.push({ role, content });
    
    // 限制对话历史的长度，避免token超限
    if (history.length > 20) {
      history.splice(0, history.length - 20);
    }
    
    return history;
  } catch (error) {
    console.error('Error adding message to history:', error);
    // 返回空数组作为默认值
    return [];
  }
};

module.exports = {
  getConversationHistory,
  addMessageToHistory
};