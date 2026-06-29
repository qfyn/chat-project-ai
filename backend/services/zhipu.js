const { createTimeoutPromise } = require('../utils');

// 调用智谱API
const callZhipu = async (messages) => {
  try {
    const response = await Promise.race([
      fetch('https://open.bigmodel.cn/api/paas/v4/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${process.env.ZHIPU_API_KEY}`
        },
        body: JSON.stringify({
          model: 'glm-5.1',
          messages: messages,
          stream: false,
          temperature: 0.7,
          max_tokens: 150
        })
      }),
      createTimeoutPromise(60000, 'Zhipu API request timed out after 60 seconds')
    ]);
    
    // 检查响应状态
    if (!response.ok) {
      try {
        const errorData = await response.json();
        console.error('Zhipu API error response:', errorData);
        throw new Error(`Zhipu API error: ${errorData.error?.message || errorData.msg || 'Unknown error'}`);
      } catch (jsonError) {
        // 如果无法解析JSON，使用状态文本
        throw new Error(`Zhipu API error: ${response.statusText}`);
      }
    }
    
    const data = await response.json();
    console.log('Zhipu API response:', JSON.stringify(data, null, 2));
    
    // 检查响应格式
    if (!data) {
      throw new Error('Zhipu API returned empty response');
    }
    
    if (!data.choices || !Array.isArray(data.choices) || data.choices.length === 0) {
      throw new Error('Zhipu API returned no choices');
    }
    
    if (!data.choices[0].message) {
      throw new Error('Zhipu API returned invalid message format');
    }
    
    // 智谱API可能会将内容放在reasoning_content字段中
    const content = data.choices[0].message.content || data.choices[0].message.reasoning_content;
    
    if (!content) {
      throw new Error('Zhipu API returned empty content');
    }
    
    return content;
  } catch (error) {
    console.error('Zhipu API error:', error);
    throw new Error(`Zhipu API error: ${error.message || 'Connection error'}`);
  }
};

module.exports = {
  callZhipu
};