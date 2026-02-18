<script setup lang="ts">
import { defineProps, computed } from 'vue';

interface Props {
  x: number;
  y: number;
  width: number;
  height: number;
  health: number;
  type?: 'wood' | 'glass' | 'stone';
}

const props = withDefaults(defineProps<Props>(), {
  type: 'wood'
});

const obstacleStyle = computed(() => ({
  left: `${props.x - props.width / 2}px`,
  top: `${props.y - props.height / 2}px`,
  width: `${props.width}px`,
  height: `${props.height}px`,
  backgroundColor: getColorByType(props.type),
  borderColor: getBorderColorByType(props.type),
  opacity: props.health / 100
}));

const healthStyle = computed(() => ({
  width: `${props.health}%`,
  backgroundColor: props.health > 50 ? '#4CAF50' : props.health > 20 ? '#FF9800' : '#F44336'
}));

function getColorByType(type: string): string {
  switch (type) {
    case 'wood': return '#8B4513';
    case 'glass': return '#87CEEB';
    case 'stone': return '#808080';
    default: return '#8B4513';
  }
}

function getBorderColorByType(type: string): string {
  switch (type) {
    case 'wood': return '#654321';
    case 'glass': return '#4682B4';
    case 'stone': return '#696969';
    default: return '#654321';
  }
}
</script>

<template>
  <div class="obstacle-container">
    <div
      class="obstacle"
      :style="obstacleStyle"
      :class="type"
    >
      <div class="obstacle-pattern" v-if="type === 'wood'">
        <div class="wood-grain"></div>
        <div class="wood-grain"></div>
        <div class="wood-grain"></div>
      </div>
      <div class="obstacle-pattern" v-else-if="type === 'glass'">
        <div class="glass-reflect"></div>
      </div>
      <div class="obstacle-pattern" v-else-if="type === 'stone'">
        <div class="stone-texture"></div>
      </div>
    </div>
    <div class="health-bar" v-if="health < 100">
      <div class="health-fill" :style="healthStyle"></div>
    </div>
  </div>
</template>

<style scoped>
.obstacle-container {
  position: absolute;
  transform: translate(-50%, -50%);
  z-index: 2;
}

.obstacle {
  position: relative;
  border: 2px solid;
  border-radius: 4px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.3);
  overflow: hidden;
}

.obstacle.wood {
  background-image: linear-gradient(
    to right,
    transparent 0%,
    rgba(255, 255, 255, 0.1) 50%,
    transparent 100%
  );
}

.obstacle.glass {
  background: linear-gradient(
    135deg,
    rgba(135, 206, 235, 0.8) 0%,
    rgba(70, 130, 180, 0.9) 100%
  );
}

.obstacle.stone {
  background: linear-gradient(
    135deg,
    #808080 0%,
    #696969 100%
  );
}

.obstacle-pattern {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}

.wood-grain {
  position: absolute;
  height: 2px;
  background-color: rgba(255, 255, 255, 0.2);
  border-radius: 1px;
}

.wood-grain:nth-child(1) {
  top: 25%;
  left: 5%;
  width: 90%;
}

.wood-grain:nth-child(2) {
  top: 50%;
  left: 10%;
  width: 80%;
}

.wood-grain:nth-child(3) {
  top: 75%;
  left: 15%;
  width: 70%;
}

.glass-reflect {
  position: absolute;
  top: 10%;
  left: 10%;
  width: 30%;
  height: 30%;
  background: linear-gradient(
    135deg,
    rgba(255, 255, 255, 0.4) 0%,
    transparent 100%
  );
  border-radius: 50%;
}

.stone-texture {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-image:
    radial-gradient(circle at 30% 30%, rgba(255, 255, 255, 0.1) 1px, transparent 1px),
    radial-gradient(circle at 70% 70%, rgba(0, 0, 0, 0.1) 1px, transparent 1px);
  background-size: 20px 20px;
}

.health-bar {
  position: absolute;
  bottom: -15px;
  left: 0;
  width: 100%;
  height: 6px;
  background-color: rgba(0, 0, 0, 0.3);
  border-radius: 3px;
  overflow: hidden;
}

.health-fill {
  height: 100%;
  transition: width 0.3s, background-color 0.3s;
}
</style>