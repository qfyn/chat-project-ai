const { openai } = require('../config');
const { createTimeoutPromise } = require('../utils');

// 调用OpenAI API
const callOpenAI = async (messages) => {
  try {
    const result = await Promise.race([
      openai.chat.completions.create({
        model: 'gpt-3.5-turbo',
        messages: messages,
        temperature: 0.7,
        max_tokens: 150
      }),
      createTimeoutPromise(20000, 'OpenAI API request timed out after 20 seconds')
    ]);
    return result.choices[0].message.content;
  } catch (error) {
    console.error('OpenAI API error:', error);
    throw new Error(`OpenAI API error: ${error.message || 'Connection error'}`);
  }
};

module.exports = {
  callOpenAI
};