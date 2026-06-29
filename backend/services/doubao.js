const { createTimeoutPromise } = require('../utils');

// 调用豆包API
const callDoubao = async (messages) => {
  try {
    const response = await Promise.race([
      fetch('https://ark.cn-beijing.volces.com/api/v3/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${process.env.DOUBAO_API_KEY}`
        },
        body: JSON.stringify({
          model: 'ep-20240410162154-468g2',
          messages: messages,
          temperature: 0.7,
          max_tokens: 150
        })
      }),
      createTimeoutPromise(20000, 'Doubao API request timed out after 20 seconds')
    ]);
    
    // 检查响应状态
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(`Doubao API error: ${errorData.error?.message || 'Unknown error'}`);
    }
    
    const data = await response.json();
    return data.choices[0].message.content;
  } catch (error) {
    console.error('Doubao API error:', error);
    throw new Error(`Doubao API error: ${error.message || 'Connection error'}`);
  }
};

module.exports = {
  callDoubao
};