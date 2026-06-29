<template>
  <div class="chat-header">
    <div v-if="selectedFriend" class="friend-header">
      <div class="friend-avatar-small">{{ selectedFriend.name.charAt(0).toUpperCase() }}</div>
      <div class="friend-name-small">{{ selectedFriend.name }}</div>
      <div class="friend-status-small" :class="selectedFriend.status">
        {{ selectedFriend.status === 'online' ? '在线' : '离线' }}
      </div>
      <div class="friend-actions-small">
        <button class="call-button-small" @click="handleStartCall({ friend: selectedFriend, type: 'voice' })">
          🎤
        </button>
        <button class="call-button-small" @click="handleStartCall({ friend: selectedFriend, type: 'video' })">
          📹
        </button>
      </div>
    </div>
    <div v-else class="ai-header">
      <ChatHeader 
        :service="selectedService" 
        :is-loading="isLoading"
        @service-change="$emit('service-change', $event)"
      />
    </div>
  </div>
</template>

<script setup>
import ChatHeader from './ChatHeader.vue';

const props = defineProps({
  selectedFriend: {
    type: Object,
    default: null
  },
  selectedService: {
    type: String,
    default: 'zhipu'
  },
  isLoading: {
    type: Boolean,
    default: false
  }
});

const emit = defineEmits(['service-change', 'start-call']);

const handleStartCall = (callData) => {
  emit('start-call', callData);
};
</script>

<style scoped>
.chat-header {
  padding: 20px;
  border-bottom: 1px solid #e0e0e0;
  background-color: white;
}

.friend-header {
  display: flex;
  align-items: center;
  gap: 15px;
}

.friend-avatar-small {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background-color: #2196f3;
  color: white;
  display: flex;
  justify-content: center;
  align-items: center;
  font-weight: bold;
}

.friend-name-small {
  font-weight: bold;
  font-size: 16px;
}

.friend-status-small {
  font-size: 12px;
  color: #666;
}

.friend-status-small.online {
  color: #4caf50;
}

.friend-actions-small {
  display: flex;
  gap: 10px;
  margin-left: auto;
}

.call-button-small {
  background: none;
  border: none;
  font-size: 16px;
  cursor: pointer;
  padding: 5px;
  border-radius: 4px;
  transition: background-color 0.2s;
}

.call-button-small:hover {
  background-color: rgba(0, 0, 0, 0.05);
}

.ai-header {
  width: 100%;
}
</style>