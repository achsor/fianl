<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch } from 'vue';
import { usePhysics } from '../composables/usePhysics';
import { useGameLogic } from '../composables/useGameLogic';
import { useInput } from '../composables/useInput';
import type { Bird, Obstacle } from '../types/game';
import Matter from 'matter-js';

const canvasRef = ref<HTMLCanvasElement | null>(null);
const { gameState, launchBird, resetGame, checkCollisions, updateGameState } = useGameLogic();
const { dragState, handleMouseDown, handleMouseMove, handleMouseUp } = useInput(canvasRef);

let physics: ReturnType<typeof usePhysics> | null = null;
let animationFrameId: number | null = null;

// 初始化游戏
const initGame = () => {
  if (!canvasRef.value) return;

  // 初始化物理引擎
  physics = usePhysics(canvasRef.value);

  // 设置碰撞事件监听
  setupCollisionListeners();

  // 创建障碍物
  createObstacles();

  // 创建初始小鸟
  createInitialBird();

  // 开始游戏循环
  startGameLoop();
};

// 设置碰撞事件监听
const setupCollisionListeners = () => {
  if (!physics) return;

  // 监听碰撞开始事件
  Matter.Events.on(physics.engine, 'collisionStart', (event) => {
    const pairs = event.pairs;

    pairs.forEach((pair: any) => {
      const bodyA = pair.bodyA;
      const bodyB = pair.bodyB;

      // 检查是否是小鸟与障碍物的碰撞
      if ((bodyA.label === 'bird' && bodyB.label === 'obstacle') ||
          (bodyA.label === 'obstacle' && bodyB.label === 'bird')) {

        const obstacle = bodyA.label === 'obstacle' ? bodyA : bodyB;

        // 找到对应的障碍物对象
        const obstacleObj = gameState.obstacles.find(obs => obs.body === obstacle);
        if (obstacleObj) {
          // 减少障碍物生命值
          obstacleObj.health -= 30;

          // 如果生命值耗尽，移除障碍物
          if (obstacleObj.health <= 0) {
            physics!.destroyBody(obstacle);
            const index = gameState.obstacles.findIndex(obs => obs === obstacleObj);
            if (index !== -1) {
              gameState.obstacles.splice(index, 1);
              gameState.score += 100;
            }
          } else {
            gameState.score += 10;
          }
        }
      }
    });
  });
};

// 创建障碍物
const createObstacles = () => {
  if (!physics) return;

  const obstacles: Obstacle[] = [];

  // 创建几个简单的障碍物
  const obstacle1 = physics.createObstacle(400, 400, 100, 200);
  const obstacle2 = physics.createObstacle(550, 350, 80, 150);
  const obstacle3 = physics.createObstacle(250, 450, 120, 180);

  obstacles.push(
    { id: 'obstacle1', body: obstacle1, health: 100 },
    { id: 'obstacle2', body: obstacle2, health: 100 },
    { id: 'obstacle3', body: obstacle3, health: 100 }
  );

  gameState.obstacles = obstacles;
  obstacles.forEach(obs => physics!.engine.world.add(physics!.engine.world, obs.body));
};

// 创建初始小鸟
const createInitialBird = () => {
  if (!physics) return;

  const birdBody = physics.createBird(150, 500);
  const bird: Bird = {
    id: 'bird1',
    body: birdBody,
    isLaunched: false,
    launchTime: null
  };

  gameState.currentBird = bird;
  physics.engine.world.add(physics.engine.world, birdBody);
};

// 游戏主循环
const gameLoop = () => {
  if (!physics) return;

  // 更新物理引擎
  physics.update();

  // 更新游戏状态
  updateGameState();

  // 检查碰撞
  checkCollisions(physics.engine);

  // 继续循环
  animationFrameId = requestAnimationFrame(gameLoop);
};

const startGameLoop = () => {
  if (animationFrameId) {
    cancelAnimationFrame(animationFrameId);
  }
  animationFrameId = requestAnimationFrame(gameLoop);
};

// 发射小鸟
const launchCurrentBird = (velocity: number, angle: number) => {
  if (!physics || !gameState.currentBird) return;

  launchBird(physics.engine, velocity, angle);
};

