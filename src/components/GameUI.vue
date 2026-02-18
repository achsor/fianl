<script setup lang="ts">
import { defineEmits } from 'vue';

const emit = defineEmits<{
  reset: [];
  pause: [];
  resume: [];
}>();

const handleReset = () => {
  emit('reset');
};

const handlePause = () => {
  emit('pause');
};

const handleResume = () => {
  emit('resume');
};
</script>

<template>
  <div class="game-ui">
    <div class="ui-header">
      <h2 class="ui-title">愤怒的小鸟</h2>
      <div class="ui-subtitle">基础物理引擎演示</div>
    </div>

    <div class="ui-controls">
      <button class="ui-btn ui-btn-primary" @click="handleReset">
        <span class="btn-icon">🔄</span>
        <span class="btn-text">重新开始</span>
      </button>

      <div class="ui-btn-group">
        <button class="ui-btn ui-btn-secondary" @click="handlePause">
          <span class="btn-icon">⏸️</span>
          <span class="btn-text">暂停</span>
        </button>
        <button class="ui-btn ui-btn-secondary" @click="handleResume">
          <span class="btn-icon">▶️</span>
          <span class="btn-text">继续</span>
        </button>
      </div>
    </div>

    <div class="ui-instructions">
      <h3 class="instructions-title">操作说明</h3>
      <ul class="instructions-list">
        <li class="instruction-item">
          <span class="instruction-icon">🎯</span>
          <span class="instruction-text">拖拽小鸟进行发射</span>
        </li>
        <li class="instruction-item">
          <span class="instruction-icon">🚀</span>
          <span class="instruction-text">释放后小鸟沿抛物线飞行</span>
        </li>
        <li class="instruction-item">
          <span class="instruction-icon">💥</span>
          <span class="instruction-text">碰撞障碍物产生物理效果</span>
        </li>
        <li class="instruction-item">
          <span class="instruction-icon">🎮</span>
          <span class="instruction-text">清除所有障碍物获胜</span>
        </li>
      </ul>
    </div>

    <div class="ui-footer">
      <div class="footer-text">
        使用 Vue 3 + Matter.js 构建
      </div>
      <div class="footer-credits">
        © 2026 Angry Birds Demo
      </div>
    </div>
  </div>
</template>

<style scoped>
.game-ui {
  background-color: rgba(255, 255, 255, 0.95);
  border-radius: 15px;
  padding: 20px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
  max-width: 300px;
  font-family: 'Arial', sans-serif;
}

.ui-header {
  text-align: center;
  margin-bottom: 20px;
  padding-bottom: 15px;
  border-bottom: 2px solid #eee;
}

.ui-title {
  color: #333;
  font-size: 1.8rem;
  margin-bottom: 5px;
  font-weight: bold;
}

.ui-subtitle {
  color: #666;
  font-size: 0.9rem;
  font-weight: normal;
}

.ui-controls {
  display: flex;
  flex-direction: column;
  gap: 15px;
  margin-bottom: 20px;
}

.ui-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 12px 20px;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s ease;
  text-align: center;
}

.ui-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
}

.ui-btn:active {
  transform: translateY(0);
}

.ui-btn-primary {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.ui-btn-primary:hover {
  background: linear-gradient(135deg, #5a6fd8 0%, #6a4290 100%);
}

.ui-btn-secondary {
  background: #f0f0f0;
  color: #333;
  border: 2px solid #ddd;
}

.ui-btn-secondary:hover {
  background: #e0e0e0;
  border-color: #ccc;
}

.ui-btn-group {
  display: flex;
  gap: 10px;
}

.ui-btn-group .ui-btn {
  flex: 1;
}

.btn-icon {
  font-size: 1.2rem;
}

.btn-text {
  flex-grow: 1;
}

.ui-instructions {
  background-color: #f8f9fa;
  border-radius: 10px;
  padding: 15px;
  margin-bottom: 20px;
}

.instructions-title {
  color: #333;
  font-size: 1.2rem;
  margin-bottom: 10px;
  text-align: center;
}

.instructions-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.instruction-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 0;
  border-bottom: 1px solid #eee;
}

.instruction-item:last-child {
  border-bottom: none;
}

.instruction-icon {
  font-size: 1.2rem;
  width: 30px;
  text-align: center;
}

.instruction-text {
  color: #555;
  font-size: 0.9rem;
  flex-grow: 1;
}

.ui-footer {
  text-align: center;
  padding-top: 15px;
  border-top: 1px solid #eee;
}

.footer-text {
  color: #666;
  font-size: 0.85rem;
  margin-bottom: 5px;
}

.footer-credits {
  color: #999;
  font-size: 0.75rem;
}
</style>