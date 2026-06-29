<template>
  <div class="chat-history" ref="chatHistoryRef">
    <ChatMessage 
      v-for="(message, index) in messages" 
      :key="index" 
      :message="message"
    />
  </div>
</template>

<script setup>
import { ref, watch, defineProps, onMounted } from 'vue';
import ChatMessage from './ChatMessage.vue';

const props = defineProps({
  messages: {
    type: Array,
    default: () => []
  }
});

const chatHistoryRef = ref(null);

// 滚动到底部
const scrollToBottom = () => {
  setTimeout(() => {
    if (chatHistoryRef.value) {
      chatHistoryRef.value.scrollTop = chatHistoryRef.value.scrollHeight;
    }
  }, 100);
};

// 监听消息变化，自动滚动到底部
watch(() => props.messages, () => {
  scrollToBottom();
}, { deep: true });

// 组件挂载后滚动到底部
onMounted(() => {
  scrollToBottom();
});
</script>
