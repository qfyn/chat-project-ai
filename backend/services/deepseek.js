const { createTimeoutPromise } = require('../utils');

// 调用DeepSeek API
const callDeepSeek = async (messages) => {
  try {
    const response = await Promise.race([
      fetch('https://api.deepseek.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${process.env.DEEPSEEK_API_KEY}`
        },
        body: JSON.stringify({
          model: 'deepseek-chat',
          messages: messages,
          temperature: 0.7,
          max_tokens: 150
        })
      }),
      createTimeoutPromise(20000, 'DeepSeek API request timed out after 20 seconds')
    ]);
    
    // 检查响应状态
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(`DeepSeek API error: ${errorData.error?.message || 'Unknown error'}`);
    }
    
    const data = await response.json();
    return data.choices[0].message.content;
  } catch (error) {
    console.error('DeepSeek API error:', error);
    throw new Error(`DeepSeek API error: ${error.message || 'Connection error'}`);
  }
};

module.exports = {
  callDeepSeek
};