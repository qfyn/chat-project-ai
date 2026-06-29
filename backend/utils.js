// 创建超时Promise
const createTimeoutPromise = (ms, message) => {
  return new Promise((_, reject) => {
    setTimeout(() => reject(new Error(message)), ms);
  });
};

module.exports = {
  createTimeoutPromise
};