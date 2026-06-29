const { callOpenAI } = require('./openai');
const { callTrace } = require('./trace');
const { callDoubao } = require('./doubao');
const { callDeepSeek } = require('./deepseek');
const { callZhipu } = require('./zhipu');

module.exports = {
  callOpenAI,
  callTrace,
  callDoubao,
  callDeepSeek,
  callZhipu
};