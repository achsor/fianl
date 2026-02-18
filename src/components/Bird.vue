<script setup lang="ts">
import { defineProps, computed } from 'vue';

interface Props {
  x: number;
  y: number;
  radius: number;
  isLaunched: boolean;
}

const props = defineProps<Props>();

const birdStyle = computed(() => ({
  left: `${props.x - props.radius}px`,
  top: `${props.y - props.radius}px`,
  width: `${props.radius * 2}px`,
  height: `${props.radius * 2}px`,
  backgroundColor: props.isLaunched ? '#FF8C00' : '#FFD700',
  borderColor: props.isLaunched ? '#FF4500' : '#FF8C00'
}));
</script>

<template>
  <div
    class="bird"
    :style="birdStyle"
    :class="{ launched: isLaunched }"
  />
</template>

<style scoped>
.bird {
  position: absolute;
  border-radius: 50%;
  border: 2px solid;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
  transition: background-color 0.3s, border-color 0.3s;
  z-index: 5;
}

.bird.launched {
  box-shadow: 0 6px 12px rgba(0, 0, 0, 0.3);
}

.bird::before {
  content: '';
  position: absolute;
  top: 25%;
  left: 25%;
  width: 30%;
  height: 30%;
  background-color: white;
  border-radius: 50%;
  opacity: 0.8;
}

.bird::after {
  content: '';
  position: absolute;
  top: 30%;
  left: 30%;
  width: 15%;
  height: 15%;
  background-color: black;
  border-radius: 50%;
}
</style>