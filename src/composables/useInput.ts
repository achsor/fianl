import { ref, reactive, onMounted, onUnmounted } from 'vue';
import type { DragState } from '../types/game';
import { calculateDistance, calculateAngle } from '../utils/physics';

export function useInput(canvasRef: any) {
  const dragState = reactive<DragState>({
    isDragging: false,
    startX: 0,
    startY: 0,
    currentX: 0,
    currentY: 0
  });

  const handleMouseDown = (event: MouseEvent | TouchEvent) => {
    if (!canvasRef.value) return;

    event.preventDefault();
    const rect = canvasRef.value.getBoundingClientRect();
    const clientX = 'touches' in event ? event.touches[0].clientX : event.clientX;
    const clientY = 'touches' in event ? event.touches[0].clientY : event.clientY;

    dragState.isDragging = true;
    dragState.startX = clientX - rect.left;
    dragState.startY = clientY - rect.top;
    dragState.currentX = dragState.startX;
    dragState.currentY = dragState.startY;
  };

  const handleMouseMove = (event: MouseEvent | TouchEvent) => {
    if (!dragState.isDragging || !canvasRef.value) return;

    event.preventDefault();
    const rect = canvasRef.value.getBoundingClientRect();
    const clientX = 'touches' in event ? event.touches[0].clientX : event.clientX;
    const clientY = 'touches' in event ? event.touches[0].clientY : event.clientY;

    dragState.currentX = clientX - rect.left;
    dragState.currentY = clientY - rect.top;
  };

  const handleMouseUp = () => {
    if (!dragState.isDragging) return;

    dragState.isDragging = false;
  };

  // 计算拖拽参数
  const getDragParams = () => {
    const distance = calculateDistance(
      dragState.startX,
      dragState.startY,
      dragState.currentX,
      dragState.currentY
    );
    const angle = calculateAngle(
      dragState.startX,
      dragState.startY,
      dragState.currentX,
      dragState.currentY
    );

    return { distance, angle };
  };

  // 获取发射参数
  const getLaunchParams = () => {
    const { distance, angle } = getDragParams();

    // 计算速度（距离越大，速度越大，但有上限）
    const maxDistance = 150;
    const maxVelocity = 20;
    const velocity = Math.min((distance / maxDistance) * maxVelocity, maxVelocity);

    return {
      velocity,
      angle,
      startX: dragState.startX,
      startY: dragState.startY
    };
  };

  return {
    dragState,
    handleMouseDown,
    handleMouseMove,
    handleMouseUp,
    getDragParams,
    getLaunchParams
  };
}