// 重置游戏
const handleReset = () => {
  if (physics) {
    physics.cleanup();
    physics = null;
  }

  if (animationFrameId) {
    cancelAnimationFrame(animationFrameId);
    animationFrameId = null;
  }

  resetGame();
  initGame();
};

// 监听拖拽状态变化，更新橡皮筋效果
watch(() => dragState.isDragging, (isDragging) => {
  gameState.isDragging = isDragging;
});

// 监听鼠标释放，发射小鸟
watch(() => dragState.isDragging, (isDragging, wasDragging) => {
  if (wasDragging && !isDragging) {
    const dx = dragState.startX - dragState.currentX;
    const dy = dragState.startY - dragState.currentY;
    const distance = Math.sqrt(dx * dx + dy * dy);
    const angle = Math.atan2(dy, dx);
    const velocity = Math.min(distance * 0.1, 20);

    launchCurrentBird(velocity, angle);
  }
});

// 生命周期钩子
onMounted(() => {
  initGame();
});

onUnmounted(() => {
  if (physics) {
    physics.cleanup();
  }
  if (animationFrameId) {
    cancelAnimationFrame(animationFrameId);
  }
});

// 暴露方法给父组件
defineExpose({
  handleReset
});
</script>

<template>
  <div class="game-canvas-container">
    <canvas
      ref="canvasRef"
      class="game-canvas"
      width="800"
      height="600"
      @mousedown="handleMouseDown"
      @mousemove="handleMouseMove"
      @mouseup="handleMouseUp"
      @mouseleave="handleMouseUp"
      @touchstart="handleMouseDown"
      @touchmove="handleMouseMove"
      @touchend="handleMouseUp"
    >
      您的浏览器不支持Canvas
    </canvas>

    <!-- 弹弓橡皮筋效果 -->
    <div
      v-if="dragState.isDragging"
      class="slingshot-rubber"
      :style="{
        left: `${dragState.startX}px`,
        top: `${dragState.startY}px`,
        width: `${Math.sqrt(
          Math.pow(dragState.currentX - dragState.startX, 2) +
          Math.pow(dragState.currentY - dragState.startY, 2)
        )}px`,
        transform: `rotate(${Math.atan2(
          dragState.currentY - dragState.startY,
          dragState.currentX - dragState.startX
        )}rad)`
      }"
    />

    <!-- 游戏状态显示 -->
    <div class="game-status">
      <div class="status-item">
        <span class="status-label">状态:</span>
        <span class="status-value">
          {{ gameState.isDragging ? '拖拽中' : gameState.isFlying ? '飞行中' : '准备发射' }}
        </span>
      </div>
      <div class="status-item">
        <span class="status-label">小鸟:</span>
        <span class="status-value">
          {{ gameState.currentBird ? '准备就绪' : '无' }}
        </span>
      </div>
      <div class="status-item">
        <span class="status-label">障碍物:</span>
        <span class="status-value">
          {{ gameState.obstacles.length }} 个
        </span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.game-canvas-container {
  position: relative;
  width: 800px;
  height: 600px;
  margin: 0 auto;
  border: 3px solid #333;
  border-radius: 10px;
  overflow: hidden;
  background-color: #87CEEB;
}

.game-canvas {
  display: block;
  width: 100%;
  height: 100%;
  cursor: pointer;
}

.slingshot-rubber {
  position: absolute;
  height: 4px;
  background-color: rgba(255, 255, 255, 0.7);
  border-radius: 2px;
  transform-origin: 0 50%;
  pointer-events: none;
  z-index: 10;
}

.game-status {
  position: absolute;
  top: 10px;
  right: 10px;
  background-color: rgba(255, 255, 255, 0.8);
  padding: 10px;
  border-radius: 5px;
  font-size: 14px;
  min-width: 150px;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.2);
}

.status-item {
  display: flex;
  justify-content: space-between;
  margin-bottom: 5px;
}

.status-item:last-child {
  margin-bottom: 0;
}

.status-label {
  font-weight: bold;
  color: #333;
}

.status-value {
  color: #666;
}
</style>