<template>
  <div :class="['message', message.role === 'user' ? 'user-message' : 'bot-message']">
    <div v-if="message.service" class="service-tag">{{ getServiceName(message.service) }}</div>
    
    <!-- 文本内容 -->
    <div v-if="message.content && !message.video" class="message-content">{{ message.content }}</div>
    
    <!-- 视频内容 -->
    <div v-if="message.video" class="message-video">
      <video 
        :src="message.video" 
        controls 
        class="video-player"
        controlsList="nodownload"
      >
        您的浏览器不支持视频播放
      </video>
    </div>
    
    <!-- 混合内容（文本+视频） -->
    <div v-if="message.content && message.video" class="message-content">{{ message.content }}</div>
    
    <div v-if="message.role === 'assistant'" class="message-actions">
      <button 
        v-if="message.content && !message.video" 
        class="play-button" 
        @click="playVoice" 
        :disabled="isPlaying"
        title="播放语音"
      >
        <span v-if="!isPlaying">🔊</span>
        <span v-else>⏸️</span>
      </button>
    </div>
  </div>
</template>

<script setup>
import { defineProps, ref } from 'vue';

const props = defineProps({
  message: {
    type: Object,
    required: true
  }
});

const isPlaying = ref(false);
let speechSynthesisInstance = null;

// 获取服务名称
const getServiceName = (service) => {
  const serviceNames = {
    'openai': 'OpenAI',
    'trace': 'Trace',
    'doubao': '豆包',
    'deepseek': 'DeepSeek',
    'zhipu': '智谱'
  };
  return serviceNames[service] || service;
};

// 播放语音
const playVoice = () => {
  // 检查浏览器是否支持SpeechSynthesis
  if (!('speechSynthesis' in window)) {
    alert('您的浏览器不支持语音播放功能');
    return;
  }

  // 如果正在播放，停止播放
  if (isPlaying.value) {
    window.speechSynthesis.cancel();
    isPlaying.value = false;
    return;
  }

  // 创建语音实例
  const utterance = new SpeechSynthesisUtterance(props.message.content);
  utterance.lang = 'zh-CN'; // 设置语言为中文
  utterance.rate = 1; // 语速
  utterance.pitch = 1; // 音调
  utterance.volume = 1; // 音量

  // 开始播放
  isPlaying.value = true;
  window.speechSynthesis.speak(utterance);

  // 播放结束事件
  utterance.onend = () => {
    isPlaying.value = false;
  };

  // 播放错误事件
  utterance.onerror = () => {
    isPlaying.value = false;
  };
};
</script>

<style>
/* 样式已移至SCSS文件 */
</style>