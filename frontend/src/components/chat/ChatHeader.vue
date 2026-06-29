<template>
  <div class="header">
    <h1>聊天机器人</h1>
    <div class="service-selector">
      <label for="service">选择AI服务：</label>
      <select id="service" v-model="localService" :disabled="isLoading" @change="handleServiceChange">
        <option value="openai">OpenAI</option>
        <option value="trace">Trace</option>
        <option value="doubao">豆包</option>
        <option value="deepseek">DeepSeek</option>
        <option value="zhipu">智谱</option>
      </select>
    </div>
  </div>
</template>

<script setup>
import { ref, watch, defineProps, defineEmits } from 'vue';

const props = defineProps({
  service: {
    type: String,
    default: 'zhipu'
  },
  isLoading: {
    type: Boolean,
    default: false
  }
});

const emit = defineEmits(['service-change']);

// 使用本地ref存储service值
const localService = ref(props.service);

// 监听props变化，更新本地值
watch(() => props.service, (newValue) => {
  localService.value = newValue;
});

const handleServiceChange = () => {
  emit('service-change', localService.value);
};
</script>

<style>
/* 样式已移至SCSS文件 */
</style>