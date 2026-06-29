// API通信模块

// 发送聊天消息
export const sendChatMessage = async (message, service) => {
  try {
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ 
        message: message,
        service: service
      })
    });
    
    // 检查响应状态
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || '服务器错误');
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('API error:', error);
    throw error;
  }
};

// 上传视频
export const uploadVideo = async (videoFile) => {
  try {
    const formData = new FormData();
    formData.append('video', videoFile);
    
    const response = await fetch('/api/upload/video', {
      method: 'POST',
      body: formData
    });
    
    // 检查响应状态
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || '视频上传失败');
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Video upload error:', error);
    throw error;
  }
};

// 健康检查
export const healthCheck = async () => {
  try {
    const response = await fetch('/api/health');
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Health check error:', error);
    throw error;
  }
};