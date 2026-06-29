const { createTimeoutPromise } = require('../utils');

// 调用Trace API
const callTrace = async (messages) => {
  try {
    const response = await Promise.race([
      fetch('https://api.trace.ai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${process.env.TRACE_API_KEY}`
        },
        body: JSON.stringify({
          model: 'gpt-3.5-turbo',
          messages: messages,
          temperature: 0.7,
          max_tokens: 150
        })
      }),
      createTimeoutPromise(20000, 'Trace API request timed out after 20 seconds')
    ]);
    
    // 检查响应状态
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(`Trace API error: ${errorData.error?.message || 'Unknown error'}`);
    }
    
    const data = await response.json();
    return data.choices[0].message.content;
  } catch (error) {
    console.error('Trace API error:', error);
    throw new Error(`Trace API error: ${error.message || 'Connection error'}`);
  }
};

module.exports = {
  callTrace
};