<script setup lang="ts">
import { ref } from 'vue';
import GameCanvas from './components/GameCanvas.vue';
import GameUI from './components/GameUI.vue';

const gameCanvasRef = ref<InstanceType<typeof GameCanvas>>();

const handleReset = () => {
  if (gameCanvasRef.value) {
    gameCanvasRef.value.handleReset();
  }
};

const handlePause = () => {
  console.log('游戏暂停');
  // 暂停逻辑待实现
};

const handleResume = () => {
  console.log('游戏继续');
  // 继续逻辑待实现
};
</script>

<template>
  <div id="app">
    <div class="game-container">
      <h1 class="game-title">Angry Birds</h1>
      <div class="game-content">
        <GameCanvas ref="gameCanvasRef" />
        <GameUI
          @reset="handleReset"
          @pause="handlePause"
          @resume="handleResume"
        />
      </div>
    </div>
  </div>
</template>

<style scoped>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
  margin-top: 60px;
}

.game-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
}

.game-content {
  display: flex;
  gap: 20px;
  justify-content: center;
  align-items: flex-start;
  flex-wrap: wrap;
}

.game-title {
  color: #333;
  margin-bottom: 20px;
  width: 100%;
}
</style>
