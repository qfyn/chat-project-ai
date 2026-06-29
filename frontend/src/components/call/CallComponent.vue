<template>
  <div v-if="isCalling" class="call-container">
    <div class="call-header">
      <h3>{{ callType === 'video' ? '视频通话' : '语音通话' }}</h3>
      <div class="call-status">{{ callStatus }}</div>
    </div>
    
    <div class="call-content">
      <!-- 视频通话 -->
      <div v-if="callType === 'video'" class="video-container">
        <div class="remote-video">
          <video ref="remoteVideo" autoplay></video>
          <div class="video-overlay">
            <div class="caller-info">
              <div class="caller-avatar">{{ friend?.name.charAt(0).toUpperCase() }}</div>
              <div class="caller-name">{{ friend?.name }}</div>
            </div>
          </div>
        </div>
        <div class="local-video">
          <video ref="localVideo" autoplay muted></video>
        </div>
      </div>
      
      <!-- 语音通话 -->
      <div v-else class="voice-container">
        <div class="caller-avatar-large">{{ friend?.name.charAt(0).toUpperCase() }}</div>
        <div class="caller-name-large">{{ friend?.name }}</div>
        <div class="call-timer">{{ callDuration }}</div>
      </div>
    </div>
    
    <div class="call-controls">
      <button class="control-button" @click="toggleMute">
        {{ isMuted ? '🔇' : '🎤' }}
      </button>
      <button v-if="callType === 'video'" class="control-button" @click="toggleVideo">
        {{ isVideoEnabled ? '📹' : '📵' }}
      </button>
      <button class="control-button end-call" @click="endCall">
        📞
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue';
import { defineProps, defineEmits } from 'vue';

const props = defineProps({
  isCalling: {
    type: Boolean,
    default: false
  },
  friend: {
    type: Object,
    default: null
  },
  callType: {
    type: String,
    default: 'voice' // 'voice' or 'video'
  }
});

const emit = defineEmits(['end-call']);

// 通话状态
const callStatus = ref('正在连接...');
const callDuration = ref('00:00');
const isMuted = ref(false);
const isVideoEnabled = ref(true);

// 视频元素
const localVideo = ref(null);
const remoteVideo = ref(null);

// 计时器
let timerInterval = null;
let seconds = 0;

// 计算通话时长
const updateCallDuration = () => {
  seconds++;
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  callDuration.value = `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
};

// 模拟通话连接
const simulateCallConnection = () => {
  setTimeout(() => {
    callStatus.value = '通话中';
    // 开始计时
    timerInterval = setInterval(updateCallDuration, 1000);
    // 模拟视频流
    if (props.callType === 'video') {
      setupVideoStreams();
    }
  }, 2000);
};

// 设置视频流（模拟）
const setupVideoStreams = () => {
  // 在实际应用中，这里会使用WebRTC获取本地视频流
  // 并通过信令服务器建立与远程的连接
  if (localVideo.value) {
    // 模拟本地视频流
    localVideo.value.src = 'https://via.placeholder.com/200x150/2196f3/ffffff?text=Local';
  }
  if (remoteVideo.value) {
    // 模拟远程视频流
    remoteVideo.value.src = 'https://via.placeholder.com/640x480/4caf50/ffffff?text=Remote';
  }
};

// 切换静音
const toggleMute = () => {
  isMuted.value = !isMuted.value;
};

// 切换视频
const toggleVideo = () => {
  isVideoEnabled.value = !isVideoEnabled.value;
};

// 结束通话
const endCall = () => {
  if (timerInterval) {
    clearInterval(timerInterval);
  }
  emit('end-call');
};

// 组件挂载时
onMounted(() => {
  if (props.isCalling) {
    simulateCallConnection();
  }
});

// 组件卸载时
onUnmounted(() => {
  if (timerInterval) {
    clearInterval(timerInterval);
  }
});
</script>

<style scoped>
.call-container {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: #1a1a1a;
  color: white;
  display: flex;
  flex-direction: column;
  z-index: 1000;
}

.call-header {
  padding: 20px;
  text-align: center;
  border-bottom: 1px solid #333;
}

.call-header h3 {
  margin: 0 0 10px 0;
  font-size: 24px;
}

.call-status {
  font-size: 16px;
  color: #ccc;
}

.call-content {
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
}

/* 视频通话样式 */
.video-container {
  position: relative;
  width: 100%;
  max-width: 1000px;
  height: 80vh;
}

.remote-video {
  width: 100%;
  height: 100%;
  background-color: #000;
  border-radius: 8px;
  overflow: hidden;
  position: relative;
}

.remote-video video {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.video-overlay {
  position: absolute;
  top: 20px;
  left: 20px;
  display: flex;
  align-items: center;
  gap: 10px;
  background-color: rgba(0, 0, 0, 0.5);
  padding: 10px 15px;
  border-radius: 20px;
}

.caller-info {
  display: flex;
  align-items: center;
  gap: 10px;
}

.caller-avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background-color: #2196f3;
  display: flex;
  justify-content: center;
  align-items: center;
  font-weight: bold;
}

.caller-name {
  font-size: 16px;
  font-weight: bold;
}

.local-video {
  position: absolute;
  bottom: 20px;
  right: 20px;
  width: 200px;
  height: 150px;
  background-color: #000;
  border-radius: 8px;
  overflow: hidden;
  border: 2px solid white;
}

.local-video video {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* 语音通话样式 */
.voice-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 30px;
}

.caller-avatar-large {
  width: 200px;
  height: 200px;
  border-radius: 50%;
  background-color: #2196f3;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 80px;
  font-weight: bold;
}

.caller-name-large {
  font-size: 32px;
  font-weight: bold;
}

.call-timer {
  font-size: 48px;
  color: #ccc;
}

/* 通话控制 */
.call-controls {
  padding: 20px;
  display: flex;
  justify-content: center;
  gap: 30px;
  border-top: 1px solid #333;
}

.control-button {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  border: none;
  font-size: 24px;
  cursor: pointer;
  display: flex;
  justify-content: center;
  align-items: center;
  transition: transform 0.2s;
}

.control-button:hover {
  transform: scale(1.1);
}

.control-button.end-call {
  background-color: #f44336;
  color: white;
}

.control-button:not(.end-call) {
  background-color: rgba(255, 255, 255, 0.2);
  color: white;
}
</style>