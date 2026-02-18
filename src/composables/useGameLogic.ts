import { reactive, computed } from 'vue';
import type { GameState, Bird, Obstacle } from '../types/game';

export function useGameLogic() {
  const gameState = reactive<GameState>({
    isDragging: false,
    isFlying: false,
    score: 0,
    currentBird: null,
    obstacles: [],
    gameOver: false
  });

  // 发射小鸟
  const launchBird = (engine: any, velocity: number, angle: number) => {
    if (!gameState.currentBird || !gameState.currentBird.body) return;

    const bird = gameState.currentBird;

    // 设置小鸟速度
    bird.body.velocity.x = Math.cos(angle) * velocity;
    bird.body.velocity.y = Math.sin(angle) * velocity;

    bird.isLaunched = true;
    bird.launchTime = Date.now();
    gameState.isFlying = true;
    gameState.isDragging = false;
  };

  // 检查边界和重置条件
  const checkCollisions = (engine: any) => {
    if (!gameState.currentBird || !gameState.currentBird.body || !gameState.currentBird.isLaunched) {
      return;
    }

    const bird = gameState.currentBird;

    // 检查小鸟是否飞出边界
    if (bird.body.position.y > 600 || bird.body.position.x < 0 || bird.body.position.x > 800) {
      // 小鸟飞出边界，重置
      resetBird();
    }
  };

  // 处理碰撞
  const handleCollision = (obstacle: Obstacle) => {
    // 减少障碍物生命值
    obstacle.health -= 30;

    // 如果障碍物生命值耗尽，移除
    if (obstacle.health <= 0) {
      removeObstacle(obstacle);
      gameState.score += 100;
    } else {
      gameState.score += 10;
    }
  };

  // 移除障碍物
  const removeObstacle = (obstacle: Obstacle) => {
    const index = gameState.obstacles.findIndex(o => o.id === obstacle.id);
    if (index !== -1) {
      gameState.obstacles.splice(index, 1);
    }
  };

  // 重置小鸟
  const resetBird = () => {
    if (!gameState.currentBird) return;

    // 将小鸟移回起始位置
    gameState.currentBird.body.position.x = 150;
    gameState.currentBird.body.position.y = 500;
    gameState.currentBird.body.velocity.x = 0;
    gameState.currentBird.body.velocity.y = 0;
    gameState.currentBird.isLaunched = false;
    gameState.currentBird.launchTime = null;
    gameState.isFlying = false;
  };

  // 更新游戏状态
  const updateGameState = () => {
    // 检查游戏是否结束（所有障碍物被清除）
    if (gameState.obstacles.length === 0) {
      gameState.gameOver = true;
    }

    // 更新分数显示等
  };

  // 重置游戏
  const resetGame = () => {
    gameState.isDragging = false;
    gameState.isFlying = false;
    gameState.score = 0;
    gameState.currentBird = null;
    gameState.obstacles = [];
    gameState.gameOver = false;
  };

  // 计算属性
  const scoreText = computed(() => `分数: ${gameState.score}`);
  const gameStatus = computed(() => {
    if (gameState.gameOver) return '游戏结束！';
    if (gameState.isFlying) return '小鸟飞行中...';
    if (gameState.isDragging) return '拖拽弹弓...';
    return '准备发射';
  });

  return {
    gameState,
    launchBird,
    checkCollisions,
    updateGameState,
    resetGame,
    scoreText,
    gameStatus
  };
}