<template>
  <div class="app-container">
    <!-- 主应用布局 -->
    <div class="main-container">
      <!-- 用户列表 -->
      <UserList 
        @select-friend="handleSelectFriend"
        @start-call="handleStartCall"
      />
      
      <!-- 聊天区域 -->
      <div class="chat-area">
        <!-- 聊天头部 -->
        <ChatHeaderSection 
          :selected-friend="selectedFriend"
          :selected-service="selectedService"
          :is-loading="isLoading"
          @service-change="handleServiceChange"
          @start-call="handleStartCall"
        />
        
        <!-- 聊天历史 -->
        <ChatHistory :messages="messages" />
        
        <!-- 聊天输入 -->
        <ChatInput 
          :is-loading="isLoading"
          @send="handleSendMessage"
        />
      </div>
    </div>
    
    <!-- 通话组件 -->
    <CallComponent 
      :is-calling="isCalling"
      :friend="callFriend"
      :call-type="callType"
      @end-call="handleEndCall"
    />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import ChatHeader from './components/chat/ChatHeader.vue';
import ChatHistory from './components/chat/ChatHistory.vue';
import ChatInput from './components/chat/ChatInput.vue';
import UserList from './components/user/UserList.vue';
import CallComponent from './components/call/CallComponent.vue';
import ChatHeaderSection from './components/chat/ChatHeaderSection.vue';
import { sendChatMessage } from './api.js';
import './styles/main.scss';

// 聊天相关状态
const messages = ref([]);
const isLoading = ref(false);
const selectedService = ref('zhipu');

// 好友相关状态
const selectedFriend = ref(null);

// 通话相关状态
const isCalling = ref(false);
const callFriend = ref(null);
const callType = ref('voice');

// 处理服务切换
const handleServiceChange = (service) => {
  selectedService.value = service;
};

// 处理选择好友
const handleSelectFriend = (friend) => {
  selectedFriend.value = friend;
  // 清空当前消息，加载与好友的聊天记录
  // 在实际应用中，这里会从后端加载聊天记录
  messages.value = [
    {
      role: 'assistant',
      content: `你正在与${friend.name}聊天`,
      service: 'system'
    }
  ];
};

// 处理发送消息
const handleSendMessage = async (messageData) => {
  // 解析消息数据
  const text = typeof messageData === 'string' ? messageData : messageData.text;
  const video = typeof messageData === 'string' ? null : messageData.video;
  
  // 添加用户消息到历史
  const userMessage = {
    role: 'user',
    content: text || '',
    video: video,
    service: selectedService.value
  };
  messages.value.push(userMessage);
  
  // 如果选择了好友，模拟好友回复
  if (selectedFriend.value) {
    setTimeout(() => {
      const friendReply = {
        role: 'assistant',
        content: `这是${selectedFriend.value.name}的回复: ${text}`,
        service: 'friend'
      };
      messages.value.push(friendReply);
    }, 1000);
  } else {
    // 否则发送到AI服务
    isLoading.value = true;
    try {
      // 这里需要根据后端API的实现来调整
      // 暂时只发送文本消息，视频处理需要后端支持
      const data = await sendChatMessage(text || '发送了一个视频', selectedService.value);
      
      // 添加机器人响应到历史
      const botMessage = {
        role: 'assistant',
        content: data.response,
        service: data.service
      };
      messages.value.push(botMessage);
    } catch (error) {
      console.error('Error:', error);
      // 添加错误消息
      const errorMessage = {
        role: 'assistant',
        content: `抱歉，发生了错误：${error.message}`,
        service: selectedService.value
      };
      messages.value.push(errorMessage);
    } finally {
      isLoading.value = false;
    }
  }
};

// 处理开始通话
const handleStartCall = (callData) => {
  isCalling.value = true;
  callFriend.value = callData.friend;
  callType.value = callData.type;
};

// 处理结束通话
const handleEndCall = () => {
  isCalling.value = false;
  callFriend.value = null;
  callType.value = 'voice';
};

// 初始化
onMounted(() => {
  // 添加欢迎消息
  messages.value.push({
    role: 'assistant',
    content: '你好！我是你的聊天机器人，有什么可以帮助你的吗？',
    service: selectedService.value
  });
});
</script>

<style scoped>
.app-container {
  width: 100%;
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #f5f5f5;
  overflow: hidden;
}

.main-container {
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  width: 100%;
  height: 100%;
  max-width: 1200px;
  max-height: 900px;
  display: flex;
  overflow: hidden;
}

.chat-area {
  flex: 1;
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow: hidden;
}
</style>