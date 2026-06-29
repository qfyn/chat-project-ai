<template>
  <div class="user-list">
    <div class="user-list-header">
      <h2>好友列表</h2>
      <button class="add-friend-button" @click="showAddFriendForm = true">
        <span>+</span> 添加好友
      </button>
    </div>
    
    <!-- 添加好友表单 -->
    <div v-if="showAddFriendForm" class="add-friend-form">
      <h3>添加好友</h3>
      <input 
        type="text" 
        v-model="newFriendUsername" 
        placeholder="输入好友用户名"
      />
      <div class="form-actions">
        <button @click="addFriend" :disabled="!newFriendUsername.trim()">
          添加
        </button>
        <button @click="showAddFriendForm = false">
          取消
        </button>
      </div>
    </div>
    
    <!-- 好友列表 -->
    <div class="friends-list">
      <div 
        v-for="friend in friends" 
        :key="friend.id"
        class="friend-item"
        @click="selectFriend(friend)"
        :class="{ active: selectedFriend && selectedFriend.id === friend.id }"
      >
        <div class="friend-avatar">
          {{ friend.name.charAt(0).toUpperCase() }}
        </div>
        <div class="friend-info">
          <div class="friend-name">{{ friend.name }}</div>
          <div class="friend-status" :class="friend.status">
            {{ friend.status === 'online' ? '在线' : '离线' }}
          </div>
        </div>
        <div class="friend-actions">
          <button class="call-button" @click.stop="startCall(friend, 'voice')">
            🎤
          </button>
          <button class="call-button" @click.stop="startCall(friend, 'video')">
            📹
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, defineEmits } from 'vue';

const emit = defineEmits(['select-friend', 'start-call']);

// 好友列表
const friends = ref([
  { id: 1, name: '张三', status: 'online' },
  { id: 2, name: '李四', status: 'offline' },
  { id: 3, name: '王五', status: 'online' }
]);

// 选中的好友
const selectedFriend = ref(null);

// 添加好友表单
const showAddFriendForm = ref(false);
const newFriendUsername = ref('');

// 选择好友
const selectFriend = (friend) => {
  selectedFriend.value = friend;
  emit('select-friend', friend);
};

// 添加好友
const addFriend = () => {
  if (newFriendUsername.value.trim()) {
    const newFriend = {
      id: Date.now(),
      name: newFriendUsername.value.trim(),
      status: 'offline'
    };
    friends.value.push(newFriend);
    newFriendUsername.value = '';
    showAddFriendForm.value = false;
  }
};

// 开始通话
const startCall = (friend, type) => {
  emit('start-call', { friend, type });
};
</script>

<style scoped>
.user-list {
  width: 300px;
  height: 100%;
  border-right: 1px solid #e0e0e0;
  display: flex;
  flex-direction: column;
  background-color: #f9f9f9;
}

.user-list-header {
  padding: 20px;
  border-bottom: 1px solid #e0e0e0;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: white;
}

.user-list-header h2 {
  margin: 0;
  font-size: 18px;
  color: #333;
}

.add-friend-button {
  background-color: #2196f3;
  color: white;
  border: none;
  border-radius: 4px;
  padding: 8px 16px;
  font-size: 14px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 5px;
}

.add-friend-button:hover {
  background-color: #1976d2;
}

.add-friend-button span {
  font-size: 16px;
  font-weight: bold;
}

.add-friend-form {
  padding: 20px;
  border-bottom: 1px solid #e0e0e0;
  background-color: white;
}

.add-friend-form h3 {
  margin: 0 0 15px 0;
  font-size: 16px;
  color: #333;
}

.add-friend-form input {
  width: 100%;
  padding: 10px;
  border: 1px solid #e0e0e0;
  border-radius: 4px;
  font-size: 14px;
  margin-bottom: 15px;
}

.form-actions {
  display: flex;
  gap: 10px;
  justify-content: flex-end;
}

.form-actions button {
  padding: 8px 16px;
  border: none;
  border-radius: 4px;
  font-size: 14px;
  cursor: pointer;
}

.form-actions button:first-child {
  background-color: #2196f3;
  color: white;
}

.form-actions button:first-child:hover {
  background-color: #1976d2;
}

.form-actions button:last-child {
  background-color: #f1f1f1;
  color: #333;
}

.form-actions button:last-child:hover {
  background-color: #e0e0e0;
}

.friends-list {
  flex: 1;
  overflow-y: auto;
  padding: 10px;
}

.friend-item {
  display: flex;
  align-items: center;
  padding: 15px;
  margin-bottom: 10px;
  border-radius: 8px;
  cursor: pointer;
  transition: background-color 0.2s;
  background-color: white;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.friend-item:hover {
  background-color: #f5f5f5;
}

.friend-item.active {
  background-color: #e3f2fd;
  box-shadow: 0 1px 3px rgba(33, 150, 243, 0.3);
}

.friend-avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background-color: #2196f3;
  color: white;
  display: flex;
  justify-content: center;
  align-items: center;
  font-weight: bold;
  margin-right: 15px;
}

.friend-info {
  flex: 1;
}

.friend-name {
  font-weight: bold;
  margin-bottom: 4px;
}

.friend-status {
  font-size: 12px;
  color: #666;
}

.friend-status.online {
  color: #4caf50;
}

.friend-actions {
  display: flex;
  gap: 10px;
}

.call-button {
  background: none;
  border: none;
  font-size: 18px;
  cursor: pointer;
  padding: 5px;
  border-radius: 4px;
  transition: background-color 0.2s;
}

.call-button:hover {
  background-color: rgba(0, 0, 0, 0.05);
}
</style>