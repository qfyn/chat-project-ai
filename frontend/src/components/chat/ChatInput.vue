<template>
  <div class="input-container">
    <div class="input-wrapper">
      <input
        type="text"
        v-model="inputValue"
        @keyup.enter="handleSend"
        placeholder="输入消息..."
        :disabled="isLoading"
      />
      <div class="input-actions">
        <label class="upload-button" title="上传视频">
          📹
          <input 
            type="file" 
            accept="video/*" 
            @change="handleVideoUpload"
            :disabled="isLoading"
            style="display: none;"
          />
        </label>
      </div>
    </div>
    <button @click="handleSend" :disabled="isLoading || (!inputValue.trim() && !selectedVideo)">
      {{ isLoading ? '发送中...' : '发送' }}
    </button>
  </div>
  <div v-if="selectedVideo" class="video-preview">
    <video :src="selectedVideo" controls class="preview-player" controlsList="nodownload"></video>
    <button class="remove-video" @click="removeVideo">移除</button>
  </div>
</template>

<script setup>
import { ref, defineProps, defineEmits } from 'vue';

const props = defineProps({
  isLoading: {
    type: Boolean,
    default: false
  }
});

const emit = defineEmits(['send']);

const inputValue = ref('');
const selectedVideo = ref(null);

const handleSend = () => {
  if ((inputValue.value.trim() || selectedVideo.value) && !props.isLoading) {
    emit('send', { 
      text: inputValue.value, 
      video: selectedVideo.value 
    });
    inputValue.value = '';
    selectedVideo.value = null;
  }
};

const handleVideoUpload = (event) => {
  const file = event.target.files[0];
  if (file) {
    // 创建视频预览URL
    const videoUrl = URL.createObjectURL(file);
    selectedVideo.value = videoUrl;
  }
};

const removeVideo = () => {
  if (selectedVideo.value) {
    // 释放URL对象
    URL.revokeObjectURL(selectedVideo.value);
    selectedVideo.value = null;
  }
};
</script>

<style>
/* 样式已移至SCSS文件 */
</style>